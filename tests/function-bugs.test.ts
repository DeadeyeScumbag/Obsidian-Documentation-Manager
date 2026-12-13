import { Project, ts } from "ts-morph";
import { describe, expect, it } from "vitest";
import { analyzeFunctionBugs } from "../src/fileSync/tsParsing/functionBugs";
import type { FunctionBugGraph } from "../src/fileSync/tsParsing/functionBugs";

function project(files: Record<string, string>) {
  const result = new Project({
    useInMemoryFileSystem: true,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      moduleResolution: ts.ModuleResolutionKind.NodeJs,
    },
  });
  for (const [name, content] of Object.entries(files))
    result.createSourceFile(`/project/${name}`, content);
  return result;
}

function section(graph: FunctionBugGraph, name: string) {
  const result = graph.functions.find((fn) => fn.functionName === name);
  expect(result).toBeDefined();
  return result!;
}

function bug(description: string, functionName: string, file = "main.ts") {
  return { description, origin: { sourcePath: `/project/${file}`, functionName } };
}

describe("function bug graph", () => {
  it("separates own bugs from same-file calls and normalizes JSDoc descriptions", () => {
    const file = project({
      "main.ts": `
        /** @bug Caller issue */
        export function caller() { internal(); }
        /**
         * @bug Broken
         * across lines.
         * @bug {@link https://example.com/issue} fails
         * @bug
         */
        function internal() {}
        /** @bug Not a function */
        const value = 1;
        function clean() {}
      `,
    }).getSourceFileOrThrow("/project/main.ts");
    const original = file.getFullText();
    const graph = analyzeFunctionBugs(file);
    expect(section(graph, "caller")).toEqual({
      sourcePath: "/project/main.ts",
      functionName: "caller",
      ownBugs: ["Caller issue"],
      directCalls: [{ sourcePath: "/project/main.ts", functionName: "internal" }],
      calledBugs: [
        bug("Broken across lines.", "internal"),
        bug("{@link https://example.com/issue} fails", "internal"),
        bug("Needs description.", "internal"),
      ],
      dependencySourcePaths: [],
    });
    expect(section(graph, "clean").ownBugs).toEqual([]);
    expect(graph.functions.map((fn) => fn.functionName))
      .toEqual(["caller", "internal", "clean"]);
    expect(graph.dependencySourcePaths).toEqual([]);
    expect(file.getFullText()).toBe(original);
    expect(analyzeFunctionBugs(file)).toEqual(graph);
  });

  it("follows imported, re-exported and local aliases across transitive calls", () => {
    const files = project({
      "main.ts": `
        import { forwarded as renamed } from "./barrel";
        import * as library from "./middle";
        import defaultCall from "./leaf";
        const alias = renamed;
        export function main() { alias(); library.middle(); defaultCall(); }
      `,
      "barrel.ts": `export { middle as forwarded } from "./middle";`,
      "middle.ts": `
        import { leaf as run } from "./leaf";
        import { clean } from "./clean";
        /** @bug Middle issue */
        export const middle = () => { run(); clean(); };
      `,
      "leaf.ts": `
        /** @bug Leaf issue */
        export function leaf() {}
        export default leaf;
      `,
      "clean.ts": `export function clean() {}`,
    });
    const graph = analyzeFunctionBugs(files.getSourceFileOrThrow("/project/main.ts"));
    expect(section(graph, "main").directCalls).toEqual([
      { sourcePath: "/project/middle.ts", functionName: "middle" },
      { sourcePath: "/project/leaf.ts", functionName: "leaf" },
    ]);
    expect(section(graph, "main").calledBugs).toEqual([
      bug("Middle issue", "middle", "middle.ts"),
      bug("Leaf issue", "leaf", "leaf.ts"),
    ]);
    expect(section(graph, "main").dependencySourcePaths)
      .toEqual(["/project/clean.ts", "/project/leaf.ts", "/project/middle.ts"]);
    expect(graph.dependencySourcePaths)
      .toEqual(["/project/clean.ts", "/project/leaf.ts", "/project/middle.ts"]);
  });

  it.each([
    "(((leaf as typeof leaf)!) satisfies typeof leaf)",
    "(<typeof leaf>leaf)",
  ])("follows function aliases through TypeScript expression wrappers", (expression) => {
    const file = project({
      "main.ts": `
        /** @bug Wrapped issue */
        function leaf() {}
        const alias = ${expression};
        export function entry() { alias(); }
      `,
    }).getSourceFileOrThrow("/project/main.ts");
    expect(section(analyzeFunctionBugs(file), "entry").calledBugs)
      .toEqual([bug("Wrapped issue", "leaf")]);
  });

  it("terminates cross-file cycles without duplicating or inheriting its own bugs", () => {
    const files = project({
      "main.ts": `
        import { other } from "./other";
        /** @bug First issue */
        export function first() { other(); first(); }
        export function entry() { first(); }
      `,
      "other.ts": `
        import { first } from "./main";
        /** @bug Second issue */
        export function other() { first(); }
      `,
    });
    const graph = analyzeFunctionBugs(files.getSourceFileOrThrow("/project/main.ts"));
    expect(section(graph, "first").ownBugs).toEqual(["First issue"]);
    expect(section(graph, "first").calledBugs)
      .toEqual([bug("Second issue", "other", "other.ts")]);
    expect(section(graph, "entry").calledBugs).toEqual([
      bug("First issue", "first"),
      bug("Second issue", "other", "other.ts"),
    ]);
  });

  it("deduplicates repeated calls and diamond paths but preserves distinct origins", () => {
    const file = project({
      "main.ts": `
        function entry() { left(); right(); left(); }
        function left() { shared(); shared(); }
        function right() { shared(); distinct(); }
        /**
         * @bug Same issue
         * @bug Same issue
         */
        function shared() {}
        /** @bug Same issue */
        const distinct = function () {};
      `,
    }).getSourceFileOrThrow("/project/main.ts");
    const graph = analyzeFunctionBugs(file);
    expect(section(graph, "entry").directCalls).toHaveLength(2);
    expect(section(graph, "entry").calledBugs).toEqual([
      bug("Same issue", "shared"),
      bug("Same issue", "distinct"),
    ]);
    expect(section(graph, "shared").ownBugs).toEqual(["Same issue"]);
  });

  it("omits excluded bug origins while following their linkable dependencies", () => {
    const files = project({
      "main.ts": `
        import { hidden } from "./hidden";
        function entry() { hidden(); }
      `,
      "hidden.ts": `
        import { visible } from "./visible";
        /** @bug Hidden issue */
        export function hidden() { visible(); }
      `,
      "visible.ts": `
        /** @bug Visible issue */
        export function visible() {}
      `,
    });
    const file = files.getSourceFileOrThrow("/project/main.ts");
    const graph = analyzeFunctionBugs(file, {
      isLinkable: (target, node) =>
        target.functionName !== "hidden" && node.getSourceFile() !== file,
    });
    expect(section(graph, "entry").calledBugs)
      .toEqual([bug("Visible issue", "visible", "visible.ts")]);
    expect(graph.dependencySourcePaths)
      .toEqual(["/project/hidden.ts", "/project/visible.ts"]);
    const excluded = analyzeFunctionBugs(file, { isLinkable: () => false });
    expect(section(excluded, "entry").calledBugs).toEqual([]);
    expect(excluded.dependencySourcePaths).toEqual(graph.dependencySourcePaths);
  });

  it("resolves instance, static, inherited and function-valued methods across files", () => {
    const files = project({
      "main.ts": `
        import { Service } from "./service";
        class Child extends Service {}
        const service = new Child();
        const alias = service.run;
        function entry() { service.run(); alias(); Service.start(); service["arrow"](); }
      `,
      "service.ts": `
        export class Service {
          /** @bug Run issue */
          run() { this.arrow(); }
          /** @bug Arrow issue */
          arrow = () => {};
          /** @bug Start issue */
          static start() {}
        }
      `,
    });
    const graph = analyzeFunctionBugs(files.getSourceFileOrThrow("/project/main.ts"));
    expect(section(graph, "entry").calledBugs).toEqual([
      bug("Run issue", "Service.run", "service.ts"),
      bug("Start issue", "Service.start", "service.ts"),
      bug("Arrow issue", "Service.arrow", "service.ts"),
    ]);
    expect(graph.dependencySourcePaths).toEqual(["/project/service.ts"]);
  });

  it("does not count nested functions, callbacks or local methods as outer calls", () => {
    const file = project({
      "main.ts": `
        /** @bug Leaf issue */
        function leaf() {}
        function outer() {
          function nested() { leaf(); }
          const arrow = () => leaf();
          const expression = function () { leaf(); };
          const object = { method() { leaf(); }, get value() { leaf(); return 1; } };
          class Local { constructor() { leaf(); } method() { leaf(); } }
          nested();
          [1].map(() => leaf());
        }
        class Service {
          outer() { const nested = () => leaf(); }
          direct() { leaf(); }
        }
        function withDefault(value = leaf()) {}
      `,
    }).getSourceFileOrThrow("/project/main.ts");
    const graph = analyzeFunctionBugs(file);
    expect(section(graph, "outer").calledBugs).toEqual([]);
    expect(section(graph, "outer").directCalls).toEqual([]);
    expect(section(graph, "Service.outer").calledBugs).toEqual([]);
    expect(section(graph, "Service.direct").calledBugs)
      .toEqual([bug("Leaf issue", "leaf")]);
    expect(section(graph, "withDefault").calledBugs)
      .toEqual([bug("Leaf issue", "leaf")]);
  });

  it("uses declaration identity rather than matching call names and handles overloads", () => {
    const file = project({
      "main.ts": `
        /** @bug Real issue */
        function target() {}
        function shadowed(target: () => void) { target(); missing(); }
        function overloaded(value: string): void;
        /** @bug Overload issue */
        function overloaded(value: string | number) { target(); }
        function entry() { overloaded("value"); }
      `,
    }).getSourceFileOrThrow("/project/main.ts");
    const graph = analyzeFunctionBugs(file);
    expect(section(graph, "shadowed").calledBugs).toEqual([]);
    expect(section(graph, "entry").calledBugs).toEqual([
      bug("Overload issue", "overloaded"),
      bug("Real issue", "target"),
    ]);
  });
});
