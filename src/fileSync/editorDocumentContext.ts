import { EventEmitter } from "node:events";
import type * as vscode from "vscode";

const documents = new Map<vscode.WebviewPanel, string>();
const changes = new EventEmitter();

/**
 *
 * @param panel
 * @param filePath
 * @environment
 */
export function registerEditorDocument(
  panel: vscode.WebviewPanel,
  filePath: string,
): void {
  documents.set(panel, filePath);
  const viewState = panel.onDidChangeViewState(() => changes.emit("change"));
  panel.onDidDispose(() => {
    viewState.dispose();
    documents.delete(panel);
    changes.emit("change");
  });
  changes.emit("change");
}

/**
 *
 * @param viewType
 * @returns
 * @environment
 * @param viewColumn
 */
export function getEditorDocument(
  viewType: string,
  viewColumn?: vscode.ViewColumn,
): string | undefined {
  // VS Code exposes extension webview tab inputs with this internal prefix.
  const candidates = [...documents].filter(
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
 *
 * @param listener
 * @returns
 * @environment
 */
export function onDidChangeEditorDocument(listener: () => void): () => void {
  changes.on("change", listener);
  return () => changes.off("change", listener);
}
