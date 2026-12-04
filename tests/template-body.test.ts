import { describe, expect, it } from "vitest";
import { mergeTemplateSections } from "../src/fileSync/markdown/templateBody";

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
});
