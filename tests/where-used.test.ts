import { describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";
import YAML from "yaml";

const mocks = vi.hoisted(() => ({
  project: undefined as Project | undefined,
  program: {},
  repeatProject: false,
  ignoreFileExtensionsConfigured: false,
  ignoredFiles: [] as string[],
  sourceFiles: [] as Array<{
    getFilePath: () => string;
    getExportDeclarations: () => unknown[];
    getImportDeclarations: () => Array<{
      getModuleSpecifierSourceFile: () => { getFilePath: () => string };
    }>;
  }>,
}));

vi.mock("vscode", () => ({
  EventEmitter: class {
    fire(): void {}
  },
}));
vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  INCLUDE_WHERE_USED: true,
  getSourceProjects: () => {
    const project = mocks.project ?? {
      getSourceFiles: () => mocks.sourceFiles,
      getProgram: () => ({ compilerObject: mocks.program }),
    };
    return mocks.repeatProject ? [project, project] : [project];
  },
  getWatcherConfig: () => ({
    projectRoot: "/workspace",
    ignoredDirectories: [],
    ignoredFiles: mocks.ignoredFiles,
    ignoreFileExtensions: [],
    ignoreFileExtensionsConfigured: mocks.ignoreFileExtensionsConfigured,
  }),
  projectRoot: "/workspace",
}));
vi.mock("../src/fileSync/fileParsing", () => ({
  getDirectDependencies: () => new Set(),
  getDocName: () => "consumer",
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  readFile: vi.fn(),
  updateFile: vi.fn(),
}));
vi.mock("../src/fileSync/indexing", () => ({
  isPathInSubtree: vi.fn(),
}));
vi.mock("../src/fileSync/markdown", () => ({
  mdLink: (name: string, path: string) => `[${name}](${path})`,
}));
vi.mock("../src/fileSync/paths", () => ({
  getAbsPath: (root: string, path: string) =>
    path.startsWith("/") ? path : `${root}/${path}`,
  getDocRelativePath: (path: string) => path,
  getRelPath: (root: string, path: string) => path.slice(root.length + 1),
  repExt: (path: string, extension: string) =>
    path.replace(/\.[^.]+$/, extension),
  resInRoot: async (root: string, path: string) => `${root}/${path}`,
  toPosixPath: (path: string) => path,
}));
vi.mock("../src/fileSync/scheduling", () => ({
  markInternalWrite: vi.fn(),
}));

import { getWhereUsed, refreshWhereUsedField } from "../src/fileSync/fileParsing/tags";
import { readFile, updateFile } from "../src/fileSync/fileSystem";

describe("getWhereUsed", () => {
  it("resolves consumers using real source files and excludes test files", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile(
      "/workspace/src/target.ts",
      "export const target = 1;",
    );
    project.createSourceFile(
      "/workspace/src/index.ts",
      'export { target } from "./target";',
    );
    project.createSourceFile(
      "/workspace/src/consumer.ts",
      'import { target } from "./index";',
    );
    project.createSourceFile(
      "/workspace/src/consumer.test.ts",
      'import { target } from "./target";',
    );
    mocks.project = project;
    try {
      expect(getWhereUsed("src/target.ts")).toEqual([
        "[consumer](src/consumer.md)",
      ]);
    } finally {
      mocks.project = undefined;
    }
  });

  it("reuses the dependency index and rebuilds it when source files change", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile("/workspace/src/target.ts", "export const target = 1;");
    const barrel = project.createSourceFile(
      "/workspace/src/barrel.ts",
      'export { target } from "./target";',
    );
    project.createSourceFile(
      "/workspace/src/consumer.ts",
      'import { target } from "./barrel";',
    );
    mocks.project = project;
    const getSourceFiles = vi.spyOn(project, "getSourceFiles");
    try {
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      getSourceFiles.mockClear();
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      expect(getSourceFiles).not.toHaveBeenCalled();

      barrel.replaceWithText("export const other = 1;");
      expect(getWhereUsed("src/target.ts")).toEqual([]);
      expect(getSourceFiles).toHaveBeenCalled();

      project.createSourceFile(
        "/workspace/src/direct.ts",
        'import { target } from "./target";',
      );
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/direct.md)"]);
    } finally {
      mocks.project = undefined;
    }
  });

  it("rebuilds the index if a cached program reference has expired", () => {
    const references: { value: object | undefined }[] = [];
    vi.stubGlobal("WeakRef", class {
      value: object | undefined;
      constructor(value: object) {
        this.value = value;
        references.push(this);
      }
      deref() {
        return this.value;
      }
    });
    const getImports = vi.fn(() => [{
      getModuleSpecifierSourceFile: () => ({ getFilePath: () => "/workspace/src/target.ts" }),
    }]);
    mocks.program = {};
    mocks.sourceFiles = [{
      getFilePath: () => "/workspace/src/consumer.ts",
      getExportDeclarations: () => [],
      getImportDeclarations: getImports,
    }];
    try {
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      expect(getImports).toHaveBeenCalledOnce();
      references[0].value = undefined;
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      expect(getImports).toHaveBeenCalledTimes(2);
    } finally {
      mocks.sourceFiles = [];
      vi.unstubAllGlobals();
    }
  });

  it("indexes a project shared by multiple source roots only once", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile("/workspace/src/target.ts", "export const target = 1;");
    project.createSourceFile("/workspace/src/consumer.ts", 'import { target } from "./target";');
    mocks.project = project;
    mocks.repeatProject = true;
    const getSourceFiles = vi.spyOn(project, "getSourceFiles");
    try {
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      expect(getSourceFiles).toHaveBeenCalledOnce();
    } finally {
      mocks.project = undefined;
      mocks.repeatProject = false;
    }
  });

  it("rebuilds the index when the source filter changes", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile("/workspace/src/target.ts", "export const target = 1;");
    project.createSourceFile(
      "/workspace/src/consumer.ts",
      'import { target } from "./target";',
    );
    mocks.project = project;
    try {
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
      mocks.ignoredFiles = ["consumer.ts"];
      expect(getWhereUsed("src/target.ts")).toEqual([]);
    } finally {
      mocks.project = undefined;
      mocks.ignoredFiles = [];
    }
  });

  it("excludes test files from the whereUsed documents", () => {
    const targetPath = "/workspace/src/target.ts";
    const createConsumer = (filePath: string) => ({
      getFilePath: () => filePath,
      getExportDeclarations: () => [],
      getImportDeclarations: () => [
        {
          getModuleSpecifierSourceFile: () => ({
            getFilePath: () => targetPath,
          }),
        },
      ],
    });
    mocks.sourceFiles = [
      createConsumer("/workspace/src/consumer.ts"),
      createConsumer("/workspace/src/consumer.test.ts"),
      createConsumer("/workspace/src/consumer.spec.ts"),
    ];
    mocks.program = {};

    expect(getWhereUsed("src/target.ts")).toEqual([
      "[consumer](src/consumer.md)",
    ]);
  });

  it("excludes test consumers and barrels even when test extensions are configured as allowed", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile("/workspace/src/target.ts", "export const target = 1;");
    project.createSourceFile("/workspace/src/consumer.ts", 'import { target } from "./target";');
    project.createSourceFile("/workspace/src/consumer.test.ts", 'import { target } from "./target";');
    project.createSourceFile("/workspace/src/consumer.spec.tsx", 'import { target } from "./target";');
    project.createSourceFile("/workspace/src/consumer.test.js", 'import { target } from "./target";');
    project.createSourceFile("/workspace/src/consumer.spec.jsx", 'import { target } from "./target";');
    project.createSourceFile("/workspace/src/__tests__/helper.ts", 'import { target } from "../target";');
    project.createSourceFile("/workspace/tests/barrel.ts", 'export { target } from "../src/target";');
    project.createSourceFile("/workspace/src/indirect.ts", 'import { target } from "../tests/barrel";');
    mocks.project = project;
    mocks.ignoreFileExtensionsConfigured = true;
    try {
      expect(getWhereUsed("src/target.ts")).toEqual(["[consumer](src/consumer.md)"]);
    } finally {
      mocks.project = undefined;
      mocks.ignoreFileExtensionsConfigured = false;
    }
  });

  it("does not wrap long links when refreshing dependent documents", async () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile("/workspace/src/target.ts", "export const target = 1;");
    project.createSourceFile(
      "/workspace/src/views/components/forms/VeryLongTableHeaderCellEditorComponent.ts",
      'import { target } from "../../../target";',
    );
    mocks.project = project;
    vi.mocked(readFile).mockResolvedValueOnce("---\nwhereUsed: []\n---\nBody");
    try {
      await refreshWhereUsedField("src/target.ts");
      const markdown = vi.mocked(updateFile).mock.calls.at(-1)?.[3];
      const link = "[consumer](src/views/components/forms/VeryLongTableHeaderCellEditorComponent.md)";
      expect(markdown).toContain(`  - "${link}"\n`);
      const frontMatter = /^---\n([\s\S]*?)\n---/.exec(markdown ?? "");
      expect(frontMatter).not.toBeNull();
      expect(YAML.parse(frontMatter?.[1] ?? "").whereUsed).toEqual([link]);
    } finally {
      mocks.project = undefined;
    }
  });
});
