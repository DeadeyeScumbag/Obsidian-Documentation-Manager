import * as vscode from "vscode";
import fs from "node:fs/promises";
import path from "node:path";
import {
  COMPONENT_KINDS,
  DOC_STATUSES,
  docDir,
  docRoot,
  PLATFORMS,
  projectRoot,
} from "./constants";
import { extractTagBlock } from "./srcHandling";
import { replaceExtension } from "./paths";

const HEADER_TAG_VALUE_REGEX =
  /^\s*\*\s*@?(Component Type|Status|Platform):\s*([^\r\n]*)$/i;
const TASK_CHECKBOX_REGEX = /^\s*[-*+]\s+\[([ x])\](?:\s|$)/i;

function getPairedMarkdownPath(
  document: vscode.TextDocument,
): string | undefined {
  if (document.uri.scheme !== "file") return undefined;

  const relativePath = path.relative(projectRoot, document.uri.fsPath);
  if (
    !relativePath ||
    relativePath.startsWith("..") ||
    path.isAbsolute(relativePath)
  ) {
    return undefined;
  }

  return path.join(docRoot, replaceExtension(relativePath, ".md"));
}

async function readCompletionStats(
  markdownPath: string,
): Promise<{ checked: number; total: number; percent: number } | undefined> {
  try {
    const markdown = await fs.readFile(markdownPath, "utf8");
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

const codeLensChangeEmitter = new vscode.EventEmitter<void>();

export function refreshHeaderCodeLenses(): void {
  codeLensChangeEmitter.fire();
}

export function createHeaderCodeLensProvider(): vscode.CodeLensProvider {
  return {
    onDidChangeCodeLenses: codeLensChangeEmitter.event,
    async provideCodeLenses(document) {
      const tagBlock = extractTagBlock(document.getText());
      if (!tagBlock) return [];

      const markdownPath = getPairedMarkdownPath(document);
      if (!markdownPath) return [];

      const topRange = new vscode.Range(0, 0, 0, 0);
      const stats = await readCompletionStats(markdownPath);
      const label = stats
        ? `$(checklist) Docs: ${stats.percent}% (${stats.checked}/${stats.total} tasks)`
        : "$(markdown) Open Markdown Doc";

      const relativeDocPath = path
        .relative(docRoot, markdownPath)
        .split(path.sep)
        .join("/");
      const obsidianUri = `obsidian://open?vault=${encodeURIComponent(docDir)}&file=${encodeURIComponent(relativeDocPath)}`;

      return [
        new vscode.CodeLens(topRange, {
          title: label,
          command: "vscode.open",
          arguments: [vscode.Uri.file(markdownPath)],
        }),
        new vscode.CodeLens(topRange, {
          title: "$(link-external) Open in Obsidian",
          command: "obsidian-comment-links.open",
          arguments: [obsidianUri],
        }),
      ];
    },
  };
}

export function createHeaderCompletionProvider(): vscode.CompletionItemProvider {
  return {
    provideCompletionItems(document, position) {
      const textBeforeCursor = document.getText(
        new vscode.Range(new vscode.Position(0, 0), position),
      );
      const isInsideHeaderComment =
        /^(?:\uFEFF)?[ \t]*\/\*/.test(textBeforeCursor) &&
        !textBeforeCursor.includes("*/");

      if (!isInsideHeaderComment) return undefined;

      const linePrefix = document
        .lineAt(position.line)
        .text.slice(0, position.character);
      const match = HEADER_TAG_VALUE_REGEX.exec(linePrefix);
      if (!match) return undefined;

      const rawTagName = match[1];
      const tagName = rawTagName.toLowerCase();
      let values: Iterable<string> = [];

      if (tagName === "component type") {
        values = COMPONENT_KINDS;
      } else if (tagName === "status") {
        values = DOC_STATUSES;
      } else if (tagName === "platform") {
        values = PLATFORMS;
      }

      return [...values].map((value) => {
        const item = new vscode.CompletionItem(
          value,
          vscode.CompletionItemKind.EnumMember,
        );
        item.detail = `Source Doc Watcher (${rawTagName})`;
        return item;
      });
    },
  };
}

const HEADER_LINE_REGEX =
  /^(\s*\*\s*@?(Component Type|Status|Platform):\s*)([^\r\n]*)$/i;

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

export function createHeaderQuickFixProvider(): vscode.CodeActionProvider {
  return {
    provideCodeActions(document, _range, context) {
      const actions: vscode.CodeAction[] = [];

      for (const diagnostic of context.diagnostics) {
        if (diagnostic.source !== "source-doc-watcher") continue;

        let replacements: Iterable<string> = [];
        if (diagnostic.code === "invalid-component-type") {
          replacements = COMPONENT_KINDS;
        } else if (diagnostic.code === "invalid-status") {
          replacements = DOC_STATUSES;
        } else if (diagnostic.code === "invalid-platform") {
          replacements = PLATFORMS;
        }

        for (const replacement of replacements) {
          const action = new vscode.CodeAction(
            `Change to "${replacement}"`,
            vscode.CodeActionKind.QuickFix,
          );
          action.diagnostics = [diagnostic];
          action.edit = new vscode.WorkspaceEdit();
          action.edit.replace(document.uri, diagnostic.range, replacement);
          actions.push(action);
        }
      }

      return actions;
    },
  };
}
