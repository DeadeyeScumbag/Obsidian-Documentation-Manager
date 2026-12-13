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
}));

vi.mock("../src/config/sourceEntries", () => ({
  isSourceEntryRoot: (root: string) => root === "/workspace/extension.ts",
}));
vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  RelativePattern: class {
    constructor(
      public base: { fsPath: string },
      public pattern: string,
    ) {}
  },
  workspace: { findFiles: mocks.findFiles },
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

    expect((await cache.audit()).score).toBe(90);
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(markdownReads()).toBe(2);
    await cache.audit();
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(markdownReads()).toBe(2);

    changedSource = true;
    await cache.audit();
    expect(mocks.getSourceFile).toHaveBeenCalledTimes(2);
    expect(markdownReads()).toBe(2);

    contentChanged = true;
    cache.invalidateSource(sources[1]);
    await cache.audit();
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
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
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
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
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
    const inspectLinks = vi.spyOn(health, "inspectDocumentationLinks");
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
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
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
