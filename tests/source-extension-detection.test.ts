import { beforeEach, describe, expect, it, vi } from "vitest";

const vscode = vi.hoisted(() => {
  const state = {
    files: [] as Array<{ fsPath: string }>,
    configuredExtensions: undefined as string[] | undefined,
    defaultExtensions: [] as string[],
    configuredLanguage: undefined as string | undefined,
    configuredIgnoreFileExtensions: undefined as string[] | undefined,
    configuredSourceRoots: undefined as string[] | undefined,
    packageEntries: [] as string[],
    folder: { uri: { fsPath: "/workspace" } },
    settings: {
      get: vi.fn((key: string, fallback?: unknown) => {
        if (key === "sourceRoots") {
          return state.configuredSourceRoots ?? ["src"];
        }
        if (key === "sourceFileExtensions" && state.configuredExtensions) {
          return state.configuredExtensions;
        }
        if (key === "sourceFileExtensions") {
          return state.defaultExtensions;
        }
        if (key === "sourceLanguage" && state.configuredLanguage) {
          return state.configuredLanguage;
        }
        if (
          key === "ignoreFileExtensions" &&
          state.configuredIgnoreFileExtensions
        ) {
          return state.configuredIgnoreFileExtensions;
        }
        return fallback;
      }),
      inspect: vi.fn((key: string) => {
        if (key === "sourceRoots" && state.configuredSourceRoots) {
          return { workspaceValue: state.configuredSourceRoots };
        }
        if (key === "sourceFileExtensions" && state.configuredExtensions) {
          return { workspaceValue: state.configuredExtensions };
        }
        if (key === "sourceLanguage" && state.configuredLanguage) {
          return { workspaceValue: state.configuredLanguage };
        }
        if (
          key === "ignoreFileExtensions" &&
          state.configuredIgnoreFileExtensions
        ) {
          return { workspaceValue: state.configuredIgnoreFileExtensions };
        }
        return undefined;
      }),
      update: vi.fn(async () => undefined),
    },
  };

  return Object.assign(state, {
    workspace: {
      workspaceFolders: [state.folder],
      getWorkspaceFolder: vi.fn(),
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
  });
});

vi.mock("vscode", () => ({
  workspace: vscode.workspace,
  window: vscode.window,
  Uri: vscode.Uri,
  RelativePattern: vscode.RelativePattern,
  ConfigurationTarget: vscode.ConfigurationTarget,
  EventEmitter: class {
    fire(): void {}
  },
}));

vi.mock("../src/config/sourceEntries", () => ({
  getPackageSourceEntries: () => vscode.packageEntries,
  isSourceEntryRoot: (root: string) => vscode.packageEntries.some((entry) => root === `/workspace/${entry}`),
}));

import {
  detectSourceConfiguration,
  detectSourceRoots,
  initializeSourceRoots,
  persistDetectedSourceExtensions,
  rescanSourceRoots,
  getWatcherConfig,
} from "../src/config/config";

describe("detectSourceConfiguration", () => {
  beforeEach(() => {
    vscode.files.length = 0;
    vscode.configuredExtensions = undefined;
    vscode.defaultExtensions = [];
    vscode.configuredLanguage = undefined;
    vscode.configuredIgnoreFileExtensions = undefined;
    vscode.configuredSourceRoots = undefined;
    vscode.packageEntries = [];
    vscode.settings.update.mockClear();
  });

  it("adds package source entries without making the whole workspace a source root", async () => {
    vscode.packageEntries = ["extension.ts"];
    expect(getWatcherConfig().srcRoots).toEqual(["src", "extension.ts"]);
    vscode.files = [{ fsPath: "/workspace/extension.ts" }];
    await detectSourceConfiguration();
    expect(vscode.workspace.findFiles).toHaveBeenCalledWith(
      expect.objectContaining({ base: { fsPath: "/workspace" }, pattern: "extension.ts" }),
    );
    expect(vscode.settings.update).not.toHaveBeenCalled();
  });

  it("does not duplicate covered entries and respects disabled source tracking", () => {
    vscode.packageEntries = ["extension.ts"];
    vscode.configuredSourceRoots = ["."];
    expect(getWatcherConfig().srcRoots).toEqual(["."]);
    vscode.configuredSourceRoots = [];
    expect(getWatcherConfig().srcRoots).toEqual([]);
  });

  it("detects both languages and skips ignored files", async () => {
    vscode.files.push(
      { fsPath: "/workspace/src/component.ts" },
      { fsPath: "/workspace/src/view.jsx" },
      { fsPath: "/workspace/src/generated/generated.js" },
      { fsPath: "/workspace/src/component.test.ts" },
      { fsPath: "/workspace/src/view.test.js" },
    );

    await expect(detectSourceConfiguration()).resolves.toEqual({
      languages: ["typescript", "javascript"],
      sourceFileExtensions: [".ts", ".tsx", ".js", ".jsx"],
      detectedSourceFileExtensions: [".ts", ".tsx", ".js", ".jsx"],
      ignoreFileExtensions: [
        ".spec.ts",
        ".spec.tsx",
        ".test.ts",
        ".test.tsx",
        ".d.ts",
        ".config.ts",
        ".setup.ts",
        ".spec.js",
        ".spec.jsx",
        ".test.js",
        ".test.jsx",
        ".config.js",
        ".setup.js",
      ],
    });
  });

  it("keeps explicitly configured source extensions", async () => {
    vscode.configuredExtensions = [".mjs"];
    vscode.files.push({ fsPath: "/workspace/src/component.ts" });

    await expect(detectSourceConfiguration()).resolves.toMatchObject({
      languages: ["typescript"],
      sourceFileExtensions: [".mjs", ".ts", ".tsx"],
    });
  });

  it("uses JavaScript extensions when only JavaScript files are present", async () => {
    vscode.files.push(
      { fsPath: "/workspace/src/component.js" },
      { fsPath: "/workspace/src/view.jsx" },
    );

    await expect(detectSourceConfiguration()).resolves.toMatchObject({
      languages: ["javascript"],
      sourceFileExtensions: [".js", ".jsx"],
    });
  });

  it("persists detected extensions while keeping configured extensions", async () => {
    vscode.configuredExtensions = [".mjs"];

    await expect(
      persistDetectedSourceExtensions([".js", ".jsx"]),
    ).resolves.toEqual([".mjs", ".js", ".jsx"]);
    expect(vscode.settings.update).toHaveBeenCalledWith(
      "sourceFileExtensions",
      [".mjs", ".js", ".jsx"],
      "workspace",
    );
  });

  it("does not persist fallback extensions without detected source files", async () => {
    await expect(persistDetectedSourceExtensions([])).resolves.toEqual([]);
    expect(vscode.settings.update).not.toHaveBeenCalled();
  });

  it("uses an explicitly configured language profile", async () => {
    vscode.configuredLanguage = "javascript";
    vscode.files.push(
      { fsPath: "/workspace/src/component.ts" },
      { fsPath: "/workspace/src/view.jsx" },
    );

    await expect(detectSourceConfiguration()).resolves.toMatchObject({
      languages: ["javascript"],
      sourceFileExtensions: [".ts", ".tsx", ".js", ".jsx"],
      ignoreFileExtensions: [
        ".spec.js",
        ".spec.jsx",
        ".test.js",
        ".test.jsx",
        ".config.js",
        ".setup.js",
      ],
    });
  });

  it("finds conventional source roots and excludes ignored paths", async () => {
    vscode.files.push(
      { fsPath: "/workspace/admin/src/components/Button.ts" },
      { fsPath: "/workspace/packages/one/lib/index.jsx" },
      { fsPath: "/workspace/packages/one/lib/nested/source/ignored.ts" },
      { fsPath: "/workspace/docs/src/example.ts" },
      { fsPath: "/workspace/node_modules/package/src/index.ts" },
      { fsPath: "/workspace/admin/src/view.test.ts" },
    );

    await expect(detectSourceRoots()).resolves.toEqual([
      "admin/src",
      "packages/one/lib",
    ]);
  });

  it("persists detected roots only when the setting is unset", async () => {
    vscode.files.push({ fsPath: "/workspace/admin/src/index.ts" });

    await expect(initializeSourceRoots()).resolves.toEqual(["admin/src"]);
    expect(vscode.settings.update).toHaveBeenCalledWith(
      "sourceRoots",
      ["admin/src"],
      "workspace",
    );

    vscode.configuredSourceRoots = ["custom"];
    vscode.settings.update.mockClear();

    await expect(initializeSourceRoots()).resolves.toEqual(["custom"]);
    expect(vscode.settings.update).not.toHaveBeenCalled();
  });

  it("replaces configured roots when explicitly rescanned", async () => {
    vscode.configuredSourceRoots = ["custom"];
    vscode.files.push({ fsPath: "/workspace/mobile/source/index.js" });

    await expect(rescanSourceRoots()).resolves.toEqual(["mobile/source"]);
    expect(vscode.settings.update).toHaveBeenCalledWith(
      "sourceRoots",
      ["mobile/source"],
      "workspace",
    );
  });

  it("preserves an explicitly empty root list", async () => {
    vscode.configuredSourceRoots = [];
    vscode.files.push({ fsPath: "/workspace/admin/src/index.ts" });

    await expect(initializeSourceRoots()).resolves.toEqual([]);
    expect(vscode.settings.update).not.toHaveBeenCalled();
  });
});
