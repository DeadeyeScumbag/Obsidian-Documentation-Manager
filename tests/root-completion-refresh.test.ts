import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import YAML from "yaml";
import { readDocPropDefinitions } from "../src/views/documentPropertyMetadata";

const mocks = vi.hoisted(() => ({
  bugRefresh: vi.fn(async (..._args: unknown[]): Promise<import("../src/views/bugDashboard").BugDashboardReport> =>
    ({ bugs: [], label: "bug", stale: false })),
  editor: {
    document: {
      uri: { scheme: "file", fsPath: "/workspace/admin/src/file.ts" },
      languageId: "typescript",
    },
  },
  editorActive: true,
  onEditorChange: undefined as (() => void) | undefined,
  activeTabInput: undefined as unknown,
  activeViewColumn: undefined as number | undefined,
  onTabChange: undefined as (() => void) | undefined,
  onTabGroupChange: undefined as (() => void) | undefined,
  onFileChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onVaultChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onManifestChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onSourceChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onSave: undefined as
    | ((document: { uri: { scheme: string; fsPath: string } }) => void)
    | undefined,
  onDispose: undefined as (() => void) | undefined,
  onSyncChange: undefined as (() => void) | undefined,
  onDocumentationWatcherChange: undefined as ((status: PanelState["documentationWatcher"]) => void) | undefined,
  onSourceWatcherChange: undefined as ((status: PanelState["watcher"]) => void) | undefined,
  onMessage: undefined as
    | ((message: { type: string; [key: string]: unknown }) => void)
    | undefined,
  onSessionsChange: undefined as (() => void) | undefined,
  currentFile: undefined as string | undefined,
  pendingFiles: [] as string[],
  activeFileEvents: false,
  readRoot: vi.fn(),
  refreshRoot: vi.fn(),
  readFile: vi.fn(),
  readdir: vi.fn(),
  stat: vi.fn(async (_filePath?: string): Promise<{
    mtimeMs: number;
    ctimeMs?: number;
    size: number;
    isFile?: () => boolean;
  }> => ({ mtimeMs: 1, size: 1, isFile: () => true })),
  findFiles: vi.fn(async () => []),
  findVaultRoot: vi.fn(async (): Promise<string | undefined> => undefined),
  auditCurrentDocument: vi.fn(() => ({
    score: 100,
    pairedDocument: true,
    checks: [],
    findings: [] as import("../src/fileSync/markdown/documentationHealth").DocumentationHealthFinding[],
  })),
  auditProjectHealth: vi.fn(
    async (_signal?: AbortSignal): Promise<
      import("../src/fileSync/markdown/documentationHealth").ProjectHealthReport
    > => ({ score: undefined, sourceCount: 0, files: [] }),
  ),
  invalidateProjectSource: vi.fn(),
  invalidateProjectLinks: vi.fn(),
  projectVaultRoot: undefined as string | undefined,
  sourceRoots: [] as string[],
  lstat: vi.fn(),
  openTextDocument: vi.fn(),
  showTextDocument: vi.fn(),
  showWarningMessage: vi.fn(),
  applyEdit: vi.fn(),
  getAccount: vi.fn(),
  countCompletion: vi.fn((md: string) =>
    md.includes("- [x]")
      ? { checked: 1, total: 1, percent: 100 }
      : { checked: 0, total: 1, percent: 0 },
  ),
  watcherDispose: vi.fn(),
  watcherRoots: vi.fn(),
  customDefaults: {} as Record<
    string,
    string | number | boolean | (string | number)[]
  >,
  definitions: {} as Record<
    string,
    { type: string; default: string | number; validValues: (string | number)[] }
  >,
  updateFile: vi.fn(),
  updateComponentTemplate: vi.fn(),
  componentKinds: new Set<string>(),
  setWatcherPaused: vi.fn(),
  setDocumentationWatcherPaused: vi.fn(),
  folder: undefined as { uri: { fsPath: string } } | undefined,
  executeCommand: vi.fn(async (..._args: unknown[]) => true),
  openExternal: vi.fn(async () => true),
  updateConfiguration: vi.fn(),
  syncFileDocumentation: vi.fn(),
  restoreDocument: vi.fn(),
  syncAllDocumentation: vi.fn(),
  prepareHealthFinding: vi.fn(),
  saveHealthIssueEdit: vi.fn(),
  healthEditorSave: undefined as ((content: string, panel: { active: boolean }) => Promise<void>) | undefined,
  healthEditorClose: undefined as (() => void) | undefined,
  healthEditor: { active: true, reveal: vi.fn() },
  createMissingHealthDocument: vi.fn(),
  inferComponentType: vi.fn(),
  isWatchedFile: vi.fn((_file: string) => true),
  shouldIgnorePath: vi.fn((_file: string) => false),
  configurationTarget: { Workspace: 2, WorkspaceFolder: 3 },
  dashboardCacheSeconds: undefined as number | undefined,
  bugCacheInterval: undefined as (() => number) | undefined,
  healthCacheInterval: undefined as (() => number) | undefined,
  healthStorageUri: undefined as unknown,
  projectReconcileDue: false,
  bugReconcileDue: false,
  clearProjectHealth: vi.fn(),
}));

vi.mock("../src/views/bugDashboard", () => ({
  BugDashboardCache: class {
    async refresh(...args: unknown[]) { return mocks.bugRefresh(...args); }
  },
  BugDashboardController: class {
    loading = false;
    pending = false;
    constructor(_storage?: unknown, interval?: () => number) {
      mocks.bugCacheInterval = interval;
    }
    needsReconciliation() { return mocks.bugReconcileDue; }
    private timer: ReturnType<typeof setTimeout> | undefined;
    private force = false;
    schedule(options: {
      root: string;
      sourceRoots: string[];
      documentationRoot: string;
      label: string;
      force: boolean;
      hasActiveFileEvents(): boolean;
      onReport(report: unknown): void;
      onError(error: unknown): void;
    }) {
      this.force ||= options.force;
      this.loading = true;
      this.pending = true;
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.timer = undefined;
        if (options.hasActiveFileEvents()) return;
        this.pending = false;
        void mocks.bugRefresh(
          options.root,
          options.sourceRoots,
          options.documentationRoot,
          options.label,
          this.force,
        ).then(
          (report: unknown) => {
            this.loading = false;
            options.onReport(report);
          },
          (error: unknown) => {
            this.loading = false;
            options.onError(error);
          },
        );
      }, 150);
    }
    invalidate() {
      this.pending = true;
      this.cancelTimer();
    }
    cancelTimer() {
      if (this.timer) clearTimeout(this.timer);
      this.timer = undefined;
    }
    dispose() {
      this.loading = false;
      this.pending = false;
      this.cancelTimer();
    }
  },
}));

vi.mock("../src/views/healthFindingEditor", () => ({
  prepareHealthFinding: mocks.prepareHealthFinding,
}));
vi.mock("../src/views/restoreDocument", () => ({
  restoreDoc: mocks.restoreDocument,
}));
vi.mock("../src/views/createMissingHealthDocument", () => ({
  createMissingHealthDoc: mocks.createMissingHealthDocument,
}));
vi.mock("../src/views/healthIssueEdits", () => ({
  saveHealthIssueEdit: mocks.saveHealthIssueEdit,
}));
vi.mock("../src/views/healthIssueEditorPanel", () => ({
  openHealthIssueEditorPanel: (_uri: unknown, _prepared: unknown, onSave: typeof mocks.healthEditorSave, onClose: typeof mocks.healthEditorClose) => {
    mocks.healthEditorSave = onSave;
    mocks.healthEditorClose = onClose;
    return mocks.healthEditor;
  },
}));
vi.mock("../src/fileSync/tsParsing/componentInference", () => ({
  inferComponentType: mocks.inferComponentType,
}));
vi.mock("../src/commands/docSync", () => ({
  syncFileDoc: mocks.syncFileDocumentation,
  syncAllDoc: mocks.syncAllDocumentation,
}));
vi.mock("../src/commands/documentationHealth", () => ({
  auditCurrentDoc: mocks.auditCurrentDocument,
  ProjectHealthCache: class {
    constructor(_storage?: unknown, _version?: string, _vault?: unknown, interval?: () => number, storageUri?: unknown) {
      mocks.healthCacheInterval = interval;
      mocks.healthStorageUri = storageUri;
    }
    get vaultRoot() {
      return mocks.projectVaultRoot;
    }
    audit = mocks.auditProjectHealth;
    invalidateSource = mocks.invalidateProjectSource;
    invalidateLinks = mocks.invalidateProjectLinks;
    clear = vi.fn();
  },
  ProjectHealthController: class {
    loading = false;
    pending = false;
    private timer: ReturnType<typeof setTimeout> | undefined;
    private abortController: AbortController | undefined;
    private cache = {
      audit: mocks.auditProjectHealth,
      invalidateSource: mocks.invalidateProjectSource,
      invalidateLinks: mocks.invalidateProjectLinks,
      clear: mocks.clearProjectHealth,
    };
    get vaultRoot() { return mocks.projectVaultRoot; }
    needsReconciliation() { return mocks.projectReconcileDue; }
    invalidateSource(target: string) { this.cache.invalidateSource(target); }
    invalidateLinks(target: string) { this.cache.invalidateLinks(target); }
    clear() { this.cache.clear(); }
    schedule(
      _revision: number,
      hasActiveFileEvents: () => boolean,
      onReport: (report: unknown) => void,
      onError: (error: unknown) => void,
    ) {
      this.loading = true;
      this.pending = true;
      this.cancelTimer();
      if (hasActiveFileEvents()) return;
      this.timer = setTimeout(() => {
        this.timer = undefined;
        if (hasActiveFileEvents()) return;
        this.pending = false;
        const controller = new AbortController();
        this.abortController = controller;
        void this.cache.audit(controller.signal).then(
          (report: unknown) => { this.loading = false; onReport(report); },
          (error: unknown) => { this.loading = false; onError(error); },
        );
      }, 150);
    }
    cancelTimer() { if (this.timer) clearTimeout(this.timer); this.timer = undefined; }
    abort() { this.abortController?.abort(); }
    dispose() { this.pending = false; this.loading = false; this.cancelTimer(); }
  },
}));
vi.mock(
  "../src/fileSync/markdown/obsidianLinkUpdates",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("../src/fileSync/markdown/obsidianLinkUpdates")
    >()),
    findVaultRoot: mocks.findVaultRoot,
  }),
);

vi.mock("vscode", () => {
  class Disposable {
    constructor(private callback: () => void = () => undefined) {}
    dispose() {
      this.callback();
    }
    static from(...items: Disposable[]) {
      return new Disposable(() => items.forEach((item) => item.dispose()));
    }
  }
  return {
    Disposable,
    TabInputCustom: class {
      constructor(public uri: { scheme: string; fsPath: string }, public viewType: string) {}
    },
    TabInputText: class {
      constructor(public uri: { scheme: string; fsPath: string }) {}
    },
    TabInputWebview: class {
      constructor(public viewType: string) {}
    },
    ConfigurationTarget: mocks.configurationTarget,
    commands: { executeCommand: mocks.executeCommand },
    RelativePattern: class {
      constructor(
        public base: string,
        public pattern: string,
      ) {}
    },
    Uri: {
      joinPath: () => "resource",
      file: (fsPath: string) => ({ scheme: "file", fsPath }),
      parse: (value: string) => value,
    },
    env: { openExternal: mocks.openExternal },
    Position: class {
      constructor(
        public line: number,
        public character: number,
      ) {}
    },
    Range: class {
      constructor(
        public startLine: number,
        public startCharacter: number,
        public endLine: number,
        public endCharacter: number,
      ) {}
    },
    WorkspaceEdit: class {
      replace = vi.fn();
    },
    authentication: {
      onDidChangeSessions: (callback: () => void) => {
        mocks.onSessionsChange = callback;
        return new Disposable();
      },
    },
    window: {
      get activeTextEditor() {
        return mocks.editorActive ? mocks.editor : undefined;
      },
      tabGroups: {
        activeTabGroup: {
          get viewColumn() {
            return mocks.activeViewColumn;
          },
          get activeTab() {
            return mocks.activeTabInput ? { input: mocks.activeTabInput } : undefined;
          },
        },
        onDidChangeTabs: (callback: () => void) => {
          mocks.onTabChange = callback;
          return new Disposable();
        },
        onDidChangeTabGroups: (callback: () => void) => {
          mocks.onTabGroupChange = callback;
          return new Disposable();
        },
      },
      showErrorMessage: vi.fn(),
      showWarningMessage: mocks.showWarningMessage,
      showTextDocument: mocks.showTextDocument,
      onDidChangeActiveTextEditor: (callback: () => void) => {
        mocks.onEditorChange = callback;
        return new Disposable();
      },
    },
    workspace: {
      textDocuments: [],
      getConfiguration: () => ({
        get: (key: string, fallback: unknown) =>
          key === "dashboardCacheRefreshSeconds" && mocks.dashboardCacheSeconds !== undefined
            ? mocks.dashboardCacheSeconds
            : fallback,
        inspect: () => undefined,
        update: mocks.updateConfiguration,
      }),
      workspaceFolders: [{ uri: { fsPath: "/workspace" } }],
      openTextDocument: mocks.openTextDocument,
      findFiles: mocks.findFiles,
      applyEdit: mocks.applyEdit,
      createFileSystemWatcher: (pattern: unknown) => {
        mocks.watcherRoots(pattern);
        return {
          onDidCreate: (callback: (uri: { fsPath: string }) => void) => {
            mocks.onFileChange = callback;
          },
          onDidChange: (callback: (uri: { fsPath: string }) => void) => {
            mocks.onFileChange = callback;
            if (
              typeof pattern === "object" &&
              pattern &&
              "pattern" in pattern &&
              pattern.pattern === "package.json"
            ) {
              mocks.onManifestChange = callback;
            } else if (
              typeof pattern === "object" &&
              pattern &&
              "base" in pattern &&
              mocks.sourceRoots.includes(String(pattern.base))
            ) {
              mocks.onSourceChange = callback;
            } else {
              mocks.onVaultChange = callback;
            }
          },
          onDidDelete: (callback: (uri: { fsPath: string }) => void) => {
            mocks.onFileChange = callback;
          },
          dispose: mocks.watcherDispose,
        };
      },
      onDidSaveTextDocument: (callback: typeof mocks.onSave) => {
        mocks.onSave = callback;
        return new Disposable(() => {
          mocks.onSave = undefined;
        });
      },
      onDidChangeConfiguration: () => new Disposable(),
    },
  };
});
vi.mock("node:fs/promises", () => ({
  default: { readFile: mocks.readFile, readdir: mocks.readdir, lstat: mocks.lstat, stat: mocks.stat },
}));
vi.mock("../src/config", () => ({
  COMPONENT_KINDS: mocks.componentKinds,
  get CUSTOM_DOC_PROPS() {
    return mocks.customDefaults;
  },
  CUSTOM_DOC_PROP_OPTIONS: {},
  get DOC_PROP_DEFINITIONS() {
    return mocks.definitions;
  },
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
  get srcRoots() {
    return mocks.sourceRoots;
  },
  SOURCE_FILE_EXTENSIONS: new Set([".ts", ".tsx", ".js", ".jsx"]),
  templateRoot: "/workspace/docs/templates",
  getActiveWorkspaceFolder: () => mocks.folder,
  getWorkspaceConfigTarget: () => mocks.configurationTarget.Workspace,
  requireActiveWorkspaceFolder: (message: string) => {
    if (!mocks.folder) throw new Error(message);
    return mocks.folder;
  },
  getSignedInAccountName: mocks.getAccount,
}));
vi.mock("../src/editorFeatures", () => ({
  getPairedMDPath: (document: { uri: { fsPath: string } }) =>
    document.uri.fsPath.includes("/admin/")
      ? "/workspace/docs/admin/file.md"
      : "/workspace/docs/mobile/file.md",
  getDocRootForSourceFile: (file: string) =>
    file.includes("/admin/")
      ? "/workspace/docs/admin"
      : "/workspace/docs/mobile",
  readCompletionStats: async () => ({ checked: 0, total: 1, percent: 0 }),
  countCompletionStats: mocks.countCompletion,
  getCompletionTasks: (md: string) =>
    md.split(/\r?\n/).flatMap((source, line) => {
      const match = /^\s*[-*+]\s+\[([ x])\](?:\s|$)/i.exec(source);
      return match
        ? [
            {
              line,
              source,
              checked: match[1].toLowerCase() === "x",
              label: source.slice(match[0].length),
              headings: [],
            },
          ]
        : [];
    }),
  removeCompletedTodoTasks: (md: string) => {
    if (!/^#+\s*to\s*do\s*$/im.test(md)) return md;
    const lines = md.split(/\r?\n/);
    const taskLines = lines
      .map((source, line) => ({ source, line }))
      .filter(({ source }) => /^\s*[-*+]\s+\[([ x])\](?:\s|$)/i.test(source));
    if (!taskLines.length || taskLines.some(({ source }) =>
      !/\[\s*[x]\s*\]/i.test(source))) return md;
    const completed = new Set(taskLines.map(({ line }) => line));
    const ending = md.match(/\r\n|\n|\r/)?.[0] ?? "\n";
    return lines.filter((_source, line) => !completed.has(line)).join(ending);
  },
  RootCompletionCache: class {
    constructor(private root: string) {}
    load() {
      return mocks.readRoot(this.root);
    }
    refresh(target: string) {
      return mocks.refreshRoot(this.root, target);
    }
  },
}));
vi.mock("../src/fileSync/fileSystem", () => ({ updateFile: mocks.updateFile }));
vi.mock("../src/fileSync/markdown", () => ({
  getCustomDocDefaults: () => mocks.customDefaults,
  getDefaultComponentType: () => "generic",
  updateComponentTemplate: mocks.updateComponentTemplate,
}));
vi.mock("../src/fileSync/paths", async () => {
  const { default: path } = await import("node:path");
  const { mapSourcePathToDocPath: mapSourcePathToDocumentationPath } = await import("../src/fileSync/paths/docRelative");
  return {
    getBaseName: path.basename,
    getExt: path.extname,
    getRelPath: path.relative,
    getDocRelativePath: (file: string) =>
      mapSourcePathToDocumentationPath(file, "/workspace", mocks.sourceRoots),
    repExt: (file: string, extension: string) =>
      file.slice(0, file.length - path.extname(file).length) + extension,
    joinPath: path.join,
    pathSep: path.sep,
    resInRoot: async (root: string, target: string) => path.join(root, target),
    isInsideRoot: (root: string, target: string) => {
      const relative = path.relative(root, target);
      return (
        relative === "" ||
        (!relative.startsWith("..") && !path.isAbsolute(relative))
      );
    },
  };
});
vi.mock("../src/fileSync/scheduling", () => ({
  getCurrentFileEvent: () => mocks.currentFile,
  getPendingFileEvents: () => mocks.pendingFiles,
  hasActiveFileEvents: () => mocks.activeFileEvents,
  onDidChangeFileEvents: (callback: () => void) => {
    mocks.onSyncChange = callback;
    return () => {
      mocks.onSyncChange = undefined;
    };
  },
  markInternalWrite: vi.fn(),
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  getSourceWatcherStatus: () => ({ status: "watching" }),
  onDidChangeSourceWatcherStatus: (callback: typeof mocks.onSourceWatcherChange) => {
    mocks.onSourceWatcherChange = callback;
    return () => { mocks.onSourceWatcherChange = undefined; };
  },
  setSourceWatcherPaused: mocks.setWatcherPaused,
  getDocWatcherStatus: () => ({ status: "watching" }),
  onDidChangeDocWatcherStatus: (callback: typeof mocks.onDocumentationWatcherChange) => {
    mocks.onDocumentationWatcherChange = callback;
    return () => { mocks.onDocumentationWatcherChange = undefined; };
  },
  setDocWatcherPaused: mocks.setDocumentationWatcherPaused,
  isWatchedFile: mocks.isWatchedFile,
  shouldIgnorePath: mocks.shouldIgnorePath,
}));
vi.mock("../src/config/sourceEntries", () => ({
  isSourceEntryRoot: (root: string) => path.extname(root) !== "",
}));

import { DocPanelProvider } from "../src/views/documentationPanel";
import * as dashboardSettings from "../src/views/dashboardSettings";
import { getActiveDocPair, getDashboardDocPair, resolveDocPair, saveTask } from "../src/views/documentActions";
import { initializeSchedulerDefaults } from "../src/config/schedulerDefaults";
import type { PanelState } from "../src/views/documentationPanel";
import type * as vscode from "vscode";

describe("root completion refresh", () => {
  it("refreshes dashboard bugs and opens validated source, documentation, and GitHub targets", async () => {
    vi.useFakeTimers();
    const roots = mocks.sourceRoots;
    mocks.sourceRoots = ["/workspace/admin/src"];
    const report: import("../src/views/bugDashboard").BugDashboardReport = {
      repository: "acme/app", label: "bug", stale: false,
      bugs: [{
        key: "issue-12", title: "Bug", descriptions: [], status: "open",
        issueUrl: "https://github.com/acme/app/issues/12",
        locations: [{
          sourcePath: "/workspace/admin/src/other.ts", sourceLine: 3, functionName: "run",
          documentationPath: "/workspace/docs/admin/other.md", documentationLine: 5,
        }],
      }],
    };
    mocks.bugRefresh.mockReset().mockResolvedValue(report);
    mocks.readFile.mockReset().mockResolvedValue("---\ntitle: Guide\n---\n");
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.openTextDocument.mockReset().mockResolvedValue({ lineCount: 10 });
    mocks.showTextDocument.mockReset().mockResolvedValue(undefined);
    mocks.openExternal.mockReset().mockResolvedValue(true);
    mocks.executeCommand.mockClear();
    mocks.showWarningMessage.mockClear();
    const postMessage = vi.fn(async (_message: { type: string; state?: PanelState; success?: boolean; error?: string }) => true);
    const view = {
      visible: true,
      webview: {
        postMessage, onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => {} };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => {} }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      await vi.waitFor(() => expect(postMessage.mock.calls.some(([message]) => message.state?.bugs === report)).toBe(true));
      const stringify = vi.spyOn(JSON, "stringify");
      try {
        await vi.advanceTimersByTimeAsync(1000);
        expect(stringify.mock.calls.filter(([value]) =>
          value === report ||
          (typeof value === "object" && value !== null && "bugs" in value && value.bugs === report),
        )).toHaveLength(0);
      } finally {
        stringify.mockRestore();
      }
      const revision = postMessage.mock.calls.at(-1)?.[0].state?.bugsRevision;
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "source", revision });
      await vi.waitFor(() => expect(mocks.openTextDocument).toHaveBeenCalledWith(
        expect.objectContaining({ fsPath: "/workspace/admin/src/other.ts" })));
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "documentation", revision });
      const obsidianUri = "obsidian://open?path=%2Fworkspace%2Fdocs%2Fadmin%2Fother.md";
      await vi.waitFor(() => expect(mocks.openExternal).toHaveBeenCalledWith(obsidianUri));
      expect(mocks.showTextDocument).toHaveBeenCalledTimes(1);
      expect(mocks.executeCommand).not.toHaveBeenCalledWith("markdown.showPreview", expect.anything());
      mocks.openExternal.mockResolvedValueOnce(false);
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "documentation", revision });
      await vi.waitFor(() => expect(mocks.executeCommand).toHaveBeenCalledWith(
        "markdown.showPreview", expect.objectContaining({ fsPath: "/workspace/docs/admin/other.md" })));
      expect(mocks.showWarningMessage).toHaveBeenCalledWith(
        "Obsidian could not be opened. Opened the Markdown preview instead.");
      mocks.openExternal.mockRejectedValueOnce(new Error("No handler"));
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "documentation", revision });
      await vi.waitFor(() => expect(mocks.executeCommand.mock.calls.filter(([command]) =>
        command === "markdown.showPreview")).toHaveLength(2));
      expect(logged).toHaveBeenCalledWith("Failed to open bug documentation in Obsidian:", expect.any(Error));
      mocks.openExternal.mockResolvedValueOnce(false);
      mocks.executeCommand.mockRejectedValueOnce(new Error("Preview unavailable"));
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "documentation", revision });
      await vi.waitFor(() => expect(postMessage.mock.calls.some(([message]) =>
        message.type === "openResult" && message.success === false && message.error === "Preview unavailable")).toBe(true));
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "github", revision });
      await vi.waitFor(() => expect(mocks.openExternal).toHaveBeenCalledWith("https://github.com/acme/app/issues/12"));
      const opened = mocks.openTextDocument.mock.calls.length;
      mocks.onMessage?.({ type: "openBug", index: 0, location: 0, target: "source", revision: -1 });
      await vi.waitFor(() => expect(postMessage.mock.calls.some(([message]) =>
        message.type === "openResult" && message.success === false &&
        message.error === "This bug is no longer available. Refresh the dashboard and try again.")).toBe(true));
      expect(mocks.openTextDocument).toHaveBeenCalledTimes(opened);
      mocks.onMessage?.({ type: "refreshBugs" });
      await vi.waitFor(() => expect(mocks.bugRefresh).toHaveBeenLastCalledWith(
        "/workspace", ["/workspace/admin/src"], "/workspace/docs", expect.anything(), true));
      let finish: ((value: typeof report) => void) | undefined;
      mocks.bugRefresh.mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
      mocks.onSourceChange?.({ fsPath: "/workspace/admin/src/other.ts" });
      await vi.waitFor(() => expect(finish).toBeDefined());
      mocks.onMessage?.({ type: "refreshBugs" });
      await vi.advanceTimersByTimeAsync(150);
      mocks.onSourceChange?.({ fsPath: "/workspace/admin/src/other.ts" });
      finish?.(report);
      await vi.advanceTimersByTimeAsync(150);
      expect(mocks.bugRefresh).toHaveBeenLastCalledWith(
        "/workspace", ["/workspace/admin/src"], "/workspace/docs", expect.anything(), true);
    } finally {
      mocks.onDispose?.();
      vi.useRealTimers();
      mocks.sourceRoots = roots;
      mocks.bugRefresh.mockReset().mockResolvedValue({ bugs: [], label: "bug", stale: false });
      logged.mockRestore();
    }
  });

  it("generates a missing document and refreshes the issue list without opening an editor", async () => {
    const previous = mocks.editor.document;
    const sourcePath = "/workspace/admin/src/file.ts";
    const mdPath = "/workspace/docs/admin/file.md";
    let generated = false;
    mocks.editor.document = { uri: { scheme: "file", fsPath: sourcePath }, languageId: "typescript" };
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readFile.mockReset().mockImplementation(async () => {
      if (!generated) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return "---\ntitle: Guide\n---\nBody";
    });
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readRoot.mockReset().mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.refreshRoot.mockReset().mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.showTextDocument.mockClear();
    mocks.prepareHealthFinding.mockClear();
    mocks.auditCurrentDocument.mockReset().mockImplementation(() => ({
      score: generated ? 100 : 0,
      pairedDocument: generated,
      checks: [],
      findings: generated ? [] : [{
        category: "document", filePath: sourcePath, line: 0, destination: "",
        message: "Missing paired documentation",
        target: { kind: "document", markdownPath: mdPath },
      }],
    }));
    mocks.createMissingHealthDocument.mockReset().mockImplementation(async (_source, _md, verify: () => void) => {
      verify();
      generated = true;
      return true;
    });
    const postMessage = vi.fn(async (_message: { type: string; state?: PanelState }) => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.documentHealth?.pairedDocument === false,
      )).toBe(true));
      const state = postMessage.mock.calls.map(([message]) => message.state)
        .find((item) => item?.documentHealth?.pairedDocument === false)!;
      mocks.onMessage?.({ type: "openHealthFinding", index: 0, requestId: 1, revision: state.documentHealthRevision });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "healthFindingOpenResult", requestId: 1, success: true, completed: true, created: true,
      })));
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.documentHealth?.pairedDocument === true &&
          message.state.documentHealth.findings.length === 0,
      )).toBe(true));
      expect(mocks.createMissingHealthDocument).toHaveBeenCalledWith(sourcePath, mdPath, expect.any(Function), expect.any(Function));
      expect(mocks.showTextDocument).not.toHaveBeenCalled();
      expect(mocks.prepareHealthFinding).not.toHaveBeenCalled();
    } finally {
      mocks.onDispose?.();
      mocks.editor.document = previous;
      mocks.sourceRoots = [];
      mocks.readFile.mockReset();
      mocks.auditCurrentDocument.mockReset().mockReturnValue({
        score: 100, pairedDocument: true, checks: [], findings: [],
      });
    }
  });

  it("keeps a read-only snapshot for webview previews and resolves custom previews by URI", async () => {
    const vscodeModule = await import("vscode");
    const source = mocks.editor.document;
    mocks.editor.document = {
      uri: { scheme: "file", fsPath: "/workspace/admin/src/file.ts" },
      languageId: "typescript",
    };
    mocks.sourceRoots = ["/workspace/admin/src", "/workspace/mobile/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    mocks.readFile.mockImplementation(async (file: string) =>
      file.includes("/mobile/") ? "---\ntitle: Mobile\n---\nBody" : "---\ntitle: Admin\n---\nBody",
    );
    mocks.openTextDocument.mockImplementation(async (uri: { scheme: string; fsPath: string }) => ({
      uri,
      languageId: uri.fsPath.endsWith(".md") ? "markdown" : "typescript",
    }));
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.updateFile.mockReset().mockResolvedValue(undefined);
    mocks.syncFileDocumentation.mockReset().mockResolvedValue("file.ts");
    const postMessage = vi.fn(async (_message: { type: string; state?: PanelState }) => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "state",
          state: expect.objectContaining({
            propertiesFile: "/workspace/docs/admin/file.md",
            properties: expect.arrayContaining([expect.objectContaining({ key: "title", value: "Admin" })]),
          }),
        }),
      ));
      mocks.activeTabInput = new vscodeModule.TabInputWebview("markdown.preview");
      mocks.onTabChange?.();
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "state",
          state: expect.objectContaining({
            previewReadOnly: true,
            propertiesFile: "/workspace/docs/admin/file.md",
            properties: expect.arrayContaining([expect.objectContaining({ key: "title", value: "Admin" })]),
          }),
        }),
      ));
      mocks.onMessage?.({
        type: "saveProperties", filePath: "/workspace/docs/admin/file.md",
        revision: 1, values: { title: "Wrong" },
      });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "saveResult", revision: 1, success: false,
          error: expect.stringContaining("preview file cannot be verified"),
        }),
      ));
      expect(mocks.updateFile).not.toHaveBeenCalled();

      mocks.activeTabInput = new vscodeModule.TabInputCustom(
        vscodeModule.Uri.file("/workspace/docs/mobile/file.md"),
        "vscode.markdown.preview.editor",
      );
      mocks.onTabGroupChange?.();
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "state",
          state: expect.objectContaining({
            previewReadOnly: false,
            propertiesFile: "/workspace/docs/mobile/file.md",
            properties: expect.arrayContaining([expect.objectContaining({ key: "title", value: "Mobile" })]),
          }),
        }),
      ));
      mocks.onMessage?.({
        type: "saveProperties", filePath: "/workspace/docs/mobile/file.md",
        revision: 2, values: { title: "Updated" },
      });
      await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledOnce());
      mocks.onMessage?.({ type: "syncDocument", filePath: "/workspace/docs/mobile/file.md" });
      await vi.waitFor(() => expect(mocks.syncFileDocumentation).toHaveBeenCalledWith(
        expect.objectContaining({ uri: expect.objectContaining({ fsPath: "/workspace/mobile/src/file.ts" }) }),
      ));
    } finally {
      mocks.onDispose?.();
      mocks.activeTabInput = undefined;
      mocks.editor.document = source;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
    }
  });

  it("uses the selected source tab while the Output panel has the text editor focus", async () => {
    const vscodeModule = await import("vscode");
    const source = mocks.editor.document;
    mocks.editor.document = {
      uri: { scheme: "file", fsPath: "/workspace/admin/src/file.ts" },
      languageId: "typescript",
    };
    mocks.sourceRoots = ["/workspace/admin/src", "/workspace/mobile/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    mocks.readFile.mockImplementation(async (file: string) =>
      file.includes("/mobile/") ? "---\ntitle: Mobile\n---\nBody" : "---\ntitle: Admin\n---\nBody",
    );
    mocks.openTextDocument.mockImplementation(async (uri: { scheme: string; fsPath: string }) => ({
      uri,
      languageId: uri.fsPath.endsWith(".md") ? "markdown" : uri.fsPath.endsWith(".ts") ? "typescript" : "plaintext",
    }));
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.syncFileDocumentation.mockReset().mockResolvedValue("file.ts");
    const postMessage = vi.fn(async (_message: { type: string; state?: PanelState }) => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.propertiesFile === "/workspace/docs/admin/file.md",
      )).toBe(true));
      mocks.activeTabInput = new vscodeModule.TabInputText(vscodeModule.Uri.file("/workspace/admin/src/file.ts"));
      mocks.editor.document = { uri: { scheme: "output", fsPath: "channel" }, languageId: "log" };
      mocks.onEditorChange?.();
      await vi.waitFor(() => expect(postMessage.mock.calls.at(-1)?.[0].state).toEqual(
        expect.objectContaining({
          propertiesFile: "/workspace/docs/admin/file.md",
          previewReadOnly: false,
          properties: expect.arrayContaining([expect.objectContaining({ key: "title", value: "Admin" })]),
        }),
      ));
      mocks.onMessage?.({ type: "syncDocument", filePath: "/workspace/docs/admin/file.md" });
      await vi.waitFor(() => expect(mocks.syncFileDocumentation).toHaveBeenCalledWith(
        expect.objectContaining({ uri: expect.objectContaining({ fsPath: "/workspace/admin/src/file.ts" }) }),
      ));

      mocks.activeTabInput = new vscodeModule.TabInputText(vscodeModule.Uri.file("/workspace/mobile/src/file.ts"));
      mocks.onTabChange?.();
      await vi.waitFor(() => expect(postMessage.mock.calls.at(-1)?.[0].state).toEqual(
        expect.objectContaining({
          propertiesFile: "/workspace/docs/mobile/file.md",
          properties: expect.arrayContaining([expect.objectContaining({ key: "title", value: "Mobile" })]),
        }),
      ));

      mocks.activeTabInput = new vscodeModule.TabInputText(vscodeModule.Uri.file("/workspace/docs/mobile/file.md"));
      mocks.onTabChange?.();
      expect(await getActiveDocPair()).toEqual({
        sourcePath: "/workspace/mobile/src/file.ts",
        markdownPath: "/workspace/docs/mobile/file.md",
      });
      mocks.activeTabInput = new vscodeModule.TabInputText(vscodeModule.Uri.file("/workspace/notes.txt"));
      expect(await getActiveDocPair()).toBeUndefined();
      mocks.activeTabInput = new vscodeModule.TabInputText(vscodeModule.Uri.file("/workspace/mobile/src/file.ts"));
      mocks.editorActive = false;
      mocks.onEditorChange?.();
      expect(await getActiveDocPair()).toEqual({
        sourcePath: "/workspace/mobile/src/file.ts",
        markdownPath: "/workspace/docs/mobile/file.md",
      });
      mocks.activeTabInput = undefined;
      mocks.onTabChange?.();
      expect(await getActiveDocPair()).toBeUndefined();
    } finally {
      mocks.onDispose?.();
      mocks.editorActive = true;
      mocks.activeTabInput = undefined;
      mocks.editor.document = source;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
    }
  });

  it("shows each active issue or collision editor's document without enabling document writes", async () => {
    const vscodeModule = await import("vscode");
    const { registerEditorDoc: registerEditorDocument } = await import("../src/fileSync/editorDocumentContext");
    const source = mocks.editor.document;
    mocks.editor.document = {
      uri: { scheme: "file", fsPath: "/workspace/admin/src/file.ts" },
      languageId: "typescript",
    };
    mocks.sourceRoots = ["/workspace/admin/src", "/workspace/mobile/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    mocks.readFile.mockImplementation(async (file: string) =>
      file.includes("/mobile/") ? "---\ntitle: Mobile\n---\nBody" : "---\ntitle: Admin\n---\nBody",
    );
    mocks.openTextDocument.mockImplementation(async (uri: { scheme: string; fsPath: string }) => ({
      uri,
      languageId: uri.fsPath.endsWith(".md") ? "markdown" : "typescript",
    }));
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const postMessage = vi.fn(async (_message: { type: string; state?: PanelState }) => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    const makePanel = (viewType: string) => {
      let dispose: (() => void) | undefined;
      let change: (() => void) | undefined;
      return {
        viewType,
        active: false,
        visible: false,
        viewColumn: 1,
        onDidChangeViewState: (callback: () => void) => {
          change = callback;
          return { dispose: () => undefined };
        },
        onDidDispose: (callback: () => void) => { dispose = callback; },
        close: () => dispose?.(),
        change: () => change?.(),
      };
    };
    const issue = makePanel("source-doc-watcher.healthIssueEditor");
    const secondIssue = makePanel("source-doc-watcher.healthIssueEditor");
    const collision = makePanel("templateConflict");
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.propertiesFile === "/workspace/docs/admin/file.md",
      )).toBe(true));
      registerEditorDocument(issue as unknown as vscode.WebviewPanel, "/workspace/admin/src/file.ts");
      registerEditorDocument(collision as unknown as vscode.WebviewPanel, "/workspace/docs/mobile/file.md");
      issue.active = true;
      issue.visible = true;
      mocks.activeViewColumn = 1;
      mocks.activeTabInput = new vscodeModule.TabInputWebview(`mainThreadWebview-${issue.viewType}`);
      mocks.onTabChange?.();
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.previewReadOnly === true &&
          message.state.healthIssueEditorActive === true &&
          message.state.propertiesFile === "/workspace/docs/admin/file.md" &&
          message.state.properties?.some((prop) => prop.key === "title" && prop.value === "Admin") &&
          message.state.readOnlyNotice?.includes("issue or collision editor"),
      )).toBe(true));
      expect(await getActiveDocPair()).toBeUndefined();

      postMessage.mockClear();
      issue.active = false;
      issue.visible = false;
      registerEditorDocument(secondIssue as unknown as vscode.WebviewPanel, "/workspace/mobile/src/file.ts");
      secondIssue.active = true;
      secondIssue.visible = true;
      secondIssue.change();
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.healthIssueEditorActive === true &&
          message.state.propertiesFile === "/workspace/docs/mobile/file.md",
      )).toBe(true));
      expect(await getDashboardDocPair()).toEqual({
        sourcePath: "/workspace/mobile/src/file.ts",
        markdownPath: "/workspace/docs/mobile/file.md",
      });
      secondIssue.active = false;
      secondIssue.visible = false;
      secondIssue.close();
      issue.active = true;
      issue.visible = true;
      issue.change();
      await vi.waitFor(() => expect(postMessage.mock.calls.at(-1)?.[0].state?.propertiesFile)
        .toBe("/workspace/docs/admin/file.md"));

      postMessage.mockClear();
      issue.active = false;
      issue.change();
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.previewReadOnly === true &&
          message.state.propertiesFile === "/workspace/docs/admin/file.md" &&
          message.state.properties?.some((prop) => prop.key === "title" && prop.value === "Admin"),
      )).toBe(true));

      issue.active = false;
      issue.visible = false;
      collision.active = true;
      collision.visible = true;
      mocks.activeTabInput = new vscodeModule.TabInputWebview(`mainThreadWebview-${collision.viewType}`);
      mocks.onTabChange?.();
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.previewReadOnly === true &&
          message.state.healthIssueEditorActive === false &&
          message.state.propertiesFile === "/workspace/docs/mobile/file.md" &&
          message.state.properties?.some((prop) => prop.key === "title" && prop.value === "Mobile"),
      )).toBe(true));
      expect(await getActiveDocPair()).toBeUndefined();

      postMessage.mockClear();
      collision.active = false;
      collision.change();
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.previewReadOnly === true &&
          message.state.propertiesFile === "/workspace/docs/mobile/file.md" &&
          message.state.properties?.some((prop) => prop.key === "title" && prop.value === "Mobile"),
      )).toBe(true));
      expect(await getDashboardDocPair()).toEqual({
        sourcePath: "/workspace/mobile/src/file.ts",
        markdownPath: "/workspace/docs/mobile/file.md",
      });

      collision.visible = false;
      collision.active = false;
      mocks.activeTabInput = undefined;
      mocks.activeViewColumn = undefined;
      mocks.onTabChange?.();
      await vi.waitFor(() => expect(postMessage.mock.calls.at(-1)?.[0].state).toEqual(
        expect.objectContaining({ previewReadOnly: false, propertiesFile: "/workspace/docs/admin/file.md" }),
      ));
    } finally {
      mocks.onDispose?.();
      issue.close();
      collision.close();
      mocks.activeTabInput = undefined;
      mocks.editor.document = source;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
    }
  });

  it("rejects a custom preview that changes while its document opens", async () => {
    const vscodeModule = await import("vscode");
    const uri = vscodeModule.Uri.file("/workspace/docs/admin/file.md");
    mocks.activeTabInput = new vscodeModule.TabInputCustom(uri, "vscode.markdown.preview.editor");
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    let release!: (document: { uri: vscode.Uri; languageId: string }) => void;
    mocks.openTextDocument.mockImplementation(() => new Promise((resolve) => { release = resolve; }));
    try {
      const resolving = getActiveDocPair();
      mocks.activeTabInput = new vscodeModule.TabInputWebview("markdown.preview");
      release({ uri, languageId: "markdown" });
      await expect(resolving).rejects.toThrow("The active file changed");
    } finally {
      mocks.activeTabInput = undefined;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
      mocks.openTextDocument.mockReset();
    }
  });

  it("rejects a selected source tab that changes while Output is focused", async () => {
    const vscodeModule = await import("vscode");
    const previous = mocks.editor.document;
    const uri = vscodeModule.Uri.file("/workspace/admin/src/file.ts");
    mocks.activeTabInput = new vscodeModule.TabInputText(uri);
    mocks.editor.document = { uri: { scheme: "output", fsPath: "channel" }, languageId: "log" };
    let release!: (document: { uri: typeof uri; languageId: string }) => void;
    mocks.openTextDocument.mockImplementation(() => new Promise((resolve) => { release = resolve; }));
    try {
      const resolving = getActiveDocPair();
      mocks.activeTabInput = new vscodeModule.TabInputText(vscodeModule.Uri.file("/workspace/mobile/src/file.ts"));
      release({ uri, languageId: "typescript" });
      await expect(resolving).rejects.toThrow("The active file changed");
    } finally {
      mocks.activeTabInput = undefined;
      mocks.editor.document = previous;
      mocks.openTextDocument.mockReset();
    }
  });

  it("rejects an editor document that loses focus during pair resolution", async () => {
    const vscodeModule = await import("vscode");
    const { registerEditorDoc: registerEditorDocument } = await import("../src/fileSync/editorDocumentContext");
    let dispose: (() => void) | undefined;
    const panel = {
      viewType: "templateConflict",
      active: true,
      onDidChangeViewState: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { dispose = callback; },
    };
    const uri = vscodeModule.Uri.file("/workspace/docs/admin/file.md");
    mocks.activeTabInput = new vscodeModule.TabInputWebview(panel.viewType);
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    let release!: (document: { uri: typeof uri; languageId: string }) => void;
    mocks.openTextDocument.mockImplementation(() => new Promise((resolve) => { release = resolve; }));
    registerEditorDocument(panel as unknown as vscode.WebviewPanel, uri.fsPath);
    try {
      const resolving = getDashboardDocPair();
      panel.active = false;
      release({ uri, languageId: "markdown" });
      await expect(resolving).rejects.toThrow("The active file changed");
    } finally {
      dispose?.();
      mocks.activeTabInput = undefined;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
    }
  });

  it("resolves the selected visible collision panel by editor group and rejects group changes", async () => {
    const vscodeModule = await import("vscode");
    const { registerEditorDoc: registerEditorDocument } = await import("../src/fileSync/editorDocumentContext");
    const createPanel = (viewColumn: number) => {
      let dispose: (() => void) | undefined;
      return {
        viewType: "templateConflict", active: false, visible: true, viewColumn,
        onDidChangeViewState: () => ({ dispose: () => undefined }),
        onDidDispose: (callback: () => void) => { dispose = callback; },
        close: () => dispose?.(),
      };
    };
    const first = createPanel(1);
    const second = createPanel(2);
    registerEditorDocument(first as unknown as vscode.WebviewPanel, "/workspace/docs/admin/file.md");
    registerEditorDocument(second as unknown as vscode.WebviewPanel, "/workspace/docs/mobile/file.md");
    mocks.activeTabInput = new vscodeModule.TabInputWebview("templateConflict");
    mocks.activeViewColumn = 2;
    mocks.sourceRoots = ["/workspace/admin/src", "/workspace/mobile/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    mocks.openTextDocument.mockImplementation(async (uri: { scheme: string; fsPath: string }) => ({
      uri, languageId: "markdown",
    }));
    try {
      expect(await getDashboardDocPair()).toEqual({
        sourcePath: "/workspace/mobile/src/file.ts",
        markdownPath: "/workspace/docs/mobile/file.md",
      });
      let release!: (document: { uri: vscode.Uri; languageId: string }) => void;
      mocks.openTextDocument.mockImplementation(() => new Promise((resolve) => { release = resolve; }));
      const resolving = getDashboardDocPair();
      mocks.activeViewColumn = 1;
      release({ uri: vscodeModule.Uri.file("/workspace/docs/mobile/file.md"), languageId: "markdown" });
      await expect(resolving).rejects.toThrow("The active file changed");
    } finally {
      first.close();
      second.close();
      mocks.activeTabInput = undefined;
      mocks.activeViewColumn = undefined;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
      mocks.openTextDocument.mockReset();
    }
  });

  it("does not update tasks if the active preview changes during verification", async () => {
    const vscodeModule = await import("vscode");
    const uri = vscodeModule.Uri.file("/workspace/docs/admin/file.md");
    mocks.activeTabInput = new vscodeModule.TabInputCustom(uri, "vscode.markdown.preview.editor");
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readdir.mockResolvedValue(["file.ts"]);
    mocks.lstat.mockResolvedValue({ isFile: () => true, isSymbolicLink: () => false });
    const document = {
      uri,
      languageId: "markdown",
      isDirty: false,
      version: 1,
      lineCount: 1,
      lineAt: () => ({ text: "- [ ] Task" }),
      getText: () => "- [ ] Task",
    };
    mocks.openTextDocument.mockResolvedValue(document);
    let release!: (text: string) => void;
    mocks.readFile.mockReset().mockImplementation(() => new Promise((resolve) => { release = resolve; }));
    mocks.applyEdit.mockReset();
    try {
      const saving = saveTask(uri.fsPath, 0, "- [ ] Task", true);
      await vi.waitFor(() => expect(mocks.readFile).toHaveBeenCalledOnce());
      mocks.activeTabInput = new vscodeModule.TabInputWebview("markdown.preview");
      release("- [ ] Task");
      await expect(saving).rejects.toThrow("changed");
      expect(mocks.applyEdit).not.toHaveBeenCalled();
    } finally {
      mocks.activeTabInput = undefined;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
      mocks.openTextDocument.mockReset();
      mocks.readFile.mockReset();
    }
  });

  it("resolves nested and entry roots without guessing missing or ambiguous sources", async () => {
    const md = (file: string) => ({
      uri: { scheme: "file", fsPath: file },
      languageId: "markdown",
    }) as vscode.TextDocument;
    const files = new Set(["/workspace/src/admin/src/file.TSX", "/workspace/index.ts"]);
    mocks.sourceRoots = ["/workspace/src", "/workspace/src/admin/src", "/workspace/index.ts"];
    mocks.readdir.mockImplementation(async (directory: string) =>
      [...files].filter((file) => path.dirname(file) === directory).map((file) => path.basename(file)),
    );
    mocks.stat.mockImplementation(async (file?: string) => {
      if (!file || !files.has(file)) throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return { mtimeMs: 1, size: 1, isFile: () => true };
    });
    try {
      expect(await resolveDocPair(md("/workspace/docs/src/admin/file.md"))).toEqual({
        sourcePath: "/workspace/src/admin/src/file.TSX",
        markdownPath: "/workspace/docs/src/admin/file.md",
      });
      expect(await resolveDocPair(md("/workspace/docs/index.md"))).toEqual({
        sourcePath: "/workspace/index.ts",
        markdownPath: "/workspace/docs/index.md",
      });
      await expect(resolveDocPair(md("/workspace/docs/src/admin/src/file.md")))
        .rejects.toThrow("No watched source file");
      files.add("/workspace/src/admin/file.ts");
      await expect(resolveDocPair(md("/workspace/docs/src/admin/file.md")))
        .rejects.toThrow("Multiple watched source files");
      mocks.shouldIgnorePath.mockImplementation((file: string) => file === "/workspace/src/admin/file.ts");
      expect((await resolveDocPair(md("/workspace/docs/src/admin/file.md")))?.sourcePath)
        .toBe("/workspace/src/admin/src/file.TSX");
      files.clear();
      await expect(resolveDocPair(md("/workspace/docs/src/admin/file.md")))
        .rejects.toThrow("No watched source file");
      mocks.readdir.mockRejectedValueOnce(Object.assign(new Error("Access denied"), { code: "EACCES" }));
      await expect(resolveDocPair(md("/workspace/docs/src/admin/file.md")))
        .rejects.toThrow("Access denied");
    } finally {
      mocks.sourceRoots = [];
      mocks.shouldIgnorePath.mockReset().mockReturnValue(false);
      mocks.readdir.mockReset();
      mocks.stat.mockReset().mockResolvedValue({ mtimeMs: 1, size: 1, isFile: () => true });
    }
  });

  it("rejects a pair when the active editor changes during resolution", async () => {
    const previous = mocks.editor.document;
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.editor.document = {
      uri: { scheme: "file", fsPath: "/workspace/docs/admin/file.md" },
      languageId: "markdown",
    };
    let release!: (entries: string[]) => void;
    mocks.readdir.mockImplementation(() => new Promise((resolve) => { release = resolve; }));
    mocks.stat.mockResolvedValue({ mtimeMs: 1, size: 1, isFile: () => true });
    try {
      const resolving = getActiveDocPair();
      mocks.editor.document = previous;
      release(["file.ts"]);
      await expect(resolving).rejects.toThrow("The active file changed");
    } finally {
      mocks.editor.document = previous;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
      mocks.stat.mockReset().mockResolvedValue({ mtimeMs: 1, size: 1, isFile: () => true });
    }
  });

  it("shows the same document state and performs card actions with Markdown active", async () => {
    const previous = mocks.editor.document;
    const source = {
      uri: { scheme: "file", fsPath: "/workspace/admin/src/file.tsx" },
      languageId: "typescriptreact",
      lineCount: 1,
    };
    const mdText = "---\ncomponentType: generic\ntitle: Guide\n---\n- [ ] Task\n";
    let text = mdText;
    let disk = mdText;
    const md = {
      uri: { scheme: "file", fsPath: "/workspace/docs/admin/file.md" },
      languageId: "markdown",
      isDirty: false,
      version: 1,
      lineCount: 6,
      getText: () => text,
      lineAt: (line: number) => ({ text: text.split("\n")[line] }),
      offsetAt: ({ line, character }: { line: number; character: number }) =>
        text.split("\n").slice(0, line).reduce((total, item) => total + item.length + 1, 0) + character,
      save: vi.fn(async () => { disk = text; md.isDirty = false; return true; }),
    };
    mocks.editor.document = source;
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readdir.mockResolvedValue(["file.tsx"]);
    mocks.readFile.mockReset().mockImplementation(async () => disk);
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readRoot.mockReset().mockResolvedValue({ checked: 0, total: 1, percent: 0 });
    mocks.refreshRoot.mockReset().mockResolvedValue({ checked: 0, total: 1, percent: 0 });
    mocks.updateFile.mockReset().mockResolvedValue(undefined);
    mocks.syncFileDocumentation.mockReset().mockResolvedValue("admin/src/file.tsx");
    mocks.openTextDocument.mockReset().mockImplementation(async (uri: { fsPath: string }) =>
      uri.fsPath === source.uri.fsPath ? source : md,
    );
    mocks.lstat.mockResolvedValue({ isFile: () => true, isSymbolicLink: () => false });
    mocks.applyEdit.mockReset().mockImplementation(async () => {
      text = text.replace("- [ ] Task", "- [x] Task");
      md.version++;
      md.isDirty = true;
      return true;
    });
    mocks.openExternal.mockClear();
    mocks.showTextDocument.mockClear();
    mocks.componentKinds.add("hook");
    mocks.inferComponentType.mockResolvedValue("hook");
    mocks.auditCurrentDocument.mockReturnValue({
      score: 100,
      pairedDocument: true,
      checks: [],
      findings: [{
        filePath: source.uri.fsPath, line: 0, category: "jsdoc",
        message: "Missing description", destination: "",
        target: { kind: "jsdoc", functionName: "run", sourceOffset: 0, field: "description" },
      }],
    });
    const healthSession = {
      pair: { sourcePath: source.uri.fsPath, markdownPath: md.uri.fsPath },
      target: { document: md },
    };
    mocks.prepareHealthFinding.mockReset().mockResolvedValue({
      session: healthSession, title: "Missing description", content: "", formatReplacement: (value: string) => value,
    });
    mocks.saveHealthIssueEdit.mockReset().mockResolvedValue(undefined);
    const storage = {
      get: vi.fn((key: string) => key.startsWith("documentationBackup:") ? "Previous document" : undefined),
      update: vi.fn(async () => undefined),
      keys: () => [],
    } as vscode.Memento;
    const postMessage = vi.fn(async (_message: { type: string; state?: PanelState }) => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    const vscodeModule = await import("vscode");
    const openDocuments = vscodeModule.workspace.textDocuments as vscode.TextDocument[];
    openDocuments.push(md as unknown as vscode.TextDocument);
    new DocPanelProvider([], {} as vscode.Uri, () => undefined, storage)
      .attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.componentSuggestion === "hook",
      )).toBe(true));
      const sourceState = postMessage.mock.calls.map(([message]) => message.state)
        .find((state) => state?.componentSuggestion === "hook")!;
      postMessage.mockClear();
      mocks.editor.document = md;
      mocks.onEditorChange?.();
      await vi.waitFor(() => expect(postMessage.mock.calls.some(
        ([message]) => message.state?.componentSuggestion === "hook",
      )).toBe(true));
      const mdState = postMessage.mock.calls.map(([message]) => message.state)
        .find((state) => state?.componentSuggestion === "hook")!;
      expect(mdState.hasDocumentBackup).toBe(true);
      for (const key of ["propertiesFile", "properties", "completionStats", "completionTasks", "documentName", "documentationRoot", "documentHealth", "componentSuggestion"] as const) {
        expect(mdState[key]).toEqual(sourceState[key]);
      }

      mocks.onMessage?.({ type: "syncDocument", filePath: md.uri.fsPath });
      await vi.waitFor(() => expect(mocks.syncFileDocumentation).toHaveBeenCalledWith(source));
      mocks.restoreDocument.mockReset().mockResolvedValue({
        sourcePath: source.uri.fsPath, markdownPath: md.uri.fsPath,
      });
      mocks.onMessage?.({ type: "restoreDocument", filePath: md.uri.fsPath });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "restoreDocumentResult", filePath: md.uri.fsPath, success: true, cancelled: false,
      })));
      expect(mocks.restoreDocument).toHaveBeenCalledWith(md.uri.fsPath, storage);
      mocks.onMessage?.({ type: "openInObsidian", filePath: md.uri.fsPath });
      await vi.waitFor(() => expect(mocks.openExternal).toHaveBeenCalledOnce());
      mocks.onMessage?.({ type: "openHealthFinding", index: 0, requestId: 99, revision: -1 });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "healthFindingOpenResult", requestId: 99, success: false,
        error: expect.stringContaining("health report changed"),
      })));
      const currentState = postMessage.mock.calls.map(([message]) => message.state)
        .filter((state) => state?.documentHealth).at(-1)!;
      mocks.onMessage?.({ type: "openHealthFinding", index: 0, requestId: 1, revision: currentState.documentHealthRevision });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "healthFindingOpenResult", requestId: 1, success: true,
      })));
      await mocks.healthEditorSave?.("Updated.", mocks.healthEditor);
      expect(mocks.saveHealthIssueEdit).toHaveBeenCalledWith(healthSession, "Updated.", expect.any(Function));
      const resolvePair = mocks.saveHealthIssueEdit.mock.calls.at(-1)?.[2] as () => Promise<unknown>;
      expect(await resolvePair()).toEqual(healthSession.pair);
      mocks.healthEditor.active = false;
      await expect(resolvePair()).rejects.toThrow("no longer active");
      mocks.healthEditor.active = true;
      mocks.healthEditorClose?.();
      await expect(resolvePair()).rejects.toThrow("no longer active");
      mocks.onMessage?.({
        type: "componentSuggestion", filePath: md.uri.fsPath, suggestion: "hook", accept: false,
      });
      await vi.waitFor(() => expect(storage.update).toHaveBeenCalledWith(
        `componentSuggestion:${source.uri.fsPath}`, "hook",
      ));

      md.isDirty = true;
      mocks.onMessage?.({
        type: "saveProperties", filePath: md.uri.fsPath, revision: 1, values: { title: "Changed" },
      });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "saveResult", revision: 1, success: false,
        error: expect.stringContaining("Save or review the changed Markdown"),
      })));
      mocks.onMessage?.({
        type: "saveTask", filePath: md.uri.fsPath, line: 4, source: "- [ ] Task", checked: true,
      });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "taskSaveResult", success: false,
        error: expect.stringContaining("Save the Markdown file"),
      })));
      expect(mocks.updateFile).not.toHaveBeenCalled();
      md.isDirty = false;
      mocks.onMessage?.({
        type: "saveProperties", filePath: md.uri.fsPath, revision: 2, values: { title: "Changed" },
      });
      await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledOnce());
      mocks.onMessage?.({
        type: "saveTask", filePath: md.uri.fsPath, line: 4, source: "- [ ] Task", checked: true,
      });
      await vi.waitFor(() => expect(md.save).toHaveBeenCalledOnce());
      expect(disk).toContain("- [x] Task");

      mocks.readdir.mockResolvedValue(["file.ts", "file.tsx"]);
      mocks.onEditorChange?.();
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "state",
          state: expect.objectContaining({
            propertiesError: "Multiple watched source files match this Markdown document.",
          }),
        }),
      ));
      mocks.onMessage?.({ type: "syncDocument", filePath: md.uri.fsPath });
      await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "syncDocumentResult",
          success: false,
          error: "Multiple watched source files match this Markdown document.",
        }),
      ));
      expect(mocks.syncFileDocumentation).toHaveBeenCalledOnce();
    } finally {
      mocks.onDispose?.();
      openDocuments.splice(openDocuments.indexOf(md as unknown as vscode.TextDocument), 1);
      mocks.editor.document = previous;
      mocks.sourceRoots = [];
      mocks.readdir.mockReset();
      mocks.componentKinds.clear();
      mocks.inferComponentType.mockReset();
      mocks.auditCurrentDocument.mockReset().mockReturnValue({
        score: 100, pairedDocument: true, checks: [], findings: [],
      });
    }
  });

  it("defers repeated health scans during sync and refreshes once after the queue drains", async () => {
    vi.useFakeTimers();
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.projectVaultRoot = undefined;
    mocks.activeFileEvents = false;
    mocks.auditProjectHealth.mockReset().mockResolvedValue({
      score: 100, sourceCount: 1, files: [],
    });
    mocks.auditCurrentDocument.mockClear();
    mocks.readFile.mockReset().mockResolvedValue("---\ncomponentType: generic\n---\nBody");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readRoot.mockReset().mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.refreshRoot.mockReset().mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.advanceTimersByTimeAsync(200);
      expect(mocks.auditProjectHealth).toHaveBeenCalled();
      mocks.auditProjectHealth.mockClear();
      mocks.auditCurrentDocument.mockClear();

      mocks.activeFileEvents = true;
      mocks.onSyncChange?.();
      for (let i = 0; i < 3; i++) {
        mocks.onVaultChange?.({ fsPath: `/workspace/docs/admin/${i}.md` });
        mocks.onSave?.({
          uri: { scheme: "file", fsPath: `/workspace/admin/src/${i}.ts` },
        });
        await vi.advanceTimersByTimeAsync(1000);
      }
      expect(mocks.auditProjectHealth).not.toHaveBeenCalled();
      expect(mocks.auditCurrentDocument).not.toHaveBeenCalled();

      mocks.activeFileEvents = false;
      mocks.pendingFiles = ["src/deferred.ts"];
      mocks.onSyncChange?.();
      await vi.advanceTimersByTimeAsync(200);
      expect(mocks.auditProjectHealth).toHaveBeenCalledOnce();
      expect(mocks.auditCurrentDocument).toHaveBeenCalledOnce();
    } finally {
      mocks.onDispose?.();
      mocks.activeFileEvents = false;
      mocks.pendingFiles = [];
      mocks.sourceRoots = [];
      vi.useRealTimers();
    }
  });

  it("cancels an in-flight health audit when synchronization starts", async () => {
    vi.useFakeTimers();
    mocks.editor.document.languageId = "markdown";
    mocks.sourceRoots = [];
    mocks.projectVaultRoot = undefined;
    mocks.activeFileEvents = false;
    mocks.readRoot.mockReset().mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    let finishAudit!: (report: { score: number; sourceCount: number; files: [] }) => void;
    mocks.auditProjectHealth.mockReset()
      .mockImplementationOnce(() => new Promise((resolve) => { finishAudit = resolve; }))
      .mockResolvedValue({ score: 100, sourceCount: 1, files: [] });
    const postMessage = vi.fn(async () => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.advanceTimersByTimeAsync(200);
      const signal = mocks.auditProjectHealth.mock.calls[0][0];
      expect(signal).toBeDefined();
      mocks.activeFileEvents = true;
      mocks.onSyncChange?.();
      expect(signal?.aborted).toBe(true);
      finishAudit({ score: 0, sourceCount: 1, files: [] });
      await vi.advanceTimersByTimeAsync(200);
      expect(mocks.auditProjectHealth).toHaveBeenCalledOnce();

      mocks.activeFileEvents = false;
      mocks.onSyncChange?.();
      await vi.advanceTimersByTimeAsync(200);
      expect(mocks.auditProjectHealth).toHaveBeenCalledTimes(2);
      expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "state",
          state: expect.objectContaining({
            projectHealth: expect.objectContaining({ score: 100 }),
          }),
        }),
      );
    } finally {
      mocks.onDispose?.();
      mocks.activeFileEvents = false;
      mocks.editor.document.languageId = "typescript";
      vi.useRealTimers();
    }
  });

  it("uses the full documentation root without a tracked editor and refreshes it", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/notes.md";
    mocks.editor.document.languageId = "markdown";
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readRoot.mockReset().mockImplementation(async (root: string) =>
      root === "/workspace/docs"
        ? { checked: 4, total: 10, percent: 40 }
        : { checked: 1, total: 2, percent: 50 },
    );
    mocks.refreshRoot
      .mockReset()
      .mockResolvedValue({ checked: 5, total: 10, percent: 50 });
    mocks.readFile.mockReset().mockResolvedValue("---\n{}\n---\n");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );

    try {
      await vi.waitFor(() =>
        expect(postMessage.mock.calls.at(-1)?.[0].state).toMatchObject({
          documentationRoot: "docs",
          documentationRootName: "docs",
          rootCompletionStats: { checked: 4, total: 10, percent: 40 },
          propertiesError: "Open a watched source file or its paired Markdown document to view its properties.",
        }),
      );
      mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
      mocks.editor.document.languageId = "typescript";
      mocks.onEditorChange?.();
      await vi.waitFor(() =>
        expect(postMessage.mock.calls.at(-1)?.[0].state).toMatchObject({
          documentationRootName: "admin",
          rootCompletionStats: { checked: 1, total: 2, percent: 50 },
        }),
      );
      mocks.editor.document.languageId = "markdown";
      mocks.onEditorChange?.();
      await vi.waitFor(() =>
        expect(postMessage.mock.calls.at(-1)?.[0].state).toMatchObject({
          documentationRootName: "docs",
          rootCompletionStats: { checked: 4, total: 10, percent: 40 },
        }),
      );
      mocks.onVaultChange?.({ fsPath: "/workspace/docs/mobile/file.md" });
      await vi.waitFor(() => {
        expect(mocks.refreshRoot).toHaveBeenCalledWith(
          "/workspace/docs",
          "/workspace/docs/mobile/file.md",
        );
        expect(postMessage.mock.calls.at(-1)?.[0].state.rootCompletionStats)
          .toEqual({ checked: 5, total: 10, percent: 50 });
      });
    } finally {
      mocks.editor.document.languageId = "typescript";
      mocks.onDispose?.();
    }
  });

  it("uses the configured cache interval for both dashboard scans", () => {
    vi.useFakeTimers();
    mocks.dashboardCacheSeconds = 300;
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    const storageUri = { fsPath: "/workspace-storage" } as vscode.Uri;
    new DocPanelProvider([], {} as vscode.Uri, undefined, undefined, "", storageUri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      expect(mocks.bugCacheInterval?.()).toBe(300_000);
      expect(mocks.healthCacheInterval?.()).toBe(300_000);
      expect(mocks.healthStorageUri).toBe(storageUri);
      mocks.dashboardCacheSeconds = 5;
      expect(mocks.bugCacheInterval?.()).toBe(5_000);
      expect(mocks.healthCacheInterval?.()).toBe(5_000);
    } finally {
      mocks.onDispose?.();
      mocks.dashboardCacheSeconds = undefined;
      vi.useRealTimers();
    }
  });

  it("reconciles expired dashboard scans when idle and supports manual project refresh", async () => {
    vi.useFakeTimers();
    mocks.activeFileEvents = false;
    mocks.projectReconcileDue = false;
    mocks.bugReconcileDue = false;
    mocks.auditProjectHealth.mockReset().mockResolvedValue({ score: 100, sourceCount: 0, files: [] });
    mocks.bugRefresh.mockClear();
    mocks.clearProjectHealth.mockClear();
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.advanceTimersByTimeAsync(200);
      mocks.auditProjectHealth.mockClear();
      mocks.bugRefresh.mockClear();
      mocks.clearProjectHealth.mockClear();
      mocks.projectReconcileDue = true;
      mocks.bugReconcileDue = true;
      mocks.activeFileEvents = true;
      await vi.advanceTimersByTimeAsync(2000);
      expect(mocks.auditProjectHealth).not.toHaveBeenCalled();
      expect(mocks.bugRefresh).not.toHaveBeenCalled();
      mocks.activeFileEvents = false;
      await vi.advanceTimersByTimeAsync(1000);
      expect(mocks.auditProjectHealth).toHaveBeenCalledOnce();
      expect(mocks.bugRefresh).toHaveBeenCalledOnce();
      mocks.projectReconcileDue = false;
      mocks.bugReconcileDue = false;
      mocks.onMessage?.({ type: "refreshProjectHealth" });
      expect(mocks.clearProjectHealth).toHaveBeenCalledOnce();
      await vi.advanceTimersByTimeAsync(200);
      expect(mocks.auditProjectHealth).toHaveBeenCalledTimes(2);
    } finally {
      mocks.onDispose?.();
      mocks.activeFileEvents = false;
      mocks.projectReconcileDue = false;
      mocks.bugReconcileDue = false;
      vi.useRealTimers();
    }
  });

  it("rechecks detected frameworks on manifest changes and interval expiry", async () => {
    vi.useFakeTimers();
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.dashboardCacheSeconds = 5;
    const detect = vi.spyOn(dashboardSettings, "getDetectedRootFrameworks")
      .mockResolvedValue({ src: { frameworks: ["react"] } });
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.advanceTimersByTimeAsync(0);
      mocks.onMessage?.({ type: "setDashboardTab", settings: true });
      await vi.advanceTimersByTimeAsync(0);
      expect(detect).toHaveBeenCalledOnce();
      await vi.advanceTimersByTimeAsync(4000);
      expect(detect).toHaveBeenCalledOnce();
      mocks.onManifestChange?.({ fsPath: "/workspace/package.json" });
      await vi.advanceTimersByTimeAsync(0);
      expect(detect).toHaveBeenCalledTimes(2);
      await vi.advanceTimersByTimeAsync(5000);
      expect(detect).toHaveBeenCalledTimes(3);
    } finally {
      mocks.onDispose?.();
      detect.mockRestore();
      mocks.sourceRoots = [];
      mocks.dashboardCacheSeconds = undefined;
      vi.useRealTimers();
    }
  });

  it("reuses unchanged dashboard data while polling and refreshes changed inputs", async () => {
    vi.useFakeTimers();
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readFile
      .mockReset()
      .mockResolvedValue("---\ncomponentType: generic\n---\nBody");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.inferComponentType.mockReset().mockResolvedValue("hook");
    mocks.componentKinds.add("hook");
    let manifestVersion = 1;
    mocks.stat.mockImplementation(async (filePath?: string) => ({
      mtimeMs: filePath?.endsWith("package.json") ? manifestVersion : 1,
      ctimeMs: 1,
      size: 1,
    }));
    const storage = {
      get: () => undefined,
      update: vi.fn(async () => undefined),
      keys: () => [],
    } as vscode.Memento;
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async (_message: unknown) => true),
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider(
      [],
      {} as vscode.Uri,
      () => undefined,
      storage,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      await vi.advanceTimersByTimeAsync(0);
      expect(mocks.inferComponentType).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(1000);
      expect(mocks.inferComponentType).toHaveBeenCalledTimes(2);
      const reads = mocks.readFile.mock.calls.length;
      await vi.advanceTimersByTimeAsync(2000);
      expect(mocks.inferComponentType).toHaveBeenCalledTimes(2);
      expect(mocks.readFile).toHaveBeenCalledTimes(reads);
      const messages = view.webview.postMessage.mock.calls.length;
      await vi.advanceTimersByTimeAsync(1000);
      expect(view.webview.postMessage).toHaveBeenCalledTimes(messages);

      const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
      try {
        mocks.pendingFiles = ["src/pending.ts"];
        mocks.onSyncChange?.();
        await vi.advanceTimersByTimeAsync(0);
        mocks.pendingFiles = [];
        view.webview.postMessage.mockRejectedValueOnce(new Error("Delivery failed"));
        mocks.onSyncChange?.();
        await vi.advanceTimersByTimeAsync(1000);
        expect(view.webview.postMessage.mock.calls.at(-1)?.[0]).toMatchObject({
          type: "state",
          state: { pendingFiles: [] },
        });
        expect(errorLog).toHaveBeenCalled();
      } finally {
        errorLog.mockRestore();
        mocks.pendingFiles = [];
      }

      manifestVersion++;
      await vi.advanceTimersByTimeAsync(1000);
      expect(mocks.inferComponentType).toHaveBeenCalledTimes(3);
      mocks.onSourceChange?.({ fsPath: "/workspace/admin/src/file.ts" });
      await vi.advanceTimersByTimeAsync(0);
      expect(mocks.inferComponentType).toHaveBeenCalledTimes(4);
      mocks.onSave?.({
        uri: { scheme: "file", fsPath: "/workspace/docs/admin/file.md" },
      });
      await vi.advanceTimersByTimeAsync(0);
      expect(mocks.inferComponentType).toHaveBeenCalledTimes(5);
    } finally {
      mocks.onDispose?.();
      mocks.sourceRoots = [];
      mocks.onSourceChange = undefined;
      mocks.componentKinds.clear();
      mocks.inferComponentType.mockReset();
      mocks.stat.mockReset().mockResolvedValue({ mtimeMs: 1, size: 1 });
      vi.useRealTimers();
    }
  });

  it("watches the project vault after the audit when no source file is active", async () => {
    mocks.editor.document.languageId = "markdown";
    mocks.projectVaultRoot = undefined;
    mocks.watcherRoots.mockClear();
    mocks.invalidateProjectLinks.mockClear();
    mocks.auditProjectHealth.mockReset().mockImplementation(async () => {
      mocks.projectVaultRoot = "/workspace";
      return { score: 100, sourceCount: 1, files: [] };
    });
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(mocks.watcherRoots).toHaveBeenCalledWith(
          expect.objectContaining({ base: "/workspace" }),
        ),
      );
      expect(mocks.invalidateProjectLinks).toHaveBeenCalledWith("/workspace");
      await vi.waitFor(() =>
        expect(mocks.auditProjectHealth).toHaveBeenCalledTimes(2),
      );
    } finally {
      mocks.onDispose?.();
      mocks.editor.document.languageId = "typescript";
      mocks.projectVaultRoot = undefined;
      mocks.auditProjectHealth
        .mockReset()
        .mockResolvedValue({ score: undefined, sourceCount: 0, files: [] });
    }
  });

  it("refreshes project health on source changes and rejects stale file links", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.sourceRoots = ["/workspace/admin/src"];
    mocks.readFile.mockReset().mockResolvedValue("---\ntitle: Guide\n---\n");
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const report = {
      score: 80,
      sourceCount: 1,
      files: [
        {
          filePath: "/workspace/docs/admin/other.md",
          sourceFilePath: "/workspace/admin/src/other.ts",
          label: "docs/admin/other.md",
          line: 2,
          issueCount: 1,
          findings: [],
        },
        {
          filePath: "/workspace/docs/manual.md",
          label: "docs/manual.md",
          line: 4,
          issueCount: 1,
          findings: [],
        },
      ],
    };
    let finishOld!: (value: typeof report) => void;
    mocks.auditProjectHealth
      .mockReset()
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finishOld = resolve;
          }),
      )
      .mockResolvedValue(report);
    mocks.openTextDocument.mockReset().mockResolvedValue({ lineCount: 10 });
    mocks.showTextDocument.mockReset().mockResolvedValue(undefined);
    mocks.showWarningMessage.mockReset();
    const postMessage = vi.fn(
      async (_message: { type: string; state?: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() => expect(finishOld).toBeDefined());
      const oldRevision =
        postMessage.mock.calls.at(-1)?.[0].state?.projectHealthRevision;
      expect(mocks.onSourceChange).toBeDefined();
      mocks.invalidateProjectSource.mockClear();
      mocks.invalidateProjectLinks.mockClear();
      mocks.onVaultChange?.({ fsPath: "/workspace/admin/src/other.ts" });
      expect(mocks.invalidateProjectLinks).not.toHaveBeenCalled();
      mocks.onSourceChange?.({ fsPath: "/workspace/admin/src/other.ts" });
      expect(mocks.invalidateProjectSource).toHaveBeenCalledWith(
        "/workspace/admin/src/other.ts",
      );
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.projectHealth === report,
          ),
        ).toBe(true),
      );
      const revision =
        postMessage.mock.calls.at(-1)?.[0].state?.projectHealthRevision;
      expect(revision).not.toBe(oldRevision);
      finishOld({ score: 0, sourceCount: 1, files: [] });
      await Promise.resolve();
      expect(postMessage.mock.calls.at(-1)?.[0].state?.projectHealth).toBe(
        report,
      );

      mocks.onMessage?.({
        type: "openProjectHealthFile",
        index: 0,
        revision: oldRevision,
      });
      expect(mocks.showWarningMessage).toHaveBeenCalledOnce();
      expect(mocks.openTextDocument).not.toHaveBeenCalled();
      mocks.onMessage?.({ type: "openProjectHealthFile", index: 0, revision });
      await vi.waitFor(() =>
        expect(mocks.openTextDocument).toHaveBeenCalledWith(
          expect.objectContaining({ fsPath: "/workspace/admin/src/other.ts" }),
        ),
      );
      await vi.waitFor(() =>
        expect(mocks.showTextDocument).toHaveBeenCalledOnce(),
      );
      mocks.onMessage?.({ type: "openProjectHealthFile", index: 1, revision });
      await vi.waitFor(() =>
        expect(mocks.openTextDocument).toHaveBeenCalledWith(
          expect.objectContaining({ fsPath: "/workspace/docs/manual.md" }),
        ),
      );
      const resolved = { score: 100, sourceCount: 1, files: [] };
      let finishRefresh!: (value: typeof resolved) => void;
      mocks.auditProjectHealth.mockImplementationOnce(
        () => new Promise((resolve) => { finishRefresh = resolve; }),
      );
      mocks.onSave?.({
        uri: { scheme: "file", fsPath: "/workspace/admin/src/other.ts" },
      });
      expect(postMessage.mock.calls.at(-1)?.[0].state).toMatchObject({
        projectHealth: report,
        projectHealthLoading: true,
        projectHealthRevision: revision,
      });
      mocks.openTextDocument.mockClear();
      mocks.onMessage?.({ type: "openProjectHealthFile", index: 0, revision });
      await vi.waitFor(() =>
        expect(mocks.openTextDocument).toHaveBeenCalledWith(
          expect.objectContaining({ fsPath: "/workspace/admin/src/other.ts" }),
        ),
      );
      expect(mocks.showWarningMessage).toHaveBeenCalledOnce();
      await vi.waitFor(() => expect(finishRefresh).toBeDefined());
      finishRefresh(resolved);
      await vi.waitFor(() =>
        expect(postMessage.mock.calls.at(-1)?.[0].state?.projectHealth).toBe(resolved),
      );
      expect(postMessage.mock.calls.at(-1)?.[0].state?.projectHealthRevision).not.toBe(revision);
      mocks.openTextDocument.mockClear();
      mocks.onMessage?.({ type: "openProjectHealthFile", index: 0, revision });
      expect(mocks.openTextDocument).not.toHaveBeenCalled();
      expect(mocks.showWarningMessage).toHaveBeenCalledTimes(2);
    } finally {
      mocks.onDispose?.();
      mocks.sourceRoots = [];
      mocks.onSourceChange = undefined;
      mocks.onVaultChange = undefined;
      mocks.auditProjectHealth
        .mockReset()
        .mockResolvedValue({ score: undefined, sourceCount: 0, files: [] });
    }
  });

  it("watches the vault without indexing it for link-free document health", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.readFile.mockReset().mockResolvedValue("---\ntitle: Guide\n---\n");
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.findVaultRoot.mockResolvedValue("/workspace");
    mocks.findFiles.mockClear();
    mocks.auditCurrentDocument.mockClear();
    mocks.watcherRoots.mockClear();
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(mocks.auditCurrentDocument).toHaveBeenCalledWith(
          expect.any(String),
          expect.any(String),
          expect.any(String),
          "/workspace/docs",
          expect.any(Array),
          expect.any(Array),
          "/workspace",
          expect.objectContaining({ issues: [], checkedByFile: expect.any(Map) }),
          expect.any(Object),
        ),
      );
      expect(mocks.findFiles).not.toHaveBeenCalled();
      await vi.waitFor(() =>
        expect(mocks.watcherRoots).toHaveBeenCalledWith(
          expect.objectContaining({ base: "/workspace" }),
        ),
      );
      await vi.waitFor(() => expect(mocks.onFileChange).toBeDefined());
      mocks.invalidateProjectLinks.mockClear();
      mocks.onFileChange?.({ fsPath: "/workspace/shared/guide.md" });
      expect(mocks.invalidateProjectLinks).toHaveBeenCalledWith(
        "/workspace/shared/guide.md",
      );
      await vi.waitFor(() =>
        expect(mocks.auditCurrentDocument).toHaveBeenCalledTimes(2),
      );
    } finally {
      mocks.onDispose?.();
      mocks.findVaultRoot.mockResolvedValue(undefined);
    }
  });

  it("keeps document properties available when the health audit fails", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.readFile.mockReset().mockResolvedValue("---\ntitle: Guide\n---\n");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.stat.mockRejectedValueOnce(new Error("Audit unavailable"));
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const postMessage = vi.fn(
      async (_message: { type: string; state?: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "state",
            state: expect.objectContaining({
              documentHealthError: "Audit unavailable",
              properties: expect.arrayContaining([
                expect.objectContaining({ key: "title", value: "Guide" }),
              ]),
            }),
          }),
        ),
      );
      expect(consoleError).toHaveBeenCalled();
    } finally {
      mocks.onDispose?.();
      consoleError.mockRestore();
    }
  });

  it("applies accepted suggestions and persists rejected suggestions", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.readFile
      .mockReset()
      .mockResolvedValue("---\ncomponentType: generic\n---\nBody");
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.componentKinds.add("hook");
    mocks.inferComponentType.mockResolvedValue("hook");
    mocks.updateFile.mockReset().mockResolvedValue(undefined);
    mocks.updateComponentTemplate
      .mockReset()
      .mockImplementation(async (md: string) => ({
        markdown: md,
        verifyTemplate: vi.fn(async () => undefined),
        recordDependencies: vi.fn(),
      }));
    const values = new Map<string, unknown>();
    const storage = {
      get: (key: string) => values.get(key),
      update: vi.fn(async (key: string, value: unknown) => {
        values.set(key, value);
      }),
      keys: () => [...values.keys()],
    } as vscode.Memento;
    const postMessage = vi.fn(
      async (_message: { type: string; state?: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider(
      [],
      {} as vscode.Uri,
      () => undefined,
      storage,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "state",
            state: expect.objectContaining({ componentSuggestion: "hook" }),
          }),
        ),
      );
      mocks.onMessage?.({
        type: "componentSuggestion",
        filePath: "/workspace/docs/admin/file.md",
        suggestion: "hook",
        accept: true,
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "componentSuggestionResult",
            success: true,
          }),
        ),
      );
      expect(mocks.updateFile).toHaveBeenCalledOnce();
      expect(mocks.updateComponentTemplate).toHaveBeenCalledWith(
        "hook",
        "/workspace/docs/admin/file.md",
        "/workspace/admin/src/file.ts",
      );
      mocks.updateFile.mockClear();
      mocks.onMessage?.({
        type: "componentSuggestion",
        filePath: "/workspace/docs/admin/file.md",
        suggestion: "hook",
        accept: false,
      });
      await vi.waitFor(() =>
        expect(storage.update).toHaveBeenCalledWith(
          "componentSuggestion:/workspace/admin/src/file.ts",
          "hook",
        ),
      );
      await vi.waitFor(() => {
        const states = postMessage.mock.calls
          .map(([message]) => message)
          .filter((message) => message.type === "state");
        expect(states.at(-1)?.state?.componentSuggestion).toBeUndefined();
      });
      expect(mocks.updateFile).not.toHaveBeenCalled();
    } finally {
      mocks.onDispose?.();
      mocks.componentKinds.clear();
      mocks.inferComponentType.mockReset();
    }
  });

  it("queues a forced sync only for the source paired with the requested document", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.syncFileDocumentation
      .mockReset()
      .mockResolvedValue("admin/src/file.ts");
    mocks.readFile.mockResolvedValue("---\n{}\n---\n");
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      mocks.onMessage?.({
        type: "syncDocument",
        filePath: "/workspace/docs/admin/file.md",
      });
      await vi.waitFor(() =>
        expect(view.webview.postMessage).toHaveBeenCalledWith({
          type: "syncDocumentResult",
          filePath: "/workspace/docs/admin/file.md",
          success: true,
        }),
      );
      expect(mocks.syncFileDocumentation).toHaveBeenCalledWith(
        mocks.editor.document,
      );

      mocks.onMessage?.({
        type: "syncDocument",
        filePath: "/workspace/docs/mobile/file.md",
      });
      await vi.waitFor(() =>
        expect(view.webview.postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "syncDocumentResult",
            success: false,
            error: "The active file changed. Refresh the panel.",
          }),
        ),
      );
      expect(mocks.syncFileDocumentation).toHaveBeenCalledOnce();

      mocks.syncFileDocumentation.mockRejectedValueOnce(
        new Error("Cannot save source"),
      );
      mocks.onMessage?.({
        type: "syncDocument",
        filePath: "/workspace/docs/admin/file.md",
      });
      await vi.waitFor(() =>
        expect(view.webview.postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "syncDocumentResult",
            success: false,
            error: "Cannot save source",
          }),
        ),
      );
    } finally {
      mocks.onDispose?.();
      log.mockRestore();
    }
  });

  it("queues all documentation from the dashboard and reports failures", async () => {
    mocks.syncAllDocumentation
      .mockReset()
      .mockResolvedValueOnce(3)
      .mockRejectedValueOnce(new Error("Sync failed"));
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      mocks.onMessage?.({ type: "syncAll" });
      await vi.waitFor(() =>
        expect(view.webview.postMessage).toHaveBeenCalledWith({
          type: "syncAllResult",
          success: true,
          count: 3,
        }),
      );
      mocks.onMessage?.({ type: "syncAll" });
      await vi.waitFor(() =>
        expect(view.webview.postMessage).toHaveBeenCalledWith({
          type: "syncAllResult",
          success: false,
          error: "Sync failed",
        }),
      );
      expect(mocks.syncAllDocumentation).toHaveBeenCalledTimes(2);
    } finally {
      mocks.onDispose?.();
      log.mockRestore();
    }
  });

  it("waits for a document property save before returning to Activity", async () => {
    mocks.folder = { uri: { fsPath: "/workspace" } };
    mocks.executeCommand.mockClear();
    let finish!: () => void;
    mocks.updateConfiguration.mockReset().mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    mocks.getAccount.mockResolvedValue("User");
    mocks.readFile.mockResolvedValue("---\n{}\n---\n");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    const configuration = [
      {
        title: "Document Properties",
        properties: {
          "source-doc-watcher.includeAuthor": {
            type: "boolean",
            default: true,
          },
        },
      },
    ];
    new DocPanelProvider(
      configuration,
      {} as vscode.Uri,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      mocks.onMessage?.({ type: "setDashboardTab", settings: true });
      mocks.onMessage?.({
        type: "saveSetting",
        key: "includeAuthor",
        value: false,
      });
      await vi.waitFor(() =>
        expect(mocks.updateConfiguration).toHaveBeenCalledOnce(),
      );
      mocks.onMessage?.({ type: "setDashboardTab", settings: false });
      expect(mocks.executeCommand).toHaveBeenCalledWith(
        "source-doc-watcher.dashboardTabChanged",
        true,
      );
      expect(mocks.executeCommand).not.toHaveBeenCalledWith(
        "source-doc-watcher.dashboardTabChanged",
        false,
      );
      finish();
      await vi.waitFor(() =>
        expect(mocks.executeCommand).toHaveBeenCalledWith(
          "source-doc-watcher.dashboardTabChanged",
          false,
        ),
      );
    } finally {
      mocks.onDispose?.();
      mocks.folder = undefined;
    }
  });

  it("serializes document actions after pending settings saves", async () => {
    const previousFolder = mocks.folder;
    const previousSource = mocks.editor.document.uri.fsPath;
    const previousUpdate = mocks.updateConfiguration.getMockImplementation();
    const previousSync = mocks.syncFileDocumentation.getMockImplementation();
    const previousAccount = mocks.getAccount.getMockImplementation();
    const previousReadFile = mocks.readFile.getMockImplementation();
    const previousReadRoot = mocks.readRoot.getMockImplementation();
    mocks.folder = { uri: { fsPath: "/workspace" } };
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    let finish!: () => void;
    mocks.updateConfiguration.mockReset().mockImplementation(
      () => new Promise<void>((resolve) => { finish = resolve; }),
    );
    mocks.syncFileDocumentation.mockReset().mockResolvedValue("admin/src/file.ts");
    mocks.getAccount.mockResolvedValue("User");
    mocks.readFile.mockResolvedValue("---\n{}\n---\n");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => { mocks.onDispose = callback; },
    };
    new DocPanelProvider(
      [{
        title: "Document Properties",
        properties: {
          "source-doc-watcher.includeAuthor": { type: "boolean", default: true },
        },
      }],
      {} as vscode.Uri,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      mocks.onMessage?.({ type: "saveSetting", key: "includeAuthor", value: false });
      mocks.onMessage?.({ type: "syncDocument", filePath: "/workspace/docs/admin/file.md" });
      await vi.waitFor(() => expect(mocks.updateConfiguration).toHaveBeenCalledOnce());
      expect(mocks.syncFileDocumentation).not.toHaveBeenCalled();
      finish();
      await vi.waitFor(() =>
        expect(view.webview.postMessage).toHaveBeenCalledWith(
          expect.objectContaining({ type: "syncDocumentResult", success: true }),
        ),
      );
      expect(mocks.syncFileDocumentation).toHaveBeenCalledOnce();
      expect(view.webview.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({ type: "settingSaveResult", success: true }),
      );
    } finally {
      finish?.();
      mocks.onDispose?.();
      mocks.folder = previousFolder;
      mocks.editor.document.uri.fsPath = previousSource;
      mocks.updateConfiguration.mockReset();
      if (previousUpdate) mocks.updateConfiguration.mockImplementation(previousUpdate);
      mocks.syncFileDocumentation.mockReset();
      if (previousSync) mocks.syncFileDocumentation.mockImplementation(previousSync);
      mocks.getAccount.mockReset();
      if (previousAccount) mocks.getAccount.mockImplementation(previousAccount);
      mocks.readFile.mockReset();
      if (previousReadFile) mocks.readFile.mockImplementation(previousReadFile);
      mocks.readRoot.mockReset();
      if (previousReadRoot) mocks.readRoot.mockImplementation(previousReadRoot);
    }
  });

  it("runs scheduler analysis from the dashboard and returns its result", async () => {
    mocks.executeCommand.mockClear();
    const postMessage = vi.fn(async () => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      mocks.onMessage?.({ type: "reanalyzeSchedulerDefaults" });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith({
          type: "schedulerAnalysisResult",
          success: true,
        }),
      );
      expect(mocks.executeCommand).toHaveBeenCalledWith(
        "source-doc-watcher.reanalyzeSchedulerDefaults",
      );
    } finally {
      mocks.onDispose?.();
    }
  });

  it("flushes pending saves when the dashboard closes even if result delivery fails", async () => {
    mocks.folder = { uri: { fsPath: "/workspace" } };
    mocks.executeCommand.mockClear();
    let finish!: () => void;
    let closed = false;
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.updateConfiguration.mockReset().mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    const view = {
      visible: true,
      webview: {
        postMessage: vi.fn(async () => {
          if (closed) throw new Error("View closed");
          return true;
        }),
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider(
      [
        {
          title: "Document Properties",
          properties: {
            "source-doc-watcher.includeAuthor": {
              type: "boolean",
              default: true,
            },
          },
        },
      ],
      {} as vscode.Uri,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      mocks.onMessage?.({ type: "setDashboardTab", settings: true });
      mocks.onMessage?.({
        type: "saveSetting",
        key: "includeAuthor",
        value: false,
      });
      await vi.waitFor(() =>
        expect(mocks.updateConfiguration).toHaveBeenCalledOnce(),
      );
      closed = true;
      mocks.onDispose?.();
      finish();
      await vi.waitFor(() =>
        expect(mocks.executeCommand).toHaveBeenCalledWith(
          "source-doc-watcher.dashboardTabChanged",
          false,
        ),
      );
    } finally {
      mocks.folder = undefined;
      log.mockRestore();
    }
  });

  it("reports watcher control success and failure to the dashboard", async () => {
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.readFile.mockResolvedValue("---\ncomponentType: view\n---\nBody");
    mocks.setWatcherPaused
      .mockReset()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Cannot resume"));
    mocks.setDocumentationWatcherPaused
      .mockReset()
      .mockResolvedValue(undefined);
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const postMessage = vi.fn(async (_message: object) => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      mocks.onMessage?.({
        type: "setWatcherPaused",
        target: "source",
        paused: true,
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "watcherControlResult",
            target: "source",
            success: true,
          }),
        ),
      );
      expect(mocks.setWatcherPaused).toHaveBeenCalledWith(true);
      mocks.onMessage?.({
        type: "setWatcherPaused",
        target: "documentation",
        paused: true,
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "watcherControlResult",
            target: "documentation",
            success: true,
          }),
        ),
      );
      expect(mocks.setDocumentationWatcherPaused).toHaveBeenCalledWith(true);
      mocks.onMessage?.({
        type: "setWatcherPaused",
        target: "source",
        paused: false,
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "watcherControlResult",
            target: "source",
            success: false,
            error: "Cannot resume",
          }),
        ),
      );
      expect(mocks.setWatcherPaused).toHaveBeenCalledWith(false);
    } finally {
      mocks.onDispose?.();
      log.mockRestore();
    }
  });

  it("publishes and saves configured custom properties including invalid existing values", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.readFile
      .mockReset()
      .mockResolvedValue(
        "---\nexisting: saved\ncomponentType: view\nbroken:\nmismatch: false\nlastReviewed: 2028-02-29\n---\nBody",
      );
    mocks.updateFile.mockReset().mockResolvedValue(undefined);
    mocks.customDefaults = {
      existing: "default",
      missing: 5,
      broken: "fallback",
      mismatch: "default",
    };
    mocks.definitions = {
      existing: { type: "text", default: "default", validValues: [] },
      missing: { type: "number", default: 5, validValues: [5, 6] },
      broken: { type: "text", default: "fallback", validValues: [] },
      mismatch: { type: "text", default: "default", validValues: [] },
    };
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(([message]) =>
            message.state?.properties?.some(
              (prop) => prop.key === "broken",
            ),
          ),
        ).toBe(true),
      );
      const state = postMessage.mock.calls
        .map(([message]) => message.state)
        .find((item) =>
          item?.properties?.some((prop) => prop.key === "broken"),
        );
      expect(state?.properties?.map((prop) => prop.key)).toEqual([
        "componentType",
        "lastReviewed",
        "Author",
        "existing",
        "missing",
        "broken",
        "mismatch",
      ]);
      expect(state?.properties).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            key: "existing",
            value: "saved",
            type: "text",
          }),
          expect.objectContaining({
            key: "missing",
            value: 5,
            type: "number",
            options: [5, 6],
          }),
          expect.objectContaining({
            key: "broken",
            value: "fallback",
            type: "text",
            invalidValue: true,
          }),
          expect.objectContaining({
            key: "mismatch",
            value: "default",
            type: "text",
            invalidValue: true,
          }),
        ]),
      );
      mocks.onMessage?.({
        type: "saveProperties",
        filePath: "/workspace/docs/admin/file.md",
        revision: 1,
        values: { existing: "changed", missing: 6 },
      });
      await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledOnce());
      const unchanged = mocks.updateFile.mock.calls[0][3] as string;
      expect(
        YAML.parse(/^---\n([\s\S]*?)\n---/.exec(unchanged)![1]),
      ).toMatchObject({
        existing: "changed",
        missing: 6,
        broken: null,
        mismatch: false,
      });
      mocks.onMessage?.({
        type: "saveProperties",
        filePath: "/workspace/docs/admin/file.md",
        revision: 2,
        values: { existing: "changed", missing: 6, broken: "repaired" },
      });
      await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledTimes(2));
      expect(mocks.updateFile.mock.calls[1][3]).toContain("broken: repaired");
      expect(mocks.updateFile.mock.calls[1][3]).toContain("missing: 6");
    } finally {
      mocks.onDispose?.();
      mocks.customDefaults = {};
      mocks.definitions = {};
    }
  });

  it("adds document-only properties and displays existing unsupported values without overwriting them", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    let md =
      "---\nnote: original\nnested:\n  value: true\nempty: null\n---\nBody";
    mocks.readFile.mockImplementation(async () => md);
    mocks.updateFile
      .mockReset()
      .mockImplementation(async (_root, _relative, _ext, content: string) => {
        md = content;
      });
    mocks.customDefaults = {};
    mocks.definitions = {};
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(([message]) =>
            message.state?.properties?.some(
              (prop) => prop.key === "nested",
            ),
          ),
        ).toBe(true),
      );
      const state = postMessage.mock.calls
        .map(([message]) => message.state)
        .find((item) =>
          item?.properties?.some((prop) => prop.key === "nested"),
        );
      expect(state?.properties).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ key: "note", value: "original" }),
          expect.objectContaining({
            key: "nested",
            value: "value: true",
            readOnly: true,
          }),
          expect.objectContaining({
            key: "empty",
            value: "null",
            readOnly: true,
          }),
        ]),
      );
      const countField = { type: "number", default: 0, validValues: [] };
      mocks.onMessage?.({
        type: "addProperty",
        filePath: "/workspace/docs/admin/file.md",
        requestId: 1,
        name: "count",
        field: countField,
      });
      await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledTimes(1));
      expect(YAML.parse(/^---\n([\s\S]*?)\n---/.exec(md)![1])).toEqual({
        note: "original",
        nested: { value: true },
        empty: null,
        count: 0,
      });
      const frontmatter = /^---\n[\s\S]*?\n---\n/.exec(md)![0];
      expect(
        readDocPropDefinitions(md.slice(frontmatter.length)),
      ).toEqual({
        count: countField,
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({ type: "addPropertyResult", success: true }),
        ),
      );
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(([message]) =>
            message.state?.properties?.some(
              (prop) =>
                prop.key === "count" &&
                prop.value === 0 &&
                prop.type === "number" &&
                prop.documentOnly,
            ),
          ),
        ).toBe(true),
      );
      for (const name of ["count", "nested", "Author", "__proto__"]) {
        mocks.onMessage?.({
          type: "addProperty",
          filePath: "/workspace/docs/admin/file.md",
          requestId: 2,
          name,
          field: { type: "text", default: "", validValues: [] },
        });
        await vi.waitFor(() =>
          expect(postMessage).toHaveBeenCalledWith(
            expect.objectContaining({
              type: "addPropertyResult",
              success: false,
              error: expect.stringContaining(name),
            }),
          ),
        );
      }
      expect(mocks.updateFile).toHaveBeenCalledTimes(1);
      mocks.onMessage?.({
        type: "saveProperties",
        filePath: "/workspace/docs/admin/file.md",
        revision: 1,
        values: { count: 3, note: "updated" },
      });
      await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledTimes(2));
      expect(YAML.parse(/^---\n([\s\S]*?)\n---/.exec(md)![1])).toEqual({
        note: "updated",
        nested: { value: true },
        empty: null,
        count: 3,
      });
      expect(
        readDocPropDefinitions(md.slice(frontmatter.length)),
      ).toEqual({
        count: countField,
      });
      mocks.onMessage?.({
        type: "addProperty",
        filePath: "/workspace/docs/mobile/file.md",
        requestId: 3,
        name: "other",
        field: { type: "text", default: "", validValues: [] },
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "addPropertyResult",
            success: false,
            error: expect.stringContaining("active file changed"),
          }),
        ),
      );
      mocks.onMessage?.({
        type: "removeProperty",
        filePath: "/workspace/docs/admin/file.md",
        requestId: 4,
        name: "note",
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "removePropertyResult",
            requestId: 4,
            success: false,
          }),
        ),
      );
      expect(mocks.updateFile).toHaveBeenCalledTimes(2);
      mocks.onMessage?.({
        type: "removeProperty",
        filePath: "/workspace/docs/admin/file.md",
        requestId: 5,
        name: "count",
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "removePropertyResult",
            requestId: 5,
            success: true,
          }),
        ),
      );
      expect(YAML.parse(/^---\n([\s\S]*?)\n---/.exec(md)![1])).toEqual({
        note: "updated",
        nested: { value: true },
        empty: null,
      });
      expect(
        readDocPropDefinitions(
          md.slice(/^---\n[\s\S]*?\n---\n/.exec(md)![0].length),
        ),
      ).toEqual({});
      expect(md).toContain("Body");
    } finally {
      mocks.onDispose?.();
      mocks.readFile.mockReset();
      mocks.updateFile.mockReset();
    }
  });

  it.each([
    { validValues: [], expected: ["generic", "hook"] },
    { validValues: ["hook", "missing"], expected: ["hook"] },
  ])("publishes available component templates for configured values $validValues", async ({
    validValues,
    expected,
  }) => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.getAccount.mockResolvedValue("User");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.readFile
      .mockReset()
      .mockResolvedValue("---\ncomponentType: generic\n---\nBody");
    mocks.definitions = {
      componentType: { type: "text", default: "", validValues },
    };
    mocks.componentKinds.clear();
    mocks.componentKinds.add("generic");
    mocks.componentKinds.add("hook");
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            state: expect.objectContaining({
              properties: expect.arrayContaining([
                expect.objectContaining({
                  key: "componentType",
                  value: "generic",
                  options: expected,
                }),
              ]),
            }),
          }),
        ),
      );
    } finally {
      mocks.onDispose?.();
      mocks.definitions = {};
      mocks.componentKinds.clear();
    }
  });

  it("does not save a component change when regeneration is cancelled", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.readFile
      .mockReset()
      .mockResolvedValue("---\ncomponentType: view\n---\nBody");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.updateFile.mockReset();
    mocks.updateComponentTemplate.mockReset().mockResolvedValue(undefined);
    mocks.componentKinds.add("view");
    mocks.componentKinds.add("text");
    const postMessage = vi.fn(async () => true);
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      mocks.onMessage?.({
        type: "saveProperties",
        filePath: "/workspace/docs/admin/file.md",
        revision: 1,
        values: { componentType: "text" },
      });
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "saveResult",
            success: true,
            cancelled: true,
            previousComponentType: "view",
          }),
        ),
      );
      expect(mocks.updateComponentTemplate).toHaveBeenCalledOnce();
      expect(mocks.updateFile).not.toHaveBeenCalled();
    } finally {
      mocks.onDispose?.();
      mocks.componentKinds.clear();
    }
  });

  it("provides slider metadata for every scheduler setting", () => {
    const manifest: {
      contributes: { configuration: unknown };
    } = require("../package.json");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.readFile.mockReset().mockResolvedValue("---\n{}\n---\n");
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider(
      manifest.contributes.configuration,
      {} as vscode.Uri,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    try {
      const state = postMessage.mock.calls[0][0].state;
      const group = state.settingGroups.find(
        (item) => item.title === "Scheduler Settings",
      );
      expect(group?.settings).toHaveLength(9);
      expect(
        group?.settings.every(
          (setting) => typeof setting.sliderMaximum === "number",
        ),
      ).toBe(true);
      expect(
        state.settingGroups
          .filter((item) => item !== group)
          .flatMap((item) => item.settings)
          .every((setting) => setting.sliderMaximum === undefined),
      ).toBe(true);
    } finally {
      mocks.onDispose?.();
    }
  });

  it("publishes re-analyzed scheduler values to the dashboard", async () => {
    const manifest: {
      contributes: { configuration: unknown };
    } = require("../package.json");
    const defaults = {
      retryDelayMs: 300,
      hashStreamChunkSize: 16384,
      baseRetryDelayMs: 600,
      writeStabilityMs: 750,
      writePollIntervalMs: 150,
      renameMarkDurationMs: 2250,
      cleanupDebounceMs: 1500,
    };
    const storage = {
      get: vi.fn().mockReturnValue(defaults),
      update: vi.fn(),
      keys: vi.fn(),
    } as vscode.Memento;
    await initializeSchedulerDefaults(storage, "/workspace");
    mocks.folder = { uri: { fsPath: "/workspace" } };
    mocks.getAccount.mockResolvedValue("User");
    mocks.readFile.mockResolvedValue("---\n{}\n---\n");
    mocks.readRoot.mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider(
      manifest.contributes.configuration,
      {} as vscode.Uri,
    ).attachWebviewView(view as unknown as vscode.WebviewView, true);
    const retryValue = (state: PanelState) =>
      state.settingGroups
        .find((group) => group.title === "Scheduler Settings")
        ?.settings.find((setting) => setting.key === "retryDelayMs")?.value;
    try {
      expect(retryValue(postMessage.mock.calls[0][0].state)).toBe(300);
      vi.mocked(storage.get).mockReturnValue({
        ...defaults,
        retryDelayMs: 800,
      });
      await initializeSchedulerDefaults(storage, "/workspace");
      await vi.waitFor(
        () => {
          const states = postMessage.mock.calls.map(
            ([message]) => message.state,
          );
          expect(
            states.some((state) => state && retryValue(state) === 800),
          ).toBe(true);
        },
        { timeout: 2500 },
      );
    } finally {
      mocks.onDispose?.();
      mocks.folder = undefined;
    }
  });

  it("loads progressively, refreshes changed files, and ignores stale root results", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.readRoot.mockReset();
    mocks.refreshRoot.mockReset();
    mocks.readFile.mockReset().mockResolvedValue("---\n{}\n---\n");
    mocks.getAccount.mockReset();
    let releaseAccount!: (name: string) => void;
    mocks.getAccount
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            releaseAccount = resolve;
          }),
      )
      .mockResolvedValue("User");
    let releaseRoot!: (stats: {
      checked: number;
      total: number;
      percent: number;
    }) => void;
    mocks.readRoot.mockImplementation((root: string) =>
      root.endsWith("admin")
        ? new Promise((resolve) => {
            releaseRoot = resolve;
          })
        : Promise.resolve({ checked: 2, total: 10, percent: 20 }),
    );
    mocks.refreshRoot.mockResolvedValue({ checked: 3, total: 10, percent: 30 });
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        options: {},
        html: "",
        cspSource: "test",
        asWebviewUri: () => "resource",
        postMessage,
        onDidReceiveMessage: (
          callback: (message: { type: string }) => void,
        ) => {
          mocks.onMessage = callback;
          return { dispose: () => undefined };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    const provider = new DocPanelProvider([], {} as vscode.Uri);
    provider.resolveWebviewView(
      view as unknown as vscode.WebviewView,
      {} as vscode.WebviewViewResolveContext,
    );

    try {
      expect(view.webview.html).toContain('<div id="root">');
      expect(view.webview.html).toContain("Loading properties…");
      expect(view.webview.html).toContain('<script src="resource"></script>');
      mocks.onMessage?.({ type: "ready" });
      expect(postMessage.mock.calls[0][0].state.propertiesLoading).toBe(true);
      expect(mocks.readRoot).not.toHaveBeenCalled();
      await vi.waitFor(() => expect(mocks.getAccount).toHaveBeenCalled());
      releaseAccount("User");
      await vi.waitFor(() => expect(mocks.readRoot).toHaveBeenCalledTimes(1));
      expect(mocks.readRoot).toHaveBeenCalledWith("/workspace/docs/admin");
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.rootCompletionLoading,
          ),
        ).toBe(true),
      );
      expect(
        postMessage.mock.calls.some(
          ([message]) => message.state?.documentName === "file",
        ),
      ).toBe(true);
      expect(mocks.readFile).toHaveBeenCalledTimes(1);
      expect(mocks.getAccount).toHaveBeenCalledTimes(1);
      mocks.currentFile = "src/first.ts";
      mocks.pendingFiles = ["src/second.ts"];
      mocks.onSyncChange?.();
      expect(postMessage.mock.calls.at(-1)?.[0]).toEqual({
        type: "syncState",
        state: { currentFile: "src/first.ts", pendingFiles: ["src/second.ts"] },
      });
      mocks.onFileChange?.({ fsPath: "/workspace/docs/mobile/other.md" });
      expect(mocks.refreshRoot).not.toHaveBeenCalled();

      mocks.editor.document.uri.fsPath = path.join(
        "/workspace",
        "mobile",
        "src",
        "Example.test.tsx",
      );
      mocks.onEditorChange?.();
      await vi.waitFor(() => expect(mocks.readRoot).toHaveBeenCalledTimes(2));
      expect(mocks.readRoot).toHaveBeenLastCalledWith("/workspace/docs/mobile");
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.rootCompletionStats?.checked === 2,
          ),
        ).toBe(true),
      );
      releaseRoot({ checked: 9, total: 10, percent: 90 });
      await Promise.resolve();
      expect(
        postMessage.mock.calls.at(-1)?.[0].state.rootCompletionStats?.checked,
      ).toBe(2);
      mocks.onFileChange?.({ fsPath: "/workspace/docs/mobile/nested/file.md" });
      await vi.waitFor(() =>
        expect(mocks.refreshRoot).toHaveBeenCalledWith(
          "/workspace/docs/mobile",
          "/workspace/docs/mobile/nested/file.md",
        ),
      );
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.at(-1)?.[0].state.rootCompletionStats?.checked,
        ).toBe(3),
      );
      expect(mocks.getAccount).toHaveBeenCalledTimes(1);
      mocks.onSessionsChange?.();
      await vi.waitFor(() => expect(mocks.getAccount).toHaveBeenCalledTimes(2));
    } finally {
      mocks.onDispose?.();
    }
    expect(mocks.watcherDispose).toHaveBeenCalledOnce();
    expect(mocks.onSyncChange).toBeUndefined();
  });

  it("applies file changes received during the initial scan", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.readRoot.mockReset();
    mocks.refreshRoot.mockReset();
    mocks.readFile.mockReset().mockResolvedValue("---\n{}\n---\n");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    let releaseRoot!: (stats: {
      checked: number;
      total: number;
      percent: number;
    }) => void;
    mocks.readRoot.mockImplementation(
      () =>
        new Promise((resolve) => {
          releaseRoot = resolve;
        }),
    );
    mocks.refreshRoot.mockResolvedValue({ checked: 1, total: 2, percent: 50 });
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        options: {},
        html: "",
        cspSource: "test",
        asWebviewUri: () => "resource",
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );

    try {
      expect(postMessage.mock.calls[0][0].state.propertiesLoading).toBe(true);
      await vi.waitFor(() => expect(releaseRoot).toBeDefined());
      mocks.onFileChange?.({ fsPath: "/workspace/docs/admin/nested/file.md" });
      expect(mocks.refreshRoot).not.toHaveBeenCalled();
      releaseRoot({ checked: 0, total: 1, percent: 0 });
      await vi.waitFor(() =>
        expect(mocks.refreshRoot).toHaveBeenCalledWith(
          "/workspace/docs/admin",
          "/workspace/docs/admin/nested/file.md",
        ),
      );
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.at(-1)?.[0].state.rootCompletionStats?.checked,
        ).toBe(1),
      );
      expect(mocks.readRoot).toHaveBeenCalledTimes(1);
      expect(mocks.readFile).toHaveBeenCalledTimes(2);
    } finally {
      mocks.onDispose?.();
    }
  });

  it("refreshes saved Markdown immediately without waiting for a filesystem event", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 1, percent: 0 });
    mocks.refreshRoot
      .mockReset()
      .mockResolvedValue({ checked: 1, total: 1, percent: 100 });
    mocks.readFile.mockReset().mockResolvedValue("---\n{}\n---\n- [ ] pending");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );

    try {
      await vi.waitFor(() => expect(mocks.readRoot).toHaveBeenCalledOnce());
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.rootCompletionStats?.checked === 0,
          ),
        ).toBe(true),
      );
      mocks.readFile.mockResolvedValue("---\n{}\n---\n- [x] done");
      mocks.onSave?.({
        uri: { scheme: "file", fsPath: "/workspace/docs/admin/file.md" },
      });
      await vi.waitFor(
        () => {
          expect(mocks.refreshRoot).toHaveBeenCalledWith(
            "/workspace/docs/admin",
            "/workspace/docs/admin/file.md",
          );
          expect(
            postMessage.mock.calls.some(
              ([message]) =>
                message.state?.rootCompletionStats?.checked === 1 &&
                message.state.completionStats?.checked === 1,
            ),
          ).toBe(true);
        },
        { timeout: 500, interval: 5 },
      );

      mocks.refreshRoot.mockClear();
      mocks.onSave?.({
        uri: { scheme: "file", fsPath: "/workspace/docs/mobile/other.md" },
      });
      await Promise.resolve();
      expect(mocks.refreshRoot).not.toHaveBeenCalled();
      mocks.onSave?.({
        uri: { scheme: "untitled", fsPath: "/workspace/docs/admin/file.md" },
      });
      await Promise.resolve();
      expect(mocks.refreshRoot).not.toHaveBeenCalled();
    } finally {
      mocks.onDispose?.();
    }
    expect(mocks.onSave).toBeUndefined();
  });

  it("saves only the selected task and rejects stale or unsaved Markdown", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/file.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 1, percent: 0 });
    mocks.refreshRoot
      .mockReset()
      .mockResolvedValue({ checked: 1, total: 1, percent: 100 });
    mocks.getAccount.mockReset().mockResolvedValue("User");
    mocks.lstat.mockResolvedValue({
      isFile: () => true,
      isSymbolicLink: () => false,
    });
    let text = "---\n{}\n---\n- [ ] Task\n";
    let disk = text;
    let blockRefresh = false;
    let releaseRefresh: (() => void) | undefined;
    const document = {
      uri: { scheme: "file", fsPath: "/workspace/docs/admin/file.md" },
      isDirty: false,
      version: 1,
      lineCount: 5,
      lineAt: (line: number) => ({ text: text.split("\n")[line] }),
      getText: () => text,
      offsetAt: ({ line, character }: { line: number; character: number }) =>
        text
          .split("\n")
          .slice(0, line)
          .reduce((total, item) => total + item.length + 1, 0) + character,
      save: vi.fn(async () => {
        disk = text;
        document.isDirty = false;
        return true;
      }),
    };
    mocks.readFile.mockReset().mockImplementation(async () => {
      if (blockRefresh && disk.includes("- [x]")) {
        await new Promise<void>((resolve) => {
          releaseRefresh = resolve;
        });
      }
      return disk;
    });
    mocks.openTextDocument.mockReset().mockResolvedValue(document);
    mocks.applyEdit
      .mockReset()
      .mockImplementation(
        async (edit: { replace: ReturnType<typeof vi.fn> }) => {
          const [, range, replacement] = edit.replace.mock.calls[0];
          expect(range).toMatchObject({
            startLine: 3,
            startCharacter: 3,
            endLine: 3,
            endCharacter: 4,
          });
          text =
            text.slice(0, document.offsetAt({ line: 3, character: 3 })) +
            replacement +
            text.slice(document.offsetAt({ line: 3, character: 4 }));
          document.version++;
          document.isDirty = true;
          return true;
        },
      );
    const postMessage = vi.fn(
      async (_message: { type: string; [key: string]: unknown }) => true,
    );
    const view = {
      visible: true,
      webview: {
        postMessage,
        onDidReceiveMessage: (callback: typeof mocks.onMessage) => {
          mocks.onMessage = callback;
          return {
            dispose: () => {
              mocks.onMessage = undefined;
            },
          };
        },
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    const send = (source: string, checked: boolean) =>
      mocks.onMessage?.({
        type: "saveTask",
        filePath: "/workspace/docs/admin/file.md",
        line: 3,
        source,
        checked,
      });

    try {
      await vi.waitFor(() => expect(mocks.readRoot).toHaveBeenCalledOnce());
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "state",
            state: expect.objectContaining({
              completionStats: { checked: 0, total: 1, percent: 0 },
            }),
          }),
        ),
      );
      blockRefresh = true;
      postMessage.mockClear();
      send("- [ ] Task", true);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({ type: "taskSaveResult", success: true }),
        ),
      );
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "state",
            state: expect.objectContaining({
              completionStats: { checked: 1, total: 1, percent: 100 },
            }),
          }),
        ),
      );
      expect(
        postMessage.mock.calls
          .filter(([message]) => message.type === "state")
          .every(
            ([message]) =>
              (message.state as PanelState).completionStats?.checked === 1,
          ),
      ).toBe(true);
      blockRefresh = false;
      releaseRefresh?.();
      expect(disk).toBe("---\n{}\n---\n- [x] Task\n");
      expect(document.save).toHaveBeenCalledOnce();
      expect(mocks.refreshRoot).toHaveBeenCalledWith(
        "/workspace/docs/admin",
        "/workspace/docs/admin/file.md",
      );

      postMessage.mockClear();
      mocks.applyEdit.mockClear();
      send("- [ ] Task", true);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "taskSaveResult",
            success: false,
            error: expect.stringContaining("task changed"),
          }),
        ),
      );
      expect(mocks.applyEdit).not.toHaveBeenCalled();

      postMessage.mockClear();
      document.isDirty = true;
      send("- [x] Task", false);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "taskSaveResult",
            success: false,
            error: expect.stringContaining("Save the Markdown file"),
          }),
        ),
      );
      expect(mocks.applyEdit).not.toHaveBeenCalled();
      expect(document.save).toHaveBeenCalledOnce();

      postMessage.mockClear();
      document.isDirty = false;
      disk = "---\n{}\n---\n- [x] Changed externally\n";
      send("- [x] Task", false);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "taskSaveResult",
            success: false,
            error: expect.stringContaining("Markdown file changed"),
          }),
        ),
      );
      expect(mocks.applyEdit).not.toHaveBeenCalled();

      postMessage.mockClear();
      disk = text;
      document.save.mockResolvedValueOnce(false);
      send("- [x] Task", false);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "taskSaveResult",
            success: false,
            error: expect.stringContaining("Could not save"),
          }),
        ),
      );
      expect(disk).toBe("---\n{}\n---\n- [x] Task\n");
      expect(document.isDirty).toBe(true);

      postMessage.mockClear();
      text = disk;
      document.isDirty = false;
      send("- [x] Task", false);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({ type: "taskSaveResult", success: true }),
        ),
      );
      expect(disk).toBe("---\n{}\n---\n- [ ] Task\n");

      postMessage.mockClear();
      mocks.applyEdit.mockImplementationOnce(async () => {
        text = "---\n{}\n---\n- [x] Task\nAdditional edit\n";
        document.version++;
        document.isDirty = true;
        return true;
      });
      const savedCount = document.save.mock.calls.length;
      send("- [ ] Task", true);
      await vi.waitFor(() =>
        expect(postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: "taskSaveResult",
            success: false,
            error: expect.stringContaining("changed while updating"),
          }),
        ),
      );
      expect(document.save).toHaveBeenCalledTimes(savedCount);
      expect(disk).toBe("---\n{}\n---\n- [ ] Task\n");
    } finally {
      releaseRefresh?.();
      mocks.onDispose?.();
    }
  });

  it("does not publish an outdated document when the editor changes during a read", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/first.ts";
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 0, total: 0, percent: 0 });
    mocks.getAccount.mockReset().mockResolvedValue("User");
    let releaseFile!: (md: string) => void;
    mocks.readFile
      .mockReset()
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            releaseFile = resolve;
          }),
      )
      .mockResolvedValue("---\n{}\n---\n");
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        options: {},
        html: "",
        cspSource: "test",
        asWebviewUri: () => "resource",
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );

    try {
      await vi.waitFor(() => expect(releaseFile).toBeDefined());
      mocks.editor.document.uri.fsPath = "/workspace/admin/src/second.ts";
      mocks.onEditorChange?.();
      releaseFile("---\n{}\n---\n");
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.documentName === "second",
          ),
        ).toBe(true),
      );
      expect(
        postMessage.mock.calls.some(
          ([message]) => message.state?.documentName === "first",
        ),
      ).toBe(false);
    } finally {
      mocks.onDispose?.();
    }
  });

  it("avoids transient empty states between files but reports a lasting unsupported editor", async () => {
    mocks.editor.document.uri.fsPath = "/workspace/admin/src/first.ts";
    mocks.editor.document.languageId = "typescript";
    mocks.readRoot
      .mockReset()
      .mockResolvedValue({ checked: 1, total: 2, percent: 50 });
    mocks.readFile.mockReset().mockResolvedValue("---\n{}\n---\n");
    mocks.getAccount.mockReset().mockResolvedValue("User");
    const postMessage = vi.fn(
      async (_message: { type: string; state: PanelState }) => true,
    );
    const view = {
      visible: true,
      webview: {
        options: {},
        html: "",
        cspSource: "test",
        asWebviewUri: () => "resource",
        postMessage,
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );

    try {
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.documentName === "first",
          ),
        ).toBe(true),
      );
      for (const [file, name] of [
        ["/workspace/admin/src/second.ts", "second"],
        ["/workspace/mobile/src/third.ts", "third"],
      ]) {
        postMessage.mockClear();
        mocks.editor.document.languageId = "markdown";
        mocks.onEditorChange?.();
        await new Promise((resolve) => setTimeout(resolve, 30));
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.propertiesError,
          ),
        ).toBe(false);
        mocks.editor.document.uri.fsPath = file;
        mocks.editor.document.languageId = "typescript";
        mocks.onEditorChange?.();
        await vi.waitFor(() =>
          expect(
            postMessage.mock.calls.some(
              ([message]) => message.state?.documentName === name,
            ),
          ).toBe(true),
        );
        expect(
          postMessage.mock.calls.some(
            ([message]) => message.state?.propertiesError,
          ),
        ).toBe(false);
      }

      postMessage.mockClear();
      mocks.editor.document.languageId = "markdown";
      mocks.onEditorChange?.();
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(
            ([message]) =>
              message.state?.propertiesError ===
              "Open a watched source file or its paired Markdown document to view its properties.",
          ),
        ).toBe(true),
      );
    } finally {
      mocks.editor.document.languageId = "typescript";
      mocks.onDispose?.();
    }
  });
});
