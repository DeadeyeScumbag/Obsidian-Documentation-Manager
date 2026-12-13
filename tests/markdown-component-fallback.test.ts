import { beforeEach, describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";
import YAML from "yaml";
import type { TemplateConflict } from "../src/fileSync/markdown/templateMerge";
import type { PropsTable } from "../src/types";

const mocks = vi.hoisted(() => ({
  existingComponent: undefined as string | undefined,
  readTemplate: vi.fn(),
  detectFrameworks: vi.fn(),
  composeTemplate: vi.fn(),
  getDefault: vi.fn(),
  updateFile: vi.fn(),
  saveBackup: vi.fn(),
  createMDFile: vi.fn(),
  buildInitialDocProps: vi.fn(),
  mdHeader: vi.fn(),
  showWarningMessage: vi.fn(),
  parseFile: vi.fn(),
  chooseTemplateSections: vi.fn(),
  prepareLinks: vi.fn(),
  verifyLinks: vi.fn(),
  writeLinks: vi.fn(),
  documents: [] as Array<{
    uri: { scheme: string; fsPath: string };
    isDirty: boolean;
    version: number;
    getText: () => string;
  }>,
  markdown: "---\n---\n<!-- DOC-BODY -->\nold body",
  source: "",
}));

vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  window: { showWarningMessage: mocks.showWarningMessage },
  workspace: {
    getConfiguration: () => ({ get: (_key: string, fallback: boolean) => fallback }),
    get textDocuments() {
      return mocks.documents;
    },
  },
}));
vi.mock("../src/fileSync/tsParsing", () => ({
  parseFile: mocks.parseFile,
  getSourceFile: () => new Project({ useInMemoryFileSystem: true })
    .createSourceFile("/workspace/src/example.ts", mocks.source),
}));
vi.mock("../src/fileSync/markdown/templateConflictPrompt", () => ({
  chooseTemplateSections: mocks.chooseTemplateSections,
}));
vi.mock("../src/fileSync/markdown/documentBackups", () => ({
  saveDocumentBackup: mocks.saveBackup,
}));
vi.mock("node:fs/promises", () => ({
  default: { readFile: vi.fn(async (file: string) =>
    file === "/workspace/src/example.ts" ? mocks.source : mocks.markdown) },
}));
vi.mock("../src/config", () => ({
  DOC_BODY_MARKER: "\n<!-- DOC-BODY -->\n",
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  docRoot: "/docs",
  projectRoot: "/workspace",
  templateRoot: "/templates",
  sourceRootNames: ["src"],
  ROOT_FRAMEWORKS: {},
  FRAMEWORK_DEFINITIONS: {},
  mdCheckboxString: "- [ ]",
  INCLUDE_NON_EXPORTED_FUNCTIONS: false,
  srcRoots: ["/workspace/src"],
}));
vi.mock("../src/config/frameworks", () => ({
  detectFileFrameworks: mocks.detectFrameworks,
}));
vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (target: string) => target,
  joinPath: (...parts: string[]) => parts.join("/"),
  repExt: (target: string) => target.replace(/\.ts$/, ".md"),
  resInRoot: async (root: string, target: string) => `${root}/${target}`,
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  createMDFile: mocks.createMDFile,
  readFile: mocks.readTemplate,
  updateFile: mocks.updateFile,
  resolveComponentTemplatePath: (name: string, root: string) =>
    `${root}/${name}.md`,
}));
vi.mock("../src/fileSync/markdown/composedTemplate", () => ({
  readComposedTemplate: mocks.composeTemplate,
}));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));
vi.mock("../src/fileSync/markdown/obsidianLinkUpdates", () => ({
  prepareObsidianLinkUpdates: mocks.prepareLinks,
}));
vi.mock("../src/fileSync/markdown", () => ({
  buildInitialDocProps: mocks.buildInitialDocProps,
  buildSourceYamlProps: vi.fn(async () => ({})),
  getDefaultComponentType: mocks.getDefault,
  extractDocProps: () => ({ componentType: mocks.existingComponent }),
  resolveComponentKind: (value: unknown) =>
    value === "view" || value === "text" ? value : undefined,
  extractExistingPropDescriptions: () => ({}),
  mergePropDescriptions: (tables: unknown) => tables,
  addComponentTypeMarker: (header: string, type: string) => `${header}:${type}`,
  extractIdBlock: () => "",
  mdHeader: mocks.mdHeader,
  metaToPropTable: (meta: unknown) => meta,
  readComponentTypeMarker: (header: string) =>
    /<!-- component-type:([^\s>]+) -->/.exec(header)?.[1],
}));
vi.mock("../src/fileSync/markdown/blocks/yamlHeader", async (importOriginal) => ({
  ...await importOriginal<typeof import("../src/fileSync/markdown/blocks/yamlHeader")>(),
  parseYamlHeader: (value: string) => YAML.parseDocument(value),
}));

import {
  scaffoldNewDocumentation,
  updateComponentTemplate,
  updateDocumentation,
} from "../src/fileSync/markdown/crud";
import { getFunctionBugState, setFunctionBugState } from "../src/fileSync/fileParsing/functionBugDependencies";
import {
  addTemplateBaseline,
  createTemplateBaseline,
  parseMarkedSections,
  readTemplateBaseline,
} from "../src/fileSync/markdown/templateSections";

beforeEach(() => {
  mocks.existingComponent = undefined;
  mocks.readTemplate.mockReset().mockResolvedValue("template");
  mocks.detectFrameworks.mockReset().mockResolvedValue([]);
  mocks.composeTemplate
    .mockReset()
    .mockImplementation((file: string) => mocks.readTemplate(file, "utf8"));
  mocks.getDefault.mockReset().mockReturnValue("service");
  mocks.updateFile.mockReset().mockResolvedValue(undefined);
  mocks.saveBackup.mockReset().mockResolvedValue(undefined);
  mocks.createMDFile.mockReset().mockResolvedValue("/docs/src/example.md");
  mocks.buildInitialDocProps
    .mockReset()
    .mockResolvedValue({ componentType: "view" });
  mocks.mdHeader.mockReset().mockReturnValue("header");
  mocks.showWarningMessage.mockReset().mockResolvedValue("Overwrite");
  mocks.parseFile.mockReset().mockReturnValue([]);
  mocks.chooseTemplateSections
    .mockReset()
    .mockImplementation(
      async (_path, conflicts: TemplateConflict[]) =>
        new Set(conflicts.map((conflict) => conflict.key)),
    );
  mocks.verifyLinks.mockReset().mockResolvedValue(undefined);
  mocks.writeLinks.mockReset().mockResolvedValue(undefined);
  mocks.prepareLinks
    .mockReset()
    .mockImplementation(async (_path, _original, markdown) => ({
      markdown,
      verify: mocks.verifyLinks,
      writeLinks: mocks.writeLinks,
    }));
  mocks.documents = [];
  mocks.markdown = "---\n---\n<!-- DOC-BODY -->\nold body";
  mocks.source = "";
});

describe("documentation component fallback", () => {
  it("records regenerated bug state only after the document is successfully saved", async () => {
    mocks.existingComponent = "view";
    mocks.markdown = "---\n---\n<!-- component-type:text -->\n<!-- DOC-BODY -->\nold body";
    mocks.source = "/** @bug New issue */\nexport function run() {}";
    setFunctionBugState("src/example.ts", "previous");
    mocks.updateFile.mockRejectedValueOnce(new Error("Save failed"));
    try {
      await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow("Save failed");
      expect(getFunctionBugState("src/example.ts")).toBe("previous");
      await updateDocumentation("src/example.ts", []);
      expect(getFunctionBugState("src/example.ts")).not.toBe("previous");
    } finally {
      setFunctionBugState("src/example.ts", undefined);
    }
  });

  it("includes JSDoc bugs in new documents and component regeneration", async () => {
    mocks.source = "/** @bug Local issue */\nconst x = 1;";
    mocks.mdHeader.mockReturnValue("---\n---\n## Bugs\n---");
    await scaffoldNewDocumentation("src/example.ts", []);
    expect(mocks.createMDFile.mock.calls[0][2]).toContain("- [ ] Local issue");
    const regenerated = await updateComponentTemplate("view", "/docs/src/example.md", "src/example.ts", []);
    expect(regenerated?.markdown).toContain("- [ ] Local issue");
    mocks.source = "/** @bug Changed */\nconst x = 1;";
    await expect(regenerated?.verifyTemplate()).rejects.toThrow("The source changed during sync");
  });

  it("does not create documentation from a stale JSDoc bug snapshot", async () => {
    mocks.source = "/** @bug Original */\nconst x = 1;";
    mocks.mdHeader.mockReturnValue("---\n---\n## Bugs\n---");
    mocks.createMDFile.mockImplementation(async (_root, _file, _content, verify) => {
      mocks.source = "/** @bug Changed */\nconst x = 1;";
      await verify();
      return "/docs/src/example.md";
    });
    await expect(scaffoldNewDocumentation("src/example.ts", []))
      .rejects.toThrow("The source changed during sync");
  });

  it("omits the shared example placeholder and preserves edited or unreplaced examples", async () => {
    const placeholder = `## Example

---

[Add a representative usage example.]

# To Do

- [ ] Check the result.
`;
    const table: PropsTable = {
      name: "run",
      returns: "string",
      table: { id: "propsTable", content: [] },
      example: "### Usage example\n\n```ts\nrun();\n```",
    };
    mocks.existingComponent = "view";
    mocks.readTemplate.mockResolvedValue(placeholder);
    mocks.updateFile.mockImplementation(
      async (_root, _file, _extension, contents, verify) => {
        await verify();
        mocks.markdown = contents;
      },
    );
    const reset = (body: string) => {
      mocks.markdown = `${addTemplateBaseline("---\n---", createTemplateBaseline("view", placeholder))}\n<!-- DOC-BODY -->\n${body}`;
    };

    await scaffoldNewDocumentation("src/example.ts", [{ ...table, example: "" }]);
    expect(mocks.createMDFile.mock.calls.at(-1)?.[2]).not.toContain("## Example");

    reset(placeholder);
    await updateDocumentation("src/example.ts", [{ ...table, example: "" }]);
    expect(mocks.markdown).toContain("[Add a representative usage example.]");
    await updateDocumentation("src/example.ts", [table]);
    expect(mocks.markdown).not.toContain("[Add a representative usage example.]");
    expect(mocks.markdown).toContain("# To Do");
    await updateDocumentation("src/example.ts", [{ ...table, example: "" }]);
    expect(mocks.markdown).not.toContain("## Example");

    reset(placeholder.replace("[Add a representative usage example.]", "Shared custom notes."));
    await updateDocumentation("src/example.ts", [table]);
    expect(mocks.markdown).toContain("Shared custom notes.");

    const textInput = `## Example

---

\`\`\`tsx
<TextInput accessibilityLabel="Name" value={name} onChangeText={setName} />
\`\`\`

# To Do

- [ ] Check the result.
`;
    mocks.readTemplate.mockResolvedValue(textInput);
    await scaffoldNewDocumentation("src/example.ts", [table]);
    expect(mocks.createMDFile.mock.calls.at(-1)?.[2]).not.toContain("<TextInput");
    mocks.markdown = `${addTemplateBaseline("---\n---", createTemplateBaseline("view", textInput))}\n<!-- DOC-BODY -->\n${textInput}`;
    await updateDocumentation("src/example.ts", [table]);
    expect(mocks.markdown).toContain("<TextInput");
  });

  it("removes all shared contracts on sync, including customized and nested content", async () => {
    const body = `## Behavior contract
Custom shared content.

### Notes
Nested shared content.

## Behavior contract
Another shared contract.

## Example
Example content.

# To Do
- [ ] Keep this task.
`;
    const incomplete: PropsTable = {
      name: "first",
      returns: "string",
      table: { id: "propsTable", content: [] },
      details: {
        returnDetails: "Needs review.",
        sideEffects: "Needs review.",
        failureBehavior: "Needs review.",
        environment: "Needs review.",
      },
    };
    mocks.existingComponent = "view";
    const template = `## Behavior contract
Placeholder.

## Example
Example content.

# To Do
- [ ] Keep this task.
`;
    mocks.readTemplate.mockResolvedValue(template);
    mocks.updateFile.mockImplementation(
      async (_root, _file, _extension, contents, verify) => {
        await verify();
        mocks.markdown = contents;
      },
    );
    const excluded = Buffer.from(
      JSON.stringify([["hidden", "# hidden\n---\n## Props\n---\n"]]),
    ).toString("base64url");
    mocks.markdown = `${addTemplateBaseline("---\n---", createTemplateBaseline("view", template))}\n<!-- odm:excluded-functions:${excluded} -->\n<!-- DOC-BODY -->\n${body}`;
    mocks.chooseTemplateSections.mockClear();
    await updateDocumentation("src/example.ts", [incomplete]);
    expect(mocks.markdown).not.toContain("## Behavior contract");
    expect(mocks.markdown).not.toContain("shared content");
    expect(mocks.markdown).not.toContain("Another shared contract");
    expect(mocks.markdown).toContain("Example content.");
    expect(mocks.markdown).toContain("Keep this task.");
    expect(mocks.markdown).toContain("odm:excluded-functions:");
    expect(mocks.chooseTemplateSections).not.toHaveBeenCalled();
    await updateDocumentation("src/example.ts", [incomplete]);
    expect(mocks.markdown).not.toContain("## Behavior contract");
  });

  it.each([
    `<!-- section:notes -->
Keep before.

## Behavior contract
Remove this.
<!-- /section:notes -->

## Example
Keep after.
`,
    `## Behavior contract
Remove this.
<!-- section:notes -->

## Example
Keep after.
<!-- /section:notes -->
`,
    `## Behavior contract
Remove this.
<!-- section:notes -->

## Example
Keep after.

## Behavior contract
Remove this too.
<!-- /section:notes -->
`,
  ])("preserves valid markers crossing a removed contract", async (body) => {
    mocks.existingComponent = "view";
    mocks.readTemplate.mockResolvedValue(body);
    mocks.markdown = `${addTemplateBaseline("---\n---", createTemplateBaseline("view", body))}\n<!-- DOC-BODY -->\n${body}`;
    await updateDocumentation("src/example.ts", []);
    const updated = mocks.updateFile.mock.calls[0][3] as string;
    expect(updated).not.toContain("Remove this");
    expect(updated).toContain("Keep after.");
    if (body.includes("Keep before.")) expect(updated).toContain("Keep before.");
    expect(parseMarkedSections(updated).map((section) => section.id)).toEqual([
      "notes",
    ]);
  });

  it("removes shared contracts from templates without removing other sections", async () => {
    mocks.readTemplate.mockResolvedValue(
      "## Behavior contract\nCustom instructions.\n### Notes\nNested text.\n\n## Platform behavior\nPlatform notes.\n\n```md\n## Behavior contract\nExample heading.\n```\n\n# Function notes\n## Behavior contract\nFunction-specific notes.\n",
    );
    await scaffoldNewDocumentation("src/example.ts", []);
    const created = mocks.createMDFile.mock.calls.at(-1)?.[2] as string;
    expect(created).not.toContain("Custom instructions.");
    expect(created).not.toContain("Nested text.");
    expect(created).toContain("Platform notes.");
    expect(created).toContain("Example heading.");
    expect(created).toContain("Function-specific notes.");
    const regenerated = await updateComponentTemplate(
      "view", "/docs/src/example.md", "src/example.ts", [],
    );
    expect(regenerated?.markdown).not.toContain("Custom instructions.");
    expect(regenerated?.markdown).toContain("Platform notes.");
    expect(regenerated?.markdown).toContain("Function-specific notes.");
  });

  it("runs the creation guard before writing generated documentation", async () => {
    const verify = vi.fn().mockResolvedValue(undefined);
    mocks.createMDFile.mockImplementationOnce(async (_root, _file, _content, beforeCreate) => {
      await beforeCreate();
      return "/docs/src/example.md";
    });
    await scaffoldNewDocumentation("src/example.ts", [], verify);
    expect(verify).toHaveBeenCalledOnce();
  });

  it("uses each source file's detected frameworks when composing its template", async () => {
    mocks.detectFrameworks.mockResolvedValue(["react", "react-native"]);
    await scaffoldNewDocumentation("src/example.ts", []);
    expect(mocks.detectFrameworks).toHaveBeenCalledWith(
      "src/example.ts",
      "/workspace",
      ["src"],
      {},
      {},
      "view.md",
    );
    expect(mocks.composeTemplate).toHaveBeenCalledWith(
      "/templates/view.md",
      "/templates",
      ["react", "react-native"],
    );
  });

  it("uses the source-specific property default when a document has no component", async () => {
    await updateDocumentation("src/example.ts", []);
    expect(mocks.getDefault).toHaveBeenCalledWith("src/example.ts");
    expect(mocks.readTemplate).toHaveBeenCalledWith(
      "/templates/service.md",
      "utf8",
    );
  });

  it("preserves an existing component instead of applying a default", async () => {
    mocks.existingComponent = "view";
    await updateDocumentation("src/example.ts", []);
    expect(mocks.getDefault).not.toHaveBeenCalled();
    expect(mocks.readTemplate).toHaveBeenCalledWith(
      "/templates/view.md",
      "utf8",
    );
  });

  it("records the applied template on newly scaffolded documents and retains it on sync", async () => {
    await scaffoldNewDocumentation("src/example.ts", []);
    const created = mocks.createMDFile.mock.calls[0][2] as string;
    const markerIndex = created.indexOf("\n<!-- DOC-BODY -->\n");
    const baseline = readTemplateBaseline(
      created.slice(0, markerIndex),
    ).baseline;
    expect(baseline?.componentType).toBe("view");
    expect(created.slice(markerIndex)).toContain("template");

    mocks.markdown = created;
    mocks.existingComponent = "view";
    await updateDocumentation("src/example.ts", []);
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("records a baseline after resolving an existing document without one", async () => {
    await updateDocumentation("src/example.ts", []);
    const updated = mocks.updateFile.mock.calls[0][3] as string;
    expect(
      readTemplateBaseline(
        updated.slice(0, updated.indexOf("\n<!-- DOC-BODY -->\n")),
      ).baseline,
    ).toEqual(createTemplateBaseline("service", "template"));
    expect(mocks.chooseTemplateSections).toHaveBeenCalledOnce();
  });

  it("migrates selected sections and uses the saved baseline on later syncs", async () => {
    mocks.existingComponent = "view";
    mocks.markdown = [
      "---",
      "---",
      "<!-- DOC-BODY -->",
      "# Parent",
      "Document parent",
      "## First",
      "Document first",
      "## Second",
      "Document second",
      "## Removed",
      "Document notes",
      "",
    ].join("\n");
    const template = [
      "# Parent",
      "Template parent",
      "## First",
      "Template first",
      "## Second",
      "Template second",
      "",
    ].join("\n");
    mocks.readTemplate.mockResolvedValue(template);
    mocks.chooseTemplateSections.mockImplementationOnce(
      async (_path, conflicts: TemplateConflict[]) =>
        new Set(
          conflicts
            .filter(
              (conflict) =>
                conflict.path.map((part) => part.title).join(" > ") !==
                "Parent > Second",
            )
            .map((conflict) => conflict.key),
        ),
    );
    mocks.updateFile.mockImplementation(
      async (_root, _file, _extension, contents, verify) => {
        await verify();
        mocks.markdown = contents;
      },
    );

    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.markdown).toContain("# Parent\nDocument parent\n");
    expect(mocks.markdown).toContain("## First\nDocument first\n");
    expect(mocks.markdown).toContain("## Second\nTemplate second\n");
    expect(mocks.markdown).toContain("## Removed\nDocument notes\n");
    const header = mocks.markdown.slice(
      0,
      mocks.markdown.indexOf("\n<!-- DOC-BODY -->\n"),
    );
    expect(readTemplateBaseline(header).baseline).toEqual(
      createTemplateBaseline("view", template),
    );

    mocks.chooseTemplateSections.mockClear();
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.chooseTemplateSections).not.toHaveBeenCalled();

    mocks.readTemplate.mockResolvedValue(
      template
        .replace("Template first", "Revised first")
        .replace("Template second", "Revised second"),
    );
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.chooseTemplateSections).toHaveBeenCalledOnce();
    const conflicts: TemplateConflict[] =
      mocks.chooseTemplateSections.mock.calls[0][1];
    expect(
      conflicts.map((conflict) =>
        conflict.path.map((part) => part.title).join(" > "),
      ),
    ).toEqual(["Parent > First"]);
    expect(mocks.markdown).toContain("## First\nDocument first\n");
    expect(mocks.markdown).toContain("## Second\nRevised second\n");
    expect(mocks.markdown).toContain("## Removed\nDocument notes\n");
  });

  it("merges headings with Obsidian comments without losing edits", async () => {
    const previous = "# Notes %%hidden%%\nDefault\n";
    const baseline = createTemplateBaseline("view", previous);
    const body = previous.replace("Default", "User edit");
    const template = previous.replace("Default", "Updated template");
    mocks.existingComponent = "view";
    mocks.markdown = `${addTemplateBaseline("---\n---", baseline)}\n<!-- DOC-BODY -->\n${body}`;
    mocks.readTemplate.mockResolvedValue(template);
    mocks.updateFile.mockImplementation(
      async (_root, _file, _extension, contents, verify) => {
        await verify();
        mocks.markdown = contents;
      },
    );

    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.chooseTemplateSections).toHaveBeenCalledOnce();
    expect(mocks.chooseTemplateSections.mock.calls[0][1][0]).toMatchObject({
      path: [{ title: "Notes" }],
      reason: "changed",
    });
    expect(mocks.markdown).toContain(body);
    const header = mocks.markdown.slice(
      0,
      mocks.markdown.indexOf("\n<!-- DOC-BODY -->\n"),
    );
    expect(readTemplateBaseline(header).baseline).toEqual(
      createTemplateBaseline("view", template),
    );

    mocks.chooseTemplateSections.mockClear();
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.chooseTemplateSections).not.toHaveBeenCalled();
    expect(mocks.markdown).toContain(body);
  });

  it("migrates untracked sections into callouts while preserving existing marked content", async () => {
    const body =
      "# Notes\n%% <!-- section:notes --> %%\n<!-- section:notes -->\nUser notes\n<!-- /section:notes -->\n";
    const template =
      "# Notes\n%% <!-- section:notes --> %%\n> [!note]\n> <!-- section:notes -->\n> Default\n> <!-- /section:notes -->\n";
    mocks.existingComponent = "view";
    mocks.markdown = `---\n---\n<!-- DOC-BODY -->\n${body}`;
    mocks.readTemplate.mockResolvedValue(template);
    mocks.chooseTemplateSections.mockResolvedValueOnce(new Set());
    mocks.updateFile.mockImplementation(
      async (_root, _file, _extension, contents, verify) => {
        await verify();
        mocks.markdown = contents;
      },
    );

    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.markdown).toContain(
      "> <!-- section:notes -->\n> User notes\n> <!-- /section:notes -->",
    );
    const header = mocks.markdown.slice(
      0,
      mocks.markdown.indexOf("\n<!-- DOC-BODY -->\n"),
    );
    expect(readTemplateBaseline(header).baseline).toEqual(
      createTemplateBaseline("view", template),
    );
    mocks.chooseTemplateSections.mockClear();
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.chooseTemplateSections).not.toHaveBeenCalled();
  });

  it("does not write when the conflict prompt is cancelled", async () => {
    mocks.chooseTemplateSections.mockResolvedValueOnce(undefined);
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(
      false,
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("verifies and writes link updates around the document update", async () => {
    mocks.updateFile.mockImplementationOnce(
      async (_root, _file, _extension, _contents, verify) => {
        await verify();
        expect(mocks.writeLinks).not.toHaveBeenCalled();
      },
    );
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(true);
    expect(mocks.prepareLinks).toHaveBeenCalledOnce();
    expect(mocks.verifyLinks).toHaveBeenCalled();
    expect(mocks.writeLinks).toHaveBeenCalledOnce();
  });

  it("does not write when link replacement is cancelled", async () => {
    mocks.prepareLinks.mockResolvedValueOnce(undefined);
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(
      false,
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("refuses to overwrite a document changed while resolving conflicts", async () => {
    mocks.chooseTemplateSections.mockImplementationOnce(
      async (_path, conflicts: TemplateConflict[]) => {
        mocks.markdown = "changed externally";
        return new Set(conflicts.map((conflict) => conflict.key));
      },
    );
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "changed during sync",
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("refuses unsaved documents and edits made while resolving conflicts", async () => {
    const document = {
      uri: { scheme: "file", fsPath: "/docs/src/example.md" },
      isDirty: true,
      version: 1,
      getText: () => mocks.markdown,
    };
    mocks.documents = [document];
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "Save or review",
    );
    document.isDirty = false;
    mocks.chooseTemplateSections.mockImplementationOnce(
      async (_path, conflicts: TemplateConflict[]) => {
        document.version++;
        return new Set(conflicts.map((conflict) => conflict.key));
      },
    );
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "Save or review",
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("refuses to apply a template that changed while resolving conflicts", async () => {
    mocks.readTemplate
      .mockResolvedValueOnce("template")
      .mockResolvedValueOnce("changed template");
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "template or workspace changed",
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("rechecks the document immediately before replacing a staged file", async () => {
    let replaced = false;
    mocks.updateFile.mockImplementationOnce(
      async (_root, _file, _extension, _contents, verify) => {
        mocks.markdown = "changed during staging";
        await verify();
        replaced = true;
      },
    );
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "changed during sync",
    );
    expect(replaced).toBe(false);
  });

  it("rechecks the template immediately before replacing a staged file", async () => {
    let replaced = false;
    mocks.updateFile.mockImplementationOnce(
      async (_root, _file, _extension, _contents, verify) => {
        mocks.readTemplate.mockResolvedValue("newer template");
        await verify();
        replaced = true;
      },
    );
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "template or workspace changed",
    );
    expect(replaced).toBe(false);
  });

  it("records the new template baseline when an existing document is synced", async () => {
    await scaffoldNewDocumentation("src/example.ts", []);
    mocks.markdown = mocks.createMDFile.mock.calls[0][2] as string;
    mocks.existingComponent = "view";
    mocks.readTemplate.mockResolvedValue("# Updated\n");

    await updateDocumentation("src/example.ts", []);
    const updated = mocks.updateFile.mock.calls[0][3] as string;
    expect(
      readTemplateBaseline(
        updated.slice(0, updated.indexOf("\n<!-- DOC-BODY -->\n")),
      ).baseline,
    ).toEqual(createTemplateBaseline("view", "# Updated\n"));
  });

  it("regenerates the document and baseline when the component type changes", async () => {
    mocks.readTemplate.mockResolvedValue("# New template\n");
    mocks.parseFile.mockReturnValue([{ name: "source function" }]);
    mocks.buildInitialDocProps.mockResolvedValue({
      componentType: "view",
      note: "default",
    });
    const result = await updateComponentTemplate(
      "text",
      "/docs/src/example.md",
      "src/example.ts",
    );
    if (result === undefined) throw new Error("Template update was cancelled.");
    const updated = result.markdown;
    const markerIndex = updated.indexOf("\n<!-- DOC-BODY -->\n");
    const baseline = readTemplateBaseline(
      updated.slice(0, markerIndex),
    ).baseline;
    expect(baseline?.componentType).toBe("text");
    expect(baseline?.sections).toHaveLength(2);
    expect(updated.slice(markerIndex)).toContain("# New template");
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining("All user edits"),
      { modal: true },
      "Overwrite",
    );
    expect(mocks.chooseTemplateSections).not.toHaveBeenCalled();
    expect(mocks.mdHeader).toHaveBeenCalledWith(
      { componentType: "text", note: "default" },
      { name: "source function" },
      "",
    );
  });

  it("does not generate a component update when overwrite is cancelled", async () => {
    mocks.showWarningMessage.mockResolvedValueOnce(undefined);
    await expect(
      updateComponentTemplate("text", "/docs/src/example.md", "src/example.ts"),
    ).resolves.toBeUndefined();
    expect(mocks.readTemplate).not.toHaveBeenCalled();
  });

  it.each(["Overwrite", undefined])(
    "handles direct component changes with response %s",
    async (response) => {
      const previous = "# Old\nOld template\n";
      const baseline = createTemplateBaseline("view", previous);
      mocks.existingComponent = "text";
      mocks.markdown = `${addTemplateBaseline("---\ncomponentType: text\nnote: keep on cancel\n---", baseline)}\n<!-- DOC-BODY -->\n# Old\n<!-- section:notes -->User edits<!-- /section:notes -->\n`;
      mocks.readTemplate.mockResolvedValue(
        "# New\n<!-- section:notes -->Default notes<!-- /section:notes -->\n",
      );
      mocks.showWarningMessage.mockResolvedValue(response);
      await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(
        response === "Overwrite",
      );
      expect(mocks.showWarningMessage).toHaveBeenCalledOnce();
      expect(mocks.chooseTemplateSections).not.toHaveBeenCalled();
      const written = mocks.updateFile.mock.calls[0][3] as string;
      if (response === "Overwrite") {
        expect(mocks.saveBackup).toHaveBeenCalledWith(
          "/docs/src/example.md",
          expect.stringContaining("User edits"),
        );
        expect(written).toContain(
          "# New\n<!-- section:notes -->Default notes<!-- /section:notes -->\n",
        );
        expect(written).not.toContain("User edits");
        expect(written).not.toContain("keep on cancel");
        expect(
          readTemplateBaseline(
            written.slice(0, written.indexOf("\n<!-- DOC-BODY -->\n")),
          ).baseline?.componentType,
        ).toBe("text");
      } else {
        expect(mocks.saveBackup).not.toHaveBeenCalled();
        expect(written).toContain("componentType: view");
        expect(written).toContain("note: keep on cancel");
        expect(written).toContain(
          "# Old\n<!-- section:notes -->User edits<!-- /section:notes -->\n",
        );
        expect(mocks.readTemplate).not.toHaveBeenCalled();
      }
    },
  );

  it("uses the component marker for direct changes without a baseline", async () => {
    mocks.existingComponent = "text";
    mocks.markdown =
      "---\ncomponentType: text\n---\n<!-- component-type:view -->\n<!-- DOC-BODY -->\nUser content";
    mocks.showWarningMessage.mockResolvedValue(undefined);
    await expect(updateDocumentation("src/example.ts", [])).resolves.toBe(
      false,
    );
    expect(mocks.showWarningMessage).toHaveBeenCalledOnce();
    expect(mocks.updateFile.mock.calls[0][3]).toContain("componentType: view");
    expect(mocks.updateFile.mock.calls[0][3]).toContain("User content");
  });

  it("does not restore a direct edit if the document changes during confirmation", async () => {
    mocks.existingComponent = "text";
    mocks.markdown =
      "---\ncomponentType: text\n---\n<!-- component-type:view -->\n<!-- DOC-BODY -->\nUser content";
    mocks.showWarningMessage.mockImplementationOnce(async () => {
      mocks.markdown = "changed elsewhere";
      return undefined;
    });
    await expect(updateDocumentation("src/example.ts", [])).rejects.toThrow(
      "changed during sync",
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });
});
