import { isDeepStrictEqual } from "node:util";
import YAML from "yaml";
import type { DocProps } from "../../../types";

export type SourceYamlProps = Pick<DocProps, "fileName"> &
  Partial<Pick<DocProps, "Author" | "whereUsed">>;
type YamlHeaderUpdates = Pick<DocProps, "fileName"> &
  Partial<Pick<DocProps, "Author" | "whereUsed">>;
export type ParsedYamlHeader = ReturnType<typeof YAML.parseDocument>;
export const YAML_HEADER_OPTIONS = { lineWidth: 0 };

/**
 * Parses a YAML header and rejects invalid input.
 * @param existingYaml The YAML header content.
 * @returns The parsed YAML document.
 * @environment Needs review. Observed imports: `yaml`.
 */
export function parseYamlHeader(existingYaml: string): ParsedYamlHeader {
  const document = YAML.parseDocument(existingYaml);
  if (document.errors.length) throw document.errors[0];
  return document;
}

/**
 * Updates generated properties in a parsed YAML header while retaining other metadata.
 * @param props The source-derived properties to apply.
 * @param document The YAML document to update.
 * @param lineEnding The line ending to use in the result.
 * @returns The serialized YAML header content.
 * @environment Needs review. Observed imports: `node:util`.
 */
export function updateYamlHeader(
  props: YamlHeaderUpdates,
  document: ParsedYamlHeader,
  lineEnding: "\n" | "\r\n",
): string {
  for (const [key, value] of Object.entries(props)) {
    if (key === "Author" && Array.isArray(value)) {
      const current = (document.toJS() as Record<string, unknown>)[key];
      const existingAuthors = Array.isArray(current)
        ? current.filter(
            (author): author is string => typeof author === "string",
          )
        : typeof current === "string" && current
          ? [current]
          : [];
      const authors = [...new Set([...existingAuthors, ...value])];
      if (!isDeepStrictEqual(current, authors)) {
        document.set(key, authors);
      }
    } else if (!isDeepStrictEqual(document.get(key), value)) {
      document.set(key, value);
    }
  }

  for (const key of ["Author", "whereUsed"] as const) {
    if (!Object.prototype.hasOwnProperty.call(props, key)) {
      document.delete(key);
    }
  }

  return document.toString(YAML_HEADER_OPTIONS).replace(/\r?\n/g, lineEnding);
}
