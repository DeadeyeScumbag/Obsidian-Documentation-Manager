import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  takeSnapshot: vi.fn(),
  invalidateSnapshot: vi.fn(),
  fingerprint: vi.fn(),
  syncChanged: vi.fn(),
  repairLinks: vi.fn(),
  saveSnapshot: vi.fn(),
  shutdown: vi.fn(),
  queueCheckpoint: vi.fn(),
  registerDashboard: vi.fn(() => ({ dispose: () => undefined })),
  commands: new Map<string, (settings?: boolean) => Promise<void>>(),
  folders: [{ uri: { fsPath: "/workspace" } }],
  activeFolder: { uri: { fsPath: "/workspace" } },
  editor: undefined as { document: { uri: { fsPath: string } } } | undefined,
  onEditorChange: undefined as
    | ((editor: { document: { uri: { fsPath: string } } } | undefined) => void)
    | undefined,
  showInformationMessage: vi.fn(),
  showWarningMessage: vi.fn(),
  showErrorMessage: vi.fn(),
  initializeTemplates: vi.fn(),
  existingTemplates: vi.fn(),
  createTemplates: vi.fn(),
  applySchedulerOverrides: vi.fn(),
  configuration: { inspect: vi.fn(), get: vi.fn(), update: vi.fn() },
  onConfigurationChange: undefined as
    | ((event: vscode.ConfigurationChangeEvent) => void)
    | undefined,
  onWorkspaceFoldersChange: undefined as (() => void) | undefined,
  syncAll: vi.fn(),
  deferProperties: vi.fn(),
  setDeferredFiles: vi.fn(),
  refreshDetection: vi.fn(),
  reconfigureSource: vi.fn(),
  reconfigureDocumentation: vi.fn(),
  defaults: {
    hashStreamChunkSize: 16384,
    retryDelayMs: 300,
    baseRetryDelayMs: 600,
    writeStabilityMs: 750,
    writePollIntervalMs: 150,
    renameMarkDurationMs: 2250,
    cleanupDebounceMs: 1500,
  },
  output: { appendLine: vi.fn(), show: vi.fn(), dispose: vi.fn() },
  statusItem: { text: "", show: vi.fn(), dispose: vi.fn() },
  pendingCount: 0,
  currentFile: undefined as string | undefined,
  onSyncChange: undefined as (() => void) | undefined,
  beforeTask: undefined as (() => Promise<void>) | undefined,
  onFinish: undefined as ((success: boolean) => void) | undefined,
  onWillSave: undefined as ((event: vscode.TextDocumentWillSaveEvent) => void) | undefined,
  jsDocSaveEdits: vi.fn(),
}));

vi.mock("../src/commands/jsDocEdits", () => ({
  getAutomaticJsDocTextEdits: mocks.jsDocSaveEdits,
}));
vi.mock("../src/editorFeatures/jsDocDiagnostics", () => ({
  registerJsDocDiagnostics: () => ({ dispose: () => undefined }),
}));

vi.mock("vscode", () => {
  class Disposable {
    constructor(private callback: () => void = () => undefined) {}
    dispose() {
      this.callback();
    }
  }
  const subscribe = () => new Disposable();
  return {
    Disposable,
    ExtensionMode: { Development: 2 },
    StatusBarAlignment: { Left: 1 },
    ThemeColor: class { constructor(public id: string) {} },
    ConfigurationTarget: { Workspace: 2, WorkspaceFolder: 3 },
    commands: {
      registerCommand: (name: string, handler: () => Promise<void>) => {
        mocks.commands.set(name, handler);
        return subscribe();
      },
    },
    languages: {
      registerDocumentLinkProvider: subscribe,
      registerCodeLensProvider: subscribe,
    },
    window: {
      get activeTextEditor() {
        return mocks.editor;
      },
      registerWebviewViewProvider: mocks.registerDashboard,
      onDidChangeActiveTextEditor: (callback: typeof mocks.onEditorChange) => {
        mocks.onEditorChange = callback;
        return subscribe();
      },
      showInformationMessage: mocks.showInformationMessage,
      showWarningMessage: mocks.showWarningMessage,
      showErrorMessage: mocks.showErrorMessage,
      createOutputChannel: vi.fn(() => mocks.output),
      createStatusBarItem: vi.fn((id: string) => id === "source-doc-watcher.syncStatus"
        ? mocks.statusItem
        : { show: vi.fn(), dispose: vi.fn() }),
    },
    workspace: {
      get workspaceFolders() {
        return mocks.folders;
      },
      getConfiguration: vi.fn(() => mocks.configuration),
      onDidChangeConfiguration: (
        callback: typeof mocks.onConfigurationChange,
      ) => {
        mocks.onConfigurationChange = callback;
        return subscribe();
      },
      onDidChangeWorkspaceFolders: (callback: () => void) => {
        mocks.onWorkspaceFoldersChange = callback;
        return subscribe();
      },
      onDidRenameFiles: subscribe,
      onWillSaveTextDocument: (callback: typeof mocks.onWillSave) => {
        mocks.onWillSave = callback;
        return subscribe();
      },
    },
  };
});
vi.mock("../src/config", () => ({
  projectRoot: "/workspace",
  templateRoot: "/workspace/templates",
  initConstants: vi.fn(),
  initializeSourceRoots: async () => [],
  reloadConstants: vi.fn(),
  reloadDocPropConstants: vi.fn(),
  reloadSchedulerConstants: vi.fn(),
  reloadComponentKinds: vi.fn(),
  resetSourceProjects: vi.fn(),
  codeLensChangeEmitter: { fire: vi.fn() },
  getActiveWorkspaceFolder: () => mocks.activeFolder,
}));
vi.mock("../src/config/schedulerDefaults", () => ({
  initializeSchedulerDefaults: vi.fn(async () => undefined),
  reanalyzeSchedulerDefaults: vi.fn(async () => mocks.defaults),
  applyAnalyzedSchedulerOverrides: mocks.applySchedulerOverrides,
}));
vi.mock("../src/commands/defaultTemplates", () => ({
  initializeDefaultTemplates: mocks.initializeTemplates,
  getExistingDefaultTemplates: mocks.existingTemplates,
  createDefaultTemplates: mocks.createTemplates,
}));
vi.mock("../src/commands", () => ({
  takeSyncSnapshot: mocks.takeSnapshot,
  invalidateSyncSnapshot: mocks.invalidateSnapshot,
  getSyncFingerprint: mocks.fingerprint,
  syncChangedDoc: mocks.syncChanged,
  saveSyncSnapshot: mocks.saveSnapshot,
  syncAllDoc: mocks.syncAll,
  deferDocPropertiesSync: mocks.deferProperties,
  repairExistingObsidianLinks: mocks.repairLinks,
}));
vi.mock("../src/fileSync/indexing", () => ({ clearKnownHashes: vi.fn() }));
vi.mock("../src/fileSync/scheduling", () => ({
  isAcceptingEvents: true,
  getPendingFileEventCount: () => mocks.pendingCount,
  getCurrentFileEvent: () => mocks.currentFile,
  onDidChangeFileEvents: (callback: () => void) => {
    mocks.onSyncChange = callback;
    return () => { mocks.onSyncChange = undefined; };
  },
  shutdownScheduling: mocks.shutdown,
  queueFilesystemCheckpoint: mocks.queueCheckpoint,
  initialize: vi.fn(async () => undefined),
  serializeFilesystemTask: async (task: () => Promise<unknown>) => task(),
  setDeferredFileEvents: mocks.setDeferredFiles,
  setBeforeFilesystemTask: (callback: () => Promise<void>) => {
    mocks.beforeTask = callback;
  },
  onDidFinishFilesystemTask: (callback: (success: boolean) => void) => {
    mocks.onFinish = callback;
    return () => {
      mocks.onFinish = undefined;
    };
  },
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  getSourceWatcherStatus: () => ({ status: "stopped" }),
  getDocWatcherStatus: () => ({ status: "stopped" }),
  onDidChangeSourceWatcherStatus: () => () => undefined,
  onDidChangeDocWatcherStatus: () => () => undefined,
  setSourceWatcherPaused: vi.fn(),
  setDocWatcherPaused: vi.fn(),
  startSourceWatcher: async () => undefined,
  startDocWatcher: () => undefined,
  refreshSourceDetection: mocks.refreshDetection,
  reconfigureSourceWatcher: mocks.reconfigureSource,
  reconfigureDocWatcher: mocks.reconfigureDocumentation,
}));
vi.mock("../src/editorFeatures", () => ({
  createHeaderCodeLensProvider: () => ({}),
}));
vi.mock("../src/views/documentationPanel", () => ({
  DocPanelProvider: class {},
}));

import { activate, deactivate } from "../extension";
import {
  initConstants,
  reloadConstants,
  reloadDocPropConstants,
  reloadSchedulerConstants,
} from "../src/config";
import {
  initializeSchedulerDefaults,
  reanalyzeSchedulerDefaults,
} from "../src/config/schedulerDefaults";

describe("startup sync lifecycle", () => {
  const storage = {};
  const context = {
    subscriptions: [],
    workspaceState: storage,
    storageUri: { fsPath: "/workspace-storage" },
    globalState: {},
    extensionUri: { fsPath: "/extension" },
    extension: {
      packageJSON: {
        version: "1.0",
        contributes: {
          configuration: [
            {
              title: "Document Properties",
              properties: {
                "source-doc-watcher.docProps": {},
                "source-doc-watcher.includeAuthor": {},
                "source-doc-watcher.includeWhereUsed": {},
              },
            },
            {
              title: "Scheduler Settings",
              properties: { "source-doc-watcher.retryDelayMs": {} },
            },
          ],
        },
      },
    },
  } as unknown as vscode.ExtensionContext;

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.commands.clear();
    mocks.folders = [{ uri: { fsPath: "/workspace" } }];
    mocks.activeFolder = mocks.folders[0];
    mocks.editor = undefined;
    mocks.onWillSave = undefined;
    mocks.onWorkspaceFoldersChange = undefined;
    mocks.jsDocSaveEdits.mockReset().mockReturnValue([]);
    mocks.onEditorChange = undefined;
    context.subscriptions.length = 0;
    mocks.fingerprint.mockResolvedValue("same");
    mocks.syncChanged.mockResolvedValue(0);
    mocks.repairLinks.mockResolvedValue({ files: 1, links: 2, unresolved: 0 });
    mocks.shutdown.mockResolvedValue(undefined);
    mocks.saveSnapshot.mockResolvedValue(undefined);
    mocks.invalidateSnapshot.mockReset().mockResolvedValue(undefined);
    mocks.beforeTask = undefined;
    mocks.onFinish = undefined;
    mocks.pendingCount = 0;
    mocks.currentFile = undefined;
    mocks.onSyncChange = undefined;
    mocks.queueCheckpoint.mockImplementation(
      async (task: () => Promise<void>) => {
        try {
          await task();
          mocks.onFinish?.(true);
        } catch (error) {
          mocks.onFinish?.(false);
          throw error;
        }
      },
    );
    mocks.initializeTemplates.mockResolvedValue(undefined);
    mocks.existingTemplates.mockResolvedValue([]);
    mocks.createTemplates.mockResolvedValue(0);
    mocks.applySchedulerOverrides.mockResolvedValue(undefined);
    mocks.syncAll.mockResolvedValue(0);
    mocks.deferProperties.mockResolvedValue(2);
    mocks.refreshDetection.mockResolvedValue(undefined);
    mocks.reconfigureSource.mockResolvedValue(undefined);
    mocks.reconfigureDocumentation.mockResolvedValue(undefined);
  });

  it("shows sync activity without opening the dashboard", async () => {
    await activate(context);
    await vi.waitFor(() => expect(mocks.onSyncChange).toBeDefined());
    expect(mocks.statusItem.text).toBe("Pending syncs (0)");
    mocks.pendingCount = 2;
    mocks.currentFile = "src/current.ts";
    mocks.onSyncChange?.();
    expect(mocks.statusItem.text).toBe("$(sync~spin) Pending syncs (3): src/current.ts");
  });

  it("uses the generator command to complete destructured parameter documentation", async () => {
    const insert = vi.fn();
    const editor = {
      document: {
        uri: { fsPath: "/workspace/src/file.ts" },
        fileName: "/workspace/src/file.ts",
        languageId: "typescript",
        getText: () => "export function run({ value }: any) { return value; }",
        positionAt: (offset: number) => ({ line: 0, character: offset }),
      },
      edit: vi.fn(async (callback: (builder: Pick<vscode.TextEditorEdit, "insert">) => void) => {
        callback({ insert });
        return true;
      }),
    };
    mocks.editor = editor;
    await activate(context);
    await mocks.commands.get("source-doc-watcher.generateJsDocs")?.();
    expect(editor.edit).toHaveBeenCalledOnce();
    expect(insert.mock.calls[0][1]).toContain("@param param1.value");
    expect(mocks.showErrorMessage).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalled());
    await deactivate();
  });

  it("provides automatic JSDoc edits to the save event", async () => {
    await activate(context);
    const document = { uri: { scheme: "file" }, languageId: "typescript" };
    const waitUntil = vi.fn();
    mocks.onWillSave?.({ document, waitUntil } as unknown as vscode.TextDocumentWillSaveEvent);
    await expect(waitUntil.mock.calls[0][0]).resolves.toEqual([]);
    expect(mocks.jsDocSaveEdits).toHaveBeenCalledWith(document);

    waitUntil.mockClear();
    mocks.onWillSave?.({
      document: { uri: { scheme: "file" }, languageId: "markdown" }, waitUntil,
    } as unknown as vscode.TextDocumentWillSaveEvent);
    expect(waitUntil).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalled());
    await deactivate();
  });

  it("initializes only once for repeated startup workspace events", async () => {
    mocks.takeSnapshot.mockResolvedValue({
      fingerprint: "same",
      hashes: [],
      dependencies: [],
    });

    await activate(context);
    mocks.onWorkspaceFoldersChange?.();
    mocks.onWorkspaceFoldersChange?.();

    await vi.waitFor(() =>
      expect(mocks.syncChanged).toHaveBeenCalledWith(
        expect.objectContaining({ fingerprint: "same" }),
      ),
    );
    expect(mocks.takeSnapshot).toHaveBeenCalledTimes(1);
    await deactivate();
  });

  it("checkpoints a matching snapshot while running and after shutdown", async () => {
    const snapshot = { fingerprint: "same", hashes: [], dependencies: [] };
    mocks.takeSnapshot.mockResolvedValue(snapshot);

    await activate(context);
    expect(mocks.registerDashboard).toHaveBeenCalledWith(
      "source-doc-watcher.dashboard",
      expect.objectContaining({ resolveWebviewView: expect.any(Function) }),
      { webviewOptions: { retainContextWhenHidden: true } },
    );
    expect(mocks.syncChanged).not.toHaveBeenCalled();
    await vi.waitFor(() =>
      expect(mocks.syncChanged).toHaveBeenCalledWith(snapshot),
    );
    expect(initializeSchedulerDefaults).toHaveBeenCalledWith(
      context.globalState,
      "/workspace",
    );
    expect(
      vi.mocked(initializeSchedulerDefaults).mock.invocationCallOrder[0],
    ).toBeLessThan(vi.mocked(initConstants).mock.invocationCallOrder[0]);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    expect(mocks.shutdown).not.toHaveBeenCalled();
    await deactivate();

    expect(mocks.takeSnapshot).toHaveBeenCalledWith(storage, "/workspace", context.storageUri);
    expect(mocks.saveSnapshot).toHaveBeenCalledWith(
      storage,
      "/workspace",
      "same",
      context.storageUri,
    );
    expect(mocks.shutdown.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.saveSnapshot.mock.invocationCallOrder[1],
    );
  });

  it("repairs links only when the command is invoked and supports reruns", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalled());
    expect(mocks.repairLinks).not.toHaveBeenCalled();
    const repair = mocks.commands.get("source-doc-watcher.repairObsidianLinks");
    if (!repair) throw new Error("Link repair command was not registered.");
    await repair();
    await repair();
    expect(mocks.repairLinks).toHaveBeenCalledTimes(2);
    await deactivate();
  });

  it.each([0, 3])("only notifies about queued files when the count is positive (%i)", async (count) => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.syncChanged.mockResolvedValue(count);
    mocks.syncAll.mockResolvedValue(count);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    const expectNotification = (message: string) => {
      if (count) expect(mocks.showInformationMessage).toHaveBeenCalledWith(message);
      else expect(mocks.showInformationMessage).not.toHaveBeenCalledWith(message);
    };
    expectNotification(`Queued ${count} source files for initial documentation sync.`);

    const sync = mocks.commands.get("source-doc-watcher.syncAll");
    if (!sync) throw new Error("Sync all command was not registered.");
    await sync();
    expect(mocks.syncAll).toHaveBeenCalledWith(true);
    expectNotification(`Queued ${count} source files for documentation sync.`);

    for (const [section, message] of [
      ["includeWhereUsed", `Queued ${count} source files to apply the whereUsed setting.`],
      ["sourceRoots", `Queued ${count} source files after watcher paths changed.`],
      ["retryDelayMs", `Queued ${count} source files after configuration changed.`],
    ]) {
      mocks.onConfigurationChange?.({
        affectsConfiguration: (key) =>
          key === "source-doc-watcher" || key === `source-doc-watcher.${section}`,
      });
      await vi.waitFor(() =>
        expect(mocks.syncAll).toHaveBeenCalledTimes(
          section === "includeWhereUsed" ? 2 : section === "sourceRoots" ? 3 : 4,
        ),
      );
      await new Promise<void>((resolve) => setImmediate(resolve));
      expectNotification(message);
    }
    await deactivate();
  });

  it("defers document property syncs until Activity while other settings still sync", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const changeTab = mocks.commands.get(
      "source-doc-watcher.dashboardTabChanged",
    );
    if (!changeTab)
      throw new Error("Dashboard tab command was not registered.");
    await changeTab(true);
    mocks.onConfigurationChange?.({
      affectsConfiguration: (section) =>
        section === "source-doc-watcher" ||
        section === "source-doc-watcher.docProps",
    });
    await vi.waitFor(() =>
      expect(mocks.deferProperties).toHaveBeenCalledOnce(),
    );
    expect(mocks.syncAll).not.toHaveBeenCalled();
    expect(mocks.refreshDetection).not.toHaveBeenCalled();

    mocks.onConfigurationChange?.({
      affectsConfiguration: (section) =>
        section === "source-doc-watcher" ||
        section === "source-doc-watcher.retryDelayMs",
    });
    await vi.waitFor(() => expect(mocks.syncAll).toHaveBeenCalledOnce());
    await changeTab(false);
    expect(mocks.setDeferredFiles).toHaveBeenCalledWith([]);
    expect(mocks.syncAll).toHaveBeenCalledTimes(2);
    await changeTab(false);
    expect(mocks.syncAll).toHaveBeenCalledTimes(2);
    await deactivate();
  });

  it("flushes pending document property changes when the workspace closes", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    let finish!: () => void;
    mocks.deferProperties.mockImplementationOnce(
      () =>
        new Promise<number>((resolve) => {
          finish = () => resolve(2);
        }),
    );
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const changeTab = mocks.commands.get(
      "source-doc-watcher.dashboardTabChanged",
    );
    if (!changeTab)
      throw new Error("Dashboard tab command was not registered.");
    await changeTab(true);
    mocks.onConfigurationChange?.({
      affectsConfiguration: (section) =>
        section === "source-doc-watcher" ||
        section === "source-doc-watcher.includeAuthor",
    });

    await vi.waitFor(() =>
      expect(mocks.deferProperties).toHaveBeenCalledOnce(),
    );
    const closing = deactivate();
    expect(mocks.syncAll).not.toHaveBeenCalled();
    finish();
    await closing;
    expect(mocks.syncAll).toHaveBeenCalledOnce();
    expect(mocks.syncAll.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.shutdown.mock.invocationCallOrder[0],
    );
  });

  it("invalidates the checkpoint while property resyncs are deferred", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    const changeTab = mocks.commands.get(
      "source-doc-watcher.dashboardTabChanged",
    );
    if (!changeTab)
      throw new Error("Dashboard tab command was not registered.");
    await changeTab(true);
    mocks.invalidateSnapshot.mockClear();
    mocks.onConfigurationChange?.({
      affectsConfiguration: (section) =>
        section === "source-doc-watcher" ||
        section === "source-doc-watcher.docProps",
    });
    await vi.waitFor(() =>
      expect(mocks.deferProperties).toHaveBeenCalledOnce(),
    );
    expect(mocks.invalidateSnapshot).toHaveBeenCalledWith(storage, "/workspace", context.storageUri);
    mocks.onFinish?.(true);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(mocks.saveSnapshot).toHaveBeenCalledOnce();
    await changeTab(false);
    await deactivate();
  });

  it("flushes another property edit made while a previous flush is running", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    let finish!: () => void;
    mocks.syncAll.mockImplementationOnce(
      () =>
        new Promise<number>((resolve) => {
          finish = () => resolve(2);
        }),
    );
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const changeTab = mocks.commands.get(
      "source-doc-watcher.dashboardTabChanged",
    );
    if (!changeTab)
      throw new Error("Dashboard tab command was not registered.");
    const change = () =>
      mocks.onConfigurationChange?.({
        affectsConfiguration: (section) =>
          section === "source-doc-watcher" ||
          section === "source-doc-watcher.docProps",
      });
    await changeTab(true);
    change();
    await vi.waitFor(() =>
      expect(mocks.deferProperties).toHaveBeenCalledOnce(),
    );
    const first = changeTab(false);
    await vi.waitFor(() => expect(mocks.syncAll).toHaveBeenCalledOnce());
    await changeTab(true);
    change();
    await vi.waitFor(() =>
      expect(mocks.deferProperties).toHaveBeenCalledTimes(2),
    );
    const second = changeTab(false);
    finish();
    await Promise.all([first, second]);
    expect(mocks.syncAll).toHaveBeenCalledTimes(2);
    await deactivate();
  });

  it("flushes the original workspace before switching to another folder", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    let finish!: () => void;
    mocks.deferProperties.mockImplementationOnce(
      () =>
        new Promise<number>((resolve) => {
          finish = () => resolve(2);
        }),
    );
    mocks.editor = { document: { uri: { fsPath: "/workspace/src/a.ts" } } };
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const changeTab = mocks.commands.get(
      "source-doc-watcher.dashboardTabChanged",
    );
    if (!changeTab)
      throw new Error("Dashboard tab command was not registered.");
    await changeTab(true);
    mocks.onConfigurationChange?.({
      affectsConfiguration: (section) =>
        section === "source-doc-watcher" ||
        section === "source-doc-watcher.docProps",
    });
    await vi.waitFor(() =>
      expect(mocks.deferProperties).toHaveBeenCalledOnce(),
    );
    const oldUri = mocks.editor.document.uri;
    expect(reloadDocPropConstants).toHaveBeenCalledWith(oldUri);
    mocks.activeFolder = { uri: { fsPath: "/other-workspace" } };
    mocks.editor = {
      document: { uri: { fsPath: "/other-workspace/src/b.ts" } },
    };
    mocks.onEditorChange?.(mocks.editor);
    expect(reloadConstants).not.toHaveBeenCalledWith(mocks.editor.document.uri);
    finish();
    await vi.waitFor(() =>
      expect(reloadConstants).toHaveBeenCalledWith(mocks.editor?.document.uri),
    );
    await vi.waitFor(() => expect(mocks.syncAll).toHaveBeenCalledTimes(2));
    expect(mocks.syncAll.mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(reloadConstants).mock.invocationCallOrder.at(-1)!,
    );
    await deactivate();
  });

  it("forces startup sync for an incompatible snapshot and does not save changed settings", async () => {
    mocks.takeSnapshot.mockResolvedValue({
      fingerprint: "old",
      hashes: [],
      dependencies: [],
    });
    mocks.fingerprint
      .mockResolvedValueOnce("same")
      .mockResolvedValue("changed");

    await activate(context);
    await vi.waitFor(() =>
      expect(mocks.syncChanged).toHaveBeenCalledWith(undefined),
    );
    await deactivate();

    expect(mocks.shutdown).toHaveBeenCalledOnce();
    expect(mocks.saveSnapshot).not.toHaveBeenCalled();
  });

  it("reports benchmark failures and continues startup", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(initializeSchedulerDefaults).mockRejectedValueOnce(
      new Error("storage failed"),
    );
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    expect(log).toHaveBeenCalledWith(
      "Failed to determine scheduler defaults:",
      expect.any(Error),
    );
    await deactivate();
    log.mockRestore();
  });

  it("reruns scheduler analysis and applies the new defaults", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    await command();
    expect(reanalyzeSchedulerDefaults).toHaveBeenCalledWith(
      context.globalState,
      "/workspace",
    );
    expect(mocks.applySchedulerOverrides).toHaveBeenCalledWith(
      mocks.configuration,
      2,
      expect.anything(),
    );
    expect(reloadSchedulerConstants).toHaveBeenCalledWith(mocks.folders[0].uri);
    expect(mocks.showInformationMessage).toHaveBeenCalledWith(
      expect.stringContaining("applied"),
    );
    await deactivate();
  });

  it("uses the active folder target and batches configuration events during re-analysis", async () => {
    mocks.folders.push({ uri: { fsPath: "/other-workspace" } });
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.applySchedulerOverrides.mockImplementationOnce(async () => {
      for (const key of ["retryDelayMs", "writeStabilityMs"]) {
        mocks.onConfigurationChange?.({
          affectsConfiguration: (section) =>
            section === "source-doc-watcher" ||
            section === `source-doc-watcher.${key}`,
        });
      }
    });
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    await command();
    expect(mocks.applySchedulerOverrides).toHaveBeenCalledWith(
      mocks.configuration,
      3,
      mocks.defaults,
    );
    await vi.waitFor(() => expect(mocks.syncAll).toHaveBeenCalledOnce());
    await deactivate();
  });

  it("reports failed setting updates without claiming the analysis was applied", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.applySchedulerOverrides.mockRejectedValueOnce(
      new Error("Cannot update settings"),
    );
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    await command();
    expect(reloadSchedulerConstants).toHaveBeenCalledWith(
      mocks.activeFolder.uri,
    );
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      expect.stringContaining("Cannot update settings"),
    );
    expect(mocks.showInformationMessage).not.toHaveBeenCalledWith(
      expect.stringContaining("re-analyzed and applied"),
    );
    await deactivate();
    log.mockRestore();
  });

  it("initializes templates before sync and confirms before replacing them", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.existingTemplates.mockResolvedValue(["generic.md"]);
    mocks.showWarningMessage.mockResolvedValue("Replace Existing");
    mocks.createTemplates.mockResolvedValue(2);
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    expect(mocks.initializeTemplates).toHaveBeenCalledWith(
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.initializeTemplates.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.syncChanged.mock.invocationCallOrder[0],
    );
    const command = mocks.commands.get(
      "source-doc-watcher.recreateDefaultTemplates",
    );
    if (!command)
      throw new Error("Default template command was not registered.");
    await command();
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining("Replace existing"),
      { modal: true },
      "Replace Existing",
      "Create Missing Only",
    );
    expect(mocks.createTemplates).toHaveBeenCalledWith(
      "/extension/templates",
      "/workspace/templates",
      true,
    );
    await deactivate();
  });

  it("does not restore templates when replacement confirmation is cancelled", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.existingTemplates.mockResolvedValue(["generic.md"]);
    mocks.showWarningMessage.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const command = mocks.commands.get(
      "source-doc-watcher.recreateDefaultTemplates",
    );
    if (!command)
      throw new Error("Default template command was not registered.");
    await command();
    expect(mocks.createTemplates).not.toHaveBeenCalled();
    await deactivate();
  });

  it("can restore only missing templates when existing templates are present", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.existingTemplates.mockResolvedValue(["generic.md"]);
    mocks.showWarningMessage.mockResolvedValue("Create Missing Only");
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    const command = mocks.commands.get(
      "source-doc-watcher.recreateDefaultTemplates",
    );
    if (!command)
      throw new Error("Default template command was not registered.");
    await command();
    expect(mocks.createTemplates).toHaveBeenCalledWith(
      "/extension/templates",
      "/workspace/templates",
      false,
    );
    await deactivate();
  });

  it("reports template initialization failures and continues startup", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.takeSnapshot.mockResolvedValue(undefined);
    mocks.initializeTemplates.mockRejectedValueOnce(new Error("Copy failed"));
    await activate(context);
    await vi.waitFor(() => expect(mocks.syncChanged).toHaveBeenCalledOnce());
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining("Copy failed"),
    );
    await deactivate();
    log.mockRestore();
  });

  it("reports a failed scheduler analysis without reloading the defaults", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    vi.mocked(reanalyzeSchedulerDefaults).mockRejectedValueOnce(
      new Error("storage failed"),
    );
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    await command();
    expect(reloadSchedulerConstants).not.toHaveBeenCalled();
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      expect.stringContaining("storage failed"),
    );
    expect(mocks.output.appendLine).toHaveBeenCalledWith(
      expect.stringContaining("storage failed"),
    );
    expect(mocks.output.show).toHaveBeenCalledWith(true);
    await deactivate();
    log.mockRestore();
  });

  it("does not run concurrent scheduler analyses", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    let finish!: () => void;
    vi.mocked(reanalyzeSchedulerDefaults).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () => resolve(mocks.defaults);
        }),
    );
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    const first = command();
    await vi.waitFor(() =>
      expect(reanalyzeSchedulerDefaults).toHaveBeenCalledOnce(),
    );
    await command();
    expect(reanalyzeSchedulerDefaults).toHaveBeenCalledOnce();
    expect(mocks.showInformationMessage).toHaveBeenCalledWith(
      "Scheduler analysis is already running.",
    );
    finish();
    await first;
    await deactivate();
  });

  it("applies defaults to the workspace active when analysis finishes", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);
    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    let finish!: () => void;
    vi.mocked(reanalyzeSchedulerDefaults).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () => resolve(mocks.defaults);
        }),
    );
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    const pending = command();
    await vi.waitFor(() =>
      expect(reanalyzeSchedulerDefaults).toHaveBeenCalledOnce(),
    );
    mocks.activeFolder = { uri: { fsPath: "/other-workspace" } };
    finish();
    await pending;
    expect(reloadSchedulerConstants).toHaveBeenCalledWith(
      mocks.activeFolder.uri,
    );
    await deactivate();
  });

  it("requires a workspace to rerun scheduler analysis", async () => {
    mocks.folders = [];
    await activate(context);
    const command = mocks.commands.get(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
    );
    if (!command)
      throw new Error("Scheduler analysis command was not registered.");
    await command();
    expect(reanalyzeSchedulerDefaults).not.toHaveBeenCalled();
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      expect.stringContaining("Open a workspace"),
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
    await deactivate();
  });

  it("invalidates a checkpoint before work and recreates it after work completes", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);

    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    await mocks.queueCheckpoint.mock.results[0].value;
    await new Promise((resolve) => setTimeout(resolve, 0));

    await mocks.beforeTask?.();
    expect(mocks.takeSnapshot).toHaveBeenCalledOnce();
    expect(mocks.invalidateSnapshot).toHaveBeenCalledWith(storage, "/workspace", context.storageUri);
    expect(mocks.saveSnapshot).toHaveBeenCalledOnce();
    mocks.onFinish?.(true);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledTimes(2));
    await deactivate();
  });

  it("uses a checkpoint on the next launch without a deactivation", async () => {
    const snapshot = {
      fingerprint: "same",
      hashes: [["src/file.ts", "hash"]],
      dependencies: [["src/file.ts", []]],
    };
    let stored: typeof snapshot | undefined;
    mocks.takeSnapshot.mockImplementation(async () => {
      const previous = stored;
      stored = undefined;
      return previous;
    });
    mocks.saveSnapshot.mockImplementation(async () => {
      stored = snapshot;
    });

    await activate(context);
    await vi.waitFor(() => expect(stored).toEqual(snapshot));
    await mocks.queueCheckpoint.mock.results[0].value;
    context.subscriptions.forEach((subscription) => subscription.dispose());
    context.subscriptions.length = 0;

    await activate(context);
    await vi.waitFor(() =>
      expect(mocks.syncChanged).toHaveBeenLastCalledWith(snapshot),
    );
    await deactivate();
  });

  it("does not checkpoint after an interrupted filesystem task", async () => {
    mocks.takeSnapshot.mockResolvedValue(undefined);

    await activate(context);
    await vi.waitFor(() => expect(mocks.saveSnapshot).toHaveBeenCalledOnce());
    await mocks.beforeTask?.();
    mocks.onFinish?.(false);
    await deactivate();

    expect(mocks.takeSnapshot).toHaveBeenCalledOnce();
    expect(mocks.invalidateSnapshot).toHaveBeenCalledWith(storage, "/workspace", context.storageUri);
    expect(mocks.saveSnapshot).toHaveBeenCalledOnce();
  });
});
