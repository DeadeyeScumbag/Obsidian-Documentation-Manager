import { beforeEach, describe, expect, it, vi } from "vitest";

const config = vi.hoisted(() => ({
  projectRoot: "/workspace",
  WATCHED_FILE_PATTERN: /\.(ts|tsx)$/i,
  IGNORED_DIRECTORIES: new Set(["node_modules", "generated"]),
  IGNORED_FILES: new Set(["legacy.ts"]),
  IGNORE_FILE_EXTENSIONS: new Set([".test.ts", ".d.ts"]),
}));

vi.mock("../src/config", () => config);

vi.mock("../src/fileSync/paths", () => ({
  getBaseName: (filePath: string) =>
    filePath.replaceAll("\\", "/").split("/").pop() ?? "",
  getRelPath: (root: string, filePath: string) =>
    filePath.startsWith(`${root}/`) ? filePath.slice(root.length + 1) : filePath,
  pathSep: "/",
}));

import {
  isWatchedFile,
  shouldIgnorePath,
} from "../src/fileSync/fileWatchers/validation";

describe("watcher path validation", () => {
  beforeEach(() => {
    config.WATCHED_FILE_PATTERN.lastIndex = 0;
  });

  it("matches supported source extensions case-insensitively", () => {
    expect(isWatchedFile("/workspace/src/button.TS")).toBe(true);
  });

  it("rejects ignored directories", () => {
    expect(
      shouldIgnorePath("/workspace/generated/src/button.ts"),
    ).toBe(true);
  });

  it("rejects ignored filenames and suffixes", () => {
    expect(shouldIgnorePath("/workspace/src/legacy.ts")).toBe(true);
    expect(shouldIgnorePath("/workspace/src/button.test.ts")).toBe(true);
    expect(shouldIgnorePath("/workspace/src/types.d.ts")).toBe(true);
  });

  it("allows ordinary source files", () => {
    expect(shouldIgnorePath("/workspace/src/button.ts")).toBe(false);
  });
});
