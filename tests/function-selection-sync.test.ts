import { expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  markdown: "",
  prompt: false as boolean | undefined,
  tableMarkdown: "",
  saveBackup: vi.fn().mockResolvedValue(undefined),
  choose: vi.fn(async (_path: string, conflicts: { key: string }[]) =>
    new Set(conflicts.map((conflict) => conflict.key)) as import("../src/fileSync/markdown/templateMerge").ConflictResolution | undefined),
}));
vi.mock("../src/fileSync/markdown/documentBackups", () => ({
  saveDocumentBackup: state.saveBackup,
}));
vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  workspace: { textDocuments: [], getConfiguration: () => ({ get: (_key: string, fallback: boolean) => state.prompt ?? fallback }) },
}));
vi.mock("../src/fileSync/markdown/templateConflictPrompt", () => ({
  chooseTemplateSections: state.choose,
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
  mdTable: () => state.tableMarkdown,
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
import { addGeneratedBaseline } from "../src/fileSync/markdown/generatedCollisions";
import { extractIdBlock } from "../src/fileSync/markdown/blocks/idBlocks";
import {
  extractExistingPropDescriptions,
  mergePropDescriptions,
  metaToPropTable,
  renderPropsSection,
} from "../src/fileSync/markdown/blocks/propTables";

it("backs up the previous document only when sync changes it", async () => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  state.prompt = false;
  state.saveBackup.mockClear();
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const previous = state.markdown;

  await updateDocumentation("src/example.ts", [table]);
  expect(state.saveBackup).toHaveBeenCalledWith("/docs/src/example.md", previous);
  state.saveBackup.mockClear();
  await updateDocumentation("src/example.ts", [table]);
  expect(state.saveBackup).not.toHaveBeenCalled();
});

it("does not write a sync when saving its backup fails", async () => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  state.markdown = "---\n---\n<!-- DOC-BODY -->\ntemplate";
  const previous = state.markdown;
  state.saveBackup.mockRejectedValueOnce(new Error("Backup failed."));

  await expect(updateDocumentation("src/example.ts", [table])).rejects.toThrow("Backup failed.");
  expect(state.markdown).toBe(previous);
});

it.each([
  ["\n", false],
  ["\n", true],
  ["\r\n", false],
  ["\r\n", true],
])("preserves multiline function spacing and manual content with %j line endings and baseline %s", async (ending, hasBaseline) => {
  const table = metaToPropTable({
    name: "mdHeader",
    arguments: [],
    return: "string",
    description: "Renders the documentation header.",
    example: "mdHeader();",
  });
  state.prompt = false;
  const header = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- id:bugs -->\nManual bug.\n<!-- /id:bugs -->\n<!-- component-type:generic -->";
  state.markdown = (hasBaseline ? addGeneratedBaseline(header) : header)
    .replace("# mdHeader\n---", "# mdHeader\n\n---")
    .replace("## Bugs\n---", "## Bugs\n\n---")
    .replace("Renders the documentation header.", "Manual description.")
    .replace(/\n/g, ending) +
    "\n<!-- DOC-BODY -->\ntemplate";

  await updateDocumentation("src/example.ts", [table]);
  expect(state.markdown).toContain(`# mdHeader${ending}${ending}---`);
  expect(state.markdown).toContain("Manual description.");
  expect(state.markdown).toContain("Manual bug.");
  await updateDocumentation("src/example.ts", [table]);
  expect(state.markdown).toContain(`# mdHeader${ending}${ending}---`);
  expect(state.markdown).toContain("Manual description.");
  expect(state.markdown).toContain("Manual bug.");
});

it("syncs a whitespace-only function heading change without prompting", async () => {
  const table = metaToPropTable({ name: "mdHeader", arguments: [], return: "string" });
  const header = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->";
  state.markdown = addGeneratedBaseline(header)
    .replace("# mdHeader\n---", "# mdHeader \n \t\n--- ") +
    "\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = true;
  state.choose.mockClear();

  try {
    await updateDocumentation("src/example.ts", [table]);
    expect(state.choose).not.toHaveBeenCalled();
    expect(state.markdown).toContain("# mdHeader \n \t\n--- ");
  } finally {
    state.prompt = false;
  }
});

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
  expect(state.markdown.match(/^---\n<br>\n<br>$/gm)).toHaveLength(2);
  await updateDocumentation("src/example.ts", [exported, internal]);
  expect(state.markdown.match(/^---\n<br>\n<br>$/gm)).toHaveLength(2);
  expect(state.markdown).toContain("internal('edited');");
});

it("preserves edited function details while removing the shared contract", async () => {
  const table = {
    ...metaToPropTable({ name: "run", arguments: [], return: "void" }),
    details: {
      returnDetails: "No result.",
      sideEffects: "Original side effect.",
      failureBehavior: "No failures.",
      environment: "Node.js.",
    },
  };
  state.markdown =
    "---\n---" +
    renderPropsSection(table).replace(
      "\nOriginal side effect.\n",
      "\nEdited side effect.\n",
    ) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\n## Behavior contract\nRemove shared content.\n";

  await updateDocumentation("src/example.ts", [table]);
  expect(state.markdown).toContain("Edited side effect.");
  expect(state.markdown).toContain("Node.js.");
  expect(state.markdown).not.toContain("Remove shared content.");
});

it("uses the collision selection during sync and does not prompt again for an unchanged choice", async () => {
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });
  state.prompt = true;
  state.choose.mockReset().mockResolvedValue(new Set());
  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDocumentation("src/example.ts", [table("Generated")]);
    expect(state.choose).toHaveBeenCalledOnce();
    expect(state.markdown).toContain("Generated");
    expect(state.markdown).not.toContain("Manual");
    await updateDocumentation("src/example.ts", [table("Generated")]);
    expect(state.choose).toHaveBeenCalledOnce();
  } finally {
    state.prompt = false;
  }
});

it.each([
  [undefined, true],
  [false, false],
])("handles a property table edit with setting %s", async (setting, prompts) => {
  state.prompt = setting;
  state.choose.mockReset().mockResolvedValue(new Set());
  state.tableMarkdown = "\n<!-- id:propsTable -->\n<table><th>Name</th></table>\n<!-- /id:propsTable -->";
  const argument = { name: "value", type: "string", required: true, default: "-", description: "" };
  const table = metaToPropTable({
    name: "mdHeader", arguments: [argument, { ...argument, name: "notes" }], return: "string",
  });
  const header = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->";
  state.markdown = addGeneratedBaseline(header).replace("<th>Name</th>", "<th>Manual name</th>") +
    "\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDocumentation("src/example.ts", [table]);
    if (prompts) {
      expect(state.choose).toHaveBeenCalledOnce();
      expect(state.choose.mock.calls[0][1]).toEqual(expect.arrayContaining([
        expect.objectContaining({ key: JSON.stringify(["mdHeader", "propsTable"]) }),
      ]));
      expect(state.markdown).toContain("<th>Name</th>");
    } else {
      expect(state.choose).not.toHaveBeenCalled();
      expect(state.markdown).toContain("<th>Manual name</th>");
    }
  } finally {
    state.prompt = false;
    state.tableMarkdown = "";
  }
});

it("does not write when generated collision selection is cancelled", async () => {
  state.prompt = true;
  state.choose.mockReset().mockResolvedValue(undefined);
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });

  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\nbody";
  const original = state.markdown;
  try {
    expect(await updateDocumentation("src/example.ts", [table("Generated")])).toBe(false);
    expect(state.markdown).toBe(original);
  } finally {
    state.prompt = false;
  }
});

it("keeps the selected original through later syncs without prompting again", async () => {
  state.prompt = true;
  state.choose.mockReset().mockImplementation(async (_path, conflicts) =>
    new Set(conflicts.map((conflict) => conflict.key)));
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });

  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDocumentation("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Manual");
    expect(state.choose).toHaveBeenCalledOnce();
    await updateDocumentation("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Manual");
    expect(state.choose).toHaveBeenCalledOnce();
  } finally {
    state.prompt = false;
  }
});

it("rechecks the source after a collision selection before writing", async () => {
  state.prompt = true;
  state.choose.mockReset().mockResolvedValue(new Set());
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });

  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  const verify = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("Source changed."));
  try {
    await expect(updateDocumentation("src/example.ts", [table("Generated")], verify)).rejects.toThrow("Source changed.");
    expect(verify).toHaveBeenCalledTimes(2);
    expect(state.markdown).toBe(original);
  } finally {
    state.prompt = false;
  }
});

it("writes text edited in a selected collision and preserves it on later syncs", async () => {
  state.prompt = true;
  state.choose.mockReset().mockImplementation(async (_path, conflicts) => ({
    keepExisting: new Set<string>(),
    edits: new Map([[conflicts[0].key, "Edited in the resolver."]]),
  }));
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });
  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDocumentation("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Edited in the resolver.");
    await updateDocumentation("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Edited in the resolver.");
    expect(state.choose).toHaveBeenCalledOnce();
  } finally {
    state.prompt = false;
  }
});
