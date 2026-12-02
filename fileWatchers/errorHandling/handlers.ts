import { Stats } from "node:fs";
import { FileKeptChangingError } from "../fileHashing";
import { BASE_RETRY_DELAY_MS, MAX_RETRIES } from "../constants";
import { queueFileEvent } from "../scheduling";
import { isMissingFileError } from "./checks";

export function handleEventError(
  error: unknown,
  targetPath: string,
  stats: Stats,
  detectCopies: boolean,
  attempt: number,
): void {
  if (error instanceof FileKeptChangingError && attempt < MAX_RETRIES) {
    setTimeout(
      () => queueFileEvent(targetPath, stats, detectCopies, attempt + 1),
      BASE_RETRY_DELAY_MS * 2 ** attempt,
    );
    return;
  }

  if (!isMissingFileError(error)) {
    console.error("Filesystem event failed:", error);
  }
}
