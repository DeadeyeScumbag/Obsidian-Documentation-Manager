import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  readdir: vi.fn(),
  readFile: vi.fn(),
  lstat: vi.fn(),
}));

vi.mock("vscode", () => ({}));
vi.mock("node:fs/promises", () => ({
  default: { readdir: mocks.readdir, lstat: mocks.lstat },
}));
vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
  templateRoot: "/workspace/docs/templates",
  projectRoot: "/workspace",
  srcRoots: ["/workspace/admin", "/workspace/admin/src", "/workspace/src"],
  TASK_CHECKBOX_REGEX: /^\s*[-*+]\s+\[([ x])\](?:\s|$)/i,
}));
vi.mock("../src/fileSync/paths", async () => {
  const { default: path } = await import("node:path");
  const { mapSourcePathToDocumentationPath } =
    await import("../src/fileSync/paths/docRelative");
  return {
    getDocRelativePath: (target: string) =>
      mapSourcePathToDocumentationPath(target, "/workspace", [
        "/workspace/admin",
        "/workspace/admin/src",
        "/workspace/src",
      ]),
    getRelPath: path.relative,
    getDirName: path.dirname,
    isAbsolute: path.isAbsolute,
    isInsideRoot: (root: string, target: string) => {
      const relative = path.relative(root, target);
      return (
        relative === "" ||
        (!relative.startsWith("..") && !path.isAbsolute(relative))
      );
    },
    joinPath: path.join,
    repExt: (file: string, ext: string) =>
      file.slice(0, -path.extname(file).length) + ext,
  };
});
vi.mock("../src/fileSync/errorHandling", () => ({
  isMissingFileError: (error: NodeJS.ErrnoException) => error.code === "ENOENT",
}));
vi.mock("../src/fileSync/fileSystem", () => ({ readFile: mocks.readFile }));

import {
  getDocumentationRootForSourceFile,
  getCompletionTasks,
  countCompletionStats,
  readRootCompletionStats,
  RootCompletionCache,
} from "../src/editorFeatures/helpers";

function entry(name: string, type: "file" | "directory" | "symlink") {
  return {
    name,
    isFile: () => type === "file",
    isDirectory: () => type === "directory",
  };
}

describe("documentation root completion", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("counts workspace-root entry documentation without counting template checklists", async () => {
    mocks.readdir.mockResolvedValue([
      entry("extension.md", "file"),
      entry("templates", "directory"),
    ]);
    mocks.readFile.mockResolvedValue("- [x] Documented entry");
    const cache = new RootCompletionCache("/workspace/docs");
    expect(await cache.load()).toEqual({ checked: 1, total: 1, percent: 100 });
    expect(mocks.readdir).toHaveBeenCalledOnce();
    expect(await cache.refresh("/workspace/docs/templates/generic.md")).toEqual({
      checked: 1, total: 1, percent: 100,
    });
    expect(mocks.readFile).toHaveBeenCalledOnce();
  });

  it("extracts the same task lines counted by completion, preserving line identity", () => {
    const markdown =
      "Text\r\n- [ ] first\r\n  * [X] second [link]\r\n+ [ ]\r\n- [-] skipped\r\n";
    const tasks = getCompletionTasks(markdown);
    expect(tasks).toEqual([
      {
        line: 1,
        source: "- [ ] first",
        label: "first",
        checked: false,
        headings: [],
      },
      {
        line: 2,
        source: "  * [X] second [link]",
        label: "second [link]",
        checked: true,
        headings: [],
      },
      { line: 3, source: "+ [ ]", label: "", checked: false, headings: [] },
    ]);
    expect(countCompletionStats(markdown)).toEqual({
      checked: 1,
      total: 3,
      percent: 33,
    });
  });

  it("tracks task headings and parents without treating frontmatter or fenced code as headings", () => {
    const markdown = [
      "---",
      "title: Example",
      "---",
      "- [ ] before headings",
      "# Parent",
      "## Empty",
      "## First ###",
      "- [ ] first",
      "```md",
      "# Not a heading",
      "```",
      "### Nested",
      "- [x] nested",
      "## Second",
      "- [ ] second",
      "Another root",
      "============",
      "- [ ] last",
    ].join("\n");
    const tasks = getCompletionTasks(markdown);
    expect(tasks.map((task) => task.headings)).toEqual([
      [],
      [
        { line: 4, level: 1, label: "Parent" },
        { line: 6, level: 2, label: "First" },
      ],
      [
        { line: 4, level: 1, label: "Parent" },
        { line: 6, level: 2, label: "First" },
        { line: 11, level: 3, label: "Nested" },
      ],
      [
        { line: 4, level: 1, label: "Parent" },
        { line: 13, level: 2, label: "Second" },
      ],
      [{ line: 15, level: 1, label: "Another root" }],
    ]);
  });

  it("does not mistake a rule after an ATX heading for a setext heading", () => {
    const markdown = "# To Do\n---\n## Overview\n---\n- [ ] Task\n";
    expect(getCompletionTasks(markdown)[0].headings).toEqual([
      { line: 0, level: 1, label: "To Do" },
      { line: 2, level: 2, label: "Overview" },
    ]);
  });

  it("recognizes headings after an opening rule and skips commented headings", () => {
    const markdown = "---\n# Real\n<!--\n# Hidden\n-->\n- [ ] Task\n";
    expect(getCompletionTasks(markdown)[0].headings).toEqual([
      { line: 1, level: 1, label: "Real" },
    ]);
  });

  it("maps the active file using its most specific configured source root", () => {
    expect(
      getDocumentationRootForSourceFile("/workspace/admin/src/placeholder.tsx"),
    ).toBe("/workspace/docs/admin");
    expect(getDocumentationRootForSourceFile("/workspace/src/index.ts")).toBe(
      "/workspace/docs/src",
    );
    expect(
      getDocumentationRootForSourceFile("/workspace/other/file.ts"),
    ).toBeUndefined();
  });

  it("counts tasks recursively across Markdown files without following symlinks", async () => {
    mocks.readdir.mockImplementation(async (directory: string) => {
      if (directory === "/docs/admin") {
        return [
          entry("first.md", "file"),
          entry("nested", "directory"),
          entry("outside", "symlink"),
          entry("notes.txt", "file"),
        ];
      }
      if (directory === "/docs/admin/nested")
        return [entry("second.MD", "file")];
      throw new Error(`Unexpected directory: ${directory}`);
    });
    mocks.readFile.mockImplementation(async (file: string) => {
      if (file === "/docs/admin/first.md") return "- [x] done\n- [ ] pending\n";
      if (file === "/docs/admin/nested/second.MD") return "  * [X] complete\n";
      throw new Error(`Unexpected file: ${file}`);
    });

    await expect(readRootCompletionStats("/docs/admin")).resolves.toEqual({
      checked: 2,
      total: 3,
      percent: 67,
    });
    expect(mocks.readdir).toHaveBeenCalledTimes(2);
    expect(mocks.readFile).toHaveBeenCalledTimes(2);
  });

  it("reports directory read errors instead of presenting an empty summary", async () => {
    mocks.readdir.mockRejectedValue(
      new Error("Cannot read documentation root"),
    );

    await expect(readRootCompletionStats("/docs/admin")).rejects.toThrow(
      "Cannot read documentation root",
    );
  });

  it("updates only changed Markdown files and removes deleted subtrees", async () => {
    mocks.readdir.mockImplementation(async (directory: string) =>
      directory === "/docs/admin"
        ? [entry("first.md", "file"), entry("nested", "directory")]
        : [entry("second.md", "file")],
    );
    mocks.readFile.mockImplementation(async (file: string) =>
      file.endsWith("first.md") ? "- [ ] pending" : "- [x] done",
    );
    const cache = new RootCompletionCache("/docs/admin");
    await expect(cache.load()).resolves.toEqual({
      checked: 1,
      total: 2,
      percent: 50,
    });
    mocks.lstat.mockResolvedValue({
      isFile: () => true,
      isDirectory: () => false,
    });
    mocks.readFile.mockResolvedValue("- [x] done\n- [x] done");
    await expect(cache.refresh("/docs/admin/first.md")).resolves.toEqual({
      checked: 3,
      total: 3,
      percent: 100,
    });
    expect(mocks.readdir).toHaveBeenCalledTimes(2);
    expect(mocks.readFile).toHaveBeenCalledTimes(3);

    mocks.lstat.mockResolvedValue({
      isFile: () => false,
      isDirectory: () => false,
    });
    await expect(cache.refresh("/docs/admin/nested")).resolves.toEqual({
      checked: 2,
      total: 2,
      percent: 100,
    });
    mocks.lstat.mockResolvedValue({
      isFile: () => true,
      isDirectory: () => false,
    });
    await expect(cache.refresh("/docs/admin/new.md")).resolves.toEqual({
      checked: 4,
      total: 4,
      percent: 100,
    });
    mocks.lstat.mockRejectedValue(
      Object.assign(new Error("Missing"), { code: "ENOENT" }),
    );
    await expect(cache.refresh("/docs/admin/new.md")).resolves.toEqual({
      checked: 2,
      total: 2,
      percent: 100,
    });
    expect(mocks.readdir).toHaveBeenCalledTimes(2);
  });

  it("rescans directories and reports errors before retrying the cache", async () => {
    mocks.readdir.mockResolvedValue([entry("first.md", "file")]);
    mocks.readFile.mockResolvedValue("- [ ] pending");
    const cache = new RootCompletionCache("/docs/admin");
    await cache.load();
    mocks.lstat.mockResolvedValue({
      isFile: () => false,
      isDirectory: () => true,
    });
    await cache.refresh("/docs/admin/new");
    expect(mocks.readdir).toHaveBeenCalledTimes(2);

    mocks.lstat.mockRejectedValue(new Error("Access denied"));
    await expect(cache.refresh("/docs/admin/first.md")).rejects.toThrow(
      "Access denied",
    );
    await cache.refresh("/docs/admin/first.md");
    expect(mocks.readdir).toHaveBeenCalledTimes(3);
  });

  it("does not count files reached through a symlinked directory", async () => {
    mocks.readdir.mockResolvedValue([entry("outside", "symlink")]);
    mocks.lstat.mockResolvedValue({ isDirectory: () => false });
    const cache = new RootCompletionCache("/docs/admin");
    await cache.load();

    await expect(cache.refresh("/docs/admin/outside/file.md")).resolves.toEqual(
      { checked: 0, total: 0, percent: 0 },
    );
    expect(mocks.readFile).not.toHaveBeenCalled();
  });
});
