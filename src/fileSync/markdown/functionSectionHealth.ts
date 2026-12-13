import { extractIdBlock } from "./blocks/idBlocks";
import type { FunctionSectionHealth } from "./documentationHealth";
import { FUNCTION_DETAIL_KEYS, functionDetailId } from "./functionDetails";
import { getFenceMarker, updateFence } from "./primitives/codeFence";
import type { MarkdownFence } from "./primitives/codeFence";

/**
 * Finds a function section and its description, example, and contract blocks.
 * @param content The Markdown document content.
 * @param functionName The heading identifying the function.
 * @returns The section details, or undefined if the heading is absent.
 * @environment Needs review. Observed imports: `./functionDetails`, `./blocks/idBlocks`.
 */
export function inspectFunctionSection(
  content: string,
  functionName: string,
): FunctionSectionHealth | undefined {
  return inspectFunctionSectionLines(content.split(/\r?\n/), functionName);
}

/**
 * Inspects multiple function sections in a Markdown document.
 * @param content The Markdown document content.
 * @param functionNames The headings identifying the functions.
 * @returns A map of function names to their section details.
 * @environment Needs review. Observed imports: `./functionDetails`, `./primitives/codeFence`.
 */
export function inspectFunctionSections(
  content: string,
  functionNames: Iterable<string>,
): Map<string, FunctionSectionHealth> {
  const names = new Set(functionNames);
  const sections = new Map<string, FunctionSectionHealth>();
  if (!names.size) return sections;
  const lines = content.split(/\r?\n/);
  const detailIds = FUNCTION_DETAIL_KEYS.map(functionDetailId);
  const openings = new Map(detailIds.map((id) => [`<!-- id:${id} -->`, id]));
  const closings = new Map(detailIds.map((id) => [`<!-- /id:${id} -->`, id]));
  const closed = new Map<string, number>();
  const closingAt = new Int32Array(lines.length).fill(-1);
  for (let line = lines.length - 1; line >= 0; line--) {
    const text = lines[line].trim();
    const opening = openings.get(text);
    const closingLine = opening === undefined ? undefined : closed.get(opening);
    if (closingLine !== undefined) closingAt[line] = closingLine;
    const closing = closings.get(text);
    if (closing) closed.set(closing, line);
  }

  const outsideFence = new Uint8Array(lines.length);
  const headings = new Uint8Array(lines.length);
  const fenceCounts = new Uint32Array(lines.length + 1);
  const starts = new Map<string, number>();
  let fence: MarkdownFence | undefined;
  for (let line = 0; line < lines.length; line++) {
    const marker = getFenceMarker(lines[line]);
    fenceCounts[line + 1] = fenceCounts[line] + (marker ? 1 : 0);
    if (marker) {
      fence = updateFence(marker, fence);
      continue;
    }
    if (fence) continue;
    outsideFence[line] = 1;
    const heading = /^# ([^\r\n]+?)\s*#*\s*$/.exec(lines[line]);
    if (!heading) continue;
    headings[line] = 1;
    const name = heading[1].trim();
    if (names.has(name) && !starts.has(name)) starts.set(name, line);
  }

  const nextHeading = new Int32Array(lines.length + 1);
  nextHeading[lines.length] = lines.length;
  for (let line = lines.length - 1; line >= 0; line--) {
    const closing = closingAt[line];
    if (outsideFence[line] && closing !== -1) {
      if (fenceCounts[closing] !== fenceCounts[line + 1]) {
        // Fences inside a detail block can change where an individual lookup starts.
        for (const functionName of names) {
          const section = inspectFunctionSectionLines(lines, functionName);
          if (section) sections.set(functionName, section);
        }
        return sections;
      }
      nextHeading[line] = nextHeading[closing + 1];
    } else {
      nextHeading[line] = headings[line] ? line : nextHeading[line + 1];
    }
  }
  for (const [name, start] of starts)
    sections.set(
      name,
      inspectSectionLines(lines, start, nextHeading[start + 1]),
    );
  return sections;
}

function inspectFunctionSectionLines(
  lines: string[],
  functionName: string,
): FunctionSectionHealth | undefined {
  let start = -1;
  let end = lines.length;
  let fence: MarkdownFence | undefined;
  let detailBlock: string | undefined;

  for (let line = 0; line < lines.length; line++) {
    if (detailBlock) {
      if (lines[line].trim() === `<!-- /id:${detailBlock} -->`)
        detailBlock = undefined;
      continue;
    }
    const fenceMarker = getFenceMarker(lines[line]);
    if (fenceMarker) {
      fence = updateFence(fenceMarker, fence);
      continue;
    }
    if (fence) continue;
    if (start !== -1) {
      const marker = FUNCTION_DETAIL_KEYS.map(functionDetailId).find(
        (id) => lines[line].trim() === `<!-- id:${id} -->`,
      );
      if (
        marker &&
        lines
          .slice(line + 1)
          .some((candidate) => candidate.trim() === `<!-- /id:${marker} -->`)
      )
        detailBlock = marker;
      if (detailBlock) continue;
    }

    const heading = /^# ([^\r\n]+?)\s*#*\s*$/.exec(lines[line]);
    if (!heading) continue;
    if (start !== -1) {
      end = line;
      break;
    }
    if (heading[1].trim() === functionName) start = line;
  }

  if (start === -1) return undefined;
  return inspectSectionLines(lines, start, end);
}

function inspectSectionLines(
  lines: string[],
  start: number,
  end: number,
): FunctionSectionHealth {
  const section = lines.slice(start, end).join("\n");
  const sectionLines = lines.slice(start, end);
  const description = extractIdBlock(section, "functionDescription");
  const example = extractIdBlock(section, "example");
  const markerLine = lines
    .slice(start, end)
    .findIndex((line) => line.trim() === "<!-- id:functionDescription -->");
  const foundDetails = new Map<
    (typeof FUNCTION_DETAIL_KEYS)[number],
    { value?: string; line: number }
  >();
  let detailFence: MarkdownFence | undefined;
  for (let index = 0; index < sectionLines.length; index++) {
    const line = sectionLines[index];
    const marker = getFenceMarker(line);
    if (marker) {
      detailFence = updateFence(marker, detailFence);
      continue;
    }
    if (detailFence) continue;
    const key = FUNCTION_DETAIL_KEYS.find(
      (candidate) =>
        line.trim() === `<!-- id:${functionDetailId(candidate)} -->`,
    );
    if (!key) continue;
    const close = sectionLines
      .slice(index + 1)
      .findIndex(
        (candidate) =>
          candidate.trim() === `<!-- /id:${functionDetailId(key)} -->`,
      );
    if (!foundDetails.has(key)) {
      foundDetails.set(key, {
        value:
          close === -1
            ? undefined
            : sectionLines.slice(index + 1, index + close + 1).join("\n"),
        line: start + index,
      });
    }
    if (close !== -1) index += close + 1;
  }
  const details = FUNCTION_DETAIL_KEYS.map((key) => ({
    key,
    ...foundDetails.get(key),
    line: foundDetails.get(key)?.line ?? start,
  }));

  return {
    line: start,
    description,
    descriptionLine: markerLine === -1 ? start : start + markerLine,
    example,
    details,
  };
}
