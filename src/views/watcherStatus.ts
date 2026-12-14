import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";
import type * as watchers from "../fileSync/fileWatchers";

/**
 * Creates a status bar item to display the current status of a file watcher.
 * @param getStatus A function that retrieves the current status and error state of the watcher.
 * @param onChange A function that registers a listener for changes in the watcher's status.
 * @param setPaused A function that pauses or resumes the watcher.
 * @param target The target watcher, either "source" or "documentation".
 * @returns A disposable that can be used to clean up the status bar item and event listener.
 * @environment node, vscode
 */
export function createWatcherStatus(
  getStatus: typeof watchers.getSourceWatcherStatus,
  onChange: typeof watchers.onDidChangeSourceWatcherStatus,
  setPaused: typeof watchers.setSourceWatcherPaused,
  target: "source" | "documentation",
): vscode.Disposable {
  const label =
    target === "source" ? "Source watcher" : "Documentation watcher";
  const shortLabel = target === "source" ? "Src" : "Docs";
  const command = `source-doc-watcher.toggle${target === "source" ? "Source" : "Documentation"}Watcher`;
  const item = vscode.window.createStatusBarItem(
    `source-doc-watcher.${target}WatcherStatus`,
    vscode.StatusBarAlignment.Left,
    target === "source" ? 2 : 1,
  );
  item.name = `ODM ${label}`;
  let busy = false;
  const update = () => {
    const { status, error } = getStatus();
    const action = status === "paused" ? "Resume" : "Pause";
    const available = !busy && (status === "watching" || status === "paused");
    item.text = `$(eye) ${shortLabel}: ${status === "stopped" ? "off" : status}`;
    item.color = new vscode.ThemeColor(
      status === "watching"
        ? "charts.green"
        : status === "error"
          ? "errorForeground"
          : status === "paused" || status === "starting"
            ? "charts.yellow"
            : "descriptionForeground",
    );
    item.command = available ? command : undefined;
    item.tooltip =
      error ||
      (busy
        ? `${label}: updating…`
        : available
          ? `${action} ${target} watcher`
          : `${label}: ${status}`);
    item.accessibilityInformation = { label: item.tooltip };
  };
  const subscription = onChange(update);
  const action = vscode.commands.registerCommand(command, async () => {
    const { status } = getStatus();
    if (busy || (status !== "watching" && status !== "paused")) return;
    busy = true;
    update();
    try {
      await setPaused(status === "watching");
    } catch (error) {
      console.error(`Failed to control ${target} watcher:`, error);
      void vscode.window.showErrorMessage(
        `Failed to control ${target} watcher: ${getErrorMessage(error)}`,
      );
    } finally {
      busy = false;
      update();
    }
  });
  update();
  item.show();
  return new vscode.Disposable(() => {
    subscription();
    action.dispose();
    item.dispose();
  });
}
