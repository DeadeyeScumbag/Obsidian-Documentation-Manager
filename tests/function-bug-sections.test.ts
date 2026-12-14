import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config", () => ({ mdCheckboxString: "- [ ]" }));
vi.mock("../src/fileSync/markdown", () => ({}));

import {
  stripFuncBugBlocks,
  updateFuncBugSections,
} from "../src/fileSync/markdown/functionBugSections";

describe("function bug sections", () => {
  it.each(["\n", "\r\n"])("removes empty headings with a spaced generated footer using %j endings", (ending) => {
    const header = [
      "# first", "---", "<!-- id:function-environment -->", "Node.",
      "<!-- /id:function-environment -->", "<!-- odm:function-detail-hash:function-environment:abc -->",
      "", "### Bugs", "", "---", "", "<br>", "<br>", "",
      "# second", "---", "### Bugs", "Manual note.", "", "---", "", "<br>", "<br>",
    ].join(ending);
    const result = updateFuncBugSections(header, new Map());
    expect(result).not.toContain(`### Bugs${ending}${ending}---`);
    expect(result).toContain(`### Bugs${ending}Manual note.`);
    const withBug = updateFuncBugSections(result, new Map([
      ["first", [{ description: "New bug" }]],
    ]));
    expect(withBug).toContain("New bug");
    expect(updateFuncBugSections(stripFuncBugBlocks(withBug), new Map()))
      .not.toContain(`### Bugs${ending}${ending}---`);
  });
  it.each(["\n", "\r\n"])("removes empty headings with formatted footer whitespace using %j endings", (ending) => {
    const header = [
      "# first", "---", "### Bugs", "  ", "\t", "--- ", " <br>", "<br />",
      "# second", "---", "### Bugs", "Manual note.", "", "---", "<br>", "<br>",
      "## Bugs", "---",
    ].join(ending);
    const result = updateFuncBugSections(header, new Map());
    expect(result).not.toContain(`### Bugs${ending}  `);
    expect(result).toContain(`### Bugs${ending}Manual note.`);
  });
  it.each(["\n", "\r\n"])("adds bug headings only when entries exist with %j endings", (ending) => {
    const header = ["# first", "---", "", "", "", "---", "<br>", "<br>"].join(ending);
    expect(updateFuncBugSections(header, new Map())).not.toContain("### Bugs");
    const updated = updateFuncBugSections(header, new Map([
      ["first", [{ description: "New bug" }]],
    ]));
    expect(updated).toContain(`### Bugs${ending}<!-- odm:function-bugs:`);
    expect(updated).toContain("New bug");
    expect(updateFuncBugSections(stripFuncBugBlocks(updated), new Map()))
      .not.toContain("### Bugs");
  });
  it.each(["\n", "\r\n"])("places bugs under their own function headings with %j endings", (ending) => {
    const header = [
      "# first", "---", "### Bugs", "Manual note.", "---",
      "# second", "---", "### Bugs", "---", "## Bugs", "---", "File notes.",
    ].join(ending);
    const bugs = new Map([
      ["first", [{ description: "Local bug" }, { description: "Called bug", sourceLink: "[[#second]]" }]],
      ["second", [{ description: "Remote https://github.com/acme/app/issues/9" }]],
    ]);
    const updated = updateFuncBugSections(header, bugs);
    expect(updated).toContain("- [ ] Local bug");
    expect(updated).toContain("- [ ] Called bug - [[#second]]");
    expect(updated).toContain("- [ ] Remote <https://github.com/acme/app/issues/9>");
    expect(updated).toContain("Manual note.");
    expect(stripFuncBugBlocks(updated)).toBe(header);
    expect(updateFuncBugSections(stripFuncBugBlocks(updated), bugs)).toBe(updated);
  });

  it("refuses to overwrite edited generated entries", () => {
    const header = "# first\n---\n### Bugs\n---\n## Bugs\n---";
    const updated = updateFuncBugSections(header, new Map([["first", [{ description: "Original" }]]]));
    expect(() => stripFuncBugBlocks(updated.replace("Original", "Edited")))
      .toThrow("Generated function bugs were edited");
  });

  it.each(["\n", "\r\n"])("ignores function marker examples with %j endings", (ending) => {
    const examples = [
      "Observed: `<!-- odm:function-bugs:example -->`.",
      "```html",
      "<!-- odm:function-bugs:example -->",
      "<!-- /odm:function-bugs -->",
      "```",
    ].join(ending);
    const header = `${examples}${ending}# first${ending}---${ending}### Bugs${ending}---${ending}## Bugs${ending}---`;
    const updated = updateFuncBugSections(header, new Map([["first", [{ description: "Real bug" }]]]));
    expect(stripFuncBugBlocks(updated)).toBe(header);
    expect(() => stripFuncBugBlocks(updated.replace("Real bug", "Edited bug")))
      .toThrow("Generated function bugs were edited");
  });

  it.each(["\n", "\r\n"])("omits empty sections and restores them for collision resolution with %j endings", (ending) => {
    const header = [
      "# first", "---", "### Bugs", "", "", "---", "<br>", "<br>",
      "# second", "---", "### Bugs", "Manual note.", "", "", "---", "<br>", "<br>",
      "## Bugs", "---",
    ].join(ending);
    const empty = updateFuncBugSections(header, new Map());
    expect(empty.match(/### Bugs/g)).toHaveLength(1);
    expect(empty).toContain("Manual note.");
    expect(stripFuncBugBlocks(empty)).toBe(header);
    const withBug = updateFuncBugSections(stripFuncBugBlocks(empty), new Map([
      ["first", [{ description: "New bug" }]],
    ]));
    expect(withBug).toContain("New bug");
    expect(updateFuncBugSections(stripFuncBugBlocks(withBug), new Map())).toBe(empty);
  });
});
