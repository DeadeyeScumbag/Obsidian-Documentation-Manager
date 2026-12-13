import { beforeEach, afterEach, expect, it, vi } from "vitest";
import type { Memento } from "vscode";

const mocks = vi.hoisted(() => ({
  git: vi.fn(),
  files: new Map<string, string>(),
  sources: [] as string[],
  states: new Map<string, "open" | "closed">(),
  track: vi.fn(),
  authentication: vi.fn(),
  read: vi.fn(),
}));
vi.mock("node:child_process", async () => {
  const { promisify } = await import("node:util");
  return { execFile: Object.assign(vi.fn(), { [promisify.custom]: mocks.git }) };
});
vi.mock("node:fs/promises", () => ({ default: { readFile: mocks.read } }));
vi.mock("../src/config", () => ({ projectRoot: "/workspace", mdCheckboxString: "- [ ]" }));
vi.mock("../src/fileSync/markdown", () => ({}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  collectWatchedFiles: async (root: string) => mocks.sources.filter((file) => file.startsWith(`${root}/`)),
}));
vi.mock("../src/fileSync/paths", async () => {
  const { mapSourcePathToDocumentationPath } = await import("../src/fileSync/paths/docRelative");
  const path = await import("node:path");
  return {
    mapSourcePathToDocumentationPath,
    isInsideRoot: (root: string, file: string) => {
      const relative = path.relative(root, file);
      return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
    },
  };
});
vi.mock("../src/fileSync/markdown/githubBugIssues", async (original) => {
  const actual = await original<typeof import("../src/fileSync/markdown/githubBugIssues")>();
  return {
    ...actual,
    trackGitHubBugIssues: mocks.track,
    getGitHubBugAuthentication: mocks.authentication,
    getGitHubBugIssueState: (description: string) => mocks.states.get(actual.getGitHubBugIssueUrl(description) ?? ""),
    recordOpenGitHubBugIssues: (_root: string, urls: Iterable<string>) => {
      for (const url of urls) mocks.states.set(url, "open");
    },
  };
});

import { BugDashboardCache, fetchOpenRepositoryBugs, parseGitHubRemoteRepository } from "../src/views/bugDashboard";

const url = "https://github.com/acme/app/issues/12";
const request = vi.fn<typeof fetch>();
const saved = new Map<string, unknown>();
const storage: Memento = {
  keys: () => [...saved.keys()],
  get: vi.fn((key: string) => saved.get(key)),
  update: vi.fn(async (key: string, value: unknown) => { saved.set(key, value); }),
};
const issue = (number: number, state = "open") => ({
  title: `Issue ${number}`, html_url: `https://github.com/acme/app/issues/${number}`, number, state,
});

beforeEach(() => {
  mocks.git.mockReset().mockResolvedValue({ stdout: "remote.origin.url git@github.com:acme/app.git\n" });
  mocks.files.clear();
  mocks.sources = [];
  mocks.states.clear();
  mocks.track.mockClear();
  mocks.authentication.mockReset().mockResolvedValue(undefined);
  mocks.read.mockReset().mockImplementation(async (file: string) => {
    const content = mocks.files.get(file);
    if (content === undefined) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    return content;
  });
  request.mockReset().mockImplementation(async () => new Response(JSON.stringify([])));
  saved.clear();
  vi.stubGlobal("fetch", request);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it.each([
  "git@github.com:acme/app.git", "https://github.com/acme/app.git", "ssh://git@github.com/acme/app.git",
])("discovers a repository from %s and prefers origin", (remote) => {
  expect(parseGitHubRemoteRepository(
    `remote.upstream.url https://github.com/other/project.git\nremote.origin.url ${remote}\n`,
  )).toBe("acme/app");
});

it("reports missing and ambiguous GitHub remotes instead of guessing", () => {
  expect(() => parseGitHubRemoteRepository("remote.origin.url https://other.example/app.git"))
    .toThrow("No GitHub Git remote");
  expect(() => parseGitHubRemoteRepository(
    "remote.first.url git@github.com:acme/app.git\nremote.second.url git@github.com:other/app.git",
  )).toThrow("Multiple GitHub repositories");
});

it("follows pagination, deduplicates issues, and excludes pull requests and closed issues", async () => {
  request.mockResolvedValueOnce(new Response(JSON.stringify([issue(12)]), {
    headers: { link: '<https://api.github.com/repos/acme/app/issues?page=2>; rel="next"' },
  })).mockResolvedValueOnce(new Response(JSON.stringify([
    issue(12), issue(13), issue(14, "closed"), { ...issue(15), pull_request: {} },
  ])));
  const result = await fetchOpenRepositoryBugs("acme/app", "type: bug", false);
  expect(result.map((bug) => bug.issueNumber)).toEqual([12, 13]);
  expect(request).toHaveBeenCalledTimes(2);
  const query = new URL(String(request.mock.calls[1][0])).searchParams;
  expect(query.get("page")).toBe("2");
  expect(query.get("per_page")).toBe("100");
  expect(query.get("labels")).toBe("type: bug");
  expect(query.get("state")).toBe("open");
});

it("rejects non-advancing pagination without repeatedly requesting the same results", async () => {
  request.mockImplementation(async () => new Response(JSON.stringify([issue(12)]), {
    headers: { link: '<https://api.github.com/repos/acme/app/issues?page=2>; rel="next"' },
  }));
  await expect(fetchOpenRepositoryBugs("acme/app", "bug", false)).rejects.toThrow("invalid issue pagination");
  expect(request).toHaveBeenCalledTimes(2);
});

it("combines JSDoc and GitHub bugs with per-function source and documentation associations", async () => {
  mocks.sources = ["/workspace/src/a.ts", "/workspace/src/b.ts"];
  mocks.files.set(mocks.sources[0], [
    "/** @bug Local file bug */", "const value = 1;",
    `/** @bug First description ${url} */`, "export function a() {}",
    "/** @bug Closed https://github.com/acme/app/issues/14 */", "export function hidden() {}",
  ].join("\n"));
  mocks.files.set(mocks.sources[1], [
    "export class Widget {", `/** @bug Second description ${url} */`, "run() {}", "}",
  ].join("\n"));
  mocks.files.set("/docs/src/a.md", "# a\n---\n### Props\n");
  mocks.files.set("/docs/src/b.md", "# Widget.run\n---\n### Props\n");
  mocks.states.set("https://github.com/acme/app/issues/14", "closed");
  request.mockResolvedValueOnce(new Response(JSON.stringify([issue(12), issue(13)])));
  const report = await new BugDashboardCache(storage).refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(report.error).toBeUndefined();
  expect(report.bugs).toHaveLength(3);
  const linked = report.bugs.find((bug) => bug.issueNumber === 12);
  expect(linked?.descriptions).toEqual(["First description", "Second description"]);
  expect(linked?.locations.map((location) => location.functionName)).toEqual(["a", "Widget.run"]);
  expect(linked?.locations[0]).toMatchObject({ sourcePath: "/workspace/src/a.ts", documentationPath: "/docs/src/a.md" });
  expect(report.bugs.find((bug) => bug.issueNumber === 13)?.locations).toEqual([]);
  expect(mocks.track).toHaveBeenCalledWith("src/a.ts", expect.arrayContaining([`First description ${url}`]), "/workspace");
  expect(report.bugs.some((bug) => bug.title === "Closed")).toBe(false);
});

it("reuses persisted repository results and reparses changed source and document locations", async () => {
  mocks.sources = ["/workspace/src/a.ts"];
  mocks.files.set(mocks.sources[0], "/** @bug First */\nexport function a() {}");
  mocks.files.set("/docs/src/a.md", "# a\n---\n");
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  mocks.files.set(mocks.sources[0], "/** @bug Changed */\nexport function a() {}");
  mocks.files.set("/new-docs/src/a.md", "# a\n---\n");
  const report = await cache.refresh("/workspace", ["/workspace/src"], "/new-docs", "bug");
  expect(report.bugs[0].title).toBe("Changed");
  expect(report.bugs[0].locations[0].documentationPath).toBe("/new-docs/src/a.md");
  await new BugDashboardCache(storage).refresh("/workspace", ["/workspace/src"], "/new-docs", "bug");
  expect(request).toHaveBeenCalledTimes(1);
});

it("retains stale results on failure but never reintroduces a confirmed closed issue", async () => {
  const cache = new BugDashboardCache(storage);
  request.mockResolvedValueOnce(new Response(JSON.stringify([issue(12), issue(13)])));
  await cache.refresh("/workspace", [], "/docs", "bug");
  mocks.states.set(url, "closed");
  request.mockRejectedValue(new Error("Offline"));
  const report = await cache.refresh("/workspace", [], "/docs", "bug", true);
  expect(report.stale).toBe(true);
  expect(report.error).toContain("Offline");
  expect(report.checkedAt).toBeDefined();
  expect(report.bugs.map((bug) => bug.issueNumber)).toEqual([13]);
  await cache.refresh("/workspace", [], "/docs", "bug");
  expect(request).toHaveBeenCalledTimes(2);
});

it("uses a separate cache for each repository label and workspace", async () => {
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", [], "/docs", "bug");
  await cache.refresh("/workspace", [], "/docs", "defect");
  await cache.refresh("/other", [], "/docs", "defect");
  expect(request).toHaveBeenCalledTimes(3);
});

it("refreshes repository results at the five-minute boundary, removing issues that closed", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1_000_000);
  request.mockResolvedValueOnce(new Response(JSON.stringify([issue(12)])));
  const cache = new BugDashboardCache(storage);
  const first = await cache.refresh("/workspace", [], "/docs", "bug");
  expect(first.bugs).toHaveLength(1);
  now.mockReturnValue(1_000_000 + 5 * 60 * 1000 - 1);
  await cache.refresh("/workspace", [], "/docs", "bug");
  expect(request).toHaveBeenCalledTimes(1);
  now.mockReturnValue(1_000_000 + 5 * 60 * 1000);
  const refreshed = await cache.refresh("/workspace", [], "/docs", "bug");
  expect(request).toHaveBeenCalledTimes(2);
  expect(refreshed.bugs).toEqual([]);
});

it("reports local scan failures and preserves the previous local bug list", async () => {
  mocks.sources = ["/workspace/src/a.ts"];
  mocks.files.set(mocks.sources[0], "/** @bug Local */\nexport function a() {}");
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  mocks.read.mockRejectedValue(new Error("Cannot read source"));
  const report = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(report.localError).toContain("Cannot read source");
  expect(report.stale).toBe(true);
  expect(report.bugs[0].title).toBe("Local");
});
