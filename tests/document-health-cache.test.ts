import { beforeEach, expect, it, vi } from "vitest";
import path from "node:path";

const mocks = vi.hoisted(() => ({
  stat: vi.fn(),
  readFile: vi.fn(),
  findFiles: vi.fn(),
  findVaultRoot: vi.fn(),
  audit: vi.fn(),
  linkAudit: vi.fn(),
  clearLinkCache: vi.fn(),
  clearLinkIndex: vi.fn(),
  hasLinks: vi.fn(),
}));

vi.mock("node:fs/promises", () => ({
  default: { stat: mocks.stat, readFile: mocks.readFile },
}));
vi.mock("vscode", () => ({
  RelativePattern: class {
    constructor(public base: unknown, public pattern: string) {}
  },
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  workspace: { findFiles: mocks.findFiles },
}));
vi.mock("../src/config", () => ({}));
vi.mock("../src/commands/documentationHealth", () => ({
  auditCurrentDoc: mocks.audit,
}));
vi.mock("../src/fileSync/markdown/documentationHealth", () => ({
  DocLinkCache: class {
    clear = mocks.clearLinkCache;
    hasLinks = mocks.hasLinks;
  },
  DocLinkIndexCache: class {
    clear = mocks.clearLinkIndex;
    inspect = mocks.linkAudit;
  },
}));
vi.mock("../src/fileSync/markdown/obsidianLinkUpdates", () => ({
  findVaultRoot: mocks.findVaultRoot,
}));
vi.mock("../src/fileSync/paths", () => ({
  isInsideRoot: (root: string, target: string) => {
    const relative = path.relative(root, target);
    return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
  },
}));

import { DocHealthCache } from "../src/views/documentHealthCache";
import { DocVaultCache } from "../src/fileSync/markdown/documentationVaultCache";
import { hashContent as hashFor } from "../src/hashContent";

beforeEach(() => {
  vi.resetAllMocks();
  mocks.stat.mockResolvedValue({ mtimeMs: 1, size: 2, isFile: () => true });
  mocks.readFile.mockResolvedValue("Markdown");
  mocks.findVaultRoot.mockResolvedValue("/vault");
  mocks.findFiles.mockResolvedValue([
    { fsPath: "/vault/guide.MD" },
    { fsPath: "/vault/image.png" },
  ]);
  mocks.audit.mockImplementation(() => ({ findings: [] }));
  mocks.linkAudit.mockResolvedValue({ issues: [], checkedByFile: new Map() });
  mocks.hasLinks.mockReturnValue(true);
});

it("avoids vault scans for missing and link-free documents", async () => {
  const cache = new DocHealthCache(() => "/vault/docs");
  mocks.hasLinks.mockReturnValue(false);

  await cache.audit("/source.ts", "/vault/docs/a.md", undefined);
  expect(cache.vaultRoot).toBe("/vault");
  expect(mocks.findFiles).not.toHaveBeenCalled();
  expect(mocks.audit.mock.lastCall?.[7]).toBeUndefined();

  await cache.audit("/source.ts", "/vault/docs/a.md", "Body");
  expect(mocks.findFiles).not.toHaveBeenCalled();
  expect(mocks.linkAudit).not.toHaveBeenCalled();
  expect(mocks.audit.mock.lastCall?.[7]).toEqual({
    issues: [],
    checkedByFile: new Map(),
  });

  mocks.hasLinks.mockReturnValue(true);
  await cache.audit("/source.ts", "/vault/docs/a.md", "[target](target.md)");
  expect(mocks.findFiles).toHaveBeenCalledOnce();
  expect(mocks.linkAudit).toHaveBeenCalledOnce();
});

it("invalidates the report when Markdown content or the documentation root changes", async () => {
  let root = "/vault/docs";
  const cache = new DocHealthCache(() => root);
  mocks.hasLinks.mockReturnValue(false);

  const first = await cache.audit("/source.ts", "/vault/docs/a.md", "One");
  expect(await cache.audit("/source.ts", "/vault/docs/a.md", "One")).toBe(first);
  expect(await cache.audit("/source.ts", "/vault/docs/a.md", "Two")).not.toBe(first);
  root = "/vault/other";
  await cache.audit("/source.ts", "/vault/docs/a.md", "Two");
  expect(mocks.audit).toHaveBeenCalledTimes(3);
  expect(mocks.findVaultRoot).toHaveBeenCalledTimes(2);
});

it("reuses the document report and vault index until invalidated", async () => {
  const cache = new DocHealthCache(() => "/vault/docs");
  const first = await cache.audit("/source.ts", "/vault/docs/a.md", "Body");
  expect(await cache.audit("/source.ts", "/vault/docs/a.md", "Body")).toBe(first);
  expect(mocks.findFiles).toHaveBeenCalledOnce();
  expect(mocks.audit).toHaveBeenCalledOnce();
  expect(mocks.audit).toHaveBeenCalledWith(
    "/source.ts",
    "/vault/docs/a.md",
    "Body",
    "/vault/docs",
    [],
    [],
    "/vault",
    { issues: [], checkedByFile: new Map() },
    expect.anything(),
  );
  expect(cache.vaultRoot).toBe("/vault");

  cache.invalidate();
  expect(mocks.clearLinkCache).toHaveBeenCalledOnce();
  expect(cache.revision).toBe(1);
  expect(cache.vaultRoot).toBeUndefined();
  await cache.audit("/source.ts", "/vault/docs/a.md", "Body");
  expect(mocks.findFiles).toHaveBeenCalledTimes(2);
  expect(mocks.audit).toHaveBeenCalledTimes(2);
});

it("shares vault entries and retains link parsing for targeted invalidation", async () => {
  const vault = new DocVaultCache();
  const entries = (await vault.load("/vault")).entries;
  const cache = new DocHealthCache(() => "/vault/docs", vault);
  await cache.audit("/source.ts", "/vault/docs/a.md", "Body");
  expect(mocks.linkAudit.mock.calls[0][0].entries).toBe(entries);
  cache.invalidate("/vault/guide.MD");
  expect(mocks.clearLinkCache).not.toHaveBeenCalled();
  expect(mocks.clearLinkIndex).toHaveBeenCalledOnce();
});

it("evicts Markdown text at the configured byte limit and rereads it when needed", async () => {
  const contents = new Map([
    ["/vault/one.md", "😀"],
    ["/vault/two.md", "abc"],
    ["/vault/three.md", "z"],
  ]);
  mocks.findFiles.mockResolvedValue([...contents.keys()].map((fsPath) => ({ fsPath })));
  mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
  let limit = 8;
  const vault = new DocVaultCache(() => limit);
  const index = await vault.load("/vault");
  expect(index.entries.every((entry) => !("content" in entry))).toBe(true);
  expect(vault["cachedBytes"]).toBe(8);
  expect(vault["index"]).toBe(index);
  mocks.readFile.mockClear();
  await vault.load("/vault");
  expect(mocks.readFile).not.toHaveBeenCalled();
  expect(await vault.readContent(index.entries[0].path, index.entries[0].hash)).toBe("😀");
  expect(mocks.readFile.mock.calls.map(([file]) => file)).toEqual(["/vault/one.md"]);

  limit = 2;
  mocks.readFile.mockClear();
  await vault.load("/vault");
  expect(vault["cachedBytes"]).toBe(2);
  await vault.readContent(index.entries[0].path, index.entries[0].hash);
  await vault.readContent(index.entries[1].path, index.entries[1].hash);
  expect(mocks.readFile.mock.calls.map(([file]) => file))
    .toEqual(["/vault/one.md", "/vault/two.md"]);
  limit = 0;
  mocks.readFile.mockClear();
  await vault.load("/vault");
  expect(vault["cachedBytes"]).toBe(0);
  await Promise.all(index.entries.map((entry) => vault.readContent(entry.path, entry.hash)));
  expect(mocks.readFile).toHaveBeenCalledTimes(3);
});

it("rejects changed evicted content rather than returning a stale health audit", async () => {
  const vault = new DocVaultCache(() => 0);
  const entry = (await vault.load("/vault")).entries[0];
  mocks.readFile.mockResolvedValue("Changed");
  await expect(vault.readContent(entry.path, entry.hash))
    .rejects.toThrow("Markdown changed during the health audit");
});

it("keeps vault scan results free of note text when caching is disabled", async () => {
  const files = Array.from({ length: 64 }, (_, index) => `/vault/${index}.md`);
  mocks.findFiles.mockResolvedValue(files.map((fsPath) => ({ fsPath })));
  mocks.readFile.mockImplementation(async (file: string) => `Content of ${file}`);
  const vault = new DocVaultCache(() => 0);
  const index = await vault.load("/vault");
  expect(index.entries).toHaveLength(files.length);
  expect(index.entries.every((entry) => !("content" in entry))).toBe(true);
  expect(vault["cachedBytes"]).toBe(0);
  mocks.readFile.mockClear();
  expect(await vault.load("/vault")).toBe(index);
  expect(mocks.readFile).not.toHaveBeenCalled();
  const entry = index.entries[32];
  expect(await vault.readContent(entry.path, entry.hash)).toBe(`Content of ${entry.path}`);
});

it("does not cache an audit invalidated during its vault scan", async () => {
  let release!: (files: { fsPath: string }[]) => void;
  mocks.findFiles.mockImplementationOnce(
    () => new Promise((resolve) => { release = resolve; }),
  );
  const cache = new DocHealthCache(() => "/vault/docs");
  const stale = cache.audit("/source.ts", "/vault/docs/a.md", "Body");
  await vi.waitFor(() => expect(mocks.findFiles).toHaveBeenCalledOnce());

  cache.invalidate();
  const current = await cache.audit("/source.ts", "/vault/docs/a.md", "Body");
  release([{ fsPath: "/vault/old.md" }]);
  expect(await stale).not.toBe(current);
  expect(await cache.audit("/source.ts", "/vault/docs/a.md", "Body")).toBe(current);
  expect(mocks.findFiles).toHaveBeenCalledTimes(2);
  expect(mocks.audit).toHaveBeenCalledTimes(2);
});

it("shares an in-flight vault scan and rereads only invalidated files", async () => {
  mocks.findFiles.mockResolvedValue([
    { fsPath: "/vault/one.md" },
    { fsPath: "/vault/two.md" },
    { fsPath: "/vault/image.png" },
  ]);
  const vault = new DocVaultCache();
  const first = vault.load("/vault");
  const second = vault.load("/vault");
  expect(await first).toBe(await second);
  expect(mocks.findFiles).toHaveBeenCalledOnce();
  expect(mocks.readFile).toHaveBeenCalledTimes(2);

  vault.invalidate("/vault/one.md");
  await vault.load("/vault");
  expect(mocks.findFiles).toHaveBeenCalledOnce();
  expect(mocks.readFile).toHaveBeenCalledTimes(3);
  expect(mocks.readFile).toHaveBeenLastCalledWith("/vault/one.md");
});

it("updates only affected vault index chunks and preserves earlier snapshots", async () => {
  const files = Array.from({ length: 800 }, (_, index) => `/vault/${index}.md`);
  const contents = new Map(files.map((file) => [file, `Original ${file}`]));
  mocks.findFiles.mockResolvedValue(files.map((fsPath) => ({ fsPath })));
  mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
  const vault = new DocVaultCache();
  const original = await vault.load("/vault");
  const originalEntries = original.entries;
  const chunks = original.entrySequence["chunks"];
  const copies = chunks.map((chunk) => vi.spyOn(chunk, "slice"));
  const materialize = vi.spyOn(original, "entries", "get");
  const iterate = vi.spyOn(original.entrySequence, Symbol.iterator);
  for (const index of [1, 2, 600]) {
    contents.set(files[index], `Updated ${files[index]}`);
    vault.invalidate(files[index]);
  }

  const refreshed = await vault.load("/vault");
  expect(materialize).not.toHaveBeenCalled();
  expect(iterate).not.toHaveBeenCalled();
  expect(copies.map((copy) => copy.mock.calls.length)).toEqual([1, 0, 1, 0]);
  expect(refreshed.entrySequence["chunks"][1]).toBe(chunks[1]);
  expect(refreshed.entrySequence["chunks"][3]).toBe(chunks[3]);
  expect(refreshed.entries.map((entry) => entry.hash)).toEqual(
    files.map((file) => hashFor(contents.get(file)!)),
  );
  expect(originalEntries.map((entry) => entry.hash)).toEqual(
    files.map((file) => hashFor(`Original ${file}`)),
  );
});

it("preserves recently used cached text when a different note changes", async () => {
  const contents = new Map([
    ["/vault/a.md", "aa"],
    ["/vault/b.md", "bb"],
    ["/vault/c.md", "cc"],
  ]);
  mocks.findFiles.mockResolvedValue([...contents.keys()].map((fsPath) => ({ fsPath })));
  mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
  const vault = new DocVaultCache(() => 8);
  const original = await vault.load("/vault");
  await vault.readContent("/vault/b.md", original.entries[1].hash);
  contents.set("/vault/a.md", "AA");
  vault.invalidate("/vault/a.md");
  const refreshed = await vault.load("/vault");
  mocks.readFile.mockClear();

  await vault.readContent("/vault/b.md", refreshed.entries[1].hash);
  await vault.readContent("/vault/a.md", refreshed.entries[0].hash);
  expect(mocks.readFile).not.toHaveBeenCalled();
  await vault.readContent("/vault/c.md", refreshed.entries[2].hash);
  expect(mocks.readFile).toHaveBeenCalledOnce();
  expect(vault["cachedBytes"]).toBeLessThanOrEqual(8);
});

it("applies a reduced text-cache limit during a targeted refresh", async () => {
  mocks.readFile.mockResolvedValue("Old");
  let limit = 100;
  const vault = new DocVaultCache(() => limit);
  const original = await vault.load("/vault");
  expect(vault["cachedBytes"]).toBeGreaterThan(0);
  limit = 0;
  mocks.readFile.mockResolvedValue("New");
  vault.invalidate(original.entries[0].path);
  const refreshed = await vault.load("/vault");
  expect(vault["cachedBytes"]).toBe(0);
  mocks.readFile.mockClear();
  await vault.readContent(refreshed.entries[0].path, refreshed.entries[0].hash);
  expect(mocks.readFile).toHaveBeenCalledOnce();
});

it("updates duplicate indexed paths without changing their previous snapshot", async () => {
  mocks.findFiles.mockResolvedValue([
    { fsPath: "/vault/one.md" },
    { fsPath: "/vault/one.md" },
  ]);
  mocks.readFile.mockResolvedValue("Old");
  const vault = new DocVaultCache();
  const original = await vault.load("/vault");
  mocks.readFile.mockResolvedValue("New");
  vault.invalidate("/vault/one.md");
  const refreshed = await vault.load("/vault");
  expect(original.entries.map((entry) => entry.hash)).toEqual([hashFor("Old"), hashFor("Old")]);
  expect(refreshed.entries.map((entry) => entry.hash)).toEqual([hashFor("New"), hashFor("New")]);
});

it("rescans after a known file is deleted or a new file appears", async () => {
  const vault = new DocVaultCache();
  await vault.load("/vault");
  mocks.findFiles.mockResolvedValue([{ fsPath: "/vault/new.md" }]);
  mocks.stat.mockRejectedValueOnce(Object.assign(new Error("Missing"), { code: "ENOENT" }));
  vault.invalidate("/vault/guide.MD");
  expect((await vault.load("/vault")).entries.map((entry) => entry.path)).toEqual(["/vault/new.md"]);
  expect(mocks.findFiles).toHaveBeenCalledTimes(2);

  mocks.findFiles.mockResolvedValue([{ fsPath: "/vault/new.md" }, { fsPath: "/vault/another.md" }]);
  vault.invalidate("/vault/another.md");
  expect((await vault.load("/vault")).entries).toHaveLength(2);
  expect(mocks.findFiles).toHaveBeenCalledTimes(3);
});

it("refreshes multiple invalidated files with bounded concurrent reads", async () => {
  const files = Array.from({ length: 10 }, (_, index) => `/vault/${index}.md`);
  mocks.findFiles.mockResolvedValue(files.map((fsPath) => ({ fsPath })));
  const vault = new DocVaultCache();
  await vault.load("/vault");
  let active = 0;
  let maximum = 0;
  mocks.readFile.mockImplementation(async (file: string) => {
    maximum = Math.max(maximum, ++active);
    await new Promise<void>((resolve) => setImmediate(resolve));
    active--;
    return `Updated ${file}`;
  });
  for (const file of files) vault.invalidate(file);
  const refreshed = await vault.load("/vault");
  expect(maximum).toBeGreaterThan(1);
  expect(maximum).toBeLessThanOrEqual(8);
  expect(await Promise.all(refreshed.entries.map((entry) => vault.readContent(entry.path, entry.hash))))
    .toEqual(files.map((file) => `Updated ${file}`));
  expect(mocks.findFiles).toHaveBeenCalledOnce();
});

it("does not cache a file refresh invalidated while it is reading", async () => {
  const vault = new DocVaultCache();
  await vault.load("/vault");
  let release!: (content: string) => void;
  mocks.readFile.mockImplementationOnce(() => new Promise((resolve) => { release = resolve; }));
  vault.invalidate("/vault/guide.MD");
  const stale = vault.load("/vault");
  await vi.waitFor(() => expect(release).toBeDefined());
  vault.invalidate("/vault/guide.MD");
  mocks.readFile.mockResolvedValue("Latest");
  const current = await vault.load("/vault");
  release("Old");
  await stale;
  const entry = (await vault.load("/vault")).entries[0];
  expect(await vault.readContent(entry.path, entry.hash)).toBe("Latest");
  expect((await vault.load("/vault"))).toBe(current);
  expect(mocks.findFiles).toHaveBeenCalledOnce();
});

it("keeps overlapping vault refresh snapshots independent", async () => {
  const first = "/vault/one.md";
  const second = "/vault/two.md";
  const contents = new Map([[first, "First"], [second, "Second"]]);
  mocks.findFiles.mockResolvedValue([...contents.keys()].map((fsPath) => ({ fsPath })));
  mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
  const vault = new DocVaultCache();
  const original = await vault.load("/vault");
  let release!: (content: string) => void;
  mocks.readFile.mockImplementationOnce(() => new Promise((resolve) => { release = resolve; }));
  vault.invalidate(first);
  const stale = vault.load("/vault");
  await vi.waitFor(() => expect(release).toBeDefined());
  contents.set(first, "Latest first");
  contents.set(second, "Latest second");
  vault.invalidate(second);
  const current = await vault.load("/vault");
  release("Intermediate first");
  const earlier = await stale;

  expect(original.entries.map((entry) => entry.hash)).toEqual([hashFor("First"), hashFor("Second")]);
  expect(earlier.entries.map((entry) => entry.hash)).toEqual([hashFor("Intermediate first"), hashFor("Second")]);
  expect(current.entries.map((entry) => entry.hash)).toEqual([hashFor("Latest first"), hashFor("Latest second")]);
  expect(await vault.load("/vault")).toBe(current);
  expect(await vault.readContent(first, current.entries[0].hash)).toBe("Latest first");
});

it("bounds concurrent vault reads and propagates failures", async () => {
  mocks.findFiles.mockResolvedValue(
    Array.from({ length: 25 }, (_, index) => ({ fsPath: `/vault/${index}.md` })),
  );
  let active = 0;
  let maximum = 0;
  mocks.readFile.mockImplementation(async () => {
    maximum = Math.max(maximum, ++active);
    await new Promise<void>((resolve) => setImmediate(resolve));
    active--;
    return "Markdown";
  });
  const vault = new DocVaultCache();
  expect((await vault.load("/vault")).entries).toHaveLength(25);
  expect(maximum).toBeGreaterThan(1);
  expect(maximum).toBeLessThanOrEqual(8);

  vault.invalidate();
  mocks.readFile.mockRejectedValueOnce(new Error("Cannot read document"));
  await expect(vault.load("/vault")).rejects.toThrow("Cannot read document");
  expect((await vault.load("/vault")).entries).toHaveLength(25);
});

it("waits for other reads to settle before reporting a failed batch", async () => {
  mocks.findFiles.mockResolvedValue(
    Array.from({ length: 8 }, (_, index) => ({ fsPath: `/vault/${index}.md` })),
  );
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  mocks.readFile.mockImplementation(async (file: string) => {
    if (file === "/vault/0.md") throw new Error("Cannot read document");
    await gate;
    return "Markdown";
  });
  const scan = new DocVaultCache().load("/vault");
  let settled = false;
  void scan.then(() => { settled = true; }, () => { settled = true; });
  await vi.waitFor(() => expect(mocks.readFile).toHaveBeenCalledTimes(8));
  expect(settled).toBe(false);
  release();
  await expect(scan).rejects.toThrow("Cannot read document");
});

it("shares the read limit across overlapping invalidated scans", async () => {
  mocks.findFiles.mockResolvedValue(
    Array.from({ length: 8 }, (_, index) => ({ fsPath: `/vault/${index}.md` })),
  );
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  let active = 0;
  let maximum = 0;
  mocks.readFile.mockImplementation(async () => {
    maximum = Math.max(maximum, ++active);
    await gate;
    active--;
    return "Markdown";
  });
  const vault = new DocVaultCache();
  const first = vault.load("/vault");
  await vi.waitFor(() => expect(mocks.readFile).toHaveBeenCalledTimes(8));
  vault.invalidate();
  const second = vault.load("/vault");
  await new Promise<void>((resolve) => setImmediate(resolve));
  expect(mocks.readFile).toHaveBeenCalledTimes(8);
  release();
  await Promise.all([first, second]);
  expect(mocks.readFile).toHaveBeenCalledTimes(16);
  expect(maximum).toBe(8);
});
