import { EventEmitter } from "node:events";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  watchers: [] as Array<{
    emit: (name: string, ...args: unknown[]) => boolean;
    options: { awaitWriteFinish: boolean };
    close: ReturnType<typeof vi.fn>;
  }>,
  root: "/workspace",
  stability: 500,
  poll: 100,
  detect: vi.fn(),
  watched: vi.fn(),
  suppressed: vi.fn(),
  queue: vi.fn(),
  queueWatched: vi.fn(),
  cleanup: vi.fn(),
  shutdown: vi.fn(),
  stat: vi.fn(),
  reloadKinds: vi.fn(),
  refreshLenses: vi.fn(),
  executeCommand: vi.fn(),
  showErrorMessage: vi.fn(),
  cancelWrite: vi.fn(),
  scanTemplates: vi.fn(),
  initializeTemplates: vi.fn(),
  stats: { isFile: () => true, isDirectory: () => true },
}));

vi.mock("vscode", () => ({
  Disposable: class {
    constructor(private callback: () => void) {}
    dispose() {
      this.callback();
    }
  },
  window: {
    showErrorMessage: mocks.showErrorMessage,
    showInformationMessage: vi.fn(),
  },
  commands: { executeCommand: mocks.executeCommand },
}));
vi.mock("chokidar", () => ({
  default: {
    watch: vi.fn((_paths, options) => {
      const watcher = Object.assign(new EventEmitter(), {
        options: Object.freeze(options),
        close: vi.fn(async () => undefined),
        unwatch: vi.fn(),
        add: vi.fn(),
      });
      mocks.watchers.push(watcher);
      return watcher;
    }),
  },
}));
vi.mock("../src/config", () => ({
  get projectRoot() {
    return mocks.root;
  },
  get srcRoots() {
    return [`${mocks.root}/src`];
  },
  get docRoot() {
    return `${mocks.root}/docs`;
  },
  get templateRoot() {
    return `${mocks.root}/templates`;
  },
  get WRITE_STABILITY_MS() {
    return mocks.stability;
  },
  get WRITE_POLL_INTERVAL_MS() {
    return mocks.poll;
  },
  detectSourceConfig: mocks.detect,
  persistDetectedSourceExtensions: vi.fn(async () => undefined),
  setDetectedSourceConfig: vi.fn(),
  reloadComponentKinds: mocks.reloadKinds,
}));
vi.mock("../src/fileSync/paths", () => ({
  getRelPath: (_root: string, path: string) =>
    path.slice(mocks.root.length + 1),
  toRelPath: (path: string) => path.slice(mocks.root.length + 1),
  getBaseName: (file: string, suffix?: string) => path.basename(file, suffix),
  getDirName: (file: string) => path.dirname(file),
  getExt: (file: string) => path.extname(file),
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  isWatchedFile: mocks.watched,
  shouldIgnorePath: vi.fn(),
}));
vi.mock("../src/fileSync/scheduling", () => ({
  queueFileEvent: mocks.queue,
  queueWatchedFile: mocks.queueWatched,
  scheduleCleanup: mocks.cleanup,
  shutdownScheduling: mocks.shutdown,
  initialize: vi.fn(async () => undefined),
  isSuppressedWrite: mocks.suppressed,
}));
vi.mock("../src/fileSync/fileSystem", () => ({ fsStat: mocks.stat }));
vi.mock("../src/fileSync/fileWatchers/writeStability", () => ({
  WriteStability: class {
    constructor(
      private onStable: (
        event: "add" | "change",
        path: string,
        stats: typeof mocks.stats,
      ) => void,
    ) {}
    queue(event: "add" | "change", path: string) {
      this.onStable(event, path, mocks.stats);
    }
    cancel() {
      return mocks.cancelWrite();
    }
    clear() {}
  },
}));
vi.mock("../src/editorFeatures", () => ({
  refreshHeaderCodeLenses: mocks.refreshLenses,
}));
vi.mock("../src/fileSync/markdown", () => ({
  isTemplateFile: (file: string) => file.startsWith(`${mocks.root}/templates/`),
  refreshDocRootIndexes: vi.fn(async () => undefined),
}));
vi.mock("../src/fileSync/templateFiles", async (importOriginal) => ({
  ...await importOriginal<typeof import("../src/fileSync/templateFiles")>(),
  scanTemplateFilesAsync: mocks.scanTemplates,
}));
vi.mock("../src/commands/defaultTemplates", () => ({
  initializeDefaultTemplates: mocks.initializeTemplates,
}));

import {
  getSourceWatcherStatus,
  onDidChangeSourceWatcherStatus,
  reconfigureSourceWatcher,
  setSourceWatcherPaused,
  startSourceWatcher,
} from "../src/fileSync/fileWatchers/srcWatcher";
import {
  startDocWatcher,
  getDocWatcherStatus,
  onDidChangeDocWatcherStatus,
  setDocWatcherPaused,
  reconfigureDocWatcher,
} from "../src/fileSync/fileWatchers/docWatcher";
import { refreshDocRootIndexes } from "../src/fileSync/markdown";
import * as frameworks from "../src/config/frameworks";

describe("watcher controls", () => {
  const subscriptions: vscode.Disposable[] = [];
  const context = {
    subscriptions,
    extensionUri: { fsPath: "/extension" },
  } as vscode.ExtensionContext;
  const stats = mocks.stats;

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.watchers.length = 0;
    mocks.root = "/workspace";
    mocks.stability = 500;
    mocks.poll = 100;
    mocks.watched.mockReturnValue(true);
    mocks.suppressed.mockReturnValue(false);
    mocks.stat.mockResolvedValue(stats);
    mocks.executeCommand.mockResolvedValue(0);
    mocks.cancelWrite.mockReturnValue(false);
    mocks.scanTemplates.mockResolvedValue(new Map([["component", "component.md"]]));
    mocks.initializeTemplates.mockResolvedValue(undefined);
    mocks.detect.mockResolvedValue({
      detectedSourceFileExtensions: [],
      languages: [],
      sourceFileExtensions: [],
      ignoreFileExtensions: [],
    });
    vi.spyOn(console, "log").mockImplementation(() => undefined);
  });

  afterEach(() => {
    for (const subscription of subscriptions.splice(0)) subscription.dispose();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("reports documentation watcher status transitions immediately", () => {
    const listener = vi.fn();
    const unsubscribe = onDidChangeDocWatcherStatus(listener);
    try {
      startDocWatcher(context);
      expect(listener).toHaveBeenLastCalledWith({ status: "starting", error: undefined });
      mocks.watchers[0].emit("ready");
      expect(listener).toHaveBeenLastCalledWith({ status: "watching", error: undefined });
      mocks.watchers[0].emit("error", new Error("Watcher failed"));
      expect(listener).toHaveBeenLastCalledWith({ status: "error", error: "Error: Watcher failed" });
      subscriptions.pop()?.dispose();
      expect(listener).toHaveBeenLastCalledWith({ status: "stopped", error: undefined });
    } finally {
      unsubscribe();
    }
  });

  it("reports source watcher status transitions immediately", async () => {
    const listener = vi.fn();
    const unsubscribe = onDidChangeSourceWatcherStatus(listener);
    try {
      await startSourceWatcher(context);
      expect(listener).toHaveBeenLastCalledWith({ status: "starting", error: undefined });
      mocks.watchers[0].emit("ready");
      expect(listener).toHaveBeenLastCalledWith({ status: "watching", error: undefined });
      await setSourceWatcherPaused(true);
      expect(listener).toHaveBeenLastCalledWith({ status: "paused", error: undefined });
      await setSourceWatcherPaused(false);
      expect(listener).toHaveBeenLastCalledWith({ status: "watching", error: undefined });
      mocks.watchers[0].emit("error", new Error("Watcher failed"));
      expect(listener).toHaveBeenLastCalledWith({ status: "error", error: "Error: Watcher failed" });
      subscriptions.pop()?.dispose();
      expect(listener).toHaveBeenLastCalledWith({ status: "stopped", error: undefined });
    } finally {
      unsubscribe();
    }
  });

  it("buffers changes and deletions while existing queued work can continue", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("change", "/workspace/src/before.ts", stats);
    expect(mocks.queue).toHaveBeenCalledTimes(1);

    await setSourceWatcherPaused(true);
    expect(getSourceWatcherStatus().status).toBe("paused");
    watcher.emit("change", "/workspace/src/a.ts", stats);
    watcher.emit("unlink", "/workspace/src/b.ts");
    watcher.emit("addDir", "/workspace/src/new", stats);
    expect(mocks.queue).toHaveBeenCalledTimes(1);
    expect(mocks.cleanup).not.toHaveBeenCalled();

    await setSourceWatcherPaused(false);
    expect(getSourceWatcherStatus().status).toBe("watching");
    expect(mocks.queue).toHaveBeenCalledWith("src/a.ts", stats);
    expect(mocks.cleanup).toHaveBeenCalledWith("src/b.ts", "file");
    expect(mocks.queue).toHaveBeenCalledWith("src/new", stats);
    expect(mocks.queue.mock.invocationCallOrder[1]).toBeLessThan(
      mocks.cleanup.mock.invocationCallOrder[0],
    );
    expect(mocks.cleanup.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.queue.mock.invocationCallOrder[2],
    );
  });

  it("resyncs when a source-root manifest changes and buffers changes while paused", async () => {
    const invalidate = vi.spyOn(frameworks, "invalidateFrameworkManifest");
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("change", "/workspace/package.json", stats);
    expect(invalidate).toHaveBeenCalledWith("/workspace/package.json");
    await vi.waitFor(() =>
      expect(mocks.executeCommand).toHaveBeenCalledWith(
        "source-doc-watcher.syncAll",
      ),
    );
    mocks.executeCommand.mockClear();
    await setSourceWatcherPaused(true);
    watcher.emit("change", "/workspace/src/package.json", stats);
    expect(invalidate).toHaveBeenCalledWith("/workspace/src/package.json");
    expect(mocks.executeCommand).not.toHaveBeenCalled();
    await setSourceWatcherPaused(false);
    expect(mocks.executeCommand).toHaveBeenCalledWith(
      "source-doc-watcher.syncAll",
    );
  });

  it("buffers events arriving during resume and retains failed events for retry", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setSourceWatcherPaused(true);
    mocks.watched.mockReturnValue(false);
    mocks.detect.mockRejectedValueOnce(new Error("detection failed"));
    watcher.emit("add", "/workspace/src/new.js", stats);
    await expect(setSourceWatcherPaused(false)).rejects.toThrow(
      "detection failed",
    );
    expect(getSourceWatcherStatus().status).toBe("paused");

    let finish!: (value: object) => void;
    mocks.detect.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    const resume = setSourceWatcherPaused(false);
    await expect(setSourceWatcherPaused(false)).rejects.toThrow(
      "already resuming",
    );
    await vi.waitFor(() => expect(mocks.detect).toHaveBeenCalledTimes(3));
    mocks.watched.mockReturnValue(true);
    watcher.emit("unlink", "/workspace/src/removed.ts");
    expect(mocks.cleanup).not.toHaveBeenCalled();
    finish({
      detectedSourceFileExtensions: [],
      languages: [],
      sourceFileExtensions: [],
      ignoreFileExtensions: [],
    });
    await resume;
    expect(mocks.queueWatched).toHaveBeenCalledWith(
      "/workspace/src/new.js",
      stats,
      true,
    );
    expect(mocks.cleanup).toHaveBeenCalledWith("src/removed.ts", "file");
  });

  it("skips stale additions and changes for files deleted during the pause", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setSourceWatcherPaused(true);
    watcher.emit("change", "/workspace/src/gone.ts", stats);
    watcher.emit("unlink", "/workspace/src/gone.ts");
    mocks.stat.mockResolvedValue(undefined);
    await setSourceWatcherPaused(false);
    expect(mocks.queue).not.toHaveBeenCalled();
    expect(mocks.cleanup).toHaveBeenCalledWith("src/gone.ts", "file");
  });

  it("does not buffer internal writes", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setSourceWatcherPaused(true);
    mocks.suppressed.mockReturnValue(true);
    watcher.emit("change", "/workspace/src/internal.ts", stats);
    mocks.suppressed.mockReturnValue(false);
    await setSourceWatcherPaused(false);
    expect(mocks.queue).not.toHaveBeenCalled();
  });

  it("does not replay a file event for a path now occupied by a directory", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setSourceWatcherPaused(true);
    watcher.emit("change", "/workspace/src/replaced.ts", stats);
    mocks.stat.mockResolvedValue({
      isFile: () => false,
      isDirectory: () => true,
    });
    await setSourceWatcherPaused(false);
    expect(mocks.queue).not.toHaveBeenCalled();
  });

  it("does not apply buffered changes to a different workspace", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setSourceWatcherPaused(true);
    watcher.emit("unlink", "/workspace/src/a.ts");
    mocks.root = "/other";
    await reconfigureSourceWatcher();
    await expect(setSourceWatcherPaused(false)).rejects.toThrow(
      "Switch back to /workspace",
    );
    expect(mocks.cleanup).not.toHaveBeenCalled();
    mocks.root = "/workspace";
    await reconfigureSourceWatcher();
    await setSourceWatcherPaused(false);
    expect(mocks.cleanup).toHaveBeenCalledWith("src/a.ts", "file");
  });

  it("keeps a buffered event if the workspace changes during its stat", async () => {
    await startSourceWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setSourceWatcherPaused(true);
    watcher.emit("change", "/workspace/src/a.ts", stats);
    let finish!: (value: typeof stats) => void;
    mocks.stat.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    const resume = setSourceWatcherPaused(false);
    mocks.root = "/other";
    finish(stats);
    await expect(resume).rejects.toThrow("Switch back to /workspace");
    expect(mocks.queue).not.toHaveBeenCalled();
    mocks.root = "/workspace";
    await setSourceWatcherPaused(false);
    expect(mocks.queue).toHaveBeenCalledWith("src/a.ts", stats);
  });

  it("starts both watchers with live write stability and preserves pause state", async () => {
    await startSourceWatcher(context);
    startDocWatcher(context);
    const [source, docs] = mocks.watchers;
    source.emit("ready");
    await setSourceWatcherPaused(true);
    expect(source.options.awaitWriteFinish).toBe(false);
    expect(docs.options.awaitWriteFinish).toBe(false);
    expect(source.close).not.toHaveBeenCalled();
    expect(docs.close).not.toHaveBeenCalled();
    expect(getSourceWatcherStatus().status).toBe("paused");
  });

  it("pauses documentation events independently and replays template and markdown changes", async () => {
    await startSourceWatcher(context);
    startDocWatcher(context);
    const [source, docs] = mocks.watchers;
    source.emit("ready");
    expect(getDocWatcherStatus().status).toBe("starting");
    docs.emit("ready");
    await setDocWatcherPaused(true);
    docs.emit("change", "/workspace/docs/a.md");
    docs.emit("change", "/workspace/templates/component.md");
    docs.emit("change", "/workspace/docs/image.png");
    source.emit("change", "/workspace/src/a.ts", stats);
    expect(getDocWatcherStatus().status).toBe("paused");
    expect(getSourceWatcherStatus().status).toBe("watching");
    expect(mocks.queue).toHaveBeenCalledOnce();
    expect(mocks.refreshLenses).not.toHaveBeenCalled();
    expect(mocks.reloadKinds).not.toHaveBeenCalled();
    await setDocWatcherPaused(false);
    expect(getDocWatcherStatus().status).toBe("watching");
    expect(mocks.refreshLenses).toHaveBeenCalledOnce();
    expect(mocks.reloadKinds).toHaveBeenCalledOnce();
    expect(mocks.executeCommand).toHaveBeenCalledWith(
      "source-doc-watcher.syncComponentDocumentation",
      "component",
    );
    await setSourceWatcherPaused(true);
    docs.emit("change", "/workspace/docs/b.md");
    source.emit("change", "/workspace/src/b.ts", stats);
    expect(mocks.refreshLenses).toHaveBeenCalledTimes(2);
    expect(mocks.queue).toHaveBeenCalledOnce();
    expect(getDocWatcherStatus().status).toBe("watching");
  });

  it("refreshes root indexes when documentation Markdown files are added or removed", async () => {
    mocks.stability = 0;
    startDocWatcher(context);
    const docs = mocks.watchers[0];
    docs.emit("ready");
    const initialCalls = vi.mocked(refreshDocRootIndexes).mock.calls
      .length;

    docs.emit("add", "/workspace/docs/src/new.md");
    docs.emit("unlink", "/workspace/docs/src/old.md");
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(
      vi.mocked(refreshDocRootIndexes).mock.calls.length,
    ).toBeGreaterThan(initialCalls);
  });

  it("syncs templates added after the initial scan, including atomic replacements", async () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("add", "/workspace/templates/component.md");
    expect(mocks.executeCommand).not.toHaveBeenCalled();
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    watcher.emit("add", "/workspace/templates/component.md");
    expect(mocks.executeCommand).toHaveBeenCalledWith(
      "source-doc-watcher.syncComponentDocumentation",
      "component",
    );
  });

  it("restores defaults after the last template or template directory is removed", async () => {
    vi.useFakeTimers();
    mocks.scanTemplates.mockRejectedValueOnce(
      Object.assign(new Error("Missing directory"), { code: "ENOENT" }),
    );
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    await vi.advanceTimersByTimeAsync(mocks.stability);

    expect(mocks.scanTemplates).toHaveBeenCalledWith("/workspace/templates");
    expect(mocks.initializeTemplates).toHaveBeenCalledWith(
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.reloadKinds).toHaveBeenCalledTimes(2);
  });

  it("does not restore defaults if another template exists or a replacement appears", async () => {
    vi.useFakeTimers();
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    watcher.emit("add", "/workspace/templates/component.md");
    await vi.advanceTimersByTimeAsync(mocks.stability);
    expect(mocks.initializeTemplates).not.toHaveBeenCalled();
  });

  it("waits until the watcher resumes before restoring templates", async () => {
    vi.useFakeTimers();
    mocks.scanTemplates.mockResolvedValue(new Map());
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    await setDocWatcherPaused(true);
    await vi.advanceTimersByTimeAsync(mocks.stability);
    expect(mocks.scanTemplates).not.toHaveBeenCalled();
    await setDocWatcherPaused(false);
    await vi.advanceTimersByTimeAsync(mocks.stability);
    expect(mocks.initializeTemplates).toHaveBeenCalledOnce();
  });

  it("waits if the watcher pauses during the template scan", async () => {
    vi.useFakeTimers();
    let finish!: (templates: Map<string, string>) => void;
    mocks.scanTemplates.mockImplementationOnce(
      () => new Promise((resolve) => { finish = resolve; }),
    );
    mocks.scanTemplates.mockResolvedValue(new Map());
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    await vi.advanceTimersByTimeAsync(mocks.stability);
    await setDocWatcherPaused(true);
    finish(new Map());
    await Promise.resolve();
    expect(mocks.initializeTemplates).not.toHaveBeenCalled();
    await setDocWatcherPaused(false);
    await vi.advanceTimersByTimeAsync(mocks.stability);
    expect(mocks.initializeTemplates).toHaveBeenCalledOnce();
  });

  it("checks for missing templates even when a pending write is canceled", async () => {
    vi.useFakeTimers();
    mocks.cancelWrite.mockReturnValue(true);
    mocks.scanTemplates.mockResolvedValue(new Map());
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    await vi.advanceTimersByTimeAsync(mocks.stability);
    expect(mocks.initializeTemplates).toHaveBeenCalledOnce();
  });

  it("reports errors when automatic template recovery fails", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.scanTemplates.mockResolvedValue(new Map());
    mocks.initializeTemplates.mockRejectedValue(new Error("Copy failed"));
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("unlink", "/workspace/templates/component.md");
    await vi.advanceTimersByTimeAsync(mocks.stability);
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      "Failed to restore default templates: Copy failed",
    );
  });

  it("syncs documents when a template in a framework folder changes", () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    watcher.emit("change", "/workspace/templates/react-native/button.md");
    expect(mocks.reloadKinds).toHaveBeenCalledOnce();
    expect(mocks.executeCommand).toHaveBeenCalledWith(
      "source-doc-watcher.syncComponentDocumentation",
      "button",
    );
  });

  it("resyncs on shared fragment changes and reports removal", () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("add", "/workspace/templates/_fragments/universal.md");
    expect(mocks.executeCommand).not.toHaveBeenCalled();
    watcher.emit("ready");
    watcher.emit("change", "/workspace/templates/_fragments/universal.md");
    mocks.cancelWrite.mockReturnValue(true);
    watcher.emit("unlink", "/workspace/templates/_fragments/react.md");
    expect(mocks.executeCommand).toHaveBeenCalledOnce();
    expect(mocks.executeCommand).toHaveBeenCalledWith(
      "source-doc-watcher.syncAll",
    );
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      "Shared template was removed: /workspace/templates/_fragments/react.md",
    );
  });

  it("retains documentation changes if resume fails and catches up on retry", async () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setDocWatcherPaused(true);
    watcher.emit("change", "/workspace/templates/component.md");
    mocks.stat.mockRejectedValueOnce(new Error("stat failed"));
    await expect(setDocWatcherPaused(false)).rejects.toThrow(
      "stat failed",
    );
    expect(getDocWatcherStatus().status).toBe("paused");
    expect(mocks.executeCommand).not.toHaveBeenCalled();
    await setDocWatcherPaused(false);
    expect(mocks.executeCommand).toHaveBeenCalledOnce();
  });

  it("buffers documentation events arriving while a resume is in progress", async () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setDocWatcherPaused(true);
    watcher.emit("change", "/workspace/templates/component.md");
    let finish!: (value: typeof stats) => void;
    mocks.stat.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    const resume = setDocWatcherPaused(false);
    await expect(setDocWatcherPaused(false)).rejects.toThrow(
      "already resuming",
    );
    watcher.emit("change", "/workspace/docs/a.md");
    expect(mocks.refreshLenses).not.toHaveBeenCalled();
    finish(stats);
    await resume;
    expect(mocks.executeCommand).toHaveBeenCalledOnce();
    expect(mocks.refreshLenses).toHaveBeenCalledOnce();
  });

  it("does not sync a deleted template when replaying its change", async () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setDocWatcherPaused(true);
    watcher.emit("change", "/workspace/templates/component.md");
    watcher.emit("unlink", "/workspace/templates/component.md");
    mocks.stat.mockResolvedValue(undefined);
    await setDocWatcherPaused(false);
    expect(mocks.reloadKinds).toHaveBeenCalled();
    expect(mocks.executeCommand).not.toHaveBeenCalled();
  });

  it("waits for the original workspace before replaying documentation events", async () => {
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("ready");
    await setDocWatcherPaused(true);
    watcher.emit("change", "/workspace/docs/a.md");
    mocks.root = "/other";
    await reconfigureDocWatcher();
    await expect(setDocWatcherPaused(false)).rejects.toThrow(
      "Switch back to /workspace",
    );
    expect(mocks.refreshLenses).not.toHaveBeenCalled();
    mocks.root = "/workspace";
    await reconfigureDocWatcher();
    await setDocWatcherPaused(false);
    expect(mocks.refreshLenses).toHaveBeenCalledOnce();
  });

  it("reports documentation watcher errors and stops on disposal", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    startDocWatcher(context);
    const watcher = mocks.watchers[0];
    watcher.emit("error", new Error("failed"));
    expect(getDocWatcherStatus()).toEqual({
      status: "error",
      error: "Error: failed",
    });
    subscriptions.pop()?.dispose();
    expect(getDocWatcherStatus().status).toBe("stopped");
    expect(log).toHaveBeenCalled();
  });
});
