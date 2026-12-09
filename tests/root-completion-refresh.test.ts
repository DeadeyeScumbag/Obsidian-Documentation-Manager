import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import YAML from "yaml";
import { readDocumentPropertyDefinitions } from "../src/views/documentPropertyMetadata";

const mocks = vi.hoisted(() => ({
  editor: {
    document: {
      uri: { scheme: "file", fsPath: "/workspace/admin/src/file.ts" },
      languageId: "typescript",
    },
  },
  onEditorChange: undefined as (() => void) | undefined,
  onFileChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onVaultChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onSourceChange: undefined as ((uri: { fsPath: string }) => void) | undefined,
  onSave: undefined as
    | ((document: { uri: { scheme: string; fsPath: string } }) => void)
    | undefined,
  onDispose: undefined as (() => void) | undefined,
  onSyncChange: undefined as (() => void) | undefined,
  onMessage: undefined as
    | ((message: { type: string; [key: string]: unknown }) => void)
    | undefined,
  onSessionsChange: undefined as (() => void) | undefined,
  currentFile: undefined as string | undefined,
  pendingFiles: [] as string[],
  readRoot: vi.fn(),
  refreshRoot: vi.fn(),
  readFile: vi.fn(),
  stat: vi.fn(async (_filePath?: string) => ({ mtimeMs: 1, size: 1 })),
  findFiles: vi.fn(async () => []),
  findVaultRoot: vi.fn(async (): Promise<string | undefined> => undefined),
  auditCurrentDocument: vi.fn(() => ({
    score: 100,
    pairedDocument: true,
    checks: [],
    findings: [],
  })),
  auditProjectHealth: vi.fn(
    async (): Promise<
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
  countCompletion: vi.fn((markdown: string) =>
    markdown.includes("- [x]")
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
  executeCommand: vi.fn(async () => true),
  updateConfiguration: vi.fn(),
  syncFileDocumentation: vi.fn(),
  syncAllDocumentation: vi.fn(),
  inferComponentType: vi.fn(),
  configurationTarget: { Workspace: 2, WorkspaceFolder: 3 },
}));

vi.mock("../src/fileSync/tsParsing/componentInference", () => ({
  inferComponentType: mocks.inferComponentType,
}));
vi.mock("../src/commands/docSync", () => ({
  syncFileDocumentation: mocks.syncFileDocumentation,
  syncAllDocumentation: mocks.syncAllDocumentation,
}));
vi.mock("../src/commands/documentationHealth", () => ({
  auditCurrentDocument: mocks.auditCurrentDocument,
  ProjectHealthCache: class {
    get vaultRoot() {
      return mocks.projectVaultRoot;
    }
    audit = mocks.auditProjectHealth;
    invalidateSource = mocks.invalidateProjectSource;
    invalidateLinks = mocks.invalidateProjectLinks;
    clear = vi.fn();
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
    },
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
      activeTextEditor: mocks.editor,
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
        get: (_key: string, fallback: unknown) => fallback,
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
  default: { readFile: mocks.readFile, lstat: mocks.lstat, stat: mocks.stat },
}));
vi.mock("../src/config", () => ({
  COMPONENT_KINDS: mocks.componentKinds,
  get CUSTOM_DOC_PROPS() {
    return mocks.customDefaults;
  },
  CUSTOM_DOC_PROP_OPTIONS: {},
  get DOC_PROPERTY_DEFINITIONS() {
    return mocks.definitions;
  },
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
  get srcRoots() {
    return mocks.sourceRoots;
  },
  templateRoot: "/workspace/docs/templates",
  getActiveWorkspaceFolder: () => mocks.folder,
  getWorkspaceConfigurationTarget: () => mocks.configurationTarget.Workspace,
  requireActiveWorkspaceFolder: (message: string) => {
    if (!mocks.folder) throw new Error(message);
    return mocks.folder;
  },
  getSignedInAccountName: mocks.getAccount,
}));
vi.mock("../src/editorFeatures", () => ({
  getPairedMarkdownPath: (document: { uri: { fsPath: string } }) =>
    document.uri.fsPath.includes("/admin/")
      ? "/workspace/docs/admin/file.md"
      : "/workspace/docs/mobile/file.md",
  getDocumentationRootForSourceFile: (file: string) =>
    file.includes("/admin/")
      ? "/workspace/docs/admin"
      : "/workspace/docs/mobile",
  readCompletionStats: async () => ({ checked: 0, total: 1, percent: 0 }),
  countCompletionStats: mocks.countCompletion,
  getCompletionTasks: (markdown: string) =>
    markdown.split(/\r?\n/).flatMap((source, line) => {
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
  return {
    getBaseName: path.basename,
    getExt: path.extname,
    getRelPath: path.relative,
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
  setSourceWatcherPaused: mocks.setWatcherPaused,
  getDocumentationWatcherStatus: () => ({ status: "watching" }),
  setDocumentationWatcherPaused: mocks.setDocumentationWatcherPaused,
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));

import { DocumentationPanelProvider } from "../src/views/documentationPanel";
import { initializeSchedulerDefaults } from "../src/config/schedulerDefaults";
import type { PanelState } from "../src/views/documentationPanel";
import type * as vscode from "vscode";

describe("root completion refresh", () => {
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
        postMessage: vi.fn(async () => true),
        onDidReceiveMessage: () => ({ dispose: () => undefined }),
      },
      onDidChangeVisibility: () => ({ dispose: () => undefined }),
      onDidDispose: (callback: () => void) => {
        mocks.onDispose = callback;
      },
    };
    new DocumentationPanelProvider(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
      expect(mocks.openTextDocument).not.toHaveBeenCalled();
      expect(mocks.showWarningMessage).toHaveBeenCalledTimes(2);
      await vi.waitFor(() => expect(finishRefresh).toBeDefined());
      finishRefresh(resolved);
      await vi.waitFor(() =>
        expect(postMessage.mock.calls.at(-1)?.[0].state?.projectHealth).toBe(resolved),
      );
      expect(postMessage.mock.calls.at(-1)?.[0].state?.projectHealthRevision).not.toBe(revision);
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

  it("indexes and watches the vault for document health", async () => {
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
          undefined,
          expect.any(Object),
        ),
      );
      expect(mocks.findFiles).toHaveBeenCalledWith(
        expect.objectContaining({
          base: expect.objectContaining({ fsPath: "/workspace" }),
        }),
      );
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
      .mockImplementation(async (markdown: string) => ({
        markdown,
        verifyTemplate: vi.fn(async () => undefined),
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
    new DocumentationPanelProvider(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
            error: "The active source file changed. Refresh the panel.",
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(([message]) =>
            message.state?.properties?.some(
              (property) => property.key === "broken",
            ),
          ),
        ).toBe(true),
      );
      const state = postMessage.mock.calls
        .map(([message]) => message.state)
        .find((item) =>
          item?.properties?.some((property) => property.key === "broken"),
        );
      expect(state?.properties?.map((property) => property.key)).toEqual([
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
    let markdown =
      "---\nnote: original\nnested:\n  value: true\nempty: null\n---\nBody";
    mocks.readFile.mockImplementation(async () => markdown);
    mocks.updateFile
      .mockReset()
      .mockImplementation(async (_root, _relative, _ext, content: string) => {
        markdown = content;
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
      view as unknown as vscode.WebviewView,
      true,
    );
    try {
      await vi.waitFor(() =>
        expect(
          postMessage.mock.calls.some(([message]) =>
            message.state?.properties?.some(
              (property) => property.key === "nested",
            ),
          ),
        ).toBe(true),
      );
      const state = postMessage.mock.calls
        .map(([message]) => message.state)
        .find((item) =>
          item?.properties?.some((property) => property.key === "nested"),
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
      expect(YAML.parse(/^---\n([\s\S]*?)\n---/.exec(markdown)![1])).toEqual({
        note: "original",
        nested: { value: true },
        empty: null,
        count: 0,
      });
      const frontmatter = /^---\n[\s\S]*?\n---\n/.exec(markdown)![0];
      expect(
        readDocumentPropertyDefinitions(markdown.slice(frontmatter.length)),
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
              (property) =>
                property.key === "count" &&
                property.value === 0 &&
                property.type === "number" &&
                property.documentOnly,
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
      expect(YAML.parse(/^---\n([\s\S]*?)\n---/.exec(markdown)![1])).toEqual({
        note: "updated",
        nested: { value: true },
        empty: null,
        count: 3,
      });
      expect(
        readDocumentPropertyDefinitions(markdown.slice(frontmatter.length)),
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
            error: expect.stringContaining("active source file changed"),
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
      expect(YAML.parse(/^---\n([\s\S]*?)\n---/.exec(markdown)![1])).toEqual({
        note: "updated",
        nested: { value: true },
        empty: null,
      });
      expect(
        readDocumentPropertyDefinitions(
          markdown.slice(/^---\n[\s\S]*?\n---\n/.exec(markdown)![0].length),
        ),
      ).toEqual({});
      expect(markdown).toContain("Body");
    } finally {
      mocks.onDispose?.();
      mocks.readFile.mockReset();
      mocks.updateFile.mockReset();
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider(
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
    new DocumentationPanelProvider(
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
    const provider = new DocumentationPanelProvider([], {} as vscode.Uri);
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    let releaseFile!: (markdown: string) => void;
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
    new DocumentationPanelProvider([], {} as vscode.Uri).attachWebviewView(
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
              "Open a watched source file to view its properties.",
          ),
        ).toBe(true),
      );
    } finally {
      mocks.editor.document.languageId = "typescript";
      mocks.onDispose?.();
    }
  });
});
