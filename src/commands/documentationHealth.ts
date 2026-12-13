import fs from "node:fs/promises";
import path from "node:path";
import { isSourceEntryRoot } from "../config/sourceEntries";
import { DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS } from "../config/dashboardCache";
import { SourceInventoryCache } from "../fileSync/fileWatchers/sourceInventory";
import * as vscode from "vscode";
import { hashContent } from "../hashContent";
import { isRecord } from "../isRecord";
import {
  prepareProjectHealthBuckets,
  ProjectHealthStorage,
  projectHealthBucket,
} from "./projectHealthStorage";
import {
  auditCurrentDoc,
  getFindings,
} from "./documentHealthAudit";
import type { HealthFinding } from "./documentHealthAudit";
import {
  createProjectHealthReport,
  updateProjectHealthReport,
} from "./projectHealthReport";
import type { ChangedSourceHealth } from "./projectHealthReport";
import {
  isProjectHealthIndex,
  isProjectHealthSnapshot,
  isProjectHealthSources,
} from "./projectHealthSnapshot";
import type {
  CachedSourceHealth,
  FileVersion,
  ProjectHealthSnapshot,
} from "./projectHealthSnapshot";
import { getWatcherConfig, INCLUDE_NON_EXPORTED_FUNCTIONS } from "../config";
import {
  DocLinkCache,
  inspectDocLinksStreamed,
} from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationLinkAudit,
  DocumentationHealthReport,
  ProjectHealthReport,
} from "../fileSync/markdown/documentationHealth";
import {
  isInsideRoot,
  mapSourcePathToDocPath,
  repExt,
} from "../fileSync/paths";
import { findVaultRoot } from "../fileSync/markdown/obsidianLinkUpdates";
import {
  DocVaultCache,
  mapVaultFiles,
} from "../fileSync/markdown/documentationVaultCache";
export { auditCurrentDoc } from "./documentHealthAudit";

interface HealthQuickPickItem extends vscode.QuickPickItem {
  filePath: string;
  line: number;
}

/**
 * Maps a source path to its paired Markdown document.
 * @param sourcePath The source file path.
 * @param projectRoot The project root.
 * @param documentationRoot The documentation root.
 * @param sourceRoots The configured source roots.
 * @returns The paired Markdown path.
 */
function pairedMarkdownPath(
  sourcePath: string,
  projectRoot: string,
  documentationRoot: string,
  sourceRoots: string[],
): string {
  const relativePath = mapSourcePathToDocPath(
    sourcePath,
    projectRoot,
    sourceRoots,
  );
  return path.join(
    documentationRoot,
    path.extname(relativePath) ? repExt(relativePath, ".md") : ".md",
  );
}

/**
 * Checks source file exclusions and supported extensions.
 * @param filePath The source file path.
 * @param root The project root.
 * @param config The watcher configuration.
 * @returns Whether the file should be excluded from the audit.
 */
function isIgnoredSource(
  filePath: string,
  root: string,
  config: ReturnType<typeof getWatcherConfig>,
): boolean {
  const relative = path.relative(root, filePath);
  const segments = relative.split(path.sep);
  const fileName = path.basename(filePath).toLowerCase();
  const lowerPath = filePath.toLowerCase();

  return (
    segments.some((segment) =>
      config.ignoredDirectories.some(
        (ignored) => ignored.toLowerCase() === segment.toLowerCase(),
      ),
    ) ||
    config.ignoredFiles.some((ignored) => ignored.toLowerCase() === fileName) ||
    config.ignoreFileExtensions.some((suffix) =>
      lowerPath.endsWith(suffix.toLowerCase()),
    ) ||
    !config.sourceFileExtensions.some((extension) =>
      lowerPath.endsWith(extension.toLowerCase()),
    )
  );
}

interface ProjectHealthIndex {
  vaultRoot: string;
  hashesByPath: Map<string, string>;
  linkAudit: DocumentationLinkAudit;
  fingerprint: string;
}

const PROJECT_HEALTH_CACHE_REVISION = 5;
const PROJECT_HEALTH_YIELD_BATCH_SIZE = 128;

/**
 * Compares file metadata used to validate cached content.
 * @param first The first file version.
 * @param second The second file version.
 * @returns Whether the versions match.
 */
function sameVersion(first: FileVersion, second: FileVersion): boolean {
  return (
    first.mtimeMs === second.mtimeMs &&
    first.ctimeMs === second.ctimeMs &&
    first.size === second.size
  );
}

export class ProjectHealthController {
  loading = false;
  pending = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private abortController: AbortController | undefined;

  constructor(private readonly cache: ProjectHealthCache) {}

  get vaultRoot(): string | undefined {
    return this.cache.vaultRoot;
  }

  /**
   * Determines whether the project health needs to be reconciled based on the current time and interval.
   * @param now The current timestamp in milliseconds.
   * @param intervalMs The interval in milliseconds to determine if reconciliation is needed.
   * @returns Whether the project health needs to be reconciled.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  needsReconciliation(now: number, intervalMs: number): boolean {
    return this.cache.needsReconciliation(now, intervalMs);
  }

  /**
   * Invalidates the cached source for the specified target.
   * @param target The target to invalidate.
   * @returns void
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateSource(target: string): void {
    this.cache.invalidateSource(target);
  }

  /**
   * Invalidates the cached links for the specified target.
   * @param target The target to invalidate.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateLinks(target: string): void {
    this.cache.invalidateLinks(target);
  }

  /**
   * Clears the entire project health cache.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Schedules a project health audit.
   * @param _revision The revision number for the audit.
   * @param hasActiveFileEvents A function that returns whether there are active file events.
   * @param onReport A callback invoked with the audit report.
   * @param onError A callback invoked if an error occurs during the audit.
   * @param _revision
   * @param hasActiveFileEvents
   * @param onReport
   * @param onError
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  schedule(
    _revision: number,
    hasActiveFileEvents: () => boolean,
    onReport: (report: ProjectHealthReport) => void,
    onError: (error: unknown) => void,
  ): void {
    this.loading = true;
    this.pending = true;
    this.abort();
    this.cancelTimer();
    if (hasActiveFileEvents()) return;
    this.timer = setTimeout(() => {
      this.timer = undefined;
      if (hasActiveFileEvents()) return;
      this.pending = false;
      const controller = new AbortController();
      this.abortController = controller;
      void this.cache.audit(controller.signal).then(
        (report) => {
          if (this.abortController === controller)
            this.abortController = undefined;
          this.loading = false;
          onReport(report);
        },
        (error: unknown) => {
          if (this.abortController === controller)
            this.abortController = undefined;
          this.loading = false;
          onError(error);
        },
      );
    }, 150);
  }

  /**
   * Cancels the scheduled project health audit timer, if any.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  cancelTimer(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
  }

  /**
   * Aborts the ongoing project health audit, if any.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  abort(): void {
    this.abortController?.abort();
  }

  /**
   * Disposes the project health controller, cancelling any pending audits and timers.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  dispose(): void {
    this.pending = false;
    this.loading = false;
    this.cancelTimer();
    this.abort();
  }
}

export class ProjectHealthCache {
  private key?: string;
  private revision = 0;
  private index?: ProjectHealthIndex;
  private sources = new Map<string, CachedSourceHealth>();
  private report?: ProjectHealthReport;
  private reportScoreSum?: number;
  private persistedIndex?: ProjectHealthSnapshot["index"];
  private readonly linkCache = new DocLinkCache();
  private readonly sourceInventory = new SourceInventoryCache();
  private writeQueue: Promise<void> = Promise.resolve();
  private persisted = false;
  private pendingWrites = 0;
  private reconciledAt?: number;
  private fileStorage?: ProjectHealthStorage;
  private legacySnapshot = false;
  private readonly bucketMembers = new Map<string, Set<string>>();

  constructor(
    private readonly storage?: vscode.Memento,
    private readonly extensionVersion = "",
    private readonly vault = new DocVaultCache(),
    private readonly getCacheRefreshMs = () =>
      DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS * 1000,
    private readonly storageUri?: vscode.Uri,
  ) {}

  get vaultRoot(): string | undefined {
    return this.index?.vaultRoot;
  }

  /**
   * Determines whether the project health cache needs to be reconciled based on the given time and interval.
   * @param now The current timestamp in milliseconds.
   * @param intervalMs The interval in milliseconds to determine if reconciliation is needed.
   * @returns `true` if the cache needs to be reconciled, `false` otherwise.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  needsReconciliation(now: number, intervalMs: number): boolean {
    return (
      this.reconciledAt === undefined ||
      now < this.reconciledAt ||
      now - this.reconciledAt >= intervalMs
    );
  }

  /**
   * Clears the project health cache, including all stored sources, markdown files, and the index.
   * @environment
   */
  clear(): void {
    this.vault.invalidate();
    this.reset();
  }

  private reset(): void {
    this.revision++;
    this.key = undefined;
    this.index = undefined;
    this.sources.clear();
    this.report = undefined;
    this.reportScoreSum = undefined;
    this.persistedIndex = undefined;
    this.persisted = false;
    this.reconciledAt = undefined;
    this.fileStorage = undefined;
    this.legacySnapshot = false;
    this.bucketMembers.clear();
    this.linkCache.clear();
    this.sourceInventory.invalidate();
  }

  /**
   * Invalidates the cached health information for a specific source file.
   * This will mark the source as needing to be re-audited.
   * @param target The path to the source file to invalidate.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateSource(target: string): void {
    this.revision++;
    this.sourceInventory.invalidate(target);
    const direct = this.sources.get(target);
    if (direct) {
      this.sources.set(target, { ...direct, version: undefined });
      return;
    }
    for (const filePath of this.sources.keys()) {
      if (isInsideRoot(target, filePath)) {
        const cached = this.sources.get(filePath);
        if (cached)
          this.sources.set(filePath, { ...cached, version: undefined });
      }
    }
  }

  /**
   * Invalidates the cached documentation links for a specific target.
   * This will mark the relevant markdown files as needing to be re-checked.
   * @param target The path to the target whose links should be invalidated.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateLinks(target: string): void {
    this.revision++;
    this.index = undefined;
    this.vault.invalidate(target);
  }

  private async loadIndex(
    documentationRoot: string,
    signal?: AbortSignal,
  ): Promise<ProjectHealthIndex> {
    const vaultRoot =
      (await findVaultRoot(path.join(documentationRoot, "index.md"))) ??
      documentationRoot;
    const vaultIndex = await this.vault.load(vaultRoot);
    const docFiles =
      vaultRoot === documentationRoot
        ? vaultIndex.paths
        : (
            await vscode.workspace.findFiles(
              new vscode.RelativePattern(
                vscode.Uri.file(documentationRoot),
                "**/*",
              ),
            )
          ).map((uri) => uri.fsPath);
    signal?.throwIfAborted();
    const entries = vaultIndex.entrySequence;
    const availableFiles = vaultIndex.paths;
    const selectedFiles = docFiles.map((filePath) =>
      path.resolve(filePath),
    );
    const fingerprint = hashContent(
      JSON.stringify([
        documentationRoot,
        vaultRoot,
        Array.from(
          entries,
          ({ path: filePath, hash }): [string, string] => [
            filePath,
            hash,
          ],
        ).sort(([first], [second]) => first.localeCompare(second)),
        availableFiles.map((filePath) => path.resolve(filePath)).sort(),
        [...selectedFiles].sort(),
      ]),
    );
    const selected = new Set(selectedFiles);
    const persisted = this.persistedIndex;
    const linkAudit =
      persisted?.fingerprint === fingerprint &&
      persisted.issues.every((issue) =>
        selected.has(path.resolve(issue.filePath)),
      ) &&
      persisted.checkedByFile.every(([filePath]) =>
        selected.has(path.resolve(filePath)),
      )
        ? {
            issues: persisted.issues,
            checkedByFile: new Map(persisted.checkedByFile),
          }
        : await inspectDocLinksStreamed(
            entries,
            documentationRoot,
            availableFiles,
            selectedFiles,
            vaultRoot,
            (filePath, hash) => this.vault.readContent(filePath, hash),
            this.linkCache,
          );
    const hashesByPath = new Map<string, string>();
    for (const { path: filePath, hash } of entries) {
      hashesByPath.set(filePath, hash);
    }
    return {
      vaultRoot,
      hashesByPath,
      linkAudit,
      fingerprint,
    };
  }

  /**
   * Performs a full audit of the project's documentation health.
   * This will check all source files and their paired markdown documentation for completeness and correctness.
   * @param signal Optional abort signal to cancel the audit.
   * @returns The aggregated health report for the entire project.
   * @environment Needs review. Observed imports: `../config`, `node:path`, `vscode`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
   */
  async audit(signal?: AbortSignal): Promise<ProjectHealthReport> {
    const config = getWatcherConfig();
    const documentationRoot = path.resolve(config.projectRoot, config.docRoot);
    const sourceRoots = config.srcRoots.map((root) =>
      path.resolve(config.projectRoot, root),
    );
    const key = JSON.stringify([
      PROJECT_HEALTH_CACHE_REVISION,
      this.extensionVersion,
      config.projectRoot,
      documentationRoot,
      sourceRoots,
      INCLUDE_NON_EXPORTED_FUNCTIONS,
    ]);
    const storageKey = `projectHealth:${config.projectRoot}`;
    if (this.key !== key) {
      if (this.key !== undefined) this.vault.invalidate();
      this.reset();
      const stored = this.storage?.get<unknown>(storageKey);
      if (this.storageUri) {
        const fileStorage = new ProjectHealthStorage(this.storageUri, config.projectRoot);
        const loadRevision = this.revision;
        const files = await fileStorage.load();
        if (loadRevision !== this.revision)
          throw new Error("Project health cache changed during the audit.");
        this.fileStorage = fileStorage;
        this.legacySnapshot = stored !== undefined;
        if (stored === undefined) {
          let valid = true;
          if (files.index !== undefined) {
            if (
              !isRecord(files.index) ||
              typeof files.index.key !== "string" ||
              !isProjectHealthIndex(files.index.index)
            ) {
              console.warn("Ignoring an invalid project health cache index.");
              valid = false;
            } else if (files.index.key === key) {
              this.persistedIndex = files.index.index;
            } else {
              valid = false;
            }
          } else {
            valid = false;
          }
          for (const [bucket, value] of files.buckets) {
            if (
              !isRecord(value) ||
              typeof value.key !== "string" ||
              !isProjectHealthSources(value.sources) ||
              value.sources.some(([filePath]) => projectHealthBucket(filePath) !== bucket)
            ) {
              console.warn("Ignoring an invalid project health cache bucket:", bucket);
              valid = false;
              continue;
            }
            if (value.key !== key) {
              valid = false;
              continue;
            }
            for (const [filePath, source] of value.sources) {
              if (this.sources.has(filePath)) {
                console.warn("Ignoring a duplicate project health cache source:", filePath);
                valid = false;
              } else {
                this.sources.set(filePath, source);
              }
            }
          }
          this.persisted = valid;
        }
      }
      if (stored !== undefined) {
        if (!isProjectHealthSnapshot(stored)) {
          console.warn("Ignoring an invalid project health cache.");
        } else if (stored.key === key) {
          this.sources = new Map(stored.sources);
          this.persistedIndex = stored.index;
          this.persisted = true;
        }
      }
      if (this.fileStorage) {
        for (const filePath of this.sources.keys()) {
          const bucket = projectHealthBucket(filePath);
          const members = this.bucketMembers.get(bucket) ?? new Set<string>();
          members.add(filePath);
          this.bucketMembers.set(bucket, members);
        }
      }
      this.key = key;
    }
    const now = Date.now();
    const reconcile = this.needsReconciliation(now, this.getCacheRefreshMs());
    if (reconcile && this.reconciledAt !== undefined) {
      this.revision++;
      this.index = undefined;
      this.vault.recheck();
    }
    const revision = this.revision;
    const sourceFiles = await this.sourceInventory.load(
      sourceRoots,
      JSON.stringify([
        sourceRoots,
        config.ignoredDirectories,
        config.ignoredFiles,
        config.ignoreFileExtensions,
        config.sourceFileExtensions,
      ]),
      this.getCacheRefreshMs(),
      async () => {
        const found = new Set<string>();
        for (const root of sourceRoots) {
          const files = await vscode.workspace.findFiles(
            new vscode.RelativePattern(
              vscode.Uri.file(
                isSourceEntryRoot(root) ? path.dirname(root) : root,
              ),
              isSourceEntryRoot(root) ? path.basename(root) : "**/*",
            ),
          );
          signal?.throwIfAborted();
          for (const file of files) {
            if (!isIgnoredSource(file.fsPath, root, config)) {
              found.add(path.resolve(file.fsPath));
            }
          }
        }
        return [...found];
      },
      reconcile,
      signal,
    );

    const index = this.index ?? await this.loadIndex(documentationRoot, signal);
    const issuesByFile = new Map<string, DocumentationLinkAudit["issues"]>();
    for (const issue of index.linkAudit.issues) {
      const filePath = path.resolve(issue.filePath);
      const issues = issuesByFile.get(filePath) ?? [];
      issues.push(issue);
      issuesByFile.set(filePath, issues);
    }
    const linksJsonByFile = new Map<string, string>();
    const reports: DocumentationHealthReport[] = [];
    const sources = new Map<string, CachedSourceHealth>();
    const sourceSet = new Set(sourceFiles);
    let sameReport =
      !!this.report &&
      index === this.index &&
      this.sources.size === sourceFiles.length;
    let sameSources = sameReport;
    const changedSources: ChangedSourceHealth[] = [];
    const changedPaths = new Set<string>();
    const previousSources = this.sources.keys();
    let unchanged =
      this.persisted &&
      this.sources.size === sourceFiles.length &&
      this.persistedIndex?.fingerprint === index.fingerprint &&
      this.persistedIndex.issues === index.linkAudit.issues;
    const filesToCheck = sourceFiles.filter(
      (sourcePath) => reconcile || !this.sources.get(sourcePath)?.version,
    );
    const checkedVersions = await mapVaultFiles(
      filesToCheck,
      async (sourcePath) => {
        signal?.throwIfAborted();
        const version = await fs.stat(sourcePath);
        signal?.throwIfAborted();
        return {
          mtimeMs: version.mtimeMs,
          ctimeMs: version.ctimeMs,
          size: version.size,
        };
      },
    );
    const versions = new Map<string, FileVersion>();
    for (const [index, sourcePath] of filesToCheck.entries())
      versions.set(sourcePath, checkedVersions[index]);
    for (const [sourceIndex, sourcePath] of sourceFiles.entries()) {
      signal?.throwIfAborted();
      if (previousSources.next().value !== sourcePath) {
        sameReport = false;
        sameSources = false;
      }
      const cached = this.sources.get(sourcePath);
      if (
        !versions.has(sourcePath) &&
        index === this.index &&
        cached?.version
      ) {
        reports.push(cached.report);
        sources.set(sourcePath, cached);
        if ((sourceIndex + 1) % PROJECT_HEALTH_YIELD_BATCH_SIZE === 0)
          await new Promise<void>((resolve) => setImmediate(resolve));
        continue;
      }
      const version = versions.get(sourcePath) ?? cached?.version;
      if (!version)
        throw new Error("Project health cache changed during the audit.");
      const markdownPath = pairedMarkdownPath(
        sourcePath,
        config.projectRoot,
        documentationRoot,
        sourceRoots,
      );
      const markdownHash = index.hashesByPath.get(markdownPath);
      let links = linksJsonByFile.get(markdownPath);
      if (links === undefined) {
        links = JSON.stringify([
          index.linkAudit.checkedByFile.get(markdownPath) ?? 0,
          issuesByFile.get(markdownPath) ?? [],
        ]);
        linksJsonByFile.set(markdownPath, links);
      }
      const hash =
        cached?.version && sameVersion(cached.version, version)
          ? cached.hash
          : hashContent(await fs.readFile(sourcePath));
      signal?.throwIfAborted();
      let report: DocumentationHealthReport;
      if (
        cached &&
        cached.hash === hash &&
        cached.markdownPath === markdownPath &&
        cached.markdownHash === markdownHash &&
        cached.links === links
      ) {
        report = cached.report;
      } else {
        const markdown = markdownHash === undefined
          ? undefined
          : await this.vault.readContent(markdownPath, markdownHash);
        signal?.throwIfAborted();
        report = auditCurrentDoc(
          sourcePath,
          markdownPath,
          markdown,
          documentationRoot,
          [],
          [],
          index.vaultRoot,
          index.linkAudit,
        );
      }
      if (report !== cached?.report) {
        unchanged = false;
        sameReport = false;
        if (cached && cached.markdownPath === markdownPath) {
          changedSources.push({
            path: sourcePath,
            previous: cached.report,
            current: report,
          });
        } else {
          sameSources = false;
        }
      }
      if (
        this.fileStorage &&
        (!cached ||
          cached.hash !== hash ||
          cached.markdownPath !== markdownPath ||
          cached.markdownHash !== markdownHash ||
          cached.links !== links ||
          cached.report !== report)
      )
        changedPaths.add(sourcePath);
      reports.push(report);
      sources.set(sourcePath, {
        version,
        hash,
        markdownPath,
        markdownHash,
        links,
        report,
      });
      if ((sourceIndex + 1) % PROJECT_HEALTH_YIELD_BATCH_SIZE === 0)
        await new Promise<void>((resolve) => setImmediate(resolve));
    }
    signal?.throwIfAborted();
    if (revision !== this.revision) {
      throw new Error("Project health cache changed during the audit.");
    }
    if (this.fileStorage && (!sameSources || this.sources.size !== sources.size)) {
      for (const filePath of this.sources.keys())
        if (!sourceSet.has(filePath)) changedPaths.add(filePath);
    }
    const snapshotIndex =
      this.persistedIndex?.fingerprint === index.fingerprint &&
      this.persistedIndex.issues === index.linkAudit.issues
        ? this.persistedIndex
        : {
            fingerprint: index.fingerprint,
            issues: index.linkAudit.issues,
            checkedByFile: [...index.linkAudit.checkedByFile],
          };
    if (
      (this.storage || this.fileStorage) &&
      (!unchanged || !this.persisted || this.pendingWrites || this.legacySnapshot)
    ) {
      const storage = this.storage;
      const fileStorage = this.fileStorage;
      const legacySnapshot = this.legacySnapshot;
      const fullWrite = !this.persisted || !!this.pendingWrites || legacySnapshot;
      const buckets = fileStorage
        ? prepareProjectHealthBuckets(
            sources,
            changedPaths,
            this.bucketMembers,
            fileStorage.buckets,
            fullWrite,
          )
        : new Map<string, ProjectHealthSnapshot["sources"]>();
      const snapshot: ProjectHealthSnapshot | undefined = fileStorage
        ? undefined
        : {
            key,
            sources: Array.from(
              sources,
              ([filePath, { hash, markdownPath, markdownHash, links, report }]) => [
                filePath,
                { hash, markdownPath, markdownHash, links, report },
              ],
            ),
            index: snapshotIndex,
          };
      this.persisted = false;
      this.pendingWrites++;
      const write = this.writeQueue.then(async () => {
        const check = () => {
          signal?.throwIfAborted();
          if (revision !== this.revision)
            throw new Error("Project health cache changed during the audit.");
        };
        check();
        if (fileStorage) {
          // Each source is revalidated against current hashes and link results on reload.
          for (const [bucket, entries] of buckets) {
            check();
            await fileStorage.write(bucket, { key, sources: entries });
          }
          if (fullWrite || snapshotIndex !== this.persistedIndex) {
            check();
            await fileStorage.write("index", { key, index: snapshotIndex });
          }
          if (legacySnapshot && storage) {
            check();
            await storage.update(storageKey, undefined);
          }
        } else if (storage && snapshot) {
          await storage.update(storageKey, snapshot);
        }
      });
      this.writeQueue = write.then(
        () => undefined,
        () => undefined,
      );
      let saved = false;
      try {
        await write;
        signal?.throwIfAborted();
        if (revision !== this.revision)
          throw new Error("Project health cache changed during the audit.");
        saved = true;
        this.persisted = true;
        if (fileStorage) this.legacySnapshot = false;
      } finally {
        this.pendingWrites--;
        if (!saved) this.persisted = false;
      }
    }
    this.index = index;
    this.sources = sources;
    if (this.fileStorage) {
      for (const filePath of changedPaths) {
        const bucket = projectHealthBucket(filePath);
        const members = this.bucketMembers.get(bucket) ?? new Set<string>();
        if (sources.has(filePath)) {
          members.add(filePath);
          this.bucketMembers.set(bucket, members);
        } else {
          members.delete(filePath);
          if (!members.size) this.bucketMembers.delete(bucket);
        }
      }
    }
    this.persistedIndex = snapshotIndex;
    if (reconcile) this.reconciledAt = Date.now();
    if (sameReport && this.report) return this.report;
    if (sameSources && this.report && this.reportScoreSum !== undefined) {
      const updated = updateProjectHealthReport(
        this.report,
        changedSources,
        this.reportScoreSum,
        sources,
        config.projectRoot,
      );
      if (updated) {
        this.report = updated.report;
        this.reportScoreSum = updated.scoreSum;
        return updated.report;
      }
    }
    const { report, scoreSum } = createProjectHealthReport(
      reports,
      index.linkAudit,
      sources,
      config.projectRoot,
    );
    this.report = report;
    this.reportScoreSum = scoreSum;
    return report;
  }
}

/**
 * Audits the documentation for all source files and their paired markdown documentation.
 * This will check for missing or incomplete JSDoc comments and broken internal links.
 * @returns A promise that resolves when the audit is complete.
 * @environment Needs review. Observed imports: `../config`, `vscode`, `node:path`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
 */
export async function auditDoc(): Promise<void> {
  const config = getWatcherConfig();
  if (!config.srcRoots.length) {
    void vscode.window.showWarningMessage(
      "Configure at least one source root before checking documentation health.",
    );
    return;
  }

  await vscode.window.withProgress(
    {
      location: vscode.ProgressLocation.Notification,
      title: "Checking documentation health",
    },
    async () => {
      const documentationRoot = path.resolve(
        config.projectRoot,
        config.docRoot,
      );
      const sourceRoots = config.srcRoots.map((root) =>
        path.resolve(config.projectRoot, root),
      );
      const sourceFiles = new Set<string>();
      for (const root of sourceRoots) {
        const rootUri = vscode.Uri.file(
          isSourceEntryRoot(root) ? path.dirname(root) : root,
        );
        const files = await vscode.workspace.findFiles(
          new vscode.RelativePattern(
            rootUri,
            isSourceEntryRoot(root) ? path.basename(root) : "**/*",
          ),
        );
        for (const file of files) {
          if (!isIgnoredSource(file.fsPath, root, config)) {
            sourceFiles.add(path.resolve(file.fsPath));
          }
        }
      }

      const vaultRoot =
        (await findVaultRoot(path.join(documentationRoot, "index.md"))) ??
        documentationRoot;
      const vault = new DocVaultCache(() => 0);
      const vaultIndex = await vault.load(vaultRoot);
      const documentationFiles =
        vaultRoot === documentationRoot
          ? vaultIndex.paths
          : (
              await vscode.workspace.findFiles(
                new vscode.RelativePattern(vscode.Uri.file(documentationRoot), "**/*"),
              )
            ).map((uri) => uri.fsPath);
      const hashesByPath = new Map<string, string>();
      for (const entry of vaultIndex.entrySequence) hashesByPath.set(entry.path, entry.hash);
      const findings: HealthFinding[] = [];

      for (const sourcePath of sourceFiles) {
        const markdownPath = pairedMarkdownPath(
          sourcePath,
          config.projectRoot,
          documentationRoot,
          sourceRoots,
        );
        const markdownHash = hashesByPath.get(markdownPath);
        const markdown = markdownHash === undefined
          ? undefined
          : await vault.readContent(markdownPath, markdownHash);
        findings.push(
          ...getFindings(
            sourcePath,
            markdownPath,
            markdown,
          ),
        );
      }

      findings.push(
        ...(await inspectDocLinksStreamed(
          vaultIndex.entrySequence,
          documentationRoot,
          vaultIndex.paths,
          documentationFiles,
          vaultRoot,
          (filePath, hash) => vault.readContent(filePath, hash),
        )).issues.map(({ filePath, line, destination }) => ({
          filePath,
          line,
          message: `Broken internal link: ${destination}`,
        })),
      );
      findings.sort(
        (a, b) =>
          a.filePath.localeCompare(b.filePath) ||
          a.line - b.line ||
          a.message.localeCompare(b.message),
      );

      if (!findings.length) {
        void vscode.window.showInformationMessage(
          "Documentation health check found no issues.",
        );
        return;
      }

      const items: HealthQuickPickItem[] = findings.map((finding) => ({
        label: finding.message,
        description: `${path.relative(config.projectRoot, finding.filePath)}:${finding.line + 1}`,
        filePath: finding.filePath,
        line: finding.line,
      }));
      const selected = await vscode.window.showQuickPick(items, {
        placeHolder: `${findings.length} documentation issue(s) found. Select one to open it.`,
        matchOnDescription: true,
      });
      if (!selected) return;

      const doc = await vscode.workspace.openTextDocument(
        vscode.Uri.file(selected.filePath),
      );
      const position = new vscode.Position(selected.line, 0);
      await vscode.window.showTextDocument(doc, {
        selection: new vscode.Range(position, position),
      });
    },
  );
}
