import type * as vscode from "vscode";

/**
 *
 * @param doc
 * @param version
 * @param content
 * @returns
 * @environment
 */
export function matchesAppliedDocumentEdit(
  doc: vscode.TextDocument,
  version: number,
  content: string,
): boolean {
  return doc.version === version + 1 && doc.getText() === content;
}
