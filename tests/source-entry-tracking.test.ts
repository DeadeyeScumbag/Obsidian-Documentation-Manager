import { beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ stat: vi.fn(), readDir: vi.fn() }));
vi.mock("node:fs/promises", () => ({ stat: mocks.stat }));
vi.mock("../src/fileSync/fileSystem", () => ({ readDir: mocks.readDir }));
vi.mock("../src/config", () => ({
  projectRoot: "/workspace",
  WATCHED_FILE_PATTERN: /\.tsx?$/,
  IGNORE_FILE_EXTENSIONS: new Set([".test.ts"]),
  IGNORED_FILES: new Set(),
  IGNORED_DIRECTORIES: new Set(),
}));
vi.mock("../src/fileSync/paths", async () => {
  const path = await import("node:path");
  return { joinPath: path.join, getBaseName: path.basename, getRelPath: path.relative, pathSep: path.sep };
});

import { collectWatchedFiles } from "../src/fileSync/fileWatchers/fileTracking";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.stat.mockResolvedValue({ isFile: () => true });
});

it("collects a tracked package entry file without reading it as a directory", async () => {
  expect(await collectWatchedFiles("/workspace/extension.ts")).toEqual(["/workspace/extension.ts"]);
  expect(mocks.readDir).not.toHaveBeenCalled();
});

it("applies source exclusions to individual entry files", async () => {
  expect(await collectWatchedFiles("/workspace/extension.test.ts")).toEqual([]);
});
