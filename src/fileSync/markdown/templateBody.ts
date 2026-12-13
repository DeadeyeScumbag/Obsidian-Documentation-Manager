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
 * @param editedRanges Ranges explicitly edited in the conflict resolver.
 * @returns The template with matching marked content preserved.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function mergeTemplateSections(
  existingBody: string,
  template: string,
  editedRanges: readonly { start: number; end: number }[] = [],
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

  const result: string[] = [];
  let previousEnd = 0;
  for (const section of parseMarkedSections(template)) {
    if (section.start < previousEnd) continue;
    if (editedRanges.some(({ start, end }) =>
      start === end
        ? start >= section.start && start <= section.end
        : start < section.end && end > section.start,
    )) continue;
    const preserved = preservedSections.get(section.id);
    if (preserved === undefined) continue;
    result.push(
      template.slice(previousEnd, section.contentStart) +
      moveMarkedContent(
        preserved.content,
        preserved.prefix,
        quotePrefix(template, section.start),
      ),
    );
    previousEnd = section.contentEnd;
  }
  result.push(template.slice(previousEnd));
  return result.join("");
}
