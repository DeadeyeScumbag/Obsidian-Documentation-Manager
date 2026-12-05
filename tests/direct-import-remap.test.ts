import { beforeEach, describe, expect, it, vi } from "vitest";

const { directImportsByFile } = vi.hoisted(() => ({
  directImportsByFile: new Map<string, Set<string>>(),
}));

vi.mock("vscode", () => ({}));

vi.mock("../src/config", () => ({
  directImportsByFile,
  DEFAULT_DOC_PROPS: { Platforms: "Both" },
  docRoot: "/workspace/docs",
  FRONT_MATTER_REGEX: /^---[ \t]*\r?\n([\s\S]*?)\r?\n---/,
  INCLUDE_AUTHOR: true,
  INCLUDE_WHERE_USED: true,
  getSourceProjects: () => [],
  projectRoot: "/workspace",
  ROOT_PLATFORMS: new Map(),
}));

vi.mock("../src/fileSync/indexing", () => ({
  isPathInSubtree: (targetPath: string, rootDir: string) =>
    targetPath === rootDir || targetPath.startsWith(`${rootDir}/`),
}));

vi.mock("../src/fileSync/fileParsing", () => ({
  getDocumentName: (path: string) => path,
  getDirectDependencies: () => new Set<string>(),
}));

vi.mock("../src/fileSync/scheduling", () => ({
  markInternalWrite: vi.fn(),
}));

vi.mock("../src/fileSync/paths", () => ({
  getRelPath: () => "",
  repExt: (path: string, extension: string) => path + extension,
  toPosixPath: (path: string) => path,
  getAbsPath: (path: string) => path,
  resInRoot: async (_root: string, path: string) => path,
}));

vi.mock("../src/fileSync/fileSystem", () => ({
  readFile: vi.fn(),
  updateFile: vi.fn(),
}));

vi.mock("../src/fileSync/markdown", () => ({
  mdLink: (_name: string, path: string) => path,
}));

import { remapDirectImportsSubtree } from "../src/fileSync/fileParsing/tags";

describe("remapDirectImportsSubtree", () => {
  beforeEach(() => {
    directImportsByFile.clear();
  });

  it("remaps external imports and marks the new target for refresh", () => {
    directImportsByFile.set(
      "src/consumer.ts",
      new Set(["src/feature/old.ts"]),
    );

    const affected = remapDirectImportsSubtree(
      "src/feature/old.ts",
      "src/feature/new.ts",
    );

    expect(directImportsByFile.get("src/consumer.ts")).toEqual(
      new Set(["src/feature/new.ts"]),
    );
    expect(affected).toEqual(new Set(["src/feature/new.ts"]));
  });

  it("marks dependencies when a source file moves into a new subtree", () => {
    directImportsByFile.set(
      "src/feature/old.ts",
      new Set(["src/shared.ts"]),
    );

    const affected = remapDirectImportsSubtree(
      "src/feature",
      "src/moved",
    );

    expect(directImportsByFile.get("src/moved/old.ts")).toEqual(
      new Set(["src/shared.ts"]),
    );
    expect(affected).toEqual(new Set(["src/shared.ts"]));
  });
});
