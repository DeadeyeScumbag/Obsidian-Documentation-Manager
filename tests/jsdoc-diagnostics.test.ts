import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  set: vi.fn(),
  delete: vi.fn(),
  dispose: vi.fn(),
  open: undefined as ((document: vscode.TextDocument) => void) | undefined,
  change: undefined as ((event: vscode.TextDocumentChangeEvent) => void) | undefined,
  close: undefined as ((document: vscode.TextDocument) => void) | undefined,
  configuration: undefined as ((event: vscode.ConfigurationChangeEvent) => void) | undefined,
  folders: undefined as (() => void) | undefined,
  documents: [] as vscode.TextDocument[],
  include: true,
  config: {
    projectRoot: "/workspace",
    srcRoots: ["src"],
    sourceFileExtensions: [".ts"],
    includeNonExportedFunctions: false,
  },
}));

vi.mock("node:fs", async (importOriginal) => ({
  ...(await importOriginal<typeof import("node:fs")>()),
  existsSync: () => false,
}));
vi.mock("vscode", () => ({
  Disposable: class {
    constructor(private callback: () => void) {}
    dispose() { this.callback(); }
  },
  Range: class {
    constructor(public start: vscode.Position, public end: vscode.Position) {}
  },
  Diagnostic: class {
    source = "";
    constructor(public range: vscode.Range, public message: string, public severity: number) {}
  },
  DiagnosticSeverity: { Warning: 1 },
  languages: {
    createDiagnosticCollection: () => ({
      set: mocks.set, delete: mocks.delete, dispose: mocks.dispose,
    }),
  },
  workspace: {
    get textDocuments() { return mocks.documents; },
    getWorkspaceFolder: (uri: vscode.Uri) => uri.fsPath.startsWith("/workspace/") ? {} : undefined,
    onDidOpenTextDocument: (callback: typeof mocks.open) => { mocks.open = callback; return { dispose() {} }; },
    onDidChangeTextDocument: (callback: typeof mocks.change) => { mocks.change = callback; return { dispose() {} }; },
    onDidCloseTextDocument: (callback: typeof mocks.close) => { mocks.close = callback; return { dispose() {} }; },
    onDidChangeConfiguration: (callback: typeof mocks.configuration) => { mocks.configuration = callback; return { dispose() {} }; },
    onDidChangeWorkspaceFolders: (callback: typeof mocks.folders) => { mocks.folders = callback; return { dispose() {} }; },
  },
}));
vi.mock("../src/config/config", () => ({
  getWatcherConfig: () => mocks.config,
  sourceFileFilter: () => () => mocks.include,
}));
vi.mock("../src/fileSync/paths", () => ({
  isInsideRoot: (root: string, target: string) => target === root || target.startsWith(`${root}/`),
}));
vi.mock("../src/fileSync/tsParsing", () => ({}));

import { registerJsDocDiagnostics } from "../src/editorFeatures/jsDocDiagnostics";

function document(source: string, fileName = "/workspace/src/file.ts") {
  let text = source;
  const uri = { scheme: "file", fsPath: fileName, toString: () => `file://${fileName}` } as vscode.Uri;
  return {
    uri,
    languageId: "typescript",
    isClosed: false,
    getText: () => text,
    positionAt: (offset: number) => {
      const before = text.slice(0, offset).split("\n");
      return { line: before.length - 1, character: before[before.length - 1].length };
    },
    replace: (value: string) => { text = value; },
  } as unknown as vscode.TextDocument & { replace(value: string): void };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  mocks.documents = [];
  mocks.include = true;
  mocks.config.includeNonExportedFunctions = false;
});

afterEach(() => vi.useRealTimers());

describe("JSDoc editor diagnostics", () => {
  it("underlines the JSDoc lines with missing descriptions and clears them after editing", () => {
    const file = document(`/**
 *
 * @param input
 * @param flag Description.
 * @returns
 */
export function run(input: string, flag: boolean): string { return input; }`);
    mocks.documents = [file];
    const disposable = registerJsDocDiagnostics();
    vi.runAllTimers();
    const diagnostics = mocks.set.mock.calls[0][1] as vscode.Diagnostic[];
    expect(diagnostics.map((item) => [item.range.start.line, item.severity, item.message])).toEqual([
      [1, 1, "Missing JSDoc description for run"],
      [2, 1, "Missing JSDoc description for parameter input in run"],
      [4, 1, "Missing JSDoc return description for run"],
    ]);
    expect(diagnostics.every((item) => item.source === "ODM" && item.range.end.character > item.range.start.character)).toBe(true);

    file.replace(`/**
 * Description.
 * @param input Input.
 * @param flag Description.
 * @returns Output.
 */
export function run(input: string, flag: boolean): string { return input; }`);
    mocks.change?.({ document: file, contentChanges: [], reason: undefined });
    vi.runAllTimers();
    expect(mocks.set.mock.lastCall?.[1]).toEqual([]);
    disposable.dispose();
    expect(mocks.dispose).toHaveBeenCalledOnce();
  });

  it("respects tracked files and the non-exported function setting", () => {
    const file = document("/** Description.\n * @param input\n */\nfunction local(input: string): void {}");
    mocks.documents = [file];
    const disposable = registerJsDocDiagnostics();
    vi.runAllTimers();
    expect(mocks.set.mock.lastCall?.[1]).toEqual([]);
    mocks.config.includeNonExportedFunctions = true;
    mocks.configuration?.({ affectsConfiguration: () => true } as vscode.ConfigurationChangeEvent);
    vi.runAllTimers();
    expect(mocks.set.mock.lastCall?.[1]).toHaveLength(1);
    mocks.include = false;
    mocks.change?.({ document: file, contentChanges: [], reason: undefined });
    vi.runAllTimers();
    expect(mocks.delete).toHaveBeenCalledWith(file.uri);
    disposable.dispose();
  });

  it("only marks existing JSDoc lines and skips return tags for void functions", () => {
    const file = document(`/** Description.
 * @param options["display name"]
 * @returns
 */
export const run = ({ "display name": name }: any): void => {};
export function undocumented(value: string) { return value; }`);
    mocks.documents = [file];
    const disposable = registerJsDocDiagnostics();
    vi.runAllTimers();
    const diagnostics = mocks.set.mock.lastCall?.[1] as vscode.Diagnostic[];
    expect(diagnostics.map((item) => [item.range.start.line, item.message])).toEqual([
      [1, 'Missing JSDoc description for parameter options["display name"] in run'],
    ]);
    disposable.dispose();
  });

  it("cancels pending work on close and disposal", () => {
    const file = document("/** */\nexport function run(): void {}");
    const disposable = registerJsDocDiagnostics();
    mocks.open?.(file);
    mocks.close?.(file);
    vi.runAllTimers();
    expect(mocks.set).not.toHaveBeenCalled();
    expect(mocks.delete).toHaveBeenCalledWith(file.uri);
    mocks.open?.(file);
    disposable.dispose();
    vi.runAllTimers();
    expect(mocks.set).not.toHaveBeenCalled();
  });
});
