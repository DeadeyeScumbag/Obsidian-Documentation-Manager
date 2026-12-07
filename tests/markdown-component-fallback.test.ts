import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  existingComponent: undefined as string | undefined,
  readTemplate: vi.fn(),
  getDefault: vi.fn(),
  updateFile: vi.fn(),
}));

vi.mock("node:fs/promises", () => ({
  default: { readFile: vi.fn(async () => "---\n---\n<!-- DOC-BODY -->\nold body") },
}));
vi.mock("../src/config", () => ({
  DOC_BODY_MARKER: "\n<!-- DOC-BODY -->\n",
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  docRoot: "/docs",
  templateRoot: "/templates",
}));
vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (target: string) => target,
  joinPath: (...parts: string[]) => parts.join("/"),
  repExt: (target: string) => target.replace(/\.ts$/, ".md"),
  resInRoot: async (root: string, target: string) => `${root}/${target}`,
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  createMDFile: vi.fn(),
  readFile: mocks.readTemplate,
  updateFile: mocks.updateFile,
}));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));
vi.mock("../src/fileSync/markdown", () => ({
  buildInitialDocProps: vi.fn(),
  buildSourceYamlProps: vi.fn(async () => ({})),
  getDefaultComponentType: mocks.getDefault,
  extractDocProps: () => ({ componentType: mocks.existingComponent }),
  resolveComponentKind: (value: unknown) => value === "view" ? "view" : undefined,
  extractExistingPropDescriptions: () => ({}),
  mergePropDescriptions: (tables: unknown) => tables,
  addComponentTypeMarker: (header: string, type: string) => `${header}:${type}`,
  extractIdBlock: () => "",
  mdHeader: () => "header",
}));
vi.mock("../src/fileSync/markdown/templateBody", () => ({
  mergeTemplateSections: () => "new body",
  updateComponentTemplate: vi.fn(),
}));
vi.mock("../src/fileSync/markdown/blocks/yamlHeader", () => ({
  parseYamlHeader: () => ({}),
}));

import { updateDocumentation } from "../src/fileSync/markdown/crud";

beforeEach(() => {
  mocks.existingComponent = undefined;
  mocks.readTemplate.mockReset().mockResolvedValue("template");
  mocks.getDefault.mockReset().mockReturnValue("service");
  mocks.updateFile.mockReset().mockResolvedValue(undefined);
});

describe("documentation component fallback", () => {
  it("uses the source-specific property default when a document has no component", async () => {
    await updateDocumentation("src/example.ts", []);
    expect(mocks.getDefault).toHaveBeenCalledWith("src/example.ts");
    expect(mocks.readTemplate).toHaveBeenCalledWith("/templates/service.md", "utf8");
  });

  it("preserves an existing component instead of applying a default", async () => {
    mocks.existingComponent = "view";
    await updateDocumentation("src/example.ts", []);
    expect(mocks.getDefault).not.toHaveBeenCalled();
    expect(mocks.readTemplate).toHaveBeenCalledWith("/templates/view.md", "utf8");
  });
});
