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
export function initializeDocumentBackups(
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
export function getDocumentBackup(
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
export async function saveDocumentBackup(
  filePath: string,
  content: string,
): Promise<void> {
  if (!storage) throw new Error("Document backup storage is unavailable.");
  await storage.update(backupKey(filePath), content);
}
