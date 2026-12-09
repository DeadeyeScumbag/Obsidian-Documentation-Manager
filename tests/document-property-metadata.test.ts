import { expect, it } from "vitest";
import {
  readDocumentPropertyDefinitions,
  removeDocumentPropertyDefinition,
  writeDocumentPropertyDefinition,
} from "../src/views/documentPropertyMetadata";

it("stores document-only property definitions in the Markdown body", () => {
  const frontmatter = "---\ntitle: Example\n---\n";
  const body = "Existing document content.\n";
  const updatedBody = writeDocumentPropertyDefinition(body, "priority", {
    type: "number",
    default: 3,
    validValues: [1, 2, 3],
  });

  const updatedMarkdown = `${frontmatter}${updatedBody}`;

  expect(updatedMarkdown.slice(0, frontmatter.length)).toBe(frontmatter);
  expect(
    updatedMarkdown.indexOf("<!-- odm-doc-properties:v1:"),
  ).toBeGreaterThan(frontmatter.length);
  expect(updatedBody).toContain("Existing document content.");
  expect(readDocumentPropertyDefinitions(updatedBody)).toEqual({
    priority: { type: "number", default: 3, validValues: [1, 2, 3] },
  });
});

it("removes one definition without disturbing other metadata or body content", () => {
  const field = { type: "text" as const, default: "", validValues: [] };
  const body = writeDocumentPropertyDefinition(
    writeDocumentPropertyDefinition("Body\n", "first", field),
    "second",
    field,
  );
  const updated = removeDocumentPropertyDefinition(body, "first");
  expect(readDocumentPropertyDefinitions(updated)).toEqual({ second: field });
  expect(updated).toContain("Body\n");
  const empty = removeDocumentPropertyDefinition(updated, "second");
  expect(readDocumentPropertyDefinitions(empty)).toEqual({});
  expect(empty).not.toContain("odm-doc-properties");
  expect(() => removeDocumentPropertyDefinition(updated, "missing")).toThrow(
    "Cannot remove",
  );
});

it("rejects malformed or duplicate document metadata", () => {
  expect(() =>
    readDocumentPropertyDefinitions(
      "<!-- odm-doc-properties:v1:not-base64-json -->",
    ),
  ).toThrow("malformed ODM custom-property metadata");

  const body = writeDocumentPropertyDefinition("", "priority", {
    type: "number",
    default: 3,
    validValues: [],
  });
  expect(() =>
    writeDocumentPropertyDefinition(body, "priority", {
      type: "text",
      default: "",
      validValues: [],
    }),
  ).toThrow('Cannot add the custom-property definition for "priority"');
});
