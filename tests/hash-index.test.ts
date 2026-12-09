import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@Scheduling", () => ({
  clearPendingTimersForSubtree: vi.fn(),
}));

vi.mock("@Indexing", async () => {
  const indices = await import("../src/fileSync/indexing/indices");
  const pathSep = process.platform === "win32" ? "\\" : "/";

  return {
    ...indices,
    isPathInSubtree: (targetPath: string, rootDir: string) =>
      targetPath === rootDir || targetPath.startsWith(`${rootDir}${pathSep}`),
  };
});

import {
  clearKnownHashes,
  findOtherPathByHash,
  setKnownHash,
} from "../src/fileSync/indexing/mutation";
import {
  fileHashIndex,
  knownHashes,
} from "../src/fileSync/indexing/indices";

describe("clearKnownHashes", () => {
  beforeEach(() => {
    knownHashes.clear();
    fileHashIndex.reverse.clear();
  });

  it("clears forward and reverse hash lookups", () => {
    setKnownHash("/workspace/a.ts", "duplicate-hash");
    setKnownHash("/workspace/b.ts", "duplicate-hash");

    expect(findOtherPathByHash("duplicate-hash", "/workspace/a.ts")).toBe(
      "/workspace/b.ts",
    );

    clearKnownHashes();

    expect(knownHashes.size).toBe(0);
    expect(findOtherPathByHash("duplicate-hash", "/workspace/a.ts")).toBe(
      undefined,
    );
  });
});
