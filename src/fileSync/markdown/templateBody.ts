import { parseMarkedSections } from "./templateSections";

/**
 * Reads the blockquote prefix preceding a template section marker.
 * @param markdown The Markdown content.
 * @param markerStart The marker's character offset.
 * @returns The blockquote prefix, or an empty string.
 */
function quotePrefix(markdown: string, markerStart: number): string {
  const lineStart =
    Math.max(
      markdown.lastIndexOf("\n", markerStart - 1),
      markdown.lastIndexOf("\r", markerStart - 1),
    ) + 1;
  const prefix = markdown.slice(lineStart, markerStart);
  return /^( {0,3}(?:>[ \t]?)+)[ \t]*$/.exec(prefix)?.[1] ?? "";
}

/**
 * Adjusts blockquote prefixes when moving preserved section content.
 * @param content The preserved section content.
 * @param from The original blockquote prefix.
 * @param to The destination blockquote prefix.
 * @returns The adjusted content.
 */
function moveMarkedContent(content: string, from: string, to: string): string {
  if (from === to) return content;
  const depth = [...from].filter((character) => character === ">").length;
  const oldPrefix = depth
    ? new RegExp(`^ {0,3}(?:>[ \\t]?){${depth}}`)
    : undefined;
  return content.replace(
    /(\r\n|\r|\n)([^\r\n]*)/g,
    (_match, ending: string, line: string) => {
      const text = oldPrefix ? line.replace(oldPrefix, "") : line;
      return ending + to + text;
    },
  );
}

/**
 * Merges marked user content from an existing body into a template.
 * @param existingBody The existing document body.
 * @param template The new template body.
 * @returns The template with matching marked content preserved.
 */
export function mergeTemplateSections(
  existingBody: string,
  template: string,
): string {
  const preservedSections = new Map<
    string,
    { content: string; prefix: string }
  >();

  for (const section of parseMarkedSections(existingBody)) {
    preservedSections.set(section.id, {
      content: existingBody.slice(section.contentStart, section.contentEnd),
      prefix: quotePrefix(existingBody, section.start),
    });
  }

  let result = "";
  let previousEnd = 0;
  for (const section of parseMarkedSections(template)) {
    if (section.start < previousEnd) continue;
    const preserved = preservedSections.get(section.id);
    if (preserved === undefined) continue;
    result +=
      template.slice(previousEnd, section.contentStart) +
      moveMarkedContent(
        preserved.content,
        preserved.prefix,
        quotePrefix(template, section.start),
      );
    previousEnd = section.contentEnd;
  }
  return result + template.slice(previousEnd);
}

/**
 * Replaces a document's template body while preserving marked content.
 * @param markdown The existing Markdown document.
 * @param bodyMarker The marker separating the header and body.
 * @param componentType The component kind to record.
 * @param template The replacement template body.
 * @returns The updated Markdown document.
 */
export function updateComponentTemplate(
  markdown: string,
  bodyMarker: string,
  componentType: string,
  template: string,
): string {
  const markerIndex = markdown.indexOf(bodyMarker);
  if (markerIndex === -1) {
    throw new Error("The Markdown document has no documentation body marker.");
  }

  const header = markdown.slice(0, markerIndex);
  const body = markdown.slice(markerIndex + bodyMarker.length);
  const typeMarker = /<!-- component-type:[^\s>]+ -->/;
  const updatedHeader = typeMarker.test(header)
    ? header.replace(typeMarker, `<!-- component-type:${componentType} -->`)
    : `${header.trimEnd()}\n<!-- component-type:${componentType} -->\n`;

  return `${updatedHeader}${bodyMarker}${mergeTemplateSections(body, template)}`;
}
