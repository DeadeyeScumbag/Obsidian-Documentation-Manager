import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config", () => ({ mdCheckboxString: "- [ ]" }));
vi.mock("../src/fileSync/markdown", () => ({}));

import {
  stripFunctionBugBlocks,
  updateFunctionBugSections,
} from "../src/fileSync/markdown/functionBugSections";

describe("function bug sections", () => {
  it.each(["\n", "\r\n"])("places bugs under their own function headings with %j endings", (ending) => {
    const header = [
      "# first", "---", "### Bugs", "Manual note.", "---",
      "# second", "---", "### Bugs", "---", "## Bugs", "---", "File notes.",
    ].join(ending);
    const bugs = new Map([
      ["first", [{ description: "Local bug" }, { description: "Called bug", sourceLink: "[[#second]]" }]],
      ["second", [{ description: "Remote https://github.com/acme/app/issues/9" }]],
    ]);
    const updated = updateFunctionBugSections(header, bugs);
    expect(updated).toContain("- [ ] Local bug");
    expect(updated).toContain("- [ ] Called bug - [[#second]]");
    expect(updated).toContain("- [ ] Remote <https://github.com/acme/app/issues/9>");
    expect(updated).toContain("Manual note.");
    expect(stripFunctionBugBlocks(updated)).toBe(header);
    expect(updateFunctionBugSections(stripFunctionBugBlocks(updated), bugs)).toBe(updated);
  });

  it("refuses to overwrite edited generated entries", () => {
    const header = "# first\n---\n### Bugs\n---\n## Bugs\n---";
    const updated = updateFunctionBugSections(header, new Map([["first", [{ description: "Original" }]]]));
    expect(() => stripFunctionBugBlocks(updated.replace("Original", "Edited")))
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
    const updated = updateFunctionBugSections(header, new Map([["first", [{ description: "Real bug" }]]]));
    expect(stripFunctionBugBlocks(updated)).toBe(header);
    expect(() => stripFunctionBugBlocks(updated.replace("Real bug", "Edited bug")))
      .toThrow("Generated function bugs were edited");
  });

  it.each(["\n", "\r\n"])("omits empty sections and restores them for collision resolution with %j endings", (ending) => {
    const header = [
      "# first", "---", "### Bugs", "", "", "---", "<br>", "<br>",
      "# second", "---", "### Bugs", "Manual note.", "", "", "---", "<br>", "<br>",
      "## Bugs", "---",
    ].join(ending);
    const empty = updateFunctionBugSections(header, new Map());
    expect(empty.match(/### Bugs/g)).toHaveLength(1);
    expect(empty).toContain("Manual note.");
    expect(stripFunctionBugBlocks(empty)).toBe(header);
    const withBug = updateFunctionBugSections(stripFunctionBugBlocks(empty), new Map([
      ["first", [{ description: "New bug" }]],
    ]));
    expect(withBug).toContain("New bug");
    expect(updateFunctionBugSections(stripFunctionBugBlocks(withBug), new Map())).toBe(empty);
  });
});
