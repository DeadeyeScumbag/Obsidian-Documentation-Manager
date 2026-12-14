import * as vscode from "vscode";

/**
 * Creates a status bar item to display the current synchronization status of file events.
 * @param scheduling An object that provides information about pending file events and allows subscribing to changes.
 * @returns A disposable that can be used to clean up the status bar item and event listener.
 * @environment node, vscode
 */
export function createSyncStatus(scheduling: {
  getPendingFileEventCount(): number;
  getCurrentFileEvent(): string | undefined;
  onDidChangeFileEvents(listener: () => void): () => void;
}): vscode.Disposable {
  const item = vscode.window.createStatusBarItem(
    "source-doc-watcher.syncStatus",
    vscode.StatusBarAlignment.Left,
    0,
  );
  item.name = "ODM Sync Queue";
  const update = () => {
    const currentFile = scheduling.getCurrentFileEvent();
    const count = scheduling.getPendingFileEventCount() + (currentFile ? 1 : 0);
    const label = `Pending syncs (${count})`;
    item.text = `${currentFile ? "$(sync~spin) " : count ? "$(sync) " : ""}${label}${currentFile ? `: ${currentFile}` : ""}`;
    item.tooltip = currentFile ? `Currently syncing: ${currentFile}` : label;
    item.accessibilityInformation = {
      label: currentFile ? `${label}, currently syncing ${currentFile}` : label,
    };
  };
  const unsubscribe = scheduling.onDidChangeFileEvents(update);
  update();
  item.show();
  return new vscode.Disposable(() => {
    unsubscribe();
    item.dispose();
  });
}
