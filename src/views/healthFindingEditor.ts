import fs from "node:fs/promises";
import { getSourceFile } from "../fileSync/tsParsing/files";
import { getExportedFunctions } from "../fileSync/tsParsing/functionDeclarations";
import { resolveJsDocFindingEdit } from "../fileSync/tsParsing/healthIssueJsDoc";
import { resolveDocumentationLinkRange } from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationHealthFinding,
  DocumentationHealthReport,
} from "../fileSync/markdown/documentationHealth";
import { resolveMarkdownFindingRange } from "../fileSync/markdown/healthIssueRanges";
import { getActiveDocumentPair } from "./documentActions";
import { prepareHealthIssueEdit } from "./healthIssueEdits";
import type { HealthIssueEditSession } from "./healthIssueEdits";

export interface PreparedHealthFinding {
  session: HealthIssueEditSession;
  title: string;
  content: string;
  unsupportedReason?: string;
  formatReplacement: (content: string) => string;
}

/**
 * Rechecks a finding against current files and captures its trusted edit range.
 * @param finding
 * @param expectedMarkdownPath
 * @param audit
 * @returns
 * @environment Needs review. Observed imports: `./documentActions`, `node:fs/promises`, `../fileSync/tsParsing/files`, `../fileSync/tsParsing/healthIssueJsDoc`, `../fileSync/tsParsing/functionDeclarations`, `../fileSync/markdown/healthIssueRanges`, `../fileSync/markdown/documentationHealth`, `./healthIssueEdits`.
 */
export async function prepareHealthFinding(
  finding: DocumentationHealthFinding,
  expectedMarkdownPath: string,
  audit: (
    source: string,
    markdown: string,
    content: string | undefined,
  ) => Promise<DocumentationHealthReport>,
): Promise<PreparedHealthFinding> {
  const pair = await getActiveDocumentPair();
  if (!pair || pair.markdownPath !== expectedMarkdownPath)
    throw new Error("The active document changed. Refresh the health report.");
  if (finding.target.kind === "document")
    throw new Error("The missing document cannot be edited.");
  const source = await fs.readFile(pair.sourcePath, "utf8");
  const markdown =
    finding.filePath === pair.markdownPath
      ? await fs.readFile(pair.markdownPath, "utf8")
      : undefined;
  if (
    (finding.target.kind === "jsdoc" && finding.filePath !== pair.sourcePath) ||
    (finding.target.kind !== "jsdoc" && finding.filePath !== pair.markdownPath)
  )
    throw new Error("The health issue does not belong to the active document.");
  const fresh = await audit(pair.sourcePath, pair.markdownPath, markdown);
  if (
    !fresh.findings.some(
      (item) =>
        item.filePath === finding.filePath &&
        item.destination === finding.destination &&
        JSON.stringify(item.target) === JSON.stringify(finding.target),
    )
  )
    throw new Error("The health issue changed. Refresh the health report.");
  if ((await fs.readFile(pair.sourcePath, "utf8")) !== source)
    throw new Error("The source changed. Refresh the health report.");
  const sourceFile = getSourceFile(pair.sourcePath);
  if (!sourceFile || sourceFile.getFullText() !== source)
    throw new Error("The source changed. Refresh the health report.");

  const target = finding.target;
  let start: number;
  let end: number;
  let initial: string;
  let unsupportedReason: string | undefined;
  let formatReplacement: (value: string) => string;
  if (target.kind === "jsdoc") {
    const resolved = resolveJsDocFindingEdit(sourceFile, source, target);
    ({ start, end, initialContent: initial, formatReplacement } = resolved);
  } else {
    if (markdown === undefined)
      throw new Error("The documentation changed. Refresh the health report.");
    const formatMarkdown = (value: string) => {
      const lineEnding = markdown.includes("\r\n") ? "\r\n" : "\n";
      const formatted = value.replace(/\r\n|\r|\n/g, lineEnding);
      if (
        /(?:^|\n)[ \t]*<!-- \/?id:(?:functionDescription|example|functionNotes|function-(?:returnDetails|sideEffects|failureBehavior|environment)) -->[ \t]*(?=\r?(?:\n|$))/.test(
          formatted,
        )
      )
        throw new Error("The content contains reserved documentation markers.");
      return formatted;
    };
    if (target.kind === "markdown") {
      const matches = getExportedFunctions(sourceFile, true).filter(
        ({ name, node }) =>
          name === target.functionName &&
          node.getStart() === target.sourceOffset,
      );
      if (matches.length !== 1)
        throw new Error("The function changed. Refresh the health report.");
      const resolved = resolveMarkdownFindingRange(markdown, target);
      ({ start, end } = resolved);
      initial = markdown.slice(start, end);
      formatReplacement = (value) => {
        return (
          (resolved.before ?? "") +
          formatMarkdown(value) +
          (resolved.after ?? "")
        );
      };
    } else {
      const resolved = resolveDocumentationLinkRange(
        markdown,
        target,
        finding.destination,
      );
      ({ start, end } = resolved);
      if (resolved.requiresContext)
        unsupportedReason =
          "Reference links cannot be safely edited here. Edit the link in the source file instead.";
      else if (target.format === "wiki")
        unsupportedReason =
          "Wiki links cannot be safely edited here. Edit the link in the source file instead.";
      initial = markdown.slice(start, end);
      formatReplacement = (value) => {
        if (unsupportedReason) throw new Error(unsupportedReason);
        return formatMarkdown(value);
      };
    }
  }
  const session = await prepareHealthIssueEdit(
    finding.filePath,
    target.kind === "jsdoc" ? source : markdown!,
    start,
    end,
    source,
  );
  return {
    session,
    title: finding.message,
    content: initial,
    unsupportedReason,
    formatReplacement,
  };
}
