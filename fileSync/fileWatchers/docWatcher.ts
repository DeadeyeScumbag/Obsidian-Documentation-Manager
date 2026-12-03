import * as vscode from "vscode";
import chokidar from "chokidar";
import { docRoot, WRITE_POLL_INTERVAL_MS, WRITE_STABILITY_MS } from "@Config";
import { refreshHeaderCodeLenses } from "@EditorFeatures";
import { getExt } from "@Paths";
import { refreshComponentKinds } from "@FileSystem";
import { isTemplateFile } from "@Markdown";

export function startDocumentationWatcher(
  context: vscode.ExtensionContext,
): void {
  const watcher = chokidar.watch(docRoot, {
    ignoreInitial: false,
    atomic: false,
    awaitWriteFinish: {
      stabilityThreshold: WRITE_STABILITY_MS,
      pollInterval: WRITE_POLL_INTERVAL_MS,
    },
  });

  const handleMarkdownEvent = (filePath: string) => {
    if (getExt(filePath).toLowerCase() !== ".md") return;

    if (isTemplateFile(filePath)) {
      refreshComponentKinds();
      return;
    }

    refreshHeaderCodeLenses();
  };

  watcher
    .on("add", handleMarkdownEvent)
    .on("change", handleMarkdownEvent)
    .on("unlink", handleMarkdownEvent)
    .on("error", (error) =>
      console.error("Documentation watcher error:", error),
    );

  context.subscriptions.push(
    new vscode.Disposable(() => {
      void watcher.close();
    }),
  );
}
