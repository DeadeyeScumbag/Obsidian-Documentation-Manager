import path from "node:path";
import YAML from "yaml";
import {
  mdEvents,
  maskMDExamples,
  maskMDRanges,
  maskObsidianComments,
  parseTemplateSections,
} from "./templateSections";

const FRONTMATTER_PATTERN =
  /^---[ \t]*(?:\r\n|\n|\r)([\s\S]*?)^---[ \t]*(?:(?:\r\n|\n|\r)|$)/m;

/**
 * Finds a frontmatter block at the start of Markdown.
 * @param md The Markdown content.
 * @returns The frontmatter match, or undefined if absent.
 */
function frontmatter(md: string): RegExpExecArray | undefined {
  if (!md.startsWith("---")) return undefined;
  const match = FRONTMATTER_PATTERN.exec(md);
  return match?.index === 0 ? match : undefined;
}

export interface ObsidianTarget {
  kind: "heading" | "block";
  parts: string[];
}

export interface ObsidianLink {
  start: number;
  end: number;
  destination: string;
  anchor: string;
  wiki: boolean;
  frontmatter: boolean;
}

/**
 * Reads string aliases from Markdown frontmatter.
 * @param md The Markdown document content.
 * @returns The aliases declared in frontmatter.
 * @environment Needs review. Observed imports: `yaml`.
 */
export function obsidianAliases(md: string): string[] {
  const match = frontmatter(md);
  if (!match) return [];
  const props: unknown = YAML.parse(match[1]);
  if (
    !props ||
    typeof props !== "object" ||
    !("aliases" in props)
  )
    return [];
  const aliases = Array.isArray(props.aliases)
    ? props.aliases
    : [props.aliases];
  return aliases.filter((alias): alias is string => typeof alias === "string");
}

/**
 * Normalizes a heading for case-insensitive anchor comparison.
 * @param value The heading text.
 * @returns The normalized heading.
 */
function normalizedHeading(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Finds heading and block targets outside Markdown examples and frontmatter.
 * @param md The Markdown document content.
 * @returns The available Obsidian targets.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function obsidianTargets(md: string): ObsidianTarget[] {
  const header = frontmatter(md)?.[0] ?? "";
  const withoutFrontmatter =
    header.replace(/[^\r\n]/g, " ") + md.slice(header.length);
  const headings = parseTemplateSections(withoutFrontmatter, true)
    .slice(1)
    .map((section) => ({
      kind: "heading" as const,
      parts: section.path.map((part) => part.title),
    }));
  if (!withoutFrontmatter.includes("^")) return headings;
  const blocks = [
    ...maskMDExamples(withoutFrontmatter).matchAll(
      /(?:^|[ \t])\^([A-Za-z0-9-]+)[ \t]*(?=\r?$)/gm,
    ),
  ].map((match) => ({ kind: "block" as const, parts: [match[1]] }));
  return [...headings, ...blocks];
}

/**
 * Matches an Obsidian anchor against heading or block targets.
 * @param anchor The heading path or block anchor.
 * @param targets The targets to search.
 * @returns The matching targets.
 * @environment
 */
export function matchingTargets(
  anchor: string,
  targets: ObsidianTarget[],
): ObsidianTarget[] {
  if (anchor.startsWith("^")) {
    return targets.filter(
      (target) =>
        target.kind === "block" && target.parts[0] === anchor.slice(1),
    );
  }
  const parts = anchor.split("#").map(normalizedHeading);
  return targets.filter(
    (target) =>
      target.kind === "heading" &&
      parts.length <= target.parts.length &&
      parts.every(
        (part, i) =>
          part ===
          normalizedHeading(
            target.parts[target.parts.length - parts.length + i],
          ),
      ),
  );
}

/**
 * Finds Markdown and wiki links containing anchors.
 * @param md The Markdown document content.
 * @returns The links and their anchor offsets, ordered by position.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function obsidianLinks(md: string): ObsidianLink[] {
  if (!md.includes("#") || !md.includes("[")) return [];
  const frontmatterEnd = frontmatter(md)?.[0].length ?? 0;
  const visible = maskMDExamples(md);
  const masked = maskObsidianComments(md, true);
  const events = mdEvents(masked);
  const excluded = events
    .filter(
      ([event, token]) =>
        event === "enter" &&
        (token.type === "resource" || token.type === "definition"),
    )
    .map(([, token]) => [token.start.offset, token.end.offset] as const);
  const visibleLinks = maskMDRanges(visible, excluded);

  const links: ObsidianLink[] = [];
  for (const match of visibleLinks.matchAll(/\[\[([^\]\r\n]+)\]\]/g)) {
    const text = md.slice(
      match.index + 2,
      match.index + match[0].length - 2,
    );
    const pipe = text.indexOf("|");
    const targetEnd =
      pipe === -1
        ? text.length
        : pipe > 0 && text[pipe - 1] === "\\"
          ? pipe - 1
          : pipe;
    const target = text.slice(0, targetEnd);
    const hash = target.indexOf("#");
    if (hash === -1 || hash === target.length - 1) continue;
    links.push({
      start: match.index + 2 + hash + 1,
      end: match.index + 2 + targetEnd,
      destination: target.slice(0, hash),
      anchor: target.slice(hash + 1),
      wiki: true,
      frontmatter: match.index < frontmatterEnd,
    });
  }

  for (const [event, token] of events) {
    if (
      event !== "enter" ||
      (token.type !== "resourceDestinationString" &&
        token.type !== "definitionDestinationString")
    )
      continue;
    const raw = md.slice(token.start.offset, token.end.offset);
    const hash = raw.indexOf("#");
    if (hash === -1 || hash === raw.length - 1) continue;
    let destination: string;
    let anchor: string;
    try {
      destination = decodeURIComponent(raw.slice(0, hash));
      anchor = decodeURIComponent(raw.slice(hash + 1));
    } catch (error) {
      if (!(error instanceof URIError)) throw error;
      console.warn(`Invalid encoded Markdown link: ${raw}`);
      continue;
    }
    links.push({
      start: token.start.offset + hash + 1,
      end: token.end.offset,
      destination,
      anchor,
      wiki: false,
      frontmatter: token.start.offset < frontmatterEnd,
    });
  }
  return links.sort((a, b) => a.start - b.start);
}

/**
 * Determines whether a link resolves to a document or requires disambiguation.
 * @param link The link to inspect.
 * @param sourcePath The path of the document containing the link.
 * @param targetPath The candidate destination document.
 * @param vaultRoot The optional vault root for wiki paths.
 * @param aliases The destination document's aliases.
 * @returns Whether the target matches, does not match, or is ambiguous.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function linkTargetsDoc(
  link: ObsidianLink,
  sourcePath: string,
  targetPath: string,
  vaultRoot: string | undefined,
  aliases: readonly string[] = [],
): "yes" | "no" | "ambiguous" {
  const destination = link.destination;
  if (!destination) return sourcePath === targetPath ? "yes" : "no";
  if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(destination)) return "no";
  const targetWithoutExtension = targetPath.replace(/\.md$/i, "");
  const destinationWithoutExtension = destination.replace(/\.md$/i, "");
  if (
    !link.wiki &&
    (destination.startsWith("./") || destination.startsWith("../"))
  ) {
    return path.resolve(
      path.dirname(sourcePath),
      destinationWithoutExtension,
    ) === targetWithoutExtension
      ? "yes"
      : "no";
  }
  if (link.wiki && vaultRoot && destination.includes("/")) {
    if (
      path.resolve(vaultRoot, destinationWithoutExtension) ===
      targetWithoutExtension
    )
      return "yes";
  }
  const base = path.basename(targetWithoutExtension);
  const lowered = destinationWithoutExtension.toLowerCase();
  if (
    (link.wiki &&
      aliases.some(
        (alias) => alias.toLowerCase() === destination.toLowerCase(),
      )) ||
    lowered === base.toLowerCase() ||
    targetWithoutExtension
      .split(path.sep)
      .join("/")
      .toLowerCase()
      .endsWith(`/${lowered.replace(/^\/+/, "")}`)
  ) {
    return "ambiguous";
  }
  return "no";
}

/**
 * Replaces selected link anchors while preserving their surrounding Markdown.
 * @param md The Markdown document content.
 * @param replacements The links and replacement targets.
 * @returns The Markdown with updated anchors.
 * @environment
 */
export function replaceObsidianLinks(
  md: string,
  replacements: Array<{ link: ObsidianLink; target: ObsidianTarget }>,
): string {
  let result = md;
  for (const { link, target } of [...replacements].sort(
    (a, b) => b.link.start - a.link.start,
  )) {
    const anchor =
      target.kind === "block" ? `^${target.parts[0]}` : target.parts.join("#");
    const replacement = link.wiki
      ? anchor
      : target.kind === "block" && md[link.start] === "^"
        ? `^${encodeURIComponent(target.parts[0])}`
        : anchor.split("#").map(encodeURIComponent).join("#");
    result = result.slice(0, link.start) + replacement + result.slice(link.end);
  }
  return result;
}
