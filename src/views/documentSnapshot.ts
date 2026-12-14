import type * as vscode from "vscode";

export interface DocumentSnapshot {
  document: vscode.TextDocument;
  version: number;
  content: string;
}

/**
 * Checks if the given document snapshot matches the current state of the document.
 * @param param1 The document snapshot to check.
 * @param param1.document The text document associated with the snapshot.
 * @param param1.version The version of the document at the time of the snapshot.
 * @param param1.content The content of the document at the time of the snapshot.
 * @returns `true` if the snapshot matches the current state of the document, otherwise `false`.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function matchesDocSnapshot({
  document,
  version,
  content,
}: DocumentSnapshot): boolean {
  return (
    !document.isDirty &&
    document.version === version &&
    document.getText() === content
  );
}
