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
  getPairedMDPath,
  removeCompletedTodoTasks,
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
import { getEditorDoc } from "../fileSync/editorDocumentContext";
import { matchesDocPair } from "./documentPair";
import type { DashboardBug } from "./bugDashboard";

export interface DocumentPair {
  sourcePath: string;
  markdownPath: string;
}

export type BugLinkTarget = "source" | "documentation" | "github";

/**
 * Opens a dashboard bug target.
 * @param bug The selected bug.
 * @param locationIndex The selected location index.
 * @param target The target to open.
 * @param projectRoot The workspace project root.
 * @param documentationRoot The documentation root.
 * @environment Needs review. Observed imports: `vscode`, `./bugDashboard`, `../fileSync/paths`.
 * @returns
 */
export async function openBugLink(
  bug: DashboardBug,
  locationIndex: number,
  target: BugLinkTarget,
  projectRoot: string,
  documentationRoot: string,
): Promise<void> {
  const location = bug.locations[locationIndex];
  if (target === "github") {
    if (!bug.issueUrl)
      throw new Error("The GitHub issue is no longer available.");
    if (!(await vscode.env.openExternal(vscode.Uri.parse(bug.issueUrl))))
      throw new Error("The GitHub issue could not be opened.");
    return;
  }
  const file =
    target === "source" ? location?.sourcePath : location?.documentationPath;
  const root = target === "source" ? projectRoot : documentationRoot;
  if (!file || !isInsideRoot(root, file))
    throw new Error("The bug location is no longer available.");
  const doc = await vscode.workspace.openTextDocument(
    vscode.Uri.file(file),
  );
  if (target === "documentation") {
    let opened = false;
    try {
      opened = await vscode.env.openExternal(
        vscode.Uri.parse(getObsidianUri(file)),
      );
    } catch (error) {
      console.error("Failed to open bug documentation in Obsidian:", error);
    }
    if (!opened) {
      await vscode.commands.executeCommand(
        "markdown.showPreview",
        vscode.Uri.file(file),
      );
      void vscode.window.showWarningMessage(
        "Obsidian could not be opened. Opened the Markdown preview instead.",
      );
    }
    return;
  }
  const position = new vscode.Position(
    Math.max(0, Math.min(location?.sourceLine ?? 0, doc.lineCount - 1)),
    0,
  );
  await vscode.window.showTextDocument(doc, {
    selection: new vscode.Range(position, position),
  });
}

/**
 * Opens a project health file at the reported line.
 * @param filePath The project file to open.
 * @param line The source line.
 * @environment Needs review. Observed imports: `vscode`.
 * @returns
 */
export async function openProjectHealthFile(
  filePath: string,
  line: number,
): Promise<void> {
  const document = await vscode.workspace.openTextDocument(
    vscode.Uri.file(filePath),
  );
  const position = new vscode.Position(
    Math.max(0, Math.min(line, document.lineCount - 1)),
    0,
  );
  await vscode.window.showTextDocument(document, {
    selection: new vscode.Range(position, position),
  });
}

/**
 * Identifies the active document or non-text editor.
 * @returns The active document or tab input.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function getActiveDocIdentity():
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
export function isMDWebviewPreviewActive(): boolean {
  const input = getActiveDocIdentity();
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
export async function resolveDocPair(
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
    const mdPath = getPairedMDPath(document);
    return mdPath ? { sourcePath: filePath, markdownPath: mdPath } : undefined;
  }
  if (
    !isInsideRoot(docRoot, filePath) ||
    path.extname(filePath).toLowerCase() !== ".md"
  ) {
    return undefined;
  }

  const mdRelative = getRelPath(docRoot, filePath);
  const candidates = new Set<string>();
  for (const root of srcRoots) {
    if (isSourceEntryRoot(root)) {
      candidates.add(root);
      continue;
    }
    const prefix = getDocRelativePath(root);
    const relative = path.relative(prefix, mdRelative);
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
      const lowerEntry = entry.toLowerCase();
      let supported = false;
      for (const item of SOURCE_FILE_EXTENSIONS) {
        if (lowerEntry.endsWith(item.toLowerCase())) {
          supported = true;
          break;
        }
      }
      if (
        path.basename(entry, extension) === name &&
        supported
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
export async function getActiveDocPair(): Promise<
  DocumentPair | undefined
> {
  const identity = getActiveDocIdentity();
  if (isMDWebviewPreviewActive())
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
  const pair = await resolveDocPair(document);
  if (getActiveDocIdentity() !== identity)
    throw new Error("The active file changed. Refresh the panel.");
  return pair;
}

/**
 * Determines if the active document editor is currently active.
 * @returns `true` if the active document editor is currently active, otherwise `false`.
 * @environment Needs review. Observed imports: `vscode`, `../fileSync/editorDocumentContext`.
 */
export function isDocumentEditorActive(): boolean {
  const identity = getActiveDocIdentity();
  return (
    identity instanceof vscode.TabInputWebview &&
    getEditorDoc(
      identity.viewType,
      vscode.window.tabGroups.activeTabGroup.viewColumn,
    ) !== undefined
  );
}

/**
 * Determines if the active health issue editor is currently active.
 * @returns `true` if the active health issue editor is currently active, otherwise `false`.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function isHealthIssueEditorActive(): boolean {
  const identity = getActiveDocIdentity();
  return (
    identity instanceof vscode.TabInputWebview &&
    (identity.viewType === "source-doc-watcher.healthIssueEditor" ||
      identity.viewType === "mainThreadWebview-source-doc-watcher.healthIssueEditor") &&
    isDocumentEditorActive()
  );
}

/**
 * Resolves the document pair for the active dashboard webview, if available.
 * @returns The resolved document pair, if available.
 * @environment Needs review. Observed imports: `vscode`, `../fileSync/editorDocumentContext`.
 */
export async function getDashboardDocPair(): Promise<
  DocumentPair | undefined
> {
  const identity = getActiveDocIdentity();
  if (!(identity instanceof vscode.TabInputWebview))
    return getActiveDocPair();
  const viewColumn = vscode.window.tabGroups.activeTabGroup.viewColumn;
  const filePath = getEditorDoc(identity.viewType, viewColumn);
  if (!filePath) return getActiveDocPair();
  const document = await vscode.workspace.openTextDocument(
    vscode.Uri.file(filePath),
  );
  const pair = await resolveDocPair(document);
  if (
    getActiveDocIdentity() !== identity ||
    vscode.window.tabGroups.activeTabGroup.viewColumn !== viewColumn ||
    getEditorDoc(identity.viewType, viewColumn) !== filePath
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
  const final = checked ? removeCompletedTodoTasks(expected) : expected;
  const edit = new vscode.WorkspaceEdit();
  if (final === expected) {
    edit.replace(
      document.uri,
      new vscode.Range(line, marker + 1, line, marker + 2),
      checked ? "x" : " ",
    );
  } else {
    edit.replace(
      document.uri,
      new vscode.Range(
        document.positionAt(0),
        document.positionAt(original.length),
      ),
      final,
    );
  }
  if (!(await vscode.workspace.applyEdit(edit))) {
    throw new Error("Could not update the Markdown task.");
  }
  if (!matchesAppliedDocumentEdit(document, version, final)) {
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
  const pair = await getActiveDocPair();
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
  const currentPair = await getActiveDocPair();
  if (!matchesDocPair(currentPair, pair.sourcePath, targetPath)) {
    throw new Error("The active file changed. Reload the task list.");
  }
  const activeDoc = getActiveDocIdentity();
  const version = document.version;
  const original = document.getText();
  if (
    (await fs.readFile(resolvedPath, "utf8")) !== original ||
    document.version !== version ||
    document.isDirty ||
    getActiveDocIdentity() !== activeDoc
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
  const pair = await getActiveDocPair();
  if (!pair || pair.markdownPath !== targetPath) {
    throw new Error("The active file changed. Refresh the panel.");
  }

  const stats = await readCompletionStats(pair.markdownPath);
  if (!stats) {
    throw new Error("The paired Markdown file is not available.");
  }
  const currentPair = await getActiveDocPair();
  if (!matchesDocPair(currentPair, pair.sourcePath, targetPath))
    throw new Error("The active file changed. Refresh the panel.");

  if (
    !(await vscode.env.openExternal(
      vscode.Uri.parse(getObsidianUri(pair.markdownPath)),
    ))
  ) {
    throw new Error("Obsidian could not be opened.");
  }
}
