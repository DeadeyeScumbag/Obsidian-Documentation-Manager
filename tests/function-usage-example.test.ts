import { describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";

const mocks = vi.hoisted(() => ({
  project: undefined as Project | undefined,
  includeNonExported: false,
}));
vi.mock("../src/config", () => ({
  PROPS_TABLE_HEADER: { id: "header", content: [] },
  projectRoot: "/project",
  srcRoots: ["/project/src"],
  getSourceProjects: () => [mocks.project],
  get INCLUDE_NON_EXPORTED_FUNCTIONS() {
    return mocks.includeNonExported;
  },
}));
vi.mock("../src/fileSync/paths", () => ({
  getAbsPath: (_root: string, target: string) => target,
  getRelPath: (root: string, target: string) => target.slice(root.length + 1),
  pathSep: "/",
}));
vi.mock("../src/fileSync/markdown", () => ({
  mdCode: (value: string) => `<code>${value}</code>`,
  mdHeading: (value: string, level: number) =>
    `\n${"#".repeat(level)} ${value}\n---`,
  mdIDMarker: (id: string, value: string) =>
    `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`,
  mdTable: () =>
    "\n<!-- id:propsTable -->\n<table></table>\n<!-- /id:propsTable -->",
  createLeftCell: (id: string, value: string) => ({ id, value }),
  createCenteredCell: (id: string, value: string) => ({ id, value }),
}));

import {
  extractExistingPropDescriptions,
  mergePropDescriptions,
  metaToPropTable,
  renderPropsSection,
} from "../src/fileSync/markdown/blocks/propTables";
import {
  getArguments,
  getExportedFunctions,
  getUsageExample,
} from "../src/fileSync/tsParsing/functions";
import { parseFile } from "../src/fileSync/tsParsing/files";

describe("function usage examples", () => {
  it("generates calls from the original parameter list", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "example.ts",
      `
      export function first(this: object, { value }: { value: string }, count = 1, ...items: string[]) {}
      export const second = () => 1;
      export function third(options: { value: string }) {}
    `,
    );
    const functions = getExportedFunctions(sourceFile);
    expect(
      functions.map(({ name, node }) => getUsageExample(name, node)),
    ).toEqual([
      "first(arg1, count, ...items);",
      "third(options);",
      "second();",
    ]);

    const { name, node } = functions[0];
    const markdown = renderPropsSection(
      metaToPropTable({
        name,
        arguments: getArguments(node),
        return: "void",
        example: getUsageExample(name, node),
      }),
    );
    expect(markdown).toContain(
      "### Usage example\n\n```ts\nfirst(arg1, count, ...items);\n```",
    );
    expect(markdown.indexOf("<!-- /id:propsTable -->")).toBeLessThan(
      markdown.indexOf("### Usage example"),
    );
  });

  it("preserves edited examples per function, including empty edits and CRLF", () => {
    const table = (name: string) =>
      metaToPropTable({
        name,
        arguments: [],
        return: "void",
        example: `${name}();`,
      });
    const existing = [
      "## Props: first",
      "---",
      "<!-- id:example -->",
      "### Usage example",
      "",
      "```ts",
      "first(`",
      "## Notes",
      "---",
      "# Example text",
      "---",
      "## Props",
      "---",
      "`);",
      "```",
      "<!-- /id:example -->",
      "## Props: second",
      "---",
      "<!-- id:example -->",
      "",
      "<!-- /id:example -->",
      "## Notes",
      "---",
    ].join("\r\n");
    const merged = mergePropDescriptions(
      [table("second"), table("first"), table("newFunction")],
      extractExistingPropDescriptions(existing),
      existing,
    );

    expect(merged[0].example).toBe("");
    expect(merged[1].example).toContain("# Example text");
    expect(merged[2].example).toContain("newFunction();");
    expect(renderPropsSection(merged[1])).toContain("# Example text");
  });

  it("preserves examples when syncing sections with function headings", () => {
    const tables = ["first", "second"].map((name) =>
      metaToPropTable({
        name,
        arguments: [],
        return: "void",
        example: `${name}();`,
      }),
    );
    const previous = tables
      .map(renderPropsSection)
      .join("\n")
      .replace("first();", "first('edited');")
      .replace("second();", "second('edited');");
    const merged = mergePropDescriptions(
      tables,
      extractExistingPropDescriptions(previous),
      previous,
    );

    expect(renderPropsSection(merged[0])).toContain("first('edited');");
    expect(renderPropsSection(merged[1])).toContain("second('edited');");
  });

  it("includes examples when parsing a source file for documentation", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "/project/src/example.ts",
      `
      export function greet(name: string) { return name; }
      export const ready = () => true;
    `,
    );
    sourceFile.saveSync();
    mocks.project = project;

    const tables = parseFile("/project/src/example.ts")?.map(metaToPropTable);
    expect(tables?.map(renderPropsSection).join("\n")).toContain(
      "greet(name);",
    );
    expect(tables?.map(renderPropsSection).join("\n")).toContain("ready();");
  });

  it("applies the function selection to file-level functions and class methods", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "/project/src/selection.ts",
      `
      export function visible() { function nested() {} }
      function hidden() {}
      export const exportedArrow = () => {};
      const hiddenArrow = () => {};
      export class Service {
        /** Runs the service. */
        run(value: string) {}
        static make(value: string) {}
        private internal() {}
        protected protectedMethod() {}
        #secret() {}
        handler = (value: string) => value;
      }
      class Helper { run() {} }
    `,
    );
    sourceFile.saveSync();
    mocks.project = project;

    const exported = parseFile("/project/src/selection.ts")!;
    expect(exported.map(({ name }) => name)).toEqual([
      "visible",
      "exportedArrow",
      "Service.run",
      "Service.make",
      "Service.handler",
    ]);
    expect(exported.find(({ name }) => name === "Service.run")).toMatchObject({
      description: "Runs the service.",
      example: "instance.run(value);",
    });
    expect(exported.find(({ name }) => name === "Service.make")?.example).toBe(
      "Service.make(value);",
    );
    expect(
      exported.find(({ name }) => name === "Service.handler")?.example,
    ).toBe("instance.handler(value);");

    mocks.includeNonExported = true;
    try {
      expect(
        parseFile("/project/src/selection.ts")!.map(({ name }) => name),
      ).toEqual([
        "visible",
        "hidden",
        "exportedArrow",
        "hiddenArrow",
        "Service.run",
        "Service.make",
        "Service.internal",
        "Service.protectedMethod",
        "Service.#secret",
        "Service.handler",
        "Helper.run",
      ]);
    } finally {
      mocks.includeNonExported = false;
    }
  });

  it("renders each function's JSDoc description and refreshes it from source", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "/project/src/example.ts",
      `
      /**
       * Takes a snapshot.
       *
       * Keeps \`hashes\` for later.
       * @param storage The storage.
       */
      export function take(storage: string) {}
      export function undocumented() {}
      /** Saves a snapshot. */
      export const save = (storage: string) => storage;
      /** Reads a snapshot. */
      export const read = function () {};
    `,
    );
    sourceFile.saveSync();
    mocks.project = project;

    const sections = parseFile("/project/src/example.ts")!
      .map(metaToPropTable)
      .map(renderPropsSection);
    expect(sections[0]).toContain(
      "# take\n---\n<!-- id:functionDescription -->\nTakes a snapshot.\n\nKeeps `hashes` for later.\n<!-- /id:functionDescription -->",
    );
    expect(sections[0]).not.toContain("### Description");
    expect(sections[0]).not.toContain("@param");
    expect(sections[0].indexOf("Takes a snapshot.")).toBeLessThan(
      sections[0].indexOf("## Props"),
    );
    expect(sections[0].indexOf("Takes a snapshot.")).toBeLessThan(
      sections[0].indexOf("<!-- id:propsTable -->"),
    );
    expect(sections[1]).toContain(
      "<!-- id:functionDescription -->\n\n<!-- /id:functionDescription -->",
    );
    expect(sections[2]).toContain("Saves a snapshot.");
    expect(sections[3]).toContain("Reads a snapshot.");

    sourceFile.replaceWithText(
      sourceFile
        .getFullText()
        .replace("Takes a snapshot.", "Takes a new snapshot."),
    );
    sourceFile.saveSync();
    const updated = parseFile("/project/src/example.ts")!.map(metaToPropTable);
    const merged = mergePropDescriptions(
      updated,
      extractExistingPropDescriptions(sections.join("\n")),
      sections.join("\n"),
    );
    expect(renderPropsSection(merged[0])).toContain("Takes a new snapshot.");
    expect(renderPropsSection(merged[0])).not.toContain("Takes a snapshot.");
  });

  it("renders JSDoc comments inside each function body as a notes list after its example", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "/project/src/notes.ts",
      `
      export function first(/** Parameter docs stay with the argument. */ value: string) {
        /** Keeps the local cache warm. */
        const warmCache = () => {};
        /**
         * Retries after a timeout.
         * Keeps the retry local.
         */
        function retry() {}
      }
      export function second() {
        /** Clears the temporary state. */
        let state = 0;
      }
      export function third() {}
    `,
    );
    sourceFile.saveSync();
    mocks.project = project;

    const sections = parseFile("/project/src/notes.ts")!
      .map(metaToPropTable)
      .map(renderPropsSection);
    expect(sections[0]).toContain(
      "## Notes\n---\n- Keeps the local cache warm.\n- Retries after a timeout. Keeps the retry local.",
    );
    expect(sections[0]).not.toContain("Parameter docs stay with the argument.");
    expect(sections[1]).toContain(
      "## Notes\n---\n- Clears the temporary state.",
    );
    expect(sections[2]).not.toContain("## Notes");
    expect(sections[0].indexOf("### Usage example")).toBeLessThan(
      sections[0].indexOf("## Notes"),
    );
    expect(sections[0]).not.toContain("Clears the temporary state.");
  });
});
