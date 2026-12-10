import { DocProps } from "../../../types";

/**
 * Reads the component type marker from Markdown.
 * @param markdown The Markdown to search.
 * @returns The marked component type, or undefined if absent.
 * @environment
 */
export function readComponentTypeMarker(markdown: string): string | undefined {
  return markdown.match(/<!-- component-type:([^\s>]+) -->/)?.[1];
}

/**
 * Appends a component type marker to a Markdown header.
 * @param markdownHeader The existing header.
 * @param componentType The component type to record.
 * @returns The header with its marker appended.
 * @environment
 */
export function addComponentTypeMarker(
  markdownHeader: string,
  componentType: DocProps["componentType"],
): string {
  return `${markdownHeader}\n<!-- component-type:${componentType} -->\n`;
}

/**
 * Encloses a value in ID markers.
 * @param id The marker identifier.
 * @param value The content to enclose.
 * @returns The marked content.
 * @environment
 */
export function mdIDMarker(id: string, value: string): string {
  return `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`;
}
