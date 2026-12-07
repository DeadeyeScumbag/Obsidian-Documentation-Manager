// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config", () => ({
  CELL_STYLE_LEFT: "", CELL_STYLE_CENTER: "",
  PROPS_TABLE_HEADER: { id: "header", header: false, content: [{ id: "name", value: "Name" }] },
}));
vi.mock("../src/fileSync/markdown", () => ({
  mdIDMarker: (_id: string, value: string) => value,
  mdHeading: (value: string) => value,
  mdTable: (table: Parameters<typeof mdTable>[0]) => mdTable(table),
}));

import { mdTable } from "../src/fileSync/markdown/blocks/tables";
import { renderPropsSection } from "../src/fileSync/markdown/blocks/propTables";
import { PROPS_TABLE_HEADER } from "../src/config";

describe("table cell styles", () => {
  it("preserves multiline CSS and quotes in the HTML attribute", () => {
    const style = 'color: red;\n\nfont-family: "A & B";\n--note: "<x>";';
    const html = mdTable({
      id: "table",
      content: [{ id: "row", content: [{ id: "cell", value: "value", style }] }],
    });
    const element = document.createElement("div");
    element.innerHTML = html;
    expect(element.querySelector("td")?.getAttribute("style")).toBe(style);
    expect(html.match(/<td[^>]*>/)?.[0]).not.toContain("\n");
  });

  it("always renders the configured property table row as a header", () => {
    const markdown = renderPropsSection({
      table: { id: "propsTable", content: [{ id: "row", content: [] }] },
      returns: "void",
    });
    expect(markdown).toContain("<th>Name</th>");
    expect(PROPS_TABLE_HEADER.header).toBe(false);
  });
});
