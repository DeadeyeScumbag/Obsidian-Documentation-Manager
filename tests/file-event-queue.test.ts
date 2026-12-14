import type { Stats } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createDir: vi.fn(),
  handleFile: vi.fn(),
  tryHandleRename: vi.fn(),
  setKnownFile: vi.fn(),
  deleteKnownHash: vi.fn(),
  clearPendingDelete: vi.fn(),
  order: [] as string[],
}));

vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
}));

vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (path: string) => path,
  toRelPath: (path: string) => path,
}));

vi.mock("../src/fileSync/fileWatchers", () => ({
  isWatchedFile: () => true,
  isInitialScanComplete: true,
}));

vi.mock("../src/fileSync/errorHandling", () => ({
  handleEventError: vi.fn(),
}));

vi.mock("../src/fileSync/fileSystem", () => ({
  createDir: mocks.createDir,
  handleFile: mocks.handleFile,
  tryHandleRename: mocks.tryHandleRename,
}));

vi.mock("../src/fileSync/scheduling", () => ({
  isSuppressedWrite: () => false,
  clearPendingDelete: mocks.clearPendingDelete,
}));

vi.mock("../src/fileSync/indexing", () => ({
  setKnownFile: mocks.setKnownFile,
  deleteKnownHash: mocks.deleteKnownHash,
  deleteTimers: new Map(),
}));

import {
  getCurrentFileEvent,
  forcePendingFileEvent,
  getPendingFileEvents,
  getPendingFileEventCount,
  hasActiveFileEvents,
  onDidChangeFileEvents,
  onDidFinishFilesystemTask,
  queueFilesystemCheckpoint,
  queueFileEvent,
  serializeFilesystemTask,
  setBeforeFilesystemTask,
  setDeferredFileEvents,
} from "../src/fileSync/scheduling/queue";
import { templateConflictSession } from "../src/fileSync/markdown/templateConflictSession";

function makeStats(dev: number, ino: number): Stats {
  return {
    dev,
    ino,
    isDirectory: () => false,
    isFile: () => true,
  } as Stats;
}

describe("file event queue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setBeforeFilesystemTask(undefined);
    mocks.order.length = 0;
    mocks.createDir.mockResolvedValue(undefined);
    mocks.handleFile.mockImplementation(async (path: string) => {
      mocks.order.push(`file:${path}`);
    });
    mocks.tryHandleRename.mockResolvedValue(false);
    setDeferredFileEvents([]);
  });

  it("shows deferred files without blocking normal watcher work", async () => {
    setDeferredFileEvents(["src/deferred.ts", "src/watched.ts"]);
    expect(hasActiveFileEvents()).toBe(false);
    const event = queueFileEvent("src/watched.ts", makeStats(1, 2));
    expect(hasActiveFileEvents()).toBe(true);
    expect(getPendingFileEvents()).toEqual([
      "src/watched.ts",
      "src/deferred.ts",
    ]);
    await event;
    expect(hasActiveFileEvents()).toBe(false);
    expect(mocks.handleFile).toHaveBeenCalledWith("src/watched.ts", true);
    expect(getPendingFileEvents()).toEqual([
      "src/deferred.ts",
      "src/watched.ts",
    ]);
    setDeferredFileEvents([]);
    expect(getPendingFileEvents()).toEqual([]);
  });

  it("counts duplicate, deferred, and retyped queued events consistently", async () => {
    const directory = { ...makeStats(1, 3), isDirectory: () => true, isFile: () => false } as Stats;
    const check = () => expect(getPendingFileEventCount()).toBe(getPendingFileEvents().length);
    setDeferredFileEvents(["src/file.ts", "src/deferred.ts", "src/deferred.ts"]);
    check();
    const first = queueFileEvent("src/file.ts", makeStats(1, 2));
    check();
    const checkpoint = serializeFilesystemTask(async () => {});
    const second = queueFileEvent("src/file.ts", makeStats(1, 2));
    check();
    queueFileEvent("src/file.ts", directory);
    check();
    queueFileEvent("src/file.ts", makeStats(1, 2));
    check();
    setDeferredFileEvents(["src/file.ts"]);
    check();
    const unsubscribe = onDidChangeFileEvents(check);
    try {
      await Promise.all([first, checkpoint, second]);
      check();
    } finally {
      unsubscribe();
      setDeferredFileEvents([]);
    }
    check();
  });

  it("coalesces repeated pending events while preserving copy detection", async () => {
    const first = queueFileEvent("src/file.ts", makeStats(1, 2), false);
    const second = queueFileEvent("src/file.ts", makeStats(3, 4), true);

    expect(getPendingFileEvents()).toEqual(["src/file.ts"]);
    await Promise.all([first, second]);

    expect(getPendingFileEvents()).toEqual([]);
    expect(mocks.setKnownFile).toHaveBeenCalledTimes(1);
    expect(mocks.setKnownFile).toHaveBeenCalledWith("src/file.ts", "3:4");
    expect(mocks.handleFile).toHaveBeenCalledTimes(1);
    expect(mocks.handleFile).toHaveBeenCalledWith("src/file.ts", true);
  });

  it("preserves conflict choices across a sync's queued files without leaking into other work", async () => {
    const session = { skipAll: false };
    const states: Array<boolean | undefined> = [];
    mocks.handleFile.mockImplementation(async (file: string) => {
      const current = templateConflictSession.getStore();
      states.push(current?.skipAll);
      if (file === "src/first.ts" && current) current.skipAll = true;
    });

    const first = templateConflictSession.run(session, () =>
      queueFileEvent("src/first.ts", makeStats(1, 2)),
    );
    const second = templateConflictSession.run(session, () =>
      queueFileEvent("src/second.ts", makeStats(1, 3)),
    );
    const unrelated = queueFileEvent("src/unrelated.ts", makeStats(1, 4));
    const nextSync = templateConflictSession.run({ skipAll: false }, () =>
      queueFileEvent("src/next.ts", makeStats(1, 5)),
    );
    await Promise.all([first, second, unrelated, nextSync]);

    expect(states).toEqual([false, true, undefined, false]);
  });

  it("invalidates the source hash when a forced event actually starts", async () => {
    let finish!: () => void;
    mocks.handleFile.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    const active = queueFileEvent("src/file.ts", makeStats(1, 2));
    await vi.waitFor(() => expect(mocks.handleFile).toHaveBeenCalledOnce());
    const forced = queueFileEvent(
      "src/file.ts",
      makeStats(1, 2),
      false,
      0,
      true,
    );
    expect(mocks.deleteKnownHash).not.toHaveBeenCalled();
    finish();
    await Promise.all([active, forced]);
    expect(mocks.deleteKnownHash).toHaveBeenCalledWith("src/file.ts");
    expect(mocks.deleteKnownHash.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.handleFile.mock.invocationCallOrder[1],
    );
  });

  it("forces an already queued caller refresh without adding another event", async () => {
    let finish!: () => void;
    mocks.handleFile.mockImplementationOnce(
      () => new Promise<void>((resolve) => { finish = resolve; }),
    );
    const active = queueFileEvent("src/active.ts", makeStats(1, 2));
    await vi.waitFor(() => expect(mocks.handleFile).toHaveBeenCalledOnce());
    const caller = queueFileEvent("src/caller.ts", makeStats(1, 3));
    expect(forcePendingFileEvent("src/caller.ts")).toBe(true);
    expect(forcePendingFileEvent("src/absent.ts")).toBe(false);
    expect(getPendingFileEvents()).toEqual(["src/caller.ts"]);
    finish();
    await Promise.all([active, caller]);
    expect(mocks.deleteKnownHash).toHaveBeenCalledWith("src/caller.ts");
    expect(mocks.handleFile).toHaveBeenCalledTimes(2);
  });

  it("keeps same-path events on opposite sides of a cleanup task", async () => {
    const firstEvent = queueFileEvent("src/file.ts", makeStats(1, 2), false);
    const cleanup = serializeFilesystemTask(async () => {
      mocks.order.push("cleanup");
    });
    const recreatedEvent = queueFileEvent(
      "src/file.ts",
      makeStats(3, 4),
      false,
    );

    await Promise.all([firstEvent, cleanup, recreatedEvent]);

    expect(mocks.order).toEqual([
      "file:src/file.ts",
      "cleanup",
      "file:src/file.ts",
    ]);
  });

  it("tracks the active file and all queued events across a cleanup barrier", async () => {
    let releaseFirst!: () => void;
    mocks.handleFile.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          releaseFirst = resolve;
        }),
    );

    const first = queueFileEvent("src/file.ts", makeStats(1, 2));
    await vi.waitFor(() => expect(getCurrentFileEvent()).toBe("src/file.ts"));

    const second = queueFileEvent("src/file.ts", makeStats(1, 2));
    const cleanup = serializeFilesystemTask(async () => undefined);
    const third = queueFileEvent("src/file.ts", makeStats(1, 2));

    expect(getPendingFileEvents()).toEqual(["src/file.ts", "src/file.ts"]);
    releaseFirst();
    await Promise.all([first, second, cleanup, third]);
    expect(getCurrentFileEvent()).toBeUndefined();
    expect(getPendingFileEvents()).toEqual([]);
  });

  it("clears the active file when processing fails", async () => {
    mocks.handleFile.mockRejectedValueOnce(new Error("sync failed"));

    await queueFileEvent("src/file.ts", makeStats(1, 2));

    expect(getCurrentFileEvent()).toBeUndefined();
  });

  it("reports each file as it starts and finishes syncing", async () => {
    const states: { current?: string; pending: string[] }[] = [];
    const unsubscribe = onDidChangeFileEvents(() => {
      states.push({
        current: getCurrentFileEvent(),
        pending: getPendingFileEvents(),
      });
    });

    try {
      await Promise.all([
        queueFileEvent("src/first.ts", makeStats(1, 2)),
        queueFileEvent("src/second.ts", makeStats(1, 3)),
      ]);
    } finally {
      unsubscribe();
    }

    expect(states).toEqual([
      { current: undefined, pending: ["src/first.ts"] },
      { current: undefined, pending: ["src/first.ts", "src/second.ts"] },
      { current: "src/first.ts", pending: ["src/second.ts"] },
      { current: undefined, pending: ["src/second.ts"] },
      { current: "src/second.ts", pending: [] },
      { current: undefined, pending: [] },
    ]);
  });

  it("does not count directory events as files", async () => {
    const directory = {
      dev: 1,
      ino: 2,
      isDirectory: () => true,
      isFile: () => false,
    } as Stats;
    const states: { current?: string; pending: string[] }[] = [];
    const unsubscribe = onDidChangeFileEvents(() => {
      states.push({
        current: getCurrentFileEvent(),
        pending: getPendingFileEvents(),
      });
    });

    try {
      await queueFileEvent("src/nested", directory);
    } finally {
      unsubscribe();
    }

    expect(
      states.every((state) => !state.current && !state.pending.length),
    ).toBe(true);
    expect(mocks.createDir).toHaveBeenCalledWith(
      "/workspace/docs",
      "src/nested",
    );
  });

  it("waits for checkpoint invalidation before processing a file", async () => {
    let release!: () => void;
    const beforeTask = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          release = resolve;
        }),
    );
    const finished = vi.fn();
    const unsubscribe = onDidFinishFilesystemTask(finished);
    setBeforeFilesystemTask(beforeTask);

    try {
      const event = queueFileEvent("src/file.ts", makeStats(1, 2));
      await vi.waitFor(() => expect(beforeTask).toHaveBeenCalledOnce());
      expect(mocks.handleFile).not.toHaveBeenCalled();
      release();
      await event;
      expect(mocks.handleFile).toHaveBeenCalledOnce();
      expect(finished).toHaveBeenCalledWith(true);
    } finally {
      setBeforeFilesystemTask(undefined);
      unsubscribe();
    }
  });

  it("does not process a file if checkpoint invalidation fails", async () => {
    const finished = vi.fn();
    const unsubscribe = onDidFinishFilesystemTask(finished);
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    setBeforeFilesystemTask(async () => {
      throw new Error("storage unavailable");
    });

    try {
      await queueFileEvent("src/file.ts", makeStats(1, 2));
      expect(mocks.handleFile).not.toHaveBeenCalled();
      expect(finished).toHaveBeenCalledWith(false);
      expect(getPendingFileEvents()).toEqual([]);
      expect(getCurrentFileEvent()).toBeUndefined();
    } finally {
      setBeforeFilesystemTask(undefined);
      unsubscribe();
      log.mockRestore();
    }
  });

  it("checkpoints behind queued work without breaking event coalescing", async () => {
    let release!: () => void;
    mocks.handleFile.mockImplementationOnce(
      (path: string) =>
        new Promise<void>((resolve) => {
          mocks.order.push(`file:${path}`);
          release = resolve;
        }),
    );

    const first = queueFileEvent("src/first.ts", makeStats(1, 2));
    await vi.waitFor(() => expect(release).toBeDefined());
    const second = queueFileEvent("src/second.ts", makeStats(1, 3));
    const checkpoint = queueFilesystemCheckpoint(async () => {
      mocks.order.push("checkpoint");
    });
    const repeated = queueFileEvent("src/second.ts", makeStats(1, 4));
    expect(repeated).toBe(second);

    release();
    await Promise.all([first, second, checkpoint, repeated]);
    expect(mocks.order).toEqual([
      "file:src/first.ts",
      "file:src/second.ts",
      "checkpoint",
    ]);
  });
});
