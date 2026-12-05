import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("vscode", () => ({
  EventEmitter: class {
    fire(): void {}
  },
}));

vi.mock("@Scheduling", () => ({
  clearPendingTimersForSubtree: vi.fn(),
}));

vi.mock("../src/fileSync/scheduling", () => ({
  clearPendingTimersForSubtree: vi.fn(),
}));

import {
  clearKnownHashes,
  clearKnownSubtree,
  findOtherPathByHash,
  findPathsById,
  remapKnownSubtree,
  setKnownFile,
  setKnownHash,
} from "../src/fileSync/indexing";
import {
  fileHashIndex,
  fileIdIndex,
  knownFiles,
  knownHashes,
} from "../src/fileSync/indexing/indices";

describe("known subtree indices", () => {
  beforeEach(() => {
    clearKnownHashes();
    knownFiles.clear();
    fileIdIndex.reverse.clear();
    fileHashIndex.forward.clear();
  });

  it("remaps file and hash indices for a moved subtree", () => {
    setKnownFile("src/feature/old.ts", "inode-1");
    setKnownHash("src/feature/old.ts", "hash-1");

    remapKnownSubtree("src/feature", "src/moved");

    expect(findPathsById("inode-1")).toEqual(["src/moved/old.ts"]);
    expect(findOtherPathByHash("hash-1", "src/moved/old.ts")).toBeUndefined();
    expect(knownHashes.get("src/moved/old.ts")).toBe("hash-1");
  });

  it("clears only paths inside the removed subtree", () => {
    setKnownFile("src/feature/old.ts", "inode-1");
    setKnownFile("src/other.ts", "inode-2");

    clearKnownSubtree("src/feature");

    expect(findPathsById("inode-1")).toEqual([]);
    expect(findPathsById("inode-2")).toEqual(["src/other.ts"]);
  });

  it("clears hashes and reverse hash lookup entries", () => {
    setKnownHash("src/a.ts", "duplicate");
    setKnownHash("src/b.ts", "duplicate");

    clearKnownHashes();

    expect(knownHashes.size).toBe(0);
    expect(findOtherPathByHash("duplicate", "src/a.ts")).toBeUndefined();
  });
});
