import type * as vscode from "vscode";

let storage: vscode.Memento | undefined;

function backupKey(filePath: string): string {
  return `documentationBackup:${filePath}`;
}

/**
 * Initializes the document backup system with the provided workspace storage.
 * @param workspaceStorage The workspace storage used for document backups.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function initializeDocBackups(
  workspaceStorage: vscode.Memento,
): void {
  storage = workspaceStorage;
}

/**
 * Retrieves the backup content for a specified document.
 * @param workspaceStorage The workspace storage used for document backups.
 * @param filePath The path of the document to retrieve the backup for.
 * @returns The backup content if available, otherwise `undefined`.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function getDocBackup(
  workspaceStorage: vscode.Memento,
  filePath: string,
): string | undefined {
  const value = workspaceStorage.get<unknown>(backupKey(filePath));
  if (value !== undefined && typeof value !== "string")
    throw new Error("The document backup is invalid.");
  return value;
}

/**
 * Saves the backup content for a specified document.
 * @param filePath The path of the document to save the backup for.
 * @param content The content to be backed up.
 * @returns A promise that resolves when the backup is saved.
 * @environment Needs review. Observed imports: `vscode`.
 */
export async function saveDocBackup(
  filePath: string,
  content: string,
): Promise<void> {
  if (!storage) throw new Error("Document backup storage is unavailable.");
  await storage.update(backupKey(filePath), content);
}
