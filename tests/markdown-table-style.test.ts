// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";
import MarkdownIt from "markdown-it";

vi.mock("../src/config", () => ({
  CELL_STYLE_LEFT: "",
  CELL_STYLE_CENTER: "",
  PROPS_TABLE_HEADER: {
    id: "header",
    header: false,
    content: [{ id: "name", value: "Name" }],
  },
}));
vi.mock("../src/fileSync/paths", () => ({}));
vi.mock("../src/fileSync/markdown", () => ({
  mdIDMarker: (_id: string, value: string) => value,
  mdHeading: (value: string, level: Parameters<typeof mdHeading>[1]) =>
    mdHeading(value, level),
  mdCode: (value: string) => `\`${value}\``,
  createLeftCell: (id: string, value: string) => ({ id, value }),
  createCenteredCell: (id: string, value: string) => ({ id, value }),
  mdTable: (table: Parameters<typeof mdTable>[0]) => mdTable(table),
  renderPropsSection: (props: Parameters<typeof renderPropsSection>[0]) =>
    renderPropsSection(props),
  mdYAMLHeader: () => "---\n---",
  mdBugs: () => "\n## Bugs\n---",
}));

import { mdTable } from "../src/fileSync/markdown/blocks/tables";
import { mdHeading } from "../src/fileSync/markdown/primitives/headings";
import {
  metaToPropTable,
  renderPropsSection,
} from "../src/fileSync/markdown/blocks/propTables";
import { mdHeader } from "../src/fileSync/markdown/blocks/header";
import { PROPS_TABLE_HEADER } from "../src/config";
import {
  getArguments,
  getExportedFunctions,
} from "../src/fileSync/tsParsing/functions";

describe("table cell styles", () => {
  it("preserves multiline CSS and quotes in the HTML attribute", () => {
    const style = 'color: red;\n\nfont-family: "A & B";\n--note: "<x>";';
    const html = mdTable({
      id: "table",
      content: [
        { id: "row", content: [{ id: "cell", value: "value", style }] },
      ],
    });
    const element = document.createElement("div");
    element.innerHTML = html;
    expect(element.querySelector("td")?.getAttribute("style")).toBe(style);
    expect(html.match(/<td[^>]*>/)?.[0]).not.toContain("\n");
  });

  it("always renders the configured property table row as a header", () => {
    const markdown = renderPropsSection({
      name: "example",
      table: { id: "propsTable", content: [{ id: "row", content: [] }] },
      returns: "void",
    });
    expect(markdown).toContain("<th>Name</th>");
    expect(PROPS_TABLE_HEADER.header).toBe(false);
  });

  it("names the arguments section by parameter shape and omits it without arguments", () => {
    const markdown = [
      {
        name: "first",
        arguments: [
          {
            name: "value",
            type: "string",
            required: true,
            default: "-",
            description: "",
          },
        ],
        return: "string",
      },
      { name: "second", arguments: [], return: "void" },
    ]
      .map(metaToPropTable)
      .map(renderPropsSection)
      .join("\n");

    expect(markdown).toContain("## Arguments");
    expect(markdown).not.toContain("## Props");
    expect(markdown.match(/^## Arguments$/gm)).toHaveLength(1);
    expect(markdown).not.toContain("## Properties");
    expect(markdown).toContain("<td>`value`</td>");
    expect(markdown).toContain("### Returns: void");

    const properties = renderPropsSection(
      metaToPropTable({
        name: "component",
        arguments: [
          {
            argumentType: "Props",
            extends: undefined,
            properties: [
              {
                propName: "label",
                propType: "string",
                required: true,
                default: "-",
                description: "",
              },
            ],
          },
        ],
        return: "void",
      }),
    );
    expect(properties).toContain("## Properties");

    const noArguments = renderPropsSection(
      metaToPropTable({ name: "second", arguments: [], return: "void" }),
    );
    expect(noArguments).not.toMatch(/^## (?:Properties|Arguments|Props)$/m);
    expect(noArguments).toContain("### Returns: void");
  });

  it("escapes generic return types in Markdown headings", () => {
    const markdown = renderPropsSection(
      metaToPropTable({
        name: "load",
        arguments: [],
        return: "Promise<string>",
      }),
    );

    expect(markdown).toContain("### Returns: Promise&lt;string&gt;");
    expect(markdown).not.toContain("### Returns: Promise<string>");
  });

  it("renders a top-level heading for each function instead of Documentation", () => {
    const tables = [
      {
        name: "first",
        arguments: [],
        return: "void",
        description: "First description.",
      },
      {
        name: "second",
        arguments: [],
        return: "void",
        description: "Second description.",
      },
    ].map(metaToPropTable);
    const markdown = mdHeader(
      { fileName: "example.ts" },
      tables,
      "Shared notes",
    );

    expect(markdown.match(/^# .+$/gm)).toEqual(["# first", "# second"]);
    expect(markdown).toContain("# first\n---First description.");
    expect(markdown).toContain("# second\n---Second description.");
    expect(markdown).not.toMatch(/^### Description$/m);
    expect(markdown).toContain("Shared notes");
    expect(markdown).not.toContain("## Notes");
    expect(markdown).not.toContain("id:notes");
    expect(mdHeader({ fileName: "example.ts" }, [])).not.toContain(
      "# Documentation",
    );
  });

  it("renders a divider and two breaks after every function section", () => {
    const tables = [
      { name: "first", arguments: [], return: "void", notes: ["First note."] },
      { name: "second", arguments: [], return: "void" },
    ].map(metaToPropTable);
    const markdown = mdHeader({ fileName: "example.ts" }, tables, "Shared notes");
    const separator = "\n---\n<br>\n<br>\n";
    expect(markdown.split(separator)).toHaveLength(3);
    expect(markdown.indexOf("First note.")).toBeLessThan(markdown.indexOf(separator));
    expect(markdown.lastIndexOf(separator)).toBeLessThan(markdown.indexOf("Shared notes"));

    const element = document.createElement("div");
    element.innerHTML = new MarkdownIt({ html: true }).render(markdown);
    expect(element.querySelector("hr + br + br + h1")?.textContent).toBe("second");
    expect(mdHeader({ fileName: "example.ts" }, [])).not.toContain(separator);
  });

  it("renders descriptions for non-destructured properties alongside scalar parameters", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "example.ts",
      `
      interface Props {
        /** The button label. */
        label: string;
        /** Whether the button is disabled. */
        disabled?: boolean;
      }
      export function Button(props: Props, count: number) {}
    `,
    );
    const [{ name, node }] = getExportedFunctions(sourceFile);
    const markdown = renderPropsSection(
      metaToPropTable({
        name,
        arguments: getArguments(node),
        return: "void",
      }),
    );

    expect(markdown).toContain("## Properties\n");
    expect(markdown).toContain("<td>`label`</td>");
    expect(markdown).toContain("<td>The button label.</td>");
    expect(markdown).toContain("<td>`disabled`</td>");
    expect(markdown).toContain("<td>Whether the button is disabled.</td>");
    expect(markdown).toContain("<td>`count`</td>");
    expect(markdown).not.toContain("<td>`props`</td>");
  });

  it("retains positional rows when no properties are declared locally", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    project.createSourceFile(
      "external.ts",
      "export interface External { value: string }",
    );
    const sourceFile = project.createSourceFile(
      "example.ts",
      `
      import { External } from "./external";
      export function use(value: string, items: number[], options: External) {}
    `,
    );
    const [{ node }] = getExportedFunctions(sourceFile);

    expect(getArguments(node).map((arg) => "name" in arg && arg.name)).toEqual([
      "value",
      "items",
      "options",
    ]);
  });
});
