import { beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  hashes: new Map<string, string>(),
  updateDocumentation: vi.fn(),
  writeFile: vi.fn(),
  removeFile: vi.fn(),
  replace: vi.fn(),
  forcePendingFileEvent: vi.fn(),
}));

vi.mock("fs/promises", () => ({
  default: {
    stat: vi.fn(async () => ({ isFile: () => true })),
    lstat: vi.fn(async () => ({
      isFile: () => true,
      isSymbolicLink: () => false,
    })),
    writeFile: mocks.writeFile,
    rm: mocks.removeFile,
  },
}));
vi.mock("../src/config", () => ({
  docRoot: "/docs",
  projectRoot: "/workspace",
  HASH_STREAM_CHUNK_SIZE: 1024,
  MAX_READ_ATTEMPTS: 1,
  RETRY_DELAY_MS: 0,
}));
vi.mock("../src/fileSync/paths", () => ({
  getAbsPath: (root: string, path: string) => `${root}/${path}`,
  resInRoot: async (root: string, path: string) => `${root}/${path}`,
  repExt: (path: string) => path,
  createSiblingTempPath: (path: string) => `${path}.tmp`,
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  FileKeptChangingError: class FileKeptChangingError extends Error {},
  replaceFileWithStagedRename: mocks.replace,
}));
vi.mock("../src/fileSync/errorHandling", () => ({
  isMissingPathError: () => false,
}));
vi.mock("../src/fileSync/scheduling", () => ({
  forcePendingFileEvent: mocks.forcePendingFileEvent,
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  computeFileHash: async () => "current hash",
  hasSameSnapshot: () => true,
}));
vi.mock("../src/fileSync/tsParsing", () => ({ parseFile: () => [{}] }));
vi.mock("../src/fileSync/fileParsing", () => ({
  syncDependentWhereUsed: async () => undefined,
}));
vi.mock("../src/fileSync/indexing", () => ({
  knownHashes: mocks.hashes,
  deleteKnownHash: (path: string) => mocks.hashes.delete(path),
  setKnownHash: (path: string, value: string) => mocks.hashes.set(path, value),
}));
vi.mock("../src/fileSync/markdown", () => ({
  metaToPropTable: () => ({}),
  updateDocumentation: mocks.updateDocumentation,
}));

import { handleFile, updateFile } from "../src/fileSync/fileSystem/crud";
import {
  removeFunctionBugDependencies,
  setFunctionBugDependencies,
  setFunctionBugState,
} from "../src/fileSync/fileParsing/functionBugDependencies";

beforeEach(() => {
  removeFunctionBugDependencies(["src/example.ts", "src/caller.ts"]);
  mocks.hashes.clear();
  mocks.updateDocumentation.mockReset();
  mocks.writeFile.mockReset().mockResolvedValue(undefined);
  mocks.removeFile.mockReset().mockResolvedValue(undefined);
  mocks.replace.mockReset().mockResolvedValue(undefined);
  mocks.forcePendingFileEvent.mockReset().mockReturnValue(false);
});

it("cleans up the staged file when its final concurrency check fails", async () => {
  await expect(
    updateFile("/docs", "example.md", ".md", "new", async () => {
      throw new Error("Document changed");
    }),
  ).rejects.toThrow("Document changed");
  expect(mocks.replace).not.toHaveBeenCalled();
  expect(mocks.removeFile).toHaveBeenCalledWith("/docs/example.md.tmp");
});

it("keeps a cancelled document eligible for a later sync", async () => {
  mocks.hashes.set("src/example.ts", "old hash");
  mocks.updateDocumentation
    .mockResolvedValueOnce(false)
    .mockResolvedValueOnce(true);

  await handleFile("src/example.ts", false);
  expect(mocks.hashes.has("src/example.ts")).toBe(false);
  await handleFile("src/example.ts", false);
  expect(mocks.updateDocumentation).toHaveBeenCalledTimes(2);
  expect(mocks.hashes.get("src/example.ts")).toBe("current hash");
});

it("refreshes affected callers when a source changes", async () => {
  setFunctionBugDependencies("src/caller.ts", ["src/example.ts"]);
  mocks.updateDocumentation.mockResolvedValue(true);
  try {
    await handleFile("src/example.ts", false);
    expect(mocks.updateDocumentation.mock.calls.map(([file]) => file)).toEqual([
      "src/example.ts", "src/caller.ts",
    ]);
  } finally {
    removeFunctionBugDependencies(["src/caller.ts"]);
  }
});

it("defers a caller refresh to its already queued event", async () => {
  setFunctionBugDependencies("src/caller.ts", ["src/example.ts"]);
  mocks.updateDocumentation.mockResolvedValue(true);
  mocks.forcePendingFileEvent.mockReturnValue(true);
  try {
    await handleFile("src/example.ts", false);
    expect(mocks.forcePendingFileEvent).toHaveBeenCalledWith("src/caller.ts");
    expect(mocks.updateDocumentation).toHaveBeenCalledTimes(1);
  } finally {
    removeFunctionBugDependencies(["src/caller.ts"]);
  }
});

it("does not refresh callers when a forced sync leaves bug state unchanged", async () => {
  setFunctionBugDependencies("src/caller.ts", ["src/example.ts"]);
  setFunctionBugState("src/example.ts", "same state");
  mocks.updateDocumentation.mockResolvedValue(true);
  await handleFile("src/example.ts", false, true);
  expect(mocks.updateDocumentation.mock.calls.map(([file]) => file)).toEqual(["src/example.ts"]);
  expect(mocks.forcePendingFileEvent).not.toHaveBeenCalled();
});

it("refreshes callers when a successful sync changes bug state", async () => {
  setFunctionBugDependencies("src/caller.ts", ["src/example.ts"]);
  setFunctionBugState("src/example.ts", "old state");
  mocks.updateDocumentation.mockImplementation(async (file: string) => {
    if (file === "src/example.ts") setFunctionBugState(file, "new state");
    return true;
  });
  await handleFile("src/example.ts", false, true);
  expect(mocks.updateDocumentation.mock.calls.map(([file]) => file)).toEqual([
    "src/example.ts", "src/caller.ts",
  ]);
});

it("retries caller refresh after a failure even if the source was already updated", async () => {
  setFunctionBugDependencies("src/caller.ts", ["src/example.ts"]);
  setFunctionBugState("src/example.ts", "old state");
  let failed = false;
  mocks.updateDocumentation.mockImplementation(async (file: string) => {
    if (file === "src/example.ts") setFunctionBugState(file, "new state");
    else if (!failed) { failed = true; throw new Error("Caller failed"); }
    return true;
  });
  await expect(handleFile("src/example.ts", false)).rejects.toThrow("Caller failed");
  await handleFile("src/example.ts", false);
  expect(mocks.updateDocumentation.mock.calls.map(([file]) => file)).toEqual([
    "src/example.ts", "src/caller.ts", "src/example.ts", "src/caller.ts",
  ]);
});
