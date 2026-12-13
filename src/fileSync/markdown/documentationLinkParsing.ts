import MDIt from "markdown-it";
import type { LinkFindingTarget } from "./documentationHealth";
import { mdEvents, maskMDExamples } from "./templateSections";

export interface ParsedDocumentationLink {
  kind: "markdown" | "wiki";
  destination: string;
  anchor?: string;
  rawTarget: string;
  occurrence: number;
  line?: number;
  range?: [number, number] | null;
  sourceRange?: { start: number; end: number };
}

const md = new MDIt();

/**
 * Extracts local Markdown and wiki links for a documentation audit.
 * @param content The Markdown content.
 * @returns The parsed local links.
 */
function parseMDLinks(
  content: string,
  environment: Record<string, unknown> = {},
): ParsedDocumentationLink[] {
  const links: ParsedDocumentationLink[] = [];
  for (const token of md.parse(content, environment)) {
    if (token.type !== "inline" || !token.children) continue;
    for (const child of token.children) {
      if (child.type !== "link_open") continue;
      const href = child.attrGet("href");
      if (!href || isExternalLink(href)) continue;
      const [rawPath, rawAnchor] = href.split("#", 2);
      const destination = decodeDestination(rawPath.split("?", 1)[0]);
      const anchor = rawAnchor ? decodeDestination(rawAnchor) : undefined;
      if (!destination && !anchor) continue;
      links.push({
        kind: "markdown",
        destination,
        anchor,
        rawTarget: href,
        occurrence: links.length,
        range: token.map,
      });
    }
  }
  return links;
}

/**
 * Parses local Markdown and wiki links from the given content.
 * @param content The Markdown content to parse.
 * @returns An array of parsed local documentation links.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function parseDocLinks(content: string): ParsedDocumentationLink[] {
  const links = parseMDLinks(content);
  if (!content.includes("[[")) return links;
  const visible = maskMDExamples(stripFrontmatter(content));
  let wikiOccurrence = 0;
  let line = 0;
  let newline = visible.indexOf("\n");
  for (const match of visible.matchAll(/(?<!!)\[\[([^\]\r\n]+)\]\]/g)) {
    const rawTarget = match[1].split("|", 1)[0].replace(/\\\|/g, "|");
    const [destination = "", anchor] = rawTarget.split("#", 2);
    if (isExternalLink(destination)) continue;
    while (newline !== -1 && newline < match.index) {
      line++;
      newline = visible.indexOf("\n", newline + 1);
    }
    links.push({
      kind: "wiki",
      destination,
      anchor,
      rawTarget,
      occurrence: wikiOccurrence++,
      line,
      sourceRange: { start: match.index, end: match.index + match[0].length },
    });
  }
  return links;
}

/**
 * Resolves a link finding to its exact source range in the audited Markdown.
 * Throws when the Markdown parsers cannot unambiguously agree on the link.
 * @param content The full Markdown document content.
 * @param target The specific link finding target to resolve.
 * @param destination The expected destination of the link.
 * @returns The resolved source range of the link in the Markdown content.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function resolveDocLinkRange(
  content: string,
  target: LinkFindingTarget,
  destination: string,
): { start: number; end: number; requiresContext?: boolean } {
  const links = parseDocLinks(content).filter(
    (link) => link.kind === target.format,
  );
  const selected = links[target.occurrence];
  if (!selected || selected.rawTarget !== destination)
    throw new Error("The link changed. Refresh the health report.");
  if (selected.sourceRange) return selected.sourceRange;

  const events = mdEvents(content);
  const environment: Record<string, unknown> = {};
  md.parse(content, environment);
  const candidates = events
    .filter(([event, token]) => event === "enter" && token.type === "link")
    .flatMap(([, token]) => {
      const start = token.start.offset;
      const end = token.end.offset;
      const parsed = parseMDLinks(content.slice(start, end), environment);
      return parsed.length === 1
        ? [{ start, end, destination: parsed[0].rawTarget }]
        : [];
    });
  if (
    candidates.length !== links.length ||
    candidates.some(
      (candidate, i) => candidate.destination !== links[i].rawTarget,
    )
  )
    throw new Error(
      "The link location is ambiguous. Open the file to edit it.",
    );
  const candidate = candidates[target.occurrence];
  const standalone = parseMDLinks(
    content.slice(candidate.start, candidate.end),
  );
  return {
    start: candidate.start,
    end: candidate.end,
    requiresContext: !standalone.some(
      (link) => link.rawTarget === selected.rawTarget,
    ),
  };
}

/**
 * Checks whether a link uses a URI scheme or protocol-relative URL.
 * @param value The link destination.
 * @returns Whether the destination is external.
 */
function isExternalLink(value: string): boolean {
  return value.startsWith("//") || /^[a-z][a-z\d+.-]*:/i.test(value);
}

/**
 * Decodes a percent-encoded link destination when valid.
 * @param value The destination to decode.
 * @returns The decoded destination, or the original if encoding is invalid.
 */
function decodeDestination(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch (error) {
    if (error instanceof URIError) return value;
    throw error;
  }
}

/**
 * Masks frontmatter text while preserving line positions.
 * @param content The Markdown content.
 * @returns The content with frontmatter masked.
 */
function stripFrontmatter(content: string): string {
  const firstNewline = content.indexOf("\n");
  if (firstNewline === -1 || content.slice(0, firstNewline).trim() !== "---")
    return content;
  let start = firstNewline + 1;
  while (start <= content.length) {
    const newline = content.indexOf("\n", start);
    const end = newline === -1 ? content.length : newline;
    const line = content.slice(
      start,
      newline !== -1 && content[end - 1] === "\r" ? end - 1 : end,
    );
    if (/^(?:---|\.\.\.)\s*$/.test(line)) {
      const after = newline === -1 ? end : newline + 1;
      return (
        content.slice(0, after).replace(/[^\r\n]/g, " ") + content.slice(after)
      );
    }
    if (newline === -1) break;
    start = newline + 1;
  }
  return content;
}
