import { describe, expect, it, vi } from "vitest";
import {
  mergeTemplateSections,
  updateComponentTemplate,
} from "../src/fileSync/markdown/templateBody";
import {
  addTemplateBaseline,
  createTemplateBaseline,
  parseTemplateSections,
  readTemplateBaseline,
} from "../src/fileSync/markdown/templateSections";
import {
  mergeTemplateBody,
  type TemplateConflict,
} from "../src/fileSync/markdown/templateMerge";

describe("baseline-aware template merge", () => {
  it("preserves checked shared tasks and prompts when their shared section changes", async () => {
    const previous = "# To Do\n## Platform\n- [ ] Shared check\n";
    const existing = previous.replace("[ ]", "[x]");
    const unchanged = await mergeTemplateBody(
      existing,
      previous,
      "view",
      createTemplateBaseline("view", previous),
      async () => {
        throw new Error("Unexpected conflict");
      },
    );
    expect(unchanged?.body).toBe(existing);

    const next = `${previous}- [ ] New check\n`;
    const changed = await mergeTemplateBody(
      existing,
      next,
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts) => {
        expect(conflicts).toHaveLength(1);
        expect(conflicts[0].reason).toBe("changed");
        return new Set([conflicts[0].key]);
      },
    );
    expect(changed?.body).toBe(existing);
  });

  it("reuses existing baselines for formatted, multiline, and Unicode headings", async () => {
    const previous =
      "# **Title** &amp; `x`  ###\r\nOld\r\n\r\nA  \r\n  B\r\n---\r\nDefault\r\n# \u00a0Space\u00a0\r\nDefault\r\n";
    const parent = { level: 1, title: "**Title** &amp; `x`", occurrence: 1 };
    const baseline = {
      version: 1 as const,
      componentType: "view",
      sections: [
        {
          path: [],
          hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
          ambiguous: false,
        },
        {
          path: [parent],
          hash: "4c57f4059051030d6a970d7eabe086bea3b7b28bf2a7cc23161acf62ce658785",
          ambiguous: false,
        },
        {
          path: [parent, { level: 2, title: "A  \n  B", occurrence: 1 }],
          hash: "87b3081c765b9385b5411995d5d0a7a123352c4ee9d45fbe9f77f074b920cf20",
          ambiguous: false,
        },
        {
          path: [{ level: 1, title: "\u00a0Space\u00a0", occurrence: 1 }],
          hash: "c74bb868e28fd8ead1a0a2da73d6c328e1430791095b2bb52b5be062210de730",
          ambiguous: false,
        },
      ],
    };
    expect(createTemplateBaseline("view", previous)).toEqual(baseline);
    const existing = previous.replace("Default", "User edit");
    const template = previous.replace("Old", "New");
    const choose = vi.fn();
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      baseline,
      choose,
    );
    expect(result?.body).toBe(existing.replace("Old", "New"));
    expect(choose).not.toHaveBeenCalled();
  });

  it("updates untouched sections and retains edits when their template is unchanged", async () => {
    const previous = "# Updated\nOld default\n# Edited\nDefault\n";
    const existing = "# Updated\nOld default\n# Edited\nUser edit\n";
    const template = "# Updated\nNew default\n# Edited\nDefault\n";
    const choose = vi.fn();
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      createTemplateBaseline("view", previous),
      choose,
    );
    expect(result?.body).toBe("# Updated\nNew default\n# Edited\nUser edit\n");
    expect(result?.baseline).toEqual(createTemplateBaseline("view", template));
    expect(choose).not.toHaveBeenCalled();
  });

  it("asks about concurrent edits and applies choices independently", async () => {
    const previous = "# First\nOld\n# Second\nOld\n";
    const existing = "# First\nUser first\n# Second\nUser second\n";
    const template = "# First\nNew first\n# Second\nNew second\n";
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts) => {
        expect(conflicts.map((item) => item.reason)).toEqual([
          "changed",
          "changed",
        ]);
        return new Set([conflicts[0].key]);
      },
    );
    expect(result?.body).toBe("# First\nUser first\n# Second\nNew second\n");
  });

  it("prompts for existing content without a baseline and leaves everything unchanged on cancellation", async () => {
    const existing = "# Same\nSame\n# Different\nUser\n# Removed\nNotes\n";
    const template = "# Same\nSame\n# Different\nDefault\n# Added\nNew\n";
    let seen: TemplateConflict[] = [];
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      undefined,
      async (conflicts) => {
        seen = conflicts;
        return undefined;
      },
    );
    expect(result).toBeUndefined();
    expect(seen.map((item) => [item.path.at(-1)?.title, item.reason])).toEqual([
      ["Different", "unknown"],
      ["Removed", "removed"],
    ]);
  });

  it("uses older heading identities when migrating comments and removed sections", async () => {
    const previous = "# Notes %%hidden%%\nDefault\n";
    const baseline = createTemplateBaseline("view", previous);
    baseline.sections[1].path[0].title = "Notes %%hidden%%";
    const template = previous.replace("Default", "Updated");
    const choose = vi.fn();
    const unchanged = await mergeTemplateBody(
      previous,
      template,
      "view",
      baseline,
      choose,
    );
    expect(unchanged?.body).toBe(template);
    expect(choose).not.toHaveBeenCalled();

    const existing = previous.replace("Default", "User edit");
    const removed = await mergeTemplateBody(
      existing,
      "",
      "view",
      baseline,
      async (conflicts) => {
        expect(conflicts.map((item) => item.reason)).toEqual(["removed"]);
        return new Set(conflicts.map((item) => item.key));
      },
    );
    expect(removed?.body).toBe(existing);
  });

  it("treats colliding older heading identities as ambiguous", async () => {
    const previous = "# Notes %%first%%\nFirst\n# Notes %%second%%\nSecond\n";
    const baseline = createTemplateBaseline("view", previous);
    baseline.sections[1].path[0].title = "Notes %%first%%";
    baseline.sections[2].path[0].title = "Notes %%second%%";
    baseline.sections[2].path[0].occurrence = 1;
    const existing = previous
      .replace("First", "User first")
      .replace("Second", "User second");
    const template = previous
      .replace("First", "Updated first")
      .replace("Second", "Updated second");
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      baseline,
      async (conflicts) => {
        expect(conflicts.map((item) => item.reason)).toEqual([
          "ambiguous",
          "ambiguous",
        ]);
        return new Set(conflicts.map((item) => item.key));
      },
    );
    expect(result?.body).toBe(existing);
  });

  it("does not treat an unclosed heading comment delimiter as a legacy block comment", async () => {
    const template = "# %%\nDefault\n";
    const existing = template.replace("Default", "User edit");
    const choose = vi.fn();
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      createTemplateBaseline("view", template),
      choose,
    );
    expect(result?.body).toBe(existing);
    expect(choose).not.toHaveBeenCalled();
  });

  it("preserves deleted sections when the template is unchanged and prompts if it changes", async () => {
    const previous = "# Deleted\nOld\n# Kept\nSame\n";
    const baseline = createTemplateBaseline("view", previous);
    const existing = "# Kept\nSame\n";
    const unchanged = await mergeTemplateBody(
      existing,
      previous,
      "view",
      baseline,
      async () => {
        throw new Error("Unexpected conflict");
      },
    );
    expect(unchanged?.body).toBe(existing);
    const changed = await mergeTemplateBody(
      existing,
      "# Deleted\nNew\n# Kept\nSame\n",
      "view",
      baseline,
      async (conflicts) => {
        expect(conflicts[0].existing).toBeUndefined();
        return new Set([conflicts[0].key]);
      },
    );
    expect(changed?.body).toBe(existing);
  });

  it("only reports sections that will be added automatically", async () => {
    const previous = "# Deleted\nOld\n# Removed\nOld\n";
    const existing = "# Removed\nUser edit\n";
    const template = "# Deleted\nOld\n# Added\nNew\n";
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts, additions) => {
        expect(conflicts.map((item) => item.path.at(-1)?.title)).toEqual([
          "Removed",
        ]);
        expect(
          additions.map((item) => [item.path.at(-1)?.title, item.content]),
        ).toEqual([["Added", "# Added\nNew\n"]]);
        return new Set(conflicts.map((item) => item.key));
      },
    );
    expect(result?.body).toBe("# Added\nNew\n# Removed\nUser edit\n");
  });

  it("allows removed children to be kept independently and reparented", async () => {
    const previous =
      "# Parent\nParent text\n## Child\nChild text\n# Next\nNext text\n";
    const result = await mergeTemplateBody(
      previous,
      "# Next\nNext text\n",
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts) =>
        new Set(
          conflicts
            .filter((item) => item.path.at(-1)?.title === "Child")
            .map((item) => item.key),
        ),
    );
    expect(result?.body).toBe("## Child\nChild text\n# Next\nNext text\n");
  });

  it("does not prompt again for a retained removed section on later syncs", async () => {
    const previous = "# Removed\nNotes\n# Kept\nText\n";
    const template = "# Kept\nText\n";
    const first = await mergeTemplateBody(
      previous,
      template,
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts) => new Set(conflicts.map((item) => item.key)),
    );
    if (!first) throw new Error("Merge unexpectedly cancelled.");
    const choose = vi.fn();
    const second = await mergeTemplateBody(
      first.body,
      template,
      "view",
      first.baseline,
      choose,
    );
    expect(second?.body).toBe(first.body);
    expect(choose).not.toHaveBeenCalled();
  });

  it("keeps local subsections in their parent while adding new template sections", async () => {
    const previous = "# Parent\nText\n## First\nOld\n## Last\nLast\n";
    const existing =
      "# Parent\nText\n## First\nOld\n## Local\nNotes\n## Last\nLast\n";
    const template =
      "# Parent\nText\n## First\nNew\n## Added\nAdded\n## Last\nLast\n";
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts) => new Set(conflicts.map((item) => item.key)),
    );
    expect(result?.body).toBe(
      "# Parent\nText\n## First\nNew\n## Added\nAdded\n## Local\nNotes\n## Last\nLast\n",
    );
  });

  it("prompts on ambiguous duplicates and retains matching marked content", async () => {
    const previous = "# Repeated\nOld one\n# Repeated\nOld two\n";
    const existing = "# Repeated\nUser one\n# Repeated\nUser two\n";
    const result = await mergeTemplateBody(
      existing,
      "# Repeated\nNew one\n# Repeated\nNew two\n",
      "view",
      createTemplateBaseline("view", previous),
      async (conflicts) => {
        expect(conflicts.map((item) => item.reason)).toEqual([
          "ambiguous",
          "ambiguous",
        ]);
        return new Set(conflicts.map((item) => item.key));
      },
    );
    expect(result?.body).toBe(existing);

    const marked =
      "<!-- section:notes -->\nUser notes\n<!-- /section:notes -->\n";
    const newTemplate =
      "# Heading\nNew\n<!-- section:notes -->\nDefault\n<!-- /section:notes -->\n";
    const markedResult = await mergeTemplateBody(
      `# Heading\nOld\n${marked}`,
      newTemplate,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(markedResult?.body).toContain(marked);
  });

  it("rejects ambiguous marked sections and choices that split a marker pair", async () => {
    const duplicated =
      "<!-- section:notes -->one<!-- /section:notes -->\n<!-- section:notes -->two<!-- /section:notes -->";
    await expect(
      mergeTemplateBody(
        duplicated,
        duplicated,
        "view",
        undefined,
        async () => new Set(),
      ),
    ).rejects.toThrow("Duplicate template section marker");

    const existing =
      "# First\n<!-- section:notes -->\n# Second\n<!-- /section:notes -->\n";
    const template = "# First\nNo marker\n# Second\nNo marker\n";
    await expect(
      mergeTemplateBody(
        existing,
        template,
        "view",
        undefined,
        async (conflicts) =>
          new Set(
            conflicts
              .filter((conflict) => conflict.path.at(-1)?.title === "First")
              .map((conflict) => conflict.key),
          ),
      ),
    ).rejects.toThrow("Unmatched template section marker");
  });

  it("does not interpret section marker examples inside fenced code as editable sections", async () => {
    const previous =
      "# Example\n```md\n<!-- section:notes -->\nOld example\n<!-- /section:notes -->\n```\n";
    const template = previous.replace("Old example", "New example");
    const result = await mergeTemplateBody(
      previous,
      template,
      "view",
      createTemplateBaseline("view", previous),
      async () => {
        throw new Error("Unexpected conflict");
      },
    );
    expect(result?.body).toBe(template);

    const unpaired = "# Example\n```md\n<!-- section:notes -->\n```\n";
    await expect(
      mergeTemplateBody(
        unpaired,
        unpaired,
        "view",
        undefined,
        async () => new Set(),
      ),
    ).resolves.toMatchObject({ body: unpaired });
  });

  it("preserves real marked content without copying fenced examples", () => {
    const existing =
      "```md\r\n<!-- section:notes -->\r\nOld example\r\n<!-- /section:notes -->\r\n```\r\n" +
      "<!-- section:notes -->\r\nUser notes\r\n<!-- /section:notes -->\r\n";
    const template = existing
      .replace("Old example", "New example")
      .replace("User notes", "Default notes");
    expect(mergeTemplateSections(existing, template)).toBe(
      template.replace("Default notes", "User notes"),
    );
  });

  it("ignores inline-code examples while preserving real sections with the same ID", () => {
    const existing =
      "😀 `<!-- section:notes -->old example<!-- /section:notes -->`\r\n" +
      "<!-- section:notes -->\r\nUser notes\r\n<!-- /section:notes -->\r\n";
    const template = existing
      .replace("old example", "new example")
      .replace("User notes", "Default notes");
    expect(mergeTemplateSections(existing, template)).toBe(
      template.replace("Default notes", "User notes"),
    );
  });

  it("handles unmatched, multiline and differently sized inline-code delimiters", async () => {
    const example = [
      "# Example",
      "A `<!-- section:unmatched -->` example.",
      "`` `<!-- section:multi -->",
      "example<!-- /section:multi -->` ``",
      "A stray ` before <!-- section:real -->User<!-- /section:real -->",
      "",
    ].join("\r\n");
    const template = example.replace("User", "Default");
    const result = await mergeTemplateBody(
      example,
      template,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(example);
  });

  it("recognizes escaped backticks and code examples inside lists and blockquotes", async () => {
    const body = [
      "- `<!-- section:list -->`",
      "> ``<!-- section:quote --> ` example``",
      "\\` <!-- section:real -->User<!-- /section:real --> \\`",
      "",
    ].join("\n");
    const result = await mergeTemplateBody(
      body,
      body.replace("User", "Default"),
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
  });

  it("does not treat backticks in separate table cells as an inline code span", async () => {
    const existing =
      "| First | Second | Third |\n| --- | --- | --- |\n" +
      "| `open | <!-- section:notes -->User<!-- /section:notes --> | ` |\n";
    const template = existing.replace("User", "Default");
    const result = await mergeTemplateBody(
      existing,
      template,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(existing);
  });

  it("ignores escaped markers and markers in link titles and reference definitions", async () => {
    const body = [
      "\\<!-- section:notes -->",
      '[link](https://example.test "<!-- section:notes -->")',
      "",
      '[ref]: https://example.test "<!-- section:notes -->"',
      "",
      "<!-- section:notes -->User<!-- /section:notes -->",
    ].join("\n");
    const template = body.replace("User", "Default");
    const result = await mergeTemplateBody(
      body,
      template,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
  });

  it("ignores markers in HTML attributes and code elements but keeps real comments in containers", async () => {
    const body = [
      '<div title="<!-- section:notes -->">',
      '<script>const text = "<!-- section:notes -->";</script>',
      "<pre><!-- section:notes --></pre>",
      "<code><!-- section:notes --></code>",
      "<!-- section:notes -->User<!-- /section:notes -->",
      "</div>",
    ].join("\n");
    const template = body.replace("User", "Default");
    const result = await mergeTemplateBody(
      body,
      template,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
  });

  it("ignores inline HTML code examples without hiding nearby real markers", async () => {
    const body =
      "Example <code><!-- section:notes --></code> and " +
      "<!-- section:notes -->User<!-- /section:notes -->.";
    const template = body.replace("User", "Default");
    const result = await mergeTemplateBody(
      body,
      template,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
  });

  it("ignores markers and headings inside Obsidian comments", async () => {
    const body = [
      "# Parent %%hidden label%%",
      "%% <!-- section:notes --> %%",
      "%%",
      "# Hidden",
      "<!-- section:notes -->",
      "%%",
      "<!-- section:notes -->User<!-- /section:notes -->",
      "# Next",
    ].join("\n");
    const result = await mergeTemplateBody(
      body,
      body.replace("User", "Default"),
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
    expect(
      parseTemplateSections(body).map((section) =>
        section.path.map((part) => part.title),
      ),
    ).toEqual([[], ["Parent"], ["Next"]]);
    expect(
      parseTemplateSections(body.replace("hidden label", "another label"))[1]
        .path,
    ).toEqual(parseTemplateSections(body)[1].path);
  });

  it("does not start Obsidian comments inside code, math, HTML attributes, or escapes", async () => {
    const body = [
      "`%%` and $%%$ and \\%\\%",
      '<span title="%%">text</span>',
      "```md",
      "%%",
      "```",
      "<!-- section:notes -->User<!-- /section:notes -->",
    ].join("\n");
    const result = await mergeTemplateBody(
      body,
      body.replace("User", "Default"),
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
  });

  it("ignores marker and heading examples in math while preserving real sections", async () => {
    const body = [
      "# Parent",
      "$<!-- section:notes -->$",
      "$$",
      "# Not a heading",
      "<!-- section:notes -->",
      "$$",
      "<!-- section:notes -->User<!-- /section:notes -->",
      "# Next",
    ].join("\n");
    const template = body.replace("User", "Default");
    const result = await mergeTemplateBody(
      body,
      template,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(body);
    expect(
      parseTemplateSections(body).map((section) =>
        section.path.map((part) => part.title),
      ),
    ).toEqual([[], ["Parent"], ["Next"]]);
  });

  it("preserves nested marked sections when their outer marker is removed or added", async () => {
    const existing =
      "<!-- section:outer -->Outer <!-- section:inner -->User<!-- /section:inner --><!-- /section:outer -->";
    const inner = "<!-- section:inner -->Default<!-- /section:inner -->";
    const removed = await mergeTemplateBody(
      existing,
      inner,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(removed?.body).toBe(inner.replace("Default", "User"));

    const added = `<!-- section:new -->New ${inner}<!-- /section:new -->`;
    const result = await mergeTemplateBody(
      existing,
      added,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(result?.body).toBe(added.replace("Default", "User"));

    const both = `<!-- section:outer -->Default ${inner}<!-- /section:outer -->`;
    const unchangedOuter = await mergeTemplateBody(
      existing,
      both,
      "view",
      undefined,
      async () => new Set(),
    );
    expect(unchangedOuter?.body).toBe(existing);
  });

  it("adapts preserved content when sections move into and out of callouts", () => {
    const plain =
      "<!-- section:notes -->\r\nUser\r\n> Nested quote\r\n<!-- /section:notes -->";
    const callout =
      "> [!note]\r\n> <!-- section:notes -->\r\n> Default\r\n> <!-- /section:notes -->";
    const movedIn =
      "> [!note]\r\n> <!-- section:notes -->\r\n> User\r\n> > Nested quote\r\n> <!-- /section:notes -->";
    expect(mergeTemplateSections(plain, callout)).toBe(movedIn);
    expect(
      mergeTemplateSections(movedIn, plain.replace("User", "Default")),
    ).toBe(plain);
    const spaced =
      "> [!note]\n>   <!-- section:notes -->\n>   Default\n>   <!-- /section:notes -->";
    expect(
      mergeTemplateSections(plain.replace(/\r\n/g, "\n"), spaced),
    ).toContain("> User\n> > Nested quote\n> <!-- /section:notes -->");
  });
});

describe("template sections and baseline", () => {
  it("parses independent hierarchical sections without treating code or comments as headings", () => {
    const markdown = [
      "Introduction",
      "# Parent",
      "Parent text",
      "```md",
      "# Not a heading",
      "```",
      "<!--",
      "## Also not a heading",
      "-->",
      "## Child",
      "Child text",
      "",
      "Other child",
      "-----------",
      "Other text",
      "# Next",
      "End",
    ].join("\r\n");
    const sections = parseTemplateSections(markdown);
    expect(
      sections.map((section) => section.path.map((part) => part.title)),
    ).toEqual([
      [],
      ["Parent"],
      ["Parent", "Child"],
      ["Parent", "Other child"],
      ["Next"],
    ]);
    expect(sections.map((section) => section.content).join("")).toBe(markdown);
    expect(sections[1].content).toContain("# Not a heading");
    expect(sections[1].content).not.toContain("Child text");
  });

  it("marks repeated headings and their descendants ambiguous", () => {
    const sections = parseTemplateSections(
      "# Same\n## Child\n# Same\n## Child\n# Unique\n",
    );
    expect(sections.map((section) => section.ambiguous)).toEqual([
      false,
      true,
      true,
      true,
      true,
      false,
    ]);
    expect(sections[1].path[0].occurrence).toBe(1);
    expect(sections[3].path[0].occurrence).toBe(2);
  });

  it("keeps list and blockquote headings within their top-level section", () => {
    const markdown =
      "# Parent\n- ## List heading\n  List text\n\n> [!note]\n> ## Quote heading\n> Quote text\n\n# Next\n";
    const sections = parseTemplateSections(markdown);
    expect(
      sections.map((section) => section.path.map((part) => part.title)),
    ).toEqual([[], ["Parent"], ["Next"]]);
    expect(sections[1].content).toContain("> ## Quote heading");
    expect(sections[1].content).toContain("- ## List heading");
  });

  it("round-trips baseline metadata and rejects malformed or duplicate metadata", () => {
    const baseline = createTemplateBaseline(
      "view",
      "Preamble\n# Title\nDefault\n",
    );
    const header = "<!-- component-type:view -->\n";
    const withBaseline = addTemplateBaseline(header, baseline);
    expect(readTemplateBaseline(withBaseline)).toEqual({ header, baseline });
    expect(
      createTemplateBaseline("view", "Preamble\n# Title\nChanged\n").sections[1]
        .hash,
    ).not.toBe(baseline.sections[1].hash);
    expect(() =>
      readTemplateBaseline("\n<!-- odm:template-baseline:! -->"),
    ).toThrow();
    expect(() => readTemplateBaseline(withBaseline + withBaseline)).toThrow(
      "Duplicate",
    );
  });
});

describe("mergeTemplateSections", () => {
  it("preserves matching sections and regenerates the rest of the body", () => {
    const existingBody = [
      "Old introductory text",
      "<!-- section:notes -->",
      "User notes",
      "<!-- /section:notes -->",
      "Old footer",
    ].join("\n");
    const template = [
      "Updated introductory text",
      "<!-- section:notes -->",
      "Default notes",
      "<!-- /section:notes -->",
      "Updated footer",
    ].join("\n");

    expect(mergeTemplateSections(existingBody, template)).toBe(
      [
        "Updated introductory text",
        "<!-- section:notes -->",
        "User notes",
        "<!-- /section:notes -->",
        "Updated footer",
      ].join("\n"),
    );
  });

  it("uses template defaults for sections that do not exist in the old body", () => {
    const template =
      "<!-- section:example -->\nDefault example\n<!-- /section:example -->";

    expect(mergeTemplateSections("Unmarked content", template)).toBe(template);
  });

  it("drops preserved sections that are no longer in the template", () => {
    const existingBody =
      "<!-- section:removed -->\nOld content\n<!-- /section:removed -->";

    expect(mergeTemplateSections(existingBody, "New template")).toBe(
      "New template",
    );
  });

  it("updates the component marker and template while preserving shared sections", () => {
    const bodyMarker = "\n<!-- DOC-BODY -->\n";
    const markdown =
      [
        "---",
        "componentType: view",
        "---",
        "<!-- component-type:view -->",
      ].join("\n") +
      bodyMarker +
      [
        "Old template",
        "<!-- section:notes -->",
        "User notes",
        "<!-- /section:notes -->",
      ].join("\n");
    const template = [
      "New template",
      "<!-- section:notes -->",
      "Default notes",
      "<!-- /section:notes -->",
    ].join("\n");

    expect(
      updateComponentTemplate(markdown, bodyMarker, "text", template),
    ).toBe(
      [
        "---",
        "componentType: view",
        "---",
        "<!-- component-type:text -->",
      ].join("\n") +
        bodyMarker +
        [
          "New template",
          "<!-- section:notes -->",
          "User notes",
          "<!-- /section:notes -->",
        ].join("\n"),
    );
  });
});
