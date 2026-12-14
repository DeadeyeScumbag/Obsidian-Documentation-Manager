import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config", () => ({}));
vi.mock("../src/fileSync/markdown", () => ({}));

import {
  addGeneratedBaseline,
  mergeGeneratedSections,
  readGeneratedBaseline,
} from "../src/fileSync/markdown/generatedCollisions";
import type { TemplateConflict } from "../src/fileSync/markdown/templateMerge";

function header(description: string, table: string, example = "run();") {
  return `---
---
# run
---
<!-- id:functionDescription -->
${description}
<!-- /id:functionDescription -->
## Arguments
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->
<table>${table}</table>
<!-- /id:propsTable -->
<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
${example}
<!-- /id:example -->

### Environment

<!-- id:function-environment -->
Node.
<!-- /id:function-environment -->

## Bugs
---
`;
}

describe("generated Markdown collision remediation", () => {
  it.each([true, false])("automatically preserves manual side effects with prompting %s", async (prompt) => {
    const withSideEffects = (value: string) => header("Original", "Table").replace(
      "### Environment",
      `### Side effects\n\n<!-- id:function-sideEffects -->\n${value}\n<!-- /id:function-sideEffects -->\n\n### Environment`,
    );
    const stored = readGeneratedBaseline(addGeneratedBaseline(withSideEffects("Generated calls.")));
    const existing = stored.header.replace("Generated calls.", "Manually reviewed effects.");
    const choose = vi.fn();
    const result = await mergeGeneratedSections(
      existing, withSideEffects("Updated calls."), stored.baseline, prompt, choose,
    );
    expect(result?.header).toContain("Manually reviewed effects.");
    expect(result?.header).not.toContain("Updated calls.");
    expect(choose).not.toHaveBeenCalled();
    const repeated = await mergeGeneratedSections(
      result!.header, withSideEffects("New calls."), result!.baseline, true, choose,
    );
    expect(repeated?.header).toContain("Manually reviewed effects.");
    expect(choose).not.toHaveBeenCalled();

    const untouched = await mergeGeneratedSections(
      stored.header, withSideEffects("Updated calls."), stored.baseline, true, choose,
    );
    expect(untouched?.header).toContain("Updated calls.");
    expect(choose).not.toHaveBeenCalled();
  });

  it("preserves manual side effects while prompting for other collisions", async () => {
    const original = header("Original", "Table").replace(
      "### Environment",
      "### Side effects\n\n<!-- id:function-sideEffects -->\nGenerated effects.\n<!-- /id:function-sideEffects -->\n\n### Environment",
    );
    const existing = original.replace("Generated effects.", "Manual effects.").replace("Original", "Manual description.");
    const choose = vi.fn(async (conflicts: TemplateConflict[]) => {
      expect(conflicts.map((item) => item.path.at(-1)?.title)).toEqual(["Description"]);
      return new Set<string>();
    });
    const result = await mergeGeneratedSections(existing, original, {}, true, choose);
    expect(result?.header).toContain("Manual effects.");
    expect(result?.header).toContain("Original");
    expect(choose).toHaveBeenCalledOnce();
  });

  it.each(["\n", "\r\n"])("recognizes formatted function and argument headings with %j line endings", async (ending) => {
    const original = header("Original", "Table").replace(/\n/g, ending);
    const stored = readGeneratedBaseline(addGeneratedBaseline(original));
    const existing = stored.header
      .replace(`# run${ending}---`, `# run ${ending} \t${ending}--- `)
      .replace(`## Arguments${ending}---`, `## Arguments \t${ending} \t${ending}--- `)
      .replace("Original", "Manual");
    const choose = vi.fn();

    const result = await mergeGeneratedSections(existing, original, stored.baseline, false, choose);
    expect(result?.header).toContain(`# run ${ending} \t${ending}--- `);
    expect(result?.header.match(/## Arguments/g)).toHaveLength(1);
    expect(result?.header).toContain(`## Arguments \t${ending} \t${ending}--- `);
    expect(result?.header).toContain("Manual");
    expect(choose).not.toHaveBeenCalled();
  });

  it.each([true, false])("keeps the more multiline existing formatting with prompting %s", async (prompt) => {
    const generated = header("First\nSecond", "Table");
    const stored = readGeneratedBaseline(addGeneratedBaseline(generated));
    const existing = stored.header.replace("First\nSecond", "First \t\n \t\nSecond  \n");
    const choose = vi.fn();

    const result = await mergeGeneratedSections(existing, generated, stored.baseline, prompt, choose);
    expect(result?.header).toBe(existing);
    expect(choose).not.toHaveBeenCalled();
    const repeated = await mergeGeneratedSections(result!.header, generated, result!.baseline, true, choose);
    expect(repeated?.header).toBe(existing);
    expect(choose).not.toHaveBeenCalled();
  });

  it.each([
    ["First Second", "First\nSecond", "First\nSecond"],
    ["First\nSecond", "First Second", "First\nSecond"],
    ["  First\nSecond", "First\nSecond", "  First\nSecond"],
    ["First\t Second", "First Second", "First\t Second"],
  ])("automatically resolves whitespace between %j and %j", async (existingText, generatedText, selectedText) => {
    const existing = header(existingText, "Table");
    const generated = header(generatedText, "Table");
    const choose = vi.fn();
    const result = await mergeGeneratedSections(existing, generated, {}, true, choose);
    expect(choose).not.toHaveBeenCalled();
    expect(result?.header).toBe(header(selectedText, "Table"));
  });

  it.each([
    ["FirstSecond", "First Second"],
    ["First\nManual", "First\nGenerated"],
  ])("still prompts for meaningful differences between %j and %j", async (existingText, generatedText) => {
    const existing = header(existingText, "Table");
    const generated = header(generatedText, "Table");
    const choose = vi.fn(async (conflicts: TemplateConflict[]) => new Set(conflicts.map((item) => item.key)));
    const result = await mergeGeneratedSections(existing, generated, {}, true, choose);
    expect(choose).toHaveBeenCalledOnce();
    expect(result?.header).toContain(existingText);
  });

  it("only prompts for substantive collisions when another section differs in spacing", async () => {
    const generated = header("Original", "Table");
    const stored = readGeneratedBaseline(addGeneratedBaseline(generated));
    const existing = stored.header.replace("# run\n---", "# run \n \n--- ")
      .replace("Original", "Manual");
    const choose = vi.fn(async (conflicts: TemplateConflict[]) => {
      expect(conflicts.map((item) => item.path.at(-1)?.title)).toEqual(["Description"]);
      return new Set(conflicts.map((item) => item.key));
    });

    const result = await mergeGeneratedSections(existing, generated, stored.baseline, true, choose);
    expect(choose).toHaveBeenCalledOnce();
    expect(result?.header).toContain("# run \n \n--- ");
    expect(result?.header).toContain("Manual");
  });

  it("saves edited selected content and remembers it across later syncs", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("Original", "Manual");
    const incoming = header("Generated", "Table");
    const choose = vi.fn(async (conflicts: TemplateConflict[]) => ({
      keepExisting: new Set<string>(),
      edits: new Map([[conflicts[0].key, "Edited generated content"]]),
    }));
    const first = await mergeGeneratedSections(existing, incoming, stored.baseline, true, choose);
    expect(first?.header).toContain("Edited generated content");
    expect(first?.header).not.toContain("Manual");
    const again = await mergeGeneratedSections(first!.header, incoming, first!.baseline, true, choose);
    expect(again?.header).toContain("Edited generated content");
    expect(choose).toHaveBeenCalledOnce();
  });

  it("preserves edits to an original section that is absent from the new generation", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table", "Old example")));
    const existing = stored.header.replace("Old example", "Manual example");
    const incoming = header("Original", "Table").replace(/<!-- id:example -->[\s\S]*?<!-- \/id:example -->\n/, "");
    const result = await mergeGeneratedSections(existing, incoming, stored.baseline, true, async (conflicts) => ({
      keepExisting: new Set([conflicts[0].key]),
      edits: new Map([[conflicts[0].key, "Edited manual example"]]),
    }));
    expect(result?.header).toContain("Edited manual example");
  });

  it("rejects edits that change generated section boundaries", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("Original", "Manual");
    await expect(mergeGeneratedSections(existing, header("Generated", "Table"), stored.baseline, true, async (conflicts) => ({
      keepExisting: new Set([conflicts[0].key]),
      edits: new Map([[conflicts[0].key, "Text\n<!-- /id:functionDescription -->\nOther"]]),
    }))).rejects.toThrow("section markers");
  });

  it.each(["keepExisting", "edits"] as const)("rejects unknown conflict keys in %s", async (field) => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("Original", "Manual");
    const incoming = header("Generated", "Table");

    await expect(mergeGeneratedSections(existing, incoming, stored.baseline, true, async (conflicts) => ({
      keepExisting: new Set(field === "keepExisting" ? [conflicts[0].key, "unknown"] : [conflicts[0].key]),
      edits: new Map(field === "edits" ? [["unknown", "Edited"]] : []),
    }))).rejects.toThrow("Invalid generated-section conflict selection.");
  });

  it("updates untouched sections and independently applies selected manual and generated versions", async () => {
    const original = header("Original", "Old table");
    const stored = readGeneratedBaseline(addGeneratedBaseline(original));
    const existing = stored.header.replace("Original", "Manual description").replace("Old table", "Manual table");
    const incoming = header("Generated description", "Generated table", "newRun();");
    const choose = vi.fn(async (conflicts: TemplateConflict[]) => {
      expect(conflicts.map((item) => item.path.at(-1)?.title)).toEqual(["Description", "Property table"]);
      return new Set([conflicts[0].key]);
    });
    const result = await mergeGeneratedSections(existing, incoming, stored.baseline, true, choose);
    expect(result?.header).toContain("Manual description");
    expect(result?.header).toContain("<table>Generated table</table>");
    expect(result?.header).toContain("newRun();");
    expect(result?.header).not.toContain("Manual table");
  });

  it("does not re-prompt for an accepted original until either version changes", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("Original", "Manual");
    const generated = header("New", "Table");
    const keep = vi.fn(async (conflicts: import("../src/fileSync/markdown/templateMerge").TemplateConflict[]) => new Set(conflicts.map((item) => item.key)));
    const first = await mergeGeneratedSections(existing, generated, stored.baseline, true, keep);
    expect(keep).toHaveBeenCalledOnce();
    const again = await mergeGeneratedSections(first!.header, generated, first!.baseline, true, keep);
    expect(keep).toHaveBeenCalledOnce();
    await mergeGeneratedSections(again!.header.replace("Manual", "Another edit"), generated, again!.baseline, true, keep);
    await mergeGeneratedSections(again!.header, header("Newer", "Table"), again!.baseline, true, keep);
    expect(keep).toHaveBeenCalledTimes(3);
  });

  it("preserves edits when disabled and prompts if enabled later", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("Original", "Manual");
    const choose = vi.fn(async (conflicts: import("../src/fileSync/markdown/templateMerge").TemplateConflict[]) => new Set(conflicts.map((item) => item.key)));
    const preserved = await mergeGeneratedSections(existing, header("New", "Table"), stored.baseline, false, choose);
    expect(choose).not.toHaveBeenCalled();
    expect(preserved?.header).toContain("Manual");
    await mergeGeneratedSections(preserved!.header, header("New", "Table"), preserved!.baseline, true, choose);
    expect(choose).toHaveBeenCalledOnce();
  });

  it("preserves and prompts for manual text between generated blocks", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("## Arguments", "A manual note.\n\n## Arguments");
    const choose = vi.fn(async (conflicts: import("../src/fileSync/markdown/templateMerge").TemplateConflict[]) => {
      expect(conflicts.some((item) => item.path.at(-1)?.title === "Layout after Description")).toBe(true);
      return new Set(conflicts.map((item) => item.key));
    });
    const result = await mergeGeneratedSections(existing, header("New", "Table"), stored.baseline, true, choose);
    expect(result?.header).toContain("A manual note.");
    expect(result?.header).toContain("New");
  });

  it("preserves removed manual sections and permits choosing their removal", async () => {
    const original = header("Original", "Table", "Old example");
    const stored = readGeneratedBaseline(addGeneratedBaseline(original));
    const existing = stored.header.replace("Old example", "Manual example");
    const generated = header("Original", "Table").replace(/<!-- id:example -->[\s\S]*?<!-- \/id:example -->\n/, "");
    const choose = vi.fn(async (conflicts: import("../src/fileSync/markdown/templateMerge").TemplateConflict[]) => {
      expect(conflicts[0].template).toBeUndefined();
      return new Set([conflicts[0].key]);
    });
    const keep = await mergeGeneratedSections(existing, generated, stored.baseline, true, choose);
    expect(keep?.header).toContain("Manual example");
    const repeated = await mergeGeneratedSections(keep!.header, generated, keep!.baseline, true, choose);
    expect(choose).toHaveBeenCalledOnce();
    expect(repeated?.header).toContain("Manual example");
    const remove = await mergeGeneratedSections(existing, generated, stored.baseline, true, async () => new Set());
    expect(remove?.header).not.toContain("Manual example");
    expect(remove?.header).not.toContain("<!-- id:example -->");
  });

  it("respects a manually removed section when chosen and keeps that choice on later syncs", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table", "Old example")));
    const existing = stored.header.replace(/<!-- id:example -->[\s\S]*?<!-- \/id:example -->\n/, "");
    const incoming = header("Original", "Table", "New example");
    const choose = vi.fn(async (conflicts: import("../src/fileSync/markdown/templateMerge").TemplateConflict[]) => {
      expect(conflicts[0].existing).toBeUndefined();
      return new Set([conflicts[0].key]);
    });

    const first = await mergeGeneratedSections(existing, incoming, stored.baseline, true, choose);
    expect(first?.header).not.toContain("New example");
    const repeated = await mergeGeneratedSections(first!.header, incoming, first!.baseline, true, choose);
    expect(choose).toHaveBeenCalledOnce();
    expect(repeated?.header).not.toContain("New example");
  });

  it("preserves a removed function section until its generated version changes", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = "---\n---\n## Bugs\n---\n";
    const incoming = header("Original", "Table");
    const choose = vi.fn(async (conflicts: import("../src/fileSync/markdown/templateMerge").TemplateConflict[]) => {
      expect(conflicts[0].path[0].title).toBe("run");
      expect(conflicts[0].existing).toBeUndefined();
      return new Set([conflicts[0].key]);
    });
    const first = await mergeGeneratedSections(existing, incoming, stored.baseline, true, choose);
    expect(first?.header).not.toContain("# run");
    const repeated = await mergeGeneratedSections(first!.header, incoming, first!.baseline, true, choose);
    expect(choose).toHaveBeenCalledOnce();
    expect(repeated?.header).not.toContain("# run");
    await mergeGeneratedSections(repeated!.header, header("Updated", "Table"), repeated!.baseline, true, choose);
    expect(choose).toHaveBeenCalledTimes(2);
  });

  it("preserves multiple removed functions and still rejects a renamed remaining heading", async () => {
    const section = (name: string) => `# ${name}\n---\n<!-- id:functionDescription -->\nDescription\n<!-- /id:functionDescription -->\n`;
    const generated = ["first", "second", "third"].map(section).join("");
    const stored = readGeneratedBaseline(addGeneratedBaseline(generated));
    const existing = section("third");
    const choose = vi.fn(async (conflicts: TemplateConflict[]) => {
      expect(conflicts.map((item) => item.path[0].title)).toEqual(["first", "second"]);
      return new Set(conflicts.map((item) => item.key));
    });

    const result = await mergeGeneratedSections(existing, generated, stored.baseline, true, choose);
    expect(result?.header).toBe(existing);
    await mergeGeneratedSections(result!.header, generated, result!.baseline, true, choose);
    expect(choose).toHaveBeenCalledOnce();
    await expect(mergeGeneratedSections(section("renamed"), generated, stored.baseline, true, choose))
      .rejects.toThrow("heading changed");
  });

  it("does not overwrite an unrecognized changed function heading", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const renamed = stored.header.replace("# run\n", "# renamed\n");
    await expect(mergeGeneratedSections(renamed, header("Original", "Table"), stored.baseline, true, async () => new Set()))
      .rejects.toThrow("heading changed");
  });

  it("adds a newly generated function without treating it as a manual deletion", async () => {
    const existing = "---\n---\n## Bugs\n---\n";
    const choose = vi.fn();
    const result = await mergeGeneratedSections(existing, header("New", "Table"), {}, true, choose);
    expect(choose).not.toHaveBeenCalled();
    expect(result?.header).toContain("# run\n---");
  });

  it("leaves the document unchanged on cancellation and rejects corrupt baselines", async () => {
    const stored = readGeneratedBaseline(addGeneratedBaseline(header("Original", "Table")));
    const existing = stored.header.replace("Original", "Manual");
    expect(await mergeGeneratedSections(existing, header("New", "Table"), stored.baseline, true, async () => undefined)).toBeUndefined();
    expect(() => readGeneratedBaseline("header\n<!-- odm:generated-baseline:bad! -->")).toThrow("Invalid generated-section baseline");
  });
});
