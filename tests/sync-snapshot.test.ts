import { beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  hashes: new Map<string, string>(),
  imports: new Map<string, Set<string>>(),
  templateHash: "template-v1",
  config: { docRoot: "docs" },
  readdir: vi.fn(),
  readHash: vi.fn(),
}));

vi.mock("vscode", () => ({ Uri: { file: (path: string) => path } }));
vi.mock("node:fs/promises", () => ({
  default: {
    readdir: mocks.readdir,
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
  readStableHash: mocks.readHash,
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
import {
  restoreFunctionBugDependencies,
  setFunctionBugDependencies,
} from "../src/fileSync/fileParsing/functionBugDependencies";

class MemoryMemento implements vscode.Memento {
  private readonly values = new Map<string, unknown>();

  keys(): readonly string[] {
    return [...this.values.keys()];
  }

  get<T>(key: string): T | undefined;
  get<T>(key: string, defaultValue: T): T;
  get<T>(key: string, defaultValue?: T): T | undefined {
    return this.values.has(key) ? (this.values.get(key) as T) : defaultValue;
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
    restoreFunctionBugDependencies([]);
    mocks.templateHash = "template-v1";
    mocks.config = { docRoot: "docs" };
    mocks.readdir
      .mockReset()
      .mockResolvedValue([
        { name: "generic.md", isFile: () => true, isDirectory: () => false },
      ]);
    mocks.readHash
      .mockReset()
      .mockImplementation(async (file: string) =>
        file.endsWith("generic.md") ? mocks.templateHash : "tsconfig-v1",
      );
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
      functionBugDependencies: [],
    });

    await expect(
      takeSyncSnapshot(storage, "/workspace"),
    ).resolves.toBeUndefined();
  });

  it("persists function bug dependencies for later caller refreshes", async () => {
    const storage = new MemoryMemento();
    setFunctionBugDependencies("src/caller.ts", ["src/target.ts"]);
    await saveSyncSnapshot(storage, "/workspace", "fingerprint");
    const snapshot = await takeSyncSnapshot(storage, "/workspace");
    expect(snapshot?.functionBugDependencies).toEqual([
      ["src/caller.ts", ["src/target.ts"]],
    ]);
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

  it("includes nested templates in the fingerprint", async () => {
    mocks.readdir.mockImplementation(async (directory: string) =>
      directory === "/workspace/templates"
        ? [{ name: "react", isDirectory: () => true, isFile: () => false }]
        : [
            {
              name: "component.md",
              isDirectory: () => false,
              isFile: () => true,
            },
          ],
    );
    mocks.readHash.mockImplementation(async (file: string) =>
      file.endsWith("component.md") ? mocks.templateHash : "tsconfig-v1",
    );
    const initial = await getSyncFingerprint("1.0.0");
    expect(mocks.readHash).toHaveBeenCalledWith(
      "/workspace/templates/react/component.md",
    );
    mocks.templateHash = "changed";
    expect(await getSyncFingerprint("1.0.0")).not.toBe(initial);
  });

  it("invalidates the fingerprint when a source-root manifest changes or appears", async () => {
    let manifest = "missing";
    mocks.readHash.mockImplementation(async (file: string) => {
      if (file === "/workspace/src/package.json") {
        if (manifest === "missing")
          throw Object.assign(new Error("Missing"), { code: "ENOENT" });
        return manifest;
      }
      return "other";
    });
    const initial = await getSyncFingerprint("1.0.0");
    manifest = "manifest-v1";
    const created = await getSyncFingerprint("1.0.0");
    expect(created).not.toBe(initial);
    manifest = "manifest-v2";
    expect(await getSyncFingerprint("1.0.0")).not.toBe(created);
  });

  it("includes shared fragments in the fingerprint", async () => {
    mocks.readdir.mockImplementation(async (directory: string) =>
      directory === "/workspace/templates"
        ? [{ name: "_fragments", isDirectory: () => true, isFile: () => false }]
        : [
            {
              name: "universal.md",
              isDirectory: () => false,
              isFile: () => true,
            },
          ],
    );
    mocks.readHash.mockImplementation(async (file: string) =>
      file.endsWith("universal.md") ? mocks.templateHash : "tsconfig-v1",
    );
    const initial = await getSyncFingerprint("1.0.0");
    mocks.templateHash = "changed";
    expect(await getSyncFingerprint("1.0.0")).not.toBe(initial);
  });

  it("hashes files concurrently while preserving fingerprint order", async () => {
    const pending = new Map<string, (hash: string) => void>();
    mocks.readHash.mockImplementation(
      (file: string) =>
        new Promise<string>((resolve) => {
          pending.set(file, resolve);
        }),
    );

    const fingerprint = getSyncFingerprint("1.0.0");
    await vi.waitFor(() => expect(pending.size).toBe(4));
    pending.get("/workspace/package.json")?.("manifest-v1");
    pending.get("/workspace/src/package.json")?.("manifest-v1");
    pending.get("/workspace/tsconfig.json")?.("tsconfig-v1");
    pending.get("/workspace/templates/generic.md")?.("template-v1");

    const expected = createHash("sha256")
      .update(
        JSON.stringify({
          version: "1.0.0",
          syncBehaviorRevision: 6,
          config: mocks.config,
          hashes: [
            ["/workspace/package.json", "manifest-v1"],
            ["/workspace/src/package.json", "manifest-v1"],
            ["/workspace/templates/generic.md", "template-v1"],
            ["/workspace/tsconfig.json", "tsconfig-v1"],
          ],
        }),
      )
      .digest("hex");
    await expect(fingerprint).resolves.toBe(expected);
  });

  it("propagates fingerprint hashing failures", async () => {
    mocks.readHash.mockRejectedValueOnce(new Error("hash failed"));
    await expect(getSyncFingerprint("1.0.0")).rejects.toThrow("hash failed");
  });

  it("limits simultaneous fingerprint reads across batches", async () => {
    mocks.readdir.mockResolvedValue(
      Array.from({ length: 10 }, (_, index) => ({
        name: `${index}.md`,
        isFile: () => true,
        isDirectory: () => false,
      })),
    );
    const pending: (() => void)[] = [];
    mocks.readHash.mockImplementation(
      () =>
        new Promise<string>((resolve) => {
          pending.push(() => resolve("hash"));
        }),
    );

    const fingerprint = getSyncFingerprint("1.0.0");
    await vi.waitFor(() => expect(mocks.readHash).toHaveBeenCalledTimes(8));
    expect(pending).toHaveLength(8);
    pending.splice(0).forEach((resolve) => resolve());
    await vi.waitFor(() => expect(mocks.readHash).toHaveBeenCalledTimes(13));
    pending.splice(0).forEach((resolve) => resolve());
    await expect(fingerprint).resolves.toEqual(expect.any(String));
  });

  it("reports and discards malformed snapshots", async () => {
    const storage = new MemoryMemento();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    await storage.update("syncSnapshot:/workspace", { hashes: "invalid" });

    try {
      await expect(
        takeSyncSnapshot(storage, "/workspace"),
      ).resolves.toBeUndefined();
      expect(warn).toHaveBeenCalledOnce();
      expect(storage.keys()).toEqual([]);
    } finally {
      warn.mockRestore();
    }
  });

  it.each([
    { entry: ["src/file.ts"] },
    { entry: ["src/file.ts", 1] },
    { entry: ["src/file.ts", "hash", "extra"] },
  ])("rejects malformed stored hash entries", async ({ entry }) => {
    const storage = new MemoryMemento();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    await storage.update("syncSnapshot:/workspace", {
      fingerprint: "fingerprint",
      hashes: [entry],
      dependencies: [],
    });
    try {
      await expect(takeSyncSnapshot(storage, "/workspace")).resolves.toBeUndefined();
      expect(warn).toHaveBeenCalledOnce();
    } finally {
      warn.mockRestore();
    }
  });
});
