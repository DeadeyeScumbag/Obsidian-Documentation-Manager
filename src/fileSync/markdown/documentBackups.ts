import type * as vscode from "vscode";

let storage: vscode.Memento | undefined;

function backupKey(filePath: string): string {
  return `documentationBackup:${filePath}`;
}

/**
 *
 * @param workspaceStorage
 * @environment
 */
export function initializeDocBackups(
  workspaceStorage: vscode.Memento,
): void {
  storage = workspaceStorage;
}

/**
 *
 * @param workspaceStorage
 * @param filePath
 * @returns
 * @environment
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
 *
 * @param filePath
 * @param content
 * @returns
 * @environment
 */
export async function saveDocBackup(
  filePath: string,
  content: string,
): Promise<void> {
  if (!storage) throw new Error("Document backup storage is unavailable.");
  await storage.update(backupKey(filePath), content);
}
