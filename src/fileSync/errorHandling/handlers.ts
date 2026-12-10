import { Stats } from "node:fs";
import { BASE_RETRY_DELAY_MS, MAX_RETRIES } from "../../config";
import { getErrorMessage } from "../../errorMessage";
import { queueFileEvent } from "../scheduling";
import { isMissingFileError } from ".";
import { FileKeptChangingError } from "../fileSystem";
import * as vscode from "vscode";

/**
 * Retries changing files or reports non-missing filesystem event errors.
 * @param error The event processing error.
 * @param targetPath The affected path.
 * @param stats The file statistics associated with the event.
 * @param detectCopies Whether the retry should detect copies.
 * @param attempt The current retry attempt.
 * @param force Whether the retry should bypass unchanged-file checks.
 * @environment Needs review. Observed imports: `../fileSystem`, `../../config`, `../scheduling`, `.`, `vscode`, `../../errorMessage`.
 */
export function handleEventError(
  error: unknown,
  targetPath: string,
  stats: Stats,
  detectCopies: boolean,
  attempt: number,
  force = false,
): void {
  if (error instanceof FileKeptChangingError && attempt < MAX_RETRIES) {
    setTimeout(
      () => queueFileEvent(targetPath, stats, detectCopies, attempt + 1, force),
      BASE_RETRY_DELAY_MS * 2 ** attempt,
    );
    return;
  }

  if (!isMissingFileError(error)) {
    console.error("Filesystem event failed:", error);
    void vscode.window.showErrorMessage(
      `Failed to sync ${targetPath}: ${getErrorMessage(error)}`,
    );
  }
}
