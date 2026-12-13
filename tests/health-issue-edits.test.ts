import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  pair: { sourcePath: "/workspace/src/file.ts", markdownPath: "/workspace/docs/file.md" },
  documents: new Map<string, {
    uri: { fsPath: string };
    version: number;
    isDirty: boolean;
    text: string;
    getText(): string;
    positionAt(offset: number): number;
    save(): Promise<boolean>;
  }>(),
  files: new Map<string, string>(),
  applyEdit: vi.fn(),
  getPair: vi.fn(),
  lstat: vi.fn(),
}));

vi.mock("node:fs/promises", () => ({
  default: {
    lstat: mocks.lstat,
    readFile: async (path: string) => {
      const content = mocks.files.get(path);
      if (content === undefined) throw new Error("Missing file");
      return content;
    },
  },
}));
vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  Range: class {
    constructor(public start: number, public end: number) {}
  },
  WorkspaceEdit: class {
    uri?: { fsPath: string };
    range?: { start: number; end: number };
    replacement?: string;
    replace(uri: { fsPath: string }, range: { start: number; end: number }, replacement: string) {
      this.uri = uri;
      this.range = range;
      this.replacement = replacement;
    }
  },
  workspace: {
    openTextDocument: async (uri: { fsPath: string }) => {
      const document = mocks.documents.get(uri.fsPath);
      if (!document) throw new Error("Missing document");
      return document;
    },
    applyEdit: mocks.applyEdit,
  },
}));
vi.mock("../src/views/documentActions", () => ({
  getActiveDocumentPair: mocks.getPair,
}));

import { prepareHealthIssueEdit, saveHealthIssueEdit } from "../src/views/healthIssueEdits";

function document(filePath: string, text: string) {
  const result = {
    uri: { fsPath: filePath },
    version: 1,
    isDirty: false,
    text,
    getText() { return this.text; },
    positionAt(offset: number) { return offset; },
    save: vi.fn(async () => {
      mocks.files.set(filePath, result.text);
      result.isDirty = false;
      return true;
    }),
  };
  mocks.documents.set(filePath, result);
  mocks.files.set(filePath, text);
  return result;
}

describe("health issue edit sessions", () => {
  beforeEach(() => {
    mocks.documents.clear();
    mocks.files.clear();
    mocks.getPair.mockReset().mockResolvedValue(mocks.pair);
    mocks.lstat.mockReset().mockResolvedValue({ isFile: () => true, isSymbolicLink: () => false });
    mocks.applyEdit.mockReset().mockImplementation(async (edit: {
      uri: { fsPath: string };
      range: { start: number; end: number };
      replacement: string;
    }) => {
      const target = mocks.documents.get(edit.uri.fsPath)!;
      target.text = target.text.slice(0, edit.range.start) + edit.replacement + target.text.slice(edit.range.end);
      target.version++;
      target.isDirty = true;
      return true;
    });
  });

  it("saves only the resolved range and prevents replay", async () => {
    const source = document(mocks.pair.sourcePath, "export function run() {}");
    const target = document(mocks.pair.markdownPath, "Before\nNeeds review.\nAfter");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 7, 20);
    await saveHealthIssueEdit(session, "Updated.", mocks.getPair);
    expect(target.text).toBe("Before\nUpdated.\nAfter");
    expect(mocks.files.get(target.uri.fsPath)).toBe(target.text);
    expect(source.text).toBe("export function run() {}");
    expect(target.save).toHaveBeenCalledOnce();
    await expect(saveHealthIssueEdit(session, "Again", mocks.getPair)).rejects.toThrow("no longer available");
  });

  it("refuses dirty files, invalid ranges, and stale resolved content", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    target.isDirty = true;
    await expect(prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 1)).rejects.toThrow("Save the open file");
    target.isDirty = false;
    await expect(prepareHealthIssueEdit(target.uri.fsPath, "stale", 0, 1)).rejects.toThrow("changed");
    await expect(prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 9)).rejects.toThrow("changed");
    expect(mocks.applyEdit).not.toHaveBeenCalled();
  });

  it("rejects files outside the active pair and symbolic links", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    await expect(prepareHealthIssueEdit("/workspace/other.md", "", 0, 0)).rejects.toThrow("active document");
    mocks.lstat.mockResolvedValueOnce({ isFile: () => false, isSymbolicLink: () => true });
    await expect(prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 1)).rejects.toThrow("regular file");
  });

  it("rejects a source snapshot that changed after resolving a Markdown finding", async () => {
    document(mocks.pair.sourcePath, "new source");
    const target = document(mocks.pair.markdownPath, "original");
    await expect(prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 1, "old source"))
      .rejects.toThrow("source changed");
    expect(mocks.applyEdit).not.toHaveBeenCalled();
  });

  it("does not rewrite an unchanged range", async () => {
    const source = document(mocks.pair.sourcePath, "source");
    const session = await prepareHealthIssueEdit(source.uri.fsPath, source.text, 0, 6);
    await saveHealthIssueEdit(session, "source", mocks.getPair);
    expect(mocks.applyEdit).not.toHaveBeenCalled();
    expect(source.save).not.toHaveBeenCalled();
  });

  it("can edit a source issue when no paired document exists", async () => {
    const source = document(mocks.pair.sourcePath, "/** */\nexport function run() {}");
    const session = await prepareHealthIssueEdit(source.uri.fsPath, source.text, 4, 4);
    await saveHealthIssueEdit(session, "Description.", mocks.getPair);
    expect(source.text).toBe("/** Description.*/\nexport function run() {}");
  });

  it("uses the editor tab's pair verification during saving", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.getPair.mockResolvedValue(undefined);
    const resolvePair = vi.fn().mockResolvedValue(mocks.pair);
    await saveHealthIssueEdit(session, "updated", resolvePair);
    expect(resolvePair).toHaveBeenCalledTimes(3);
    expect(target.text).toBe("updated");
  });

  it.each([
    ["missing", undefined],
    ["source", { ...mocks.pair, sourcePath: "/workspace/src/other.ts" }],
    ["Markdown", { ...mocks.pair, markdownPath: "/workspace/docs/other.md" }],
  ])("does not apply an edit when the tab's %s pair changes", async (_change, pair) => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    await expect(saveHealthIssueEdit(session, "updated", async () => pair)).rejects.toThrow("changed");
    expect(mocks.applyEdit).not.toHaveBeenCalled();
  });

  it.each(["source", "disk", "pair"] as const)(
    "rejects a changed %s before applying an edit",
    async (change) => {
      const source = document(mocks.pair.sourcePath, "source");
      const target = document(mocks.pair.markdownPath, "original");
      const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
      if (change === "source") { source.text = "changed"; source.version++; }
      if (change === "disk") mocks.files.set(target.uri.fsPath, "changed");
      if (change === "pair") mocks.getPair.mockResolvedValue(undefined);
      await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("changed");
      expect(mocks.applyEdit).not.toHaveBeenCalled();
      expect(target.save).not.toHaveBeenCalled();
    },
  );

  it("does not save when the file changes while an edit is applied", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.applyEdit.mockImplementationOnce(async () => {
      target.text = "concurrent edit";
      target.version += 2;
      target.isDirty = true;
      return true;
    });
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("Review it in VS Code");
    expect(target.save).not.toHaveBeenCalled();
  });

  it.each([
    ["content", "concurrent edit", 1],
    ["version", "updated", 2],
  ])("rejects a post-edit %s mismatch", async (_change, text, increment) => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.applyEdit.mockImplementationOnce(async () => {
      target.text = text;
      target.version += increment;
      target.isDirty = true;
      return true;
    });
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("Review it in VS Code");
    expect(target.save).not.toHaveBeenCalled();
  });

  it("rechecks the edited document after asynchronous verification", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.getPair
      .mockResolvedValueOnce(mocks.pair)
      .mockResolvedValueOnce(mocks.pair)
      .mockImplementationOnce(async () => {
        target.text = "concurrent edit";
        return mocks.pair;
      });
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("Review it in VS Code");
    expect(target.save).not.toHaveBeenCalled();
  });

  it("does not save if the source changes while a Markdown edit is applied", async () => {
    const source = document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.applyEdit.mockImplementationOnce(async () => {
      target.text = "updated";
      target.version++;
      target.isDirty = true;
      source.text = "changed";
      source.version++;
      return true;
    });
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("Review it in VS Code");
    expect(target.save).not.toHaveBeenCalled();
  });

  it("rechecks the target immediately before applying an edit", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.getPair.mockResolvedValueOnce(mocks.pair).mockImplementationOnce(async () => {
      target.text = "changed";
      target.version++;
      target.isDirty = true;
      return mocks.pair;
    });
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("changed");
    expect(mocks.applyEdit).not.toHaveBeenCalled();
  });

  it("surfaces failed edits and saves", async () => {
    document(mocks.pair.sourcePath, "source");
    const target = document(mocks.pair.markdownPath, "original");
    const session = await prepareHealthIssueEdit(target.uri.fsPath, target.text, 0, 8);
    mocks.applyEdit.mockResolvedValueOnce(false);
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("Could not apply");
    target.save.mockResolvedValueOnce(false);
    await expect(saveHealthIssueEdit(session, "updated", mocks.getPair)).rejects.toThrow("Could not save");
  });
});
