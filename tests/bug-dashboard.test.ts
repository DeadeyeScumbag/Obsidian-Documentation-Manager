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
  stat: vi.fn(),
  collect: vi.fn(),
}));
vi.mock("node:child_process", async () => {
  const { promisify } = await import("node:util");
  return { execFile: Object.assign(vi.fn(), { [promisify.custom]: mocks.git }) };
});
vi.mock("node:fs/promises", () => ({ default: { readFile: mocks.read, stat: mocks.stat } }));
vi.mock("../src/config", () => ({
  projectRoot: "/workspace",
  mdCheckboxString: "- [ ]",
  IGNORE_FILE_EXTENSIONS: new Set<string>(),
  IGNORED_DIRECTORIES: new Set<string>(),
  IGNORED_FILES: new Set<string>(),
  WATCHED_FILE_PATTERN: /\.tsx?$/,
}));
vi.mock("../src/fileSync/markdown", () => ({}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  collectWatchedFiles: mocks.collect,
}));
vi.mock("../src/fileSync/paths", async () => {
  const { mapSourcePathToDocPath: mapSourcePathToDocumentationPath } = await import("../src/fileSync/paths/docRelative");
  const path = await import("node:path");
  return {
    mapSourcePathToDocPath: mapSourcePathToDocumentationPath,
    repExt: (file: string, ext: string) =>
      `${file.slice(0, -path.extname(file).length)}${ext}`,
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

import { BugDashboardCache, fetchOpenRepoBugs, parseGitHubRemoteRepo } from "../src/views/bugDashboard";
import * as paths from "../src/fileSync/paths";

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
  mocks.collect.mockReset().mockImplementation(
    async (root: string) => mocks.sources.filter((file) => file.startsWith(`${root}/`)),
  );
  mocks.states.clear();
  mocks.track.mockClear();
  mocks.authentication.mockReset().mockResolvedValue(undefined);
  mocks.read.mockReset().mockImplementation(async (file: string) => {
    const content = mocks.files.get(file);
    if (content === undefined) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    return content;
  });
  mocks.stat.mockReset().mockImplementation(async (file: string) => {
    const content = mocks.files.get(file);
    if (content === undefined) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    const mtimeMs = [...content].reduce((hash, character) => (Math.imul(hash, 31) + character.charCodeAt(0)) | 0, 0);
    return { mtimeMs, ctimeMs: 1, size: content.length, isFile: () => true };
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
  expect(parseGitHubRemoteRepo(
    `remote.upstream.url https://github.com/other/project.git\nremote.origin.url ${remote}\n`,
  )).toBe("acme/app");
});

it("reports missing and ambiguous GitHub remotes instead of guessing", () => {
  expect(() => parseGitHubRemoteRepo("remote.origin.url https://other.example/app.git"))
    .toThrow("No GitHub Git remote");
  expect(() => parseGitHubRemoteRepo(
    "remote.first.url git@github.com:acme/app.git\nremote.second.url git@github.com:other/app.git",
  )).toThrow("Multiple GitHub repositories");
});

it("follows pagination, deduplicates issues, and excludes pull requests and closed issues", async () => {
  request.mockResolvedValueOnce(new Response(JSON.stringify([issue(12)]), {
    headers: { link: '<https://api.github.com/repos/acme/app/issues?page=2>; rel="next"' },
  })).mockResolvedValueOnce(new Response(JSON.stringify([
    issue(12), issue(13), issue(14, "closed"), { ...issue(15), pull_request: {} },
  ])));
  const result = await fetchOpenRepoBugs("acme/app", "type: bug", false);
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
  await expect(fetchOpenRepoBugs("acme/app", "bug", false)).rejects.toThrow("invalid issue pagination");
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

it("links unique sections and leaves repeated section names unlinked", async () => {
  const source = "/workspace/src/a.ts";
  const document = "/docs/src/a.md";
  mocks.sources = [source];
  mocks.files.set(source, [
    "/** @bug One */",
    "export function unique() {}",
    "/** @bug Two */",
    "export function repeated() {}",
  ].join("\r\n"));
  mocks.files.set(document, [
    "# unique", "---", "description",
    "# repeated", "---", "first",
    "# repeated", "---", "second",
    "# repeated", "---", "third",
  ].join("\r\n"));
  const report = await new BugDashboardCache(storage).refresh(
    "/workspace", ["/workspace/src"], "/docs", "bug",
  );
  expect(report.bugs.find((bug) => bug.title === "One")?.locations[0]).toMatchObject({
    sourceLine: 1, documentationPath: document, documentationLine: 0,
  });
  expect(report.bugs.find((bug) => bug.title === "Two")?.locations[0]).toMatchObject({
    sourceLine: 3, documentationPath: undefined, documentationLine: undefined,
  });
});

it("keeps bug locations accurate when functions and documentation are in different orders", async () => {
  const source = "/workspace/src/a.ts";
  const document = "/docs/src/a.md";
  const sourceText = [
    "// bug location source",
    "/** @bug Arrow */",
    "export const arrow = () => {};",
    "/**",
    " * @bug First",
    " * @bug Second",
    " */",
    "export function named() {}",
    "export class Example {",
    "/** @bug Method */",
    "run() {}",
    "}",
  ].join("\r\n");
  const markdown = [
    "<!-- bug location document -->",
    "# Example.run", "---", "method",
    "# named", "---", "named",
    "# arrow", "---", "arrow",
  ].join("\r\n");
  mocks.sources = [source];
  mocks.files.set(source, sourceText);
  mocks.files.set(document, markdown);

  const split = String.prototype.split;
  let splitCharacters = 0;
  const splitSpy = vi.spyOn(String.prototype, "split").mockImplementation(function (
    this: string, separator: string | { [Symbol.split](value: string, limit?: number): string[] }, limit,
  ) {
    const text = String(this);
    if (separator === "\n" && (
      text.startsWith("// bug location source") ||
      text.startsWith("<!-- bug location document -->")
    )) splitCharacters += text.length;
    return Reflect.apply(split, this, [separator, limit]);
  });
  let report;
  try {
    report = await new BugDashboardCache(storage).refresh(
      "/workspace", ["/workspace/src"], "/docs", "bug",
    );
  } finally {
    splitSpy.mockRestore();
  }
  expect(splitCharacters).toBeLessThan(sourceText.length + markdown.length);
  const lineOf = (text: string, value: string) =>
    text.slice(0, text.indexOf(value)).split("\n").length - 1;
  for (const [title, sourceMarker, heading] of [
    ["Arrow", "() =>", "# arrow"],
    ["First", "export function named", "# named"],
    ["Second", "export function named", "# named"],
    ["Method", "run() {}", "# Example.run"],
  ]) {
    expect(report.bugs.find((bug) => bug.title === title)?.locations[0]).toMatchObject({
      sourceLine: lineOf(sourceText, sourceMarker),
      documentationPath: document,
      documentationLine: lineOf(markdown, heading),
    });
  }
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

it("clears the report after the last local bug is removed", async () => {
  mocks.sources = ["/workspace/src/a.ts"];
  mocks.files.set(mocks.sources[0], "/** @bug Local */\nexport function a() {}");
  const cache = new BugDashboardCache(storage);
  const first = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(first.bugs).toHaveLength(1);

  mocks.files.set(mocks.sources[0], "export function a() {}");
  cache.invalidate(mocks.sources[0]);
  const report = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(report.bugs).toEqual([]);
  expect(mocks.track).toHaveBeenCalledWith("src/a.ts", [], "/workspace");
});

it("reuses unchanged source and documentation reads and invalidates matching files", async () => {
  const source = "/workspace/src/a.ts";
  const clean = "/workspace/src/clean.ts";
  const document = "/docs/src/a.md";
  mocks.sources = [source, clean];
  mocks.files.set(source, "/** @bug Local */\nexport function a() {}");
  mocks.files.set(clean, "export const clean = true;");
  mocks.files.set(document, "# a\n---\n");
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  mocks.read.mockClear();

  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(mocks.read).not.toHaveBeenCalled();

  mocks.files.set(source, "/** @bug Fixed */\nexport function a() {}");
  cache.invalidate(source);
  const changed = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(changed.bugs[0].title).toBe("Fixed");
  expect(mocks.read).toHaveBeenCalledTimes(1);

  mocks.read.mockClear();
  mocks.files.set(document, "# other\n---\n");
  cache.invalidate(document);
  const updated = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(updated.bugs[0].locations[0].documentationPath).toBeUndefined();
  expect(mocks.read).toHaveBeenCalledWith(document, "utf8");
  expect(mocks.read).not.toHaveBeenCalledWith(clean, "utf8");
});

it("checks only invalidated sources and reconciles missed changes at the interval", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1000);
  const files = Array.from({ length: 64 }, (_, index) => `/workspace/src/${index}.ts`);
  mocks.sources = files;
  for (const file of files) mocks.files.set(file, "export const value = 1;");
  const cache = new BugDashboardCache(storage, () => 30_000);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(mocks.stat.mock.calls.filter(([file]) => files.includes(file))).toHaveLength(files.length);
  mocks.stat.mockClear();
  mocks.read.mockClear();
  mocks.files.set(files[0], "/** @bug Changed */\nexport function a() {}");
  cache.invalidate(files[0]);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs[0].title)
    .toBe("Changed");
  expect(mocks.stat.mock.calls.filter(([file]) => files.includes(file)).map(([file]) => file))
    .toEqual([files[0], files[0]]);
  expect(mocks.read.mock.calls.filter(([file]) => files.includes(file)).map(([file]) => file))
    .toEqual([files[0]]);

  mocks.files.set(files[1], "/** @bug Missed */\nexport function b() {}");
  now.mockReturnValue(30_999);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs)
    .toHaveLength(1);
  mocks.stat.mockClear();
  now.mockReturnValue(31_000);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs)
    .toHaveLength(2);
  expect(mocks.stat.mock.calls.filter(([file]) => files.includes(file))).toHaveLength(files.length);
});

it("reconciles an unreported documentation change for a cached bug", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1000);
  const source = "/workspace/src/a.ts";
  const document = "/docs/src/a.md";
  mocks.sources = [source];
  mocks.files.set(source, "/** @bug Local */\nexport function a() {}");
  mocks.files.set(document, "# a\n---\n");
  const cache = new BugDashboardCache(storage, () => 30_000);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug"))
    .bugs[0].locations[0].documentationPath).toBe(document);
  mocks.files.set(document, "# other\n---\n");
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug"))
    .bugs[0].locations[0].documentationPath).toBe(document);
  now.mockReturnValue(31_000);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug"))
    .bugs[0].locations[0].documentationPath).toBeUndefined();
});

it("invalidates every source sharing a changed document and handles directory changes", async () => {
  const first = "/workspace/src/a.ts";
  const second = "/workspace/src/a.tsx";
  const document = "/docs/src/a.md";
  mocks.sources = [first, second];
  mocks.files.set(first, "/** @bug First */\nexport function a() {}");
  mocks.files.set(second, "/** @bug Second */\nexport function a() {}");
  mocks.files.set(document, "# a\n---\n");
  const cache = new BugDashboardCache(storage);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs)
    .toHaveLength(2);
  mocks.read.mockClear();
  cache.invalidate(document);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(mocks.read.mock.calls.filter(([file]) => file === document)).toHaveLength(2);
  mocks.read.mockClear();
  cache.invalidate("/docs/src");
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(mocks.read.mock.calls.filter(([file]) => file === document)).toHaveLength(2);
});

it("avoids a cache-wide path scan for a known source or document", async () => {
  const source = "/workspace/src/a.ts";
  const other = "/workspace/src/b.ts";
  const document = "/docs/src/a.md";
  mocks.sources = [source, other];
  mocks.files.set(source, "/** @bug First */\nexport function a() {}");
  mocks.files.set(other, "/** @bug Second */\nexport function b() {}");
  mocks.files.set(document, "# a\n---\n");
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  const inside = vi.spyOn(paths, "isInsideRoot");
  try {
    cache.invalidate(source);
    expect(inside).not.toHaveBeenCalledWith(source, other);
    inside.mockClear();
    cache.invalidate(document);
    expect(inside).not.toHaveBeenCalledWith(document, "/docs/src/b.md");
  } finally {
    inside.mockRestore();
  }
});

it("reuses the source inventory for edits and rescans for additions, removals and expiry", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1000);
  const first = "/workspace/src/a.ts";
  const second = "/workspace/src/b.ts";
  mocks.sources = [first];
  mocks.files.set(first, "/** @bug First */\nexport function a() {}");
  const cache = new BugDashboardCache(storage, () => 300_000);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  mocks.files.set(first, "/** @bug Edited */\nexport function a() {}");
  cache.invalidate(first);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs[0].title).toBe("Edited");
  expect(mocks.collect).toHaveBeenCalledOnce();

  mocks.sources.push(second);
  mocks.files.set(second, "/** @bug Added */\nexport function b() {}");
  cache.invalidate(second);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs).toHaveLength(2);
  expect(mocks.collect).toHaveBeenCalledTimes(2);
  mocks.sources = [second];
  mocks.files.delete(first);
  cache.invalidate(first);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs).toHaveLength(1);
  expect(mocks.collect).toHaveBeenCalledTimes(3);

  mocks.sources.push(first);
  mocks.files.set(first, "/** @bug Returned */\nexport function a() {}");
  now.mockReturnValue(300_999);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs).toHaveLength(1);
  expect(mocks.collect).toHaveBeenCalledTimes(3);
  now.mockReturnValue(301_000);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs).toHaveLength(2);
  expect(mocks.collect).toHaveBeenCalledTimes(4);
});

it("rechecks Git remotes at the configured interval and on forced refresh", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1000);
  const cache = new BugDashboardCache(storage, () => 300_000);
  expect((await cache.refresh("/workspace", [], "/docs", "bug")).repository).toBe("acme/app");
  mocks.git.mockResolvedValue({ stdout: "remote.origin.url git@github.com:other/app.git\n" });
  now.mockReturnValue(300_999);
  expect((await cache.refresh("/workspace", [], "/docs", "bug")).repository).toBe("acme/app");
  expect(mocks.git).toHaveBeenCalledOnce();
  now.mockReturnValue(301_000);
  expect((await cache.refresh("/workspace", [], "/docs", "bug")).repository).toBe("other/app");
  expect(mocks.git).toHaveBeenCalledTimes(2);
  mocks.git.mockResolvedValue({ stdout: "remote.origin.url git@github.com:third/app.git\n" });
  expect((await cache.refresh("/workspace", [], "/docs", "bug", true)).repository).toBe("third/app");
  expect(mocks.git).toHaveBeenCalledTimes(3);
});

it("reports a failed remote recheck instead of reusing the old repository", async () => {
  const cache = new BugDashboardCache(storage, () => 300_000);
  await cache.refresh("/workspace", [], "/docs", "bug");
  mocks.git.mockRejectedValueOnce(new Error("Git unavailable"));
  const failed = await cache.refresh("/workspace", [], "/docs", "bug", true);
  expect(failed.error).toContain("Git unavailable");
  expect(failed.repository).toBeUndefined();
  expect((await cache.refresh("/workspace", [], "/docs", "bug")).repository).toBe("acme/app");
  expect(mocks.git).toHaveBeenCalledTimes(3);
});

it("forces a fresh scan with unchanged file metadata and clears removed files", async () => {
  const source = "/workspace/src/a.ts";
  mocks.sources = [source];
  mocks.files.set(source, "/** @bug First */\nexport function a() {}");
  mocks.stat.mockImplementation(async (file: string) => {
    if (!mocks.files.has(file)) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    return { mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true };
  });
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  mocks.files.set(source, "/** @bug Other */\nexport function a() {}");
  const refreshed = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug", true);
  expect(refreshed.bugs[0].title).toBe("Other");

  mocks.sources = [];
  mocks.files.delete(source);
  cache.invalidate(source);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs).toEqual([]);
  expect(mocks.track).toHaveBeenLastCalledWith("src/a.ts", [], "/workspace");
});

it("does not reuse a source read invalidated while a scan is in flight", async () => {
  const source = "/workspace/src/a.ts";
  mocks.sources = [source];
  mocks.files.set(source, "/** @bug New */\nexport function a() {}");
  mocks.stat.mockImplementation(async (file: string) => {
    if (!mocks.files.has(file)) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    return { mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true };
  });
  let release!: (content: string) => void;
  mocks.read.mockImplementationOnce(() => new Promise((resolve) => { release = resolve; }));
  const cache = new BugDashboardCache(storage);
  const stale = cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  await vi.waitFor(() => expect(mocks.read).toHaveBeenCalledWith(source, "utf8"));
  cache.invalidate(source);
  release("/** @bug Old */\nexport function a() {}");
  expect((await stale).bugs[0].title).toBe("Old");
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug")).bugs[0].title).toBe("New");
});

it("retries a document that disappears between its stat and read", async () => {
  const source = "/workspace/src/a.ts";
  const document = "/docs/src/a.md";
  mocks.sources = [source];
  mocks.files.set(source, "/** @bug Local */\nexport function a() {}");
  mocks.files.set(document, "# a\n---\n");
  let missing = true;
  mocks.read.mockImplementation(async (file: string) => {
    if (file === document && missing) {
      missing = false;
      throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    }
    return mocks.files.get(file);
  });
  const cache = new BugDashboardCache(storage);
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug"))
    .bugs[0].locations[0].documentationPath).toBeUndefined();
  expect((await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug"))
    .bugs[0].locations[0].documentationPath).toBe(document);
});

it("preserves the documentation path for a dotfile without a parsed extension", async () => {
  mocks.sources = ["/workspace/src/.ts"];
  mocks.files.set(mocks.sources[0], "/** @bug Local */\nexport function a() {}");
  mocks.files.set("/docs/.md", "# a\n---\n");
  const report = await new BugDashboardCache(storage).refresh(
    "/workspace", ["/workspace/src"], "/docs", "bug",
  );
  expect(report.localError).toBeUndefined();
  expect(report.bugs[0].locations[0].documentationPath).toBe("/docs/.md");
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
  cache.invalidate(mocks.sources[0]);
  mocks.read.mockRejectedValue(new Error("Cannot read source"));
  const report = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(report.localError).toContain("Cannot read source");
  expect(report.stale).toBe(true);
  expect(report.bugs[0].title).toBe("Local");
});

it("retries a failed forced source read even when file metadata is unchanged", async () => {
  const source = "/workspace/src/a.ts";
  mocks.sources = [source];
  mocks.files.set(source, "/** @bug First */\nexport function a() {}");
  mocks.stat.mockImplementation(async (file: string) => {
    if (!mocks.files.has(file)) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    return { mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true };
  });
  const cache = new BugDashboardCache(storage);
  await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  mocks.files.set(source, "/** @bug Other */\nexport function a() {}");
  mocks.read.mockRejectedValueOnce(new Error("Cannot read source"));

  const failed = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug", true);
  expect(failed.localError).toContain("Cannot read source");
  const retried = await cache.refresh("/workspace", ["/workspace/src"], "/docs", "bug");
  expect(retried.localError).toBeUndefined();
  expect(retried.bugs[0].title).toBe("Other");
});
