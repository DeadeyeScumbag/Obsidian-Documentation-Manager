import { beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  hashes: new Map<string, string>(),
  updateDocumentation: vi.fn(),
  writeFile: vi.fn(),
  removeFile: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("fs/promises", () => ({
  default: {
    stat: vi.fn(async () => ({})),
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
vi.mock("../src/fileSync/scheduling", () => ({}));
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

beforeEach(() => {
  mocks.hashes.clear();
  mocks.updateDocumentation.mockReset();
  mocks.writeFile.mockReset().mockResolvedValue(undefined);
  mocks.removeFile.mockReset().mockResolvedValue(undefined);
  mocks.replace.mockReset().mockResolvedValue(undefined);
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
