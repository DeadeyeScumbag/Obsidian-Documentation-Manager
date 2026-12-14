import { describe, expect, it, vi } from "vitest";
import { Project } from "ts-morph";
import MDIt from "markdown-it";

const mocks = vi.hoisted(() => ({
  project: undefined as Project | undefined,
  includeNonExported: false,
}));
vi.mock("../src/config", () => ({
  PROPS_TABLE_HEADER: { id: "header", content: [] },
  projectRoot: "/project",
  srcRoots: ["/project/src"],
  getSourceProjects: () => [mocks.project],
  get INCLUDE_NON_EXPORTED_FUNCS() {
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
  getExportedFuncs,
  getDetailedUsageExample,
  getFuncDetails,
  getUsageExample,
} from "../src/fileSync/tsParsing/functions";
import { parseFile } from "../src/fileSync/tsParsing/files";

describe("function usage examples", () => {
  it("discovers mixed exported declarations in one pass", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile("mixed.ts", `
      export function run() {}
      export const first = () => 1;
      const hidden = () => 2;
      export class Service {
        public start() {}
        private stop() {}
        save = () => 3;
      }
    `);
    expect(getExportedFuncs(sourceFile).map(({ name }) => name)).toEqual([
      "run",
      "first",
      "Service.start",
      "Service.save",
    ]);
  });

  it("refreshes generated descriptions and preserves manual changes across syncs", () => {
    const table = (description: string) => metaToPropTable({
      name: "example", arguments: [], return: "void", description,
    });
    const merge = (previous: string, description: string) =>
      renderPropsSection(mergePropDescriptions([table(description)], new Map(), previous)[0]);
    const generated = renderPropsSection(table("Original."));
    const refreshed = merge(generated, "Updated.");
    expect(refreshed).toContain("Updated.");
    expect(refreshed).not.toContain("Original.");
    const edited = refreshed.replace("Updated.", "My description.");
    const once = merge(edited, "New source description.");
    const twice = merge(once, "Later source description.");
    expect(twice).toContain("My description.");
    expect(twice).not.toContain("Later source description.");
  });

  it("extracts documented contract details and labels inferred observations for review", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "contracts.ts",
      `
      /**
       * Saves a value.
       * @returns The stored value.
       * @sideEffects Writes to the store.
       * @throws When saving fails.
       * @environment Requires an initialized store.
       */
      export function documented() { return save(); }
      export function inferred() {
        function later() { hidden(); throw new Error("nested"); }
        save();
        throw new Error("unavailable");
      }
    `,
    );
    const funcs = getExportedFuncs(sourceFile);
    expect(getFuncDetails(funcs[0].node)).toEqual({
      returnDetails: "The stored value.",
      sideEffects: "Writes to the store.",
      failureBehavior: "When saving fails.",
      environment: "Requires an initialized store.",
    });
    expect(getFuncDetails(funcs[1].node)).toEqual({
      returnDetails: "Needs review.",
      sideEffects: "Needs review. Observed calls: `save`.",
      failureBehavior: "Needs review. Observed throw messages: `unavailable`.",
      environment: "Needs review.",
    });
  });

  it("preserves backticks in generated call and throw observations", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile("contracts.ts", [
      "export function inferred(notes: string) {",
      "  [notes ? `\\n${notes}` : ''].join(',');",
      "  throw new Error('use ``code``');",
      "}",
    ].join("\n"));
    const details = getFuncDetails(getExportedFuncs(sourceFile)[0].node);
    const md = new MDIt();
    const code = (value: string) =>
      md.parse(value, {})[1].children?.filter((token) => token.type === "code_inline").map((token) => token.content);

    expect(code(details.sideEffects)).toContain("[notes ? `\\n${notes}` : ''].join");
    expect(code(details.failureBehavior)).toEqual(["use ``code``"]);
  });

  it("refreshes unedited contract details while retaining manual edits across syncs", () => {
    const table = (returnDetails: string) =>
      metaToPropTable({
        name: "example",
        arguments: [],
        return: "string",
        description: "An example.",
        details: {
          returnDetails,
          sideEffects: "Needs review.",
          failureBehavior: "Needs review.",
          environment: "Needs review.",
        },
      });
    const previous = renderPropsSection(table("Original result.")).replace(
      "Needs review.",
      "Writes to the cache.\n\n## User notes\n---\nKept.",
    );
    const merge = (md: string, value: string) =>
      renderPropsSection(
        mergePropDescriptions(
          [table(value)],
          extractExistingPropDescriptions(md),
          md,
        )[0],
      );
    const updated = merge(previous, "Updated result.");
    expect(updated).toContain("Updated result.");
    expect(updated).toContain("Writes to the cache.");
    expect(updated).toContain("## User notes\n---\nKept.");
    const repeated = merge(updated, "Latest result.");
    expect(repeated).toContain("Latest result.");
    expect(repeated).toContain("Writes to the cache.");
    expect(repeated).toContain("## User notes\n---\nKept.");
  });

  it("combines return type and details while preserving manual edits", () => {
    const table = (name: string, type: string, returnDetails: string) =>
      metaToPropTable({
        name,
        arguments: [],
        return: type,
        example: `${name}();`,
        details: {
          returnDetails,
          sideEffects: "None.",
          failureBehavior: "None.",
          environment: "None.",
        },
      });
    const previous = [
      renderPropsSection(table("first", "string", "Original result.")),
      renderPropsSection(table("second", "string", "Original result."))
        .replace("Original result.", "Manually edited result."),
    ].join("\n");
    const next = [
      table("first", "Promise<string>", "Updated result."),
      table("second", "number", "Updated result."),
    ];
    const merged = mergePropDescriptions(next, extractExistingPropDescriptions(previous), previous);
    const [first, second] = merged.map(renderPropsSection);
    expect(first).toContain(
      "### Returns: Promise&lt;string&gt;\n<!-- /id:returns -->\n<!-- id:function-returnDetails -->\nUpdated result.",
    );
    expect(second).toContain(
      "### Returns: number\n<!-- /id:returns -->\n<!-- id:function-returnDetails -->\nManually edited result.",
    );
    expect(first.indexOf("Updated result.")).toBeLessThan(first.indexOf("### Usage example"));
    const repeated = mergePropDescriptions(
      next,
      extractExistingPropDescriptions([first, second].join("\n")),
      [first, second].join("\n"),
    );
    expect(renderPropsSection(repeated[1])).toContain("Manually edited result.");
  });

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
    const funcs = getExportedFuncs(sourceFile);
    expect(
      funcs.map(({ name, node }) => getUsageExample(name, node)),
    ).toEqual([
      "first(arg1, count, ...items);",
      "third(options);",
      "second();",
    ]);

    const { name, node } = funcs[0];
    const md = renderPropsSection(
      metaToPropTable({
        name,
        arguments: getArguments(node),
        return: "void",
        example: getUsageExample(name, node),
      }),
    );
    expect(md).toContain(
      "### Usage example\n\n```ts\nfirst(arg1, count, ...items);\n```",
    );
    expect(md.indexOf("<!-- /id:propsTable -->")).toBeLessThan(
      md.indexOf("### Usage example"),
    );
  });

  it("uses JSDoc examples or annotates input, default, async, and result details", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "examples.ts",
      `
      /**
       * Reads a value.
       * @param id The record identifier.
       * @example <caption>Read one record</caption>
       * const record = await read("sample");
       * @example
       * ~~~ts
       * await read("other");
       * ~~~
       */
      export async function read(id: string): Promise<string> { return id; }
      export async function load(id: string, count = 2, ...tags: string[]): Promise<number> { return count; }
      export function result(result: string): string { return result; }
      export function echo<T>(value: T): T { return value; }
      export function later(): Promise<string> { return Promise.resolve("done"); }
      export class Service {
        async save(): Promise<void> {}
      }
    `,
    );
    const funcs = getExportedFuncs(sourceFile);
    const detailed = funcs.map(({ name, node }) => getDetailedUsageExample(name, node));
    expect(detailed[0]).toContain("Read one record\n\n```ts\nconst record = await read(\"sample\");\n```");
    expect(detailed[0]).toContain("~~~ts\nawait read(\"other\");\n~~~");
    expect(detailed[1]).not.toContain("// id:");
    expect(detailed[1]).not.toContain("// count:");
    expect(detailed[1]).not.toContain("// tags:");
    expect(detailed[1]).toContain("const result = await load(id, count, ...tags);");
    expect(detailed[1]).toContain("// result: number");
    expect(detailed[2]).toContain("const result_ = result(result);");
    expect(detailed[3]).toContain("const result = echo(value);");
    expect(detailed[3]).toContain("// result: T");
    expect(detailed[4]).toContain("const result = await later();");
    expect(detailed[5]).toContain("// Replace `instance` with an existing class instance.");
    expect(detailed[5]).toContain("await instance.save();");
    expect(detailed[5]).not.toContain("const result");
  });

  it("omits return details for functions that do not return a value", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "/project/src/return-values.ts",
      `
      export function noResult(): void {}
      export async function noAsyncResult(): Promise<void> {}
      export function withResult(): string { return "value"; }
    `,
    );
    sourceFile.saveSync();
    mocks.project = project;

    const tables = parseFile("/project/src/return-values.ts")!.map(
      metaToPropTable,
    );
    const noResult = renderPropsSection(tables[0]);
    const noAsyncResult = renderPropsSection(tables[1]);
    const withResult = renderPropsSection(tables[2]);

    expect(noResult).not.toContain("<!-- id:function-returnDetails -->");
    expect(noResult).not.toContain("### Bugs");
    expect(noAsyncResult).not.toContain("<!-- id:function-returnDetails -->");
    expect(withResult).toContain("<!-- id:function-returnDetails -->");
  });

  it("generates JSX component usage and a schematic of returned components", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(
      "/project/src/Panel.tsx",
      `
      interface PanelProps { items: string[]; }
      export function Panel({ items }: PanelProps) {
        function unused() { return <Unrelated />; }
        return (
          <Shell>
            <section>
              {items.map(item => <Row key={item}><Icons.Arrow /></Row>)}
              {items.length > 0 && <Footer />}
            </section>
          </Shell>
        );
      }
      export const Empty = () => <div />;
      export const Conditional = ({ active }: { active: boolean }) =>
        active ? <Shell><Row /></Shell> : <Fallback />;
      export function Wrapped() {
        return (((<Shell><Row /></Shell> as JSX.Element)!) satisfies JSX.Element);
      }
      export function renderItem() { return <Row />; }
      export function Pair(first: string, second: string) { return <Row />; }
      export function UppercaseHelper() { return wrap(<Row />); }
      /** @example const custom = <Documented />; */
      export function Documented() { return <Row />; }
    `,
    );
    sourceFile.saveSync();
    mocks.project = project;

    const tables = parseFile("/project/src/Panel.tsx")!.map(metaToPropTable);
    const panel = renderPropsSection(tables.find((table) => table.name === "Panel")!);
    expect(panel).not.toContain("// arg1:");
    expect(panel).toContain("```tsx\n");
    expect(panel).toContain("<Panel items={items} />;");
    expect(panel).not.toContain("Panel(arg1)");
    expect(panel).toContain(
      "```text\n<Shell>\n  <Row>\n    <Icons.Arrow />\n  </Row>\n  <Footer />\n</Shell>\n```",
    );
    expect(panel).not.toContain("<section>");
    expect(panel).not.toContain("<Unrelated");

    const empty = renderPropsSection(tables.find((table) => table.name === "Empty")!);
    expect(empty).toContain("<Empty />;");
    expect(empty).not.toContain("Returned component structure");
    const conditional = renderPropsSection(tables.find((table) => table.name === "Conditional")!);
    expect(conditional).toContain("<Conditional active={active} />;");
    expect(conditional).toContain("<Shell>\n  <Row />\n</Shell>\n<Fallback />");
    expect(renderPropsSection(tables.find((table) => table.name === "Wrapped")!))
      .toContain("<Shell>\n  <Row />\n</Shell>");
    expect(renderPropsSection(tables.find((table) => table.name === "renderItem")!))
      .toContain("renderItem();");
    expect(renderPropsSection(tables.find((table) => table.name === "Pair")!))
      .toContain("Pair(first, second);");
    expect(renderPropsSection(tables.find((table) => table.name === "UppercaseHelper")!))
      .toContain("UppercaseHelper();");
    const documented = renderPropsSection(tables.find((table) => table.name === "Documented")!);
    expect(documented).toContain("const custom = <Documented />;");
    expect(documented).not.toContain("Returned component structure");

    const previous = renderPropsSection(
      metaToPropTable({
        name: "Panel",
        arguments: [],
        return: "JSX.Element",
        exampleMD: "### Usage example\n\n```ts\nconst result = Panel(arg1);\n```",
      }),
    );
    const refreshed = mergePropDescriptions(
      tables,
      extractExistingPropDescriptions(previous),
      previous,
    );
    expect(renderPropsSection(refreshed.find((table) => table.name === "Panel")!))
      .toContain("<Panel items={items} />;");
    const edited = panel.replace("<Panel items={items} />;", "<Panel items={[]} />;");
    const merged = mergePropDescriptions(
      tables,
      extractExistingPropDescriptions(edited),
      edited,
    );
    expect(renderPropsSection(merged.find((table) => table.name === "Panel")!))
      .toContain("<Panel items={[]} />;");
  });

  it("uses explicit props and component structures for Next.js and React Native", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const next = project.createSourceFile("/project/src/app/page.tsx", `
      export default async function ({ params, searchParams }: {
        params: Promise<{ id: string }>;
        searchParams?: Promise<{ query: string }>;
      }) {
        return <main><Link /><PageContent /></main>;
      }
    `);
    const native = project.createSourceFile("/project/src/mobile/Profile.tsx", `
      import { View, Text, Pressable } from "react-native";
      interface Props { name: string; onPress?: () => void; }
      export const Profile = ({ name: label, onPress }: Props) =>
        <View><Text>{label}</Text><Pressable onPress={onPress} /></View>;
    `);
    const page = getExportedFuncs(next)[0];
    const nextExample = getDetailedUsageExample(page.name, page.node);
    expect(nextExample).toContain("<Page params={params} searchParams={searchParams} />;");
    expect(nextExample).toContain("```text\n<Link />\n<PageContent />\n```");
    const profile = getExportedFuncs(native)[0];
    const nativeExample = getDetailedUsageExample(profile.name, profile.node);
    expect(nativeExample).toContain("<Profile name={name} onPress={onPress} />;");
    expect(nativeExample).toContain("```text\n<View>\n  <Text />\n  <Pressable />\n</View>\n```");
  });

  it("handles named props, unusual keys, and unknown prop shapes", () => {
    const project = new Project({ useInMemoryFileSystem: true });
    const file = project.createSourceFile("/project/src/Card.tsx", `
      interface Props { title: string; type?: string; "aria-label": string; default: number; "display name": string; }
      export const Card = (props: Props) => <Shell />;
      export const Unknown = (props: any) => <Shell />;
      export const Extra = (props: { title: string; [key: string]: unknown }) => <Shell />;
      export const Rest = ({ title, ...rest }: any) => <Shell />;
      export const Scalar = (value: string) => <Shell />;
    `);
    const examples = getExportedFuncs(file).map(({ name, node }) => getDetailedUsageExample(name, node));
    expect(examples[0]).toContain('<Card title={title} type={type} aria-label={props["aria-label"]} default={props["default"]} {...{ "display name": props["display name"] }} />;');
    expect(examples[1]).toContain("<Unknown {...props} />;");
    expect(examples[2]).toContain("<Extra {...props} title={title} />;");
    expect(examples[3]).toContain("<Rest {...arg1} title={title} />;");
    expect(examples[4]).toContain("<Scalar {...value} />;");
    const jsx = examples[0].match(/```tsx\n([\s\S]*?)\n```/)?.[1];
    expect(jsx).toBeDefined();
    const generated = project.createSourceFile("generated.tsx", jsx!);
    expect(project.getProgram().getSyntacticDiagnostics(generated)).toEqual([]);
  });

  it("refreshes untouched examples without overwriting edits", () => {
    const table = (exampleMD: string) =>
      metaToPropTable({
        name: "run",
        arguments: [],
        return: "number",
        example: "run();",
        exampleMD,
      });
    const initial = table("### Usage example\n\n```ts\nconst result = run();\n```");
    const merge = (previous: string, next: ReturnType<typeof table>) =>
      renderPropsSection(
        mergePropDescriptions([next], extractExistingPropDescriptions(previous), previous)[0],
      );
    const generated = renderPropsSection(initial);
    const next = table("### Usage example\n\n```ts\nconst result = run(1);\n```");
    expect(merge(generated, next)).toContain("const result = run(1);");
    const edited = generated.replace("const result = run();", "run('custom');");
    const preserved = merge(edited, next);
    expect(preserved).toContain("run('custom');");
    expect(merge(preserved, table("### Usage example\n\n```ts\nrun(2);\n```"))).toContain("run('custom');");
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
      "# first",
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
      "# second",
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
      sections[0].indexOf("## Arguments"),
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
    expect(sections[0]).not.toContain("\n- Parameter docs stay with the argument.");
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
