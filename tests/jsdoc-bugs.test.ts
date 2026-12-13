import { describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";

vi.mock("../src/config", () => ({ mdCheckboxString: "- [ ]" }));

import { ensureFileBugSection, extractJsDocBugs, extractJsDocBugsFromSource, removeEmptyFileBugSection, updateJsDocBugs } from "../src/fileSync/markdown/jsDocBugs";

describe("JSDoc bugs", () => {
  it("extracts every JSDoc bug, including non-exported declarations and inline links", () => {
    const source = `
/** @bug File-level issue https://github.com/acme/app/issues/12 */
const value = 1;
/** @bug Internal function
 * continues here.
 * @bug {@link https://github.com/acme/app/issues/13} fails
 */
function internal() {}
class Example {
  /** @bug Broken method */
  method() {}
}
/** @bug */
const last = 0;
// @bug Not JSDoc
`;
    expect(extractJsDocBugs(source, "example.ts")).toEqual([
      "File-level issue https://github.com/acme/app/issues/12",
      "Internal function continues here.",
      "https://github.com/acme/app/issues/13 fails",
      "Broken method",
      "Needs description.",
    ]);
  });

  it("includes standalone JSDoc comments but not comment-like text in code", () => {
    const source = [
      "const value = /** @bug Inline expression */ 1;",
      'const text = "/** @bug String */";',
      "const template = `/** @bug Template */`;",
      "const element = <div>/** @bug JSX text */</div>;",
      "// /** @bug Line comment */",
      "/** @bug End of file */",
    ].join("\n");
    expect(extractJsDocBugs(source, "example.tsx"))
      .toEqual(["Inline expression", "End of file"]);
  });

  it("extracts token-adjacent bugs without wrapping every source descendant", () => {
    const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
      "large.tsx",
      [
        "const pattern = /\\/\\*\\* @bug Not a comment/;",
        "const template = `/** @bug Template text */ ${/** @bug Expression */ 1}`;",
        "const element = <div>/** @bug JSX text */{/** @bug JSX expression */ 1}</div>;",
        "/** @bug End */",
      ].join("\n"),
    );
    const descendants = vi.spyOn(source, "getDescendants");
    try {
      expect(extractJsDocBugsFromSource(source)).toEqual([
        "Expression", "JSX expression", "End",
      ]);
      expect(descendants).not.toHaveBeenCalled();
    } finally {
      descendants.mockRestore();
    }
  });

  it("can retain only file-level bugs when function bugs are displayed separately", () => {
    const source = [
      "/** @bug File bug */",
      "const value = 1;",
      "/** @bug Function bug */",
      "function example() {}",
      "class Example {",
      "  /** @bug Method bug */",
      "  method() {}",
      "}",
    ].join("\n");
    expect(extractJsDocBugs(source, "example.ts", true)).toEqual(["File bug"]);
  });

  it("extracts a comment-only JavaScript file without colliding with virtual filenames", () => {
    expect(extractJsDocBugs("/** @bug Standalone */", "bug-comment-0.js"))
      .toEqual(["Standalone"]);
    expect(extractJsDocBugs("/** @bug Standalone */", "bug-comment-0.ts"))
      .toEqual(["Standalone"]);
  });

  it("extracts file bugs from an existing parsed source without changing the source project", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const source = project.createSourceFile(
      "/comments/bug-comment-0.ts",
      "/** @bug File bug */\nconst value = 1;\n/** @bug Function bug */\nexport function run() {}",
    );

    expect(extractJsDocBugsFromSource(source, true)).toEqual(["File bug"]);
    expect(project.getSourceFiles()).toEqual([source]);
  });

  it("releases each temporary comment file before parsing the next bug", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const source = project.createSourceFile(
      "many-bugs.ts",
      Array.from({ length: 24 }, (_, index) =>
        `/** @bug Issue ${index} */\nconst value${index} = ${index};`,
      ).join("\n"),
    );
    const remove = Project.prototype.removeSourceFile;
    const retainedCounts: number[] = [];
    const spy = vi.spyOn(Project.prototype, "removeSourceFile").mockImplementation(function (
      this: Project, file,
    ) {
      retainedCounts.push(this.getSourceFiles().length);
      return remove.call(this, file);
    });
    try {
      expect(extractJsDocBugsFromSource(source)).toEqual(
        Array.from({ length: 24 }, (_, index) => `Issue ${index}`),
      );
      expect(retainedCounts).toEqual(Array(24).fill(1));
      expect(project.getSourceFiles()).toEqual([source]);
    } finally {
      spy.mockRestore();
    }
  });

  it.each(["\n", "\r\n"])("updates only generated entries and preserves manual notes with %j endings", (ending) => {
    const header = [
      "---", "---", "## Bugs", "", "---",
      "<!-- id:bugs -->", "Manual bug.", "<!-- /id:bugs -->",
      "<!-- component-type:generic -->",
    ].join(ending);
    const bugs = [
      "Broken https://github.com/acme/app/issues/42.",
      "Escape <!-- id:other --> and <script>",
    ];
    const first = updateJsDocBugs(header, bugs);
    expect(first).toContain("- [ ] Broken <https://github.com/acme/app/issues/42>.");
    expect(first).toContain("&lt;!-- id:other --&gt; and &lt;script&gt;");
    expect(first).toContain("Manual bug.");
    expect(updateJsDocBugs(first, bugs)).toBe(first);
    const refreshed = updateJsDocBugs(first, ["New bug"]);
    expect(refreshed).toContain("- [ ] New bug");
    expect(refreshed).not.toContain("Broken ");
    expect(refreshed).toContain("Manual bug.");
    expect(updateJsDocBugs(refreshed, [])).toBe(header);
  });

  it("refuses to overwrite edited or malformed generated blocks", () => {
    const generated = updateJsDocBugs("## Bugs\n---\nManual", ["Original"]);
    expect(() => updateJsDocBugs(generated.replace("Original", "Edited"), ["New"]))
      .toThrow("Generated JSDoc bugs were edited");
    expect(() => updateJsDocBugs(generated.replace("<!-- /odm:jsdoc-bugs -->", ""), []))
      .toThrow("Invalid JSDoc bugs markers");
  });

  it.each(["\n", "\r\n"])("ignores marker examples while updating real blocks with %j endings", (ending) => {
    const examples = [
      "Observed calls: `/^<!-- odm:jsdoc-bugs:([a-f0-9]{64}) -->/`.",
      "```html",
      "<!-- odm:jsdoc-bugs:example -->",
      "<!-- /odm:jsdoc-bugs -->",
      "```",
      "<pre>",
      "<!-- odm:jsdoc-bugs:example -->",
      "</pre>",
    ].join(ending);
    const header = `${examples}${ending}## Bugs${ending}---`;
    const updated = updateJsDocBugs(header, ["Real bug"]);
    expect(updated).toContain(examples);
    expect(updateJsDocBugs(updated, [])).toBe(header);
    expect(() => updateJsDocBugs(updated.replace("Real bug", "Edited bug"), []))
      .toThrow("Generated JSDoc bugs were edited");
  });

  it.each(["\n", "\r\n"])("removes only an empty file bug section with %j endings", (ending) => {
    const header = [
      "---", "---", "## Bugs", "---", "<!-- id:bugs -->", "",
      "<!-- /id:bugs -->", "<!-- component-type:generic -->",
    ].join(ending);
    const empty = removeEmptyFileBugSection(header);
    expect(empty).not.toContain("## Bugs");
    expect(ensureFileBugSection(empty)).toContain(`## Bugs${ending}---`);
    expect(removeEmptyFileBugSection([
      "---", "---", "## Bugs", "---", "<!-- id:bugs -->", "",
      "<!-- /id:bugs -->", "# next", "---",
    ].join(ending))).not.toContain("## Bugs");
    const manual = header.replace("<!-- /id:bugs -->", "Manual note." + ending + "<!-- /id:bugs -->");
    expect(removeEmptyFileBugSection(manual)).toBe(manual);
    const generated = updateJsDocBugs(header, ["Bug"]);
    expect(removeEmptyFileBugSection(generated)).toBe(generated);
  });
});
