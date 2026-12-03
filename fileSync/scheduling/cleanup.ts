import { remove, targType } from "@FileSystem";
import { CLEANUP_DEBOUNCE_MS, directImportsByFile, docRoot } from "@Config";
import { refreshWhereUsedField } from "@FileParsing";
import { TargetType } from "@Types";
import { isAcceptingEvents, serializeFilesystemTask } from "@Scheduling";
import {
  clearKnownSubtree,
  deleteKnownFile,
  deleteKnownHash,
  isPathInSubtree,
  deleteTimers,
} from "@Indexing";

export function scheduleCleanup(targetPath: string, kind: TargetType): void {
  if (!isAcceptingEvents) return;

  const existingTimer = deleteTimers.get(targetPath);
  if (existingTimer) clearTimeout(existingTimer);

  const timer = setTimeout(() => {
    void serializeFilesystemTask(() =>
      executeCleanup(targetPath, kind, timer),
    ).catch(() => {});
  }, CLEANUP_DEBOUNCE_MS);

  deleteTimers.set(targetPath, timer);
}

export async function executeCleanup(
  targetPath: string,
  kind: TargetType,
  timer: ReturnType<typeof setTimeout>,
): Promise<void> {
  // Ignore a stale timer replaced by a newer event.
  if (deleteTimers.get(targetPath) !== timer) return;

  try {
    // The source may have been recreated during the debounce interval.
    if (await targType(targetPath)) return;

    if (await remove(docRoot, targetPath, kind)) {
      clearKnownTarget(targetPath, kind);
    }
  } catch (error) {
    console.error("Cleanup error:", error);
  } finally {
    if (deleteTimers.get(targetPath) === timer) {
      deleteTimers.delete(targetPath);
    }
  }
}

export function clearKnownTarget(targetPath: string, kind: TargetType): void {
  switch (kind) {
    case "directory":
      clearKnownSubtree(targetPath);
      return;
    case "file":
      const removedDeps = directImportsByFile.get(targetPath);
      directImportsByFile.delete(targetPath);

      if (removedDeps) {
        for (const depPath of removedDeps) {
          void refreshWhereUsedField(depPath).catch((error: any) =>
            console.error("Failed to refresh whereUsed on delete:", error),
          );
        }
      }
  }

  deleteKnownFile(targetPath);
  deleteKnownHash(targetPath);
}

export function clearPendingDelete(filePath: string): void {
  const timer = deleteTimers.get(filePath);
  if (!timer) return;

  clearTimeout(timer);
  deleteTimers.delete(filePath);
}

export function clearDeleteTimer(filePath: string): void {
  const timer = deleteTimers.get(filePath);
  if (!timer) return;

  clearTimeout(timer);
  deleteTimers.delete(filePath);
}

export function clearPendingTimersForSubtree(dir: string): void {
  for (const filePath of [...deleteTimers.keys()]) {
    if (isPathInSubtree(filePath, dir)) clearDeleteTimer(filePath);
  }
}
