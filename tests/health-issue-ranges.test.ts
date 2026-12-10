import { describe, expect, it } from "vitest";
import {
  inspectDocumentationLinks,
  resolveDocumentationLinkRange,
} from "../src/fileSync/markdown/documentationHealth";
import { resolveMarkdownFindingRange } from "../src/fileSync/markdown/healthIssueRanges";

describe("health issue ranges", () => {
  it("finds the requested function block while ignoring fenced markers and headings", () => {
    const markdown = [
      "# first",
      "<!-- id:functionDescription -->",
      "First.",
      "<!-- /id:functionDescription -->",
      "<!-- id:example -->",
      "```md",
      "# second",
      "<!-- id:function-sideEffects -->",
      "Fake.",
      "<!-- /id:function-sideEffects -->",
      "```",
      "<!-- /id:example -->",
      "# second",
      "<!-- id:function-sideEffects -->",
      "Needs review.",
      "# User heading",
      "More detail.",
      "<!-- /id:function-sideEffects -->",
      "# third",
    ].join("\r\n");
    const range = resolveMarkdownFindingRange(markdown, {
      kind: "markdown",
      functionName: "second",
      sourceOffset: 100,
      field: "sideEffects",
    });
    expect(markdown.slice(range.start, range.end)).toBe(
      "Needs review.\r\n# User heading\r\nMore detail.",
    );
    expect(markdown.slice(0, range.start)).toContain("<!-- id:function-sideEffects -->\r\n");
    expect(markdown.slice(range.end)).toMatch(/^\r\n<!-- \/id:function-sideEffects -->/);
  });

  it("resolves empty blocks without consuming their markers", () => {
    const markdown = "# run\n<!-- id:functionDescription -->\n\n<!-- /id:functionDescription -->";
    const range = resolveMarkdownFindingRange(markdown, {
      kind: "markdown", functionName: "run", sourceOffset: 0, field: "description",
    });
    expect(range.start).toBe(range.end);
    expect(markdown.slice(0, range.start) + "Description." + markdown.slice(range.end))
      .toBe("# run\n<!-- id:functionDescription -->\nDescription.\n<!-- /id:functionDescription -->");
  });

  it("provides an insertion scaffold for a missing field", () => {
    const markdown = "# run\r\n---\r\n<!-- id:functionDescription -->\r\nDescription.\r\n<!-- /id:functionDescription -->";
    const range = resolveMarkdownFindingRange(markdown, {
      kind: "markdown", functionName: "run", sourceOffset: 0, field: "sideEffects",
    });
    expect(range.start).toBe(range.end);
    expect(markdown.slice(0, range.start) + range.before + "Writes files." + range.after + markdown.slice(range.end))
      .toBe("# run\r\n---\r\n### Side effects\r\n\r\n<!-- id:function-sideEffects -->\r\nWrites files.\r\n<!-- /id:function-sideEffects -->\r\n<!-- id:functionDescription -->\r\nDescription.\r\n<!-- /id:functionDescription -->");
  });

  it("keeps a missing example heading inside its generated block", () => {
    const markdown = "# run\n---\n";
    const range = resolveMarkdownFindingRange(markdown, {
      kind: "markdown", functionName: "run", sourceOffset: 0, field: "example",
    });
    expect(markdown + range.before + "```ts\nrun();\n```" + range.after)
      .toBe("# run\n---\n<!-- id:example -->\n### Usage example\n\n```ts\nrun();\n```\n<!-- /id:example -->\n");
  });

  it("rejects missing sections and duplicate or malformed function blocks", () => {
    const target = { kind: "markdown", functionName: "run", sourceOffset: 0, field: "example" } as const;
    expect(() => resolveMarkdownFindingRange("# other\nNo block.", target)).toThrow("missing or ambiguous");
    expect(() => resolveMarkdownFindingRange("# run\n# run\n", target)).toThrow("missing or ambiguous");
    expect(() => resolveMarkdownFindingRange("# run\n<!-- id:example -->\nMissing close", target)).toThrow("incomplete");
    expect(() => resolveMarkdownFindingRange(
      "# run\n<!-- id:example -->\nOne\n<!-- /id:example -->\n<!-- id:example -->\nTwo\n<!-- /id:example -->",
      target,
    )).toThrow("ambiguous");
  });

  it("identifies each repeated Markdown and reference link by its original range", () => {
    const path = "/docs/file.md";
    const content = [
      "[ok](./exists.md) [one](./missing.md) [two](./missing.md)",
      "[reference][ref]",
      "",
      "[ref]: ./missing.md",
    ].join("\n");
    const issues = inspectDocumentationLinks([
      { path, content },
      { path: "/docs/exists.md", content: "" },
    ], "/docs").issues;
    expect(issues.map((issue) => {
      const range = resolveDocumentationLinkRange(content, issue.target, issue.destination);
      return content.slice(range.start, range.end);
    })).toEqual(["[one](./missing.md)", "[two](./missing.md)", "[reference][ref]"]);
  });

  it("locates wiki links after CRLF frontmatter and ignores code examples", () => {
    const path = "/docs/file.md";
    const content = [
      "---",
      "title: Test",
      "---",
      "```md",
      "[[Ignored]]",
      "```",
      "[[Missing|first]] [[Missing|second]]",
    ].join("\r\n");
    const issues = inspectDocumentationLinks([{ path, content }], "/docs").issues;
    expect(issues.map((issue) => {
      const range = resolveDocumentationLinkRange(content, issue.target, issue.destination);
      return content.slice(range.start, range.end);
    })).toEqual(["[[Missing|first]]", "[[Missing|second]]"]);
  });

  it("locates Markdown links in CRLF documents without counting fenced examples", () => {
    const content = "---\r\ntitle: Test\r\n---\r\n```\r\n[fake](missing.md)\r\n```\r\n[real](missing.md)";
    const [issue] = inspectDocumentationLinks([{ path: "/docs/file.md", content }], "/docs").issues;
    const range = resolveDocumentationLinkRange(content, issue.target, issue.destination);
    expect(content.slice(range.start, range.end)).toBe("[real](missing.md)");
  });

  it("rejects changed or ambiguous links instead of selecting another occurrence", () => {
    const target = { kind: "link", format: "markdown", occurrence: 0 } as const;
    expect(() => resolveDocumentationLinkRange("[one](new.md)", target, "old.md"))
      .toThrow("changed");
    expect(() => resolveDocumentationLinkRange(
      "<div>\n[one](missing.md)\n</div>",
      target,
      "missing.md",
    )).toThrow("ambiguous");
  });
});
