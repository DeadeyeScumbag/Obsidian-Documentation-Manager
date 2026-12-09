import * as vscode from "vscode";
import { getMissingJsDocInsertions } from "./jsDocGenerator";
import { getWatcherConfig, sourceFileFilter } from "../config/config";
import { isInsideRoot } from "../fileSync/paths";
import path from "node:path";

/**
 * Generates the necessary text edits to insert missing JSDoc comments into a source file.
 * @param document The source file document to analyze.
 * @returns An array of text edits required to insert the missing JSDoc comments.
 */
export function getJsDocTextEdits(
  document: vscode.TextDocument,
): vscode.TextEdit[] {
  if (
    document.uri.scheme !== "file" ||
    ![
      "typescript",
      "typescriptreact",
      "javascript",
      "javascriptreact",
    ].includes(document.languageId)
  )
    return [];
  return getMissingJsDocInsertions(
    document.getText(),
    document.fileName,
    false,
  ).map((insertion) =>
    vscode.TextEdit.insert(
      document.positionAt(insertion.position),
      insertion.text,
    ),
  );
}

/**
 * Completes the JSDoc comments for a source file by applying the necessary text edits.
 * @param document The source file document to analyze and update.
 * @returns A promise that resolves when the JSDoc comments have been applied and the document has been saved.
 */
export async function completeSourceJsDoc(
  document: vscode.TextDocument,
): Promise<void> {
  const edits = getJsDocTextEdits(document);
  if (!edits.length) return;
  const version = document.version;
  let expected = document.getText();
  for (const edit of [...edits].sort(
    (a, b) =>
      document.offsetAt(b.range.start) - document.offsetAt(a.range.start),
  )) {
    const offset = document.offsetAt(edit.range.start);
    expected =
      expected.slice(0, offset) + edit.newText + expected.slice(offset);
  }
  const workspaceEdit = new vscode.WorkspaceEdit();
  workspaceEdit.set(document.uri, edits);
  if (!(await vscode.workspace.applyEdit(workspaceEdit))) {
    throw new Error(
      `Could not apply generated JSDoc comments: ${document.fileName}`,
    );
  }
  if (document.version !== version + 1 || document.getText() !== expected) {
    throw new Error(
      `The source file changed while generating JSDoc. Review and save it: ${document.fileName}`,
    );
  }
  if (!(await document.save())) {
    throw new Error(
      `Could not save generated JSDoc comments: ${document.fileName}`,
    );
  }
}

/**
 * Generates the automatic JSDoc text edits for a source file based on the current watcher configuration.
 * @param document The source file document to analyze.
 * @returns An array of text edits required to insert the missing JSDoc comments automatically.
 */
export function getAutomaticJsDocTextEdits(
  document: vscode.TextDocument,
): vscode.TextEdit[] {
  const config = getWatcherConfig(document.uri);
  if (
    !config.srcRoots.some((root) =>
      isInsideRoot(path.resolve(config.projectRoot, root), document.uri.fsPath),
    ) ||
    !config.sourceFileExtensions.includes(
      path.extname(document.fileName).toLowerCase(),
    ) ||
    !sourceFileFilter(config)(document.uri.fsPath)
  )
    return [];
  return getJsDocTextEdits(document);
}
