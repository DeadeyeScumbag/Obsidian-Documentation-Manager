import path from "node:path";
import { toPosixPath } from "../paths/formatting";
import { matchingTargets, obsidianTargets } from "./obsidianLinks";
import type { FUNCTION_DETAIL_KEYS } from "./functionDetails";
import {
  DocLinkCache,
  needsLinkContent,
  populateLinkContent,
  populateSelectedLinks,
} from "./documentationLinkCache";
import type { CachedLinkFile } from "./documentationLinkCache";
import { createDocLinkResolver } from "./documentationLinkResolution";
import type { LinkResolutionIndex } from "./documentationLinkResolution";
import { mapVaultFiles, VAULT_READ_BATCH_SIZE } from "./vaultReads";

export {
  inspectFunctionSection,
  inspectFunctionSections,
} from "./functionSectionHealth";
export { resolveDocLinkRange } from "./documentationLinkParsing";
export { DocLinkCache } from "./documentationLinkCache";

export interface MarkdownFileContent {
  path: string;
  content: string;
  /** Hash of the bytes used to decode this content. */
  hash?: string;
}

export interface DocumentationLinkIssue {
  filePath: string;
  line: number;
  destination: string;
  target: LinkFindingTarget;
}

export interface LinkFindingTarget {
  kind: "link";
  format: "markdown" | "wiki";
  /** Zero-based occurrence among auditable links of this format in this file. */
  occurrence: number;
}

/** Target identities apply only to the source and Markdown content audited. */
export type DocumentationFindingTarget =
  | { kind: "document"; markdownPath: string }
  | {
      kind: "jsdoc";
      functionName: string;
      sourceOffset: number;
      field: "description" | "return";
    }
  | {
      kind: "jsdoc";
      functionName: string;
      sourceOffset: number;
      field: "parameter";
      parameterName: string;
    }
  | {
      kind: "markdown";
      functionName: string;
      sourceOffset: number;
      field: "description" | "example" | (typeof FUNCTION_DETAIL_KEYS)[number];
    }
  | LinkFindingTarget;

export interface DocumentationLinkAudit {
  issues: DocumentationLinkIssue[];
  checkedByFile: Map<string, number>;
}

export interface DocumentationHealthCheck {
  key: "jsdoc" | "description" | "example" | "link" | "contract";
  label: string;
  passed: number;
  total: number;
  weight: number;
}

export interface DocumentationHealthFinding {
  filePath: string;
  line: number;
  destination: string;
  target: DocumentationFindingTarget;
  category:
    | "document"
    | "jsdoc"
    | "description"
    | "example"
    | "link"
    | "contract";
  message: string;
}

export interface DocumentationHealthReport {
  score: number;
  pairedDocument: boolean;
  checks: DocumentationHealthCheck[];
  findings: DocumentationHealthFinding[];
}

export interface ProjectHealthReport {
  score?: number;
  sourceCount: number;
  files: {
    filePath: string;
    sourceFilePath?: string;
    label: string;
    line: number;
    issueCount: number;
    findings: DocumentationHealthFinding[];
  }[];
}

/**
 * Aggregates source health scores and groups findings by affected file.
 * @param reports The source health reports to average.
 * @param findings The findings to group.
 * @param projectRoot The root used for relative file labels.
 * @returns The project health summary.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function summarizeProjectHealth(
  reports: DocumentationHealthReport[],
  findings: DocumentationHealthFinding[],
  projectRoot: string,
): ProjectHealthReport {
  const files = new Map<string, ProjectHealthReport["files"][number]>();
  for (const finding of findings) {
    const filePath = path.resolve(finding.filePath);
    const file = files.get(filePath);
    if (file) {
      file.issueCount++;
      file.findings.push(finding);
      file.line = Math.min(file.line, finding.line);
    } else {
      files.set(filePath, {
        filePath,
        label: toPosixPath(path.relative(projectRoot, filePath)),
        line: finding.line,
        issueCount: 1,
        findings: [finding],
      });
    }
  }
  return {
    score: reports.length
      ? Math.round(
          reports.reduce((sum, report) => sum + report.score, 0) /
            reports.length,
        )
      : undefined,
    sourceCount: reports.length,
    files: [...files.values()].sort((a, b) => a.label.localeCompare(b.label)),
  };
}

export interface FunctionSectionHealth {
  line: number;
  description?: string;
  descriptionLine?: number;
  example?: string;
  details: {
    key: (typeof FUNCTION_DETAIL_KEYS)[number];
    value?: string;
    line: number;
  }[];
}

type LinkPathIndex = Map<string, string[]>;

function addIndexedPath(
  index: LinkPathIndex,
  key: string,
  filePath: string,
): void {
  const matches = index.get(key);
  if (matches) matches.push(filePath);
  else index.set(key, [filePath]);
}

function docName(filePath: string): string {
  return path.basename(filePath, path.extname(filePath)).toLowerCase();
}

/**
 * Audits local links and counts checked links for each selected file.
 * @param files The Markdown files and content used for link resolution.
 * @param docsRoot The root used to resolve documentation paths.
 * @param availableFiles The paths available as link destinations.
 * @param onlyFiles The optional subset of files to audit.
 * @param vaultRoot The vault root used to resolve vault-relative links.
 * @param cache The cache for parsed links, aliases, and targets.
 * @returns The broken links and per-file check counts.
 * @environment Needs review. Observed imports: `node:path`, `./obsidianLinks`.
 */
export function inspectDocLinks(
  files: MarkdownFileContent[],
  docsRoot: string,
  availableFiles: string[] = files.map(({ path: filePath }) => filePath),
  onlyFiles?: string[],
  vaultRoot = docsRoot,
  cache = new DocLinkCache(),
): DocumentationLinkAudit {
  const contents = new Map<string, MarkdownFileContent>();
  for (const file of files) contents.set(path.resolve(file.path), file);
  const linkFiles = new Map<string, CachedLinkFile>();
  for (const [filePath, file] of contents)
    linkFiles.set(filePath, cache.get(filePath, file.content, file.hash));
  cache.retain(linkFiles.keys());
  const audit = inspectIndexedLinks(
    linkFiles,
    docsRoot,
    availableFiles,
    onlyFiles,
    vaultRoot,
  );
  let step = audit.next();
  while (!step.done) {
    const file = contents.get(step.value);
    if (!file) throw new Error(`Missing Markdown content: ${step.value}`);
    step = audit.next(file.content);
  }
  return step.value;
}

/**
 * Audits local links and counts checked links for each selected file in a streamed manner.
 * @param files The Markdown files with their paths and content hashes.
 * @param docsRoot The root used to resolve documentation paths.
 * @param availableFiles The paths available as link destinations.
 * @param onlyFiles The optional subset of files to audit.
 * @param vaultRoot The vault root used to resolve vault-relative links.
 * @param readContent A function to read the content of a file given its path and hash.
 * @param cache The cache for parsed links, aliases, and targets.
 * @returns The broken links and per-file check counts.
 * @environment Needs review. Observed imports: `node:path`, `./vaultReads`.
 */
export async function inspectDocLinksStreamed(
  files: Iterable<{ path: string; hash: string }>,
  docsRoot: string,
  availableFiles: string[],
  onlyFiles: string[] | undefined,
  vaultRoot: string,
  readContent: (filePath: string, hash: string) => Promise<string>,
  cache = new DocLinkCache(),
): Promise<DocumentationLinkAudit> {
  const linkFiles = new Map<string, CachedLinkFile>();
  for (const file of files) {
    const filePath = path.resolve(file.path);
    linkFiles.set(filePath, cache.getByHash(filePath, file.hash));
  }
  cache.retain(linkFiles.keys());
  const selectedFiles = onlyFiles
    ? new Set(onlyFiles.map((filePath) => path.resolve(filePath)))
    : undefined;
  const pending: [string, CachedLinkFile, boolean][] = [];
  const readPending = async () => {
    await mapVaultFiles(pending, async ([filePath, file, selected]) => {
      if (!needsLinkContent(file, selected)) return;
      const content = await readContent(filePath, file.hash);
      populateLinkContent(file, content, selected);
    });
    pending.length = 0;
  };
  for (const [filePath, file] of linkFiles) {
    const selected = !selectedFiles || selectedFiles.has(filePath);
    if (!needsLinkContent(file, selected)) continue;
    pending.push([filePath, file, selected]);
    if (pending.length === VAULT_READ_BATCH_SIZE) await readPending();
  }
  if (pending.length) await readPending();
  const audit = inspectIndexedLinks(
    linkFiles,
    docsRoot,
    availableFiles,
    onlyFiles,
    vaultRoot,
  );
  let step = audit.next();
  while (!step.done) {
    const file = linkFiles.get(step.value);
    if (!file) throw new Error(`Missing Markdown hash: ${step.value}`);
    step = audit.next(await readContent(step.value, file.hash));
  }
  return step.value;
}

interface DocLinkVault {
  entries: readonly { path: string; hash: string }[];
  entrySequence?: Iterable<{ path: string; hash: string }>;
  paths: readonly string[];
}

interface DocLinkIndex extends LinkResolutionIndex {
  files: Map<string, CachedLinkFile>;
  pendingAliases?: {
    path: string;
    file: CachedLinkFile;
    loading?: Promise<void>;
  };
}

export class DocLinkIndexCache {
  private current?: {
    vault: DocLinkVault;
    index: Promise<DocLinkIndex>;
  };

  /**
   * Clears the current cached index and vault.
   * @environment Needs review. Observed imports: `node:path`, `./obsidianLinks`.
   */
  clear(): void {
    this.current = undefined;
  }

  /**
   * Inspects a single Markdown document for broken links and updates the link cache accordingly.
   * @param vault The vault containing the document.
   * @param docPath The path of the document to inspect.
   * @param content The content of the document.
   * @param contentHash The hash of the document content.
   * @param docsRoot The root used to resolve documentation paths.
   * @param vaultRoot The vault root used to resolve vault-relative links.
   * @param readContent A function to read the content of a file given its path and hash.
   * @param cache The cache for parsed links, aliases, and targets.
   * @returns The audit result for the inspected document.
   * @environment Needs review. Observed imports: `node:path`, `./obsidianLinks`.
   */
  async inspect(
    vault: DocLinkVault,
    docPath: string,
    content: string,
    contentHash: string,
    docsRoot: string,
    vaultRoot: string,
    readContent: (filePath: string, hash: string) => Promise<string>,
    cache: DocLinkCache,
  ): Promise<DocumentationLinkAudit> {
    const selected = path.resolve(docPath);
    if (this.current?.vault !== vault) {
      const index = this.createIndex(vault, selected, readContent, cache);
      this.current = { vault, index };
      void index.catch(() => {
        if (this.current?.index === index) this.current = undefined;
      });
    }
    const index = await this.current.index;
    const file = cache.getByHash(selected, contentHash);
    populateSelectedLinks(file, content);
    if (!index.files.has(selected)) cache.forget(selected, file);
    const pending = index.pendingAliases;
    // The first selected document may differ from its indexed vault content.
    if (
      pending &&
      pending.path !== selected &&
      file.links?.some(
        (link) =>
          link.kind === "wiki" &&
          !!link.destination &&
          !link.destination.includes("/"),
      )
    ) {
      const loading = (pending.loading ??= (async () => {
        if (!pending.file.aliases) {
          const markdown = await readContent(pending.path, pending.file.hash);
          populateLinkContent(pending.file, markdown, false);
        }
        const name = docName(pending.path);
        const aliases = new Set(
          [...pending.file.aliases!].filter((alias) => alias !== name),
        );
        const preceding = new Map<string, number>();
        if (aliases.size) {
          // Insert deferred aliases in the original vault order.
          for (const [filePath, file] of index.files) {
            if (filePath === pending.path) break;
            const fileName = docName(filePath);
            if (aliases.has(fileName))
              preceding.set(fileName, (preceding.get(fileName) ?? 0) + 1);
            for (const alias of file.aliases ?? []) {
              if (alias === fileName) continue;
              if (aliases.has(alias))
                preceding.set(alias, (preceding.get(alias) ?? 0) + 1);
            }
          }
          for (const alias of aliases) {
            const matches = index.wikiPathsByName.get(alias);
            if (matches)
              matches.splice(preceding.get(alias) ?? 0, 0, pending.path);
            else index.wikiPathsByName.set(alias, [pending.path]);
          }
        }
        if (index.pendingAliases === pending) index.pendingAliases = undefined;
      })());
      try {
        await loading;
      } catch (error) {
        if (pending.loading === loading) pending.loading = undefined;
        throw error;
      }
    }
    const available =
      index.pathsByLocation.get(selected.toLowerCase())?.includes(selected) ??
      false;
    const audit = inspectResolvedLinks(
      [[selected, file]],
      index.files,
      index,
      docsRoot,
      vaultRoot,
      undefined,
      { path: selected, name: docName(selected), file, available },
    );
    let step = audit.next();
    while (!step.done) {
      if (step.value === selected) {
        step = audit.next(content);
      } else {
        const target = index.files.get(step.value);
        if (!target) throw new Error(`Missing Markdown hash: ${step.value}`);
        step = audit.next(await readContent(step.value, target.hash));
      }
    }
    return step.value;
  }

  private async createIndex(
    vault: DocLinkVault,
    selected: string,
    readContent: (filePath: string, hash: string) => Promise<string>,
    cache: DocLinkCache,
  ): Promise<DocLinkIndex> {
    const files = new Map<string, CachedLinkFile>();
    for (const entry of vault.entrySequence ?? vault.entries) {
      const filePath = path.resolve(entry.path);
      files.set(filePath, cache.getByHash(filePath, entry.hash));
    }
    cache.retain(files.keys());
    const index: DocLinkIndex = {
      files,
      pathsByName: new Map(),
      wikiPathsByName: new Map(),
      pathsByLocation: new Map(),
    };
    for (const filePath of vault.paths) {
      const resolved = path.resolve(filePath);
      addIndexedPath(index.pathsByLocation, resolved.toLowerCase(), resolved);
    }
    const pending: [string, CachedLinkFile][] = [];
    const addPending = async () => {
      await mapVaultFiles(pending, async ([filePath, file]) => {
        if (filePath !== selected && !file.aliases) {
          const content = await readContent(filePath, file.hash);
          populateLinkContent(file, content, false);
        }
      });
      for (const [filePath, file] of pending) {
        const name = docName(filePath);
        addIndexedPath(index.pathsByName, name, filePath);
        addIndexedPath(index.wikiPathsByName, name, filePath);
        if (filePath === selected) {
          index.pendingAliases = { path: filePath, file };
          continue;
        }
        for (const alias of file.aliases!)
          if (alias !== name)
            addIndexedPath(index.wikiPathsByName, alias, filePath);
      }
      pending.length = 0;
    };
    for (const entry of files) {
      pending.push(entry);
      if (pending.length === VAULT_READ_BATCH_SIZE) await addPending();
    }
    if (pending.length) await addPending();
    return index;
  }
}

function* inspectIndexedLinks(
  linkFiles: Map<string, CachedLinkFile>,
  docsRoot: string,
  availableFiles: string[],
  onlyFiles: string[] | undefined,
  vaultRoot: string,
): Generator<string, DocumentationLinkAudit, string> {
  const paths = [...linkFiles.keys()];
  const knownPaths = availableFiles.map((filePath) => path.resolve(filePath));
  const pathsByName = new Map<string, string[]>();
  const wikiPathsByName = new Map<string, string[]>();
  const pathsByLocation = new Map<string, string[]>();
  for (const filePath of knownPaths)
    addIndexedPath(pathsByLocation, filePath.toLowerCase(), filePath);
  const selectedFiles = onlyFiles ? new Set<string>() : undefined;
  if (onlyFiles && selectedFiles)
    for (const filePath of onlyFiles) selectedFiles.add(path.resolve(filePath));
  for (const filePath of paths) {
    const file = linkFiles.get(filePath)!;
    const selected = !selectedFiles || selectedFiles.has(filePath);
    if (needsLinkContent(file, selected)) {
      const content = yield filePath;
      populateLinkContent(file, content, selected);
    }
    const name = docName(filePath);
    addIndexedPath(pathsByName, name, filePath);
    for (const wikiName of new Set([name, ...file.aliases!]))
      addIndexedPath(wikiPathsByName, wikiName, filePath);
  }
  return yield* inspectResolvedLinks(
    linkFiles,
    linkFiles,
    { pathsByName, wikiPathsByName, pathsByLocation },
    docsRoot,
    vaultRoot,
    selectedFiles,
  );
}

function* inspectResolvedLinks(
  files: Iterable<[string, CachedLinkFile]>,
  linkFiles: Map<string, CachedLinkFile>,
  index: LinkResolutionIndex,
  docsRoot: string,
  vaultRoot: string,
  selectedFiles?: Set<string>,
  overlay?: {
    path: string;
    name: string;
    file: CachedLinkFile;
    available: boolean;
  },
): Generator<string, DocumentationLinkAudit, string> {
  const issues: DocumentationLinkIssue[] = [];
  const checkedByFile = new Map<string, number>();
  const addCheck = (filePath: string) => {
    checkedByFile.set(filePath, (checkedByFile.get(filePath) ?? 0) + 1);
  };

  const { resolveWikiTarget, resolveMarkdownTarget } =
    createDocLinkResolver(index, docsRoot, vaultRoot, overlay);

  for (const [filePath, file] of files) {
    if (selectedFiles && !selectedFiles.has(filePath)) continue;
    if (!file.links) throw new Error(`Missing parsed links for ${filePath}`);
    for (const link of file.links) {
      addCheck(filePath);
      const targetFiles =
        link.kind === "wiki"
          ? resolveWikiTarget(link.destination, filePath)
          : link.destination
            ? resolveMarkdownTarget(link.destination, filePath)
            : [filePath];
      let found = false;
      for (const targetFile of targetFiles) {
        if (!link.anchor) {
          found = true;
          break;
        }
        const target =
          targetFile === overlay?.path
            ? overlay.file
            : linkFiles.get(targetFile);
        if (!target) continue;
        if (!target.targets) {
          const content = yield targetFile;
          target.targets = obsidianTargets(content);
        }
        if (matchingTargets(link.anchor, target.targets).length > 0) {
          found = true;
          break;
        }
      }
      if (found) continue;
      issues.push({
        filePath,
        line: link.line!,
        destination: link.rawTarget,
        target: {
          kind: "link",
          format: link.kind,
          occurrence: link.occurrence,
        },
      });
    }
  }

  return { issues, checkedByFile };
}

/**
 * Calculates a weighted documentation health percentage.
 * @param pairedDoc Whether the source has a paired document.
 * @param checks The weighted health checks.
 * @returns The rounded score from zero to one hundred.
 * @environment
 */
export function calculateDocHealthScore(
  pairedDoc: boolean,
  checks: DocumentationHealthCheck[],
): number {
  if (!pairedDoc) return 0;
  const totalWeight = checks.reduce((total, check) => total + check.weight, 0);
  if (totalWeight === 0) return 100;
  const weightedRate = checks.reduce(
    (total, check) =>
      total +
      check.weight * (check.total === 0 ? 1 : check.passed / check.total),
    0,
  );
  return Math.round((weightedRate / totalWeight) * 100);
}
