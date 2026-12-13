import type * as vscode from "vscode";

/**
 *
 * @param document
 * @param version
 * @param content
 * @returns
 * @environment
 */
export function matchesAppliedDocumentEdit(
  document: vscode.TextDocument,
  version: number,
  content: string,
): boolean {
  return document.version === version + 1 && document.getText() === content;
}
