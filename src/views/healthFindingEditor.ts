import fs from "node:fs/promises";
import { getSourceFile } from "../fileSync/tsParsing/files";
import {
  getFuncAtOffset,
  getFuncJsDocDeclaration,
} from "../fileSync/tsParsing/functionDeclarations";
import { resolveJsDocFindingEdit } from "../fileSync/tsParsing/healthIssueJsDoc";
import { resolveDocLinkRange } from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationHealthFinding,
  DocumentationHealthReport,
} from "../fileSync/markdown/documentationHealth";
import { resolveMDFindingRange } from "../fileSync/markdown/healthIssueRanges";
import { getActiveDocPair } from "./documentActions";
import type { DocumentPair } from "./documentActions";
import { prepareHealthIssueEdit } from "./healthIssueEdits";
import type { HealthIssueEditSession } from "./healthIssueEdits";
import { getLineEnding } from "../lineEnding";

export interface PreparedHealthFinding {
  session: HealthIssueEditSession;
  title: string;
  description: string;
  exampleLabel: string;
  expectedExample: string;
  content: string;
  functionSource?: string;
  functionLanguage?: "javascript" | "typescript";
  unsupportedReason?: string;
  formatReplacement: (content: string) => string;
}

function getHealthFindingGuidance(
  target: Exclude<DocumentationHealthFinding["target"], { kind: "document" }>,
): {
  description: string;
  exampleLabel: string;
  expectedExample: string;
} {
  if (target.kind === "jsdoc") {
    if (target.field === "parameter") {
      return {
        description: `Add a clear explanation of the ${target.parameterName} parameter, including what value it accepts or how it is used.`,
        exampleLabel: "JSDoc example",
        expectedExample: `@param ${target.parameterName} Describe the input value.`,
      };
    }
    if (target.field === "return") {
      return {
        description: "Explain the value or outcome returned by this function.",
        exampleLabel: "JSDoc example",
        expectedExample: "@returns Describe the value returned.",
      };
    }
    return {
      description: `Add a concise summary of what ${target.functionName} does and when it should be used.`,
      exampleLabel: "JSDoc example",
      expectedExample: `/**\n * Describe what ${target.functionName} does and when to use it.\n */`,
    };
  }
  if (target.kind === "link") {
    return {
      description: "Update this broken local link so it points to an existing documentation page.",
      exampleLabel: "Expected Markdown example",
      expectedExample: "[API guide](./api-guide.md)",
    };
  }
  switch (target.field) {
    case "description":
      return {
        description: `Add a concise description of ${target.functionName}'s purpose and behavior to its generated Markdown section.`,
        exampleLabel: "Expected Markdown example",
        expectedExample: `Describes what ${target.functionName} does and when to use it.`,
      };
    case "example":
      return {
        description: `Add a representative usage example for ${target.functionName}. Include a fenced code block that demonstrates a typical call.`,
        exampleLabel: "Expected Markdown example",
        expectedExample: `\`\`\`\nconst result = ${target.functionName}(input);\n\`\`\``,
      };
    case "returnDetails":
      return {
        description: "Explain what the function returns and how callers should interpret the result.",
        exampleLabel: "Expected Markdown example",
        expectedExample: "Returns the created item, or undefined when no item is available.",
      };
    case "sideEffects":
      return {
        description: "Describe any observable changes the function makes outside its return value.",
        exampleLabel: "Expected Markdown example",
        expectedExample: "Writes the updated settings to the active document.",
      };
    case "failureBehavior":
      return {
        description: "Explain when the function can fail and how it reports or handles failures.",
        exampleLabel: "Expected Markdown example",
        expectedExample: "Throws an error when the document cannot be read.",
      };
    case "environment":
      return {
        description: "Document runtime or environment requirements that callers need to know.",
        exampleLabel: "Expected Markdown example",
        expectedExample: "Requires an active VS Code workspace.",
      };
  }
}

/**
 * Rechecks a finding against current files and captures its trusted edit range.
 * @param finding The health finding to prepare for editing.
 * @param expectedMDPath The expected path of the markdown file associated with the finding.
 * @param audit A function to re-audit the source and markdown content.
 * @param resolvePair Resolves the active document pair.
 * @param allowMoved Whether to find the same issue at a new source offset.
 * @returns The prepared health finding with its edit session and related metadata.
 * @environment Needs review. Observed imports: `./documentActions`, `node:fs/promises`, `../fileSync/tsParsing/files`, `../fileSync/tsParsing/healthIssueJsDoc`, `../fileSync/tsParsing/functionDeclarations`, `../fileSync/markdown/healthIssueRanges`, `../fileSync/markdown/documentationHealth`, `./healthIssueEdits`.
 */
export async function prepareHealthFinding(
  finding: DocumentationHealthFinding,
  expectedMDPath: string,
  audit: (
    source: string,
    md: string,
    content: string | undefined,
  ) => Promise<DocumentationHealthReport>,
  resolvePair: () => Promise<DocumentPair | undefined> = getActiveDocPair,
  allowMoved = false,
): Promise<PreparedHealthFinding> {
  const pair = await resolvePair();
  if (!pair || pair.markdownPath !== expectedMDPath)
    throw new Error("The active document changed. Refresh the health report.");
  if (finding.target.kind === "document")
    throw new Error("The missing document cannot be edited.");
  const source = await fs.readFile(pair.sourcePath, "utf8");
  const md =
    finding.filePath === pair.markdownPath
      ? await fs.readFile(pair.markdownPath, "utf8")
      : undefined;
  if (
    (finding.target.kind === "jsdoc" && finding.filePath !== pair.sourcePath) ||
    (finding.target.kind !== "jsdoc" && finding.filePath !== pair.markdownPath)
  )
    throw new Error("The health issue does not belong to the active document.");
  const fresh = await audit(pair.sourcePath, pair.markdownPath, md);
  const matches = fresh.findings.filter((item) => {
    if (
      item.filePath !== finding.filePath ||
      item.destination !== finding.destination
    )
      return false;
    if (JSON.stringify(item.target) === JSON.stringify(finding.target))
      return true;
    if (
      !allowMoved ||
      (finding.target.kind !== "jsdoc" && finding.target.kind !== "markdown") ||
      item.target.kind !== finding.target.kind
    )
      return false;
    return JSON.stringify({ ...item.target, sourceOffset: 0 }) ===
      JSON.stringify({ ...finding.target, sourceOffset: 0 });
  });
  if (matches.length !== 1)
    throw new Error("The health issue changed. Refresh the health report.");
  if ((await fs.readFile(pair.sourcePath, "utf8")) !== source)
    throw new Error("The source changed. Refresh the health report.");
  const sourceFile = getSourceFile(pair.sourcePath);
  if (!sourceFile || sourceFile.getFullText() !== source)
    throw new Error("The source changed. Refresh the health report.");

  const target = matches[0].target;
  if (target.kind === "document")
    throw new Error("The missing document cannot be edited.");
  const guidance = getHealthFindingGuidance(target);
  let funcSource: string | undefined;
  if (target.kind === "jsdoc" || target.kind === "markdown") {
    const node = getFuncAtOffset(
      sourceFile,
      target.functionName,
      target.sourceOffset,
    );
    if (!node)
      throw new Error("The function changed. Refresh the health report.");
    funcSource = (getFuncJsDocDeclaration(node) ?? node).getText();
  }
  let start: number;
  let end: number;
  let initial: string;
  let unsupportedReason: string | undefined;
  let formatReplacement: (value: string) => string;
  if (target.kind === "jsdoc") {
    const resolved = resolveJsDocFindingEdit(sourceFile, source, target);
    ({ start, end, initialContent: initial, formatReplacement } = resolved);
  } else {
    if (md === undefined)
      throw new Error("The documentation changed. Refresh the health report.");
    const formatMD = (value: string) => {
      const lineEnding = getLineEnding(md);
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
      const resolved = resolveMDFindingRange(md, target);
      ({ start, end } = resolved);
      initial = md.slice(start, end);
      formatReplacement = (value) => {
        return (
          (resolved.before ?? "") +
          formatMD(value) +
          (resolved.after ?? "")
        );
      };
    } else {
      const resolved = resolveDocLinkRange(
        md,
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
      initial = md.slice(start, end);
      formatReplacement = (value) => {
        if (unsupportedReason) throw new Error(unsupportedReason);
        return formatMD(value);
      };
    }
  }
  const session = await prepareHealthIssueEdit(
    finding.filePath,
    target.kind === "jsdoc" ? source : md!,
    start,
    end,
    source,
    resolvePair,
  );
  return {
    session,
    title: finding.message,
    ...guidance,
    content: initial,
    functionSource: funcSource,
    functionLanguage: funcSource === undefined
      ? undefined
      : /\.(?:[cm]?js|jsx)$/i.test(pair.sourcePath) ? "javascript" : "typescript",
    unsupportedReason,
    formatReplacement,
  };
}
