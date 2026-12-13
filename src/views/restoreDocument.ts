import fs from "node:fs/promises";
import path from "node:path";
import * as vscode from "vscode";
import { docRoot } from "../config";
import { updateFile } from "../fileSync/fileSystem";
import { getDocBackup } from "../fileSync/markdown/documentBackups";
import { guardDoc } from "../fileSync/markdown/documentGuard";
import { isInsideRoot } from "../fileSync/paths";
import {
  markInternalWrite,
  queueFilesystemCheckpoint,
} from "../fileSync/scheduling";
import { getActiveDocPair } from "./documentActions";
import type { DocumentPair } from "./documentActions";
import { matchesDocPair } from "./documentPair";

/**
 * Restores a document to its previous backup state.
 * @param filePath The path to the document to restore.
 * @param storage The VS Code Memento storage used for retrieving the backup.
 * @returns The document pair corresponding to the restored document, or undefined if the restoration was canceled.
 * @environment Needs review. Observed imports: `./documentActions`, `../config`, `../fileSync/paths`, `../fileSync/markdown/documentBackups`, `node:fs/promises`, `../fileSync/markdown/documentGuard`, `vscode`, `../fileSync/scheduling`, `../fileSync/fileSystem`, `node:path`.
 */
export async function restoreDoc(
  filePath: string,
  storage: vscode.Memento,
): Promise<DocumentPair | undefined> {
  const pair = await getActiveDocPair();
  const root = docRoot;
  if (!pair || pair.markdownPath !== filePath || !isInsideRoot(root, filePath))
    throw new Error("The active file changed. Refresh the panel.");
  const backup = getDocBackup(storage, filePath);
  if (backup === undefined)
    throw new Error("No previous document backup is available.");
  const current = await fs.readFile(filePath, "utf8");
  const verifyDoc = guardDoc(filePath, current);
  const choice = await vscode.window.showWarningMessage(
    "Restore the entire document to its state before the previous sync? Current document changes will be replaced; linked documents will not be restored.",
    { modal: true },
    "Restore",
  );
  if (choice !== "Restore") return undefined;

  await queueFilesystemCheckpoint(async () => {
    const verify = async () => {
      const active = await getActiveDocPair();
      if (
        root !== docRoot ||
        !matchesDocPair(active, pair.sourcePath, filePath) ||
        getDocBackup(storage, filePath) !== backup
      )
        throw new Error(
          "The document or its backup changed. Refresh and try again.",
        );
      await verifyDoc();
    };
    await verify();
    if (current === backup) return;
    markInternalWrite(filePath);
    await updateFile(
      root,
      path.relative(root, filePath),
      ".md",
      backup,
      verify,
    );
  });
  return pair;
}
