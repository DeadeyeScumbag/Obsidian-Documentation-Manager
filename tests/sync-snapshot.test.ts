import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  hashes: new Map<string, string>(),
  imports: new Map<string, Set<string>>(),
  templateHash: "template-v1",
  config: { docRoot: "docs" },
}));

vi.mock("vscode", () => ({ Uri: { file: (path: string) => path } }));
vi.mock("node:fs/promises", () => ({
  default: {
    readdir: async () => [{ name: "generic.md", isFile: () => true }],
  },
}));
vi.mock("../src/config", () => ({
  directImportsByFile: mocks.imports,
  getWatcherConfig: () => mocks.config,
  projectRoot: "/workspace",
  srcRoots: ["/workspace/src"],
  templateRoot: "/workspace/templates",
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  readStableHash: async (file: string) =>
    file.endsWith("generic.md") ? mocks.templateHash : "tsconfig-v1",
  resolveTsConfigPath: () => "/workspace/tsconfig.json",
}));
vi.mock("../src/fileSync/indexing", () => ({ knownHashes: mocks.hashes }));
vi.mock("../src/fileSync/paths", async () => {
  const { default: path } = await import("node:path");
  return { joinPath: path.join };
});

import {
  getSyncFingerprint,
  saveSyncSnapshot,
  takeSyncSnapshot,
} from "../src/commands/startupSync";

class MemoryMemento implements vscode.Memento {
  private readonly values = new Map<string, unknown>();

  keys(): readonly string[] {
    return [...this.values.keys()];
  }

  get<T>(key: string): T | undefined;
  get<T>(key: string, defaultValue: T): T;
  get<T>(key: string, defaultValue?: T): T | undefined {
    return this.values.has(key) ? this.values.get(key) as T : defaultValue;
  }

  async update(key: string, value: unknown): Promise<void> {
    if (value === undefined) this.values.delete(key);
    else this.values.set(key, value);
  }
}

describe("source sync snapshots", () => {
  beforeEach(() => {
    mocks.hashes.clear();
    mocks.imports.clear();
    mocks.templateHash = "template-v1";
    mocks.config = { docRoot: "docs" };
  });

  it("persists synced hashes and dependencies and consumes the snapshot", async () => {
    const storage = new MemoryMemento();
    mocks.hashes.set("src/file.ts", "source-hash");
    mocks.imports.set("src/file.ts", new Set(["src/dependency.ts"]));
    const fingerprint = await getSyncFingerprint("1.0.0");

    await saveSyncSnapshot(storage, "/workspace", fingerprint);
    await expect(takeSyncSnapshot(storage, "/workspace")).resolves.toEqual({
      fingerprint,
      hashes: [["src/file.ts", "source-hash"]],
      dependencies: [["src/file.ts", ["src/dependency.ts"]]],
    });
    await expect(takeSyncSnapshot(storage, "/workspace")).resolves.toBeUndefined();
  });

  it("invalidates the fingerprint when templates or settings change", async () => {
    const initial = await getSyncFingerprint("1.0.0");
    mocks.templateHash = "template-v2";
    expect(await getSyncFingerprint("1.0.0")).not.toBe(initial);
    mocks.templateHash = "template-v1";
    mocks.config = { docRoot: "other-docs" };
    expect(await getSyncFingerprint("1.0.0")).not.toBe(initial);
    mocks.config = { docRoot: "docs" };
    expect(await getSyncFingerprint("2.0.0")).not.toBe(initial);
  });

  it("reports and discards malformed snapshots", async () => {
    const storage = new MemoryMemento();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    await storage.update("syncSnapshot:/workspace", { hashes: "invalid" });

    try {
      await expect(takeSyncSnapshot(storage, "/workspace")).resolves.toBeUndefined();
      expect(warn).toHaveBeenCalledOnce();
      expect(storage.keys()).toEqual([]);
    } finally {
      warn.mockRestore();
    }
  });
});
