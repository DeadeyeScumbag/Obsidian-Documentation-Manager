import MarkdownIt from "markdown-it";
import { describe, expect, it, vi } from "vitest";
import {
  calculateDocumentationHealthScore,
  DocumentationLinkCache,
  inspectDocumentationLinks,
  inspectFunctionSection,
} from "../src/fileSync/markdown/documentationHealth";

describe("documentation health helpers", () => {
  it("distinguishes repeated Markdown and wiki links in the same file", () => {
    const filePath = "/workspace/docs/source.md";
    const content = [
      "[valid](./exists.md) [one](./missing.md) [two](./missing.md)",
      "[[Missing|first]] [[Missing|second]]",
      "[reference][ref]",
      "",
      "[ref]: ./missing.md",
    ].join("\n");
    const issues = inspectDocumentationLinks([
      { path: filePath, content },
      { path: "/workspace/docs/exists.md", content: "" },
    ], "/workspace/docs").issues;
    expect(issues.map(({ destination, target }) => ({ destination, target }))).toEqual([
      { destination: "./missing.md", target: { kind: "link", format: "markdown", occurrence: 1 } },
      { destination: "./missing.md", target: { kind: "link", format: "markdown", occurrence: 2 } },
      { destination: "./missing.md", target: { kind: "link", format: "markdown", occurrence: 3 } },
      { destination: "Missing", target: { kind: "link", format: "wiki", occurrence: 0 } },
      { destination: "Missing", target: { kind: "link", format: "wiki", occurrence: 1 } },
    ]);
  });

  it("reuses unchanged link parsing while rechecking changed and removed targets", () => {
    const root = "/workspace/docs";
    const source = `${root}/source.md`;
    const target = `${root}/target.md`;
    const sourceContent = "[link](./target.md#Old)\n[[Alias#Old]]";
    const files = [
      { path: source, content: sourceContent },
      { path: target, content: "---\naliases: [Alias]\n---\n# Old" },
    ];
    const cache = new DocumentationLinkCache();
    const parse = vi.spyOn(MarkdownIt.prototype, "parse");
    try {
      expect(
        inspectDocumentationLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([]);
      files[1].content = "---\naliases: [Alias]\n---\n# New";
      expect(
        inspectDocumentationLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([
        { filePath: source, line: 0, destination: "./target.md#Old", target: { kind: "link", format: "markdown", occurrence: 0 } },
        { filePath: source, line: 1, destination: "Alias#Old", target: { kind: "link", format: "wiki", occurrence: 0 } },
      ]);
      files[1].content = "---\naliases: [Other]\n---\n# Old";
      expect(
        inspectDocumentationLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([{ filePath: source, line: 1, destination: "Alias#Old", target: { kind: "link", format: "wiki", occurrence: 0 } }]);
      files[1].path = `${root}/renamed.md`;
      files[1].content = "---\naliases: [Alias]\n---\n# Old";
      expect(
        inspectDocumentationLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([
        { filePath: source, line: 0, destination: "./target.md#Old", target: { kind: "link", format: "markdown", occurrence: 0 } },
      ]);
      expect(
        inspectDocumentationLinks(
          [files[0]],
          root,
          [source],
          [source],
          root,
          cache,
        ).issues,
      ).toHaveLength(2);
      expect(
        parse.mock.calls.filter(([content]) => content === sourceContent),
      ).toHaveLength(1);
      files[0].content = "[link](./renamed.md#Old)";
      expect(
        inspectDocumentationLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([]);
      expect(
        parse.mock.calls.filter(([content]) => content === files[0].content),
      ).toHaveLength(1);
    } finally {
      parse.mockRestore();
    }
  });

  it("finds empty descriptions and missing examples within a function section", () => {
    const section = [
      "# save",
      "---",
      "<!-- id:functionDescription -->",
      "",
      "<!-- /id:functionDescription -->",
      "## Props",
      "---",
      "<!-- id:example -->",
      "",
      "<!-- /id:example -->",
      "```md",
      "# Not another function",
      "```",
      "# next",
      "---",
    ].join("\n");

    expect(inspectFunctionSection(section, "save")).toMatchObject({
      line: 0,
      description: "",
      descriptionLine: 2,
      example: "",
    });
  });

  it("resolves Obsidian and generated links from the vault or documentation root", () => {
    const root = "/vault/docs";
    const current = `${root}/src/views/components/display/CompletionSummary.md`;
    const files = [
      {
        path: current,
        content: [
          "---",
          "whereUsed:",
          '  - "[ActivityPanel](src/views/components/ActivityPanel.md)"',
          "---",
          "[vault](shared/guide.md#Overview)",
          "[short](guide.md)",
          "[[shared/guide#Overview]]",
          "[explicit missing](./guide.md)",
          "[missing](shared/missing.md)",
          "[missing anchor](shared/guide.md#Missing)",
        ].join("\n"),
      },
      {
        path: `${root}/src/views/components/ActivityPanel.md`,
        content: "# ActivityPanel",
      },
      { path: "/vault/shared/guide.md", content: "# Overview" },
    ];

    expect(
      inspectDocumentationLinks(
        files,
        root,
        files.map(({ path }) => path),
        [current],
        "/vault",
      ).issues,
    ).toEqual([
      { filePath: current, line: 7, destination: "./guide.md", target: { kind: "link", format: "markdown", occurrence: 3 } },
      { filePath: current, line: 8, destination: "shared/missing.md", target: { kind: "link", format: "markdown", occurrence: 4 } },
      { filePath: current, line: 9, destination: "shared/guide.md#Missing", target: { kind: "link", format: "markdown", occurrence: 5 } },
    ]);
  });

  it("uses a relative Markdown target before a same-named vault target", () => {
    const files = [
      {
        path: "/vault/docs/nested/source.md",
        content: "[link](target.md#Vault)",
      },
      { path: "/vault/docs/nested/target.md", content: "# Local" },
      { path: "/vault/target.md", content: "# Vault" },
    ];

    expect(
      inspectDocumentationLinks(
        files,
        "/vault/docs",
        files.map(({ path }) => path),
        undefined,
        "/vault",
      ).issues,
    ).toEqual([
      { filePath: files[0].path, line: 0, destination: "target.md#Vault", target: { kind: "link", format: "markdown", occurrence: 0 } },
    ]);
  });

  it("reports broken relative and Obsidian links but ignores valid and external links", () => {
    const root = "/workspace/docs";
    const files = [
      {
        path: `${root}/guide.md`,
        content: [
          "---",
          "title: Guide",
          "---",
          "[valid](./reference.md)",
          "[missing](./absent.md)",
          "[external](https://example.com)",
          "[[Reference]]",
          "[[Missing note]]",
          "[bad anchor](./reference.md#missing)",
          "[valid anchor](./reference.md#Reference)",
          "[[Ref]]",
          "```md",
          "[code](./not-a-real-link.md)",
          "```",
        ].join("\n"),
      },
      {
        path: `${root}/reference.md`,
        content: "---\naliases: [Ref]\n---\n# Reference",
      },
      { path: `${root}/nested/Reference.md`, content: "# Duplicate title" },
      { path: `${root}/asset.pdf`, content: "" },
    ];
    files[0].content += "\n[asset](./asset.pdf)";

    expect(inspectDocumentationLinks(files, root).issues).toEqual([
      {
        filePath: `${root}/guide.md`,
        line: 4,
        destination: "./absent.md",
        target: { kind: "link", format: "markdown", occurrence: 1 },
      },
      {
        filePath: `${root}/guide.md`,
        line: 8,
        destination: "./reference.md#missing",
        target: { kind: "link", format: "markdown", occurrence: 2 },
      },
      {
        filePath: `${root}/guide.md`,
        line: 7,
        destination: "Missing note",
        target: { kind: "link", format: "wiki", occurrence: 1 },
      },
    ]);
  });

  it("scores a missing paired document as zero", () => {
    expect(
      calculateDocumentationHealthScore(false, [
        {
          key: "jsdoc",
          label: "JSDoc",
          passed: 1,
          total: 1,
          weight: 20,
        },
      ]),
    ).toBe(0);
  });

  it("normalizes the weighted score across documentation checks", () => {
    expect(
      calculateDocumentationHealthScore(true, [
        {
          key: "jsdoc",
          label: "JSDoc",
          passed: 0,
          total: 1,
          weight: 20,
        },
        {
          key: "description",
          label: "Generated descriptions",
          passed: 1,
          total: 1,
          weight: 10,
        },
        {
          key: "example",
          label: "Usage examples",
          passed: 1,
          total: 1,
          weight: 10,
        },
        {
          key: "link",
          label: "Internal links",
          passed: 0,
          total: 0,
          weight: 10,
        },
      ]),
    ).toBe(60);
  });
});
