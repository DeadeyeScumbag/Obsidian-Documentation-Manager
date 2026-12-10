import { codeLensChangeEmitter } from "../config";
import * as vscode from "vscode";
import { getPairedMarkdownPath, readCompletionStats } from ".";
import { getObsidianUri } from "./obsidianUri";

/**
 * Creates a CodeLens provider for paired documentation actions and task progress.
 * @returns The documentation header CodeLens provider.
 * @environment Needs review. Observed imports: `../config`, `.`, `vscode`, `./obsidianUri`.
 */
export function createHeaderCodeLensProvider(): vscode.CodeLensProvider {
  return {
    onDidChangeCodeLenses: codeLensChangeEmitter.event,
    async provideCodeLenses(document) {
      const markdownPath = getPairedMarkdownPath(document);
      if (!markdownPath) return [];

      const topRange = new vscode.Range(0, 0, 0, 0);
      const stats = await readCompletionStats(markdownPath);
      const label = stats
        ? `$(checklist) Docs: ${stats.percent}% (${stats.checked}/${stats.total} tasks)`
        : "$(markdown) Open Markdown Doc";

      return [
        new vscode.CodeLens(topRange, {
          title: label,
          command: "source-doc-watcher.noopCodeLens",
        }),
        new vscode.CodeLens(topRange, {
          title: "$(link-external) Open in Obsidian",
          command: "obsidian-comment-links.open",
          arguments: [getObsidianUri(markdownPath)],
        }),
        new vscode.CodeLens(topRange, {
          title: "$(edit) Edit Markdown Properties",
          command: "source-doc-watcher.openPropEditor",
          arguments: [markdownPath],
        }),
      ];
    },
  };
}
