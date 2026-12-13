import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import type { Memento } from "vscode";
import { Project } from "ts-morph";
import { getErrorMessage } from "../errorMessage";
import { collectWatchedFiles } from "../fileSync/fileWatchers";
import { isMissingFileError } from "../fileSync/errorHandling/checks";
import {
  isInsideRoot,
  mapSourcePathToDocumentationPath,
} from "../fileSync/paths";
import { getExportedFunctions } from "../fileSync/tsParsing/functionDeclarations";
import { getFunctionBugDescriptions } from "../fileSync/tsParsing/functionBugs";
import { extractJsDocBugs } from "../fileSync/markdown/jsDocBugs";
import { getFunctionSections } from "../fileSync/markdown/blocks/propTables";
import {
  fetchGitHubBugResponse,
  getGitHubBugAuthentication,
  getGitHubBugIssueState,
  getGitHubBugIssueUrl,
  GITHUB_BUG_CACHE_DURATION_MS,
  trackGitHubBugIssues,
  recordOpenGitHubBugIssues,
} from "../fileSync/markdown/githubBugIssues";

const runGit = promisify(execFile);
const SOURCE_READ_BATCH_SIZE = 8;
const GITHUB_PAGE_SIZE = 100;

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

interface RepositoryBug {
  title: string;
  issueUrl: string;
  issueNumber: number;
}

interface RepositorySnapshot {
  issues: RepositoryBug[];
  checkedAt: number;
}

/**
 * Parses the GitHub remote repository information from the given remotes string.
 * @param remotes The string containing Git remote configurations.
 * @returns The GitHub repository in the format `owner/repository`.
 * @environment Needs review. Observed imports: none.
 */
export function parseGitHubRemoteRepository(remotes: string): string {
  const candidates = remotes
    .trim()
    .split(/\r?\n/)
    .flatMap((line) => {
      const remote = /^remote\.(.+)\.url\s+(.+)$/.exec(line);
      if (!remote) return [];
      const match =
        /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([A-Za-z0-9-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i.exec(
          remote[2],
        );
      if (!match || [".", ".."].includes(match[2])) return [];
      return [{ name: remote[1], repository: `${match[1]}/${match[2]}` }];
    });
  const origins = candidates.filter((remote) => remote.name === "origin");
  const repositories = [
    ...new Map(
      (origins.length ? origins : candidates).map(({ repository }) => [
        repository.toLowerCase(),
        repository,
      ]),
    ).values(),
  ];
  if (repositories.length === 1) return repositories[0];
  throw new Error(
    repositories.length
      ? "Multiple GitHub repositories were found. Set a GitHub origin remote to choose one."
      : "No GitHub Git remote was found. Configure a GitHub remote to list repository bugs.",
  );
}

function isRepositoryBug(value: unknown): value is RepositoryBug {
  return (
    !!value &&
    typeof value === "object" &&
    "title" in value &&
    typeof value.title === "string" &&
    "issueUrl" in value &&
    typeof value.issueUrl === "string" &&
    getGitHubBugIssueUrl(value.issueUrl) === value.issueUrl &&
    "issueNumber" in value &&
    typeof value.issueNumber === "number" &&
    Number.isSafeInteger(value.issueNumber) &&
    value.issueNumber > 0
  );
}

/**
 * Fetches the open issues labeled with the specified label from the given GitHub repository.
 * @param repository The GitHub repository in the format `owner/repository`.
 * @param label The label to filter open issues by.
 * @param authenticate Whether to authenticate the request using GitHub credentials.
 * @returns A promise that resolves to an array of repository bugs.
 * @environment Needs review. Observed imports: `../fileSync/markdown/githubBugIssues`.
 */
export async function fetchOpenRepositoryBugs(
  repository: string,
  label: string,
  authenticate: boolean,
): Promise<RepositoryBug[]> {
  const session = await getGitHubBugAuthentication(authenticate);
  const issues = new Map<string, RepositoryBug>();
  for (let page = 1; ; page++) {
    const query = new URLSearchParams({
      state: "open",
      labels: label,
      per_page: String(GITHUB_PAGE_SIZE),
      page: String(page),
    });
    const response = await fetchGitHubBugResponse(
      `https://api.github.com/repos/${repository}/issues?${query}`,
      session?.accessToken,
    );
    const body: unknown = await response.json();
    if (!Array.isArray(body))
      throw new Error("GitHub returned an invalid repository issue list.");
    const entries: unknown[] = body;
    for (const issue of entries) {
      if (
        !issue ||
        typeof issue !== "object" ||
        !("state" in issue) ||
        (issue.state !== "open" && issue.state !== "closed")
      )
        throw new Error("GitHub returned an invalid repository issue.");
      if ("pull_request" in issue || issue.state === "closed") continue;
      if (!("title" in issue) || !("html_url" in issue) || !("number" in issue))
        throw new Error("GitHub returned an invalid repository issue.");
      const bug = {
        title: issue.title,
        issueUrl: issue.html_url,
        issueNumber: issue.number,
      };
      if (
        !isRepositoryBug(bug) ||
        new URL(bug.issueUrl).pathname.toLowerCase() !==
          `/${repository}/issues/${bug.issueNumber}`.toLowerCase()
      )
        throw new Error("GitHub returned an invalid repository issue.");
      issues.set(bug.issueUrl.toLowerCase(), bug);
    }
    const next = /<([^>]+)>;\s*rel="next"/.exec(
      response.headers.get("link") ?? "",
    );
    if (!next) break;
    const nextPage = new URL(next[1]);
    if (
      !body.length ||
      nextPage.origin !== "https://api.github.com" ||
      nextPage.pathname.toLowerCase() !==
        `/repos/${repository}/issues`.toLowerCase() ||
      Number(nextPage.searchParams.get("page")) !== page + 1
    )
      throw new Error("GitHub returned invalid issue pagination.");
  }
  return [...issues.values()];
}

function mergeBugs(
  root: string,
  local: LocalBug[],
  issues: RepositoryBug[],
): DashboardBug[] {
  issues = issues.filter(
    (issue) => getGitHubBugIssueState(issue.issueUrl, root) !== "closed",
  );
  const bugs = new Map<string, DashboardBug>();
  const openUrls = new Set(issues.map((issue) => issue.issueUrl.toLowerCase()));
  for (const { description, location } of local) {
    const issueUrl = getGitHubBugIssueUrl(description);
    const state = getGitHubBugIssueState(description, root);
    if (
      state === "closed" &&
      (!issueUrl || !openUrls.has(issueUrl.toLowerCase()))
    )
      continue;
    const key =
      issueUrl?.toLowerCase() ??
      JSON.stringify([location.sourcePath, location.functionName, description]);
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
    if (text && !bug.descriptions.includes(text)) bug.descriptions.push(text);
    if (
      !bug.locations.some(
        (existing) =>
          existing.sourcePath === location.sourcePath &&
          existing.functionName === location.functionName,
      )
    )
      bug.locations.push(location);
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

export class BugDashboardCache {
  private readonly local = new Map<string, LocalBug[]>();
  private readonly files = new Map<
    string,
    {
      source: string;
      markdown?: string;
      documentationPath: string;
      bugs: LocalBug[];
    }
  >();
  private readonly repositories = new Map<string, RepositorySnapshot>();
  private readonly failures = new Map<
    string,
    { error: string; attemptedAt: number }
  >();

  constructor(private readonly storage?: Memento) {}

  /**
   * Refreshes the bug dashboard report by collecting local and GitHub repository bugs.
   * @param root The root directory of the repository.
   * @param sourceRoots The source directories to analyze for local bugs.
   * @param documentationRoot The root directory of the documentation.
   * @param label The GitHub label to filter issues by.
   * @param force Whether to force refresh the report, ignoring cached data.
   * @returns The bug dashboard report containing local and repository bugs.
   * @environment Needs review. Observed imports: `../errorMessage`, `../fileSync/markdown/githubBugIssues`.
   */
  async refresh(
    root: string,
    sourceRoots: string[],
    documentationRoot: string,
    label: string,
    force = false,
  ): Promise<BugDashboardReport> {
    label = label.trim();
    const report: BugDashboardReport = { bugs: [], label, stale: false };
    try {
      this.local.set(
        root,
        await this.readLocalBugs(root, sourceRoots, documentationRoot),
      );
    } catch (error) {
      console.error("Failed to collect JSDoc bugs:", error);
      report.localError = getErrorMessage(error);
      report.stale = true;
    }
    let issues: RepositoryBug[] = [];
    let key: string | undefined;
    try {
      if (!label.trim())
        throw new Error("The GitHub bug label cannot be empty.");
      const { stdout } = await runGit(
        "git",
        ["-C", root, "config", "--get-regexp", "^remote\\..*\\.url$"],
        { timeout: 10_000 },
      );
      report.repository = parseGitHubRemoteRepository(stdout);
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
            !saved.issues.every(isRepositoryBug)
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
          issues: await fetchOpenRepositoryBugs(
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
  ): Promise<LocalBug[]> {
    const files = [
      ...new Set(
        (await Promise.all(sourceRoots.map(collectWatchedFiles))).flat(),
      ),
    ];
    const project = new Project({ useInMemoryFileSystem: true });
    const results: LocalBug[] = [];
    for (let index = 0; index < files.length; index += SOURCE_READ_BATCH_SIZE) {
      const batch = await Promise.all(
        files.slice(index, index + SOURCE_READ_BATCH_SIZE).map(async (file) => {
          const source = await fs.readFile(file, "utf8");
          const relative = path.relative(root, file);
          if (!source.includes("@bug")) {
            trackGitHubBugIssues(relative, [], root);
            this.files.delete(file);
            return [];
          }
          const documentRelative = mapSourcePathToDocumentationPath(
            file,
            root,
            sourceRoots,
          );
          const documentationPath = path.join(
            documentationRoot,
            documentRelative.slice(0, -path.extname(documentRelative).length) +
              ".md",
          );
          let markdown: string | undefined;
          try {
            markdown = await fs.readFile(documentationPath, "utf8");
          } catch (error) {
            if (!isMissingFileError(error)) throw error;
          }
          const cached = this.files.get(file);
          if (
            cached?.source === source &&
            cached.markdown === markdown &&
            cached.documentationPath === documentationPath
          )
            return cached.bugs;
          const parsed = project.createSourceFile(file, source, {
            overwrite: true,
          });
          const sections =
            markdown === undefined ? [] : getFunctionSections(markdown);
          const bugs: LocalBug[] = extractJsDocBugs(
            source,
            path.basename(file),
            true,
          ).map((description) => ({
            description,
            location: {
              sourcePath: file,
              sourceLine: 0,
              documentationPath:
                markdown === undefined ? undefined : documentationPath,
            },
          }));
          for (const { name, node } of getExportedFunctions(parsed, true)) {
            const matching = sections.filter(
              (section) => section.name === name,
            );
            const section = matching.length === 1 ? matching[0] : undefined;
            for (const description of getFunctionBugDescriptions(node)) {
              bugs.push({
                description,
                location: {
                  sourcePath: file,
                  sourceLine:
                    source.slice(0, node.getStart()).split("\n").length - 1,
                  functionName: name,
                  documentationPath: section ? documentationPath : undefined,
                  documentationLine:
                    section && markdown
                      ? markdown.slice(0, section.start).split("\n").length - 1
                      : undefined,
                },
              });
            }
          }
          trackGitHubBugIssues(
            relative,
            bugs.map((bug) => bug.description),
            root,
          );
          this.files.set(file, { source, markdown, documentationPath, bugs });
          return bugs;
        }),
      );
      results.push(...batch.flat());
    }
    for (const file of this.files.keys()) {
      if (isInsideRoot(root, file) && !files.includes(file)) {
        trackGitHubBugIssues(path.relative(root, file), [], root);
        this.files.delete(file);
      }
    }
    return results;
  }
}
