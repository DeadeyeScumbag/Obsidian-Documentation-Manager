import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  applyEdit: vi.fn(),
  includeFile: vi.fn(),
  config: {
    projectRoot: "/workspace",
    srcRoots: ["src"],
    sourceFileExtensions: [".ts", ".tsx", ".js", ".jsx"],
  },
}));

vi.mock("vscode", () => ({
  TextEdit: {
    insert: (position: vscode.Position, newText: string) => ({
      range: { start: position, end: position }, newText,
    }),
  },
  WorkspaceEdit: class {
    edits: vscode.TextEdit[] = [];
    set(_uri: vscode.Uri, edits: vscode.TextEdit[]) { this.edits = edits; }
  },
  workspace: { applyEdit: mocks.applyEdit },
}));
vi.mock("../src/config/config", () => ({
  getWatcherConfig: () => mocks.config,
  sourceFileFilter: () => mocks.includeFile,
}));
vi.mock("../src/fileSync/paths", () => ({
  isInsideRoot: (root: string, file: string) => file.startsWith(`${root}/`),
}));

import { completeSourceJsDoc, getAutomaticJsDocTextEdits } from "../src/commands/jsDocEdits";

function createDocument(source: string, fileName = "/workspace/src/file.ts") {
  const document = {
    uri: { scheme: "file", fsPath: fileName },
    languageId: "typescript",
    fileName,
    version: 1,
    getText: () => source,
    positionAt: (offset: number) => ({ line: 0, character: offset }),
    offsetAt: (position: vscode.Position) => position.character,
    save: vi.fn().mockResolvedValue(true),
  } as unknown as vscode.TextDocument;
  mocks.applyEdit.mockImplementation(async ({ edits }: { edits: vscode.TextEdit[] }) => {
    for (const edit of [...edits].sort((a, b) => b.range.start.character - a.range.start.character)) {
      const offset = edit.range.start.character;
      source = source.slice(0, offset) + edit.newText + source.slice(offset);
    }
    Object.defineProperty(document, "version", { value: document.version + 1, configurable: true });
    return true;
  });
  return document;
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.includeFile.mockReturnValue(true);
});

describe("JSDoc source edits", () => {
  it("adds missing exported API documentation and saves only when needed", async () => {
    const document = createDocument("export function run({ value }: any) { return value; }");
    await completeSourceJsDoc(document);
    expect(document.getText()).toContain("@param param1.value");
    expect(document.save).toHaveBeenCalledOnce();
    await completeSourceJsDoc(document);
    expect(mocks.applyEdit).toHaveBeenCalledOnce();
    expect(document.save).toHaveBeenCalledOnce();
  });

  it("reuses a completed analysis until the document changes", async () => {
    const document = createDocument("/** Runs.\n * @environment\n */\nexport function run() {}");
    const getText = vi.spyOn(document, "getText");
    await completeSourceJsDoc(document);
    expect(getText).toHaveBeenCalledOnce();
    await completeSourceJsDoc(document);
    expect(getText).toHaveBeenCalledOnce();

    Object.defineProperty(document, "version", { value: 2, configurable: true });
    await completeSourceJsDoc(document);
    expect(getText).toHaveBeenCalledTimes(2);
  });

  it("reports rejected edits and does not save", async () => {
    const document = createDocument("export function run() {}");
    mocks.applyEdit.mockResolvedValue(false);
    await expect(completeSourceJsDoc(document)).rejects.toThrow("Could not apply generated JSDoc");
    expect(document.save).not.toHaveBeenCalled();
  });

  it("does not save when the document changes during the edit", async () => {
    const document = createDocument("export function run() {}");
    mocks.applyEdit.mockImplementation(async () => {
      Object.defineProperty(document, "version", { value: 3 });
      return true;
    });
    await expect(completeSourceJsDoc(document)).rejects.toThrow("source file changed");
    expect(document.save).not.toHaveBeenCalled();
  });

  it("reports a failed save", async () => {
    const document = createDocument("export function run() {}");
    vi.mocked(document.save).mockResolvedValue(false);
    await expect(completeSourceJsDoc(document)).rejects.toThrow("Could not save generated JSDoc");
  });
});

describe("automatic JSDoc on save", () => {
  it("returns save edits for exported declarations without saving recursively", () => {
    const document = createDocument("function local() {} export function run(input: string) {}");
    const edits = getAutomaticJsDocTextEdits(document);
    expect(edits).toHaveLength(1);
    expect(edits[0].newText).toContain("@param input");
    expect(document.save).not.toHaveBeenCalled();
    expect(mocks.applyEdit).not.toHaveBeenCalled();
  });

  it("adds reviewable environment hints through automatic save edits", () => {
    const document = createDocument('import * as vscode from "vscode";\nexport function run() { vscode.window.showInformationMessage("ready"); }');
    const edits = getAutomaticJsDocTextEdits(document);
    expect(edits[0].newText).toContain("@environment Needs review. Observed imports: `vscode`.");
  });

  it("does not change sources outside tracked roots or excluded by the source filter", () => {
    expect(getAutomaticJsDocTextEdits(createDocument("export function run() {}", "/workspace/other/file.ts"))).toEqual([]);
    mocks.includeFile.mockReturnValue(false);
    expect(getAutomaticJsDocTextEdits(createDocument("export function run() {}"))).toEqual([]);
  });

  it("does not edit unsupported documents", () => {
    expect(getAutomaticJsDocTextEdits(createDocument("export function run() {}", "/workspace/src/file.py"))).toEqual([]);
  });
});
