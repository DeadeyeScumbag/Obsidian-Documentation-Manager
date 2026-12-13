import { describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";

vi.mock("../src/config", () => ({}));
vi.mock("../src/fileSync/paths", () => ({}));
vi.mock("../src/fileSync/markdown", () => ({
  createLeftCell: (id: string, value: string) => ({ id, value }),
  createCenteredCell: (id: string, value: string) => ({ id, value }),
  mdCode: (value: string) => `\`${value}\``,
}));

import {
  extractExistingPropDescriptions,
  getFunctionSections,
  getUniqueFunctionSections,
  mergePropDescriptions,
  metaToPropTable,
  prepareFunctionSections,
} from "../src/fileSync/markdown/blocks/propTables";
import {
  getArguments,
  getExportedFunctions,
} from "../src/fileSync/tsParsing/functions";
import { extractIdBlock } from "../src/fileSync/markdown/blocks/idBlocks";

describe("parameter descriptions", () => {
  it("treats marker identifiers as literal text", () => {
    const markdown = "<!-- id:prop.[a]+? -->\nCorrect\n<!-- /id:prop.[a]+? -->";
    expect(extractIdBlock(markdown, "prop.[a]+?")).toBe("Correct");
    expect(extractIdBlock(markdown, "propXaaa")).toBeUndefined();
  });

  it.each([
    { entry: ["name"] },
    { entry: ["name", 1] },
    { entry: ["name", "content", "extra"] },
  ])("rejects malformed excluded-function metadata entries", ({ entry }) => {
    const encoded = Buffer.from(JSON.stringify([entry])).toString("base64url");
    expect(() => prepareFunctionSections(`\n<!-- odm:excluded-functions:${encoded} -->`, []))
      .toThrow("Invalid excluded-function metadata.");
  });

  it.each(["\n", "\r\n"])("recognizes spaced function and bugs headings with %j line endings", (ending) => {
    const markdown = [
      "# first", "", "---", "<!-- id:functionDescription -->", "Details.", "<!-- /id:functionDescription -->",
      "# second", "", "---", "<!-- id:functionDescription -->", "Other.", "<!-- /id:functionDescription -->",
      "## Bugs", "", "---", "Manual bug.",
    ].join(ending);
    const sections = getFunctionSections(markdown);
    expect(sections.map(({ name }) => name)).toEqual(["first", "second"]);
    expect(sections[0].content).toContain("Details.");
    expect(sections[1].content).toContain("Other.");
    expect(sections[1].content).not.toContain("Manual bug.");
  });

  it.each(["\n", "\r\n"])("keeps section boundaries and masked headings with %j line endings", (ending) => {
    const markdown = [
      "# first", "---",
      "<!-- id:functionDescription -->", "## Notes", "---", "<!-- /id:functionDescription -->",
      "first details", "## Bugs", "---", "excluded bug",
      "# second", "---", "second details", "## Notes", "---", "excluded note",
      "# third", "---", "third details",
    ].join(ending);
    const sections = getFunctionSections(markdown);
    expect(sections.map(({ name }) => name)).toEqual(["first", "second", "third"]);
    expect(sections[0].content).toContain("first details");
    expect(sections[0].content).not.toContain("excluded bug");
    expect(sections[1].content).toContain("second details");
    expect(sections[1].content).not.toContain("excluded note");
    expect(sections[2].content).toContain("third details");
    for (const section of sections)
      expect(markdown.slice(section.start, section.end)).toBe(section.content);
  });

  it("does not rescan the remaining document for every function without an end heading", () => {
    const markdown = Array.from({ length: 500 }, (_, index) =>
      `# function${index}\n---\nContent\n`,
    ).join("");
    const exec = RegExp.prototype.exec;
    let boundarySearches = 0;
    const spy = vi.spyOn(RegExp.prototype, "exec").mockImplementation(function (this: RegExp, value) {
      if (this.source.startsWith("^## (?:Notes|Bugs)")) boundarySearches++;
      return exec.call(this, value);
    });
    try {
      expect(getFunctionSections(markdown)).toHaveLength(500);
      expect(boundarySearches).toBeLessThanOrEqual(1);
    } finally {
      spy.mockRestore();
    }
  });

  it("indexes unique function sections without linking repeated names", () => {
    const markdown = [
      "# repeated\n---\nFirst\n",
      "# unique\n---\nUnique\n",
      "# repeated\n---\nSecond\n",
      "# repeated\n---\nThird\n",
    ].join("");
    const sections = getUniqueFunctionSections(markdown);
    expect(sections.get("unique")?.content).toContain("Unique");
    expect(sections.has("repeated")).toBe(true);
    expect(sections.get("repeated")).toBeUndefined();
    expect(sections.get("missing")).toBeUndefined();
  });

  it("extracts inline descriptions for positional parameters", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile(
      "external.ts",
      "export interface Memento { get(key: string): unknown }",
    );
    const sourceFile = project.createSourceFile(
      "example.ts",
      `
      import { Memento } from "./external";
      export async function takeSyncSnapshot(
        /** The VS Code Memento storage to use for saving the sync snapshot. */
        storage: Memento,
        /**
         * The root directory for which
         * to take the sync snapshot.
         */
        root: string,
        version: number,
      ) {}
    `,
    );
    const [{ name, node }] = getExportedFunctions(sourceFile);

    const args = getArguments(node);
    expect(args).toMatchObject([
      {
        name: "storage",
        description:
          "The VS Code Memento storage to use for saving the sync snapshot.",
      },
      {
        name: "root",
        description: "The root directory for which to take the sync snapshot.",
      },
      { name: "version", description: "" },
    ]);
    const table = metaToPropTable({
      name,
      arguments: args,
      return: "Promise<void>",
    });
    expect(
      table.table.content.map(
        (row) => row.content.find((cell) => cell.id === "desciption")?.value,
      ),
    ).toEqual([
      "The VS Code Memento storage to use for saving the sync snapshot.",
      "The root directory for which to take the sync snapshot.",
      "",
    ]);
  });

  it("extracts function-level parameter tags for named and arrow functions", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "example.ts",
      `
      /**
       * @param first The first value.
       * @param second The second value.
       */
      export function named(first: string, second: number) {}
      /** @param value The arrow value. */
      export const arrow = (value: string) => value;
    `,
    );
    const [named, arrow] = getExportedFunctions(sourceFile);

    expect(getArguments(named.node)).toMatchObject([
      { name: "first", description: "The first value." },
      { name: "second", description: "The second value." },
    ]);
    expect(getArguments(arrow.node)).toMatchObject([
      { name: "value", description: "The arrow value." },
    ]);
  });

  it("preserves descriptions only within their own function's props table", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "example.ts",
      `
      export function take(
        /** The original storage. */ storage: string,
        /** The original root. */ root: string,
      ) {}
      export function save(storage: string, root: string, fingerprint: string) {}
    `,
    );
    const tables = getExportedFunctions(sourceFile).map(({ name, node }) =>
      metaToPropTable({ name, arguments: getArguments(node), return: "void" }),
    );
    expect(tables[1].table.content.map((row) => row.content[4].value)).toEqual([
      "",
      "",
      "",
    ]);
    const cell = (name: string, value: string) =>
      `<!-- id:propsTable.${name}.desciption -->\r\n<td>${value}</td>\r\n<!-- /id:propsTable.${name}.desciption -->`;
    const section = (name: string, cells: string) =>
      `# ${name}\r\n---\r\n## Props: ${name}\r\n---\r\n<!-- id:propsTable -->\r\n<table>${cells}</table>\r\n<!-- /id:propsTable -->\r\n`;
    const existing =
      section(
        "take",
        cell("storage", "Old source description") + cell("root", "Old root"),
      ) +
      section(
        "save",
        cell("storage", "Saved manually") +
          cell("fingerprint", "Fingerprint description"),
      ) +
      section("removed", cell("root", "Unrelated description"));

    const merged = mergePropDescriptions(
      tables,
      extractExistingPropDescriptions(existing),
    );
    expect(merged[0].table.content.map((row) => row.content[4].value)).toEqual([
      "The original storage.",
      "The original root.",
    ]);
    expect(merged[1].table.content.map((row) => row.content[4].value)).toEqual([
      "Saved manually",
      "",
      "Fingerprint description",
    ]);

    const freshSave = mergePropDescriptions(
      tables,
      extractExistingPropDescriptions(
        section(
          "take",
          cell("storage", "The original storage.") +
            cell("root", "The original root."),
        ),
      ),
    );
    expect(
      freshSave[1].table.content.map((row) => row.content[4].value),
    ).toEqual(["", "", ""]);

    const missingTable = extractExistingPropDescriptions(
      "## Props: take\n---\n## Notes\n---\n" +
        section("save", cell("storage", "Saved manually")),
    );
    expect(missingTable.has("take")).toBe(false);
    expect(missingTable.get("save")?.get("storage")).toBe("Saved manually");
  });

  it("retains excluded sections and restores their descriptions and examples", () => {
    const table = (name: string) =>
      metaToPropTable({
        name,
        arguments: [
          {
            name: "value",
            type: "string",
            required: true,
            default: "-",
            description: "",
          },
        ],
        return: "void",
        example: `${name}(value);`,
      });
    const section = (name: string, value: string) =>
      `# ${name}\n---\n## Props\n---\n<!-- id:propsTable -->\n<table>\n` +
      `<!-- id:propsTable.value.desciption -->\n<td>${value}</td>\n<!-- /id:propsTable.value.desciption -->\n` +
      `</table>\n<!-- /id:propsTable -->\n<!-- id:example -->\n\`\`\`ts\n${name}('custom');\n\`\`\`\n<!-- /id:example -->\n`;
    const original =
      section("exported", "Exported edit") +
      section("private", "Private edit") +
      "## Notes\n---\n";
    const excluded = prepareFunctionSections(original, [table("exported")]);
    expect(excluded.hidden).toContain("<!-- odm:excluded-functions:");
    const persisted =
      section("exported", "Exported edit") +
      "## Notes\n---\n" +
      excluded.hidden;
    const restored = prepareFunctionSections(persisted, [
      table("exported"),
      table("private"),
    ]);
    expect(restored.hidden).toBe("");
    const merged = mergePropDescriptions(
      [table("exported"), table("private")],
      extractExistingPropDescriptions(restored.sections),
      restored.sections,
    );
    expect(merged[0].table.content[0].content[4].value).toBe("Exported edit");
    expect(merged[1].table.content[0].content[4].value).toBe("Private edit");
    expect(merged[1].example).toContain("private('custom');");
    expect(() =>
      prepareFunctionSections(
        "<!--\n-->\n<!-- odm:excluded-functions:! -->",
        [],
      ),
    ).toThrow(/metadata/);
  });
});
