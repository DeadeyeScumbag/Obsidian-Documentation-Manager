import { describe, expect, it, vi } from "vitest";
import { FunctionDeclaration, Project } from "ts-morph";

vi.mock("../src/config", () => ({}));
vi.mock("../src/fileSync/paths", () => ({}));

import { getMissingJsDocInsertions } from "../src/commands/jsDocGenerator";
import { getFunctionDetails } from "../src/fileSync/tsParsing/functions";
import { isFunctionDetailComplete } from "../src/fileSync/markdown/functionDetails";

function applyInsertions(
  source: string,
  insertions: ReturnType<typeof getMissingJsDocInsertions>,
): string {
  return [...insertions]
    .sort((left, right) => right.position - left.position)
    .reduce(
      (result, insertion) =>
        result.slice(0, insertion.position) +
        insertion.text +
        result.slice(insertion.position),
      source,
    );
}

describe("JSDoc generator", () => {
  it("does not resolve return types when return documentation already exists", () => {
    const resolveReturnType = vi.spyOn(FunctionDeclaration.prototype, "getReturnType");
    try {
      const source = "/** @returns Existing description. */\nexport function run(value: string) { return value; }";
      const insertions = getMissingJsDocInsertions(source);
      expect(insertions[0].text).toContain("@param value");
      expect(resolveReturnType).not.toHaveBeenCalled();
    } finally {
      resolveReturnType.mockRestore();
    }
  });

  it("analyzes new content at the same path without retaining earlier files", () => {
    getMissingJsDocInsertions("export function first(value: string) { return value; }", "same.ts");
    const insertions = getMissingJsDocInsertions("export function second(count: number) { return count; }", "same.ts");
    expect(insertions).toHaveLength(1);
    expect(insertions[0].text).toContain("@param count");
    expect(insertions[0].text).not.toContain("@param value");
  });

  it("adds parameter and return tags to undocumented functions and methods", () => {
    const source = [
      "export function add(left: number, right: number): number {",
      "  return left + right;",
      "}",
      "class Calculator {",
      "  multiply(value: number): number { return value * 2; }",
      "}",
    ].join("\n");

    const result = applyInsertions(source, getMissingJsDocInsertions(source));

    expect(result).toContain(
      "/**\n *\n * @param left\n * @param right\n * @returns\n * @environment\n */\nexport function add",
    );
    expect(result).toContain(
      "class Calculator {\n  /**\n   *\n   * @param value\n   * @returns\n   * @environment\n   */\n  multiply",
    );
  });

  it("completes existing JSDoc without replacing descriptions and supports arrow functions", () => {
    const source = [
      "/** Existing documentation. */",
      "export function documented(value: string): void {}",
      "export const undocumented = (value: string) => value.trim();",
    ].join("\n");

    const insertions = getMissingJsDocInsertions(source);
    const result = applyInsertions(source, insertions);

    expect(insertions).toHaveLength(2);
    expect(result).toContain(
      "/**\n *\n * @param value\n * @returns\n * @environment\n */\nexport const undocumented",
    );
    expect(result.match(/Existing documentation/g)).toHaveLength(1);
    expect(result).toContain("@param value\n * @environment\n */\nexport function documented");
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("preserves CRLF line endings", () => {
    const source = "function run(): void {}\r\n";
    const result = applyInsertions(source, getMissingJsDocInsertions(source));

    expect(result).toBe("/**\r\n *\r\n * @environment\r\n */\r\nfunction run(): void {}\r\n");
  });

  it("documents function variables declared together without changing their declarations", () => {
    const source = "export const first = (value: number) => value, second = (name: string) => name;";
    const result = applyInsertions(source, getMissingJsDocInsertions(source));

    expect(result).toContain("@param value");
    expect(result).toContain("@param name");
    expect(result.replace(/\/\*\*[\s\S]*?\*\/\s*/g, "").replace(/\n/g, "")).toBe(source);
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("documents function-valued class properties", () => {
    const source = "export class Service {\n  run = (value: string) => value;\n}";
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result).toContain("@param value\n   * @returns\n   * @environment\n   */\n  run =");
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("documents nested object and array destructuring using source property names", () => {
    const source = `export function read(
      { user: { name: alias = "Guest" }, active = true, ...rest }: any,
      [first, , { value }, ...remaining]: any[],
      ...items: string[]
    ) { return alias; }`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source, "source.ts", false));
    for (const name of ["param1", "param1.user", "param1.user.name", "param1.active",
      "param2", "param2[0]", "param2[2]", "param2[2].value", "param2[3]", "items"]) {
      expect(result).toContain(`@param ${name}\n`);
    }
    expect(result).not.toContain("@param param1.alias");
    expect(result).not.toContain("@param param1.rest");
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("reuses existing destructured names and preserves optional, typed and return tags", () => {
    const source = `/**
 * Read the user's name.
 * @param {object} [options={}] Existing options description.
 * @param options.user User description.
 * @param options.user.name Name description.
 * @return Existing return description.
 */
export function read({ user: { name }, enabled = true }: any = {}) { return name; }`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result).toContain("@param options.enabled");
    expect(result).not.toContain("@param param1");
    expect(result).not.toContain("@returns");
    expect(result).toContain("* @param options.user.name Name description.");
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("does not duplicate parameter tags nested under a typed parent tag", () => {
    const source = `/**
 * Read options.
 * @param {object} options Options.
 * @param options.value Value.
 * @environment Requires an initialized store.
 */
export function read({ value }: { value: string }): void {}`;
    expect(getMissingJsDocInsertions(source)).toEqual([]);
  });

  it("only generates exported API documentation when requested", () => {
    const source = `function internal() {}
export function run(this: object, param2: string, { value }: any) {}
class Hidden { method() {} }
export class Visible { method() {} private hidden() {} }
const exportedLater = (value: number) => value;
export { exportedLater };`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source, "source.ts", false));
    expect(result).toContain("@param param2_.value");
    expect(result).not.toContain("@param this");
    expect(result).toContain("@param value");
    expect(getMissingJsDocInsertions(result, "source.ts", false)).toEqual([]);
    expect(getMissingJsDocInsertions(result)).toHaveLength(3);
  });

  it("preserves quoted property paths and recovers a missing destructured parent tag", () => {
    const source = `/**
 * @param options["display name"] Display name.
 */
export function read({ "display name": label, ["other-key"]: other }: any) { return label; }`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result).toContain("@param options\n");
    expect(result).toContain('@param options["other-key"]');
    expect(result.match(/@param options\["display name"\]/g)).toHaveLength(1);
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("documents overloads as well as their implementation", () => {
    const source = `export function read(value: string): string;
export function read(value: number): number;
export function read(value: string | number) { return value; }`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result.match(/@param value/g)).toHaveLength(3);
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("adds reviewable hints only for imports and runtime references used by the function", () => {
    const source = `import * as vscode from "vscode";
import { readFile as read } from "node:fs";
import type { Stats } from "node:fs";
import unused from "unused";
export function run() {
  vscode.window.showInformationMessage("ready");
  read("file", () => {});
  return window.location.href;
}
export function local(window: { location: string }) {
  return window.location;
}`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result).toContain(
      "@environment Needs review. Observed imports: `vscode`, `node:fs`. Observed runtime references: `window`.",
    );
    expect(result).not.toContain("`unused`");
    expect(result).toContain("@environment\n */\nexport function local");
    expect(getMissingJsDocInsertions(result)).toEqual([]);

    const project = new Project({ useInMemoryFileSystem: true });
    const fn = project.createSourceFile("example.ts", result).getFunctionOrThrow("run");
    const environment = getFunctionDetails(fn).environment;
    expect(environment).toContain("Observed imports:");
    expect(isFunctionDetailComplete(environment)).toBe(false);
  });

  it("preserves existing environment tags, including empty tags", () => {
    const source = `/** @environment Requires an initialized store. */
export function first() { return window.location; }
/** @environment */
export function second() { return document.title; }`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result.match(/@environment/g)).toHaveLength(2);
    expect(result).toContain("@environment Requires an initialized store.");
    expect(result).not.toContain("Observed runtime references:");
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });

  it("reports literal require and dynamic imports, but not shadowed require calls", () => {
    const source = `export async function load() {
  const fs = require("node:fs");
  return import("react");
}
export function local(require: (name: string) => unknown) {
  return require("not-a-module");
}`;
    const result = applyInsertions(source, getMissingJsDocInsertions(source));
    expect(result).toContain("@environment Needs review. Observed imports: `node:fs`, `react`.");
    expect(result).toContain("@environment\n */\nexport function local");
    expect(getMissingJsDocInsertions(result)).toEqual([]);
  });
});
