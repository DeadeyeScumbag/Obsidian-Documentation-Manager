import { EventEmitter } from "node:events";
import type * as vscode from "vscode";

const docs = new Map<vscode.WebviewPanel, string>();
const changes = new EventEmitter();

/**
 * Registers an editor document with its associated file path.
 * @param panel The webview panel associated with the editor document.
 * @param filePath The file path of the editor document.
 * @environment vscode
 */
export function registerEditorDoc(
  panel: vscode.WebviewPanel,
  filePath: string,
): void {
  docs.set(panel, filePath);
  const viewState = panel.onDidChangeViewState(() => changes.emit("change"));
  panel.onDidDispose(() => {
    viewState.dispose();
    docs.delete(panel);
    changes.emit("change");
  });
  changes.emit("change");
}

/**
 * Retrieves the file path of an editor document based on its view type and optional view column.
 * @param viewType The view type of the webview panel.
 * @param viewColumn The optional view column of the webview panel.
 * @returns The file path of the editor document if found, otherwise undefined.
 * @environment vscode
 */
export function getEditorDoc(
  viewType: string,
  viewColumn?: vscode.ViewColumn,
): string | undefined {
  // VS Code exposes extension webview tab inputs with this internal prefix.
  const candidates = [...docs].filter(
    ([panel]) =>
      (panel.viewType === viewType ||
        `mainThreadWebview-${panel.viewType}` === viewType) &&
      (viewColumn === undefined
        ? panel.active
        : panel.viewColumn === viewColumn && (panel.active || panel.visible)),
  );
  return candidates.length === 1 ? candidates[0][1] : undefined;
}

/**
 * Registers a listener for changes to the editor document context.
 * @param listener The callback function to invoke when the editor document context changes.
 * @returns A function to unregister the listener.
 * @environment vscode
 */
export function onDidChangeEditorDoc(listener: () => void): () => void {
  changes.on("change", listener);
  return () => changes.off("change", listener);
}
