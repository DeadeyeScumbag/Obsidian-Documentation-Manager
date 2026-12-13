import type { DocumentationFindingTarget } from "./documentationHealth";
import { FUNC_DETAIL_LABELS, funcDetailId } from "./functionDetails";
import { mdEvents } from "./templateSections";

type MDFindingTarget = Extract<
  DocumentationFindingTarget,
  { kind: "markdown" }
>;

interface Marker {
  id: string;
  closing: boolean;
  start: number;
  end: number;
}

/**
 * Resolves a generated function field to the contents of its unique ID block.
 * @param content The markdown content to inspect.
 * @param target The markdown finding target to resolve.
 * @returns The start and end positions of the resolved range, with optional before and after context.
 * @environment Needs review. Observed imports: `./templateSections`, `./functionDetails`.
 */
export function resolveMDFindingRange(
  content: string,
  target: MDFindingTarget,
): { start: number; end: number; before?: string; after?: string } {
  const events = mdEvents(content);
  const markers: Marker[] = [];
  const markerPattern =
    /(?:^|\n)[ \t]*(<!-- (\/?)id:(functionDescription|example|functionNotes|function-(?:returnDetails|sideEffects|failureBehavior|environment)) -->)[ \t]*(?=\r?(?:\n|$))/g;
  for (const [event, token] of events) {
    if (
      event !== "enter" ||
      (token.type !== "htmlFlow" && token.type !== "htmlText")
    )
      continue;
    const text = content.slice(token.start.offset, token.end.offset);
    for (const match of text.matchAll(markerPattern)) {
      const start = token.start.offset + match.index + match[0].indexOf("<!--");
      markers.push({
        id: match[3],
        closing: match[2] === "/",
        start,
        end: start + match[1].length,
      });
    }
  }

  const blocks: { id: string; opening: Marker; closing: Marker }[] = [];
  let opening: Marker | undefined;
  for (const marker of markers) {
    if (!marker.closing) {
      if (opening)
        throw new Error("Function documentation markers are ambiguous.");
      opening = marker;
    } else {
      if (!opening || opening.id !== marker.id)
        throw new Error("Function documentation markers are incomplete.");
      blocks.push({ id: marker.id, opening, closing: marker });
      opening = undefined;
    }
  }
  if (opening)
    throw new Error("Function documentation markers are incomplete.");

  const headings = events.flatMap(([event, token]) => {
    if (event !== "enter" || token.type !== "atxHeading") return [];
    if (
      blocks.some(
        (block) =>
          token.start.offset > block.opening.start &&
          token.start.offset < block.closing.end,
      )
    )
      return [];
    const text = content.slice(token.start.offset, token.end.offset);
    const match = /^# ([^\r\n]+?)\s*#*\s*$/.exec(text);
    return match
      ? [
          {
            name: match[1].trim(),
            start: token.start.offset,
            end: token.end.offset,
          },
        ]
      : [];
  });
  const matching = headings.filter(
    (heading) => heading.name === target.functionName,
  );
  if (matching.length !== 1)
    throw new Error(
      "The function section is missing or ambiguous. Sync the documentation and try again.",
    );
  const sectionStart = matching[0].start;
  const sectionEnd =
    headings.find((heading) => heading.start > sectionStart)?.start ??
    content.length;
  const id =
    target.field === "description"
      ? "functionDescription"
      : target.field === "example"
        ? "example"
        : funcDetailId(target.field);
  const matchingBlocks = blocks.filter(
    (block) =>
      block.id === id &&
      block.opening.start >= sectionStart &&
      block.closing.end <= sectionEnd,
  );
  if (matchingBlocks.length > 1)
    throw new Error(
      "The function field is ambiguous. Sync the documentation and try again.",
    );
  if (!matchingBlocks.length) {
    const heading = matching[0];
    const newline = content.indexOf("\n", heading.end);
    const lineEnding =
      newline > 0 && content[newline - 1] === "\r" ? "\r\n" : "\n";
    let start = newline === -1 ? heading.end : newline + 1;
    const separatorEnd = content.indexOf("\n", start);
    const separator = content.slice(
      start,
      separatorEnd === -1 ? content.length : separatorEnd,
    );
    if (/^---\r?$/.test(separator))
      start = separatorEnd === -1 ? content.length : separatorEnd + 1;
    const leading = start > 0 && content[start - 1] !== "\n" ? lineEnding : "";
    const headingText =
      target.field !== "description" &&
      target.field !== "example" &&
      target.field !== "returnDetails"
        ? `### ${FUNC_DETAIL_LABELS[target.field]}${lineEnding}${lineEnding}`
        : "";
    const exampleHeading =
      target.field === "example"
        ? `### Usage example${lineEnding}${lineEnding}`
        : "";
    return {
      start,
      end: start,
      before: `${leading}${headingText}<!-- id:${id} -->${lineEnding}${exampleHeading}`,
      after: `${lineEnding}<!-- /id:${id} -->${lineEnding}`,
    };
  }

  const block = matchingBlocks[0];
  const openingNewline = content.indexOf("\n", block.opening.end);
  const closingLine = content.lastIndexOf("\n", block.closing.start - 1) + 1;
  if (
    openingNewline === -1 ||
    openingNewline >= closingLine ||
    !/^[ \t\r]*$/.test(content.slice(block.opening.end, openingNewline)) ||
    !/^[ \t]*$/.test(content.slice(closingLine, block.closing.start))
  )
    throw new Error("The function field markers are malformed.");
  const start = openingNewline + 1;
  let end = closingLine - 1;
  if (end > 0 && content[end - 1] === "\r") end--;
  if (end < start) throw new Error("The function field markers are malformed.");
  return { start, end };
}
