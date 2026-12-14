import type * as vscode from "vscode";
import path from "node:path";
import { projectRoot } from "../../config";
import { getErrorMessage } from "../../errorMessage";

type IssueState = "open" | "closed";
interface CachedIssue {
  state: IssueState;
  checkedAt: number;
}
interface WorkspaceIssues {
  issues: Map<string, CachedIssue>;
  sources: Map<string, Set<string>>;
  attempted: Map<string, number>;
  changed: Set<string>;
}

export const GITHUB_BUG_CACHE_DURATION_MS = 5 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 10_000;
const workspaces = new Map<string, WorkspaceIssues>();
let storage: vscode.Memento | undefined;
let onChange:
  | ((root: string, sources: string[]) => Promise<boolean | void>)
  | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let pending: Promise<void> = Promise.resolve();
let generation = 0;
const pendingRoots = new Set<string>();
const listeners = new Set<(root: string) => void>();
class GitHubRateLimitError extends Error {}

/**
 * Returns the GitHub issue URL if it exists in the description, otherwise undefined.
 * @param description The text to search for a GitHub issue URL.
 * @returns The GitHub issue URL if found, otherwise undefined.
 * @environment Node.js
 */
export function getGitHubBugIssueUrl(description: string): string | undefined {
  const url =
    /https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+\/issues\/[1-9]\d*(?![\w/#?%-]|\.\w)/.exec(
      description,
    )?.[0];
  if (!url || new URL(url).pathname !== url.slice("https://github.com".length))
    return undefined;
  return url;
}

function workspace(root: string): WorkspaceIssues {
  const existing = workspaces.get(root);
  if (existing) return existing;
  const result: WorkspaceIssues = {
    issues: new Map(),
    sources: new Map(),
    attempted: new Map(),
    changed: new Set(),
  };
  const saved = storage?.get<unknown>(`githubBugIssues:${root}`);
  if (saved !== undefined) {
    if (
      !saved ||
      typeof saved !== "object" ||
      !("issues" in saved) ||
      !Array.isArray(saved.issues) ||
      !("sources" in saved) ||
      !Array.isArray(saved.sources)
    )
      throw new Error("The GitHub bug issue cache is invalid.");
    for (const entry of saved.issues) {
      if (
        !Array.isArray(entry) ||
        entry.length !== 2 ||
        typeof entry[0] !== "string" ||
        getGitHubBugIssueUrl(entry[0]) !== entry[0] ||
        !entry[1] ||
        typeof entry[1] !== "object" ||
        !("state" in entry[1]) ||
        (entry[1].state !== "open" && entry[1].state !== "closed") ||
        !("checkedAt" in entry[1]) ||
        typeof entry[1].checkedAt !== "number" ||
        !Number.isFinite(entry[1].checkedAt)
      )
        throw new Error("The GitHub bug issue cache is invalid.");
      result.issues.set(entry[0], {
        state: entry[1].state,
        checkedAt: entry[1].checkedAt,
      });
    }
    for (const entry of saved.sources) {
      if (
        !Array.isArray(entry) ||
        entry.length !== 2 ||
        typeof entry[0] !== "string" ||
        path.isAbsolute(entry[0]) ||
        entry[0].split(/[\\/]/).includes("..") ||
        !Array.isArray(entry[1]) ||
        !entry[1].every(
          (url: unknown) =>
            typeof url === "string" && getGitHubBugIssueUrl(url) === url,
        )
      )
        throw new Error("The GitHub bug source cache is invalid.");
      result.sources.set(entry[0], new Set<string>(entry[1]));
    }
    if ("changed" in saved) {
      if (
        !Array.isArray(saved.changed) ||
        !saved.changed.every(
          (url: unknown) =>
            typeof url === "string" && getGitHubBugIssueUrl(url) === url,
        )
      )
        throw new Error("The pending GitHub bug refresh cache is invalid.");
      for (const url of saved.changed) result.changed.add(url);
    }
  }
  workspaces.set(root, result);
  return result;
}

/**
 * Returns the state of the GitHub issue referenced in the description, if available.
 * @param description The text containing the GitHub issue URL.
 * @param root The root directory of the workspace.
 * @returns The state of the GitHub issue ("open", "closed", or "unverified") if available, otherwise undefined.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function getGitHubBugIssueState(
  description: string,
  root?: string,
): IssueState | undefined {
  const url = getGitHubBugIssueUrl(description);
  return url && storage
    ? workspace(root ?? projectRoot).issues.get(url)?.state
    : undefined;
}

/**
 * Determines whether the GitHub issue referenced in the description is visible (not closed).
 * @param description The text containing the GitHub issue URL.
 * @returns `true` if the GitHub issue is visible (not closed), otherwise `false`.
 * @environment Needs review. Observed imports: `../../config`, `./githubBugIssues`.
 */
export function isGitHubBugVisible(description: string): boolean {
  return getGitHubBugIssueState(description) !== "closed";
}

function isDue(data: WorkspaceIssues, url: string, now: number): boolean {
  return (
    now -
      Math.max(
        data.issues.get(url)?.checkedAt ?? 0,
        data.attempted.get(url) ?? 0,
      ) >=
    GITHUB_BUG_CACHE_DURATION_MS
  );
}

/**
 * Registers a listener that is called whenever the state of GitHub bug issues changes for a workspace.
 * @param listener The callback function to invoke when GitHub bug issues change.
 * @returns A disposable object that can be used to unregister the listener.
 * @environment Needs review. Observed imports: `../../config`, `./githubBugIssues`.
 */
export function onDidChangeGitHubBugIssues(
  listener: (root: string) => void,
): vscode.Disposable {
  listeners.add(listener);
  return {
    dispose: () => {
      listeners.delete(listener);
    },
  };
}

function scheduleRefresh(root: string): void {
  pendingRoots.add(root);
  if (!timer) {
    timer = setTimeout(() => {
      timer = undefined;
      for (const root of pendingRoots) void refresh(root, false);
      pendingRoots.clear();
    }, 0);
  }
}

function issueSnapshot(
  data: WorkspaceIssues,
  changed: Iterable<string> = data.changed,
) {
  return {
    issues: [...data.issues],
    sources: [...data.sources].map(([source, urls]) => [source, [...urls]]),
    changed: [...changed],
  };
}

/**
 * Records the specified GitHub bug issues as open for a given workspace.
 * @param root The root path of the workspace.
 * @param urls The URLs of the GitHub issues to record as open.
 * @returns A promise that resolves once the issues have been recorded.
 * @environment Needs review. Observed imports: `../../config`, `./githubBugIssues`.
 */
export async function recordOpenGitHubBugIssues(
  root: string,
  urls: Iterable<string>,
): Promise<void> {
  if (!storage) return;
  const activeGeneration = generation;
  const data = workspace(root);
  let recorded = false;
  const knownUrls = new Set([
    ...data.issues.keys(),
    ...[...data.sources.values()].flatMap((urls) => [...urls]),
  ]);
  for (const url of urls) {
    if (getGitHubBugIssueUrl(url) !== url)
      throw new Error("The GitHub issue URL is invalid.");
    const aliases = [
      url,
      ...[...knownUrls].filter(
        (known) => known !== url && known.toLowerCase() === url.toLowerCase(),
      ),
    ];
    for (const alias of aliases) {
      if (data.issues.get(alias)?.state !== "open") data.changed.add(alias);
      data.issues.set(alias, { state: "open", checkedAt: Date.now() });
    }
    recorded = true;
  }
  if (recorded) {
    await storage.update(`githubBugIssues:${root}`, issueSnapshot(data));
    if (activeGeneration === generation) scheduleRefresh(root);
  }
}

/**
 * Tracks the specified GitHub bug issues for a given source path within a workspace.
 * @param sourcePath The relative path of the source file containing the GitHub issue references.
 * @param descriptions The descriptions containing GitHub issue URLs to track.
 * @param root The root path of the workspace.
 * @environment Needs review. Observed imports: `../../config`, `./githubBugIssues`.
 */
export function trackGitHubBugIssues(
  sourcePath: string,
  descriptions: Iterable<string>,
  root = projectRoot,
): void {
  if (!storage) return;
  if (path.isAbsolute(sourcePath) || sourcePath.split(/[\\/]/).includes(".."))
    throw new Error(
      "The GitHub bug source path must stay inside its workspace.",
    );
  const data = workspace(root);
  const urls = new Set<string>();
  for (const description of descriptions) {
    const url = getGitHubBugIssueUrl(description);
    if (url) urls.add(url);
  }
  const previous = data.sources.get(sourcePath);
  const referencesChanged =
    previous?.size !== urls.size ||
    [...urls].some((url) => !previous?.has(url));
  if (urls.size) data.sources.set(sourcePath, urls);
  else data.sources.delete(sourcePath);
  if (
    (urls.size || previous) &&
    (referencesChanged ||
      data.changed.size ||
      [...urls].some((url) => isDue(data, url, Date.now())))
  )
    scheduleRefresh(root);
}

/**
 *
 * Initializes the GitHub bug issue tracking system with the specified workspace storage and change listener.
 * @param workspaceStorage The workspace storage to use for persisting GitHub bug issue data.
 * @param changed The callback function to invoke when GitHub bug issues change for a workspace.
 * @returns A disposable object that can be used to clean up the tracking system.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function initializeGitHubBugIssues(
  workspaceStorage: vscode.Memento,
  changed: (root: string, sources: string[]) => Promise<boolean | void>,
): vscode.Disposable {
  generation++;
  if (timer) clearTimeout(timer);
  timer = undefined;
  pendingRoots.clear();
  storage = workspaceStorage;
  onChange = changed;
  workspaces.clear();
  return {
    dispose() {
      generation++;
      if (timer) clearTimeout(timer);
      timer = undefined;
      storage = undefined;
      onChange = undefined;
      workspaces.clear();
      pendingRoots.clear();
    },
  };
}

/**
 * Retrieves the GitHub authentication session for accessing GitHub bug issues.
 * @param authenticate Whether to prompt the user for authentication if no session exists.
 * @returns A promise that resolves to the GitHub authentication session, or undefined if no session is available.
 * @environment Needs review. Observed imports: `vscode`.
 */
export async function getGitHubBugAuthentication(
  authenticate: boolean,
): Promise<vscode.AuthenticationSession | undefined> {
  const api = await import("vscode");
  const session = await api.authentication.getSession(
    "github",
    ["repo"],
    authenticate ? { createIfNone: true } : { silent: true },
  );
  if (session || authenticate) return session;
  return api.authentication.getSession("github", ["read:user"], {
    silent: true,
  });
}

/**
 * Fetches the response for a GitHub bug issue using the specified URL and authentication token.
 * @param url The URL of the GitHub bug issue.
 * @param token The GitHub authentication token, if available.
 * @returns A promise that resolves to the fetch response for the GitHub bug issue.
 * @environment Needs review. Observed runtime references: `fetch`.
 */
export async function fetchGitHubBugResponse(
  url: string,
  token: string | undefined,
): Promise<Response> {
  if (new URL(url).origin !== "https://api.github.com")
    throw new Error("GitHub bugs can only be read from the GitHub API.");
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    const rateLimited =
      response.status === 429 ||
      (response.status === 403 &&
        response.headers.get("x-ratelimit-remaining") === "0");
    if (rateLimited)
      throw new GitHubRateLimitError(
        "GitHub rate limit reached. Retry Refresh GitHub Bugs later.",
      );
    throw new Error(
      `GitHub returned HTTP ${response.status} for ${url}. Check repository access.`,
    );
  }
  return response;
}

async function fetchIssue(
  url: string,
  token: string | undefined,
): Promise<IssueState> {
  const response = await fetchGitHubBugResponse(
    `https://api.github.com/repos${new URL(url).pathname}`,
    token,
  );
  const body: unknown = await response.json();
  if (
    !body ||
    typeof body !== "object" ||
    !("state" in body) ||
    (body.state !== "open" && body.state !== "closed") ||
    "pull_request" in body
  )
    throw new Error(`GitHub returned an invalid issue for ${url}.`);
  return body.state;
}

function refresh(
  root: string,
  authenticate: boolean,
  announce = authenticate,
): Promise<void> {
  const activeGeneration = generation;
  const task = async () => {
    if (!storage || activeGeneration !== generation) return;
    const api = await import("vscode");
    const errors: string[] = [];
    let refreshed = 0;
    let notify = false;
    try {
      const data = workspace(root);
      notify = data.changed.size > 0;
      const now = Date.now();
      const urls = [
        ...new Set([...data.sources.values()].flatMap((urls) => [...urls])),
      ].filter((url) => authenticate || isDue(data, url, now));
      for (const url of urls) data.attempted.set(url, now);
      let session: vscode.AuthenticationSession | undefined;
      if (urls.length) {
        session = await getGitHubBugAuthentication(authenticate);
      }
      for (const url of urls) {
        if (activeGeneration !== generation) return;
        try {
          const state = await fetchIssue(url, session?.accessToken);
          if (activeGeneration !== generation) return;
          if (data.issues.get(url)?.state !== state) data.changed.add(url);
          notify ||= data.changed.size > 0;
          data.issues.set(url, { state, checkedAt: Date.now() });
          refreshed++;
        } catch (error) {
          if (activeGeneration !== generation) return;
          errors.push(getErrorMessage(error));
          if (error instanceof GitHubRateLimitError) break;
        }
      }
      await storage?.update(`githubBugIssues:${root}`, issueSnapshot(data));
      if (activeGeneration !== generation) return;
      if (data.changed.size) {
        const sources = [...data.sources]
          .filter(([, urls]) => [...urls].some((url) => data.changed.has(url)))
          .map(([source]) => source);
        const applied = await onChange?.(root, sources);
        if (activeGeneration !== generation) return;
        if (applied !== false) {
          await storage?.update(
            `githubBugIssues:${root}`,
            issueSnapshot(data, []),
          );
          data.changed.clear();
        }
      }
    } catch (error) {
      if (activeGeneration !== generation) return;
      errors.push(getErrorMessage(error));
    }
    if (errors.length) {
      console.error("Failed to refresh GitHub bugs:", errors);
      void api.window.showWarningMessage(
        `Failed to refresh GitHub bugs: ${errors[0]} Unverified bugs remain visible; previously confirmed status is retained.`,
      );
    } else if (authenticate && announce) {
      void api.window.showInformationMessage(
        refreshed
          ? `Refreshed ${refreshed} GitHub bug issues.`
          : "No tracked GitHub bug issues. Sync documentation to discover @bug issue links.",
      );
    }
    if (notify) for (const listener of listeners) listener(root);
  };
  pending = pending.then(task, task);
  return pending;
}

/**
 * Refreshes the GitHub bug issues for the current project root.
 * @param announce Whether to show an information message upon completion.
 * @returns A promise that resolves when the refresh operation is complete.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function refreshGitHubBugIssues(announce = true): Promise<void> {
  return refresh(projectRoot, true, announce);
}
