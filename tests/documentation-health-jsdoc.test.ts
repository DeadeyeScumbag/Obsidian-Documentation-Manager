import { Project } from "ts-morph";
import { describe, expect, it, vi } from "vitest";
import type { Memento } from "vscode";

const mocks = vi.hoisted(() => ({
  sourceFile: undefined as import("ts-morph").SourceFile | undefined,
  getSourceFile: vi.fn(),
  findFiles: vi.fn(),
  readFile: vi.fn(),
  stat: vi.fn(),
  showQuickPick: vi.fn(),
}));

vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  RelativePattern: class {
    constructor(public base: { fsPath: string }, public pattern: string) {}
  },
  workspace: { findFiles: mocks.findFiles },
  window: {
    withProgress: (_options: unknown, callback: () => Promise<void>) => callback(),
    showQuickPick: mocks.showQuickPick,
  },
  ProgressLocation: { Notification: 1 },
}));
vi.mock("node:fs/promises", () => ({
  default: { readFile: mocks.readFile, stat: mocks.stat },
}));
vi.mock("../src/config", () => ({
  INCLUDE_NON_EXPORTED_FUNCS: false,
  getWatcherConfig: () => ({
    projectRoot: "/workspace",
    docRoot: "docs",
    srcRoots: ["src"],
    ignoredDirectories: [],
    ignoredFiles: [],
    ignoreFileExtensions: [],
    sourceFileExtensions: [".ts"],
  }),
}));
vi.mock("../src/fileSync/markdown/obsidianLinkUpdates", () => ({
  findVaultRoot: async () => undefined,
}));
vi.mock("../src/fileSync/tsParsing", async () => {
  const funcs = await import("../src/fileSync/tsParsing/functions");
  return {
    getSourceFile: mocks.getSourceFile,
    getExportedFuncs: funcs.getExportedFuncs,
    getFuncDescription: funcs.getFuncDescription,
  };
});

import {
  auditCurrentDoc,
  auditDoc,
  ProjectHealthCache,
} from "../src/commands/documentationHealth";
import { getFindings } from "../src/commands/documentHealthAudit";

function audit(source: string, md: string | null = "# Document") {
  const project = new Project({ useInMemoryFileSystem: true });
  mocks.sourceFile = project.createSourceFile("/workspace/src/file.ts", source);
  mocks.getSourceFile.mockReturnValue(mocks.sourceFile);
  return auditCurrentDoc(
    "/workspace/src/file.ts",
    "/workspace/docs/file.md",
    md ?? undefined,
    "/workspace/docs",
    [],
    [],
  );
}

describe("JSDoc description health", () => {
  it.each([false, true])(
    "updates changed source findings without changing the full result (shared link: %s)",
    async (brokenLink) => {
      const sourceA = "/workspace/src/a.ts";
      const sourceB = "/workspace/src/b.ts";
      const mdA = "/workspace/docs/src/a.md";
      const mdB = "/workspace/docs/src/b.md";
      const contents = new Map([
        [sourceA, "export function a(): void {}"],
        [sourceB, "export function b(): void {}"],
        [mdA, brokenLink ? "# a\n[missing](./missing.md)" : "# a"],
        [mdB, "# b"],
      ]);
      const project = new Project({ useInMemoryFileSystem: true });
      project.createSourceFile(sourceA, contents.get(sourceA)!);
      project.createSourceFile(sourceB, contents.get(sourceB)!);
      mocks.getSourceFile.mockImplementation((file: string) => project.getSourceFile(file));
      mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
        (base.fsPath === "/workspace/src" ? [sourceA, sourceB] : [mdA, mdB])
          .map((fsPath) => ({ fsPath })));
      mocks.readFile.mockImplementation(async (file: string) => contents.get(file));
      mocks.stat.mockImplementation(async (file: string) => ({
        mtimeMs: contents.get(file)!.length,
        ctimeMs: 1,
        size: contents.get(file)!.length,
        isFile: () => true,
      }));

      const cache = new ProjectHealthCache();
      const first = await cache.audit();
      const unaffected = first.files.find((file) => file.filePath === mdB);
      expect(unaffected).toBeDefined();
      const updatedSource = "/** Describes a. */\nexport function a(): void {}";
      contents.set(sourceA, updatedSource);
      project.getSourceFileOrThrow(sourceA).replaceWithText(updatedSource);
      cache.invalidateSource(sourceA);
      const updated = await cache.audit();
      expect(updated).toEqual(await new ProjectHealthCache().audit());
      const updatedUnaffected = updated.files.find((file) => file.filePath === mdB);
      if (brokenLink) expect(updatedUnaffected).not.toBe(unaffected);
      else expect(updatedUnaffected).toBe(unaffected);
      expect(updated.score).not.toBe(first.score);

      const originalSource = "export function a(): void {}";
      contents.set(sourceA, originalSource);
      project.getSourceFileOrThrow(sourceA).replaceWithText(originalSource);
      cache.invalidateSource(sourceA);
      const restored = await cache.audit();
      expect(restored).toEqual(first);
      expect(restored).toEqual(await new ProjectHealthCache().audit());
    },
  );

  it("identifies each affected function field and the missing document", () => {
    const source = [
      "export function first(value: string): string { return value; }",
      "/** Described. */",
      "export function second(): void {}",
    ].join("\n");
    const report = audit(source, "# second\n<!-- id:functionDescription -->\n\n<!-- /id:functionDescription -->");
    const targets = report.findings.map((finding) => finding.target);
    const first = source.indexOf("export function first");
    const second = source.indexOf("export function second");
    expect(targets).toContainEqual({ kind: "jsdoc", functionName: "first", sourceOffset: first, field: "description" });
    expect(targets).toContainEqual({ kind: "jsdoc", functionName: "first", sourceOffset: first, field: "parameter", parameterName: "value" });
    expect(targets).toContainEqual({ kind: "jsdoc", functionName: "first", sourceOffset: first, field: "return" });
    expect(targets).toContainEqual({ kind: "markdown", functionName: "second", sourceOffset: second, field: "description" });
    expect(targets).toContainEqual({ kind: "markdown", functionName: "first", sourceOffset: first, field: "example" });
    expect(targets).toContainEqual({ kind: "markdown", functionName: "first", sourceOffset: first, field: "environment" });
    expect(audit(source, null).findings[0].target).toEqual({
      kind: "document",
      markdownPath: "/workspace/docs/file.md",
    });
  });

  it("recognizes tilde-fenced examples and reports empty or unclosed fences", () => {
    const source = "/** Runs. */\nexport function run(): void {}";
    const md = (body: string) =>
      `# run\n<!-- id:example -->\n### Usage example\n\n${body}\n<!-- /id:example -->`;
    expect(audit(source, md("~~~ts\nrun();\n~~~~")).checks.find((check) => check.key === "example"))
      .toMatchObject({ passed: 1, total: 1 });
    expect(audit(source, md("~~~ts\n\n~~~")).checks.find((check) => check.key === "example"))
      .toMatchObject({ passed: 0, total: 1 });
    expect(audit(source, md("~~~ts\nrun();")).checks.find((check) => check.key === "example"))
      .toMatchObject({ passed: 0, total: 1 });
  });

  it("counts missing and unreviewed contract details in the document audit", () => {
    const source = `/**
 * Saves a value.
 * @returns The result.
 */
export function save(): number { return 1; }`;
    const md = [
      "# save",
      "<!-- id:functionDescription -->",
      "Saves a value.",
      "<!-- /id:functionDescription -->",
      "<!-- id:example -->",
      "```ts",
      "save();",
      "<!-- id:function-sideEffects -->",
      "Fake example content.",
      "<!-- /id:function-sideEffects -->",
      "```",
      "<!-- /id:example -->",
      "<!-- id:function-returnDetails -->",
      "The result.",
      "<!-- /id:function-returnDetails -->",
      "<!-- id:function-sideEffects -->",
      "Needs review. Observed calls: `save`.",
      "<!-- /id:function-sideEffects -->",
      "<!-- id:function-failureBehavior -->",
      "",
      "<!-- /id:function-failureBehavior -->",
      "<!-- id:function-environment -->",
      "Requires a workspace.",
      "<!-- /id:function-environment -->",
    ].join("\n");
    const report = audit(source, md);
    expect(report.checks.find((check) => check.key === "contract")).toMatchObject({
      passed: 2,
      total: 4,
      weight: 10,
    });
    expect(report.score).toBe(92);
    expect(report.findings.filter((finding) => finding.category === "contract")).toEqual([
      {
        category: "contract",
        filePath: "/workspace/docs/file.md",
        line: 15,
        destination: "",
        target: { kind: "markdown", functionName: "save", sourceOffset: source.indexOf("export function"), field: "sideEffects" },
        message: "Missing or unreviewed side effects for save",
      },
      {
        category: "contract",
        filePath: "/workspace/docs/file.md",
        line: 18,
        destination: "",
        target: { kind: "markdown", functionName: "save", sourceOffset: source.indexOf("export function"), field: "failureBehavior" },
        message: "Missing or unreviewed failure behavior for save",
      },
    ]);

    const fixed = md
      .replace("Needs review. Observed calls: `save`.", "Updates the cache.")
      .replace("<!-- id:function-failureBehavior -->\n\n", "<!-- id:function-failureBehavior -->\nThrows if saving fails.\n");
    const complete = audit(source, fixed);
    expect(complete.checks.find((check) => check.key === "contract")).toMatchObject({ passed: 4, total: 4 });
    expect(complete.findings.filter((finding) => finding.category === "contract")).toEqual([]);
    expect(complete.score).toBe(100);
    expect(audit(source, null).findings.filter((finding) => finding.category === "contract")).toEqual([]);
    expect(audit(source, "# Other").checks.find((check) => check.key === "contract")).toMatchObject({ passed: 0, total: 3 });
    const exampleOnly = md.replace(
      "<!-- id:function-sideEffects -->\nNeeds review. Observed calls: `save`.\n<!-- /id:function-sideEffects -->\n",
      "",
    );
    expect(audit(source, exampleOnly).findings.filter((finding) => finding.category === "contract").map((finding) => finding.message))
      .toContain("Missing or unreviewed side effects for save");
    const withHeading = fixed.replace("The result.\n<!-- /id:function-returnDetails -->", "The result.\n# Detail heading\nMore context.\n<!-- /id:function-returnDetails -->");
    expect(audit(source, withHeading).checks.find((check) => check.key === "contract")).toMatchObject({ passed: 4, total: 4 });
  });

  it("only checks return details when their block exists", () => {
    const source = "/** Runs. */\nexport function run(): void {}";
    const otherDetails = [
      "<!-- id:function-sideEffects -->\nNone.\n<!-- /id:function-sideEffects -->",
      "<!-- id:function-failureBehavior -->\nNone.\n<!-- /id:function-failureBehavior -->",
      "<!-- id:function-environment -->\nNone.\n<!-- /id:function-environment -->",
    ].join("\n");
    const md = `# run\n${otherDetails}`;
    const missing = audit(source, md);
    expect(missing.checks.find((check) => check.key === "contract"))
      .toMatchObject({ passed: 3, total: 3 });
    expect(missing.findings.filter((finding) => finding.category === "contract"))
      .toEqual([]);
    expect(getFindings("/workspace/src/file.ts", "/workspace/docs/file.md", md))
      .not.toContainEqual(expect.objectContaining({ message: expect.stringMatching(/return details/i) }));
    expect(audit("/** Runs. */\nexport function run(): number { return 1; }", md)
      .findings.filter((finding) => finding.category === "contract"))
      .toEqual([]);

    for (const value of ["Needs review.", "", undefined]) {
      const block = value === undefined
        ? "<!-- id:function-returnDetails -->"
        : `<!-- id:function-returnDetails -->\n${value}\n<!-- /id:function-returnDetails -->`;
      const report = audit(source, `${md}\n${block}`);
      expect(report.checks.find((check) => check.key === "contract"))
        .toMatchObject({ passed: 3, total: 4 });
      expect(report.findings.filter((finding) => finding.category === "contract"))
        .toEqual([expect.objectContaining({ message: "Unreviewed return details for run" })]);
      expect(getFindings("/workspace/src/file.ts", "/workspace/docs/file.md", `${md}\n${block}`))
        .toContainEqual(expect.objectContaining({ message: "Unreviewed return details for run" }));
    }

    const reviewed = audit(source, `${md}\n<!-- id:function-returnDetails -->\nNo value.\n<!-- /id:function-returnDetails -->`);
    expect(reviewed.checks.find((check) => check.key === "contract"))
      .toMatchObject({ passed: 4, total: 4 });
    expect(reviewed.findings.filter((finding) => finding.category === "contract"))
      .toEqual([]);
  });

  it("reports contract issues in the command and persists project audit results", async () => {
    const sourcePath = "/workspace/src/file.ts";
    const mdPath = "/workspace/docs/src/file.md";
    const source = "/** Description. */\nexport function run(): void {}";
    const md = "# run\n<!-- id:functionDescription -->\nDescription.\n<!-- /id:functionDescription -->\n<!-- id:example -->\n```ts\nrun();\n```\n<!-- /id:example -->\n<!-- id:function-returnDetails -->\nNo return value.\n<!-- /id:function-returnDetails -->";
    const project = new Project({ useInMemoryFileSystem: true });
    mocks.getSourceFile.mockReturnValue(project.createSourceFile(sourcePath, source));
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [sourcePath] : [mdPath]).map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (file: string) => file === sourcePath ? source : md);
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1 });
    mocks.showQuickPick.mockClear().mockResolvedValue(undefined);

    await auditDoc();
    const labels = mocks.showQuickPick.mock.calls[0][0].map((item: { label: string }) => item.label);
    expect(labels).toContain("Missing or unreviewed side effects for run");
    expect(labels).toContain("Missing or unreviewed environment for run");

    const values = new Map<string, unknown>();
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => { values.set(key, JSON.parse(JSON.stringify(value))); },
      keys: () => [...values.keys()],
    };
    const first = await new ProjectHealthCache(storage).audit();
    const findings = first.files.flatMap((file) => file.findings);
    expect(findings.filter((finding) => finding.category === "contract")).toHaveLength(3);
    mocks.getSourceFile.mockClear();
    const restored = await new ProjectHealthCache(storage).audit();
    expect(restored).toEqual(first);
    expect(mocks.getSourceFile).not.toHaveBeenCalled();

    const stored = values.get("projectHealth:/workspace") as {
      sources: [string, { report: { findings: { target: unknown }[] } }][];
    };
    stored.sources[0][1].report.findings[0].target = { kind: "markdown", sourceOffset: -1 };
    await new ProjectHealthCache(storage).audit();
    expect(mocks.getSourceFile).toHaveBeenCalledOnce();
    mocks.getSourceFile.mockClear();

    const snapshot = values.get("projectHealth:/workspace") as { key: string };
    const key = JSON.parse(snapshot.key) as unknown[];
    key[0] = 4;
    snapshot.key = JSON.stringify(key);
    await new ProjectHealthCache(storage).audit();
    expect(mocks.getSourceFile).toHaveBeenCalledOnce();
  });

  it("reports missing and empty return descriptions for value-returning functions", () => {
    const report = audit(`
/** Describes missing. */
export function missing(): number { return 1; }
/** Describes empty.
 * @returns {number}
 */
export function empty(): number { return 2; }
/** Describes separator.
 * @return -
 */
export const separator = () => 3;
`);
    const findings = report.findings.filter((finding) => finding.message.includes("return description"));
    expect(findings.map((finding) => finding.message)).toEqual([
      "Missing JSDoc return description for missing",
      "Missing JSDoc return description for empty",
      "Missing JSDoc return description for separator",
    ]);
    expect(findings.every((finding) => finding.category === "jsdoc" && finding.filePath === "/workspace/src/file.ts")).toBe(true);
    expect(report.checks.find((check) => check.key === "jsdoc")).toMatchObject({ passed: 3, total: 6 });
  });

  it("reports parameter and return issues in the command and refreshes older project caches", async () => {
    const source = "/** Description. */\nexport function run(value: string) { return value; }";
    audit(source, null);
    mocks.getSourceFile.mockClear();
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      base.fsPath === "/workspace/src" ? [{ fsPath: "/workspace/src/file.ts" }] : []);
    mocks.readFile.mockResolvedValue(source);
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: source.length });
    mocks.showQuickPick.mockResolvedValue(undefined);

    await auditDoc();
    const labels = mocks.showQuickPick.mock.calls[0][0].map((item: { label: string }) => item.label);
    expect(labels).toContain("Missing JSDoc description for parameter value in run");
    expect(labels).toContain("Missing JSDoc return description for run");

    const values = new Map<string, unknown>();
    const storage: Memento = {
      get: <T>(key: string) => values.get(key) as T | undefined,
      update: async (key, value) => { values.set(key, JSON.parse(JSON.stringify(value))); },
      keys: () => [...values.keys()],
    };
    const report = await new ProjectHealthCache(storage).audit();
    expect(report.files.flatMap((file) => file.findings ?? []).map((finding) => finding.message))
      .toContain("Missing JSDoc description for parameter value in run");
    expect(report.files.flatMap((file) => file.findings ?? []).map((finding) => finding.message))
      .toContain("Missing JSDoc return description for run");

    const snapshot = values.get("projectHealth:/workspace") as { key: string };
    const key = JSON.parse(snapshot.key) as unknown[];
    key[0] = 1;
    snapshot.key = JSON.stringify(key);
    mocks.getSourceFile.mockClear();
    await new ProjectHealthCache(storage).audit();
    expect(mocks.getSourceFile).toHaveBeenCalledOnce();
  });

  it("removes a source from project findings after its saved JSDoc is fixed", async () => {
    const sourcePath = "/workspace/src/file.ts";
    const mdPath = "/workspace/docs/src/file.md";
    let source = "/** Description.\n * @param value\n */\nexport function run(value: string): void {}";
    const md = "# run\n<!-- id:functionDescription -->\nDescription.\n<!-- /id:functionDescription -->\n<!-- id:example -->\n```ts\nrun('test');\n```\n<!-- /id:example -->\n<!-- id:function-returnDetails -->\nNo return value.\n<!-- /id:function-returnDetails -->\n<!-- id:function-sideEffects -->\nNone.\n<!-- /id:function-sideEffects -->\n<!-- id:function-failureBehavior -->\nNone.\n<!-- /id:function-failureBehavior -->\n<!-- id:function-environment -->\nNo setup.\n<!-- /id:function-environment -->";
    const project = new Project({ useInMemoryFileSystem: true });
    const sourceFile = project.createSourceFile(sourcePath, source);
    mocks.getSourceFile.mockReturnValue(sourceFile);
    mocks.findFiles.mockImplementation(async ({ base }: { base: { fsPath: string } }) =>
      (base.fsPath === "/workspace/src" ? [sourcePath] : [mdPath]).map((fsPath) => ({ fsPath })));
    mocks.readFile.mockImplementation(async (file: string) => file === sourcePath ? source : md);
    mocks.stat.mockResolvedValue({ mtimeMs: 1, ctimeMs: 1, size: 1, isFile: () => true });
    const cache = new ProjectHealthCache();

    expect((await cache.audit()).files.map((file) => file.filePath)).toEqual([sourcePath]);
    source = source.replace("@param value", "@param value Input value.");
    sourceFile.replaceWithText(source);
    cache.invalidateSource(sourcePath);
    expect((await cache.audit()).files).toEqual([]);
  });

  describe("JSDoc parameter description health", () => {
    it("reports missing tags and empty, type-only, or separator-only descriptions", () => {
      const report = audit(`
  /**
   * Describes the function.
   * @param {string} empty
   * @param {string} [optional=default] -
   * @param documented A useful description.
   */
  export function run(empty: string, optional: string, documented: string, missing: string): void {}
  `);
      expect(report.findings.filter((finding) => finding.category === "jsdoc").map((finding) => finding.message))
        .toEqual([
          "Missing JSDoc description for parameter empty in run",
          "Missing JSDoc description for parameter optional in run",
          "Missing JSDoc description for parameter missing in run",
        ]);
      expect(report.checks.find((check) => check.key === "jsdoc")).toMatchObject({ passed: 2, total: 5 });
    });

    it("checks destructured parent and property descriptions using documented names", () => {
      const report = audit(`
  /**
   * Describes the function.
   * @param {object} [options={}] Options.
   * @param options.user User.
   * @param options.user.name
   * @param options["display name"]
   * @param options["other-key"] A description.
   * @param items Items.
   * @param items[0] -
   * @param items[1] A description.
   */
  export function run(
    this: object,
    { user: { name }, "display name": label, ["other-key"]: other }: any = {},
    [first, second]: string[],
  ): void {}
  `);
      expect(report.findings.filter((finding) => finding.category === "jsdoc").map((finding) => finding.message))
        .toEqual([
          "Missing JSDoc description for parameter options.user.name in run",
          'Missing JSDoc description for parameter options["display name"] in run',
          "Missing JSDoc description for parameter items[0] in run",
        ]);
      expect(report.checks.find((check) => check.key === "jsdoc")).toMatchObject({ passed: 6, total: 9 });
    });

    it("checks absent destructured tags with generated names", () => {
      const report = audit("/** Description. */\nexport const run = ({ value }: { value: string }): void => {};");
      expect(report.findings.filter((finding) => finding.category === "jsdoc").map((finding) => finding.message))
        .toEqual([
          "Missing JSDoc description for parameter param1 in run",
          "Missing JSDoc description for parameter param1.value in run",
        ]);
    });
  });

  it("accepts return and returns descriptions, including methods and grouped declarations", () => {
    const report = audit(`
/** Explained.
 * @return {number} - The result.
 */
export function one(): number { return 1; }
/** Explained.
 * @returns
 *   A multi-line result.
 */
export const two = () => 2;
export class Service {
  /** Explained.
   * @returns The result.
   */
  run(): number { return 3; }
}
export const /** Explained.
 * @returns The first value.
 */ first = () => 1, /** Explained.
 * @returns The second value.
 */ second = () => 2;
`);
    expect(report.findings.filter((finding) => finding.category === "jsdoc")).toEqual([]);
    expect(report.checks.find((check) => check.key === "jsdoc")).toMatchObject({ passed: 10, total: 10 });
  });

  it("does not require return descriptions for void, undefined, never, or Promise<void>", () => {
    const report = audit(`
/** Action. */
export function action(): void {}
/** No value. */
export function noValue(): undefined { return undefined; }
/** Failure. */
export function fail(): never { throw new Error(); }
/** Async action. */
export async function asyncAction(): Promise<void> {}
/** Async failure. */
export async function asyncFail(): Promise<never> { throw new Error(); }
/** Async value. */
export async function asyncValue(): Promise<number> { return 1; }
/** Sometimes returns a value. */
export function maybe(): number | void { return 1; }
`);
    expect(report.findings.filter((finding) => finding.message.includes("return description")).map((finding) => finding.message))
      .toEqual(["Missing JSDoc return description for asyncValue", "Missing JSDoc return description for maybe"]);
    expect(report.checks.find((check) => check.key === "jsdoc")).toMatchObject({ passed: 7, total: 9 });
  });

  it("reports return issues even when the paired document is missing", () => {
    const report = audit("/** Description. */\nexport function value() { return 1; }", null);
    expect(report.findings.some((finding) => finding.message === "Missing JSDoc return description for value")).toBe(true);
  });
});
