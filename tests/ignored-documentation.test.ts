import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  files: new Map<string, string>(),
  sources: new Set<string>(),
  tracked: [] as string[],
  walkWatchedFiles: vi.fn(),
  getDocRelativePath: vi.fn(),
  dirty: [] as Array<{ uri: { scheme: string; fsPath: string }; isDirty: boolean }>,
  removed: vi.fn(),
}));

vi.mock("vscode", () => ({
  Uri: {
    file: (fsPath: string) => ({ fsPath }),
    parse: (value: string) => {
      const url = new URL(value);
      return {
        scheme: url.protocol.slice(0, -1),
        authority: url.host,
        query: url.search,
        fragment: url.hash,
        with: () => ({ fsPath: decodeURIComponent(url.pathname) }),
      };
    },
  },
  RelativePattern: class {
    constructor(public base: unknown, public pattern: string) {}
  },
  workspace: {
    findFiles: async () => [...mocks.files.keys()].map((fsPath) => ({ fsPath })),
    get textDocuments() { return mocks.dirty; },
  },
}));
vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
  srcRoots: ["/workspace/src"],
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  walkWatchedFiles: mocks.walkWatchedFiles,
  shouldIgnorePath: (file: string) => file.endsWith("/index.ts"),
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  fsStat: async (file: string) => mocks.sources.has(file) ? { isFile: () => true } : undefined,
  readFile: async (file: string) => {
    const content = mocks.files.get(file);
    if (content === undefined) throw new Error(`Missing document: ${file}`);
    return content;
  },
  remove: mocks.removed,
}));
vi.mock("../src/fileSync/paths", async () => {
  const { default: path } = await import("node:path");
  return {
    getDocRelativePath: mocks.getDocRelativePath.mockImplementation(
      (file: string) => path.relative("/workspace", file),
    ),
    isInsideRoot: (root: string, file: string) => file === root || file.startsWith(`${root}/`),
    repExt: (file: string, ext: string) => file.slice(0, -path.extname(file).length) + ext,
  };
});

import { removeIgnoredDoc } from "../src/commands/ignoredDocumentation";

function document(source: string) {
  return `---\nfileName: "[source](vscode://file${source})"\n---\nNotes`;
}

beforeEach(() => {
  mocks.files.clear();
  mocks.sources.clear();
  mocks.tracked = [];
  mocks.walkWatchedFiles.mockReset().mockImplementation(async function* () {
    yield* mocks.tracked;
  });
  mocks.getDocRelativePath.mockClear();
  mocks.dirty = [];
  mocks.removed.mockReset().mockResolvedValue(true);
});

describe("ignored documentation cleanup", () => {
  it("indexes each discovered source before requesting the next one", async () => {
    mocks.walkWatchedFiles.mockImplementation(async function* () {
      yield "/workspace/src/a.ts";
      expect(mocks.getDocRelativePath).toHaveBeenCalledWith("/workspace/src/a.ts");
      yield "/workspace/src/b.ts";
    });

    await removeIgnoredDoc();
    expect(mocks.getDocRelativePath).toHaveBeenCalledTimes(2);
  });

  it("does not remove documents when source discovery fails", async () => {
    mocks.walkWatchedFiles.mockImplementation(async function* () {
      yield "/workspace/src/a.ts";
      throw new Error("Source discovery failed");
    });
    await expect(removeIgnoredDoc()).rejects.toThrow("Source discovery failed");
    expect(mocks.removed).not.toHaveBeenCalled();
  });

  it("removes a paired document for an existing ignored source", async () => {
    mocks.sources.add("/workspace/src/types/index.ts");
    mocks.files.set("/workspace/docs/src/types/index.md", document("/workspace/src/types/index.ts"));
    await removeIgnoredDoc();
    expect(mocks.removed).toHaveBeenCalledExactlyOnceWith("/workspace/docs", "src/types/index.md", "file");
  });

  it("preserves unrelated, missing-source, and shared documents", async () => {
    mocks.sources.add("/workspace/src/types/index.ts");
    mocks.files.set("/workspace/docs/src/types/index.md", document("/workspace/src/types/index.ts"));
    mocks.files.set("/workspace/docs/notes.md", document("/workspace/src/types/index.ts"));
    mocks.files.set("/workspace/docs/src/other/index.md", document("/workspace/src/other/index.ts"));
    mocks.files.set("/workspace/docs/src/manual.md", "# Notes");
    mocks.tracked = ["/workspace/src/types/index.tsx"];
    await removeIgnoredDoc();
    expect(mocks.removed).not.toHaveBeenCalled();
  });

  it("reports unsaved documentation rather than deleting it", async () => {
    const markdown = "/workspace/docs/src/types/index.md";
    mocks.sources.add("/workspace/src/types/index.ts");
    mocks.files.set(markdown, document("/workspace/src/types/index.ts"));
    mocks.dirty = [{ uri: { scheme: "file", fsPath: markdown }, isDirty: true }];
    await expect(removeIgnoredDoc()).rejects.toThrow("Save the documentation file");
    expect(mocks.removed).not.toHaveBeenCalled();
  });
});
