import {
  isReservedDocPropertyName,
  validateDocPropertyDefinition,
} from "../config/docProperties";
import type { DocPropertyDefinition } from "../config/docProperties";

const marker = /^<!-- odm-doc-properties:v1:([A-Za-z0-9+/=]+) -->\r?$/gm;
const markerPrefix = "<!-- odm-doc-properties:v1:";

/**
 * Checks whether a value is a non-array object.
 * @param value The value to check.
 * @returns Whether the value is a record.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

/**
 * Checks whether a value is a valid document property definition.
 * @param name The property name.
 * @param value The candidate definition.
 * @returns Whether the definition is valid.
 */
function isDefinition(
  name: string,
  value: unknown,
): value is DocPropertyDefinition {
  return (
    isRecord(value) && validateDocPropertyDefinition(name, value) === undefined
  );
}

/**
 * Finds and validates the custom-property metadata marker.
 * @param body The Markdown body.
 * @returns The marker match, if present.
 */
function findMarker(body: string): RegExpMatchArray[] {
  const matches = [...body.matchAll(marker)];
  if (matches.length > 1) {
    throw new Error(
      "The Markdown document has multiple ODM custom-property metadata blocks.",
    );
  }
  if (!matches.length && body.includes(markerPrefix)) {
    throw new Error(
      "The Markdown document has malformed ODM custom-property metadata.",
    );
  }
  return matches;
}

/**
 * Reads and validates custom property definitions embedded in Markdown.
 * @param body The Markdown body containing optional metadata.
 * @returns The custom definitions keyed by name.
 * @environment Needs review. Observed imports: `../config/docProperties`. Observed runtime references: `Buffer`.
 */
export function readDocumentPropertyDefinitions(
  body: string,
): Record<string, DocPropertyDefinition> {
  const [match] = findMarker(body);
  if (!match) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(match[1], "base64").toString("utf8"));
  } catch {
    throw new Error(
      "The Markdown document has invalid ODM custom-property metadata.",
    );
  }
  if (!isRecord(parsed)) {
    throw new Error(
      "The Markdown document has invalid ODM custom-property metadata.",
    );
  }
  const definitions: Record<string, DocPropertyDefinition> = {};
  const normalizedNames = new Set<string>();
  for (const [name, definition] of Object.entries(parsed)) {
    const normalizedName = name.toLowerCase();
    if (
      !name ||
      name !== name.trim() ||
      isReservedDocPropertyName(name) ||
      Object.hasOwn(Object.prototype, name) ||
      normalizedNames.has(normalizedName) ||
      !isDefinition(name, definition)
    ) {
      throw new Error(
        `The Markdown document has an invalid custom-property definition for "${name}".`,
      );
    }
    normalizedNames.add(normalizedName);
    definitions[name] = definition;
  }
  return definitions;
}

/**
 * Adds a custom property definition to embedded Markdown metadata.
 * @param body The Markdown body.
 * @param name The new property name.
 * @param definition The property definition to add.
 * @returns The body with updated metadata.
 * @environment Needs review. Observed imports: `../config/docProperties`. Observed runtime references: `Buffer`.
 */
export function writeDocumentPropertyDefinition(
  body: string,
  name: string,
  definition: DocPropertyDefinition,
): string {
  const definitions = readDocumentPropertyDefinitions(body);
  const normalizedName = name.toLowerCase();
  if (
    !name ||
    name !== name.trim() ||
    isReservedDocPropertyName(name) ||
    Object.hasOwn(Object.prototype, name) ||
    Object.keys(definitions).some(
      (existing) => existing.toLowerCase() === normalizedName,
    ) ||
    !isDefinition(name, definition)
  ) {
    throw new Error(`Cannot add the custom-property definition for "${name}".`);
  }
  const next = { ...definitions, [name]: definition };
  const encoded = Buffer.from(JSON.stringify(next)).toString("base64");
  const nextMarker = `<!-- odm-doc-properties:v1:${encoded} -->`;
  const [current] = findMarker(body);
  if (current) {
    if (current.index === undefined) {
      throw new Error(
        "The ODM custom-property metadata position could not be determined.",
      );
    }
    return `${body.slice(0, current.index)}${nextMarker}${body.slice(current.index + current[0].length)}`;
  }
  const newline = body.includes("\r\n") ? "\r\n" : "\n";
  const separator = body.endsWith("\n") || body.endsWith("\r") ? "" : newline;
  return `${body}${separator}${newline}${nextMarker}${newline}`;
}

/**
 * Removes a custom property definition from embedded Markdown metadata.
 * @param body The Markdown body.
 * @param name The property name to remove.
 * @returns The body with updated metadata.
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function removeDocumentPropertyDefinition(
  body: string,
  name: string,
): string {
  const definitions = readDocumentPropertyDefinitions(body);
  if (!Object.hasOwn(definitions, name)) {
    throw new Error(
      `Cannot remove the custom-property definition for "${name}".`,
    );
  }
  delete definitions[name];
  const [current] = findMarker(body);
  if (!current || current.index === undefined) {
    throw new Error(
      "The ODM custom-property metadata position could not be determined.",
    );
  }
  const nextMarker = Object.keys(definitions).length
    ? `<!-- odm-doc-properties:v1:${Buffer.from(JSON.stringify(definitions)).toString("base64")} -->`
    : "";
  return `${body.slice(0, current.index)}${nextMarker}${body.slice(current.index + current[0].length)}`;
}
