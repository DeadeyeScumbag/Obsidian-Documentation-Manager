import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  imports: new Map<string, Set<string>>(),
  timers: new Map<string, ReturnType<typeof setTimeout>>(),
  refresh: vi.fn(),
  refreshCallers: vi.fn(),
  deleteKnownFile: vi.fn(),
  deleteKnownHash: vi.fn(),
}));

vi.mock("../src/config", () => ({
  CLEANUP_DEBOUNCE_MS: 100,
  directImportsByFile: mocks.imports,
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  remove: async () => true,
  targType: async () => undefined,
  refreshFunctionBugCallers: mocks.refreshCallers,
}));
vi.mock("../src/fileSync/fileParsing", () => ({
  refreshWhereUsedField: mocks.refresh,
}));
vi.mock("../src/fileSync/tsParsing", () => ({
  refreshSourceAcrossProjects: vi.fn(),
}));
vi.mock("../src/fileSync/scheduling", () => ({
  isAcceptingEvents: true,
}));
vi.mock("../src/fileSync/indexing", () => ({
  clearKnownSubtree: vi.fn(),
  deleteKnownFile: mocks.deleteKnownFile,
  deleteKnownHash: mocks.deleteKnownHash,
  deleteTimers: mocks.timers,
}));
vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (path: string) => path,
}));

import { executeCleanup } from "../src/fileSync/scheduling/cleanup";
import {
  removeFunctionBugDependencies,
  setFunctionBugDependencies,
} from "../src/fileSync/fileParsing/functionBugDependencies";

describe("cleanup before checkpointing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.imports.clear();
    mocks.timers.clear();
    mocks.imports.set("src/file.ts", new Set(["src/dependency.ts"]));
  });

  it("waits for dependent documentation to refresh", async () => {
    let release!: () => void;
    mocks.refresh.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          release = resolve;
        }),
    );
    const timer = setTimeout(() => undefined, 60_000);
    mocks.timers.set("src/file.ts", timer);

    try {
      const cleanup = executeCleanup("src/file.ts", "file", timer);
      await vi.waitFor(() => expect(mocks.refresh).toHaveBeenCalledOnce());
      expect(mocks.deleteKnownHash).not.toHaveBeenCalled();
      release();
      await cleanup;
      expect(mocks.deleteKnownHash).toHaveBeenCalledWith("src/file.ts");
      expect(mocks.timers.size).toBe(0);
    } finally {
      clearTimeout(timer);
    }
  });

  it("propagates refresh failures so an incomplete cleanup is not checkpointed", async () => {
    mocks.refresh.mockRejectedValueOnce(new Error("refresh failed"));
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const timer = setTimeout(() => undefined, 60_000);
    mocks.timers.set("src/file.ts", timer);

    try {
      await expect(
        executeCleanup("src/file.ts", "file", timer),
      ).rejects.toThrow("refresh failed");
      expect(mocks.deleteKnownHash).not.toHaveBeenCalled();
      expect(mocks.timers.size).toBe(0);
    } finally {
      clearTimeout(timer);
      log.mockRestore();
    }
  });

  it("refreshes callers after a documented source is removed", async () => {
    setFunctionBugDependencies("src/caller.ts", ["src/file.ts"]);
    const timer = setTimeout(() => undefined, 60_000);
    mocks.timers.set("src/file.ts", timer);
    try {
      await executeCleanup("src/file.ts", "file", timer);
      expect(mocks.refreshCallers).toHaveBeenCalledWith(["src/caller.ts"]);
    } finally {
      removeFunctionBugDependencies(["src/caller.ts"]);
      clearTimeout(timer);
    }
  });
});
