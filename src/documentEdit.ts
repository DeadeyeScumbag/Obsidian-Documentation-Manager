import type * as vscode from "vscode";

/**
 * Checks if the given document matches the applied edit based on version and content.
 * @param doc The document to check against the applied edit.
 * @param version The version number of the applied edit.
 * @param content The content of the applied edit.
 * @returns `true` if the document matches the applied edit, `false` otherwise.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function matchesAppliedDocumentEdit(
  doc: vscode.TextDocument,
  version: number,
  content: string,
): boolean {
  return doc.version === version + 1 && doc.getText() === content;
}
