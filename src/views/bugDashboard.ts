import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import type { Memento } from "vscode";
import { Project } from "ts-morph";
import {
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  WATCHED_FILE_PATTERN,
} from "../config";
import { DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS } from "../config/dashboardCache";
import { getErrorMessage } from "../errorMessage";
import { collectWatchedFiles } from "../fileSync/fileWatchers";
import { SourceInventoryCache } from "../fileSync/fileWatchers/sourceInventory";
import { isMissingFileError } from "../fileSync/errorHandling/checks";
import {
  isInsideRoot,
  mapSourcePathToDocPath,
  repExt,
} from "../fileSync/paths";
import { getExportedFunctions } from "../fileSync/tsParsing/functionDeclarations";
import { getFunctionBugDescriptions } from "../fileSync/tsParsing/functionBugs";
import { extractJsDocBugsFromSource } from "../fileSync/markdown/jsDocBugs";
import { getUniqueFunctionSections } from "../fileSync/markdown/blocks/propTables";
import {
  getGitHubBugIssueState,
  getGitHubBugIssueUrl,
  GITHUB_BUG_CACHE_DURATION_MS,
  trackGitHubBugIssues,
  recordOpenGitHubBugIssues,
  refreshGitHubBugIssues,
} from "../fileSync/markdown/githubBugIssues";
import {
  fetchOpenRepoBugs,
  isRepoBug,
  parseGitHubRemoteRepo,
} from "./githubRepositoryBugs";
import type { RepositoryBug } from "./githubRepositoryBugs";

export {
  fetchOpenRepoBugs,
  parseGitHubRemoteRepo,
} from "./githubRepositoryBugs";

const runGit = promisify(execFile);
const SOURCE_READ_BATCH_SIZE = 8;

interface FileVersion {
  mtimeMs: number;
  ctimeMs: number;
  size: number;
}

function sameVersion(
  first: FileVersion | undefined,
  second: FileVersion,
): boolean {
  return (
    !!first &&
    first.mtimeMs === second.mtimeMs &&
    first.ctimeMs === second.ctimeMs &&
    first.size === second.size
  );
}

function lineNumbersAtOffsets(text: string, offsets: number[]): Map<number, number> {
  const lines = new Map<number, number>();
  if (!offsets.length) return lines;
  const ordered = [...new Set(offsets)].sort((a, b) => a - b);
  let line = 0;
  let nextNewline = text.indexOf("\n");
  for (const offset of ordered) {
    while (nextNewline !== -1 && nextNewline < offset) {
      line++;
      nextNewline = text.indexOf("\n", nextNewline + 1);
    }
    lines.set(offset, line);
  }
  return lines;
}

export interface BugLocation {
  sourcePath: string;
  sourceLine: number;
  functionName?: string;
  documentationPath?: string;
  documentationLine?: number;
}

export interface DashboardBug {
  key: string;
  title: string;
  descriptions: string[];
  issueUrl?: string;
  issueNumber?: number;
  status: "local" | "open" | "unverified";
  locations: BugLocation[];
}

export interface BugDashboardReport {
  bugs: DashboardBug[];
  repository?: string;
  label: string;
  checkedAt?: number;
  stale: boolean;
  error?: string;
  localError?: string;
}

interface LocalBug {
  description: string;
  location: BugLocation;
}

interface RepositorySnapshot {
  issues: RepositoryBug[];
  checkedAt: number;
}

function mergeBugs(
  root: string,
  local: LocalBug[],
  issues: RepositoryBug[],
): DashboardBug[] {
  const issueStates = new Map<string, "open" | "closed" | "unverified">();
  const openIssues: RepositoryBug[] = [];
  for (const issue of issues) {
    const key = issue.issueUrl.toLowerCase();
    const state = getGitHubBugIssueState(issue.issueUrl, root) ?? "unverified";
    issueStates.set(key, state);
    if (state !== "closed") openIssues.push(issue);
  }
  issues = openIssues;
  const bugs = new Map<string, DashboardBug>();
  const descriptionsByBug = new Map<string, Set<string>>();
  const locationsByBug = new Map<string, Set<string>>();
  const openUrls = new Set(issues.map((issue) => issue.issueUrl.toLowerCase()));
  for (const { description, location } of local) {
    const issueUrl = getGitHubBugIssueUrl(description);
    const key = issueUrl?.toLowerCase() ??
      JSON.stringify([location.sourcePath, location.functionName, description]);
    const state: "open" | "closed" | "unverified" =
      issueStates.get(key) ??
      getGitHubBugIssueState(description, root) ??
      "unverified";
    if (
      state === "closed" &&
      (!issueUrl || !openUrls.has(issueUrl.toLowerCase()))
    )
      continue;
    let bug = bugs.get(key);
    const text = issueUrl
      ? description.replace(issueUrl, "").trim()
      : description;
    if (!bug) {
      bug = {
        key,
        title: text || issueUrl || description,
        descriptions: [],
        issueUrl,
        status: issueUrl
          ? state === "open" || openUrls.has(key)
            ? "open"
            : "unverified"
          : "local",
        locations: [],
      };
      bugs.set(key, bug);
    }
    if (text) {
      let descriptions = descriptionsByBug.get(key);
      if (!descriptions) {
        descriptions = new Set(bug.descriptions);
        descriptionsByBug.set(key, descriptions);
      }
      if (!descriptions.has(text)) {
        descriptions.add(text);
        bug.descriptions.push(text);
      }
    }
    const locationKey = JSON.stringify([location.sourcePath, location.functionName]);
    let locations = locationsByBug.get(key);
    if (!locations) {
      locations = new Set(
        bug.locations.map((existing) =>
          JSON.stringify([existing.sourcePath, existing.functionName]),
        ),
      );
      locationsByBug.set(key, locations);
    }
    if (!locations.has(locationKey)) {
      locations.add(locationKey);
      bug.locations.push(location);
    }
  }
  for (const issue of issues) {
    const key = issue.issueUrl.toLowerCase();
    const existing = bugs.get(key);
    bugs.set(key, {
      key,
      ...issue,
      descriptions: existing?.descriptions ?? [],
      status: "open",
      locations: existing?.locations ?? [],
    });
  }
  return [...bugs.values()];
}

export interface BugDashboardRefreshOptions {
  root: string;
  sourceRoots: string[];
  documentationRoot: string;
  label: string;
  revision: number;
  force: boolean;
  hasActiveFileEvents(): boolean;
  onReport(report: BugDashboardReport): void;
  onError(error: unknown): void;
}

/**
 * Coordinates delayed bug dashboard refreshes and serializes refresh work.
 */
export class BugDashboardController {
  private timer: ReturnType<typeof setTimeout> | undefined;
  private queue: Promise<void> = Promise.resolve();
  private force = false;
  private cache: BugDashboardCache;
  private options: BugDashboardRefreshOptions | undefined;

  loading = false;
  pending = false;

  constructor(storage?: Memento, getCacheRefreshMs?: () => number) {
    this.cache = new BugDashboardCache(storage, getCacheRefreshMs);
  }

  /**
   *
   * @param now
   * @param intervalMs
   * @returns
   * @environment
   */
  needsReconciliation(now: number, intervalMs: number): boolean {
    return this.cache.needsReconciliation(now, intervalMs);
  }

  /**
   *
   * @param options
   * @environment
   */
  schedule(options: BugDashboardRefreshOptions): void {
    this.force ||= options.force;
    this.pending = true;
    this.loading = true;
    this.optionsRevision = options.revision;
    this.options = options;
    this.cancelTimer();
    if (!options.hasActiveFileEvents()) this.startTimer();
  }

  /**
   *
   * @param target
   * @environment
   */
  invalidate(target?: string): void {
    this.cache.invalidate(target);
    this.pending = true;
    this.cancelTimer();
  }

  /**
   *
   * @environment
   */
  cancelTimer(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
  }

  /**
   *
   * @environment
   */
  dispose(): void {
    this.pending = false;
    this.loading = false;
    this.cancelTimer();
  }

  private startTimer(): void {
    this.timer = setTimeout(() => {
      this.timer = undefined;
      const options = this.options;
      this.options = undefined;
      if (!options || options.hasActiveFileEvents()) return;
      this.pending = false;
      this.queue = this.queue
        .then(async () => {
          if (options.revision !== this.optionsRevision) return;
          const force = this.force;
          this.force = false;
          if (force) await refreshGitHubBugIssues(false);
          const report = await this.cache.refresh(
            options.root,
            options.sourceRoots,
            options.documentationRoot,
            options.label,
            force,
          );
          this.loading = false;
          options.onReport(report);
        })
        .catch((error: unknown) => {
          this.loading = false;
          options.onError(error);
        });
    }, 150);
  }

  private optionsRevision = 0;
}

export class BugDashboardCache {
  private readonly local = new Map<string, LocalBug[]>();
  private revision = 0;
  private readonly sourceInventory = new SourceInventoryCache();
  private reconciledAt?: number;
  private reconciledKey?: string;
  private remoteRevision = 0;
  private readonly remotes = new Map<
    string,
    { repository: string; checkedAt: number }
  >();
  private readonly sourceVersions = new Map<
    string,
    { version: FileVersion; hasBugs: boolean }
  >();
  private readonly files = new Map<
    string,
    {
      source: string;
      markdown?: string;
      markdownVersion?: FileVersion;
      documentationPath: string;
      bugs: LocalBug[];
    }
  >();
  private readonly documentationSources = new Map<string, Set<string>>();
  private readonly repositories = new Map<string, RepositorySnapshot>();
  private readonly failures = new Map<
    string,
    { error: string; attemptedAt: number }
  >();

  constructor(
    private readonly storage?: Memento,
    private readonly getCacheRefreshMs = () =>
      DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS * 1000,
  ) {}

  /**
   *
   * @param now
   * @param intervalMs
   * @returns
   * @environment
   */
  needsReconciliation(now: number, intervalMs: number): boolean {
    return (
      this.reconciledAt === undefined ||
      now < this.reconciledAt ||
      now - this.reconciledAt >= intervalMs
    );
  }

  /**
   *
   * @param target
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidate(target?: string): void {
    this.revision++;
    this.sourceInventory.invalidate(target);
    if (!target) {
      this.sourceVersions.clear();
      this.files.clear();
      this.documentationSources.clear();
      this.reconciledAt = undefined;
      this.reconciledKey = undefined;
      return;
    }
    const knownSource = this.sourceVersions.has(target);
    const docSources = this.documentationSources.get(target);
    if (knownSource || docSources) {
      this.sourceVersions.delete(target);
      if (docSources)
        for (const file of docSources) this.deleteFile(file);
      return;
    }
    for (const file of this.sourceVersions.keys()) {
      if (isInsideRoot(target, file)) this.sourceVersions.delete(file);
    }
    for (const [file, cached] of this.files) {
      if (isInsideRoot(target, cached.documentationPath)) this.deleteFile(file);
    }
  }

  private deleteFile(file: string): void {
    const cached = this.files.get(file);
    if (!cached) return;
    this.files.delete(file);
    const sources = this.documentationSources.get(cached.documentationPath);
    sources?.delete(file);
    if (!sources?.size)
      this.documentationSources.delete(cached.documentationPath);
  }

  /**
   * Refreshes the bug dashboard report by collecting local and GitHub repository bugs.
   * @param root The root directory of the repository.
   * @param sourceRoots The source directories to analyze for local bugs.
   * @param docRoot The root directory of the documentation.
   * @param label The GitHub label to filter issues by.
   * @param force Whether to force refresh the report, ignoring cached data.
   * @returns The bug dashboard report containing local and repository bugs.
   * @environment Needs review. Observed imports: `../errorMessage`, `../fileSync/markdown/githubBugIssues`.
   */
  async refresh(
    root: string,
    sourceRoots: string[],
    docRoot: string,
    label: string,
    force = false,
  ): Promise<BugDashboardReport> {
    label = label.trim();
    const report: BugDashboardReport = { bugs: [], label, stale: false };
    try {
      this.local.set(
        root,
        await this.readLocalBugs(root, sourceRoots, docRoot, force),
      );
    } catch (error) {
      this.invalidate();
      console.error("Failed to collect JSDoc bugs:", error);
      report.localError = getErrorMessage(error);
      report.stale = true;
    }
    let issues: RepositoryBug[] = [];
    let key: string | undefined;
    try {
      if (!label.trim())
        throw new Error("The GitHub bug label cannot be empty.");
      const cachedRemote = this.remotes.get(root);
      const now = Date.now();
      if (
        !force &&
        cachedRemote &&
        now >= cachedRemote.checkedAt &&
        now - cachedRemote.checkedAt < this.getCacheRefreshMs()
      ) {
        report.repository = cachedRemote.repository;
      } else {
        this.remotes.delete(root);
        const revision = ++this.remoteRevision;
        const { stdout } = await runGit(
          "git",
          ["-C", root, "config", "--get-regexp", "^remote\\..*\\.url$"],
          { timeout: 10_000 },
        );
        report.repository = parseGitHubRemoteRepo(stdout);
        if (revision === this.remoteRevision)
          this.remotes.set(root, {
            repository: report.repository,
            checkedAt: Date.now(),
          });
      }
      key = `githubBugRepository:${root}:${report.repository.toLowerCase()}:${label}`;
      let cached = this.repositories.get(key);
      if (!cached) {
        const saved = this.storage?.get<unknown>(key);
        if (saved !== undefined) {
          if (
            !saved ||
            typeof saved !== "object" ||
            !("checkedAt" in saved) ||
            typeof saved.checkedAt !== "number" ||
            !Number.isFinite(saved.checkedAt) ||
            !("issues" in saved) ||
            !Array.isArray(saved.issues) ||
            !saved.issues.every(isRepoBug)
          )
            throw new Error("The cached GitHub repository bugs are invalid.");
          cached = { issues: saved.issues, checkedAt: saved.checkedAt };
          this.repositories.set(key, cached);
        }
      }
      const failure = this.failures.get(key);
      if (
        !force &&
        failure &&
        Date.now() - failure.attemptedAt < GITHUB_BUG_CACHE_DURATION_MS
      )
        throw new Error(failure.error);
      this.failures.delete(key);
      if (
        force ||
        !cached ||
        Date.now() - cached.checkedAt >= GITHUB_BUG_CACHE_DURATION_MS
      ) {
        cached = {
          issues: await fetchOpenRepoBugs(
            report.repository,
            label,
            force,
          ),
          checkedAt: Date.now(),
        };
        await recordOpenGitHubBugIssues(
          root,
          cached.issues.map((issue) => issue.issueUrl),
        );
        await this.storage?.update(key, cached);
        this.repositories.set(key, cached);
        this.failures.delete(key);
      }
      issues = cached.issues;
      report.checkedAt = cached.checkedAt;
    } catch (error) {
      console.error("Failed to list GitHub repository bugs:", error);
      report.error = getErrorMessage(error);
      if (key && !this.failures.has(key))
        this.failures.set(key, {
          error: report.error,
          attemptedAt: Date.now(),
        });
      else if (key && force)
        this.failures.set(key, {
          error: report.error,
          attemptedAt: Date.now(),
        });
      report.stale = true;
      const cached = key ? this.repositories.get(key) : undefined;
      if (cached) {
        issues = cached.issues;
        report.checkedAt = cached.checkedAt;
      }
    }
    report.bugs = mergeBugs(root, this.local.get(root) ?? [], issues);
    return report;
  }

  private async readLocalBugs(
    root: string,
    sourceRoots: string[],
    documentationRoot: string,
    force: boolean,
  ): Promise<LocalBug[]> {
    const revision = this.revision;
    const key = JSON.stringify([
      root,
      sourceRoots,
      documentationRoot,
      [...IGNORE_FILE_EXTENSIONS],
      [...IGNORED_DIRECTORIES],
      [...IGNORED_FILES],
      WATCHED_FILE_PATTERN.source,
      WATCHED_FILE_PATTERN.flags,
    ]);
    const now = Date.now();
    const reconcile =
      force ||
      this.reconciledKey !== key ||
      this.needsReconciliation(now, this.getCacheRefreshMs());
    const files = await this.sourceInventory.load(
      sourceRoots,
      JSON.stringify([
        root,
        sourceRoots,
        [...IGNORE_FILE_EXTENSIONS],
        [...IGNORED_DIRECTORIES],
        [...IGNORED_FILES],
        WATCHED_FILE_PATTERN.source,
        WATCHED_FILE_PATTERN.flags,
      ]),
      this.getCacheRefreshMs(),
      async () => {
        const found = await Promise.all(sourceRoots.map(collectWatchedFiles));
        const unique = new Set<string>();
        for (const files of found) for (const file of files) unique.add(file);
        return [...unique];
      },
      reconcile,
    );
    const project = new Project({ useInMemoryFileSystem: true });
    const filesToCheck = reconcile
      ? files
      : files.filter((file) => {
          const previous = this.sourceVersions.get(file);
          if (!previous) return true;
          if (!previous.hasBugs) return false;
          const cached = this.files.get(file);
          return !cached || !cached.markdownVersion;
        });
    const updated = new Map<string, LocalBug[]>();
    for (
      let index = 0;
      index < filesToCheck.length;
      index += SOURCE_READ_BATCH_SIZE
    ) {
      const batchFiles = filesToCheck.slice(
        index,
        index + SOURCE_READ_BATCH_SIZE,
      );
      const batch = await Promise.all(
        batchFiles.map(async (file) => {
          const previousVersion = this.sourceVersions.get(file);
          let version = previousVersion?.version;
          if (reconcile || !version) {
            const stat = await fs.stat(file);
            version = {
              mtimeMs: stat.mtimeMs,
              ctimeMs: stat.ctimeMs,
              size: stat.size,
            };
          }
          const cached = this.files.get(file);
          const unchanged =
            !force && sameVersion(previousVersion?.version, version);
          const source =
            unchanged && !previousVersion?.hasBugs
              ? undefined
              : unchanged && cached
                ? cached.source
                : await fs.readFile(file, "utf8");
          const relative = path.relative(root, file);
          if (!source?.includes("@bug")) {
            if (revision === this.revision) {
              if (!unchanged) trackGitHubBugIssues(relative, [], root);
              this.deleteFile(file);
              this.sourceVersions.set(file, { version, hasBugs: false });
            }
            return [];
          }
          const docRelative = mapSourcePathToDocPath(
            file,
            root,
            sourceRoots,
          );
          const docPath = path.join(
            documentationRoot,
            path.extname(docRelative)
              ? repExt(docRelative, ".md")
              : ".md",
          );
          let markdown: string | undefined;
          let markdownVersion: FileVersion | undefined;
          if (
            !reconcile &&
            cached?.documentationPath === docPath &&
            cached.markdownVersion
          ) {
            markdown = cached.markdown;
            markdownVersion = cached.markdownVersion;
          } else {
            try {
              const stat = await fs.stat(docPath);
              markdownVersion = {
                mtimeMs: stat.mtimeMs,
                ctimeMs: stat.ctimeMs,
                size: stat.size,
              };
              markdown =
                !force &&
                cached?.documentationPath === docPath &&
                sameVersion(cached.markdownVersion, markdownVersion)
                  ? cached.markdown
                  : await fs.readFile(docPath, "utf8");
            } catch (error) {
              if (!isMissingFileError(error)) throw error;
              markdownVersion = undefined;
            }
          }
          if (revision === this.revision)
            this.sourceVersions.set(file, { version, hasBugs: true });
          if (
            cached?.source === source &&
            cached.markdown === markdown &&
            cached.documentationPath === docPath
          ) {
            if (revision === this.revision)
              cached.markdownVersion = markdownVersion;
            return cached.bugs;
          }
          const parsed = project.createSourceFile(file, source, {
            overwrite: true,
          });
          const sections =
            markdown === undefined ? undefined : getUniqueFunctionSections(markdown);
          const bugs: LocalBug[] = extractJsDocBugsFromSource(parsed, true).map(
            (description) => ({
              description,
              location: {
                sourcePath: file,
                sourceLine: 0,
                documentationPath:
                  markdown === undefined ? undefined : docPath,
              },
            }),
          );
          const functions = getExportedFunctions(parsed, true).flatMap(({ name, node }) => {
            const descriptions = getFunctionBugDescriptions(node);
            return descriptions.length
              ? [{ name, descriptions, offset: node.getStart(), section: sections?.get(name) }]
              : [];
          });
          const sourceLines = lineNumbersAtOffsets(source, functions.map(({ offset }) => offset));
          const docLines = markdown === undefined
            ? undefined
            : lineNumbersAtOffsets(markdown, functions.flatMap(({ section }) => section ? [section.start] : []));
          for (const { name, descriptions, offset, section } of functions) {
            for (const description of descriptions) {
              bugs.push({
                description,
                location: {
                  sourcePath: file,
                  sourceLine: sourceLines.get(offset)!,
                  functionName: name,
                  documentationPath: section ? docPath : undefined,
                  documentationLine:
                    section && markdown
                      ? docLines?.get(section.start)
                      : undefined,
                },
              });
            }
          }
          project.removeSourceFile(parsed);
          if (revision === this.revision) {
            trackGitHubBugIssues(
              relative,
              bugs.map((bug) => bug.description),
              root,
            );
            this.deleteFile(file);
            this.files.set(file, {
              source,
              markdown,
              markdownVersion,
              documentationPath: docPath,
              bugs,
            });
            const sources =
              this.documentationSources.get(docPath) ??
              new Set<string>();
            sources.add(file);
            this.documentationSources.set(docPath, sources);
          }
          return bugs;
        }),
      );
      for (const [position, file] of batchFiles.entries())
        updated.set(file, batch[position]);
    }
    const results: LocalBug[] = [];
    for (const file of files)
      results.push(...(updated.get(file) ?? this.files.get(file)?.bugs ?? []));
    if (revision === this.revision) {
      const currentFiles = new Set(files);
      for (const file of this.sourceVersions.keys()) {
        if (isInsideRoot(root, file) && !currentFiles.has(file))
          this.sourceVersions.delete(file);
      }
      for (const file of this.files.keys()) {
        if (isInsideRoot(root, file) && !currentFiles.has(file)) {
          trackGitHubBugIssues(path.relative(root, file), [], root);
          this.deleteFile(file);
        }
      }
      if (reconcile) {
        this.reconciledAt = Date.now();
        this.reconciledKey = key;
      }
    }
    return results;
  }
}
