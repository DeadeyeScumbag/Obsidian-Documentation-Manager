import {
  fetchGitHubBugResponse,
  getGitHubBugAuthentication,
  getGitHubBugIssueUrl,
} from "../fileSync/markdown/githubBugIssues";

const GITHUB_PAGE_SIZE = 100;

export interface RepositoryBug {
  title: string;
  issueUrl: string;
  issueNumber: number;
}

/**
 * Parses the GitHub remote repository information from the given remotes string.
 * @param remotes The string containing Git remote configurations.
 * @returns The GitHub repository in the format `owner/repository`.
 * @environment Needs review. Observed imports: none.
 */
export function parseGitHubRemoteRepo(remotes: string): string {
  const candidates = new Map<string, string>();
  const origins = new Map<string, string>();
  let start = 0;
  while (start <= remotes.length) {
    const newline = remotes.indexOf("\n", start);
    const end = newline === -1 ? remotes.length : newline;
    let line = remotes.slice(
      start,
      newline === -1 ? end : remotes[end - 1] === "\r" ? end - 1 : end,
    );
    const remote = /^remote\.(.+)\.url\s+(.+)$/.exec(line.trim());
    if (remote) {
      const match =
        /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([A-Za-z0-9-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i.exec(
          remote[2],
        );
      if (match && ![".", ".."].includes(match[2])) {
        const repo = `${match[1]}/${match[2]}`;
        const key = repo.toLowerCase();
        candidates.set(key, repo);
        if (remote[1] === "origin") origins.set(key, repo);
      }
    }
    if (newline === -1) break;
    start = newline + 1;
  }
  const repositories = [...(origins.size ? origins : candidates).values()];
  if (repositories.length === 1) return repositories[0];
  throw new Error(
    repositories.length
      ? "Multiple GitHub repositories were found. Set a GitHub origin remote to choose one."
      : "No GitHub Git remote was found. Configure a GitHub remote to list repository bugs.",
  );
}

/**
 * Checks if the given value conforms to the `RepositoryBug` interface.
 * @param value The value to check.
 * @returns `true` if the value is a valid repository bug, otherwise `false`.
 * @environment Needs review. Observed imports: `../fileSync/markdown/githubBugIssues`.
 */
export function isRepoBug(value: unknown): value is RepositoryBug {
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
export async function fetchOpenRepoBugs(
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
        !isRepoBug(bug) ||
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
