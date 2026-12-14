import * as vscode from "vscode";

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
