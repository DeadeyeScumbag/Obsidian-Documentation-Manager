import { codeLensChangeEmitter, docVault, docRoot } from "@Config";
import { getRelPath, pathSep } from "@Paths";
import * as vscode from "vscode";
import { getPairedMarkdownPath, readCompletionStats } from "@EditorFeatures";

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

      const relativeDocPath = getRelPath(docRoot, markdownPath)
        .split(pathSep)
        .join("/");
      const obsidianUri = `obsidian://open?vault=${encodeURIComponent(docVault)}&file=${encodeURIComponent(relativeDocPath)}`;

      return [
        new vscode.CodeLens(topRange, {
          title: label,
          command: "source-doc-watcher.noopCodeLens",
        }),
        new vscode.CodeLens(topRange, {
          title: "$(link-external) Open in Obsidian",
          command: "obsidian-comment-links.open",
          arguments: [obsidianUri],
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
