import {
  codeLensChangeEmitter,
  COMPONENT_KINDS,
  DOC_STATUSES,
  docDir,
  docRoot,
  HEADER_TAG_VALUE_REGEX,
  PLATFORMS,
} from "@Config";
import { getRelPath, pathSep } from "@Paths";
import * as vscode from "vscode";
import { extractTagBlock } from "@FileParsing";
import { getPairedMarkdownPath, readCompletionStats } from "@EditorFeatures";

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

      const relativeDocPath = getRelPath(docRoot, markdownPath)
        .split(pathSep)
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
