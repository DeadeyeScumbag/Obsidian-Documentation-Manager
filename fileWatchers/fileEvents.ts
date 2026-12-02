import type { Stats } from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import {
  createDir,
  createMDFile,
  rename,
  targType,
  update,
} from "./fileManagement";
import {
  COMPONENT_KINDS,
  DEFAULT_COMPONENT_TYPE,
  DEFAULT_DOC_PROPS,
  deleteTimers,
  DOC_BODY_MARKER,
  docRoot,
  FRONT_MATTER_REGEX,
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  knownHashes,
  projectRoot,
  recentlyRenamedDirs,
  RENAME_MARK_DURATION_MS,
  renamedDirTimers,
  srcRoots,
  WATCHED_FILE_PATTERN,
} from "./constants";
import {
  deleteKnownFile,
  deleteKnownHash,
  findOtherPathByHash,
  findPathsById,
  setKnownFile,
  setKnownHash,
} from "./indexers";
import { remapKnownSubtree } from "./indexing";
import { computeHash, readStableFile } from "./fileHashing";
import { metaToPropTable, parseFile } from "./srcHandling";
import { mdHeader, mdSrcLink } from "./stringHandling";
import type { DocProps, PropsTable } from "./watcher.types";
import { getWatcherConfig } from "./config";
import YAML from "yaml";
import { markInternalWrite, queueFileEvent } from "./scheduling";
import {
  getDefaultPlatformForPath,
  getWhereUsed,
  syncDependentWhereUsed,
} from "./fileParsing/tags";
import {
  normalizeDocStatus,
  normalizePlatform,
} from "./stringParsing/normalization";
import { extractTagBlock, extractTags } from "./fileParsing/extractors";
import {
  extractExt,
  getRelPath,
  repExt,
  getAbsPath,
  joinPath,
  resolveInsideRoot,
  isAbsolute,
} from "./paths";
let initializationPromise: Promise<void> | undefined;

function resolveComponentKind(
  value: string | undefined,
): DocProps["componentType"] | undefined {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const kind of COMPONENT_KINDS) {
    if (kind.toLowerCase() === normalized) {
      return kind;
    }
  }

  return undefined;
}

function extractIdBlock(markdown: string, id: string): string | undefined {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<!-- id:${escapedId} -->\\r?\\n([\\s\\S]*?)\\r?\\n<!-- \\/id:${escapedId} -->`,
  );
  return pattern.exec(markdown)?.[1];
}

function extractExistingFrontMatter(markdown: string): Record<string, unknown> {
  const rawYaml = FRONT_MATTER_REGEX.exec(markdown)?.[1];
  if (!rawYaml) return {};

  const parsed: unknown = YAML.parse(rawYaml);
  return parsed && typeof parsed === "object"
    ? (parsed as Record<string, unknown>)
    : {};
}

function readComponentTypeMarker(markdown: string): string | undefined {
  return markdown.match(/<!-- component-type:([^\s>]+) -->/)?.[1];
}

function srcHeaderTagBlock(
  tags: Map<string, string>,
  commentStart = "/*",
  commentEnd = "*/",
): string {
  const lines = [...tags].map(([key, value]) => ` * @${key}: ${value}`);
  return [commentStart, ...lines, " ", commentEnd].join("\n");
}

function clearPendingDelete(filePath: string): void {
  const timer = deleteTimers.get(filePath);
  if (!timer) return;

  clearTimeout(timer);
  deleteTimers.delete(filePath);
}

function markRenamedDir(dirPath: string): void {
  recentlyRenamedDirs.add(dirPath);

  const existingTimer = renamedDirTimers.get(dirPath);
  if (existingTimer) clearTimeout(existingTimer);

  renamedDirTimers.set(
    dirPath,
    setTimeout(() => {
      recentlyRenamedDirs.delete(dirPath);
      renamedDirTimers.delete(dirPath);
    }, RENAME_MARK_DURATION_MS),
  );
}

function isUnderRecentlyRenamedDir(filePath: string): boolean {
  return [...recentlyRenamedDirs].some((dirPath) => {
    const relative = getRelPath(dirPath, filePath);
    return (
      relative === "" || (!relative.startsWith("..") && !isAbsolute(relative))
    );
  });
}

async function findRenameSource(
  targetPath: string,
  inodeId: string,
): Promise<string | undefined> {
  const candidates = findPathsById(inodeId).filter(
    (filePath) => filePath !== targetPath,
  );
  const pendingDelete = candidates.find((filePath) =>
    deleteTimers.has(filePath),
  );

  if (pendingDelete) return pendingDelete;
  if (candidates.length !== 1) return undefined;

  // Handle cases where the unlink event was not observed.
  const [candidate] = candidates;
  return (await targType(getAbsPath(projectRoot, candidate)))
    ? undefined
    : candidate;
}

async function tryHandleRename(
  targetPath: string,
  stats: Stats,
  inodeId: string,
): Promise<boolean> {
  const oldPath = await findRenameSource(targetPath, inodeId);
  if (!oldPath) return false;

  clearPendingDelete(oldPath);

  const kind = stats.isDirectory() ? "directory" : "file";
  const wasRenamed = await rename(docRoot, oldPath, targetPath, kind);

  if (wasRenamed !== false) {
    remapKnownSubtree(oldPath, targetPath);
    if (stats.isDirectory()) markRenamedDir(targetPath);
    return true;
  }

  deleteKnownFile(oldPath);
  deleteKnownHash(oldPath);
  console.log("Old doc entry missing; creating new entry:", targetPath);
  return false;
}

function prependSourceTagBlock(sourceText: string, targetPath: string): string {
  const config = getWatcherConfig();
  const tags = new Map(Object.entries(config.defaultSourceTags));

  tags.delete("Doc Path");
  tags.delete("Completion");
  tags.set("Author", os.userInfo().username);
  tags.set("Status", DEFAULT_DOC_PROPS.Status);
  tags.set("Platform", getDefaultPlatformForPath(targetPath));
  tags.set("Last Reviewed", new Date().toISOString().slice(0, 10));

  return `${srcHeaderTagBlock(
    tags,
    config.blockCommentStart,
    config.blockCommentEnd,
  )}\n${sourceText}`;
}

async function buildInitialDocProps(targetPath: string): Promise<DocProps> {
  return {
    ...DEFAULT_DOC_PROPS,
    fileName: mdSrcLink(joinPath(projectRoot, targetPath)),
    componentType: DEFAULT_DOC_PROPS.componentType || DEFAULT_COMPONENT_TYPE,
    Author: os.userInfo().username,
    Platforms: getDefaultPlatformForPath(targetPath),
    lastReviewed: new Date().toISOString().slice(0, 10),
    reviewedBy: "",
    whereUsed: getWhereUsed(targetPath),
  };
}

async function scaffoldNewDocumentation(
  targetPath: string,
  sourceText: string,
  propTables: PropsTable[],
): Promise<void> {
  const updatedSource = prependSourceTagBlock(sourceText, targetPath);
  const docProps = await buildInitialDocProps(targetPath);
  const tables = propTables.length === 1 ? propTables[0] : propTables;
  const header = addComponentTypeMarker(
    mdHeader(docProps, tables, "", ""),
    docProps.componentType,
  );

  const templatePath = joinPath(
    docRoot,
    "templates",
    `${docProps.componentType}.md`,
  );
  const template = await fs.readFile(templatePath, "utf8").catch(() => "");

  markInternalWrite(getAbsPath(projectRoot, targetPath));
  await update(projectRoot, targetPath, extractExt(targetPath), updatedSource);
  markInternalWrite(getAbsPath(docRoot, repExt(targetPath, ".md")));
  await createMDFile(
    docRoot,
    targetPath,
    `${header}${DOC_BODY_MARKER}${template}`,
  );
}

function mergePropDescriptions(
  propTables: PropsTable[],
  existingDescriptions: Map<string, string>,
): PropsTable[] {
  if (!existingDescriptions.size) return propTables;

  return propTables.map((propTable) => ({
    ...propTable,
    table: {
      ...propTable.table,
      content: propTable.table.content.map((row) => {
        const preserved = existingDescriptions.get(row.id);
        if (!preserved) return row;

        return {
          ...row,
          content: row.content.map((cell) =>
            cell.id === "desciption" && !cell.value.trim()
              ? { ...cell, value: preserved }
              : cell,
          ),
        };
      }),
    },
  }));
}

async function updateDocumentation(
  targetPath: string,
  tags: Map<string, string>,
  propTables: PropsTable[],
): Promise<void> {
  const initialProps = await buildInitialDocProps(targetPath);
  const resolvedComponentType =
    resolveComponentKind(tags.get("Component Type")) ?? DEFAULT_COMPONENT_TYPE;
  const markdownPath = await resolveInsideRoot(
    docRoot,
    repExt(targetPath, ".md"),
  );

  const buildDocProps = (existingReviewedBy = ""): DocProps => ({
    ...initialProps,
    componentType: resolvedComponentType,
    Author: tags.get("Author") || initialProps.Author,
    Status: normalizeDocStatus(tags.get("Status")) ?? initialProps.Status,
    Platforms:
      normalizePlatform(tags.get("Platform")) ?? initialProps.Platforms,
    lastReviewed: tags.get("Last Reviewed") || initialProps.lastReviewed,
    reviewedBy: tags.get("Reviewed By") || existingReviewedBy,
  });

  const readTemplate = (type: string) =>
    fs
      .readFile(joinPath(docRoot, "templates", `${type}.md`), "utf8")
      .catch(() => "");

  let existingContent: string;

  try {
    existingContent = await fs.readFile(markdownPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;

    const docProps = buildDocProps();
    const tables = propTables.length === 1 ? propTables[0] : propTables;
    const header = addComponentTypeMarker(
      mdHeader(docProps, tables, tags.get("Description") ?? "", ""),
      docProps.componentType,
    );
    const template = await readTemplate(docProps.componentType);

    await createMDFile(
      docRoot,
      targetPath,
      `${header}${DOC_BODY_MARKER}${template}`,
    );
    return;
  }

  const markerIndex = existingContent.indexOf(DOC_BODY_MARKER);
  if (markerIndex === -1) {
    throw new Error(`Documentation body marker missing: ${markdownPath}`);
  }

  const existingHeader = existingContent.slice(0, markerIndex);
  const existingBody = existingContent.slice(
    markerIndex + DOC_BODY_MARKER.length,
  );

  const existingYaml = extractExistingFrontMatter(existingHeader);
  const preservedReviewer =
    typeof existingYaml.reviewedBy === "string" &&
    existingYaml.reviewedBy !== "{{reviewer}}"
      ? existingYaml.reviewedBy
      : "";

  const docProps = buildDocProps(preservedReviewer);

  const mergedPropTables = mergePropDescriptions(
    propTables,
    extractExistingPropDescriptions(existingHeader),
  );
  const tables =
    mergedPropTables.length === 1 ? mergedPropTables[0] : mergedPropTables;

  const existingNotes = extractIdBlock(existingHeader, "notes") ?? "";
  let regeneratedHeader = mdHeader(
    docProps,
    tables,
    tags.get("Description") ?? "",
    existingNotes === "{{notes}}" ? "" : existingNotes,
  );

  const existingBugsIndex = existingHeader.indexOf("\n## Bugs\n---");
  const bugsHeadingIndex = regeneratedHeader.indexOf("\n## Bugs\n---");
  if (existingBugsIndex !== -1 && bugsHeadingIndex !== -1) {
    const existingBugsSection = existingHeader
      .slice(existingBugsIndex)
      .replace(/\n<!-- component-type:[^\s>]* -->\n?$/, "");

    regeneratedHeader =
      regeneratedHeader.slice(0, bugsHeadingIndex) + existingBugsSection;
  }

  const header = addComponentTypeMarker(
    regeneratedHeader,
    docProps.componentType,
  );

  const oldComponentType = readComponentTypeMarker(existingHeader);
  const [oldTemplate, newTemplate] = await Promise.all([
    oldComponentType ? readTemplate(oldComponentType) : Promise.resolve(""),
    readTemplate(docProps.componentType),
  ]);

  // Refresh if the body is empty or still matches its previous template.
  const bodyWasUntouched =
    existingBody.trim() === "" || existingBody === oldTemplate;
  const bodyToWrite = bodyWasUntouched ? newTemplate : existingBody;

  if (existingHeader === header && existingBody === bodyToWrite) return;

  markInternalWrite(markdownPath);
  await update(
    docRoot,
    targetPath,
    ".md",
    `${header}${DOC_BODY_MARKER}${bodyToWrite}`,
  );
}

function extractExistingPropDescriptions(
  markdown: string,
): Map<string, string> {
  const descriptions = new Map<string, string>();
  const pattern =
    /<!-- id:propsTable\.([^.\s]+)\.desciption -->\r?\n<td[^>]*>([\s\S]*?)<\/td>\r?\n<!-- \/id:propsTable\.\1\.desciption -->/g;

  for (const match of markdown.matchAll(pattern)) {
    const [, propName, description] = match;
    if (description.trim()) {
      descriptions.set(propName, description);
    }
  }

  return descriptions;
}

function addComponentTypeMarker(
  markdownHeader: string,
  componentType: DocProps["componentType"],
): string {
  return `${markdownHeader}\n<!-- component-type:${componentType} -->\n`;
}

async function handleFile(
  targetPath: string,
  inodeId: string,
  detectCopies: boolean,
): Promise<void> {
  setKnownFile(targetPath, inodeId);

  const absolutePath = getAbsPath(projectRoot, targetPath);
  const fileBuffer = await readStableFile(absolutePath);
  const contentHash = computeHash(fileBuffer);
  const copiedFrom = findOtherPathByHash(contentHash, targetPath);

  if (detectCopies && copiedFrom && !isUnderRecentlyRenamedDir(targetPath)) {
    console.log("Copied file detected:", copiedFrom, "→", targetPath);
  }

  const sourceText = fileBuffer.toString("utf-8");

  if (knownHashes.get(targetPath) === contentHash) {
    setKnownHash(targetPath, contentHash);
    return;
  }

  const metadata = parseFile(targetPath);
  if (!metadata) return;

  await syncDependentWhereUsed(targetPath);

  const tagBlock = extractTagBlock(sourceText);
  const propTables = metadata.map(metaToPropTable);

  if (!tagBlock) {
    await scaffoldNewDocumentation(targetPath, sourceText, propTables);
  } else {
    await updateDocumentation(targetPath, extractTags(tagBlock), propTables);
  }

  // Record hashes only after documentation processing succeeds.
  setKnownHash(targetPath, contentHash);
  knownHashes.set(targetPath, contentHash);
}

export function initialize(): Promise<void> {
  initializationPromise ??= fs
    .mkdir(docRoot, { recursive: true })
    .then(() => undefined);

  return initializationPromise;
}

export async function eventRouter(
  targetPath: string,
  stats: Stats,
  detectCopies = true,
): Promise<void> {
  await initialize();
  clearPendingDelete(targetPath);

  const inodeId = `${stats.dev}:${stats.ino}`;
  if (await tryHandleRename(targetPath, stats, inodeId)) return;

  setKnownFile(targetPath, inodeId);

  if (stats.isDirectory()) {
    await createDir(docRoot, targetPath);
  } else if (stats.isFile()) {
    await handleFile(targetPath, inodeId, detectCopies);
  }
}

async function collectWatchedFiles(dirPath: string): Promise<string[]> {
  const entries = await fs
    .readdir(dirPath, { withFileTypes: true })
    .catch(() => []);
  const results: string[] = [];

  for (const entry of entries) {
    const fullPath = joinPath(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRECTORIES.has(entry.name)) {
        results.push(...(await collectWatchedFiles(fullPath)));
      }
      continue;
    }

    if (!entry.isFile() || !WATCHED_FILE_PATTERN.test(entry.name)) continue;
    if (IGNORED_FILES.has(entry.name)) continue;
    if ([...IGNORE_FILE_EXTENSIONS].some((ext) => entry.name.endsWith(ext))) {
      continue;
    }

    results.push(fullPath);
  }

  return results;
}

export async function syncAllDocumentation(): Promise<number> {
  await initialize();
  knownHashes.clear();

  let count = 0;
  for (const root of srcRoots) {
    const files = await collectWatchedFiles(root);

    for (const absolutePath of files) {
      const stats = await fs.stat(absolutePath).catch(() => undefined);
      if (!stats) continue;

      queueFileEvent(getRelPath(projectRoot, absolutePath), stats, false);
      count++;
    }
  }

  return count;
}
