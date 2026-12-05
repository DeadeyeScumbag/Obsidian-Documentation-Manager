import type { Stats } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createDir: vi.fn(),
  handleFile: vi.fn(),
  tryHandleRename: vi.fn(),
  setKnownFile: vi.fn(),
  clearPendingDelete: vi.fn(),
  order: [] as string[],
}));

vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
}));

vi.mock("../src/fileSync/paths", () => ({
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
  deleteTimers: new Map(),
}));

import {
  getPendingFileEvents,
  queueFileEvent,
  serializeFilesystemTask,
} from "../src/fileSync/scheduling/queue";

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
    mocks.order.length = 0;
    mocks.createDir.mockResolvedValue(undefined);
    mocks.handleFile.mockImplementation(async (path: string) => {
      mocks.order.push(`file:${path}`);
    });
    mocks.tryHandleRename.mockResolvedValue(false);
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
});
