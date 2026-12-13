import type * as vscode from "vscode";

export function matchesAppliedDocumentEdit(
  document: vscode.TextDocument,
  version: number,
  content: string,
): boolean {
  return document.version === version + 1 && document.getText() === content;
}
