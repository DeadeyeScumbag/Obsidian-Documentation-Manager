import { Project } from "ts-morph";
import { getExportedFuncs } from "../src/fileSync/tsParsing/functionDeclarations";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { DocumentationHealthFinding, DocumentationHealthReport } from "../src/fileSync/markdown/documentationHealth";

const mocks = vi.hoisted(() => ({
  files: new Map<string, string>(),
  sourceFile: undefined as import("ts-morph").SourceFile | undefined,
  getPair: vi.fn(),
  prepare: vi.fn(),
}));
vi.mock("node:fs/promises", () => ({
  default: { readFile: async (path: string) => {
    const content = mocks.files.get(path);
    if (content === undefined) throw new Error("Missing file");
    return content;
  } },
}));
vi.mock("../src/fileSync/tsParsing/files", () => ({ getSourceFile: () => mocks.sourceFile }));
vi.mock("../src/views/documentActions", () => ({ getActiveDocPair: mocks.getPair }));
vi.mock("../src/views/healthIssueEdits", () => ({ prepareHealthIssueEdit: mocks.prepare }));

import { prepareHealthFinding } from "../src/views/healthFindingEditor";

const pair = { sourcePath: "/workspace/file.ts", markdownPath: "/workspace/file.md" };
const source = "/** Runs. */\nexport function run(value: string): void {}";
const md = "# run\r\n---\r\n<!-- id:functionDescription -->\r\n\r\n<!-- /id:functionDescription -->";

function finding(target: DocumentationHealthFinding["target"]): DocumentationHealthFinding {
  return {
    filePath: target.kind === "jsdoc" ? pair.sourcePath : pair.markdownPath,
    category: target.kind === "jsdoc" ? "jsdoc" : "description",
    line: 0,
    message: "Fix issue",
    destination: "",
    target,
  };
}
function auditFor(item: DocumentationHealthFinding) {
  return vi.fn(async (): Promise<DocumentationHealthReport> => ({
    score: 0, pairedDocument: true, checks: [], findings: [item],
  }));
}

describe("health finding editor preparation", () => {
  beforeEach(() => {
    mocks.files.clear();
    mocks.files.set(pair.sourcePath, source);
    mocks.files.set(pair.markdownPath, md);
    mocks.sourceFile = new Project({ useInMemoryFileSystem: true }).createSourceFile(pair.sourcePath, source);
    mocks.getPair.mockReset().mockResolvedValue(pair);
    mocks.prepare.mockReset().mockResolvedValue({ captured: true });
  });

  it("rechecks a Markdown finding and captures its range and source snapshot", async () => {
    const item = finding({ kind: "markdown", functionName: "run", sourceOffset: source.indexOf("export"), field: "description" });
    const audit = auditFor(item);
    const prepared = await prepareHealthFinding(item, pair.markdownPath, audit);
    expect(audit).toHaveBeenCalledWith(pair.sourcePath, pair.markdownPath, md);
    expect(prepared.content).toBe("");
    expect(prepared.description).toContain("generated Markdown section");
    expect(prepared.exampleLabel).toBe("Expected Markdown example");
    expect(prepared.expectedExample).toContain("what run does");
    expect(prepared.functionSource).toBe("export function run(value: string): void {}");
    expect(prepared.functionLanguage).toBe("typescript");
    const [path, content, start, end, expectedSource] = mocks.prepare.mock.calls[0];
    expect([path, content, expectedSource]).toEqual([pair.markdownPath, md, source]);
    expect(md.slice(start, end)).toBe("");
    expect(prepared.formatReplacement("First\nSecond")).toBe("First\r\nSecond");
    expect(() => prepared.formatReplacement("<!-- /id:functionDescription -->")).toThrow("reserved");
    expect(() => prepared.formatReplacement("Text\r<!-- /id:functionDescription -->")).toThrow("reserved");
  });

  it("captures a JSDoc insertion without exposing paths or ranges to the editor", async () => {
    const item = finding({ kind: "jsdoc", functionName: "run", sourceOffset: source.indexOf("export"), field: "parameter", parameterName: "value" });
    const prepared = await prepareHealthFinding(item, pair.markdownPath, auditFor(item));
    expect(prepared.description).toContain("parameter");
    expect(prepared.exampleLabel).toBe("JSDoc example");
    expect(prepared.expectedExample).toBe("@param value Describe the input value.");
    const [, content, start, end, expectedSource] = mocks.prepare.mock.calls[0];
    const result = content.slice(0, start) + prepared.formatReplacement("Input.") + content.slice(end);
    expect(result).toContain("@param value Input.");
    expect(expectedSource).toBe(source);
    expect(prepared.functionSource).toBe("export function run(value: string): void {}");
  });

  it.each([
    ["export const run = (value: string) => {\n  return value;\n};", "run", "export const run = (value: string) => {\n  return value;\n};"],
    ["export const other = 1, run = () => {\n  return 2;\n};", "run", "run = () => {\n  return 2;\n}"],
    ["export class Worker {\n  run = () => {\n    return 3;\n  };\n}", "Worker.run", "run = () => {\n    return 3;\n  };"],
    ["export class Worker {\n  run(value: number) {\n    return value;\n  }\n}", "Worker.run", "run(value: number) {\n    return value;\n  }"],
  ])("captures the complete selected function declaration", async (text, name, expected) => {
    mocks.files.set(pair.sourcePath, text);
    mocks.files.set(pair.markdownPath, `# ${name}\n`);
    mocks.sourceFile = new Project({ useInMemoryFileSystem: true }).createSourceFile(pair.sourcePath, text);
    const node = getExportedFuncs(mocks.sourceFile, true).find((item) => item.name === name)!.node;
    const item = finding({ kind: "markdown", functionName: name, sourceOffset: node.getStart(), field: "description" });
    const prepared = await prepareHealthFinding(item, pair.markdownPath, auditFor(item));
    expect(prepared.functionSource).toBe(expected);
  });

  it("uses JavaScript highlighting for JavaScript source files", async () => {
    const jsPair = { ...pair, sourcePath: "/workspace/file.jsx" };
    const text = "export const run = () => <div />;";
    mocks.getPair.mockResolvedValue(jsPair);
    mocks.files.set(jsPair.sourcePath, text);
    mocks.sourceFile = new Project({ useInMemoryFileSystem: true }).createSourceFile(jsPair.sourcePath, text);
    const node = getExportedFuncs(mocks.sourceFile, true)[0].node;
    const item = finding({ kind: "markdown", functionName: "run", sourceOffset: node.getStart(), field: "description" });
    const prepared = await prepareHealthFinding(item, jsPair.markdownPath, auditFor(item));
    expect(prepared.functionSource).toBe(text);
    expect(prepared.functionLanguage).toBe("javascript");
  });

  it("opens the selected broken link rather than another matching link", async () => {
    const text = "[one](missing.md) [two](missing.md)";
    mocks.files.set(pair.markdownPath, text);
    const item = {
      ...finding({ kind: "link", format: "markdown", occurrence: 1 }),
      category: "link" as const,
      destination: "missing.md",
    };
    const prepared = await prepareHealthFinding(item, pair.markdownPath, auditFor(item));
    expect(prepared.content).toBe("[two](missing.md)");
    expect(prepared.description).toContain("broken local link");
    expect(prepared.expectedExample).toBe("[API guide](./api-guide.md)");
    expect(prepared.functionSource).toBeUndefined();
    expect(prepared.functionLanguage).toBeUndefined();
    const [, content, start, end] = mocks.prepare.mock.calls[0];
    expect(content.slice(start, end)).toBe("[two](missing.md)");
  });

  it("blocks reference and wiki links that need surrounding syntax", async () => {
    for (const [text, format, destination] of [
      ["[guide][ref]\n\n[ref]: missing.md", "markdown", "missing.md"],
      ["[[Missing]]", "wiki", "Missing"],
    ] as const) {
      mocks.files.set(pair.markdownPath, text);
      const item = {
        ...finding({ kind: "link", format, occurrence: 0 }),
        category: "link" as const,
        destination,
      };
      const prepared = await prepareHealthFinding(item, pair.markdownPath, auditFor(item));
      expect(prepared.unsupportedReason).toContain("cannot be safely edited");
      expect(() => prepared.formatReplacement("Changed")).toThrow("cannot be safely edited");
    }
  });

  it("rejects stale reports, changed source snapshots and invalid pairs", async () => {
    const item = finding({ kind: "markdown", functionName: "run", sourceOffset: source.indexOf("export"), field: "description" });
    await expect(prepareHealthFinding(item, pair.markdownPath, auditFor({ ...item, target: { kind: "markdown", functionName: "run", sourceOffset: 0, field: "description" } })))
      .rejects.toThrow("changed");
    const audit = auditFor(item);
    audit.mockImplementationOnce(async () => {
      mocks.files.set(pair.sourcePath, source + "\n");
      return { score: 0, pairedDocument: true, checks: [], findings: [item] };
    });
    await expect(prepareHealthFinding(item, pair.markdownPath, audit)).rejects.toThrow("source changed");
    mocks.getPair.mockResolvedValue(undefined);
    await expect(prepareHealthFinding(item, pair.markdownPath, auditFor(item))).rejects.toThrow("active document changed");
    expect(mocks.prepare).not.toHaveBeenCalled();
  });

  it("can refresh a uniquely moved finding using the issue editor's document pair", async () => {
    const item = finding({ kind: "markdown", functionName: "run", sourceOffset: source.indexOf("export"), field: "description" });
    const updatedSource = `// New header\n${source}`;
    mocks.files.set(pair.sourcePath, updatedSource);
    mocks.sourceFile = new Project({ useInMemoryFileSystem: true }).createSourceFile(pair.sourcePath, updatedSource);
    const moved = {
      ...item,
      target: { ...item.target, sourceOffset: updatedSource.indexOf("export") },
    } as DocumentationHealthFinding;
    const resolvePair = vi.fn().mockResolvedValue(pair);
    mocks.getPair.mockResolvedValue(undefined);
    const prepared = await prepareHealthFinding(item, pair.markdownPath, auditFor(moved), resolvePair, true);
    expect(prepared.functionSource).toBe("export function run(value: string): void {}");
    expect(mocks.prepare.mock.calls[0][5]).toBe(resolvePair);
    expect(resolvePair).toHaveBeenCalled();
  });

  it("rejects ambiguous moved findings", async () => {
    const item = finding({ kind: "markdown", functionName: "run", sourceOffset: source.indexOf("export"), field: "description" });
    const moved = { ...item, target: { ...item.target, sourceOffset: 100 } };
    const audit = vi.fn(async () => ({
      score: 0, pairedDocument: true, checks: [], findings: [item, moved],
    })) as () => Promise<DocumentationHealthReport>;
    await expect(prepareHealthFinding(item, pair.markdownPath, audit, mocks.getPair, true))
      .rejects.toThrow("health issue changed");
  });
});
