import { expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ markdown: "" }));
vi.mock("vscode", () => ({
  workspace: { textDocuments: [] },
}));
vi.mock("../src/fileSync/markdown/templateConflictPrompt", () => ({
  chooseTemplateSections: async (_path: string, conflicts: { key: string }[]) =>
    new Set(conflicts.map((conflict) => conflict.key)),
}));
vi.mock("node:fs/promises", () => ({
  default: {
    readFile: vi.fn(async () => state.markdown),
    stat: vi.fn(async () => {
      throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    }),
    readdir: vi.fn(async () => []),
  },
}));
vi.mock("../src/config", () => ({
  DOC_BODY_MARKER: "\n<!-- DOC-BODY -->\n",
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  PROPS_TABLE_HEADER: { id: "header", content: [] },
  docRoot: "/docs",
  projectRoot: "/workspace",
  templateRoot: "/templates",
  MISSING_PATH_CODES: new Set(["ENOENT"]),
  sourceRootNames: ["src"],
  ROOT_FRAMEWORKS: {},
  FRAMEWORK_DEFINITIONS: {},
}));
vi.mock("../src/config/frameworks", () => ({
  detectFileFrameworks: async () => [],
}));
vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (target: string) => target,
  joinPath: (...parts: string[]) => parts.join("/"),
  repExt: (target: string) => target.replace(/\.ts$/, ".md"),
  resInRoot: async (root: string, target: string) => `${root}/${target}`,
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  readFile: vi.fn(async () => "template"),
  updateFile: vi.fn(
    async (_root: string, _path: string, _ext: string, content: string) => {
      state.markdown = content;
    },
  ),
  createMDFile: vi.fn(),
  resolveComponentTemplatePath: (name: string, root: string) =>
    `${root}/${name}.md`,
}));
vi.mock("../src/fileSync/markdown/composedTemplate", () => ({
  readComposedTemplate: async () => "template",
}));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));
vi.mock("../src/fileSync/markdown", () => ({
  buildSourceYamlProps: async () => ({ fileName: "example.ts" }),
  getDefaultComponentType: () => "generic",
  extractDocProps: () => ({ componentType: "generic" }),
  resolveComponentKind: (value: string) => value,
  extractExistingPropDescriptions: (markdown: string) =>
    extractExistingPropDescriptions(markdown),
  mergePropDescriptions: (...args: Parameters<typeof mergePropDescriptions>) =>
    mergePropDescriptions(...args),
  extractIdBlock: (markdown: string, id: string) =>
    extractIdBlock(markdown, id),
  addComponentTypeMarker: (header: string, type: string) =>
    `${header}\n<!-- component-type:${type} -->\n`,
  readComponentTypeMarker: (header: string) =>
    /<!-- component-type:([^\s>]+) -->/.exec(header)?.[1],
  mdHeader: (
    _props: unknown,
    tables:
      | Parameters<typeof renderPropsSection>[0]
      | Parameters<typeof renderPropsSection>[0][],
  ) =>
    "---\n---" +
    (Array.isArray(tables) ? tables : [tables])
      .map(renderPropsSection)
      .join("\n") +
    "\n## Bugs\n---",
  mdHeading: (value: string, level: number) =>
    `\n${"#".repeat(level)} ${value}\n---`,
  mdIDMarker: (id: string, value: string) =>
    `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`,
  mdCode: (value: string) => value,
  mdTable: () => "",
  createLeftCell: (id: string, value: string) => ({ id, value }),
  createCenteredCell: (id: string, value: string) => ({ id, value }),
}));
vi.mock("../src/fileSync/markdown/templateBody", () => ({
  mergeTemplateSections: (body: string) => body,
}));
vi.mock("../src/fileSync/markdown/blocks/yamlHeader", async (importOriginal) => ({
  ...await importOriginal<typeof import("../src/fileSync/markdown/blocks/yamlHeader")>(),
  parseYamlHeader: () => ({}),
}));

import { updateDocumentation } from "../src/fileSync/markdown/crud";
import { extractIdBlock } from "../src/fileSync/markdown/blocks/idBlocks";
import {
  extractExistingPropDescriptions,
  mergePropDescriptions,
  metaToPropTable,
  renderPropsSection,
} from "../src/fileSync/markdown/blocks/propTables";

it("preserves excluded edits across repeated syncs and restores them when re-enabled", async () => {
  const table = (name: string) =>
    metaToPropTable({
      name,
      arguments: [],
      return: "void",
      example: `${name}();`,
    });
  const exported = table("exported");
  const internal = table("internal");
  state.markdown =
    "---\n---" +
    [exported, internal]
      .map(renderPropsSection)
      .join("\n")
      .replace("internal();", "internal('edited');") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\nbody";

  await updateDocumentation("src/example.ts", [exported]);
  expect(state.markdown).not.toContain("# internal\n");
  expect(state.markdown).toContain("<!-- odm:excluded-functions:");
  await updateDocumentation("src/example.ts", [exported]);
  await updateDocumentation("src/example.ts", [exported, internal]);
  expect(state.markdown).toContain("# internal\n");
  expect(state.markdown).toContain("internal('edited');");
  expect(state.markdown).not.toContain("<!-- odm:excluded-functions:");
});
