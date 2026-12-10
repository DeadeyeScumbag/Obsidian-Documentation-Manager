import path from "node:path";
import { isSourceEntryRoot } from "../../config/sourceEntries";
import {
  docRoot,
  DOCUMENTATION_INDEX_MODE,
  projectRoot,
  srcRoots,
  templateRoot,
} from "../../config";
import {
  createMDFile,
  fsStat,
  readDir,
  readFile,
  remove,
  updateFile,
} from "../fileSystem";
import {
  getBaseName,
  getDocRelativePath,
  getRelPath,
  isInsideRoot,
  joinPath,
  resInRoot,
  toPosixPath,
} from "../paths";
import { isMissingFileError } from "../errorHandling";

const ROOT_INDEX_MARKER = "ODM root index";
let pendingIndexRefresh: Promise<void> = Promise.resolve();
/**
 * Creates the opening marker for a managed root index.
 * @param rootId The encoded root identifier.
 * @returns The opening HTML comment.
 */
const rootIndexStart = (rootId: string) =>
  `<!-- ${ROOT_INDEX_MARKER}:start:${rootId} -->`;
/**
 * Creates the closing marker for a managed root index.
 * @param rootId The encoded root identifier.
 * @returns The closing HTML comment.
 */
const rootIndexEnd = (rootId: string) =>
  `<!-- ${ROOT_INDEX_MARKER}:end:${rootId} -->`;

interface RootIndex {
  rootId: string;
  title: string;
  indexPath: string;
  sourceRoots: string[];
}

interface IndexRegion {
  start: number;
  end: number;
  rootId: string;
}

interface MarkdownEntry {
  path: string;
  group: string;
}

/**
 * Refreshes documentation indexes for the configured scope and removes obsolete entries.
 * @returns A promise that resolves after the index is updated.
 * @environment
 */
export async function refreshDocumentationRootIndexes(): Promise<void> {
  const refresh = pendingIndexRefresh.then(refreshDocumentationRootIndexesNow);
  pendingIndexRefresh = refresh.catch(() => undefined);
  return refresh;
}

async function refreshDocumentationRootIndexesNow(): Promise<void> {
  const root = docRoot;
  const workspace = projectRoot;
  const sourceRoots = [...srcRoots];
  const mode = DOCUMENTATION_INDEX_MODE;
  const groupedRoots = new Map<string, string[]>();
  for (const sourceRoot of sourceRoots) {
    const rootId =
      mode === "project" || isSourceEntryRoot(sourceRoot)
        ? "."
        : toPosixPath(getDocRelativePath(sourceRoot)) || ".";
    const roots = groupedRoots.get(rootId) ?? [];
    roots.push(sourceRoot);
    groupedRoots.set(rootId, roots);
  }
  const indexes: RootIndex[] = [...groupedRoots].map(([rootId, roots]) => ({
    rootId,
    title: rootId === "." ? getBaseName(workspace) : rootId,
    indexPath:
      rootId === "." ? "projectIndex.md" : `${rootId.replaceAll("/", "-")}.md`,
    sourceRoots: roots,
  }));
  const activeIndexPaths = new Set(
    indexes.map(({ indexPath }) => indexPath.toLocaleLowerCase()),
  );
  if (activeIndexPaths.size !== indexes.length) {
    throw new Error(
      "Documentation index names collide. Rename the source roots or use project-wide indexes.",
    );
  }

  verifyIndexContext(root, workspace, sourceRoots, mode);

  const managedIndexes = await readManagedIndexes(root);
  const excludedPaths = new Set([
    ...managedIndexes.map(({ relativePath }) => relativePath),
    ...indexes.map(({ indexPath }) => indexPath),
  ]);

  for (const index of indexes) {
    verifyIndexContext(root, workspace, sourceRoots, mode);
    const documentationRoot = await resInRoot(root, index.rootId);
    const filesByPath = new Map<string, MarkdownEntry>();
    for (const sourceRoot of index.sourceRoots) {
      const relativePath = getDocRelativePath(sourceRoot);
      if (isSourceEntryRoot(sourceRoot)) {
        const markdownPath =
          relativePath.slice(0, -path.extname(relativePath).length) + ".md";
        const stats = await fsStat(await resInRoot(root, markdownPath));
        if (stats?.isFile() && !excludedPaths.has(markdownPath)) {
          filesByPath.set(markdownPath, {
            path: markdownPath,
            group: markdownPath,
          });
        }
      } else {
        const files = await collectMarkdownFiles(
          await resInRoot(root, relativePath || "."),
          documentationRoot,
          root,
          excludedPaths,
        );
        for (const file of files) filesByPath.set(file.path, file);
      }
    }
    const files = [...filesByPath.values()].sort((a, b) =>
      comparePaths(a.path, b.path),
    );
    const content = renderRootIndex(index, files);
    await writeRootIndex(root, workspace, sourceRoots, mode, index, content);
  }

  for (const managed of managedIndexes) {
    if (activeIndexPaths.has(managed.relativePath.toLocaleLowerCase()))
      continue;

    verifyIndexContext(root, workspace, sourceRoots, mode);
    const content = removeIndexRegion(managed.content, managed.region);
    if (!content.trim()) {
      await remove(root, managed.relativePath, "file");
    } else {
      const retained = replaceIndexRegion(
        managed.content,
        managed.region,
        `${rootIndexStart(encodeRootId(managed.region.rootId))}\n${rootIndexEnd(encodeRootId(managed.region.rootId))}\n`,
      );
      if (retained !== managed.content) {
        await updateFile(root, managed.relativePath, ".md", retained, async () =>
          verifyIndexContext(root, workspace, sourceRoots, mode),
        );
      }
    }
  }

  verifyIndexContext(root, workspace, sourceRoots, mode);
}

/**
 * Reads root-level Markdown files containing managed index regions.
 * @param root The documentation root.
 * @returns The managed index files and their content and regions.
 */
async function readManagedIndexes(
  root: string,
): Promise<
  Array<{ relativePath: string; content: string; region: IndexRegion }>
> {
  const result: Array<{
    relativePath: string;
    content: string;
    region: IndexRegion;
  }> = [];
  for (const entry of await readDir(root)) {
    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".md")
      continue;
    const relativePath = entry.name;
    const filePath = await resInRoot(root, relativePath);
    let content: string;
    try {
      content = await readFile(filePath, "utf8");
    } catch (error) {
      if (isMissingFileError(error)) continue;
      throw error;
    }
    const region = findIndexRegion(content);
    if (region) result.push({ relativePath, content, region });
  }
  return result;
}

/**
 * Collects Markdown entries under a documentation directory.
 * @param directory The directory to scan.
 * @param documentationRoot The root used to determine grouping paths.
 * @param root The documentation root used for relative paths.
 * @param excludedPaths Paths that should not appear in the index.
 * @returns The sorted Markdown entries.
 */
async function collectMarkdownFiles(
  directory: string,
  documentationRoot: string,
  root: string,
  excludedPaths: Set<string>,
): Promise<MarkdownEntry[]> {
  const files: MarkdownEntry[] = [];
  for (const entry of await readDir(directory)) {
    const filePath = joinPath(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(
        ...(await collectMarkdownFiles(
          filePath,
          documentationRoot,
          root,
          excludedPaths,
        )),
      );
      continue;
    }
    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".md")
      continue;
    if (isInsideRoot(templateRoot, filePath)) continue;

    const docRootRelativePath = toPosixPath(getRelPath(root, filePath));
    if (!excludedPaths.has(docRootRelativePath)) {
      files.push({
        path: docRootRelativePath,
        group: toPosixPath(getRelPath(documentationRoot, filePath)),
      });
    }
  }

  return files.sort(
    (a, b) => comparePaths(a.group, b.group) || comparePaths(a.path, b.path),
  );
}

/**
 * Renders a managed index region grouped by directory.
 * @param index The index metadata.
 * @param files The documentation entries to list.
 * @returns The generated Markdown index region.
 */
function renderRootIndex(index: RootIndex, files: MarkdownEntry[]): string {
  const grouped = new Map<string, string[]>();
  for (const file of files) {
    const directory = toPosixPath(path.dirname(file.group));
    const group = directory === "." ? "" : directory;
    const entries = grouped.get(group) ?? [];
    entries.push(file.path);
    grouped.set(group, entries);
  }

  const lines = [
    rootIndexStart(encodeRootId(index.rootId)),
    "",
    `# ${escapeMarkdown(index.title)}`,
    "",
  ];

  for (const [directory, entries] of [...grouped].sort(([a], [b]) =>
    comparePaths(a, b),
  )) {
    lines.push(`## ${directory ? escapeMarkdown(directory) : "Root"}`, "");
    for (const file of entries) {
      const target = relativeMarkdownTarget(index.indexPath, file);
      const label = escapeMarkdown(path.basename(file, path.extname(file)));
      lines.push(`- [${label}](${target})`);
    }
    lines.push("");
  }

  if (!files.length) lines.push("No Markdown files found.", "");
  lines.push(rootIndexEnd(encodeRootId(index.rootId)), "");
  return lines.join("\n");
}

/**
 * Creates or updates a managed root index without overwriting unmanaged files.
 * @param root The documentation root.
 * @param workspace The expected project root.
 * @param sourceRoots The expected source roots.
 * @param mode The expected index mode.
 * @param index The index metadata.
 * @param generatedRegion The generated index content.
 * @returns A promise that resolves after the index is written.
 */
async function writeRootIndex(
  root: string,
  workspace: string,
  sourceRoots: string[],
  mode: typeof DOCUMENTATION_INDEX_MODE,
  index: RootIndex,
  generatedRegion: string,
): Promise<void> {
  verifyIndexContext(root, workspace, sourceRoots, mode);
  const indexPath = await resInRoot(root, index.indexPath);
  const stats = await fsStat(indexPath);
  if (!stats) {
    const created = await createMDFile(root, index.indexPath, generatedRegion);
    if (created) {
      verifyIndexContext(root, workspace, sourceRoots, mode);
      return;
    }
  } else if (!stats.isFile()) {
    throw new Error(
      `Cannot create documentation index over a non-file: ${indexPath}`,
    );
  }

  const existing = await readFile(indexPath, "utf8");
  const region = findIndexRegion(existing);
  if (!region) {
    throw new Error(
      `Cannot create documentation index because "${indexPath}" already contains a file not generated by ODM.`,
    );
  }
  const updated = replaceIndexRegion(existing, region, generatedRegion);
  if (updated === existing) return;

  await updateFile(root, index.indexPath, ".md", updated, async () =>
    verifyIndexContext(root, workspace, sourceRoots, mode),
  );
}

/**
 * Verifies that workspace roots have not changed during an index refresh.
 * @param root The expected documentation root.
 * @param workspace The expected project root.
 * @param sourceRoots The expected source roots.
 * @param mode The expected index mode.
 */
function verifyIndexContext(
  root: string,
  workspace: string,
  sourceRoots: string[],
  mode: typeof DOCUMENTATION_INDEX_MODE,
): void {
  if (
    docRoot !== root ||
    projectRoot !== workspace ||
    DOCUMENTATION_INDEX_MODE !== mode ||
    srcRoots.length !== sourceRoots.length ||
    sourceRoots.some((sourceRoot, index) => sourceRoot !== srcRoots[index])
  ) {
    throw new Error(
      "The workspace, source roots, or index mode changed during documentation index refresh.",
    );
  }
}

/**
 * Finds and validates a managed index region in Markdown.
 * @param content The Markdown content.
 * @returns The index region, or undefined if no markers exist.
 */
function findIndexRegion(content: string): IndexRegion | undefined {
  const matches = [
    ...content.matchAll(/^<!-- ODM root index:(start|end):([^\s]+) -->\r?$/gm),
  ];
  const starts = matches.filter((match) => match[1] === "start");
  const ends = matches.filter((match) => match[1] === "end");
  if (starts.length === 0 && ends.length === 0) return undefined;
  if (starts.length !== 1 || ends.length !== 1 || starts[0][2] !== ends[0][2]) {
    throw new Error(
      "A generated documentation index has invalid ownership markers.",
    );
  }

  const start = starts[0].index;
  const endMatch = ends[0];
  if (
    start === undefined ||
    endMatch.index === undefined ||
    endMatch.index < start
  ) {
    throw new Error(
      "A generated documentation index has invalid ownership markers.",
    );
  }
  let end = endMatch.index + endMatch[0].length;
  if (content[end] === "\n") end++;
  return { start, end, rootId: decodeRootId(starts[0][2]) };
}

/**
 * Replaces a managed index region while preserving surrounding content.
 * @param content The existing Markdown.
 * @param region The region to replace.
 * @param generatedRegion The replacement content.
 * @returns The updated Markdown.
 */
function replaceIndexRegion(
  content: string,
  region: IndexRegion,
  generatedRegion: string,
): string {
  return `${content.slice(0, region.start)}${generatedRegion}${content.slice(region.end)}`;
}

/**
 * Removes a managed index region from Markdown.
 * @param content The existing Markdown.
 * @param region The region to remove.
 * @returns The remaining Markdown.
 */
function removeIndexRegion(content: string, region: IndexRegion): string {
  return `${content.slice(0, region.start)}${content.slice(region.end)}`;
}

/**
 * Creates an encoded link target relative to an index file.
 * @param indexPath The index file path.
 * @param targetPath The target document path.
 * @returns The encoded relative link target.
 */
function relativeMarkdownTarget(indexPath: string, targetPath: string): string {
  const relativePath = toPosixPath(
    path.relative(path.dirname(indexPath), targetPath),
  );
  return relativePath.split("/").map(encodePathSegment).join("/");
}

/**
 * Percent-encodes a Markdown link path segment.
 * @param segment The path segment to encode.
 * @returns The encoded segment.
 */
function encodePathSegment(segment: string): string {
  return encodeURIComponent(segment).replace(
    /[!'()*]/g,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/**
 * Encodes a root identifier for an ownership marker.
 * @param rootId The root identifier.
 * @returns The encoded identifier.
 */
function encodeRootId(rootId: string): string {
  return encodeURIComponent(rootId || ".");
}

/**
 * Decodes a root identifier from an ownership marker.
 * @param rootId The encoded root identifier.
 * @returns The decoded identifier.
 */
function decodeRootId(rootId: string): string {
  return decodeURIComponent(rootId);
}

/**
 * Escapes Markdown punctuation in an index label.
 * @param value The label to escape.
 * @returns The escaped label.
 */
function escapeMarkdown(value: string): string {
  return value.replace(/[\\`*_{}\[\]<>#+.!|]/g, "\\$&");
}

/**
 * Compares paths case-insensitively with a case-sensitive tie-breaker.
 * @param a The first path.
 * @param b The second path.
 * @returns The sort ordering.
 */
function comparePaths(a: string, b: string): number {
  return a.toLowerCase().localeCompare(b.toLowerCase()) || a.localeCompare(b);
}
