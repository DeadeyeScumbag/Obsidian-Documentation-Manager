import path from "node:path";
import MarkdownIt from "markdown-it";
import {
  matchingTargets,
  obsidianAliases,
  obsidianTargets,
} from "./obsidianLinks";
import type { ObsidianTarget } from "./obsidianLinks";
import { extractIdBlock } from "./blocks/idBlocks";
import { markdownEvents, maskMarkdownExamples } from "./templateSections";
import { FUNCTION_DETAIL_KEYS, functionDetailId } from "./functionDetails";

export interface MarkdownFileContent {
  path: string;
  content: string;
}

export interface DocumentationLinkIssue {
  filePath: string;
  line: number;
  destination: string;
  target: LinkFindingTarget;
}

export interface LinkFindingTarget {
  kind: "link";
  format: "markdown" | "wiki";
  /** Zero-based occurrence among auditable links of this format in this file. */
  occurrence: number;
}

/** Target identities apply only to the source and Markdown content audited. */
export type DocumentationFindingTarget =
  | { kind: "document"; markdownPath: string }
  | {
      kind: "jsdoc";
      functionName: string;
      sourceOffset: number;
      field: "description" | "return";
    }
  | {
      kind: "jsdoc";
      functionName: string;
      sourceOffset: number;
      field: "parameter";
      parameterName: string;
    }
  | {
      kind: "markdown";
      functionName: string;
      sourceOffset: number;
      field: "description" | "example" | (typeof FUNCTION_DETAIL_KEYS)[number];
    }
  | LinkFindingTarget;

export interface DocumentationLinkAudit {
  issues: DocumentationLinkIssue[];
  checkedByFile: Map<string, number>;
}

export interface DocumentationHealthCheck {
  key: "jsdoc" | "description" | "example" | "link" | "contract";
  label: string;
  passed: number;
  total: number;
  weight: number;
}

export interface DocumentationHealthFinding {
  filePath: string;
  line: number;
  destination: string;
  target: DocumentationFindingTarget;
  category:
    | "document"
    | "jsdoc"
    | "description"
    | "example"
    | "link"
    | "contract";
  message: string;
}

export interface DocumentationHealthReport {
  score: number;
  pairedDocument: boolean;
  checks: DocumentationHealthCheck[];
  findings: DocumentationHealthFinding[];
}

export interface ProjectHealthReport {
  score?: number;
  sourceCount: number;
  files: {
    filePath: string;
    sourceFilePath?: string;
    label: string;
    line: number;
    issueCount: number;
    findings: DocumentationHealthFinding[];
  }[];
}

/**
 * Aggregates source health scores and groups findings by affected file.
 * @param reports The source health reports to average.
 * @param findings The findings to group.
 * @param projectRoot The root used for relative file labels.
 * @returns The project health summary.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function summarizeProjectHealth(
  reports: DocumentationHealthReport[],
  findings: DocumentationHealthFinding[],
  projectRoot: string,
): ProjectHealthReport {
  const files = new Map<string, ProjectHealthReport["files"][number]>();
  for (const finding of findings) {
    const filePath = path.resolve(finding.filePath);
    const file = files.get(filePath);
    if (file) {
      file.issueCount++;
      file.findings.push(finding);
      file.line = Math.min(file.line, finding.line);
    } else {
      files.set(filePath, {
        filePath,
        label: path.relative(projectRoot, filePath).split(path.sep).join("/"),
        line: finding.line,
        issueCount: 1,
        findings: [finding],
      });
    }
  }
  return {
    score: reports.length
      ? Math.round(
          reports.reduce((sum, report) => sum + report.score, 0) /
            reports.length,
        )
      : undefined,
    sourceCount: reports.length,
    files: [...files.values()].sort((a, b) => a.label.localeCompare(b.label)),
  };
}

export interface FunctionSectionHealth {
  line: number;
  description?: string;
  descriptionLine?: number;
  example?: string;
  details: {
    key: (typeof FUNCTION_DETAIL_KEYS)[number];
    value?: string;
    line: number;
  }[];
}

const markdown = new MarkdownIt();

interface ParsedDocumentationLink {
  kind: "markdown" | "wiki";
  destination: string;
  anchor?: string;
  rawTarget: string;
  occurrence: number;
  line?: number;
  range?: [number, number] | null;
  sourceRange?: { start: number; end: number };
}

interface CachedLinkFile {
  content: string;
  aliases?: Set<string>;
  targets?: ObsidianTarget[];
  links?: ParsedDocumentationLink[];
}

export class DocumentationLinkCache {
  private files = new Map<string, CachedLinkFile>();

  /**
   * Clears all cached link information.
   * @environment
   */
  clear(): void {
    this.files.clear();
  }

  /**
   * Removes cached entries not present in the supplied paths.
   * @param paths The file paths to retain.
   * @environment
   */
  retain(paths: Iterable<string>): void {
    const current = new Set(paths);
    for (const filePath of this.files.keys()) {
      if (!current.has(filePath)) this.files.delete(filePath);
    }
  }

  /**
   * Gets or replaces the cached entry for a file and its current content.
   * @param filePath The file path used as the cache key.
   * @param content The current Markdown content.
   * @returns The cached or newly created entry.
   * @environment
   */
  get(filePath: string, content: string): CachedLinkFile {
    const cached = this.files.get(filePath);
    if (cached?.content === content) return cached;
    const entry: CachedLinkFile = { content };
    this.files.set(filePath, entry);
    return entry;
  }
}

/**
 * Extracts local Markdown and wiki links for a documentation audit.
 * @param content The Markdown content.
 * @returns The parsed local links.
 */
function parseMarkdownLinks(
  content: string,
  environment: Record<string, unknown> = {},
): ParsedDocumentationLink[] {
  const links: ParsedDocumentationLink[] = [];
  for (const token of markdown.parse(content, environment)) {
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

function parseDocumentationLinks(content: string): ParsedDocumentationLink[] {
  const links = parseMarkdownLinks(content);
  const visible = maskMarkdownExamples(stripFrontmatter(content));
  let wikiOccurrence = 0;
  for (const match of visible.matchAll(/(?<!!)\[\[([^\]\r\n]+)\]\]/g)) {
    const rawTarget = match[1].split("|", 1)[0].replace(/\\\|/g, "|");
    const [destination = "", anchor] = rawTarget.split("#", 2);
    if (isExternalLink(destination)) continue;
    links.push({
      kind: "wiki",
      destination,
      anchor,
      rawTarget,
      occurrence: wikiOccurrence++,
      line: visible.slice(0, match.index).split(/\r?\n/).length - 1,
      sourceRange: { start: match.index, end: match.index + match[0].length },
    });
  }
  return links;
}

/**
 * Resolves a link finding to its exact source range in the audited Markdown.
 * Throws when the Markdown parsers cannot unambiguously agree on the link.
 * @param content
 * @param target
 * @param destination
 * @returns
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function resolveDocumentationLinkRange(
  content: string,
  target: LinkFindingTarget,
  destination: string,
): { start: number; end: number; requiresContext?: boolean } {
  const links = parseDocumentationLinks(content).filter(
    (link) => link.kind === target.format,
  );
  const selected = links[target.occurrence];
  if (!selected || selected.rawTarget !== destination)
    throw new Error("The link changed. Refresh the health report.");
  if (selected.sourceRange) return selected.sourceRange;

  const events = markdownEvents(content);
  const environment: Record<string, unknown> = {};
  markdown.parse(content, environment);
  const candidates = events
    .filter(([event, token]) => event === "enter" && token.type === "link")
    .flatMap(([, token]) => {
      const start = token.start.offset;
      const end = token.end.offset;
      const parsed = parseMarkdownLinks(content.slice(start, end), environment);
      return parsed.length === 1
        ? [{ start, end, destination: parsed[0].rawTarget }]
        : [];
    });
  if (
    candidates.length !== links.length ||
    candidates.some(
      (candidate, index) => candidate.destination !== links[index].rawTarget,
    )
  )
    throw new Error(
      "The link location is ambiguous. Open the file to edit it.",
    );
  const candidate = candidates[target.occurrence];
  const standalone = parseMarkdownLinks(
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
  const lines = content.split(/\r?\n/);
  let start = -1;
  let end = lines.length;
  let fence: { character: string; length: number } | undefined;
  let detailBlock: string | undefined;

  for (let line = 0; line < lines.length; line++) {
    if (detailBlock) {
      if (lines[line].trim() === `<!-- /id:${detailBlock} -->`)
        detailBlock = undefined;
      continue;
    }
    const fenceMarker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(lines[line]);
    if (fenceMarker) {
      if (!fence) {
        fence = { character: fenceMarker[1][0], length: fenceMarker[1].length };
      } else if (
        fenceMarker[1][0] === fence.character &&
        fenceMarker[1].length >= fence.length &&
        !fenceMarker[2].trim()
      ) {
        fence = undefined;
      }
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
  let detailFence: { character: string; length: number } | undefined;
  for (let index = 0; index < sectionLines.length; index++) {
    const line = sectionLines[index];
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (marker) {
      if (!detailFence) {
        detailFence = { character: marker[1][0], length: marker[1].length };
      } else if (
        marker[1][0] === detailFence.character &&
        marker[1].length >= detailFence.length &&
        !marker[2].trim()
      ) {
        detailFence = undefined;
      }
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

/**
 * Audits local links and counts checked links for each selected file.
 * @param files The Markdown files and content used for link resolution.
 * @param documentationRoot The root used to resolve documentation paths.
 * @param availableFiles The paths available as link destinations.
 * @param onlyFiles The optional subset of files to audit.
 * @param vaultRoot The vault root used to resolve vault-relative links.
 * @param cache The cache for parsed links, aliases, and targets.
 * @returns The broken links and per-file check counts.
 * @environment Needs review. Observed imports: `node:path`, `./obsidianLinks`.
 */
export function inspectDocumentationLinks(
  files: MarkdownFileContent[],
  documentationRoot: string,
  availableFiles: string[] = files.map(({ path: filePath }) => filePath),
  onlyFiles?: string[],
  vaultRoot = documentationRoot,
  cache = new DocumentationLinkCache(),
): DocumentationLinkAudit {
  const contents = new Map(
    files.map(({ path: filePath, content }) => [
      path.resolve(filePath),
      content,
    ]),
  );
  const paths = [...contents.keys()];
  cache.retain(paths);
  const indexedFiles = new Map(
    paths.map((filePath) => [
      filePath,
      cache.get(filePath, contents.get(filePath)!),
    ]),
  );
  const knownPaths = availableFiles.map((filePath) => path.resolve(filePath));
  const selectedFiles = onlyFiles
    ? new Set(onlyFiles.map((filePath) => path.resolve(filePath)))
    : undefined;
  const aliases = new Map(
    paths.map((filePath) => [
      filePath,
      (indexedFiles.get(filePath)!.aliases ??= new Set(
        obsidianAliases(contents.get(filePath) ?? "").map((alias) =>
          alias.toLowerCase(),
        ),
      )),
    ]),
  );
  const issues: DocumentationLinkIssue[] = [];
  const checkedByFile = new Map<string, number>();
  const addCheck = (filePath: string) => {
    checkedByFile.set(filePath, (checkedByFile.get(filePath) ?? 0) + 1);
  };

  const resolveFiles = (target: string): string[] => {
    const absolute = path.resolve(target);
    const candidates = path.extname(absolute)
      ? [absolute]
      : [
          absolute,
          `${absolute}.md`,
          `${absolute}.markdown`,
          path.join(absolute, "index.md"),
        ];
    return knownPaths.filter((candidate) =>
      candidates.some(
        (targetPath) => targetPath.toLowerCase() === candidate.toLowerCase(),
      ),
    );
  };

  const resolveWikiTarget = (
    destination: string,
    currentFile: string,
  ): string[] => {
    if (!destination) return [currentFile];
    if (destination.includes("/")) {
      const vaultRelative = resolveFiles(path.resolve(vaultRoot, destination));
      return vaultRelative.length
        ? vaultRelative
        : resolveFiles(path.resolve(documentationRoot, destination));
    }
    const name = destination.replace(/\.(?:md|markdown)$/i, "").toLowerCase();
    return paths.filter(
      (filePath) =>
        path.basename(filePath, path.extname(filePath)).toLowerCase() ===
          name || aliases.get(filePath)?.has(name),
    );
  };

  const resolveMarkdownTarget = (
    destination: string,
    currentFile: string,
  ): string[] => {
    const relative = resolveFiles(
      path.resolve(path.dirname(currentFile), destination),
    );
    if (
      relative.length ||
      destination.startsWith("./") ||
      destination.startsWith("../")
    ) {
      return relative;
    }
    const vaultRelative = resolveFiles(path.resolve(vaultRoot, destination));
    if (vaultRelative.length) return vaultRelative;
    const docsRelative = resolveFiles(
      path.resolve(documentationRoot, destination),
    );
    if (docsRelative.length || destination.includes("/")) return docsRelative;
    const name = destination.replace(/\.(?:md|markdown)$/i, "").toLowerCase();
    return paths.filter(
      (filePath) =>
        path.basename(filePath, path.extname(filePath)).toLowerCase() === name,
    );
  };

  const hasTarget = (targetFiles: string[], anchor?: string): boolean =>
    targetFiles.some((targetFile) => {
      if (!anchor) return true;
      const file = indexedFiles.get(targetFile);
      return (
        file !== undefined &&
        matchingTargets(
          anchor,
          (file.targets ??= obsidianTargets(file.content)),
        ).length > 0
      );
    });

  for (const [filePath, file] of indexedFiles) {
    if (selectedFiles && !selectedFiles.has(filePath)) continue;
    for (const link of (file.links ??= parseDocumentationLinks(file.content))) {
      addCheck(filePath);
      const targetFiles =
        link.kind === "wiki"
          ? resolveWikiTarget(link.destination, filePath)
          : link.destination
            ? resolveMarkdownTarget(link.destination, filePath)
            : [filePath];
      if (hasTarget(targetFiles, link.anchor)) continue;
      issues.push({
        filePath,
        line: (link.line ??= findDestinationLine(
          file.content,
          link.rawTarget,
          link.range ?? null,
        )),
        destination: link.rawTarget,
        target: {
          kind: "link",
          format: link.kind,
          occurrence: link.occurrence,
        },
      });
    }
  }

  return { issues, checkedByFile };
}

/**
 * Calculates a weighted documentation health percentage.
 * @param pairedDocument Whether the source has a paired document.
 * @param checks The weighted health checks.
 * @returns The rounded score from zero to one hundred.
 * @environment
 */
export function calculateDocumentationHealthScore(
  pairedDocument: boolean,
  checks: DocumentationHealthCheck[],
): number {
  if (!pairedDocument) return 0;
  const totalWeight = checks.reduce((total, check) => total + check.weight, 0);
  if (totalWeight === 0) return 100;
  const weightedPassRate = checks.reduce(
    (total, check) =>
      total +
      check.weight * (check.total === 0 ? 1 : check.passed / check.total),
    0,
  );
  return Math.round((weightedPassRate / totalWeight) * 100);
}

/**
 * Finds the line containing a link destination within a parsed token range.
 * @param content The Markdown content.
 * @param destination The link destination text.
 * @param range The optional token line range.
 * @returns The zero-based line containing the destination, or the range start.
 */
function findDestinationLine(
  content: string,
  destination: string,
  range: [number, number] | null,
): number {
  const lines = content.split(/\r?\n/);
  const start = range?.[0] ?? 0;
  const end = range?.[1] ?? lines.length;
  for (let line = start; line < end; line++) {
    if (lines[line].includes(destination)) return line;
  }
  return start;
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
  const lines = content.split(/\r?\n/);
  if (lines[0]?.trim() !== "---") return content;
  const closingLine = lines.findIndex(
    (line, index) => index > 0 && /^(?:---|\.\.\.)\s*$/.test(line),
  );
  if (closingLine === -1) return content;
  let end = 0;
  for (let line = 0; line <= closingLine; line++) {
    const newline = content.indexOf("\n", end);
    end = newline === -1 ? content.length : newline + 1;
  }
  return content.slice(0, end).replace(/[^\r\n]/g, " ") + content.slice(end);
}
