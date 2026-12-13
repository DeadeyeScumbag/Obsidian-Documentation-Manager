import fs from "node:fs/promises";
import * as vscode from "vscode";
import { isMissingPathError } from "../errorHandling/checks";

export class DocChangedError extends Error {}

/**
 * Guards a Markdown document against editor or disk changes during sync.
 * @param path The document path.
 * @param original The content expected to remain unchanged.
 * @returns An asynchronous verification function to call before writing.
 * @environment Needs review. Observed imports: `vscode`, `node:fs/promises`, `../errorHandling/checks`.
 */
export function guardDoc(
  path: string,
  original: string,
): () => Promise<void> {
  const findDoc = () =>
    vscode.workspace.textDocuments.find(
      (document) =>
        document.uri.scheme === "file" && document.uri.fsPath === path,
    );
  const doc = findDoc();
  const version = doc?.version;
  const checkDoc = () => {
    const current = findDoc();
    if (
      current?.isDirty ||
      (current && current.getText() !== original) ||
      (current === doc && current?.version !== version)
    ) {
      throw new DocChangedError(
        `Save or review the changed Markdown document before syncing: ${path}`,
      );
    }
  };
  checkDoc();
  return async () => {
    checkDoc();
    let current: string;
    try {
      current = await fs.readFile(path, "utf8");
    } catch (error) {
      if (!isMissingPathError(error)) throw error;
      throw new DocChangedError(
        `The Markdown document disappeared during sync: ${path}`,
      );
    }
    if (current !== original) {
      throw new DocChangedError(
        `The Markdown document changed during sync: ${path}`,
      );
    }
    checkDoc();
  };
}
