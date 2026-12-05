import { describe, expect, it } from "vitest";
import {
  mergeTemplateSections,
  updateComponentTemplate,
} from "../src/fileSync/markdown/templateBody";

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
