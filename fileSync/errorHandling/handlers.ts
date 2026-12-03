import { Stats } from "node:fs";
import { BASE_RETRY_DELAY_MS, MAX_RETRIES } from "@Config";
import { queueFileEvent } from "@Scheduling";
import { isMissingFileError } from "@ErrorHandling";
import { FileKeptChangingError } from "@FileSystem";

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
