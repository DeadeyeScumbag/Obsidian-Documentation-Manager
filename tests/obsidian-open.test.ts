import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  markdownPath: "/workspace/My Vault/docs/notes/A & B.md",
  document: {
    uri: { scheme: "file", fsPath: "/workspace/src/example.ts" },
    languageId: "typescript",
  },
  openExternal: vi.fn(async () => true),
  readCompletionStats: vi.fn(async () => ({
    checked: 1,
    total: 2,
    percent: 50,
  })),
}));

vi.mock("vscode", () => ({
  TabInputCustom: class {},
  TabInputText: class {},
  TabInputWebview: class {},
  Range: class {},
  CodeLens: class {
    constructor(
      public range: unknown,
      public command: unknown,
    ) {}
  },
  Uri: { parse: (value: string) => value },
  env: { openExternal: mocks.openExternal },
  window: {
    activeTextEditor: { document: mocks.document },
    tabGroups: { activeTabGroup: { activeTab: undefined } },
  },
}));
vi.mock("../src/config", () => ({
  codeLensChangeEmitter: { event: vi.fn() },
  docRoot: "/workspace/My Vault/docs",
}));
vi.mock("../src/editorFeatures", () => ({
  getPairedMarkdownPath: () => mocks.markdownPath,
  readCompletionStats: mocks.readCompletionStats,
}));
vi.mock("../src/fileSync/fileWatchers", () => ({
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));

import { createHeaderCodeLensProvider } from "../src/editorFeatures/providers";
import { getObsidianUri } from "../src/editorFeatures/obsidianUri";
import { openInObsidian } from "../src/views/documentActions";

describe("Open in Obsidian", () => {
  beforeEach(() => {
    mocks.openExternal.mockClear();
    mocks.readCompletionStats.mockClear();
  });

  it("uses the absolute note path for both the panel and CodeLens", async () => {
    const expected =
      "obsidian://open?path=%2Fworkspace%2FMy%20Vault%2Fdocs%2Fnotes%2FA%20%26%20B.md";
    await openInObsidian(mocks.markdownPath);
    expect(mocks.openExternal).toHaveBeenCalledWith(expected);

    const provider = createHeaderCodeLensProvider();
    const lenses = await provider.provideCodeLenses(
      mocks.document as vscode.TextDocument,
      { isCancellationRequested: false, onCancellationRequested: vi.fn() },
    );
    expect(lenses?.[1].command?.arguments).toEqual([expected]);
  });

  it("encodes Windows paths without assuming a vault name", () => {
    expect(getObsidianUri("C:\\My Vault\\docs\\note #1.md")).toBe(
      "obsidian://open?path=C%3A%5CMy%20Vault%5Cdocs%5Cnote%20%231.md",
    );
  });

  it("reports failure to open Obsidian", async () => {
    mocks.openExternal.mockResolvedValueOnce(false);
    await expect(openInObsidian(mocks.markdownPath)).rejects.toThrow(
      "Obsidian could not be opened.",
    );
  });
});
