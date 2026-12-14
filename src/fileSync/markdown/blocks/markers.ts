import { DocProps } from "../../../types";

/**
 * Reads the component type marker from Markdown.
 * @param md The Markdown to search.
 * @returns The marked component type, or undefined if absent.
 * @environment node
 */
export function readComponentTypeMarker(md: string): string | undefined {
  return md.match(/<!-- component-type:([^\s>]+) -->/)?.[1];
}

/**
 * Appends a component type marker to a Markdown header.
 * @param mdHeader The existing header.
 * @param componentType The component type to record.
 * @returns The header with its marker appended.
 * @environment node
 */
export function addComponentTypeMarker(
  mdHeader: string,
  componentType: DocProps["componentType"],
): string {
  return `${mdHeader}\n<!-- component-type:${componentType} -->\n`;
}

/**
 * Encloses a value in ID markers.
 * @param id The marker identifier.
 * @param value The content to enclose.
 * @returns The marked content.
 * @environment node
 */
export function mdIDMarker(id: string, value: string): string {
  return `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`;
}
