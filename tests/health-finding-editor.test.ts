import { Project } from "ts-morph";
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
vi.mock("../src/views/documentActions", () => ({ getActiveDocumentPair: mocks.getPair }));
vi.mock("../src/views/healthIssueEdits", () => ({ prepareHealthIssueEdit: mocks.prepare }));

import { prepareHealthFinding } from "../src/views/healthFindingEditor";

const pair = { sourcePath: "/workspace/file.ts", markdownPath: "/workspace/file.md" };
const source = "/** Runs. */\nexport function run(value: string): void {}";
const markdown = "# run\r\n---\r\n<!-- id:functionDescription -->\r\n\r\n<!-- /id:functionDescription -->";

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
    mocks.files.set(pair.markdownPath, markdown);
    mocks.sourceFile = new Project({ useInMemoryFileSystem: true }).createSourceFile(pair.sourcePath, source);
    mocks.getPair.mockReset().mockResolvedValue(pair);
    mocks.prepare.mockReset().mockResolvedValue({ captured: true });
  });

  it("rechecks a Markdown finding and captures its range and source snapshot", async () => {
    const item = finding({ kind: "markdown", functionName: "run", sourceOffset: source.indexOf("export"), field: "description" });
    const audit = auditFor(item);
    const prepared = await prepareHealthFinding(item, pair.markdownPath, audit);
    expect(audit).toHaveBeenCalledWith(pair.sourcePath, pair.markdownPath, markdown);
    expect(prepared.content).toBe("");
    const [path, content, start, end, expectedSource] = mocks.prepare.mock.calls[0];
    expect([path, content, expectedSource]).toEqual([pair.markdownPath, markdown, source]);
    expect(markdown.slice(start, end)).toBe("");
    expect(prepared.formatReplacement("First\nSecond")).toBe("First\r\nSecond");
    expect(() => prepared.formatReplacement("<!-- /id:functionDescription -->")).toThrow("reserved");
    expect(() => prepared.formatReplacement("Text\r<!-- /id:functionDescription -->")).toThrow("reserved");
  });

  it("captures a JSDoc insertion without exposing paths or ranges to the editor", async () => {
    const item = finding({ kind: "jsdoc", functionName: "run", sourceOffset: source.indexOf("export"), field: "parameter", parameterName: "value" });
    const prepared = await prepareHealthFinding(item, pair.markdownPath, auditFor(item));
    const [, content, start, end, expectedSource] = mocks.prepare.mock.calls[0];
    const result = content.slice(0, start) + prepared.formatReplacement("Input.") + content.slice(end);
    expect(result).toContain("@param value Input.");
    expect(expectedSource).toBe(source);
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
});
