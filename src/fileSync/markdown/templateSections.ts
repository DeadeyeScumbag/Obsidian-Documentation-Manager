import MarkdownIt from "markdown-it";
import { parse, postprocess, preprocess } from "micromark";
import { gfmTable } from "micromark-extension-gfm-table";
import { math } from "micromark-extension-math";
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import { hashContent } from "../../hashContent";
import { decodeMetadata, encodeMetadata } from "./encodedMetadata";

interface HeadingPathPart {
  level: number;
  title: string;
  occurrence: number;
}

export interface TemplateSection {
  path: HeadingPathPart[];
  content: string;
  start: number;
  end: number;
  ambiguous: boolean;
}

interface BaselineSection {
  path: HeadingPathPart[];
  hash: string;
  ambiguous: boolean;
}

export interface TemplateBaseline {
  version: 1;
  componentType: string;
  sections: BaselineSection[];
}

const BASELINE_PATTERN = /\n<!-- odm:template-baseline:([^>\r\n]*) -->/g;
const SECTION_MARKER_PATTERN = /^<!--\s*(\/?)section:([^\s>]+)\s*-->$/;
const CODE_ELEMENTS = new Set([
  "code",
  "pre",
  "script",
  "style",
  "textarea",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
]);
const parser = new MarkdownIt({ html: true });

interface SectionMarker {
  id: string;
  closing: boolean;
  start: number;
  end: number;
}

export interface MarkedSection {
  id: string;
  start: number;
  contentStart: number;
  contentEnd: number;
  end: number;
}

/**
 * Finds the character offset at the start of each Markdown line.
 * @param markdown The Markdown content.
 * @returns The line-start offsets.
 */
function lineOffsets(markdown: string): number[] {
  const offsets = [0];
  for (const match of markdown.matchAll(/\r\n|\r|\n/g)) {
    offsets.push(match.index + match[0].length);
  }
  return offsets;
}

/**
 * Parses Markdown into micromark events with table and math extensions.
 * @param markdown The Markdown content to parse.
 * @returns The parsed events.
 * @environment Needs review. Observed imports: `micromark`, `micromark-extension-gfm-table`, `micromark-extension-math`.
 */
export function markdownEvents(markdown: string) {
  return postprocess(
    parse({ extensions: [gfmTable(), math()] })
      .document()
      .write(preprocess()(markdown, undefined, true)),
  );
}

/**
 *
 * @param markdown
 * @param ranges
 * @param preserveColumns
 * @returns
 * @environment
 */
export function maskMarkdownRanges(
  markdown: string,
  ranges: ReadonlyArray<readonly [number, number]>,
  preserveColumns = true,
): string {
  let result = markdown;
  for (let index = ranges.length - 1; index >= 0; index--) {
    const [start, end] = ranges[index];
    result =
      result.slice(0, start) +
      result.slice(start, end).replace(/[^\r\n]/g, preserveColumns ? " " : "") +
      result.slice(end);
  }
  return result;
}

/**
 * Masks Obsidian comments while leaving protected Markdown constructs intact.
 * @param markdown The Markdown content.
 * @param preserveColumns Whether masked characters should be replaced with spaces.
 * @returns The Markdown with comments masked.
 * @environment
 */
export function maskObsidianComments(
  markdown: string,
  preserveColumns: boolean,
): string {
  if (!markdown.includes("%%")) return markdown;
  const protectedRanges = markdownEvents(markdown)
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
  while (position < markdown.length) {
    const start = markdown.indexOf("%%", position);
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
        markdown.lastIndexOf("\n", start - 1),
        markdown.lastIndexOf("\r", start - 1),
      ) + 1;
    const block = /^[ \t]*(?:>[ \t]*)*$/.test(markdown.slice(lineStart, start));
    const close = markdown.indexOf("%%", start + 2);
    const lineEnd = markdown.slice(start).search(/[\r\n]/);
    if (
      !block &&
      (close === -1 || (lineEnd !== -1 && close >= start + lineEnd))
    ) {
      position = start + 2;
      continue;
    }
    const end = close === -1 ? markdown.length : close + 2;
    ranges.push([start, end]);
    position = end;
  }
  return maskMarkdownRanges(markdown, ranges, preserveColumns);
}

/**
 * Masks comments and example-like Markdown constructs while preserving offsets.
 * @param markdown The Markdown content.
 * @returns The masked Markdown.
 * @environment
 */
export function maskMarkdownExamples(markdown: string): string {
  const masked = maskObsidianComments(markdown, true);
  const ranges = markdownEvents(masked)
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
  return maskMarkdownRanges(masked, ranges);
}

/**
 * Finds Markdown HTML comments outside code and other protected constructs.
 * @param markdown The Markdown content.
 * @returns Comment offsets in the original content.
 * @environment Needs review. Observed imports: `parse5`.
 */
export function markdownHtmlComments(
  markdown: string,
): Array<{ start: number; end: number }> {
  if (!markdown.includes("<!--")) return [];
  const masked = maskObsidianComments(markdown, true);
  let html = "";
  let offset = 0;
  for (const [event, token] of markdownEvents(masked)) {
    if (
      event !== "enter" ||
      (token.type !== "htmlFlow" && token.type !== "htmlText")
    )
      continue;
    html += masked.slice(offset, token.start.offset).replace(/[^\r\n]/g, " ");
    html += masked.slice(token.start.offset, token.end.offset);
    offset = token.end.offset;
  }
  html += masked.slice(offset).replace(/[^\r\n]/g, " ");

  const comments: Array<{ start: number; end: number }> = [];
  const visit = (node: DefaultTreeAdapterTypes.Node): void => {
    if ("tagName" in node && CODE_ELEMENTS.has(node.tagName)) return;
    if (
      "data" in node &&
      node.nodeName === "#comment" &&
      node.sourceCodeLocation
    ) {
      const { startOffset: start, endOffset: end } = node.sourceCodeLocation;
      comments.push({ start, end });
    }
    if ("childNodes" in node) node.childNodes.forEach(visit);
    if ("content" in node) visit(node.content);
  };
  visit(parseFragment(html, { sourceCodeLocationInfo: true }));
  return comments.sort((a, b) => a.start - b.start);
}

/**
 * Parses and validates named template section markers.
 * @param markdown The Markdown content.
 * @returns The marked sections and their content offsets.
 * @environment Needs review. Observed imports: `parse5`.
 */
export function parseMarkedSections(markdown: string): MarkedSection[] {
  const markers: SectionMarker[] = [];
  for (const { start, end } of markdownHtmlComments(markdown)) {
    const match = SECTION_MARKER_PATTERN.exec(markdown.slice(start, end));
    if (match) markers.push({ id: match[2], closing: !!match[1], start, end });
  }
  markers.sort((a, b) => a.start - b.start);

  const stack: SectionMarker[] = [];
  const seen = new Set<string>();
  const sections: MarkedSection[] = [];
  for (const marker of markers) {
    if (marker.closing) {
      const opening = stack.pop();
      if (!opening || opening.id !== marker.id)
        throw new Error(`Unmatched template section marker: ${marker.id}`);
      sections.push({
        id: marker.id,
        start: opening.start,
        contentStart: opening.end,
        contentEnd: marker.start,
        end: marker.end,
      });
    } else {
      if (seen.has(marker.id))
        throw new Error(`Duplicate template section marker: ${marker.id}`);
      seen.add(marker.id);
      stack.push(marker);
    }
  }
  if (stack.length)
    throw new Error(
      `Unmatched template section marker: ${stack[stack.length - 1].id}`,
    );
  return sections.sort((a, b) => a.start - b.start);
}

/**
 * Splits Markdown into heading-based template sections.
 * @param markdown The Markdown content.
 * @param includeContainerHeadings Whether to include headings inside containers.
 * @returns The sections with heading paths, offsets, and ambiguity flags.
 * @environment
 */
export function parseTemplateSections(
  markdown: string,
  includeContainerHeadings = false,
): TemplateSection[] {
  const offsets = lineOffsets(markdown);
  const masked = maskObsidianComments(markdown, false);
  const mathBlocks = markdownEvents(masked)
    .filter(([event, token]) => event === "enter" && token.type === "mathFlow")
    .map(([, token]) => [token.start.offset, token.end.offset] as const);
  const tokens = parser.parse(maskMarkdownRanges(masked, mathBlocks), {});
  const sections: TemplateSection[] = [
    {
      path: [],
      content: "",
      start: 0,
      end: markdown.length,
      ambiguous: false,
    },
  ];
  const stack: HeadingPathPart[] = [];
  const counts = new Map<string, number>();

  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index];
    if (
      token.type !== "heading_open" ||
      (!includeContainerHeadings && token.level !== 0) ||
      !token.map
    )
      continue;
    const level = Number(token.tag.slice(1));
    const title = tokens[index + 1].content;
    while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
    const key = JSON.stringify([stack, level, title]);
    const occurrence = (counts.get(key) ?? 0) + 1;
    counts.set(key, occurrence);
    stack.push({ level, title, occurrence });
    const start = offsets[token.map[0]] ?? markdown.length;
    sections[sections.length - 1].end = start;
    sections.push({
      path: stack.map((part) => ({ ...part })),
      content: "",
      start,
      end: markdown.length,
      ambiguous: false,
    });
  }

  for (const section of sections) {
    section.content = markdown.slice(section.start, section.end);
    section.ambiguous = section.path.some(
      (part, index) =>
        (counts.get(
          JSON.stringify([
            section.path.slice(0, index),
            part.level,
            part.title,
          ]),
        ) ?? 0) > 1,
    );
  }
  return sections;
}

/**
 * Creates a hashed baseline of a component template's sections.
 * @param componentType The component kind associated with the template.
 * @param template The template Markdown.
 * @returns The template baseline.
 * @environment Needs review. Observed imports: `node:crypto`.
 */
export function createTemplateBaseline(
  componentType: string,
  template: string,
): TemplateBaseline {
  return {
    version: 1,
    componentType,
    sections: parseTemplateSections(template).map(
      ({ path, content, ambiguous }) => ({
        path,
        hash: hashContent(content),
        ambiguous,
      }),
    ),
  };
}

/**
 * Reads and removes template baseline metadata from a document header.
 * @param header The Markdown header.
 * @returns The header without baseline metadata and the decoded baseline, if present.
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function readTemplateBaseline(header: string): {
  header: string;
  baseline?: TemplateBaseline;
} {
  const matches = [...header.matchAll(BASELINE_PATTERN)];
  if (matches.length > 1)
    throw new Error("Duplicate template baseline metadata.");
  if (!matches.length) return { header };

  const parsed = decodeMetadata(
    matches[0][1],
    "Invalid template baseline metadata.",
  );
  if (!isTemplateBaseline(parsed))
    throw new Error("Invalid template baseline metadata.");
  return { header: header.replace(BASELINE_PATTERN, ""), baseline: parsed };
}

/**
 * Appends encoded template baseline metadata to a document header.
 * @param header The Markdown header.
 * @param baseline The baseline to encode.
 * @returns The header with baseline metadata.
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function addTemplateBaseline(
  header: string,
  baseline: TemplateBaseline,
): string {
  const encoded = encodeMetadata(baseline);
  return `${header.trimEnd()}\n<!-- odm:template-baseline:${encoded} -->\n`;
}

/**
 * Validates decoded template baseline metadata.
 * @param value The decoded metadata.
 * @returns Whether the value is a valid template baseline.
 */
function isTemplateBaseline(value: unknown): value is TemplateBaseline {
  if (
    !value ||
    typeof value !== "object" ||
    !("version" in value) ||
    value.version !== 1 ||
    !("componentType" in value) ||
    typeof value.componentType !== "string" ||
    !("sections" in value) ||
    !Array.isArray(value.sections)
  )
    return false;
  return value.sections.every((section: unknown) => {
    if (
      !section ||
      typeof section !== "object" ||
      !("path" in section) ||
      !Array.isArray(section.path) ||
      !("hash" in section) ||
      typeof section.hash !== "string" ||
      !/^[a-f0-9]{64}$/.test(section.hash) ||
      !("ambiguous" in section) ||
      typeof section.ambiguous !== "boolean"
    )
      return false;
    return section.path.every(
      (part: unknown) =>
        !!part &&
        typeof part === "object" &&
        "level" in part &&
        typeof part.level === "number" &&
        Number.isInteger(part.level) &&
        part.level >= 1 &&
        part.level <= 6 &&
        "title" in part &&
        typeof part.title === "string" &&
        "occurrence" in part &&
        typeof part.occurrence === "number" &&
        Number.isInteger(part.occurrence) &&
        part.occurrence > 0,
    );
  });
}
