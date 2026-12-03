import * as vscode from "vscode";
import {
  codeLensChangeEmitter,
  COMPONENT_KINDS,
  DOC_STATUSES,
  docRoot,
  HEADER_LINE_REGEX,
  PLATFORMS,
  projectRoot,
  TASK_CHECKBOX_REGEX,
} from "@Config";
import { extractTagBlock } from "@FileParsing";
import { getRelPath, repExt, isAbsolute, joinPath } from "@Paths";
import { readFile } from "@FileSystem";

export function getPairedMarkdownPath(
  document: vscode.TextDocument,
): string | undefined {
  if (document.uri.scheme !== "file") return undefined;

  const relativePath = getRelPath(projectRoot, document.uri.fsPath);
  if (
    !relativePath ||
    relativePath.startsWith("..") ||
    isAbsolute(relativePath)
  ) {
    return undefined;
  }

  return joinPath(docRoot, repExt(relativePath, ".md"));
}

export async function readCompletionStats(
  markdownPath: string,
): Promise<{ checked: number; total: number; percent: number } | undefined> {
  try {
    const markdown = await readFile(markdownPath, "utf8");
    let checked = 0;
    let total = 0;

    for (const line of markdown.split(/\r?\n/)) {
      const match = TASK_CHECKBOX_REGEX.exec(line);
      if (!match) continue;

      total++;
      if (match[1].toLowerCase() === "x") checked++;
    }

    const percent = total === 0 ? 0 : Math.round((checked / total) * 100);
    return { checked, total, percent };
  } catch {
    return undefined;
  }
}

export function refreshHeaderCodeLenses(): void {
  codeLensChangeEmitter.fire();
}

function hasCaseInsensitiveMatch(
  allowed: Iterable<string>,
  value: string,
): boolean {
  const target = value.trim().toLowerCase();
  for (const item of allowed) {
    if (item.toLowerCase() === target) return true;
  }
  return false;
}

export function updateHeaderDiagnostics(
  document: vscode.TextDocument,
  collection: vscode.DiagnosticCollection,
): void {
  if (
    document.languageId !== "typescript" &&
    document.languageId !== "typescriptreact"
  ) {
    return;
  }

  const tagBlock = extractTagBlock(document.getText());
  if (!tagBlock) {
    collection.delete(document.uri);
    return;
  }

  const diagnostics: vscode.Diagnostic[] = [];
  const blockLines = tagBlock.split(/\r?\n/);

  for (let lineIndex = 0; lineIndex < blockLines.length; lineIndex++) {
    const match = HEADER_LINE_REGEX.exec(blockLines[lineIndex]);
    if (!match) continue;

    const [, prefix, rawTagName, rawValue] = match;
    const trimmedValue = rawValue.trim();
    if (!trimmedValue) continue;

    const tagName = rawTagName.toLowerCase();
    let allowedValues: Iterable<string> = [];

    if (tagName === "component type") {
      allowedValues = COMPONENT_KINDS;
    } else if (tagName === "status") {
      allowedValues = DOC_STATUSES;
    } else if (tagName === "platform") {
      allowedValues = PLATFORMS;
    }

    if (!hasCaseInsensitiveMatch(allowedValues, trimmedValue)) {
      const startCol = prefix.length;
      const endCol = prefix.length + rawValue.length;
      const range = new vscode.Range(lineIndex, startCol, lineIndex, endCol);

      const diagnostic = new vscode.Diagnostic(
        range,
        `Unknown ${rawTagName} "${trimmedValue}". Allowed: ${[...allowedValues].join(", ")}`,
        vscode.DiagnosticSeverity.Warning,
      );
      diagnostic.source = "source-doc-watcher";
      diagnostic.code = `invalid-${tagName.replace(/\s+/g, "-")}`;
      diagnostics.push(diagnostic);
    }
  }

  collection.set(document.uri, diagnostics);
}
