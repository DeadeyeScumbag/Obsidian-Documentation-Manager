import { beforeEach, describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";

const mocks = vi.hoisted(() => ({
  project: undefined as Project | undefined,
  hashes: new Map<string, string>(),
  imports: new Map<string, Set<string>>(),
  queue: vi.fn(),
}));

vi.mock("../src/config", () => ({
  directImportsByFile: mocks.imports,
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
  srcRoots: ["/workspace/src"],
  getSourceProjects: () => [mocks.project],
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  FileKeptChangingError: class FileKeptChangingError extends Error {},
  fsStat: async () => ({ dev: 1, ino: 2, isFile: () => true }),
  readFile: vi.fn(),
  readStableHash: async (file: string) =>
    file.endsWith("/dep.ts") ? "changed" : "saved",
}));
vi.mock("../src/fileSync/paths", async () => {
  const { default: path } = await import("node:path");
  return {
    getAbsPath: path.resolve,
    getRelPath: path.relative,
    getDocRelativePath: (file: string) => file,
    isAbsolute: path.isAbsolute,
    isInsideRoot: () => true,
    repExt: (file: string, ext: string) =>
      file.slice(0, -path.extname(file).length) + ext,
    resInRoot: async (root: string, file: string) => path.join(root, file),
  };
});
vi.mock("../src/fileSync/indexing", () => ({
  clearKnownHashes: () => mocks.hashes.clear(),
  deleteKnownHash: (file: string) => mocks.hashes.delete(file),
  knownHashes: mocks.hashes,
  setKnownFile: vi.fn(),
  setKnownHash: (file: string, hash: string) => mocks.hashes.set(file, hash),
}));
vi.mock("../src/fileSync/scheduling", () => ({
  initialize: async () => undefined,
  queueFilesystemCheckpoint: async (task: () => Promise<void>) => task(),
  queueFileEvent: mocks.queue,
}));
vi.mock("../src/commands/ignoredDocumentation", () => ({
  removeIgnoredDoc: async () => undefined,
}));
vi.mock("../src/fileSync/markdown", () => ({
  readComponentTypeMarker: vi.fn(),
  refreshDocRootIndexes: async () => undefined,
}));
vi.mock("../src/fileSync/errorHandling", () => ({
  isMissingFileError: (error: NodeJS.ErrnoException) => error.code === "ENOENT",
}));
vi.mock("../src/fileSync/tsParsing", () => ({
  getSourceFile: (file: string) =>
    mocks.project?.getSourceFile(`/workspace/${file}`),
}));
vi.mock("../src/fileSync/fileParsing", async () => {
  const { getDirectDependencies } =
    await import("../src/fileSync/fileParsing/dependencies");
  return { getDirectDependencies };
});
vi.mock("../src/fileSync/fileWatchers", () => ({
  walkWatchedFiles: async function* () {
    yield "/workspace/src/dep.ts";
    yield "/workspace/src/barrel.ts";
    yield "/workspace/src/consumer.ts";
    yield "/workspace/src/unrelated.ts";
  },
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));

import { syncChangedDoc } from "../src/commands/docSync";
import { expandAffectedDependents } from "../src/commands/syncDependencies";

describe("startup dependency resolution", () => {
  beforeEach(() => {
    mocks.hashes.clear();
    mocks.imports.clear();
    mocks.queue.mockReset().mockResolvedValue(undefined);
    mocks.project = new Project({ useInMemoryFileSystem: true });
    mocks.project.createSourceFile(
      "/workspace/src/dep.ts",
      "export type Value = string;",
    );
    mocks.project.createSourceFile(
      "/workspace/src/barrel.ts",
      "export type { Value } from './dep';",
    );
    mocks.project.createSourceFile(
      "/workspace/src/consumer.ts",
      "import type { Value } from './barrel'; export type Result = Value;",
    );
    mocks.project.createSourceFile(
      "/workspace/src/unrelated.ts",
      "export const unrelated = true;",
    );
  });

  it("uses resolved TypeScript imports and re-exports to find affected files", async () => {
    await expect(
      syncChangedDoc({
        fingerprint: "same",
        hashes: ["dep", "barrel", "consumer", "unrelated"].map((name) => [
          `src/${name}.ts`,
          "saved",
        ]),
        dependencies: [
          ["src/dep.ts", []],
          ["src/barrel.ts", ["src/dep.ts"]],
          ["src/consumer.ts", ["src/barrel.ts"]],
          ["src/unrelated.ts", []],
        ],
        functionBugDependencies: ["dep", "barrel", "consumer", "unrelated"]
          .map((name) => [`src/${name}.ts`, []]),
      }),
    ).resolves.toBe(3);

    expect(mocks.queue.mock.calls.map(([file]) => file)).toEqual([
      "src/dep.ts",
      "src/barrel.ts",
      "src/consumer.ts",
    ]);
  });

  it("does not scan dependency graphs when no files are affected", () => {
    const graph = new Map([["src/a.ts", new Set(["src/b.ts"])]]);
    const iterator = vi.spyOn(graph, Symbol.iterator);
    expandAffectedDependents(new Set(), new Map([["src/a.ts", true]]), graph);
    expect(iterator).not.toHaveBeenCalled();
  });
});
