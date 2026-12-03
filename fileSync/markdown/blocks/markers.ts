import { DocProps } from "@Types";

export function readComponentTypeMarker(markdown: string): string | undefined {
  return markdown.match(/<!-- component-type:([^\s>]+) -->/)?.[1];
}

export function addComponentTypeMarker(
  markdownHeader: string,
  componentType: DocProps["componentType"],
): string {
  return `${markdownHeader}\n<!-- component-type:${componentType} -->\n`;
}

export function mdIDMarker(id: string, value: string): string {
  return `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`;
}
