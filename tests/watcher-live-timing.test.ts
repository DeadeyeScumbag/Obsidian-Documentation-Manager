import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import path from "node:path";
import type * as vscode from "vscode";
import type { FSWatcher } from "chokidar";

const mocks = vi.hoisted(() => ({
  watchers: [] as FSWatcher[],
  stability: 500,
  poll: 100,
  stat: vi.fn(),
  queue: vi.fn(),
  queueWatched: vi.fn(),
  cleanup: vi.fn(),
  lenses: vi.fn(),
  executeCommand: vi.fn(),
}));

vi.mock("vscode", () => ({
  Disposable: class {
    constructor(private callback: () => void) {}
    dispose() {
      this.callback();
    }
  },
  window: { showErrorMessage: vi.fn(), showInformationMessage: vi.fn() },
  commands: { executeCommand: mocks.executeCommand },
}));
vi.mock("chokidar", async (importOriginal) => {
  const actual = await importOriginal<typeof import("chokidar")>();
  return {
    default: {
      watch: (
        _paths: string[],
        options: ConstructorParameters<typeof actual.FSWatcher>[0],
      ) => {
        const watcher = new actual.FSWatcher(options);
        mocks.watchers.push(watcher);
        return watcher;
      },
    },
  };
});
vi.mock("../src/config", () => ({
  projectRoot: "/workspace",
  srcRoots: ["/workspace/src"],
  docRoot: "/workspace/docs",
  templateRoot: "/workspace/templates",
  get WRITE_STABILITY_MS() {
    return mocks.stability;
  },
  get WRITE_POLL_INTERVAL_MS() {
    return mocks.poll;
  },
  detectSourceConfiguration: vi.fn(async () => ({
    detectedSourceFileExtensions: [],
    languages: [],
    sourceFileExtensions: [],
    ignoreFileExtensions: [],
  })),
  persistDetectedSourceExtensions: vi.fn(async () => undefined),
  setDetectedSourceConfiguration: vi.fn(),
  reloadComponentKinds: vi.fn(),
}));
vi.mock("../src/fileSync/paths", () => ({
  getRelPath: (_root: string, value: string) =>
    value.slice("/workspace/".length),
  toRelPath: (value: string) => value.slice("/workspace/".length),
  getExt: (value: string) => value.slice(value.lastIndexOf(".")),
  getBaseName: (value: string, suffix?: string) => path.basename(value, suffix),
  getDirName: (value: string) => path.dirname(value),
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));
vi.mock("../src/fileSync/fileSystem", () => ({ fsStat: mocks.stat }));
vi.mock("../src/fileSync/scheduling", () => ({
  initialize: vi.fn(async () => undefined),
  shutdownScheduling: vi.fn(async () => undefined),
  queueFileEvent: mocks.queue,
  queueWatchedFile: mocks.queueWatched,
  scheduleCleanup: mocks.cleanup,
  isSuppressedWrite: () => false,
}));
vi.mock("../src/editorFeatures", () => ({
  refreshHeaderCodeLenses: mocks.lenses,
}));
vi.mock("../src/fileSync/markdown", () => ({
  isTemplateFile: (value: string) => value.startsWith("/workspace/templates/"),
  refreshDocumentationRootIndexes: vi.fn(async () => undefined),
}));

import { startSourceWatcher } from "../src/fileSync/fileWatchers/srcWatcher";
import { startDocumentationWatcher } from "../src/fileSync/fileWatchers/docWatcher";
import { refreshDocumentationRootIndexes } from "../src/fileSync/markdown";

describe("live watcher timing", () => {
  const subscriptions: vscode.Disposable[] = [];
  const context = { subscriptions } as vscode.ExtensionContext;
  const stats = { size: 10, isFile: () => true };

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.watchers.length = 0;
    mocks.stability = 500;
    mocks.poll = 100;
    mocks.stat.mockResolvedValue(stats);
    vi.spyOn(console, "log").mockImplementation(() => undefined);
  });
  afterEach(async () => {
    for (const subscription of subscriptions.splice(0)) subscription.dispose();
    await Promise.all(mocks.watchers.map((watcher) => watcher.close()));
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("uses changed timing for new events without mutating frozen options or losing pending events", async () => {
    await startSourceWatcher(context);
    startDocumentationWatcher(context);
    const [source, docs] = mocks.watchers;
    expect(Object.isFrozen(source.options)).toBe(true);
    expect(Object.isFrozen(docs.options)).toBe(true);
    expect(source.options.awaitWriteFinish).toBe(false);
    expect(docs.options.awaitWriteFinish).toBe(false);
    source.emit("ready");
    docs.emit("ready");
    source.emit("change", "/workspace/src/old.ts");
    docs.emit("change", "/workspace/docs/old.md");
    await vi.advanceTimersByTimeAsync(100);
    mocks.stability = 900;
    mocks.poll = 150;
    source.emit("change", "/workspace/src/new.ts");
    docs.emit("change", "/workspace/docs/new.md");
    await vi.advanceTimersByTimeAsync(399);
    expect(mocks.queue).not.toHaveBeenCalled();
    expect(mocks.lenses).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(mocks.queue).toHaveBeenCalledWith("src/old.ts", stats);
    expect(mocks.lenses).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(499);
    expect(mocks.queue).toHaveBeenCalledTimes(1);
    expect(mocks.lenses).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(mocks.queue).toHaveBeenCalledWith("src/new.ts", stats);
    expect(mocks.lenses).toHaveBeenCalledTimes(2);
  });

  it("waits again after writes, suppresses deleted new files, and retains deletion of changed files", async () => {
    await startSourceWatcher(context);
    const [source] = mocks.watchers;
    source.emit("ready");
    source.emit("add", "/workspace/src/new.ts");
    source.emit("unlink", "/workspace/src/new.ts");
    source.emit("change", "/workspace/src/old.ts");
    await vi.advanceTimersByTimeAsync(300);
    source.emit("change", "/workspace/src/old.ts");
    await vi.advanceTimersByTimeAsync(499);
    expect(mocks.queue).not.toHaveBeenCalled();
    expect(mocks.cleanup).not.toHaveBeenCalled();
    source.emit("unlink", "/workspace/src/old.ts");
    expect(mocks.cleanup).toHaveBeenCalledWith("src/old.ts", "file");
    await vi.advanceTimersByTimeAsync(500);
    expect(mocks.queue).not.toHaveBeenCalled();
    expect(mocks.queueWatched).not.toHaveBeenCalled();
  });

  it("waits for an externally replaced template to stabilize before scheduling sync", async () => {
    startDocumentationWatcher(context);
    const [docs] = mocks.watchers;
    docs.emit("add", "/workspace/templates/view.md");
    docs.emit("ready");
    docs.emit("unlink", "/workspace/templates/view.md");
    docs.emit("add", "/workspace/templates/view.md");
    await vi.advanceTimersByTimeAsync(499);
    expect(mocks.executeCommand).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(mocks.executeCommand).toHaveBeenCalledOnce();
    expect(mocks.executeCommand).toHaveBeenCalledWith(
      "source-doc-watcher.syncComponentDocumentation",
      "view",
    );
  });

  it("coalesces initial and bursty Markdown additions into index refreshes", async () => {
    startDocumentationWatcher(context);
    const [docs] = mocks.watchers;
    for (let index = 0; index < 100; index++) {
      docs.emit("add", `/workspace/docs/old-${index}.md`);
      await Promise.resolve();
    }
    expect(refreshDocumentationRootIndexes).not.toHaveBeenCalled();
    docs.emit("ready");
    await Promise.resolve();
    expect(refreshDocumentationRootIndexes).toHaveBeenCalledTimes(1);

    for (let index = 0; index < 100; index++) {
      docs.emit("unlink", `/workspace/docs/old-${index}.md`);
      await vi.advanceTimersByTimeAsync(1);
    }
    expect(refreshDocumentationRootIndexes).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(500);
    expect(refreshDocumentationRootIndexes).toHaveBeenCalledTimes(2);
  });

  it("cancels a pending index refresh when the watcher is disposed", async () => {
    startDocumentationWatcher(context);
    const [docs] = mocks.watchers;
    docs.emit("ready");
    await Promise.resolve();
    docs.emit("unlink", "/workspace/docs/old.md");
    subscriptions.pop()?.dispose();
    await vi.advanceTimersByTimeAsync(500);
    expect(refreshDocumentationRootIndexes).toHaveBeenCalledTimes(1);
  });

  it("extends stability when a file grows without a second watcher event", async () => {
    await startSourceWatcher(context);
    const [source] = mocks.watchers;
    source.emit("ready");
    mocks.stat
      .mockResolvedValueOnce(stats)
      .mockResolvedValue({ ...stats, size: 20 });
    source.emit("change", "/workspace/src/growing.ts");
    await vi.advanceTimersByTimeAsync(699);
    expect(mocks.queue).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(mocks.queue).toHaveBeenCalledWith(
      "src/growing.ts",
      expect.objectContaining({ size: 20 }),
    );
  });

  it("keeps a new change received while a missing-file check is in flight", async () => {
    await startSourceWatcher(context);
    const [source] = mocks.watchers;
    source.emit("ready");
    let finish!: (value: undefined) => void;
    mocks.stat.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    source.emit("change", "/workspace/src/file.ts");
    await vi.advanceTimersByTimeAsync(100);
    source.emit("change", "/workspace/src/file.ts");
    finish(undefined);
    await Promise.resolve();
    await vi.advanceTimersByTimeAsync(500);
    expect(mocks.queue).toHaveBeenCalledWith("src/file.ts", stats);
  });

  it("cancels pending stability checks on disposal", async () => {
    await startSourceWatcher(context);
    const [source] = mocks.watchers;
    source.emit("ready");
    source.emit("change", "/workspace/src/file.ts");
    subscriptions.pop()?.dispose();
    await vi.advanceTimersByTimeAsync(1000);
    expect(mocks.queue).not.toHaveBeenCalled();
    expect(mocks.stat).not.toHaveBeenCalled();
  });

  it("reports stat failures through watcher status", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    await startSourceWatcher(context);
    const [source] = mocks.watchers;
    source.emit("ready");
    mocks.stat.mockRejectedValueOnce(new Error("stat failed"));
    source.emit("change", "/workspace/src/old.ts");
    await vi.advanceTimersByTimeAsync(100);
    expect(log).toHaveBeenCalledWith(
      "Watcher error:",
      expect.objectContaining({ message: "stat failed" }),
    );
  });
});
