import type * as vscode from "vscode";

export interface DocumentSnapshot {
  document: vscode.TextDocument;
  version: number;
  content: string;
}

/**
 *
 * @param param1
 * @param param1.document
 * @param param1.version
 * @param param1.content
 * @returns
 * @environment
 */
export function matchesDocumentSnapshot({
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
