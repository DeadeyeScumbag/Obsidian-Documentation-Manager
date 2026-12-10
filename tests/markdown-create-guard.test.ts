import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ mkdir: vi.fn(), writeFile: vi.fn() }));
vi.mock("fs/promises", () => ({ default: { mkdir: mocks.mkdir, writeFile: mocks.writeFile } }));
vi.mock("../src/config", () => ({}));
vi.mock("../src/fileSync/paths", () => ({
  getAbsPath: (root: string) => root,
  resInRoot: async (root: string, file: string) => `${root}/${file}`,
  repExt: (file: string, ext: string) => file.replace(/\.ts$/, ext),
  getDirName: () => "src",
}));
vi.mock("../src/fileSync/fileSystem", () => ({}));
vi.mock("../src/fileSync/errorHandling", () => ({
  errorCode: (error: NodeJS.ErrnoException) => error.code,
}));
vi.mock("../src/fileSync/scheduling", () => ({}));
vi.mock("../src/fileSync/fileWatchers", () => ({}));
vi.mock("../src/fileSync/tsParsing", () => ({}));
vi.mock("../src/fileSync/fileParsing", () => ({}));
vi.mock("../src/fileSync/indexing", () => ({}));
vi.mock("../src/fileSync/markdown", () => ({}));

import { createMDFile } from "../src/fileSync/fileSystem/crud";

describe("Markdown file creation guard", () => {
  beforeEach(() => {
    mocks.mkdir.mockReset().mockResolvedValue(undefined);
    mocks.writeFile.mockReset().mockResolvedValue(undefined);
  });

  it("runs the guard after preparing directories and immediately before exclusive creation", async () => {
    const guard = vi.fn(async () => {
      expect(mocks.mkdir).toHaveBeenCalled();
      expect(mocks.writeFile).not.toHaveBeenCalled();
    });
    await expect(createMDFile("/docs", "src/file.ts", "Body", guard)).resolves.toBe("/docs/src/file.md");
    expect(guard).toHaveBeenCalledOnce();
    expect(mocks.writeFile).toHaveBeenCalledWith("/docs/src/file.md", "Body", { flag: "wx" });
  });

  it("does not create a file when the guard fails and never overwrites an existing file", async () => {
    await expect(createMDFile("/docs", "src/file.ts", "Body", async () => {
      throw new Error("Source changed");
    })).rejects.toThrow("Source changed");
    expect(mocks.writeFile).not.toHaveBeenCalled();
    mocks.writeFile.mockRejectedValueOnce(Object.assign(new Error("Exists"), { code: "EEXIST" }));
    await expect(createMDFile("/docs", "src/file.ts", "Body")).resolves.toBeUndefined();
  });
});
