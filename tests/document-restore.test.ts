import { beforeEach, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  content: "Current document",
  documents: [] as Array<{
    uri: { scheme: string; fsPath: string };
    isDirty: boolean;
    version: number;
    getText(): string;
  }>,
  pair: { sourcePath: "/workspace/src/file.ts", markdownPath: "/workspace/docs/file.md" },
  getPair: vi.fn(),
  warning: vi.fn(),
  updateFile: vi.fn(),
  markInternalWrite: vi.fn(),
  checkpoint: vi.fn(),
}));

vi.mock("node:fs/promises", () => ({
  default: { readFile: async () => mocks.content },
}));
vi.mock("vscode", () => ({
  window: { showWarningMessage: mocks.warning },
  workspace: { get textDocuments() { return mocks.documents; } },
}));
vi.mock("../src/config", () => ({ docRoot: "/workspace/docs" }));
vi.mock("../src/fileSync/fileSystem", () => ({ updateFile: mocks.updateFile }));
vi.mock("../src/fileSync/paths", () => ({
  isInsideRoot: (root: string, file: string) => file.startsWith(`${root}/`),
}));
vi.mock("../src/fileSync/scheduling", () => ({
  markInternalWrite: mocks.markInternalWrite,
  queueFilesystemCheckpoint: mocks.checkpoint,
}));
vi.mock("../src/views/documentActions", () => ({
  getActiveDocumentPair: mocks.getPair,
}));

import {
  getDocumentBackup,
  initializeDocumentBackups,
  saveDocumentBackup,
} from "../src/fileSync/markdown/documentBackups";
import { restoreDocument } from "../src/views/restoreDocument";

const values = new Map<string, unknown>();
const storage: vscode.Memento = {
  keys: () => [...values.keys()],
  get: vi.fn((key: string, fallback?: unknown) => values.get(key) ?? fallback),
  update: vi.fn(async (key: string, value: unknown) => { values.set(key, value); }),
};

beforeEach(async () => {
  values.clear();
  mocks.content = "Current document";
  mocks.documents = [];
  mocks.getPair.mockReset().mockResolvedValue(mocks.pair);
  mocks.warning.mockReset().mockResolvedValue("Restore");
  mocks.markInternalWrite.mockReset();
  mocks.checkpoint.mockReset().mockImplementation(async (task: () => Promise<void>) => task());
  mocks.updateFile.mockReset().mockImplementation(async (_root, _file, _extension, content, verify) => {
    await verify();
    mocks.content = content;
  });
  initializeDocumentBackups(storage);
  await saveDocumentBackup(mocks.pair.markdownPath, "Previous entire document");
});

it("restores the complete backup after confirmation and retains it", async () => {
  expect(await restoreDocument(mocks.pair.markdownPath, storage)).toEqual(mocks.pair);
  expect(mocks.warning).toHaveBeenCalledWith(
    expect.stringContaining("entire document"),
    { modal: true },
    "Restore",
  );
  expect(mocks.checkpoint).toHaveBeenCalledOnce();
  expect(mocks.updateFile).toHaveBeenCalledWith(
    "/workspace/docs", "file.md", ".md", "Previous entire document", expect.any(Function),
  );
  expect(mocks.content).toBe("Previous entire document");
  expect(getDocumentBackup(storage, mocks.pair.markdownPath)).toBe("Previous entire document");
});

it("does not restore when cancelled or when a backup is unavailable", async () => {
  mocks.warning.mockResolvedValueOnce(undefined);
  expect(await restoreDocument(mocks.pair.markdownPath, storage)).toBeUndefined();
  expect(mocks.updateFile).not.toHaveBeenCalled();
  values.clear();
  await expect(restoreDocument(mocks.pair.markdownPath, storage)).rejects.toThrow("No previous document backup");
  expect(mocks.updateFile).not.toHaveBeenCalled();
});

it("does not overwrite dirty or concurrently changed documents", async () => {
  mocks.documents = [{
    uri: { scheme: "file", fsPath: mocks.pair.markdownPath },
    isDirty: true,
    version: 1,
    getText: () => mocks.content,
  }];
  await expect(restoreDocument(mocks.pair.markdownPath, storage)).rejects.toThrow("Save or review");
  mocks.documents = [];
  mocks.warning.mockImplementationOnce(async () => {
    mocks.content = "Changed while confirming";
    return "Restore";
  });
  await expect(restoreDocument(mocks.pair.markdownPath, storage)).rejects.toThrow("changed during sync");
  expect(mocks.updateFile).not.toHaveBeenCalled();
});

it("rejects a changed pair or backup before writing", async () => {
  mocks.warning.mockImplementationOnce(async () => {
    await saveDocumentBackup(mocks.pair.markdownPath, "Newer backup");
    return "Restore";
  });
  await expect(restoreDocument(mocks.pair.markdownPath, storage)).rejects.toThrow("backup changed");
  mocks.getPair.mockResolvedValueOnce(mocks.pair).mockResolvedValueOnce(undefined);
  await expect(restoreDocument(mocks.pair.markdownPath, storage)).rejects.toThrow("document or its backup changed");
  expect(mocks.updateFile).not.toHaveBeenCalled();
});
