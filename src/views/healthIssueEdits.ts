import fs from "node:fs/promises";
import * as vscode from "vscode";
import { getActiveDocumentPair } from "./documentActions";
import type { DocumentPair } from "./documentActions";

interface DocumentSnapshot {
  document: vscode.TextDocument;
  version: number;
  content: string;
}

export interface HealthIssueEditSession {
  pair: DocumentPair;
  target: DocumentSnapshot;
  source: DocumentSnapshot;
  start: number;
  end: number;
  saving: boolean;
  completed: boolean;
}

async function captureDocument(filePath: string): Promise<DocumentSnapshot> {
  const stat = await fs.lstat(filePath);
  if (!stat.isFile() || stat.isSymbolicLink())
    throw new Error("The health issue file is not a regular file.");
  const document = await vscode.workspace.openTextDocument(
    vscode.Uri.file(filePath),
  );
  if (document.isDirty)
    throw new Error("Save the open file in VS Code before editing this issue.");
  const version = document.version;
  const content = document.getText();
  if (
    (await fs.readFile(filePath, "utf8")) !== content ||
    document.isDirty ||
    document.version !== version
  )
    throw new Error("The health issue file changed. Refresh and try again.");
  return { document, version, content };
}

async function verifySnapshot(snapshot: DocumentSnapshot): Promise<void> {
  const { document, version, content } = snapshot;
  if (
    document.isDirty ||
    document.version !== version ||
    document.getText() !== content
  )
    throw new Error("The health issue file changed. Refresh and try again.");
  const stat = await fs.lstat(document.uri.fsPath);
  if (!stat.isFile() || stat.isSymbolicLink())
    throw new Error("The health issue file is no longer a regular file.");
  if (
    (await fs.readFile(document.uri.fsPath, "utf8")) !== content ||
    document.isDirty ||
    document.version !== version ||
    document.getText() !== content
  )
    throw new Error("The health issue file changed. Refresh and try again.");
}

async function verifyPair(
  pair: DocumentPair,
  resolvePair: () => Promise<DocumentPair | undefined> = getActiveDocumentPair,
): Promise<void> {
  const current = await resolvePair();
  if (
    !current ||
    current.sourcePath !== pair.sourcePath ||
    current.markdownPath !== pair.markdownPath
  )
    throw new Error("The active document changed. Refresh the health report.");
}

/**
 * Captures a trusted, already-resolved issue range and its document versions.
 * @param filePath
 * @param expectedContent
 * @param start
 * @param end
 * @param expectedSource
 * @returns
 * @environment Needs review. Observed imports: `./documentActions`.
 */
export async function prepareHealthIssueEdit(
  filePath: string,
  expectedContent: string,
  start: number,
  end: number,
  expectedSource?: string,
): Promise<HealthIssueEditSession> {
  const pair = await getActiveDocumentPair();
  if (!pair || (filePath !== pair.sourcePath && filePath !== pair.markdownPath))
    throw new Error("The health issue does not belong to the active document.");
  const target = await captureDocument(filePath);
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
      : await captureDocument(pair.sourcePath);
  if (expectedSource !== undefined && source.content !== expectedSource)
    throw new Error("The source changed. Refresh the health report.");
  await verifyPair(pair);
  await verifySnapshot(target);
  if (source !== target) await verifySnapshot(source);
  return { pair, target, source, start, end, saving: false, completed: false };
}

/**
 * Applies and saves one captured range without overwriting concurrent edits.
 * @param session
 * @param replacement
 * @param resolvePair
 * @returns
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
      document.isDirty ||
      document.version !== version ||
      document.getText() !== content ||
      session.source.document.isDirty ||
      session.source.document.version !== session.source.version ||
      session.source.document.getText() !== session.source.content
    )
      throw new Error("The health issue file changed. Refresh and try again.");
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
      if (document.version !== version + 1 || document.getText() !== expected)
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
          document.version !== version + 1 ||
          document.getText() !== expected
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
