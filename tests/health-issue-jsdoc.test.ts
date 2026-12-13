import { Project } from "ts-morph";
import { describe, expect, it } from "vitest";
import type { DocumentationFindingTarget } from "../src/fileSync/markdown/documentationHealth";
import { getExportedFunctions, getFunctionJsDocs } from "../src/fileSync/tsParsing/functionDeclarations";
import { resolveJsDocFindingEdit } from "../src/fileSync/tsParsing/healthIssueJsDoc";
import { getParameterDescriptionChecks, hasReturnDescription } from "../src/fileSync/tsParsing/jsDocHealth";

type JsDocTarget = Extract<DocumentationFindingTarget, { kind: "jsdoc" }>;

function sourceFile(content: string) {
  return new Project({ useInMemoryFileSystem: true }).createSourceFile("file.ts", content);
}

function edit(
  content: string,
  field: "description" | "return" | "parameter",
  value: string,
  parameterName = "value",
) {
  const file = sourceFile(content);
  const { name, node } = getExportedFunctions(file, true)[0];
  const target: JsDocTarget = field === "parameter"
    ? { kind: "jsdoc", functionName: name, sourceOffset: node.getStart(), field, parameterName }
    : { kind: "jsdoc", functionName: name, sourceOffset: node.getStart(), field };
  const resolved = resolveJsDocFindingEdit(file, content, target);
  expect(resolved.initialContent).toBe("");
  return content.slice(0, resolved.start) + resolved.formatReplacement(value) + content.slice(resolved.end);
}

describe("JSDoc health issue edits", () => {
  it("adds a missing comment to an indented method using the original line endings", () => {
    const input = "export class Service {\r\n\tpublic run(value: string): void {}\r\n}";
    const result = edit(input, "description", "Runs the task.\nMore detail.");
    expect(result).toBe("export class Service {\r\n\t/**\r\n\t * Runs the task.\r\n\t * More detail.\r\n\t */\r\n\tpublic run(value: string): void {}\r\n}");
    const node = getExportedFunctions(sourceFile(result))[0].node;
    expect(getFunctionJsDocs(node)[0].getDescription().trim()).toBe("Runs the task.\r\nMore detail.");
  });

  it("inserts a description before inline tags without altering them", () => {
    const input = "/** @param value Input. */\nexport function run(value: string): void {}";
    const result = edit(input, "description", "Runs.");
    expect(result).toBe("/** Runs.\n * @param value Input. */\nexport function run(value: string): void {}");
    const node = getExportedFunctions(sourceFile(result))[0].node;
    expect(getFunctionJsDocs(node)[0].getDescription().trim()).toBe("Runs.");
    expect(getParameterDescriptionChecks(node)[0].passed).toBe(true);
    const compact = edit("/**@param value Input. */\nexport function run(value: string): void {}", "description", "Runs.");
    const compactNode = getExportedFunctions(sourceFile(compact))[0].node;
    expect(getFunctionJsDocs(compactNode)[0].getDescription().trim()).toBe("Runs.");
    expect(getParameterDescriptionChecks(compactNode)[0].passed).toBe(true);
  });

  it("adds a missing tag when no comment exists", () => {
    const input = "export function run(value: string): void {}";
    const result = edit(input, "parameter", "Input.");
    expect(result).toBe("/**\n * @param value Input.\n */\n" + input);
    expect(getParameterDescriptionChecks(getExportedFunctions(sourceFile(result))[0].node)[0].passed).toBe(true);
  });

  it.each([
    "export const run = (value: string) => value;",
    "export class Service {\n  run = (value: string) => value;\n}",
  ])("attaches comments to function-valued declarations", (input) => {
    const result = edit(input, "description", "Runs.");
    const node = getExportedFunctions(sourceFile(result))[0].node;
    expect(getFunctionJsDocs(node)[0].getDescription().trim()).toBe("Runs.");
  });

  it("preserves optional parameter types, defaults, separators and other tags", () => {
    const input = [
      "/**",
      " * Runs.",
      " * @param {string} [value=hello] -",
      " * @returns {number}",
      " * @throws An error.",
      " */",
      "export function run(value = 'hello'): number { return 1; }",
    ].join("\r\n");
    const result = edit(input, "parameter", "Input value.\nAdditional detail.");
    expect(result).toBe(input.replace("[value=hello] -", "[value=hello] - Input value.\r\n * Additional detail."));
    const node = getExportedFunctions(sourceFile(result))[0].node;
    expect(getParameterDescriptionChecks(node)[0].passed).toBe(true);
    expect(getFunctionJsDocs(node)[0].getTags().map((tag) => tag.getTagName())).toEqual(["param", "returns", "throws"]);
  });

  it("handles bracketed destructured names and missing parameter tags", () => {
    const input = [
      "/** Runs.",
      " * @param options Options.",
      ' * @param options["display name"]',
      " */",
      'export function run({ "display name": value, other }: any): void {}',
    ].join("\n");
    const result = edit(input, "parameter", "The display name.", 'options["display name"]');
    expect(result).toBe(input.replace('options["display name"]\n', 'options["display name"] The display name.\n'));
    const missing = edit(result, "parameter", "Other value.", "options.other");
    expect(missing).toContain(" * @param options.other Other value.\n */");
    const node = getExportedFunctions(sourceFile(missing))[0].node;
    expect(getParameterDescriptionChecks(node).every((check) => check.passed)).toBe(true);
  });

  it("adds or completes return tags while preserving existing comments", () => {
    const input = "/** Runs.\n * @return {number} -\n * @throws Failure.\n */\nexport function run(): number { return 1; }";
    const result = edit(input, "return", "The result.");
    expect(result).toBe(input.replace("@return {number} -", "@return {number} - The result."));
    expect(hasReturnDescription(getExportedFunctions(sourceFile(result))[0].node)).toBe(true);
    const missing = edit("/** Runs. */\nexport function run(): number { return 1; }", "return", "The result.");
    expect(missing).toBe("/** Runs. \n * @returns The result.\n */\nexport function run(): number { return 1; }");
    expect(hasReturnDescription(getExportedFunctions(sourceFile(missing))[0].node)).toBe(true);
  });

  it("attaches new comments to grouped declarations", () => {
    const input = "export const first = () => 1, second = () => 2;";
    const file = sourceFile(input);
    const { node, name } = getExportedFunctions(file)[1];
    const range = resolveJsDocFindingEdit(file, input, {
      kind: "jsdoc", functionName: name, sourceOffset: node.getStart(), field: "description",
    });
    const result = input.slice(0, range.start) + range.formatReplacement("Second.") + input.slice(range.end);
    const functions = getExportedFunctions(sourceFile(result));
    expect(getFunctionJsDocs(functions[0].node)).toHaveLength(0);
    expect(getFunctionJsDocs(functions[1].node)[0].getDescription().trim()).toBe("Second.");
    const first = edit(input, "description", "First.");
    const firstFunctions = getExportedFunctions(sourceFile(first));
    expect(getFunctionJsDocs(firstFunctions[0].node)[0].getDescription().trim()).toBe("First.");
    expect(getFunctionJsDocs(firstFunctions[1].node)).toHaveLength(0);
  });

  it("rejects stale targets, duplicate tags and unsafe replacement text", () => {
    const input = "/** Runs.\n * @param value\n * @param value\n */\nexport function run(value: string): void {}";
    const file = sourceFile(input);
    const { node } = getExportedFunctions(file)[0];
    const target = { kind: "jsdoc", functionName: "run", sourceOffset: node.getStart(), field: "parameter", parameterName: "value" } as const;
    expect(() => resolveJsDocFindingEdit(file, input, target)).toThrow("ambiguous");
    expect(() => resolveJsDocFindingEdit(file, input + " ", target)).toThrow("changed");
    expect(() => resolveJsDocFindingEdit(file, input, { ...target, sourceOffset: 0 })).toThrow("changed");
    expect(() => edit("/** */\nexport function run(): void {}", "description", "*/\nmalicious")).toThrow("cannot be safely");
    expect(() => edit("/** */\nexport function run(): void {}", "description", "Text.\n@returns injected")).toThrow("cannot be safely");
    expect(() => edit("/** */\nexport function run(): void {}", "description", "Text.\u2028@returns injected")).toThrow("cannot be safely");
    expect(() => edit("/** */\nexport function run(): void {}", "description", "  ")).toThrow("Enter a JSDoc");
  });
});
