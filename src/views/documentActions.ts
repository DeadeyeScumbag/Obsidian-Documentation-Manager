import * as vscode from "vscode";
import fs from "node:fs/promises";
import { docRoot } from "../config";
import {
  getCompletionTasks,
  getPairedMarkdownPath,
  readCompletionStats,
} from "../editorFeatures";
import { getObsidianUri } from "../editorFeatures/obsidianUri";
import { getRelPath, isInsideRoot, resInRoot } from "../fileSync/paths";

/**
 * Applies and saves a verified single-character Markdown task edit.
 * @param document The Markdown document to edit.
 * @param version The expected document version.
 * @param original The expected original document text.
 * @param line The zero-based task line.
 * @param source The task line text.
 * @param checked The desired checked state.
 * @returns A promise that resolves after the edit is saved.
 */
async function applyTaskEdit(
  document: vscode.TextDocument,
  version: number,
  original: string,
  line: number,
  source: string,
  checked: boolean,
): Promise<void> {
  const marker = source.indexOf("[");
  const offset = document.offsetAt(new vscode.Position(line, marker + 1));
  const expected =
    original.slice(0, offset) +
    (checked ? "x" : " ") +
    original.slice(offset + 1);
  const edit = new vscode.WorkspaceEdit();
  edit.replace(
    document.uri,
    new vscode.Range(line, marker + 1, line, marker + 2),
    checked ? "x" : " ",
  );
  if (!(await vscode.workspace.applyEdit(edit))) {
    throw new Error("Could not update the Markdown task.");
  }
  if (document.version !== version + 1 || document.getText() !== expected) {
    throw new Error(
      "The Markdown file changed while updating the task. Review it in VS Code before saving.",
    );
  }
  if (!(await document.save())) {
    throw new Error("Could not save the Markdown file. Save it in VS Code.");
  }
}

/**
 * Updates and saves a task in the active source file's paired Markdown document.
 * @param targetPath The paired Markdown file path.
 * @param line The zero-based task line.
 * @param source The expected original task line.
 * @param checked The desired checked state.
 * @returns A promise that resolves when the task is saved.
 */
export async function saveTask(
  targetPath: string,
  line: number,
  source: string,
  checked: boolean,
): Promise<void> {
  const activeDocument = vscode.window.activeTextEditor?.document;
  if (!activeDocument || getPairedMarkdownPath(activeDocument) !== targetPath) {
    throw new Error("The active source file changed. Reload the task list.");
  }
  if (!isInsideRoot(docRoot, targetPath) || !getRelPath(docRoot, targetPath)) {
    throw new Error(
      "The paired Markdown file is outside the documentation root.",
    );
  }

  const resolvedPath = await resInRoot(
    docRoot,
    getRelPath(docRoot, targetPath),
  );
  const stats = await fs.lstat(resolvedPath);
  if (!stats.isFile() || stats.isSymbolicLink()) {
    throw new Error("The paired Markdown file is not a regular file.");
  }
  const document = await vscode.workspace.openTextDocument(
    vscode.Uri.file(resolvedPath),
  );
  if (document.isDirty) {
    throw new Error(
      "Save the Markdown file in VS Code before changing its tasks.",
    );
  }
  if (line >= document.lineCount || document.lineAt(line).text !== source) {
    throw new Error(
      "The task changed in the Markdown file. Refresh and try again.",
    );
  }
  const task = getCompletionTasks(source)[0];
  if (!task || task.checked === checked) {
    throw new Error(
      "The task changed in the Markdown file. Refresh and try again.",
    );
  }
  const version = document.version;
  const original = document.getText();
  if (
    (await fs.readFile(resolvedPath, "utf8")) !== original ||
    document.version !== version ||
    document.isDirty
  ) {
    throw new Error("The Markdown file changed. Refresh and try again.");
  }
  if (
    !vscode.window.activeTextEditor?.document ||
    getPairedMarkdownPath(vscode.window.activeTextEditor.document) !==
      targetPath
  ) {
    throw new Error("The active source file changed. Reload the task list.");
  }
  return applyTaskEdit(document, version, original, line, source, checked);
}

/**
 * Opens the active source file's paired Markdown document in Obsidian.
 * @param targetPath The expected paired Markdown path.
 * @returns A promise that resolves when the external URI is opened.
 */
export async function openInObsidian(targetPath: string): Promise<void> {
  const document = vscode.window.activeTextEditor?.document;
  const markdownPath = document && getPairedMarkdownPath(document);
  if (!markdownPath || markdownPath !== targetPath) {
    throw new Error("The active source file changed. Refresh the panel.");
  }

  const stats = await readCompletionStats(markdownPath);
  if (!stats) {
    throw new Error("The paired Markdown file is not available.");
  }

  if (
    !(await vscode.env.openExternal(
      vscode.Uri.parse(getObsidianUri(markdownPath)),
    ))
  ) {
    throw new Error("Obsidian could not be opened.");
  }
}
