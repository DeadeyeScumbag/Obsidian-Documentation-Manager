import MarkdownIt from "markdown-it";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Memento } from "vscode";
import * as health from "../src/fileSync/markdown/documentationHealth";

const mocks = vi.hoisted(() => ({
  findFiles: vi.fn(),
  readFile: vi.fn(),
  stat: vi.fn(),
  getSourceFile: vi.fn(),
  sourceRoots: ["src", "src/nested"],
  sourceExtensions: [".ts"],
  storageReadDirectory: vi.fn(),
  storageReadFile: vi.fn(),
  storageWriteFile: vi.fn(),
  storageCreateDirectory: vi.fn(),
  storageRename: vi.fn(),
  storageDelete: vi.fn(),
  FileSystemError: class extends Error {
    constructor(public readonly code: string) { super(code); }
  },
}));

vi.mock("../src/config/sourceEntries", () => ({
  isSourceEntryRoot: (root: string) => root === "/workspace/extension.ts",
}));
vi.mock("vscode", () => ({
  Uri: {
    file: (fsPath: string) => ({ fsPath }),
    joinPath: (base: { fsPath: string }, ...parts: string[]) => ({
      fsPath: [base.fsPath, ...parts].join("/"),
    }),
  },
  FileSystemError: mocks.FileSystemError,
  RelativePattern: class {
    constructor(
      public base: { fsPath: string },
      public pattern: string,
    ) {}
  },
  workspace: {
    findFiles: mocks.findFiles,
    fs: {
      readDirectory: mocks.storageReadDirectory,
      readFile: mocks.storageReadFile,
      writeFile: mocks.storageWriteFile,
      createDirectory: mocks.storageCreateDirectory,
      rename: mocks.storageRename,
      delete: mocks.storageDelete,
    },
  },
}));
vi.mock("node:fs/promises", () => ({
  default: { readFile: mocks.readFile, stat: mocks.stat },
}));
vi.mock("../src/config", () => ({
  getWatcherConfig: () => ({
    projectRoot: "/workspace",
    docRoot: "docs",
    srcRoots: mocks.sourceRoots,
    ignoredDirectories: [],
    ignoredFiles: [],
    ignoreFileExtensions: [".test.ts"],
    sourceFileExtensions: mocks.sourceExtensions,
  }),
  INCLUDE_NON_EXPORTED_FUNCTIONS: false,
}));
vi.mock("../src/fileSync/markdown/obsidianLinkUpdates", () => ({
  findVaultRoot: async () => undefined,
}));
vi.mock("../src/fileSync/tsParsing", () => ({
  getSourceFile: mocks.getSourceFile,
  getExportedFunctions: () => [],
  getFunctionDescription: () => "",
}));

import { ProjectHealthCache } from "../src/commands/documentationHealth";
import { DocHealthCache } from "../src/views/documentHealthCache";
import { DocVaultCache } from "../src/fileSync/markdown/documentationVaultCache";
import { projectHealthBucket } from "../src/commands/projectHealthStorage";
import type { Uri } from "vscode";

function mockProjectHealthFiles() {
  const files = new Map<string, Uint8Array>();
  const directories = new Set<string>();
  mocks.storageReadDirectory.mockImplementation(async ({ fsPath }: { fsPath: string }) => {
    if (!directories.has(fsPath)) throw new mocks.FileSystemError("FileNotFound");
    const prefix = `${fsPath}/`;
    return [...files.keys()]
      .filter((file) => file.startsWith(prefix) && !file.slice(prefix.length).includes("/"))
      .map((file) => [file.slice(prefix.length), 1]);
  });
  mocks.storageCreateDirectory.mockImplementation(async ({ fsPath }: { fsPath: string }) => {
    directories.add(fsPath);
  });
  mocks.storageReadFile.mockImplementation(async ({ fsPath }: { fsPath: string }) => {
    const data = files.get(fsPath);
    if (!data) throw new mocks.FileSystemError("FileNotFound");
    return data;
  });
  mocks.storageWriteFile.mockImplementation(async ({ fsPath }: { fsPath: string }, data: Uint8Array) => {
    files.set(fsPath, data);
  });
  mocks.storageRename.mockImplementation(async (from: { fsPath: string }, to: { fsPath: string }) => {
    const data = files.get(from.fsPath);
    if (!data) throw new mocks.FileSystemError("FileNotFound");
    files.set(to.fsPath, data);
    files.delete(from.fsPath);
  });
  mocks.storageDelete.mockImplementation(async ({ fsPath }: { fsPath: string }) => {
    if (!files.delete(fsPath)) throw new mocks.FileSystemError("FileNotFound");
  });
  return files;
}

const storageUri = { fsPath: "/workspace-storage" } as Uri;

describe("project documentation health", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sourceRoots = ["src", "src/nested"];
    mocks.sourceExtensions = [".ts"];
  });

  it("audits package entry files in the workspace root with a root-level paired document", async () => {
    mocks.sourceRoots = ["extension.ts"];
    mocks.findFiles.mockImplementation(async ({ base, pattern }: { base: { fsPath: string }; pattern: string }) =>
      base.fsPath === "/workspace" && pattern === "extension.ts" ? [{ fsPath: "/workspace/extension.ts" }] : []);
    mocks.readFile.mockResolvedValue("export function activate() {}");
    mocks.getSourceFile.mockReturnValue({});
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    const report = await new ProjectHealthCache().audit();
    expect(report.sourceCount).toBe(1);
    expect(report.files[0].filePath).toBe("/workspace/extension.ts");
    expect(report.files[0].findings?.[0].message).toContain("extension.md");
  });

  it("preserves the paired path for a dotfile without a parsed extension", async () => {
    mocks.sourceRoots = ["src"];
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      base.fsPath === "/workspace/src" ? [{ fsPath: "/workspace/src/.ts" }] : []);
    mocks.readFile.mockResolvedValue("export function run() {}");
    mocks.getSourceFile.mockReturnValue({});
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    const report = await new ProjectHealthCache().audit();
    expect(report.files[0].findings[0].target).toEqual({
      kind: "document",
      markdownPath: "/workspace/docs/.md",
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("averages all watched sources and lists only affected files once", async () => {
    const sources = [
      "/workspace/src/clean.ts",
      "/workspace/src/nested/partial.ts",
      "/workspace/src/missing.ts",
      "/workspace/src/ignored.test.ts",
    ];
    const markdown = new Map([
      ["/workspace/docs/src/clean.md", "# Clean"],
      [
        "/workspace/docs/src/nested/partial.md",
        "[bad](./missing.md)\n[bad again](./other.md)",
      ],
      ["/workspace/docs/manual.md", "[bad](./missing.md)"],
    ]);
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/docs"
          ? [...markdown.keys()]
          : base.fsPath === "/workspace/src/nested"
            ? [sources[1]]
            : sources
        ).map((fsPath) => ({ fsPath })),
    );
    mocks.readFile.mockImplementation(async (filePath: string) => {
      if (sources.includes(filePath)) return `source:${filePath}`;
      if (!markdown.has(filePath))
        throw new Error(`Unexpected read: ${filePath}`);
      return markdown.get(filePath);
    });
    mocks.getSourceFile.mockImplementation((filePath: string) => ({
      filePath,
    }));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });

    const report = await new ProjectHealthCache().audit();

    expect(report.score).toBe(60);
    expect(report.sourceCount).toBe(3);
    expect(report.files.map(({ findings, ...file }) => {
      expect(findings).toHaveLength(file.issueCount);
      return file;
    })).toEqual([
      {
        filePath: "/workspace/docs/manual.md",
        label: "docs/manual.md",
        line: 0,
        issueCount: 1,
      },
      {
        filePath: "/workspace/docs/src/nested/partial.md",
        sourceFilePath: "/workspace/src/nested/partial.ts",
        label: "docs/src/nested/partial.md",
        line: 0,
        issueCount: 2,
      },
      {
        filePath: "/workspace/src/missing.ts",
        label: "src/missing.ts",
        line: 0,
        issueCount: 1,
      },
    ]);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(3);
  });

  it("reports scan failures rather than returning a partial summary", async () => {
    mocks.findFiles.mockRejectedValueOnce(new Error("Scan failed"));
    await expect(new ProjectHealthCache().audit()).rejects.toThrow("Scan failed");
  });

  it("audits missing and link-free documents without scanning the vault", async () => {
    const source = "/workspace/src/a.ts";
    const document = "/workspace/docs/src/a.md";
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.findFiles.mockResolvedValue([]);
    mocks.getSourceFile.mockReturnValue({});
    const current = new DocHealthCache(() => "/workspace/docs");

    const missing = await current.audit(source, document, undefined);
    expect(missing.findings.some((finding) => finding.category === "document")).toBe(true);
    const linkFree = await current.audit(
      source,
      document,
      "[external](https://example.com)\n```md\n[[Example]]\n```",
    );
    expect(linkFree.findings.filter((finding) => finding.category === "link")).toEqual([]);
    expect(mocks.findFiles).not.toHaveBeenCalled();

    mocks.findFiles.mockRejectedValueOnce(new Error("Vault scan failed"));
    await expect(current.audit(source, document, "[[Missing]]"))
      .rejects.toThrow("Vault scan failed");
    const linked = await current.audit(source, document, "[[Missing]]");
    expect(linked.findings.filter((finding) => finding.category === "link"))
      .toMatchObject([{ destination: "Missing" }]);
    expect(mocks.findFiles).toHaveBeenCalledTimes(2);
  });

  it("shares vault reads with document audits and refreshes changed targets", async () => {
    mocks.sourceRoots = ["src"];
    const source = "/workspace/src/a.ts";
    const document = "/workspace/docs/src/a.md";
    const target = "/workspace/docs/target.md";
    const contents = new Map([
      [source, "export const a = 1;"],
      [document, "[target](../target.md#Present)"],
      [target, "# Present"],
    ]);
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/docs" ? [document, target] : [source])
        .map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (filePath: string) => contents.get(filePath));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.getSourceFile.mockReturnValue({});
    const vault = new DocVaultCache();
    const project = new ProjectHealthCache(undefined, "", vault);
    const current = new DocHealthCache(() => "/workspace/docs", vault);

    const [report, documentReport] = await Promise.all([
      project.audit(),
      current.audit(source, document, contents.get(document)),
    ]);
    expect(report.files).toEqual([]);
    expect(documentReport.findings).toEqual([]);
    expect(mocks.readFile.mock.calls.filter(([file]) => file === target)).toHaveLength(1);
    expect(mocks.findFiles.mock.calls.filter(([pattern]) => pattern.base.fsPath === "/workspace/docs")).toHaveLength(1);

    contents.set(target, "# Changed");
    current.invalidate(target);
    project.invalidateLinks(target);
    const [updated, updatedDocument] = await Promise.all([
      project.audit(),
      current.audit(source, document, contents.get(document)),
    ]);
    expect(updated.files[0].findings[0].destination).toBe("../target.md#Present");
    expect(updatedDocument.findings[0].destination).toBe("../target.md#Present");
    expect(mocks.readFile.mock.calls.filter(([file]) => file === target)).toHaveLength(2);
    expect(mocks.readFile.mock.calls.filter(([file]) => file === document)).toHaveLength(1);
  });

  it("rebuilds the current-document link index when a target is added", async () => {
    const source = "/workspace/src/a.ts";
    const document = "/workspace/docs/src/a.md";
    const target = "/workspace/docs/new.md";
    const contents = new Map([[document, "[[NewAlias]]"]]);
    mocks.findFiles.mockImplementation(async () =>
      [...contents.keys()].map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.getSourceFile.mockReturnValue({});
    const current = new DocHealthCache(() => "/workspace/docs");

    expect((await current.audit(source, document, contents.get(document))).findings)
      .toMatchObject([{ category: "link", destination: "NewAlias" }]);
    contents.set(target, "---\naliases: [NewAlias]\n---");
    current.invalidate(target);
    expect((await current.audit(source, document, contents.get(document))).findings).toEqual([]);
    expect(mocks.findFiles).toHaveBeenCalledTimes(2);
  });

  it("audits current and project health without materializing the vault entry array", async () => {
    mocks.sourceRoots = ["src"];
    const source = "/workspace/src/a.ts";
    const document = "/workspace/docs/src/a.md";
    const target = "/workspace/docs/target.md";
    const contents = new Map([
      [source, "source"],
      [document, "[target](../target.md#Heading)"],
      [target, "# Heading"],
    ]);
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/docs" ? [document, target] : [source])
        .map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.getSourceFile.mockReturnValue({});
    const vault = new DocVaultCache();
    const indexed = await vault.load("/workspace/docs");
    const materialize = vi.spyOn(indexed, "entries", "get");
    const current = new DocHealthCache(() => "/workspace/docs", vault);
    const project = new ProjectHealthCache(undefined, "", vault);

    expect((await current.audit(source, document, contents.get(document))).findings).toEqual([]);
    expect((await project.audit()).files).toEqual([]);
    expect(materialize).not.toHaveBeenCalled();
  });

  it("rechecks an evicted paired document without rebuilding the vault index", async () => {
    mocks.sourceRoots = ["src"];
    const source = "/workspace/src/a.ts";
    const document = "/workspace/docs/src/a.md";
    const contents = new Map([
      [source, "source"],
      [document, "[missing](./missing.md)"],
    ]);
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/docs" ? [document] : [source])
        .map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
    mocks.stat.mockImplementation(async (file: string) => ({
      mtimeMs: contents.get(file)!.length,
      ctimeMs: 1,
      size: contents.get(file)!.length,
      isFile: () => true,
    }));
    mocks.getSourceFile.mockReturnValue({});
    const vault = new DocVaultCache(() => 0);
    const project = new ProjectHealthCache(undefined, "", vault);
    const first = await project.audit();
    expect(vault["cachedBytes"]).toBe(0);
    expect(project["index"]).not.toHaveProperty("documentsByPath");
    expect(project["index"]).not.toHaveProperty("documents");
    expect(first.files[0].findings[0].destination).toBe("./missing.md");
    const scans = mocks.findFiles.mock.calls.length;
    contents.set(source, "changed source");
    project.invalidateSource(source);
    const updated = await project.audit();
    expect(updated).toEqual(first);
    expect(mocks.findFiles).toHaveBeenCalledTimes(scans);
    expect(mocks.readFile.mock.calls.filter(([file]) => file === document)).toHaveLength(4);
  });

  it("reloads the vault when the project health configuration changes", async () => {
    const document = "/workspace/docs/manual.md";
    let content = "[broken](./missing.md)";
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      base.fsPath === "/workspace/docs" ? [{ fsPath: document }] : []);
    mocks.readFile.mockImplementation(async () => content);
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    const project = new ProjectHealthCache();

    expect((await project.audit()).files).toHaveLength(1);
    content = "No broken links.";
    mocks.sourceRoots = [];
    expect((await project.audit()).files).toEqual([]);
    expect(mocks.readFile).toHaveBeenCalledTimes(2);
  });

  it("does not choose an arbitrary source when multiple files share a Markdown path", async () => {
    mocks.sourceRoots = ["src"];
    mocks.sourceExtensions = [".ts", ".tsx"];
    const sources = ["/workspace/src/file.ts", "/workspace/src/file.tsx"];
    const markdownPath = "/workspace/docs/src/file.md";
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/docs" ? [markdownPath] : sources).map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (filePath: string) =>
      filePath === markdownPath ? "[broken](missing.md)" : "source");
    mocks.getSourceFile.mockReturnValue({});
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    const report = await new ProjectHealthCache().audit();
    const file = report.files.find((entry) => entry.filePath === markdownPath);
    expect(file?.sourceFilePath).toBeUndefined();
    expect(file?.findings).toHaveLength(1);
  });

  it("reuses unchanged source and Markdown audits while tracking changed links", async () => {
    const parse = vi.spyOn(MarkdownIt.prototype, "parse");
    const sources = ["/workspace/src/one.ts", "/workspace/src/two.ts"];
    const markdown = new Map([
      ["/workspace/docs/src/one.md", "[target](./target.md)"],
      ["/workspace/docs/src/two.md", "# Two"],
    ]);
    let changedSource = false;
    let contentChanged = false;
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/docs"
          ? [...markdown.keys()]
          : base.fsPath === "/workspace/src"
            ? sources
            : []
        ).map((fsPath) => ({ fsPath })),
    );
    mocks.stat.mockImplementation(async (filePath: string) => ({
      mtimeMs: changedSource && filePath === sources[1] ? 2 : 1,
      ctimeMs: 1,
      size: 1,
      isFile: () => true,
    }));
    mocks.readFile.mockImplementation(async (filePath: string) => {
      if (sources.includes(filePath))
        return `source:${filePath}:${contentChanged && filePath === sources[1]}`;
      if (!markdown.has(filePath))
        throw new Error(`Unexpected read: ${filePath}`);
      return markdown.get(filePath);
    });
    mocks.getSourceFile.mockImplementation((filePath: string) => ({
      filePath,
    }));
    const cache = new ProjectHealthCache();
    const markdownReads = () =>
      mocks.readFile.mock.calls.filter(
        ([filePath]) =>
          typeof filePath === "string" && filePath.endsWith(".md"),
      ).length;

    const initialReport = await cache.audit();
    expect(initialReport.score).toBe(90);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(markdownReads()).toBe(2);
    expect(await cache.audit()).toBe(initialReport);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(markdownReads()).toBe(2);

    changedSource = true;
    expect(await cache.audit()).toBe(initialReport);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(markdownReads()).toBe(2);

    contentChanged = true;
    cache.invalidateSource(sources[1]);
    expect(await cache.audit()).not.toBe(initialReport);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(3);

    cache.invalidateSource(sources[0]);
    await cache.audit();
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(3);
    expect(markdownReads()).toBe(2);

    const target = "/workspace/docs/src/target.md";
    markdown.set(target, "# Target");
    cache.invalidateLinks(target);
    expect((await cache.audit()).score).toBe(100);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(4);
    expect(markdownReads()).toBe(3);

    markdown.set("/workspace/docs/src/one.md", "[missing](./absent.md)");
    cache.invalidateLinks("/workspace/docs/src/one.md");
    const report = await cache.audit();
    expect(report.score).toBe(90);
    expect(report.files.map((file) => file.label)).toEqual(["docs/src/one.md"]);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(5);
    expect(markdownReads()).toBe(4);
    expect(
      parse.mock.calls.filter(
        ([content]) => content === "[target](./target.md)",
      ),
    ).toHaveLength(1);
    expect(
      parse.mock.calls.filter(
        ([content]) => content === "[missing](./absent.md)",
      ),
    ).toHaveLength(1);
  });

  it("reuses source discovery for file edits and rescans changes in membership or settings", async () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(1000);
    mocks.sourceRoots = ["src"];
    const first = "/workspace/src/a.ts";
    const second = "/workspace/src/b.ts";
    const sources = new Map([[first, "source"]]);
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [...sources.keys()] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockImplementation(async (file: string) => {
      if (!sources.has(file)) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return { mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true };
    });

    mocks.readFile.mockImplementation(async (file: string) => sources.get(file));
    mocks.getSourceFile.mockReturnValue({});
    const cache = new ProjectHealthCache(undefined, "", undefined, () => 300_000);
    const scans = () => mocks.findFiles.mock.calls.filter(([pattern]) => pattern.base.fsPath === "/workspace/src").length;

    expect((await cache.audit()).sourceCount).toBe(1);
    cache.invalidateSource(first);
    await cache.audit();
    expect(scans()).toBe(1);

    sources.set(second, "source");
    cache.invalidateSource(second);
    expect((await cache.audit()).sourceCount).toBe(2);
    expect(scans()).toBe(2);
    sources.delete(first);
    cache.invalidateSource(first);
    expect((await cache.audit()).sourceCount).toBe(1);
    expect(scans()).toBe(3);

    sources.set(first, "source");
    now.mockReturnValue(300_999);
    expect((await cache.audit()).sourceCount).toBe(1);
    expect(scans()).toBe(3);
    now.mockReturnValue(301_000);
    expect((await cache.audit()).sourceCount).toBe(2);
    expect(scans()).toBe(4);
    mocks.sourceExtensions = [".js"];
    expect((await cache.audit()).sourceCount).toBe(0);
    expect(scans()).toBe(5);
  });

  it("checks only invalidated sources and reconciles missed edits and vault changes", async () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(1000);
    mocks.sourceRoots = ["src"];
    const sources = new Map(
      Array.from({ length: 64 }, (_, index) => [`/workspace/src/${index}.ts`, "source"]),
    );
    const document = "/workspace/docs/manual.md";
    let markdown = "No links";
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [...sources.keys()] :
        base.fsPath === "/workspace/docs" ? [document] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockImplementation(async (file: string) => ({
      mtimeMs: (sources.get(file) ?? markdown).length,
      ctimeMs: 1,
      size: (sources.get(file) ?? markdown).length,
      isFile: () => true,
    }));
    mocks.readFile.mockImplementation(async (file: string) => sources.get(file) ?? markdown);
    mocks.getSourceFile.mockReturnValue({});
    const cache = new ProjectHealthCache(undefined, "", undefined, () => 30_000);
    await cache.audit();
    expect(mocks.stat.mock.calls.filter(([file]) => sources.has(file))).toHaveLength(sources.size);
    mocks.stat.mockClear();
    mocks.getSourceFile.mockClear();
    const files = [...sources.keys()];
    sources.set(files[0], "changed source");
    cache.invalidateSource(files[0]);
    await cache.audit();
    expect(mocks.stat.mock.calls.filter(([file]) => sources.has(file)).map(([file]) => file))
      .toEqual([files[0], files[0]]);
    expect(mocks.getSourceFile).toHaveBeenCalledOnce();

    sources.set(files[1], "missed source change");
    markdown = "[missing](./absent.md)";
    now.mockReturnValue(30_999);
    expect((await cache.audit()).files.some((file) => file.filePath === document)).toBe(false);
    expect(mocks.getSourceFile).toHaveBeenCalledOnce();
    mocks.stat.mockClear();
    now.mockReturnValue(31_000);
    expect((await cache.audit()).files.some((file) => file.filePath === document)).toBe(true);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(mocks.stat.mock.calls.filter(([file]) => sources.has(file))).toHaveLength(sources.size);
  });

  it("invalidates cached audits when Markdown bytes change without changing decoded text", async () => {
    const source = "/workspace/src/one.ts";
    const markdown = "/workspace/docs/src/one.md";
    let bytes = Buffer.from([0x80]);
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/docs"
          ? [markdown]
          : base.fsPath === "/workspace/src" ? [source] : []
        ).map((fsPath) => ({ fsPath })),
    );
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockImplementation(async (filePath: string) =>
      filePath === markdown ? bytes : Buffer.from("source"),
    );
    mocks.getSourceFile.mockReturnValue({});
    const cache = new ProjectHealthCache();

    await cache.audit();
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(1);
    bytes = Buffer.from([0x81]);
    cache.invalidateLinks(markdown);
    await cache.audit();
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
  });

  it("does not cache an audit invalidated while it is running", async () => {
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/src" ? ["/workspace/src/one.ts"] : []).map(
          (fsPath) => ({ fsPath }),
        ),
    );
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockResolvedValue("source");
    const cache = new ProjectHealthCache();
    mocks.getSourceFile
      .mockImplementationOnce((filePath: string) => {
        cache.invalidateSource(filePath);
        return { filePath };
      })
      .mockImplementation((filePath: string) => ({ filePath }));

    await expect(cache.audit()).rejects.toThrow(
      "Project health cache changed during the audit.",
    );
    expect((await cache.audit()).score).toBe(0);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
  });

  it("reuses persisted audits across sessions only when their inputs match", async () => {
    const sources = new Map([
      ["/workspace/src/one.ts", "source one"],
      ["/workspace/src/two.ts", "source two"],
    ]);
    const markdown = new Map([
      ["/workspace/docs/src/one.md", "[target](./target.md)"],
      ["/workspace/docs/src/two.md", "# Two"],
    ]);
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/docs"
          ? [...markdown.keys()]
          : base.fsPath === "/workspace/src"
            ? [...sources.keys()]
            : []
        ).map((fsPath) => ({ fsPath })),
    );
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    mocks.readFile.mockImplementation(async (filePath: string) => {
      const content = sources.get(filePath) ?? markdown.get(filePath);
      if (content === undefined)
        throw new Error(`Unexpected read: ${filePath}`);
      return content;
    });
    mocks.getSourceFile.mockImplementation((filePath: string) => ({
      filePath,
    }));
    const values = new Map<string, unknown>();
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => {
        values.set(key, JSON.parse(JSON.stringify(value)));
      },
      keys: () => [...values.keys()],
    };
    const inspectLinks = vi.spyOn(health, "inspectDocLinksStreamed");
    try {
      expect((await new ProjectHealthCache(storage, "1").audit()).score).toBe(
        90,
      );
      expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
      expect(inspectLinks).toHaveBeenCalledTimes(1);
      const saved = JSON.stringify([...values.values()]);
      expect(saved).not.toContain("source one");
      expect(saved).not.toContain("# Two");

      expect((await new ProjectHealthCache(storage, "1").audit()).score).toBe(
        90,
      );
      expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
      expect(inspectLinks).toHaveBeenCalledTimes(1);

      sources.set("/workspace/src/two.ts", "changed source");
      expect((await new ProjectHealthCache(storage, "1").audit()).score).toBe(
        90,
      );
      expect(mocks.getSourceFile).toHaveBeenCalledTimes(3);
      expect(inspectLinks).toHaveBeenCalledTimes(1);

      markdown.set("/workspace/docs/src/target.md", "# Target");
      expect((await new ProjectHealthCache(storage, "1").audit()).score).toBe(
        100,
      );
      expect(mocks.getSourceFile).toHaveBeenCalledTimes(4);
      expect(inspectLinks).toHaveBeenCalledTimes(2);

      await new ProjectHealthCache(storage, "2").audit();
      expect(mocks.getSourceFile).toHaveBeenCalledTimes(6);
      expect(inspectLinks).toHaveBeenCalledTimes(3);
    } finally {
      inspectLinks.mockRestore();
    }
  });

  it("writes only the changed health bucket and reuses it across sessions", async () => {
    mocks.sourceRoots = ["src"];
    const sources = new Map(
      Array.from({ length: 128 }, (_, index) => [`/workspace/src/${index}.ts`, `source ${index}`]),
    );
    const files = mockProjectHealthFiles();
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [...sources.keys()] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockImplementation(async (file: string) => {
      const content = sources.get(file);
      if (content === undefined) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return { mtimeMs: content.length, ctimeMs: 1, size: content.length, isFile: () => true };
    });
    mocks.readFile.mockImplementation(async (file: string) => sources.get(file));
    mocks.getSourceFile.mockReturnValue({});
    const update = vi.fn(async () => undefined);
    const storage: Memento = { get: () => undefined, update, keys: () => [] };
    const cache = new ProjectHealthCache(storage, "1", undefined, () => 300_000, storageUri);
    expect((await cache.audit()).sourceCount).toBe(128);
    expect(update).not.toHaveBeenCalled();

    const changed = "/workspace/src/42.ts";
    sources.set(changed, "changed source");
    cache.invalidateSource(changed);
    mocks.storageRename.mockClear();
    await cache.audit();
    expect(mocks.storageRename).toHaveBeenCalledTimes(1);
    expect(mocks.storageRename.mock.calls[0][1].fsPath)
      .toMatch(new RegExp(`/${projectHealthBucket(changed)}\\.json$`));
    const written = JSON.parse(Buffer.from(mocks.storageWriteFile.mock.calls.at(-1)![1]).toString()) as {
      sources: [string, unknown][];
    };
    expect(written.sources.map(([file]) => file).sort()).toEqual(
      [...sources.keys()].filter((file) => projectHealthBucket(file) === projectHealthBucket(changed)).sort(),
    );
    expect(written.sources.length).toBeLessThan(sources.size);
    expect([...files.values()].map((value) => Buffer.from(value).toString()).join(""))
      .not.toContain("changed source");

    mocks.getSourceFile.mockClear();
    expect((await new ProjectHealthCache(storage, "1", undefined, undefined, storageUri).audit()).sourceCount).toBe(128);
    expect(mocks.getSourceFile).not.toHaveBeenCalled();

    sources.delete(changed);
    cache.invalidateSource(changed);
    mocks.storageRename.mockClear();
    expect((await cache.audit()).sourceCount).toBe(127);
    expect(mocks.storageRename).toHaveBeenCalledTimes(1);
    mocks.getSourceFile.mockClear();
    expect((await new ProjectHealthCache(storage, "1", undefined, undefined, storageUri).audit()).sourceCount).toBe(127);
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("keeps the legacy snapshot until file migration succeeds", async () => {
    mocks.sourceRoots = ["src"];
    const source = "/workspace/src/a.ts";
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [source] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockResolvedValue("source");
    mocks.getSourceFile.mockReturnValue({});
    const values = new Map<string, unknown>();
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => {
        if (value === undefined) values.delete(key);
        else values.set(key, value);
      },
      keys: () => [...values.keys()],
    };
    await new ProjectHealthCache(storage, "1").audit();
    const files = mockProjectHealthFiles();
    const rename = mocks.storageRename.getMockImplementation()!;
    mocks.storageRename.mockRejectedValueOnce(new Error("Storage unavailable"));
    await expect(new ProjectHealthCache(storage, "1", undefined, undefined, storageUri).audit())
      .rejects.toThrow("Storage unavailable");
    expect(values.has("projectHealth:/workspace")).toBe(true);
    expect([...files.keys()].some((file) => file.endsWith(".tmp"))).toBe(false);

    mocks.storageRename.mockImplementation(rename);
    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(storage, "1", undefined, undefined, storageUri).audit();
    expect(values.has("projectHealth:/workspace")).toBe(false);
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
    await new ProjectHealthCache(storage, "1", undefined, undefined, storageUri).audit();
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("writes the link index and only affected source buckets after a vault change", async () => {
    mocks.sourceRoots = ["src"];
    const first = "/workspace/src/first.ts";
    const second = "/workspace/src/second.ts";
    const firstDoc = "/workspace/docs/src/first.md";
    const secondDoc = "/workspace/docs/src/second.md";
    const target = "/workspace/docs/target.md";
    const contents = new Map([
      [first, "first source"], [second, "second source"],
      [firstDoc, "[target](../target.md#Present)"],
      [secondDoc, "# Second"], [target, "# Present"],
    ]);
    mockProjectHealthFiles();
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [first, second] : [firstDoc, secondDoc, target])
        .map((fsPath) => ({ fsPath })));
    mocks.stat.mockImplementation(async (file: string) => ({
      mtimeMs: contents.get(file)!.length, ctimeMs: 1,
      size: contents.get(file)!.length, isFile: () => true,
    }));
    mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
    mocks.getSourceFile.mockReturnValue({});
    const cache = new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri);
    expect((await cache.audit()).files).toEqual([]);
    contents.set(target, "# Changed");
    cache.invalidateLinks(target);
    mocks.storageRename.mockClear();
    const report = await cache.audit();
    expect(report.files[0].findings[0].destination).toBe("../target.md#Present");
    expect(mocks.storageRename.mock.calls.map((call) => call[1].fsPath.split("/").at(-1)).sort())
      .toEqual([`${projectHealthBucket(first)}.json`, "index.json"].sort());
    mocks.getSourceFile.mockClear();
    expect(await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit()).toEqual(report);
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("reconciles an interrupted multi-bucket write", async () => {
    mocks.sourceRoots = ["src"];
    const first = "/workspace/src/first.ts";
    const second = "/workspace/src/second.ts";
    expect(projectHealthBucket(first)).not.toBe(projectHealthBucket(second));
    const sources = new Map([[first, "first"], [second, "second"]]);
    mockProjectHealthFiles();
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [...sources.keys()] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockImplementation(async (file: string) => ({
      mtimeMs: sources.get(file)!.length, ctimeMs: 1,
      size: sources.get(file)!.length, isFile: () => true,
    }));
    mocks.readFile.mockImplementation(async (file: string) => sources.get(file));
    mocks.getSourceFile.mockReturnValue({});
    const cache = new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri);
    await cache.audit();
    sources.set(first, "changed first");
    sources.set(second, "changed second");
    cache.invalidateSource(first);
    cache.invalidateSource(second);
    const rename = mocks.storageRename.getMockImplementation()!;
    mocks.storageRename.mockImplementationOnce(rename).mockRejectedValueOnce(new Error("Interrupted"));
    await expect(cache.audit()).rejects.toThrow("Interrupted");

    mocks.storageRename.mockImplementation(rename);
    mocks.getSourceFile.mockClear();
    expect((await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit()).sourceCount).toBe(2);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(1);
    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit();
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("rebuilds corrupt health cache files without discarding valid buckets", async () => {
    mocks.sourceRoots = ["src"];
    const first = "/workspace/src/first.ts";
    const second = "/workspace/src/second.ts";
    const sources = new Map([[first, "first"], [second, "second"]]);
    const files = mockProjectHealthFiles();
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [...sources.keys()] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockImplementation(async (file: string) => sources.get(file));
    mocks.getSourceFile.mockReturnValue({});
    await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit();
    const bucket = [...files.keys()].find((file) => file.endsWith(`/${projectHealthBucket(first)}.json`))!;
    const index = [...files.keys()].find((file) => file.endsWith("/index.json"))!;
    files.set(bucket, Buffer.from("{invalid"));
    files.set(index, Buffer.from('{"key":"invalid"}'));
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    mocks.getSourceFile.mockClear();
    expect((await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit()).sourceCount).toBe(2);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(1);
    expect(warning).toHaveBeenCalled();
    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit();
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("surfaces health cache storage read failures", async () => {
    mockProjectHealthFiles();
    mocks.storageReadDirectory.mockRejectedValueOnce(new Error("Access denied"));
    await expect(new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit())
      .rejects.toThrow("Access denied");
  });

  it("writes the newest file-backed audit after an invalidated write finishes", async () => {
    mocks.sourceRoots = ["src"];
    const file = "/workspace/src/one.ts";
    let source = "before";
    mockProjectHealthFiles();
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [file] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockImplementation(async () => source);
    mocks.getSourceFile.mockReturnValue({});
    const cache = new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri);
    await cache.audit();
    const rename = mocks.storageRename.getMockImplementation()!;
    let release!: () => void;
    mocks.storageRename.mockImplementationOnce(async (from, to, options) => {
      await new Promise<void>((resolve) => { release = resolve; });
      return rename(from, to, options);
    });
    source = "middle";
    cache.invalidateSource(file);
    const first = cache.audit().then(() => undefined, (error: unknown) => error);
    await vi.waitFor(() => expect(release).toBeDefined());
    source = "latest";
    cache.invalidateSource(file);
    const second = cache.audit();
    release();
    expect(await first).toBeInstanceOf(Error);
    await second;
    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(undefined, "1", undefined, undefined, storageUri).audit();
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("surfaces persistence failures instead of claiming the cache was saved", async () => {
    mocks.findFiles.mockResolvedValue([]);
    const storage: Memento = {
      get: () => undefined,
      update: async () => {
        throw new Error("Storage unavailable");
      },
      keys: () => [],
    };
    await expect(new ProjectHealthCache(storage).audit()).rejects.toThrow(
      "Storage unavailable",
    );
  });

  it("only persists a project snapshot when its contents change", async () => {
    const source = "/workspace/src/one.ts";
    let content = "first";
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [source] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockImplementation(async () => content);
    mocks.getSourceFile.mockReturnValue({});
    const values = new Map<string, unknown>();
    const update = vi.fn(async (key: string, value: unknown) => { values.set(key, value); });
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update,
      keys: () => [...values.keys()],
    };
    const cache = new ProjectHealthCache(storage);
    await cache.audit();
    await cache.audit();
    expect(update).toHaveBeenCalledOnce();
    content = "second";
    cache.invalidateSource(source);
    await cache.audit();
    expect(update).toHaveBeenCalledTimes(2);
  });

  it("retries persistence after a failed write even if the source is restored", async () => {
    const source = "/workspace/src/one.ts";
    let content = "first";
    let fail = false;
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [source] : []).map((fsPath) => ({ fsPath })));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockImplementation(async () => content);
    mocks.getSourceFile.mockReturnValue({});
    const values = new Map<string, unknown>();
    const update = vi.fn(async (key: string, value: unknown) => {
      values.set(key, value);
      if (fail) throw new Error("Storage unavailable");
    });
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update,
      keys: () => [...values.keys()],
    };
    const cache = new ProjectHealthCache(storage);
    await cache.audit();
    content = "second";
    cache.invalidateSource(source);
    fail = true;
    await expect(cache.audit()).rejects.toThrow("Storage unavailable");
    content = "first";
    cache.invalidateSource(source);
    fail = false;
    await cache.audit();
    expect(update).toHaveBeenCalledTimes(3);
    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(storage).audit();
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("compares file bytes even when metadata and decoded text match", async () => {
    let content = Buffer.from([0xff]);
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/src" ? ["/workspace/src/one.ts"] : []).map(
          (fsPath) => ({ fsPath }),
        ),
    );
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    mocks.readFile.mockImplementation(async () => content);
    mocks.getSourceFile.mockImplementation((filePath: string) => ({
      filePath,
    }));
    const values = new Map<string, unknown>();
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => {
        values.set(key, JSON.parse(JSON.stringify(value)));
      },
      keys: () => [...values.keys()],
    };

    await new ProjectHealthCache(storage).audit();
    content = Buffer.from([0xfe]);
    await new ProjectHealthCache(storage).audit();
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
  });

  it("writes the newest audit after an invalidated write finishes", async () => {
    let source = "before";
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/src" ? ["/workspace/src/one.ts"] : []).map(
          (fsPath) => ({ fsPath }),
        ),
    );
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    mocks.readFile.mockImplementation(async () => source);
    mocks.getSourceFile.mockImplementation((filePath: string) => ({
      filePath,
    }));
    const values = new Map<string, unknown>();
    let release!: () => void;
    let writes = 0;
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => {
        writes++;
        if (writes === 1)
          await new Promise<void>((resolve) => {
            release = resolve;
          });
        values.set(key, JSON.parse(JSON.stringify(value)));
      },
      keys: () => [...values.keys()],
    };
    const cache = new ProjectHealthCache(storage, "1");
    const first = cache.audit().then(
      () => undefined,
      (error: unknown) => error,
    );
    await vi.waitFor(() => expect(release).toBeDefined());
    source = "after";
    cache.invalidateSource("/workspace/src/one.ts");
    const second = cache.audit();
    release();
    expect(await first).toBeInstanceOf(Error);
    await second;

    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(storage, "1").audit();
    expect(mocks.getSourceFile).not.toHaveBeenCalled();
  });

  it("rebuilds an invalid stored snapshot", async () => {
    mocks.findFiles.mockImplementation(
      async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/src" ? ["/workspace/src/one.ts"] : []).map(
          (fsPath) => ({ fsPath }),
        ),
    );
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    mocks.readFile.mockResolvedValue("source");
    mocks.getSourceFile.mockImplementation((filePath: string) => ({
      filePath,
    }));
    const values = new Map<string, unknown>([
      ["projectHealth:/workspace", { sources: "invalid" }],
    ]);
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => {
        values.set(key, value);
      },
      keys: () => [...values.keys()],
    };
    const warning = vi
      .spyOn(console, "warn")
      .mockImplementation(() => undefined);
    try {
      expect((await new ProjectHealthCache(storage).audit()).score).toBe(0);
      expect(warning).toHaveBeenCalledWith(
        "Ignoring an invalid project health cache.",
      );
      expect(mocks.getSourceFile).toHaveBeenCalledOnce();
    } finally {
      warning.mockRestore();
    }
  });
});
