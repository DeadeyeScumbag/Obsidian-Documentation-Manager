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
  storageRead: vi.fn(),
  storageWrite: vi.fn(),
  storageRename: vi.fn(),
  storageDelete: vi.fn(),
  storageCreateDirectory: vi.fn(),
  FileSystemError: class extends Error {
    constructor(public readonly code: string) { super(code); }
  },
}));

vi.mock("vscode", () => ({
  Uri: {
    file: (path: string) => path,
    joinPath: (base: { fsPath: string }, ...parts: string[]) => ({
      fsPath: [base.fsPath, ...parts].join("/"),
    }),
  },
  FileSystemError: mocks.FileSystemError,
  workspace: { fs: {
    readFile: mocks.storageRead,
    writeFile: mocks.storageWrite,
    rename: mocks.storageRename,
    delete: mocks.storageDelete,
    createDirectory: mocks.storageCreateDirectory,
  } },
}));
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
  invalidateSyncSnapshot,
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

function mockSnapshotFiles() {
  const files = new Map<string, Uint8Array>();
  mocks.storageRead.mockReset().mockImplementation(async ({ fsPath }: { fsPath: string }) => {
    const data = files.get(fsPath);
    if (!data) throw new mocks.FileSystemError("FileNotFound");
    return data;
  });
  mocks.storageWrite.mockReset().mockImplementation(async ({ fsPath }: { fsPath: string }, data: Uint8Array) => {
    files.set(fsPath, data);
  });
  mocks.storageRename.mockReset().mockImplementation(async (
    from: { fsPath: string },
    to: { fsPath: string },
  ) => {
    const data = files.get(from.fsPath);
    if (!data) throw new mocks.FileSystemError("FileNotFound");
    files.set(to.fsPath, data);
    files.delete(from.fsPath);
  });
  mocks.storageDelete.mockReset().mockImplementation(async ({ fsPath }: { fsPath: string }) => {
    if (!files.delete(fsPath)) throw new mocks.FileSystemError("FileNotFound");
  });
  mocks.storageCreateDirectory.mockReset().mockResolvedValue(undefined);
  return files;
}

const storageUri = {
  fsPath: "/workspace-storage",
  toString: () => "file:///workspace-storage",
} as vscode.Uri;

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

  it("migrates a consumed legacy snapshot to workspace storage", async () => {
    const files = mockSnapshotFiles();
    const storage = new MemoryMemento();
    const legacy = {
      fingerprint: "fingerprint",
      hashes: [["src/file.ts", "hash"]],
      dependencies: [["src/file.ts", ["src/target.ts"]]],
      functionBugDependencies: [["src/file.ts", ["src/target.ts"]]],
    };
    await storage.update("syncSnapshot:/workspace", legacy);
    expect(await takeSyncSnapshot(storage, "/workspace", storageUri)).toEqual(legacy);
    expect(storage.keys()).toEqual([]);
    mocks.hashes.set("src/file.ts", "hash");
    mocks.imports.set("src/file.ts", new Set(["src/target.ts"]));
    setFunctionBugDependencies("src/file.ts", ["src/target.ts"]);
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    expect(storage.keys()).toEqual([]);
    expect([...files.keys()].some((file) => file.endsWith("/index.json"))).toBe(true);
    expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toEqual(legacy);
    expect(await takeSyncSnapshot(storage, "/workspace", storageUri)).toBeUndefined();
  });

  it("rewrites only the changed bucket and preserves graph order", async () => {
    mockSnapshotFiles();
    const storage = new MemoryMemento();
    const sources = Array.from({ length: 60 }, (_, index) => `src/${index}.ts`);
    for (const file of sources) {
      mocks.hashes.set(file, "saved");
      mocks.imports.set(file, new Set(["src/shared.ts"]));
      setFunctionBugDependencies(file, ["src/shared.ts"]);
    }
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    mocks.storageRead.mockClear();
    await invalidateSyncSnapshot(storage, "/workspace", storageUri);
    expect(mocks.storageRead).not.toHaveBeenCalled();
    mocks.storageWrite.mockClear();
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    expect(mocks.storageWrite).toHaveBeenCalledOnce();
    expect(mocks.storageWrite.mock.calls[0][0].fsPath).toContain("/.index.json.");
    await invalidateSyncSnapshot(storage, "/workspace", storageUri);
    mocks.hashes.set(sources[31], "changed");
    mocks.storageWrite.mockClear();
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    const written = mocks.storageWrite.mock.calls.map(([uri]) => uri.fsPath as string);
    expect(written.filter((file) => /\/\.[0-9a-f]{2}\.json\./.test(file))).toHaveLength(1);
    expect(written.filter((file) => file.includes("/.index.json."))).toHaveLength(1);
    const snapshot = await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri);
    expect(snapshot?.hashes).toEqual(sources.map((file) => [
      file,
      file === sources[31] ? "changed" : "saved",
    ]));
    expect(snapshot?.dependencies).toEqual(sources.map((file) => [file, ["src/shared.ts"]]));
    expect(snapshot?.functionBugDependencies).toEqual(sources.map((file) => [file, ["src/shared.ts"]]));
  });

  it("reuses unchanged buckets after loading a checkpoint in a new session", async () => {
    mockSnapshotFiles();
    const previous = new MemoryMemento();
    mocks.hashes.set("src/file.ts", "saved");
    await saveSyncSnapshot(previous, "/workspace", "fingerprint", storageUri);

    const current = new MemoryMemento();
    expect((await takeSyncSnapshot(current, "/workspace", storageUri))?.hashes)
      .toEqual([["src/file.ts", "saved"]]);
    mocks.storageWrite.mockClear();
    await saveSyncSnapshot(current, "/workspace", "fingerprint", storageUri);
    expect(mocks.storageWrite).toHaveBeenCalledOnce();
    expect(mocks.storageWrite.mock.calls[0][0].fsPath).toContain("/.index.json.");
  });

  it("retains ordering and removes deleted entries across buckets", async () => {
    mockSnapshotFiles();
    const storage = new MemoryMemento();
    for (const file of ["src/a.ts", "src/b.ts", "src/c.ts"]) {
      mocks.hashes.set(file, file);
      mocks.imports.set(file, new Set([file]));
      setFunctionBugDependencies(file, [file]);
    }
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    await invalidateSyncSnapshot(storage, "/workspace", storageUri);
    mocks.hashes.delete("src/b.ts");
    mocks.imports.delete("src/b.ts");
    restoreFunctionBugDependencies([
      ["src/a.ts", ["src/a.ts"]],
      ["src/c.ts", ["src/c.ts"]],
    ]);
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toEqual({
      fingerprint: "fingerprint",
      hashes: [["src/a.ts", "src/a.ts"], ["src/c.ts", "src/c.ts"]],
      dependencies: [["src/a.ts", ["src/a.ts"]], ["src/c.ts", ["src/c.ts"]]],
      functionBugDependencies: [["src/a.ts", ["src/a.ts"]], ["src/c.ts", ["src/c.ts"]]],
    });
  });

  it("discards a checkpoint interrupted during an incremental write", async () => {
    mockSnapshotFiles();
    const storage = new MemoryMemento();
    mocks.hashes.set("src/file.ts", "old");
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    mocks.hashes.set("src/file.ts", "new");
    mocks.storageRename.mockRejectedValueOnce(new Error("Write failed"));
    await expect(saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri))
      .rejects.toThrow("Write failed");
    expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toBeUndefined();
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    expect((await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri))?.hashes)
      .toEqual([["src/file.ts", "new"]]);
  });

  it("rejects a corrupt bucket after consuming the checkpoint", async () => {
    const files = mockSnapshotFiles();
    const storage = new MemoryMemento();
    mocks.hashes.set("src/file.ts", "saved");
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    const bucket = [...files.keys()].find((file) => /\/[0-9a-f]{2}\.json$/.test(file));
    if (!bucket) throw new Error("Missing bucket");
    files.set(bucket, Buffer.from("{}"));
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    try {
      expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toBeUndefined();
      expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toBeUndefined();
      expect(warn).toHaveBeenCalledOnce();
    } finally {
      warn.mockRestore();
    }
  });

  it("rejects checkpoints with missing bucket files", async () => {
    const files = mockSnapshotFiles();
    mocks.hashes.set("src/file.ts", "saved");
    await saveSyncSnapshot(new MemoryMemento(), "/workspace", "fingerprint", storageUri);
    const bucket = [...files.keys()].find((file) => /\/[0-9a-f]{2}\.json$/.test(file));
    if (!bucket) throw new Error("Missing bucket");
    files.delete(bucket);
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    try {
      expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toBeUndefined();
      expect(warn).toHaveBeenCalledOnce();
    } finally {
      warn.mockRestore();
    }
  });

  it("does not fall back to a legacy snapshot when the stored index is corrupt", async () => {
    const files = mockSnapshotFiles();
    const storage = new MemoryMemento();
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    const index = [...files.keys()].find((file) => file.endsWith("/index.json"));
    if (!index) throw new Error("Missing index");
    files.set(index, Buffer.from("{"));
    await storage.update("syncSnapshot:/workspace", {
      fingerprint: "old",
      hashes: [],
      dependencies: [],
    });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    try {
      expect(await takeSyncSnapshot(storage, "/workspace", storageUri)).toBeUndefined();
      expect(storage.keys()).toEqual([]);
      expect(warn).toHaveBeenCalledOnce();
    } finally {
      warn.mockRestore();
    }
  });

  it("propagates checkpoint invalidation failures before work starts", async () => {
    mockSnapshotFiles();
    const storage = new MemoryMemento();
    await saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    mocks.storageDelete.mockRejectedValueOnce(new Error("Cannot invalidate"));
    await expect(invalidateSyncSnapshot(storage, "/workspace", storageUri))
      .rejects.toThrow("Cannot invalidate");
    expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri))
      .toMatchObject({ fingerprint: "fingerprint" });
  });

  it("waits for other bucket writes before reporting a failed checkpoint", async () => {
    mockSnapshotFiles();
    const storage = new MemoryMemento();
    const sources = ["src/a.ts", "src/b.ts"];
    expect(createHash("sha256").update(sources[0]).digest("hex").slice(0, 2))
      .not.toBe(createHash("sha256").update(sources[1]).digest("hex").slice(0, 2));
    sources.forEach((file) => mocks.hashes.set(file, "saved"));
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    const write = mocks.storageWrite.getMockImplementation()!;
    mocks.storageWrite.mockImplementationOnce(async () => { throw new Error("Write failed"); });
    mocks.storageWrite.mockImplementationOnce(async (...args) => {
      await gate;
      return write(...args);
    });
    const save = saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    const result = expect(save).rejects.toThrow("Write failed");
    let settled = false;
    void save.then(() => { settled = true; }, () => { settled = true; });
    await vi.waitFor(() => expect(mocks.storageWrite).toHaveBeenCalledTimes(2));
    expect(settled).toBe(false);
    release();
    await result;
    expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toBeUndefined();
  });

  it("serializes invalidation behind an in-flight checkpoint", async () => {
    const files = mockSnapshotFiles();
    const storage = new MemoryMemento();
    mocks.hashes.set("src/file.ts", "saved");
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    const write = mocks.storageWrite.getMockImplementation()!;
    mocks.storageWrite.mockImplementationOnce(async (...args) => {
      await gate;
      return write(...args);
    });
    const save = saveSyncSnapshot(storage, "/workspace", "fingerprint", storageUri);
    await vi.waitFor(() => expect(mocks.storageWrite).toHaveBeenCalledOnce());
    const invalidation = invalidateSyncSnapshot(storage, "/workspace", storageUri);
    release();
    await Promise.all([save, invalidation]);
    expect([...files.keys()].some((file) => file.endsWith("/index.json"))).toBe(false);
    expect(await takeSyncSnapshot(new MemoryMemento(), "/workspace", storageUri)).toBeUndefined();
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

  it.each(["ENOENT", "ENOTDIR"])(
    "invalidates the fingerprint when a manifest reports %s and then appears",
    async (missingCode) => {
      let manifest = "missing";
      mocks.readHash.mockImplementation(async (file: string) => {
        if (file === "/workspace/src/package.json") {
          if (manifest === "missing")
            throw Object.assign(new Error("Missing"), { code: missingCode });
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
    },
  );

  it("reports missing non-manifest fingerprint inputs", async () => {
    const error = Object.assign(new Error("Missing template"), { code: "ENOENT" });
    mocks.readHash.mockImplementation(async (file: string) => {
      if (file.endsWith("generic.md")) throw error;
      return "other";
    });
    await expect(getSyncFingerprint("1.0.0")).rejects.toBe(error);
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
