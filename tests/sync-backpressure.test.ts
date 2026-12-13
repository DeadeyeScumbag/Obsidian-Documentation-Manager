import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TextDocument } from "vscode";

const mocks = vi.hoisted(() => ({
  files: Array.from(
    { length: 130 },
    (_, index) => `/workspace/src/${index}.ts`,
  ),
  queueFileEvent: vi.fn(),
  hashes: new Map<string, string>(),
  directImports: new Map<string, Set<string>>(),
  readStableHash: vi.fn(),
  readFile: vi.fn(),
  fsStat: vi.fn(),
  setKnownFile: vi.fn(),
  getSourceFile: vi.fn(),
  getDirectDependencies: vi.fn(),
  setDeferredFiles: vi.fn(),
  completeJsDoc: vi.fn(),
  openTextDocument: vi.fn(),
  removeIgnoredDocumentation: vi.fn(),
  walkWatchedFiles: vi.fn(),
}));

vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  workspace: { openTextDocument: mocks.openTextDocument },
}));

vi.mock("../src/commands/jsDocEdits", () => ({
  completeSourceJsDoc: mocks.completeJsDoc,
}));
vi.mock("../src/commands/ignoredDocumentation", () => ({
  removeIgnoredDoc: mocks.removeIgnoredDocumentation,
}));

vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
  srcRoots: ["/workspace/src"],
  directImportsByFile: mocks.directImports,
}));

vi.mock("../src/fileSync/fileSystem", () => ({
  FileKeptChangingError: class FileKeptChangingError extends Error {},
  fsStat: mocks.fsStat,
  readFile: mocks.readFile,
  readStableHash: mocks.readStableHash,
}));

vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (filePath: string) => filePath,
  getRelPath: (_root: string, filePath: string) => filePath,
  isInsideRoot: () => true,
  repExt: (filePath: string, extension: string) => filePath + extension,
  resInRoot: async (_root: string, filePath: string) => filePath,
}));

vi.mock("../src/fileSync/indexing", () => ({
  clearKnownHashes: () => mocks.hashes.clear(),
  deleteKnownHash: (file: string) => mocks.hashes.delete(file),
  knownHashes: mocks.hashes,
  setKnownFile: mocks.setKnownFile,
  setKnownHash: (file: string, hash: string) => mocks.hashes.set(file, hash),
}));

vi.mock("../src/fileSync/tsParsing", () => ({
  getSourceFile: mocks.getSourceFile,
}));

vi.mock("../src/fileSync/fileParsing", () => ({
  getDirectDependencies: mocks.getDirectDependencies,
}));

vi.mock("../src/fileSync/errorHandling", () => ({
  isMissingFileError: (error: NodeJS.ErrnoException) => error.code === "ENOENT",
}));

vi.mock("../src/fileSync/scheduling", () => ({
  initialize: async () => undefined,
  queueFilesystemCheckpoint: async (task: () => Promise<void>) => task(),
  queueFileEvent: mocks.queueFileEvent,
  setDeferredFileEvents: mocks.setDeferredFiles,
}));

vi.mock("../src/fileSync/markdown", () => ({
  extractDocProps: (markdown: string) => ({
    componentType: /^componentType: (.+)$/m.exec(markdown)?.[1],
  }),
  resolveComponentKind: (value: unknown) =>
    typeof value === "string" ? value : undefined,
  getDefaultComponentType: () => "generic",
  refreshDocRootIndexes: async () => undefined,
}));

vi.mock("../src/fileSync/fileWatchers", () => ({
  walkWatchedFiles: mocks.walkWatchedFiles,
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));

import {
  syncAllDoc,
  syncChangedDoc,
  deferDocPropertiesSync,
  syncFileDoc,
  syncDocForComponentType,
} from "../src/commands/docSync";
import { templateConflictSession } from "../src/fileSync/markdown/templateConflictSession";

describe("syncAllDocumentation backpressure", () => {
  beforeEach(() => {
    mocks.removeIgnoredDocumentation.mockReset().mockResolvedValue(undefined);
    mocks.files = Array.from(
      { length: 130 },
      (_, index) => `/workspace/src/${index}.ts`,
    );
    mocks.queueFileEvent.mockReset();
    mocks.queueFileEvent.mockResolvedValue(undefined);
    mocks.fsStat.mockReset().mockResolvedValue({
      dev: 1,
      ino: 2,
      isFile: () => true,
    });

    mocks.readStableHash.mockReset();
    mocks.readFile.mockReset();
    mocks.getSourceFile.mockReset().mockReturnValue({});
    mocks.getDirectDependencies.mockReset().mockReturnValue(new Set());
    mocks.setKnownFile.mockReset();
    mocks.setDeferredFiles.mockReset();
    mocks.hashes.clear();
    mocks.directImports.clear();
    mocks.completeJsDoc.mockReset().mockResolvedValue(undefined);
    mocks.openTextDocument.mockReset().mockResolvedValue({ isDirty: false });
    mocks.walkWatchedFiles.mockReset().mockImplementation(async function* () {
      yield* mocks.files;
    });
  });

  it("reports ignored-document cleanup failures before queueing sources", async () => {
    mocks.removeIgnoredDocumentation.mockRejectedValue(new Error("Unsaved documentation"));
    await expect(syncAllDoc()).rejects.toThrow("Unsaved documentation");
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
  });

  it("shares conflict decisions within a full sync and resets them for the next sync", async () => {
    mocks.files = ["/workspace/src/a.ts", "/workspace/src/b.ts"];
    const sessions: Array<{ skipAll: boolean } | undefined> = [];
    mocks.queueFileEvent.mockImplementation(async () => {
      sessions.push(templateConflictSession.getStore());
    });

    await syncAllDoc();
    expect(sessions[0]).toEqual({ skipAll: false });
    expect(sessions[1]).toBe(sessions[0]);
    sessions[0]!.skipAll = true;
    await syncAllDoc();
    expect(sessions[2]).toEqual({ skipAll: false });
    expect(sessions[3]).toBe(sessions[2]);
    expect(sessions[2]).not.toBe(sessions[0]);
  });

  it("collects pending property syncs without scheduling them", async () => {
    mocks.files = [
      "/workspace/src/a.ts",
      "/workspace/src/b.ts",
      "/workspace/src/a.ts",
    ];
    await expect(deferDocPropertiesSync()).resolves.toBe(2);
    expect(mocks.setDeferredFiles).toHaveBeenCalledWith(
      new Set(["/workspace/src/a.ts", "/workspace/src/b.ts"]),
    );
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
  });

  it("processes discovered sources before requesting the next source", async () => {
    mocks.files = ["/workspace/src/a.ts", "/workspace/src/b.ts"];
    mocks.readFile.mockResolvedValue("---\ncomponentType: generic\n---");
    mocks.walkWatchedFiles.mockImplementation(async function* () {
      yield mocks.files[0];
      expect(mocks.readFile).toHaveBeenCalledOnce();
      yield mocks.files[1];
    });

    await expect(syncDocForComponentType("generic")).resolves.toBe(2);
    expect(mocks.queueFileEvent.mock.calls.map(([file]) => file)).toEqual(mocks.files);
  });

  it("does not commit deferred sources if discovery fails", async () => {
    mocks.walkWatchedFiles.mockImplementation(async function* () {
      yield "/workspace/src/a.ts";
      throw new Error("Source discovery failed");
    });

    await expect(deferDocPropertiesSync()).rejects.toThrow("Source discovery failed");
    expect(mocks.setDeferredFiles).not.toHaveBeenCalled();
  });

  it("uses document properties for template sync, even without or with a stale marker", async () => {
    mocks.files = [
      "/workspace/src/legacy.ts",
      "/workspace/src/stale.ts",
      "/workspace/src/default.ts",
    ];
    mocks.readFile.mockImplementation(async (file: string) => {
      if (file.includes("legacy")) return "---\ncomponentType: generic\n---";
      if (file.includes("stale"))
        return "---\ncomponentType: view\n---\n<!-- component-type:generic -->";
      return "---\n---";
    });
    await expect(syncDocForComponentType("generic")).resolves.toBe(2);
    expect(mocks.queueFileEvent.mock.calls.map(([file]) => file)).toEqual([
      mocks.files[0],
      mocks.files[2],
    ]);
  });

  it("clears the current source hash to force a document sync", async () => {
    const file = "/workspace/src/a.ts";
    const document = {
      uri: { scheme: "file", fsPath: file },
      save: vi.fn().mockResolvedValue(true),
    } as unknown as TextDocument;
    mocks.hashes.set(file, "unchanged");
    await expect(syncFileDoc(document)).resolves.toBe(file);
    expect(document.save).toHaveBeenCalledOnce();
    expect(mocks.completeJsDoc).toHaveBeenCalledWith(document);
    expect(mocks.completeJsDoc.mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(document.save).mock.invocationCallOrder[0],
    );
    expect(mocks.hashes.has(file)).toBe(false);
    expect(mocks.queueFileEvent).toHaveBeenCalledWith(
      file,
      expect.objectContaining({ dev: 1, ino: 2 }),
      false,
      0,
      true,
    );
  });

  it("completes JSDoc before queueing manually requested full syncs", async () => {
    mocks.files = ["/workspace/src/a.ts"];
    await syncAllDoc(true);
    expect(mocks.openTextDocument).toHaveBeenCalledWith({ fsPath: mocks.files[0] });
    expect(mocks.completeJsDoc).toHaveBeenCalledOnce();
    expect(mocks.completeJsDoc.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.queueFileEvent.mock.invocationCallOrder[0],
    );
    expect(mocks.fsStat).toHaveBeenCalledTimes(2);
  });

  it("does not save unsaved source changes or queue them during a full sync", async () => {
    mocks.files = ["/workspace/src/a.ts"];
    mocks.openTextDocument.mockResolvedValue({ isDirty: true });
    await expect(syncAllDoc(true)).rejects.toThrow("Save the source file");
    expect(mocks.completeJsDoc).not.toHaveBeenCalled();
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
  });

  it("does not modify source JSDoc during background full syncs", async () => {
    mocks.files = ["/workspace/src/a.ts"];
    await syncAllDoc();
    expect(mocks.completeJsDoc).not.toHaveBeenCalled();
  });

  it("queues discovered files before the source scan finishes", async () => {
    let releaseScan!: () => void;
    const scanBlocked = new Promise<void>((resolve) => { releaseScan = resolve; });
    mocks.walkWatchedFiles.mockImplementation(async function* () {
      yield "/workspace/src/first.ts";
      await scanBlocked;
      yield "/workspace/src/second.ts";
    });
    const sync = syncAllDoc();
    await vi.waitFor(() => expect(mocks.queueFileEvent).toHaveBeenCalledTimes(1));
    releaseScan();
    await expect(sync).resolves.toBe(2);
  });

  it("prepares source documents concurrently within a bounded window", async () => {
    mocks.files = Array.from({ length: 10 }, (_, index) => `/workspace/src/${index}.ts`);
    const releases: Array<() => void> = [];
    mocks.openTextDocument.mockImplementation(
      () => new Promise((resolve) => releases.push(() => resolve({ isDirty: false }))),
    );
    const sync = syncAllDoc(true);
    await vi.waitFor(() => expect(mocks.openTextDocument).toHaveBeenCalledTimes(8));
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
    releases.splice(0).forEach((release) => release());
    await vi.waitFor(() => expect(mocks.openTextDocument).toHaveBeenCalledTimes(10));
    releases.splice(0).forEach((release) => release());
    await expect(sync).resolves.toBe(10);
    expect(mocks.queueFileEvent.mock.calls.map(([file]) => file)).toEqual(mocks.files);
  });

  it("queues prepared files in discovery order even when preparation finishes out of order", async () => {
    mocks.files = ["/workspace/src/first.ts", "/workspace/src/second.ts"];
    let releaseFirst!: () => void;
    mocks.openTextDocument.mockImplementation(({ fsPath }: { fsPath: string }) =>
      fsPath.endsWith("first.ts")
        ? new Promise((resolve) => { releaseFirst = () => resolve({ isDirty: false }); })
        : Promise.resolve({ isDirty: false }),
    );
    const sync = syncAllDoc(true);
    await vi.waitFor(() => expect(mocks.completeJsDoc).toHaveBeenCalledOnce());
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
    releaseFirst();
    await expect(sync).resolves.toBe(2);
    expect(mocks.queueFileEvent.mock.calls.map(([file]) => file)).toEqual(mocks.files);
  });

  it("does not prepare a repeated source path concurrently", async () => {
    mocks.files = ["/workspace/src/first.ts", "/workspace/src/first.ts"];
    let releaseFirst!: () => void;
    mocks.openTextDocument.mockImplementationOnce(
      () => new Promise((resolve) => { releaseFirst = () => resolve({ isDirty: false }); }),
    );
    const sync = syncAllDoc(true);
    await vi.waitFor(() => expect(mocks.openTextDocument).toHaveBeenCalledOnce());
    releaseFirst();
    await expect(sync).resolves.toBe(2);
    expect(mocks.openTextDocument).toHaveBeenCalledTimes(2);
    expect(mocks.completeJsDoc.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.openTextDocument.mock.invocationCallOrder[1],
    );
  });

  it("waits for in-flight preparations before reporting an error", async () => {
    mocks.files = ["/workspace/src/first.ts", "/workspace/src/dirty.ts"];
    let releasePreparation!: () => void;
    let releaseDirty!: () => void;
    mocks.completeJsDoc.mockImplementation(
      () => new Promise<void>((resolve) => { releasePreparation = resolve; }),
    );
    mocks.openTextDocument.mockImplementation(({ fsPath }: { fsPath: string }) =>
      fsPath.endsWith("dirty.ts")
        ? new Promise((resolve) => { releaseDirty = () => resolve({ isDirty: true }); })
        : Promise.resolve({ isDirty: false }),
    );
    const sync = syncAllDoc(true);
    const result = expect(sync).rejects.toThrow("Save the source file");
    let settled = false;
    void sync.then(() => { settled = true; }, () => { settled = true; });
    await vi.waitFor(() => expect(mocks.completeJsDoc).toHaveBeenCalledOnce());
    releaseDirty();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(settled).toBe(false);
    releasePreparation();
    await result;
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
  });

  it("does not queue files when the previous session is unchanged", async () => {
    mocks.files = ["/workspace/src/a.ts", "/workspace/src/b.ts"];
    mocks.readStableHash.mockResolvedValue("saved hash");

    await expect(
      syncChangedDoc({
        fingerprint: "same",
        hashes: mocks.files.map((file) => [file, "saved hash"]),
        dependencies: mocks.files.map((file) => [file, []]),
        functionBugDependencies: mocks.files.map((file) => [file, []]),
      }),
    ).resolves.toBe(0);

    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
    expect([...mocks.hashes.keys()]).toEqual(mocks.files);
    expect(mocks.setKnownFile).toHaveBeenCalledTimes(2);
  });

  it("streams source discovery and checks metadata in bounded batches", async () => {
    mocks.files = Array.from({ length: 10 }, (_, index) => `/workspace/src/${index}.ts`);
    const stats = { dev: 1, ino: 2, isFile: () => true };
    const releases: Array<() => void> = [];
    let visited = 0;
    mocks.walkWatchedFiles.mockImplementation(async function* () {
      for (const file of mocks.files) {
        visited++;
        yield file;
      }
    });
    mocks.fsStat.mockImplementation((file: string) =>
      file.endsWith(".md")
        ? Promise.resolve(stats)
        : new Promise((resolve) => releases.push(() => resolve(stats))),
    );
    mocks.readStableHash.mockResolvedValue("saved");
    const sync = syncChangedDoc({
      fingerprint: "same",
      hashes: mocks.files.map((file) => [file, "saved"]),
      dependencies: mocks.files.map((file) => [file, []]),
      functionBugDependencies: mocks.files.map((file) => [file, []]),
    });

    await vi.waitFor(() => expect(releases).toHaveLength(8));
    expect(visited).toBe(8);
    releases.splice(0).forEach((release) => release());
    await vi.waitFor(() => expect(releases).toHaveLength(2));
    releases.splice(0).forEach((release) => release());
    await expect(sync).resolves.toBe(0);
    expect(mocks.readStableHash).toHaveBeenCalledTimes(10);
    expect(mocks.getDirectDependencies).toHaveBeenCalledTimes(10);
  });

  it("processes repeated source paths only once", async () => {
    mocks.files = Array.from({ length: 10 }, () => "/workspace/src/a.ts");
    mocks.readStableHash.mockResolvedValue("saved");

    await expect(syncChangedDoc({
      fingerprint: "same",
      hashes: [[mocks.files[0], "saved"]],
      dependencies: [[mocks.files[0], []]],
      functionBugDependencies: [[mocks.files[0], []]],
    })).resolves.toBe(0);
    expect(mocks.readStableHash).toHaveBeenCalledOnce();
    expect(mocks.getDirectDependencies).toHaveBeenCalledOnce();
  });

  it("checks unchanged source hashes concurrently with bounded reads", async () => {
    mocks.files = Array.from({ length: 10 }, (_, index) => `/workspace/src/${index}.ts`);
    const releases: Array<() => void> = [];
    mocks.readStableHash.mockImplementation(
      () => new Promise<string>((resolve) => releases.push(() => resolve("saved hash"))),
    );
    const sync = syncChangedDoc({
      fingerprint: "same",
      hashes: mocks.files.map((file) => [file, "saved hash"]),
      dependencies: mocks.files.map((file) => [file, []]),
      functionBugDependencies: mocks.files.map((file) => [file, []]),
    });

    await vi.waitFor(() => expect(mocks.readStableHash).toHaveBeenCalledTimes(8));
    releases.splice(0).forEach((release) => release());
    await vi.waitFor(() => expect(mocks.readStableHash).toHaveBeenCalledTimes(10));
    releases.splice(0).forEach((release) => release());
    await expect(sync).resolves.toBe(0);
    expect(mocks.queueFileEvent).not.toHaveBeenCalled();
  });

  it("only queues changed, new, or undocumented files from a previous session", async () => {
    mocks.files = [
      "/workspace/src/unchanged.ts",
      "/workspace/src/changed.ts",
      "/workspace/src/missing.ts",
      "/workspace/src/new.ts",
    ];
    mocks.readStableHash.mockImplementation(async (file: string) =>
      file.endsWith("changed.ts") && !file.endsWith("unchanged.ts")
        ? "new hash"
        : "saved hash",
    );
    mocks.fsStat.mockImplementation(async (file: string) =>
      file.endsWith("missing.ts.md")
        ? undefined
        : { dev: 1, ino: 2, isFile: () => true },
    );

    const count = await syncChangedDoc({
      fingerprint: "same",
      hashes: [
        [mocks.files[0], "saved hash"],
        [mocks.files[1], "saved hash"],
        [mocks.files[2], "saved hash"],
      ],
      dependencies: [
        [mocks.files[0], []],
        [mocks.files[1], ["src/previous-dependency.ts"]],
        [mocks.files[2], []],
      ],
      functionBugDependencies: mocks.files.slice(0, 3).map((file) => [file, []]),
    });

    expect(count).toBe(3);
    expect(mocks.queueFileEvent.mock.calls.map(([path]) => path)).toEqual(
      mocks.files.slice(1),
    );
    expect(mocks.hashes.get(mocks.files[0])).toBe("saved hash");
    expect(mocks.setKnownFile).toHaveBeenCalledWith(mocks.files[0], "1:2");
    expect(mocks.directImports.get(mocks.files[1])).toEqual(
      new Set(["src/previous-dependency.ts"]),
    );
    expect(mocks.getSourceFile).toHaveBeenCalledWith(mocks.files[0]);
  });

  it("queues transitive dependents of changed files but skips unrelated files", async () => {
    mocks.files = ["dep", "barrel", "consumer", "unrelated"].map(
      (name) => `/workspace/src/${name}.ts`,
    );
    const [dep, barrel, consumer] = mocks.files;
    mocks.readStableHash.mockImplementation(async (file: string) =>
      file === dep ? "changed" : "saved",
    );
    const dependencies = new Map([
      [dep, []],
      [barrel, [dep]],
      [consumer, [barrel]],
      [mocks.files[3], []],
    ]);
    mocks.getDirectDependencies.mockImplementation(
      (file: string) => new Set(dependencies.get(file)),
    );

    await expect(
      syncChangedDoc({
        fingerprint: "same",
        hashes: mocks.files.map((file) => [file, "saved"]),
        dependencies: [...dependencies],
        functionBugDependencies: mocks.files.map((file) => [file, []]),
      }),
    ).resolves.toBe(3);

    expect(mocks.queueFileEvent.mock.calls.map(([path]) => path)).toEqual([
      dep,
      barrel,
      consumer,
    ]);
    expect(mocks.hashes.get(mocks.files[3])).toBe("saved");
  });

  it("detects changed dependency resolution for unchanged source files", async () => {
    mocks.files = ["target", "consumer", "caller"].map(
      (name) => `/workspace/src/${name}.ts`,
    );
    const [target, consumer, caller] = mocks.files;
    mocks.readStableHash.mockResolvedValue("saved");
    mocks.getDirectDependencies.mockImplementation((file: string) =>
      new Set(file === consumer ? [target] : file === caller ? [consumer] : []),
    );

    await expect(syncChangedDoc({
      fingerprint: "same",
      hashes: mocks.files.map((file) => [file, "saved"]),
      dependencies: [[target, []], [consumer, []], [caller, [consumer]]],
      functionBugDependencies: mocks.files.map((file) => [file, []]),
    })).resolves.toBe(2);
    expect(mocks.queueFileEvent.mock.calls.map(([file]) => file)).toEqual([
      consumer,
      caller,
    ]);
  });

  it("refreshes callers from the restored function bug graph", async () => {
    mocks.files = ["/workspace/src/leaf.ts", "/workspace/src/caller.ts", "/workspace/src/other.ts"];
    const [leaf, caller] = mocks.files;
    mocks.readStableHash.mockImplementation(async (file: string) =>
      file === leaf ? "changed" : "saved",
    );
    await expect(syncChangedDoc({
      fingerprint: "same",
      hashes: mocks.files.map((file) => [file, "saved"]),
      dependencies: mocks.files.map((file) => [file, []]),
      functionBugDependencies: [[leaf, []], [caller, [leaf]], [mocks.files[2], []]],
    })).resolves.toBe(2);
    expect(mocks.queueFileEvent.mock.calls.map(([file]) => file)).toEqual([leaf, caller]);
  });

  it("queues dependencies and dependents affected by a deleted source file", async () => {
    const target = "/workspace/src/target.ts";
    const dependent = "/workspace/src/dependent.ts";
    const deleted = "/workspace/src/deleted.ts";
    const unrelated = "/workspace/src/unrelated.ts";
    mocks.files = [target, dependent, unrelated];
    mocks.readStableHash.mockResolvedValue("saved");
    const previousDependencies: [string, string[]][] = [
      [target, []],
      [dependent, [deleted]],
      [deleted, [target]],
      [unrelated, []],
    ];

    await expect(
      syncChangedDoc({
        fingerprint: "same",
        hashes: [...mocks.files, deleted].map((file) => [file, "saved"]),
        dependencies: previousDependencies,
        functionBugDependencies: [...mocks.files, deleted].map((file) => [file, []]),
      }),
    ).resolves.toBe(2);

    expect(mocks.queueFileEvent.mock.calls.map(([path]) => path)).toEqual([
      target,
      dependent,
    ]);
    expect(mocks.directImports.has(deleted)).toBe(false);
  });

  it("queues a cached file if it cannot be loaded into the source project", async () => {
    mocks.files = ["/workspace/src/file.ts"];
    mocks.readStableHash.mockResolvedValue("saved hash");
    mocks.getSourceFile.mockReturnValue(undefined);

    await expect(
      syncChangedDoc({
        fingerprint: "same",
        hashes: [[mocks.files[0], "saved hash"]],
        dependencies: [],
      }),
    ).resolves.toBe(1);
    expect(mocks.queueFileEvent).toHaveBeenCalledOnce();
    expect(mocks.hashes.has(mocks.files[0])).toBe(false);
  });

  it("waits after 64 outstanding events before scanning more files", async () => {
    let releaseFirst!: () => void;
    mocks.queueFileEvent.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          releaseFirst = resolve;
        }),
    );
    mocks.queueFileEvent.mockResolvedValue(undefined);

    const sync = syncAllDoc();
    await vi.waitFor(() =>
      expect(mocks.queueFileEvent).toHaveBeenCalledTimes(64),
    );

    releaseFirst();
    await expect(sync).resolves.toBe(130);
    expect(mocks.queueFileEvent).toHaveBeenCalledTimes(130);
  });
});
