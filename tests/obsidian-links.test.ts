import { describe, expect, it, vi } from "vitest";
import * as templateSections from "../src/fileSync/markdown/templateSections";
import {
  linkTargetsDoc,
  matchingTargets,
  obsidianAliases,
  obsidianLinks,
  obsidianTargets,
  replaceObsidianLinks,
} from "../src/fileSync/markdown/obsidianLinks";

describe("Obsidian links", () => {
  it("only scans for block targets when the document body contains a caret", () => {
    const mask = vi.spyOn(templateSections, "maskMarkdownExamples");
    try {
      expect(obsidianTargets("---\ntitle: ^hidden\n---\n# Heading\n")).toEqual([
        { kind: "heading", parts: ["Heading"] },
      ]);
      expect(mask).not.toHaveBeenCalled();

      expect(obsidianTargets("# Heading\n```\nText ^example\n```\nText ^real\n")).toEqual([
        { kind: "heading", parts: ["Heading"] },
        { kind: "block", parts: ["real"] },
      ]);
      expect(mask).toHaveBeenCalledOnce();
    } finally {
      mask.mockRestore();
    }
  });

  it("finds heading and block targets outside comments, code and frontmatter", () => {
    const markdown = [
      "---",
      "title: hidden",
      "---",
      "# Parent",
      "%%",
      "# Hidden",
      "Text ^hidden",
      "%%",
      "> ## Callout heading",
      "Text ^block-id",
      "```md",
      "# Code",
      "Text ^code",
      "```",
      "$$",
      "# Math",
      "$$",
    ].join("\n");
    const targets = obsidianTargets(markdown);
    expect(targets).toEqual([
      { kind: "heading", parts: ["Parent"] },
      { kind: "heading", parts: ["Parent", "Callout heading"] },
      { kind: "block", parts: ["block-id"] },
    ]);
    expect(matchingTargets("parent#callout heading", targets)).toEqual([
      targets[1],
    ]);
    expect(matchingTargets("^block-id", targets)).toEqual([targets[2]]);
    expect(obsidianTargets("---\n---\n# Heading\n")).toEqual([
      { kind: "heading", parts: ["Heading"] },
    ]);
  });

  it("matches multiline headings with tab-indented blockquote and list content", () => {
    const quoted = obsidianTargets("> First\n>\tSecond\n> ---\n");
    const listed = obsidianTargets("- First\n\tSecond\n\t---\n");
    expect(matchingTargets("First\n\tSecond", quoted)).toEqual(quoted);
    expect(matchingTargets("First\n\tSecond", listed)).toEqual(listed);
  });

  it("skips anchor-link parsing when a link opener or anchor delimiter is absent", () => {
    const mask = vi.spyOn(templateSections, "maskMarkdownExamples");
    try {
      expect(obsidianLinks("# Heading\n<https://example.com/#anchor>")).toEqual([]);
      expect(obsidianLinks("[[Note]] [Link](Note.md) [encoded](Note%23anchor)")).toEqual([]);
      expect(mask).not.toHaveBeenCalled();

      expect(obsidianLinks("`[[#example]]`\n[[Note#real]]").map((link) => link.anchor)).toEqual(["real"]);
      expect(mask).toHaveBeenCalledOnce();
    } finally {
      mask.mockRestore();
    }
  });

  it("finds real links but not examples, preserving aliases and encoded destinations", () => {
    const markdown = [
      "`[[#Old]]`",
      "%% [[#Old]] %%",
      "[[#Old|alias]] ![[path/Note#^old]]",
      "[[Note#Old\\|table alias]]",
      "[link](./Note.md#Old%20heading)",
      "",
      "[ref]: ./Note.md#Old",
    ].join("\n");
    const links = obsidianLinks(markdown);
    expect(
      links.map((link) => [link.destination, link.anchor, link.wiki]),
    ).toEqual([
      ["", "Old", true],
      ["path/Note", "^old", true],
      ["Note", "Old", true],
      ["./Note.md", "Old heading", false],
      ["./Note.md", "Old", false],
    ]);
    const updated = replaceObsidianLinks(
      markdown,
      links.map((link) => ({
        link,
        target: { kind: "heading", parts: ["New heading"] },
      })),
    );
    expect(updated).toContain(
      "[[#New heading|alias]] ![[path/Note#New heading]]",
    );
    expect(updated).toContain("[[Note#New heading\\|table alias]]");
    expect(updated).toContain("[link](./Note.md#New%20heading)");
    expect(updated).toContain("`[[#Old]]`");
    expect(updated).toContain("%% [[#Old]] %%");
  });

  it("distinguishes local and explicit paths from ambiguous short links", () => {
    const links = obsidianLinks(
      "[[#Old]] [[Note#Old]] [[docs/Note#Old]] [link](./Note.md#Old) [[Alias#Old]]",
    );
    const source = "/vault/docs/Other.md";
    const target = "/vault/docs/Note.md";
    const aliases = obsidianAliases("---\naliases: [Alias]\n---\n# Old\n");
    expect(
      links.map((link) =>
        linkTargetsDoc(link, source, target, "/vault", aliases),
      ),
    ).toEqual(["no", "ambiguous", "yes", "yes", "ambiguous"]);
    expect(linkTargetsDoc(links[0], target, target, undefined)).toBe(
      "yes",
    );
  });

  it("identifies links in YAML properties for conservative handling", () => {
    const links = obsidianLinks('---\nreference: "[[#Old]]"\n---\n[[#Old]]\n');
    expect(links.map((link) => link.frontmatter)).toEqual([true, false]);
  });
});
