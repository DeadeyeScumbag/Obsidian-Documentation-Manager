import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const uri = {
    toString: vi.fn(),
    with: vi.fn(),
  };
  return {
    file: vi.fn(() => uri),
    uri,
  };
});

vi.mock("vscode", () => ({
  Uri: { file: mocks.file },
}));
vi.mock("../src/config", () => ({
  SOURCE_FILE_EXTENSIONS: new Map([
    ["typescript", ".ts"],
    ["typescriptreact", ".tsx"],
  ]),
}));
vi.mock("../src/fileSync/paths", () => ({
  getBaseName: (filePath: string) => filePath.split("/").at(-1),
  isSrcFileType: (fileName: string) =>
    fileName.endsWith(".ts") || fileName.endsWith(".tsx"),
}));

import { mdSrcLink } from "../src/fileSync/markdown/primitives/links";

describe("mdSrcLink", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("uses an absolute VS Code file URI for source links", () => {
    const filePath =
      "/storage/Projects/Obsidian Documentation Manager/src/file.ts";
    mocks.uri.toString.mockReturnValue(
      "vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/file.ts",
    );
    mocks.uri.with.mockReturnValue(mocks.uri);

    expect(mdSrcLink(filePath)).toBe(
      "[file.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/file.ts)",
    );
    expect(mocks.file).toHaveBeenCalledWith(filePath);
    expect(mocks.uri.with).toHaveBeenCalledWith({
      scheme: "vscode",
      authority: "file",
    });
  });
});
