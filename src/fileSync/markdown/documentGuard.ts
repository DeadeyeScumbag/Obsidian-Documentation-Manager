import fs from "node:fs/promises";
import * as vscode from "vscode";
import { isMissingPathError } from "../errorHandling/checks";

export class DocumentationChangedError extends Error {}

/**
 * Guards a Markdown document against editor or disk changes during sync.
 * @param path The document path.
 * @param original The content expected to remain unchanged.
 * @returns An asynchronous verification function to call before writing.
 * @environment Needs review. Observed imports: `vscode`, `node:fs/promises`, `../errorHandling/checks`.
 */
export function guardDocumentation(
  path: string,
  original: string,
): () => Promise<void> {
  const findDocument = () =>
    vscode.workspace.textDocuments.find(
      (document) =>
        document.uri.scheme === "file" && document.uri.fsPath === path,
    );
  const document = findDocument();
  const version = document?.version;
  const checkDocument = () => {
    const current = findDocument();
    if (
      current?.isDirty ||
      (current && current.getText() !== original) ||
      (current === document && current?.version !== version)
    ) {
      throw new DocumentationChangedError(
        `Save or review the changed Markdown document before syncing: ${path}`,
      );
    }
  };
  checkDocument();
  return async () => {
    checkDocument();
    let current: string;
    try {
      current = await fs.readFile(path, "utf8");
    } catch (error) {
      if (!isMissingPathError(error)) throw error;
      throw new DocumentationChangedError(
        `The Markdown document disappeared during sync: ${path}`,
      );
    }
    if (current !== original) {
      throw new DocumentationChangedError(
        `The Markdown document changed during sync: ${path}`,
      );
    }
    checkDocument();
  };
}
