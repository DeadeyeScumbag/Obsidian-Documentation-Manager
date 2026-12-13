import { hashNormalizedMarkdown as hash } from "./normalizedHash";
import { Project, SyntaxKind, ts } from "ts-morph";
import type { SourceFile } from "ts-morph";
import { mdCheckboxString } from "../../config";
import {
  getExportedFunctions,
  getFunctionJsDocs,
} from "../tsParsing/functionDeclarations";
import { markdownHtmlComments } from "./templateSections";
import {
  getGitHubBugIssueState,
  getGitHubBugIssueUrl,
} from "./githubBugIssues";
import { getLineEnding } from "../../lineEnding";

const opening = "<!-- odm:jsdoc-bugs:";
const closing = "<!-- /odm:jsdoc-bugs -->";
const heading = /(?:^|\r?\n)## Bugs\r?\n(?:[ \t]*\r?\n)*---(?=\r?\n|$)/;

/**
 * Returns the positions of bug markers within a Markdown header.
 * @param header The Markdown header to search for bug markers.
 * @param type The type of bug marker to look for ("jsdoc" or "function").
 * @returns An object containing the start and end positions of the bug markers.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function bugMarkerPositions(
  header: string,
  type: "jsdoc" | "function",
): {
  starts: number[];
  ends: number[];
} {
  const opening = `<!-- odm:${type}-bugs:`;
  const closing = `<!-- /odm:${type}-bugs -->`;
  if (!header.includes(opening) && !header.includes(closing))
    return { starts: [], ends: [] };
  const starts: number[] = [];
  const ends: number[] = [];
  for (const { start, end } of markdownHtmlComments(header)) {
    const comment = header.slice(start, end);
    if (comment.startsWith(opening)) starts.push(start);
    else if (comment === closing) ends.push(start);
  }
  return { starts, ends };
}

/**
 * Restores the internal file-bug boundary used during collision resolution.
 * @param header The Markdown header.
 * @returns The header with a file-bug boundary.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function ensureFileBugSection(header: string): string {
  if (heading.test(header)) return header;
  const lineEnding = getLineEnding(header);
  const marker = /\r?\n<!-- component-type:[^\s>]* -->/.exec(header);
  const position = marker?.index ?? header.length;
  return `${header.slice(0, position)}${lineEnding}## Bugs${lineEnding}---${header.slice(position)}`;
}

/**
 * Removes the empty generated file-bug section while retaining manual content.
 * @param header The Markdown header.
 * @returns The header without an empty file-bug section.
 * @environment Needs review. Observed imports: `./templateSections`.
 */
export function removeEmptyFileBugSection(header: string): string {
  const heading =
    /(?:^|\r?\n)## Bugs[ \t]*\r?\n(?:[ \t]*\r?\n)*---[ \t]*(?=\r?\n|$)/;
  const boundary =
    /(?:^|\r?\n)(?:#{1,2} [^\r\n]+|[ \t]*<!-- (?:component-type:|odm:(?:generated-baseline|template-baseline|excluded-functions):))/;
  const match = heading.exec(header);
  if (!match) return header;

  const contentStart = match.index + match[0].length;
  const remainder = header.slice(contentStart);
  const boundaryMatch = boundary.exec(remainder);
  const contentEnd = boundaryMatch
    ? contentStart + boundaryMatch.index
    : header.length;
  const content = header.slice(contentStart, contentEnd);
  const withoutIdMarkers = content
    .replace(/^[ \t]*<!-- id:bugs -->[ \t]*(?:\r?\n)?/gm, "")
    .replace(/^[ \t]*<!-- \/id:bugs -->[ \t]*(?:\r?\n)?/gm, "")
    .replace(/\r?\n/g, "");
  if (withoutIdMarkers.trim()) return header;

  return `${header.slice(0, match.index)}${header.slice(contentEnd)}`;
}

/**
 * Extracts bug descriptions from all JSDoc blocks in a source file.
 * @param content The saved source text.
 * @param fileName The source filename, including its extension.
 * @returns The bug descriptions in source order.
 * @param excludeFunctionComments Whether to exclude bug comments found within function JSDoc blocks.
 * @environment Needs review. Observed imports: `ts-morph`, `../tsParsing/functionDeclarations`.
 */
export function extractJsDocBugs(
  content: string,
  fileName: string,
  excludeFunctionComments = false,
): string[] {
  if (!content.includes("@bug")) return [];
  const project = new Project({ useInMemoryFileSystem: true });
  const source = project.createSourceFile(`/source/${fileName}`, content);
  return extractJsDocBugsFromSource(source, excludeFunctionComments);
}

/**
 * Extracts bug descriptions from an already parsed source file.
 * @param source The parsed source file.
 * @param excludeFunctionComments Whether to exclude function JSDoc blocks.
 * @returns The bug descriptions in source order.
 * @environment Needs review. Observed imports: `ts-morph`, `../tsParsing/functionDeclarations`.
 */
export function extractJsDocBugsFromSource(
  source: SourceFile,
  excludeFunctionComments = false,
): string[] {
  const content = source.getFullText();
  if (!content.includes("@bug")) return [];
  let project: Project | undefined;
  const compilerSource = source.compilerNode;
  const pending = [...compilerSource.getChildren(compilerSource)].reverse();
  const tokens: ts.Node[] = [];
  while (pending.length) {
    const node = pending.pop()!;
    if (
      ts.isToken(node) &&
      node.kind !== SyntaxKind.SingleLineCommentTrivia &&
      node.kind !== SyntaxKind.MultiLineCommentTrivia
    ) tokens.push(node);
    const children = node.getChildren(compilerSource);
    for (let index = children.length - 1; index >= 0; index--)
      pending.push(children[index]);
  }
  const spans = tokens
    .map((token) => ({ start: token.getStart(compilerSource), end: token.getEnd() }))
    .sort((a, b) => a.start - b.start);
  const insideToken = (position: number) => {
    let low = 0;
    let high = spans.length;
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      if (spans[middle].start <= position) low = middle + 1;
      else high = middle;
    }
    return low > 0 && spans[low - 1].end > position;
  };
  const comments = new Map<number, string>();
  const functionComments = excludeFunctionComments
    ? new Set(
        getExportedFunctions(source, true).flatMap(({ node }) =>
          getFunctionJsDocs(node).map((doc) => doc.getStart()),
        ),
      )
    : new Set<number>();
  for (const token of tokens) {
    for (const position of [token.getFullStart(), token.getEnd()]) {
      for (const range of [
        ...(ts.getLeadingCommentRanges(content, position) ?? []),
        ...(ts.getTrailingCommentRanges(content, position) ?? []),
      ]) {
        if (
          content.startsWith("/**", range.pos) &&
          !functionComments.has(range.pos) &&
          !insideToken(range.pos)
        ) {
          const comment = content.slice(range.pos, range.end);
          if (comment.includes("@bug")) comments.set(range.pos, comment);
        }
      }
    }
  }
  return [...comments]
    .sort(([a], [b]) => a - b)
    .flatMap(([position, comment]) => {
      const file = (project ??= new Project({
        useInMemoryFileSystem: true,
      })).createSourceFile(
        `/comments/bug-comment-${position}.ts`,
        `${comment}\nconst entry = 0;`,
      );
      const descriptions = file
        .getDescendantsOfKind(SyntaxKind.JSDocTag)
        .filter((tag) => tag.getTagName() === "bug")
        .map(
          (tag) =>
            tag
              .getText()
              .replace(/^@bug\b/, "")
              .replace(/\r?\n[ \t]*\*[ \t]?/g, "\n")
              .replace(/\{@link\s+(https:\/\/github\.com\/[^\s}]+)\s*\}/g, "$1")
              .replace(/\s+/g, " ")
              .trim() || "Needs description.",
        );
      project.removeSourceFile(file);
      return descriptions;
    });
}

function escapeText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/[\\`*_[\]]/g, "\\$&");
}

/**
 * Renders a JSDoc bug description as a Markdown string.
 * @param description The bug description to render.
 * @returns The rendered Markdown string for the bug.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function renderJsDocBug(description: string): string {
  const issueUrl = getGitHubBugIssueUrl(description);
  const issue = issueUrl
    ? { index: description.indexOf(issueUrl), 0: issueUrl }
    : undefined;
  const text = issue
    ? `${escapeText(description.slice(0, issue.index))}<${issue[0]}>${escapeText(description.slice(issue.index + issue[0].length))}`
    : escapeText(description);
  return `${mdCheckboxString} ${text}${getGitHubBugIssueState(description) === "open" ? " (GitHub: open)" : ""}`;
}

/**
 * Updates the managed JSDoc bug entries without changing manual bug notes.
 * @param header The Markdown header.
 * @param bugs The source bug descriptions.
 * @returns The updated header.
 * @environment
 */
export function updateJsDocBugs(header: string, bugs: string[]): string {
  const { starts, ends } = bugMarkerPositions(header, "jsdoc");
  if (starts.length !== ends.length || starts.length > 1)
    throw new Error(
      "Invalid JSDoc bugs markers. Restore or remove both markers before syncing.",
    );
  if (starts.length) {
    const start = starts[0];
    const end = ends[0] + closing.length;
    const block = header.slice(start, end);
    const match =
      /^<!-- odm:jsdoc-bugs:([a-f0-9]{64}) -->\r?\n([\s\S]*?)\r?\n<!-- \/odm:jsdoc-bugs -->$/.exec(
        block,
      );
    if (!match || hash(match[2]) !== match[1])
      throw new Error(
        "Generated JSDoc bugs were edited. Move manual notes outside their markers or restore the generated entries before syncing.",
      );
    const prefix = header.slice(0, start).replace(/\r?\n$/, "");
    header = prefix + header.slice(end);
  }
  if (!bugs.length) return header;
  const match = heading.exec(header);
  if (!match)
    throw new Error("Cannot add JSDoc bugs: the Bugs heading is missing.");
  const lineEnding = getLineEnding(header);
  const entries = bugs.map(renderJsDocBug).join("\n");
  const block =
    `${opening}${hash(entries)} -->\n${entries}\n${closing}`.replace(
      /\n/g,
      lineEnding,
    );
  const position = match.index + match[0].length;
  return `${header.slice(0, position)}${lineEnding}${block}${header.slice(position)}`;
}
