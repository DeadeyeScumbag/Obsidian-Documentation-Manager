import { expect, it } from "vitest";
import {
  readDocPropDefinitions,
  removeDocPropDefinition,
  writeDocPropDefinition,
} from "../src/views/documentPropertyMetadata";

it("stores document-only property definitions in the Markdown body", () => {
  const frontmatter = "---\ntitle: Example\n---\n";
  const body = "Existing document content.\n";
  const updatedBody = writeDocPropDefinition(body, "priority", {
    type: "number",
    default: 3,
    validValues: [1, 2, 3],
  });

  const updatedMD = `${frontmatter}${updatedBody}`;

  expect(updatedMD.slice(0, frontmatter.length)).toBe(frontmatter);
  expect(
    updatedMD.indexOf("<!-- odm-doc-properties:v1:"),
  ).toBeGreaterThan(frontmatter.length);
  expect(updatedBody).toContain("Existing document content.");
  expect(readDocPropDefinitions(updatedBody)).toEqual({
    priority: { type: "number", default: 3, validValues: [1, 2, 3] },
  });
});

it("removes one definition without disturbing other metadata or body content", () => {
  const field = { type: "text" as const, default: "", validValues: [] };
  const body = writeDocPropDefinition(
    writeDocPropDefinition("Body\n", "first", field),
    "second",
    field,
  );
  const updated = removeDocPropDefinition(body, "first");
  expect(readDocPropDefinitions(updated)).toEqual({ second: field });
  expect(updated).toContain("Body\n");
  const empty = removeDocPropDefinition(updated, "second");
  expect(readDocPropDefinitions(empty)).toEqual({});
  expect(empty).not.toContain("odm-doc-properties");
  expect(() => removeDocPropDefinition(updated, "missing")).toThrow(
    "Cannot remove",
  );
});

it("rejects malformed or duplicate document metadata", () => {
  expect(() =>
    readDocPropDefinitions(
      "<!-- odm-doc-properties:v1:not-base64-json -->",
    ),
  ).toThrow("malformed ODM custom-property metadata");

  const body = writeDocPropDefinition("", "priority", {
    type: "number",
    default: 3,
    validValues: [],
  });
  expect(() =>
    writeDocPropDefinition(body, "priority", {
      type: "text",
      default: "",
      validValues: [],
    }),
  ).toThrow('Cannot add the custom-property definition for "priority"');
});
