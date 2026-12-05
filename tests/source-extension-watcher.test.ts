import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  files: [] as Array<{ fsPath: string }>,
  listeners: new Map<string, (...args: unknown[]) => void>(),
  queuedExtensions: [] as boolean[],
  extensionProbe: undefined as ((filePath?: string) => boolean) | undefined,
  folder: { uri: { fsPath: "/workspace" } },
  settings: {
    get: vi.fn((key: string, fallback?: unknown) =>
      key === "sourceRoots" ? ["src"] : fallback,
    ),
    inspect: vi.fn(() => undefined),
    update: vi.fn(async () => undefined),
  },
}));

vi.mock("vscode", () => ({
  workspace: {
    workspaceFolders: [state.folder],
    getWorkspaceFolder: vi.fn(() => state.folder),
    getConfiguration: vi.fn(() => state.settings),
    findFiles: vi.fn(async () => state.files),
  },
  window: { activeTextEditor: undefined },
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  ConfigurationTarget: {
    Workspace: "workspace",
    WorkspaceFolder: "workspaceFolder",
  },
  RelativePattern: class {
    constructor(
      readonly base: unknown,
      readonly pattern: string,
    ) {}
  },
  EventEmitter: class {
    fire(): void {}
  },
}));

vi.mock("../src/fileSync/fileWatchers", () => ({
  isWatchedFile: (filePath: string) =>
    state.extensionProbe?.(filePath) ?? /\.tsx?$/i.test(filePath),
  shouldIgnorePath: vi.fn(() => false),
}));

vi.mock("../src/fileSync/scheduling", () => ({
  queueWatchedFile: vi.fn(() => {
    state.queuedExtensions.push(state.extensionProbe?.() ?? false);
  }),
  queueFileEvent: vi.fn(),
  shutdownScheduling: vi.fn(),
  initialize: vi.fn(),
  scheduleCleanup: vi.fn(),
}));

import {
  SOURCE_FILE_EXTENSIONS,
  setDetectedSourceConfiguration,
} from "../src/config";
import { registerWatcherListeners } from "../src/fileSync/fileWatchers/srcWatcher";

describe("source extension watcher", () => {
  beforeEach(() => {
    state.files = [
      { fsPath: "/workspace/src/component.ts" },
      { fsPath: "/workspace/src/view.js" },
    ];
    state.listeners.clear();
    state.queuedExtensions.length = 0;
    state.extensionProbe = (filePath) =>
      filePath
        ? SOURCE_FILE_EXTENSIONS.has(filePath.slice(filePath.lastIndexOf(".")))
        : SOURCE_FILE_EXTENSIONS.has(".js");
    setDetectedSourceConfiguration(
      ["typescript"],
      [".ts", ".tsx"],
      [".test.ts", ".d.ts"],
    );
  });

  it("refreshes detected extensions before queuing a newly added source file", async () => {
    const watcher = {
      on(event: string, listener: (...args: unknown[]) => void) {
        state.listeners.set(event, listener);
        return watcher;
      },
    };
    registerWatcherListeners(watcher as never);

    state.listeners.get("add")?.("/workspace/src/view.js", {});

    await vi.waitFor(() => {
      expect(state.queuedExtensions).toEqual([true]);
    });
    expect(SOURCE_FILE_EXTENSIONS).toEqual(
      new Set([".ts", ".tsx", ".js", ".jsx"]),
    );
  });
});
