import { extractIdBlock } from "./blocks/idBlocks";
import type { FunctionSectionHealth } from "./documentationHealth";
import { FUNC_DETAIL_KEYS, funcDetailId } from "./functionDetails";
import { getFenceMarker, updateFence } from "./primitives/codeFence";
import type { MDFence } from "./primitives/codeFence";

/**
 * Finds a function section and its description, example, and contract blocks.
 * @param content The Markdown document content.
 * @param funcName The heading identifying the function.
 * @returns The section details, or undefined if the heading is absent.
 * @environment Needs review. Observed imports: `./functionDetails`, `./blocks/idBlocks`.
 */
export function inspectFuncSection(
  content: string,
  funcName: string,
): FunctionSectionHealth | undefined {
  return inspectFuncSectionLines(content.split(/\r?\n/), funcName);
}

/**
 * Inspects multiple function sections in a Markdown document.
 * @param content The Markdown document content.
 * @param funcNames The headings identifying the functions.
 * @returns A map of function names to their section details.
 * @environment Needs review. Observed imports: `./functionDetails`, `./primitives/codeFence`.
 */
export function inspectFuncSections(
  content: string,
  funcNames: Iterable<string>,
): Map<string, FunctionSectionHealth> {
  const names = new Set(funcNames);
  const sections = new Map<string, FunctionSectionHealth>();
  if (!names.size) return sections;
  const lines = content.split(/\r?\n/);
  const detailIds = FUNC_DETAIL_KEYS.map(funcDetailId);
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
  let fence: MDFence | undefined;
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
        for (const funcName of names) {
          const section = inspectFuncSectionLines(lines, funcName);
          if (section) sections.set(funcName, section);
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

function inspectFuncSectionLines(
  lines: string[],
  funcName: string,
): FunctionSectionHealth | undefined {
  let start = -1;
  let end = lines.length;
  let fence: MDFence | undefined;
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
      const marker = FUNC_DETAIL_KEYS.map(funcDetailId).find(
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
    if (heading[1].trim() === funcName) start = line;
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
    (typeof FUNC_DETAIL_KEYS)[number],
    { value?: string; line: number }
  >();
  let detailFence: MDFence | undefined;
  for (let i = 0; i < sectionLines.length; i++) {
    const line = sectionLines[i];
    const marker = getFenceMarker(line);
    if (marker) {
      detailFence = updateFence(marker, detailFence);
      continue;
    }
    if (detailFence) continue;
    const key = FUNC_DETAIL_KEYS.find(
      (candidate) =>
        line.trim() === `<!-- id:${funcDetailId(candidate)} -->`,
    );
    if (!key) continue;
    const close = sectionLines
      .slice(i + 1)
      .findIndex(
        (candidate) =>
          candidate.trim() === `<!-- /id:${funcDetailId(key)} -->`,
      );
    if (!foundDetails.has(key)) {
      foundDetails.set(key, {
        value:
          close === -1
            ? undefined
            : sectionLines.slice(i + 1, i + close + 1).join("\n"),
        line: start + i,
      });
    }
    if (close !== -1) i += close + 1;
  }
  const details = FUNC_DETAIL_KEYS.flatMap((key) => {
    const detail = foundDetails.get(key);
    if (key === "returnDetails" && !detail) return [];
    return [{ key, ...detail, line: detail?.line ?? start }];
  });

  return {
    line: start,
    description,
    descriptionLine: markerLine === -1 ? start : start + markerLine,
    example,
    details,
  };
}
