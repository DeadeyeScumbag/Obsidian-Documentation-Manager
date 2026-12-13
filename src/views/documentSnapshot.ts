import type * as vscode from "vscode";

export interface DocumentSnapshot {
  document: vscode.TextDocument;
  version: number;
  content: string;
}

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
