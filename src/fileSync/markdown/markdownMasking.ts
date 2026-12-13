import { parse, postprocess, preprocess } from "micromark";
import { gfmTable } from "micromark-extension-gfm-table";
import { math } from "micromark-extension-math";

/**
 * Parses Markdown into micromark events with table and math extensions.
 * @param md The Markdown content to parse.
 * @returns The parsed events.
 * @environment Needs review. Observed imports: `micromark`, `micromark-extension-gfm-table`, `micromark-extension-math`.
 */
export function mdEvents(md: string) {
  return postprocess(
    parse({ extensions: [gfmTable(), math()] })
      .document()
      .write(preprocess()(md, undefined, true)),
  );
}

/**
 * Masks the specified ranges in the Markdown content, optionally preserving column alignment.
 * @param md The Markdown content.
 * @param ranges The character ranges to mask.
 * @param preserveColumns Whether masked characters should be replaced with spaces to preserve column alignment.
 * @returns The Markdown with the specified ranges masked.
 * @environment Needs review. Observed imports: `micromark`.
 */
export function maskMDRanges(
  md: string,
  ranges: ReadonlyArray<readonly [number, number]>,
  preserveColumns = true,
): string {
  let previousStart = 0;
  let previousEnd = 0;
  const ordered = ranges.every(([start, end]) => {
    const valid =
      Number.isInteger(start) &&
      Number.isInteger(end) &&
      start >= previousStart &&
      end >= start &&
      end <= md.length &&
      (preserveColumns || start >= previousEnd);
    previousStart = start;
    previousEnd = end;
    return valid;
  });
  if (ordered) {
    const parts: string[] = [];
    let position = 0;
    for (const [start, end] of ranges) {
      if (end <= position) continue;
      const next = Math.max(start, position);
      parts.push(
        md.slice(position, next),
        md
          .slice(next, end)
          .replace(/[^\r\n]/g, preserveColumns ? " " : ""),
      );
      position = end;
    }
    parts.push(md.slice(position));
    return parts.join("");
  }

  let result = md;
  for (let i = ranges.length - 1; i >= 0; i--) {
    const [start, end] = ranges[i];
    result =
      result.slice(0, start) +
      result.slice(start, end).replace(/[^\r\n]/g, preserveColumns ? " " : "") +
      result.slice(end);
  }
  return result;
}

/**
 * Masks Obsidian comments while leaving protected Markdown constructs intact.
 * @param md The Markdown content.
 * @param preserveColumns Whether masked characters should be replaced with spaces.
 * @returns The Markdown with comments masked.
 * @environment
 */
export function maskObsidianComments(
  md: string,
  preserveColumns: boolean,
): string {
  if (!md.includes("%%")) return md;
  const protectedRanges = mdEvents(md)
    .filter(
      ([event, token]) =>
        event === "enter" &&
        [
          "codeFenced",
          "codeIndented",
          "codeText",
          "mathFlow",
          "mathText",
          "htmlFlow",
          "htmlText",
          "characterEscape",
          "resource",
          "definition",
        ].includes(token.type),
    )
    .map(([, token]) => [token.start.offset, token.end.offset] as const)
    .sort((a, b) => a[0] - b[0]);
  const ranges: Array<readonly [number, number]> = [];
  let protectedIndex = 0;
  let position = 0;
  while (position < md.length) {
    const start = md.indexOf("%%", position);
    if (start === -1) break;
    while (
      protectedIndex < protectedRanges.length &&
      protectedRanges[protectedIndex][1] <= start
    )
      protectedIndex++;
    const protectedRange = protectedRanges[protectedIndex];
    if (
      protectedRange &&
      protectedRange[0] <= start &&
      start < protectedRange[1]
    ) {
      position = protectedRange[1];
      continue;
    }
    const lineStart =
      Math.max(
        md.lastIndexOf("\n", start - 1),
        md.lastIndexOf("\r", start - 1),
      ) + 1;
    const block = /^[ \t]*(?:>[ \t]*)*$/.test(md.slice(lineStart, start));
    const close = md.indexOf("%%", start + 2);
    const lineEnd = md.slice(start).search(/[\r\n]/);
    if (
      !block &&
      (close === -1 || (lineEnd !== -1 && close >= start + lineEnd))
    ) {
      position = start + 2;
      continue;
    }
    const end = close === -1 ? md.length : close + 2;
    ranges.push([start, end]);
    position = end;
  }
  return maskMDRanges(md, ranges, preserveColumns);
}

/**
 * Masks comments and example-like Markdown constructs while preserving offsets.
 * @param md The Markdown content.
 * @returns The masked Markdown.
 * @environment
 */
export function maskMDExamples(md: string): string {
  const masked = maskObsidianComments(md, true);
  const ranges = mdEvents(masked)
    .filter(
      ([event, token]) =>
        event === "enter" &&
        [
          "codeFenced",
          "codeIndented",
          "codeText",
          "mathFlow",
          "mathText",
          "htmlFlow",
          "htmlText",
          "characterEscape",
        ].includes(token.type),
    )
    .map(([, token]) => [token.start.offset, token.end.offset] as const);
  return maskMDRanges(masked, ranges);
}
