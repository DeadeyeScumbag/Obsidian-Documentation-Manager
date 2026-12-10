import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  sourcePath: "/workspace/src/file.ts",
  markdownPath: "/workspace/docs/src/file.md",
  source: {
    version: 1,
    isDirty: false,
    text: "export function run() {}",
    getText() { return this.text; },
    save: vi.fn(),
  },
  markdownDirty: false,
  markdownExists: false,
  disk: "export function run() {}",
  getPair: vi.fn(),
  checkpoint: vi.fn(),
  scaffold: vi.fn(),
  parseFile: vi.fn(),
  lstat: vi.fn(),
}));
vi.mock("node:fs/promises", () => ({
  default: {
    lstat: mocks.lstat,
    readFile: async () => mocks.disk,
  },
}));
vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  workspace: {
    openTextDocument: async () => mocks.source,
    get textDocuments() {
      return [{ uri: { scheme: "file", fsPath: mocks.markdownPath }, isDirty: mocks.markdownDirty }];
    },
  },
}));
vi.mock("../src/config", () => ({ docRoot: "/workspace/docs" }));
vi.mock("../src/fileSync/errorHandling", () => ({
  isMissingFileError: (error: NodeJS.ErrnoException) => error.code === "ENOENT",
}));
vi.mock("../src/fileSync/markdown", () => ({
  scaffoldNewDocumentation: mocks.scaffold,
  metaToPropTable: (item: string) => `table:${item}`,
}));
vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: () => "src/file.ts",
  repExt: (file: string, extension: string) => file.replace(/\.ts$/, extension),
}));
vi.mock("../src/fileSync/scheduling", () => ({ queueFilesystemCheckpoint: mocks.checkpoint }));
vi.mock("../src/fileSync/tsParsing", () => ({ parseFile: mocks.parseFile }));
vi.mock("../src/views/documentActions", () => ({ getActiveDocumentPair: mocks.getPair }));

import { createMissingHealthDocument } from "../src/views/createMissingHealthDocument";

describe("missing health document creation", () => {
  beforeEach(() => {
    mocks.source.version = 1;
    mocks.source.isDirty = false;
    mocks.source.text = "export function run() {}";
    mocks.source.save.mockReset();
    mocks.disk = mocks.source.text;
    mocks.markdownDirty = false;
    mocks.markdownExists = false;
    mocks.getPair.mockReset().mockResolvedValue({
      sourcePath: mocks.sourcePath, markdownPath: mocks.markdownPath,
    });
    mocks.checkpoint.mockReset().mockImplementation(async (task: () => Promise<void>) => task());
    mocks.lstat.mockReset().mockImplementation(async (file: string) => {
      if (file === mocks.markdownPath && !mocks.markdownExists)
        throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return { isFile: () => true, isSymbolicLink: () => false };
    });
    mocks.parseFile.mockReset().mockReturnValue(["function"]);
    mocks.scaffold.mockReset().mockImplementation(async (_path, _tables, verify: () => Promise<void>) => {
      await verify();
      mocks.markdownExists = true;
      return true;
    });
  });

  it("serializes generation and creates from source metadata without saving the source", async () => {
    const verifyReport = vi.fn();
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, verifyReport)).resolves.toBe(true);
    expect(verifyReport).toHaveBeenCalledOnce();
    expect(mocks.checkpoint).toHaveBeenCalledOnce();
    expect(mocks.scaffold).toHaveBeenCalledWith(mocks.sourcePath, ["table:function"], expect.any(Function));
    expect(mocks.source.save).not.toHaveBeenCalled();
    expect(mocks.markdownExists).toBe(true);
  });

  it("only refreshes when the document appeared since the report", async () => {
    mocks.markdownExists = true;
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, vi.fn())).resolves.toBe(false);
    expect(mocks.scaffold).not.toHaveBeenCalled();
    expect(mocks.parseFile).not.toHaveBeenCalled();
  });

  it("rejects dirty source and Markdown buffers before generating", async () => {
    mocks.source.isDirty = true;
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, vi.fn())).rejects.toThrow("Save the source");
    mocks.source.isDirty = false;
    mocks.markdownDirty = true;
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, vi.fn())).rejects.toThrow("changed Markdown");
    expect(mocks.scaffold).not.toHaveBeenCalled();
  });

  it("rechecks the source and active pair immediately before creation", async () => {
    mocks.scaffold.mockImplementationOnce(async (_path, _tables, verify: () => Promise<void>) => {
      mocks.disk = "changed";
      await verify();
      mocks.markdownExists = true;
      return true;
    });
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, vi.fn())).rejects.toThrow("source changed");
    expect(mocks.markdownExists).toBe(false);
    mocks.disk = mocks.source.text;
    mocks.getPair.mockResolvedValue(undefined);
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, vi.fn())).rejects.toThrow("active document changed");
  });

  it("surfaces stale reports and generation failures", async () => {
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, () => {
      throw new Error("Report changed");
    })).rejects.toThrow("Report changed");
    mocks.scaffold.mockRejectedValueOnce(new Error("Template unavailable"));
    await expect(createMissingHealthDocument(mocks.sourcePath, mocks.markdownPath, vi.fn())).rejects.toThrow("Template unavailable");
    expect(mocks.source.save).not.toHaveBeenCalled();
  });
});
