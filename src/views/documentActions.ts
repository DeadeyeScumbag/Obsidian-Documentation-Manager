import * as vscode from "vscode";
import fs from "node:fs/promises";
import path from "node:path";
import { matchesAppliedDocumentEdit } from "../documentEdit";
import {
  docRoot,
  projectRoot,
  SOURCE_FILE_EXTENSIONS,
  srcRoots,
} from "../config";
import { isSourceEntryRoot } from "../config/sourceEntries";
import {
  getCompletionTasks,
  getPairedMarkdownPath,
  readCompletionStats,
} from "../editorFeatures";
import { getObsidianUri } from "../editorFeatures/obsidianUri";
import {
  getDocRelativePath,
  getRelPath,
  isInsideRoot,
  repExt,
  resInRoot,
} from "../fileSync/paths";
import { isWatchedFile, shouldIgnorePath } from "../fileSync/fileWatchers";
import { isMissingFileError } from "../fileSync/errorHandling";
import { getEditorDocument } from "../fileSync/editorDocumentContext";
import { matchesDocumentPair } from "./documentPair";

export interface DocumentPair {
  sourcePath: string;
  markdownPath: string;
}

/**
 * Identifies the active document or non-text editor.
 * @returns The active document or tab input.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function getActiveDocumentIdentity():
  | vscode.TextDocument
  | vscode.TabInputText
  | vscode.TabInputCustom
  | vscode.TabInputWebview
  | undefined {
  const input = vscode.window.tabGroups.activeTabGroup.activeTab?.input;
  if (
    input &&
    (input instanceof vscode.TabInputCustom ||
      input instanceof vscode.TabInputWebview)
  )
    return input;
  const document = vscode.window.activeTextEditor?.document;
  if (
    input &&
    (!document || document.uri.scheme === "output") &&
    input instanceof vscode.TabInputText
  )
    return input;
  return document;
}

/**
 * Checks whether a Markdown webview preview has focus.
 * @returns Whether its file cannot be identified through the tab API.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function isMarkdownWebviewPreviewActive(): boolean {
  const input = getActiveDocumentIdentity();
  return (
    !!input &&
    input instanceof vscode.TabInputWebview &&
    input.viewType === "markdown.preview"
  );
}

/**
 * Resolves the active source or paired Markdown document to its watched file pair.
 * @param document The active document.
 * @returns The pair, or undefined for an unsupported document.
 * @environment Needs review. Observed imports: `../fileSync/fileWatchers`, `../editorFeatures`, `../fileSync/paths`, `../config`, `node:path`, `../config/sourceEntries`, `node:fs/promises`, `../fileSync/errorHandling`.
 */
export async function resolveDocumentPair(
  document: vscode.TextDocument | undefined,
): Promise<DocumentPair | undefined> {
  if (!document || document.uri.scheme !== "file") return undefined;
  const filePath = document.uri.fsPath;
  if (document.languageId !== "markdown") {
    if (
      ![
        "typescript",
        "typescriptreact",
        "javascript",
        "javascriptreact",
      ].includes(document.languageId) ||
      !isWatchedFile(filePath) ||
      shouldIgnorePath(filePath)
    )
      return undefined;
    const markdownPath = getPairedMarkdownPath(document);
    return markdownPath ? { sourcePath: filePath, markdownPath } : undefined;
  }
  if (
    !isInsideRoot(docRoot, filePath) ||
    path.extname(filePath).toLowerCase() !== ".md"
  ) {
    return undefined;
  }

  const markdownRelative = getRelPath(docRoot, filePath);
  const candidates = new Set<string>();
  for (const root of srcRoots) {
    if (isSourceEntryRoot(root)) {
      candidates.add(root);
      continue;
    }
    const prefix = getDocRelativePath(root);
    const relative = path.relative(prefix, markdownRelative);
    if (
      !relative ||
      relative === ".." ||
      relative.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relative)
    )
      continue;
    const directory = path.join(root, path.dirname(relative));
    const name = path.basename(relative, path.extname(relative));
    let entries: string[];
    try {
      entries = await fs.readdir(directory);
    } catch (error) {
      if (isMissingFileError(error)) continue;
      throw error;
    }
    for (const entry of entries) {
      const extension = path.extname(entry);
      if (
        path.basename(entry, extension) === name &&
        [...SOURCE_FILE_EXTENSIONS].some((item) =>
          entry.toLowerCase().endsWith(item.toLowerCase()),
        )
      )
        candidates.add(path.join(directory, entry));
    }
  }

  const matches: string[] = [];
  for (const candidate of candidates) {
    const projectRelative = getRelPath(projectRoot, candidate);
    if (
      !projectRelative ||
      projectRelative.startsWith("..") ||
      path.isAbsolute(projectRelative) ||
      !isWatchedFile(candidate) ||
      shouldIgnorePath(candidate) ||
      path.resolve(docRoot, repExt(getDocRelativePath(candidate), ".md")) !==
        path.resolve(filePath)
    )
      continue;
    try {
      if ((await fs.stat(candidate)).isFile()) matches.push(candidate);
    } catch (error) {
      if (!isMissingFileError(error)) throw error;
    }
  }
  if (!matches.length)
    throw new Error("No watched source file matches this Markdown document.");
  if (matches.length > 1)
    throw new Error(
      "Multiple watched source files match this Markdown document.",
    );
  return { sourcePath: matches[0], markdownPath: filePath };
}

/**
 * Resolves the active pair and rejects changes while it is being resolved.
 * @returns The active pair, if available.
 * @environment Needs review. Observed imports: `vscode`.
 */
export async function getActiveDocumentPair(): Promise<
  DocumentPair | undefined
> {
  const identity = getActiveDocumentIdentity();
  if (isMarkdownWebviewPreviewActive())
    throw new Error(
      "The Markdown preview file cannot be verified. Open its source to make changes.",
    );
  let document: vscode.TextDocument | undefined;
  if (identity && identity instanceof vscode.TabInputText) {
    document = await vscode.workspace.openTextDocument(identity.uri);
  } else if (identity && identity instanceof vscode.TabInputCustom) {
    if (identity.viewType !== "vscode.markdown.preview.editor")
      return undefined;
    document = await vscode.workspace.openTextDocument(identity.uri);
  } else if (identity && "languageId" in identity) {
    document = identity;
  }
  const pair = await resolveDocumentPair(document);
  if (getActiveDocumentIdentity() !== identity)
    throw new Error("The active file changed. Refresh the panel.");
  return pair;
}

/**
 * Determines if the active document editor is currently active.
 * @returns `true` if the active document editor is currently active, otherwise `false`.
 * @environment Needs review. Observed imports: `vscode`, `../fileSync/editorDocumentContext`.
 */
export function isDocumentEditorActive(): boolean {
  const identity = getActiveDocumentIdentity();
  return (
    identity instanceof vscode.TabInputWebview &&
    getEditorDocument(identity.viewType, vscode.window.tabGroups.activeTabGroup.viewColumn) !== undefined
  );
}

/**
 * Resolves the document pair for the active dashboard webview, if available.
 * @returns The resolved document pair, if available.
 * @environment Needs review. Observed imports: `vscode`, `../fileSync/editorDocumentContext`.
 */
export async function getDashboardDocumentPair(): Promise<
  DocumentPair | undefined
> {
  const identity = getActiveDocumentIdentity();
  if (!(identity instanceof vscode.TabInputWebview))
    return getActiveDocumentPair();
  const viewColumn = vscode.window.tabGroups.activeTabGroup.viewColumn;
  const filePath = getEditorDocument(identity.viewType, viewColumn);
  if (!filePath) return getActiveDocumentPair();
  const document = await vscode.workspace.openTextDocument(
    vscode.Uri.file(filePath),
  );
  const pair = await resolveDocumentPair(document);
  if (
    getActiveDocumentIdentity() !== identity ||
    vscode.window.tabGroups.activeTabGroup.viewColumn !== viewColumn ||
    getEditorDocument(identity.viewType, viewColumn) !== filePath
  )
    throw new Error("The active file changed. Refresh the panel.");
  return pair;
}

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
  if (!matchesAppliedDocumentEdit(document, version, expected)) {
    throw new Error(
      "The Markdown file changed while updating the task. Review it in VS Code before saving.",
    );
  }
  if (!(await document.save())) {
    throw new Error("Could not save the Markdown file. Save it in VS Code.");
  }
}

/**
 * Updates and saves a task in the active document pair's Markdown file.
 * @param targetPath The paired Markdown file path.
 * @param line The zero-based task line.
 * @param source The expected original task line.
 * @param checked The desired checked state.
 * @returns A promise that resolves when the task is saved.
 * @environment Needs review. Observed imports: `vscode`, `../editorFeatures`, `../fileSync/paths`, `../config`, `node:fs/promises`.
 */
export async function saveTask(
  targetPath: string,
  line: number,
  source: string,
  checked: boolean,
): Promise<void> {
  const pair = await getActiveDocumentPair();
  if (!pair || pair.markdownPath !== targetPath) {
    throw new Error("The active file changed. Reload the task list.");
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
  const currentPair = await getActiveDocumentPair();
  if (!matchesDocumentPair(currentPair, pair.sourcePath, targetPath)) {
    throw new Error("The active file changed. Reload the task list.");
  }
  const activeDocument = getActiveDocumentIdentity();
  const version = document.version;
  const original = document.getText();
  if (
    (await fs.readFile(resolvedPath, "utf8")) !== original ||
    document.version !== version ||
    document.isDirty ||
    getActiveDocumentIdentity() !== activeDocument
  ) {
    throw new Error("The Markdown file changed. Refresh and try again.");
  }
  return applyTaskEdit(document, version, original, line, source, checked);
}

/**
 * Opens the active document pair's Markdown file in Obsidian.
 * @param targetPath The expected paired Markdown path.
 * @returns A promise that resolves when the external URI is opened.
 * @environment Needs review. Observed imports: `vscode`, `../editorFeatures`, `../editorFeatures/obsidianUri`.
 */
export async function openInObsidian(targetPath: string): Promise<void> {
  const pair = await getActiveDocumentPair();
  if (!pair || pair.markdownPath !== targetPath) {
    throw new Error("The active file changed. Refresh the panel.");
  }

  const stats = await readCompletionStats(pair.markdownPath);
  if (!stats) {
    throw new Error("The paired Markdown file is not available.");
  }
  const currentPair = await getActiveDocumentPair();
  if (!matchesDocumentPair(currentPair, pair.sourcePath, targetPath))
    throw new Error("The active file changed. Refresh the panel.");

  if (
    !(await vscode.env.openExternal(
      vscode.Uri.parse(getObsidianUri(pair.markdownPath)),
    ))
  ) {
    throw new Error("Obsidian could not be opened.");
  }
}
