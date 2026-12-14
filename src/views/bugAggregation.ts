import {
  getGitHubBugIssueState,
  getGitHubBugIssueUrl,
} from "../fileSync/markdown/githubBugIssues";
import type { BugLocation, DashboardBug } from "./bugDashboard";
import type { RepositoryBug } from "./githubRepositoryBugs";

export interface LocalBug {
  description: string;
  location: BugLocation;
}

/**
 * Merges local bugs and GitHub repository issues into a unified list of dashboard bugs.
 * @param root The root directory of the project.
 * @param local An array of local bugs.
 * @param issues An array of GitHub repository issues.
 * @returns An array of merged dashboard bugs.
 * @environment Needs review. Observed imports: `../fileSync/markdown/githubBugIssues`.
 */
export function mergeBugs(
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
    const key =
      issueUrl?.toLowerCase() ??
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
    const locationKey = JSON.stringify([
      location.sourcePath,
      location.functionName,
    ]);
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
