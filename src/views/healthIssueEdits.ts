import fs from "node:fs/promises";
import * as vscode from "vscode";
import { matchesAppliedDocumentEdit } from "../documentEdit";
import { getActiveDocPair } from "./documentActions";
import type { DocumentPair } from "./documentActions";
import { matchesDocPair } from "./documentPair";
import { matchesDocSnapshot } from "./documentSnapshot";
import type { DocumentSnapshot } from "./documentSnapshot";

export interface HealthIssueEditSession {
  pair: DocumentPair;
  target: DocumentSnapshot;
  source: DocumentSnapshot;
  start: number;
  end: number;
  saving: boolean;
  completed: boolean;
}

export class StaleHealthIssueError extends Error {
  constructor() {
    super("The health issue file changed. Refresh and try again.");
  }
}

async function captureDoc(filePath: string): Promise<DocumentSnapshot> {
  const stat = await fs.lstat(filePath);
  if (!stat.isFile() || stat.isSymbolicLink())
    throw new Error("The health issue file is not a regular file.");
  const doc = await vscode.workspace.openTextDocument(
    vscode.Uri.file(filePath),
  );
  if (doc.isDirty)
    throw new Error("Save the open file in VS Code before editing this issue.");
  const version = doc.version;
  const content = doc.getText();
  if (
    (await fs.readFile(filePath, "utf8")) !== content ||
    doc.isDirty ||
    doc.version !== version
  )
    throw new StaleHealthIssueError();
  return { document: doc, version, content };
}

async function verifySnapshot(snapshot: DocumentSnapshot): Promise<void> {
  const { document, content } = snapshot;
  if (!matchesDocSnapshot(snapshot))
    throw new StaleHealthIssueError();
  const stat = await fs.lstat(document.uri.fsPath);
  if (!stat.isFile() || stat.isSymbolicLink())
    throw new Error("The health issue file is no longer a regular file.");
  if (
    (await fs.readFile(document.uri.fsPath, "utf8")) !== content ||
    !matchesDocSnapshot(snapshot)
  )
    throw new StaleHealthIssueError();
}

async function verifyPair(
  pair: DocumentPair,
  resolvePair: () => Promise<DocumentPair | undefined> = getActiveDocPair,
): Promise<void> {
  const current = await resolvePair();
  if (!matchesDocPair(current, pair.sourcePath, pair.markdownPath))
    throw new Error("The active document changed. Refresh the health report.");
}

/**
 * Captures a trusted, already-resolved issue range and its document versions.
 * @param filePath The path to the file containing the health issue.
 * @param expectedContent The expected content of the health issue in the file.
 * @param start The starting position of the health issue range.
 * @param end The ending position of the health issue range.
 * @param expectedSource The expected content of the source file, if applicable.
 * @param resolvePair Resolves the active document pair.
 * @returns A promise that resolves to a `HealthIssueEditSession` containing the captured range and document versions.
 * @environment Needs review. Observed imports: `./documentActions`.
 */
export async function prepareHealthIssueEdit(
  filePath: string,
  expectedContent: string,
  start: number,
  end: number,
  expectedSource?: string,
  resolvePair: () => Promise<DocumentPair | undefined> = getActiveDocPair,
): Promise<HealthIssueEditSession> {
  const pair = await resolvePair();
  if (!pair || (filePath !== pair.sourcePath && filePath !== pair.markdownPath))
    throw new Error("The health issue does not belong to the active document.");
  const target = await captureDoc(filePath);
  if (
    target.content !== expectedContent ||
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end < start ||
    end > target.content.length
  )
    throw new Error("The health issue changed. Refresh and try again.");
  const source =
    filePath === pair.sourcePath
      ? target
      : await captureDoc(pair.sourcePath);
  if (expectedSource !== undefined && source.content !== expectedSource)
    throw new Error("The source changed. Refresh the health report.");
  await verifyPair(pair, resolvePair);
  await verifySnapshot(target);
  if (source !== target) await verifySnapshot(source);
  return { pair, target, source, start, end, saving: false, completed: false };
}

/**
 * Applies and saves one captured range without overwriting concurrent edits.
 * @param session The health issue edit session containing the captured range and document versions.
 * @param replacement The replacement text to apply to the captured range.
 * @param resolvePair A function to resolve the current active document pair.
 * @returns A promise that resolves when the edit has been applied and saved.
 * @environment Needs review. Observed imports: `vscode`, `node:fs/promises`.
 */
export async function saveHealthIssueEdit(
  session: HealthIssueEditSession,
  replacement: string,
  resolvePair: () => Promise<DocumentPair | undefined>,
): Promise<void> {
  if (session.saving || session.completed)
    throw new Error("This health issue edit is no longer available.");
  session.saving = true;
  try {
    await verifyPair(session.pair, resolvePair);
    await verifySnapshot(session.target);
    if (session.source !== session.target) await verifySnapshot(session.source);
    await verifyPair(session.pair, resolvePair);
    const { document, content, version } = session.target;
    if (
      !matchesDocSnapshot(session.target) ||
      !matchesDocSnapshot(session.source)
    )
      throw new StaleHealthIssueError();
    const expected =
      content.slice(0, session.start) +
      replacement +
      content.slice(session.end);
    if (expected !== content) {
      const edit = new vscode.WorkspaceEdit();
      edit.replace(
        document.uri,
        new vscode.Range(
          document.positionAt(session.start),
          document.positionAt(session.end),
        ),
        replacement,
      );
      if (!(await vscode.workspace.applyEdit(edit)))
        throw new Error("Could not apply the health issue edit.");
      if (!matchesAppliedDocumentEdit(document, version, expected))
        throw new Error(
          "The file changed while applying the edit. Review it in VS Code before saving.",
        );
      try {
        await verifyPair(session.pair, resolvePair);
        if (session.source !== session.target)
          await verifySnapshot(session.source);
        const stat = await fs.lstat(document.uri.fsPath);
        if (
          !stat.isFile() ||
          stat.isSymbolicLink() ||
          (await fs.readFile(document.uri.fsPath, "utf8")) !== content ||
          !matchesAppliedDocumentEdit(document, version, expected)
        )
          throw new Error("The file changed while applying the edit.");
      } catch (error) {
        throw new Error(
          "The health issue changed while applying the edit. Review it in VS Code before saving.",
          { cause: error },
        );
      }
      let saved: boolean;
      try {
        saved = await document.save();
      } catch (error) {
        throw new Error(
          "Could not save the health issue edit. Save it in VS Code.",
          { cause: error },
        );
      }
      if (!saved)
        throw new Error(
          "Could not save the health issue edit. Save it in VS Code.",
        );
    }
    session.completed = true;
  } finally {
    session.saving = false;
  }
}
