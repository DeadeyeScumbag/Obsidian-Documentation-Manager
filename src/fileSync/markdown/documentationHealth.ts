import path from "node:path";
import MarkdownIt from "markdown-it";
import {
  matchingTargets,
  obsidianAliases,
  obsidianTargets,
} from "./obsidianLinks";
import type { ObsidianTarget } from "./obsidianLinks";
import { extractIdBlock } from "./blocks/idBlocks";
import { maskMarkdownExamples } from "./templateSections";

export interface MarkdownFileContent {
  path: string;
  content: string;
}

export interface DocumentationLinkIssue {
  filePath: string;
  line: number;
  destination: string;
}

export interface DocumentationLinkAudit {
  issues: DocumentationLinkIssue[];
  checkedByFile: Map<string, number>;
}

export interface DocumentationHealthCheck {
  key: "jsdoc" | "description" | "example" | "link";
  label: string;
  passed: number;
  total: number;
  weight: number;
}

export interface DocumentationHealthFinding extends DocumentationLinkIssue {
  category: "document" | "jsdoc" | "description" | "example" | "link";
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
}

const markdown = new MarkdownIt();

interface ParsedDocumentationLink {
  kind: "markdown" | "wiki";
  destination: string;
  anchor?: string;
  rawTarget: string;
  line?: number;
  range?: [number, number] | null;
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
   */
  clear(): void {
    this.files.clear();
  }

  /**
   * Removes cached entries not present in the supplied paths.
   * @param paths The file paths to retain.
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
function parseDocumentationLinks(content: string): ParsedDocumentationLink[] {
  const links: ParsedDocumentationLink[] = [];
  for (const token of markdown.parse(content, {})) {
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
        range: token.map,
      });
    }
  }
  const visible = maskMarkdownExamples(stripFrontmatter(content));
  for (const match of visible.matchAll(/(?<!!)\[\[([^\]\r\n]+)\]\]/g)) {
    const rawTarget = match[1].split("|", 1)[0].replace(/\\\|/g, "|");
    const [destination = "", anchor] = rawTarget.split("#", 2);
    if (isExternalLink(destination)) continue;
    links.push({
      kind: "wiki",
      destination,
      anchor,
      rawTarget,
      line: visible.slice(0, match.index).split(/\r?\n/).length - 1,
    });
  }
  return links;
}

/**
 * Finds a function section and its description and example blocks.
 * @param content The Markdown document content.
 * @param functionName The heading identifying the function.
 * @returns The section details, or undefined if the heading is absent.
 */
export function inspectFunctionSection(
  content: string,
  functionName: string,
): FunctionSectionHealth | undefined {
  const lines = content.split(/\r?\n/);
  let start = -1;
  let end = lines.length;
  let fence: { character: string; length: number } | undefined;

  for (let line = 0; line < lines.length; line++) {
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
  const description = extractIdBlock(section, "functionDescription");
  const example = extractIdBlock(section, "example");
  const markerLine = lines
    .slice(start, end)
    .findIndex((line) => line.trim() === "<!-- id:functionDescription -->");

  return {
    line: start,
    description,
    descriptionLine: markerLine === -1 ? start : start + markerLine,
    example,
  };
}

/**
 * Finds broken local Markdown and Obsidian links.
 * @param files The Markdown files to inspect.
 * @param documentationRoot The root used to resolve documentation paths.
 * @param availableFiles The paths available as link destinations.
 * @param vaultRoot The vault root used to resolve vault-relative links.
 * @returns The broken link findings.
 */
export function findBrokenDocumentationLinks(
  files: MarkdownFileContent[],
  documentationRoot: string,
  availableFiles: string[] = files.map(({ path: filePath }) => filePath),
  vaultRoot = documentationRoot,
): DocumentationLinkIssue[] {
  return inspectDocumentationLinks(
    files,
    documentationRoot,
    availableFiles,
    undefined,
    vaultRoot,
  ).issues;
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
  return closingLine === -1
    ? content
    : [
        ...lines
          .slice(0, closingLine + 1)
          .map((line) => line.replace(/[^\r\n]/g, " ")),
        ...lines.slice(closingLine + 1),
      ].join("\n");
}
