import { remove, targType, refreshFunctionBugCallers } from "../fileSystem";
import {
  CLEANUP_DEBOUNCE_MS,
  directImportsByFile,
  docRoot,
} from "../../config";
import { refreshWhereUsedField } from "../fileParsing";
import { TargetType } from "../../types";
import { isAcceptingEvents, serializeFilesystemTask } from ".";
import {
  clearKnownSubtree,
  deleteKnownFile,
  deleteKnownHash,
  isPathInSubtree,
  deleteTimers,
  knownFiles,
} from "../indexing";
import { getDocRelativePath } from "../paths";
import { refreshSourceAcrossProjects } from "../tsParsing";
import {
  getFunctionBugDependents,
  removeFunctionBugDependencies,
} from "../fileParsing/functionBugDependencies";

/**
 * Schedules debounced documentation cleanup for a deleted source.
 * @param targetPath The deleted source path.
 * @param kind The deleted target type.
 * @environment Needs review. Observed imports: `.`, `../indexing`, `../../config`.
 */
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

/**
 * Removes documentation for a source that remains deleted after the debounce.
 * @param targetPath The deleted source path.
 * @param kind The deleted target type.
 * @param timer The timer identifying the pending cleanup.
 * @returns A promise that resolves after cleanup completes or is skipped.
 * @environment Needs review. Observed imports: `../indexing`, `../fileSystem`, `../../config`, `../paths`.
 */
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

    const removedPaths = kind === "file"
      ? [targetPath]
      : [...knownFiles.keys()].filter((filePath) => isPathInSubtree(filePath, targetPath));
    const callers = getFunctionBugDependents(removedPaths);
    if (await remove(docRoot, getDocRelativePath(targetPath), kind)) {
      await clearKnownTarget(targetPath, kind);
    }
    removeFunctionBugDependencies(removedPaths);
    if (callers.length) {
      for (const removed of removedPaths) refreshSourceAcrossProjects(removed);
      await refreshFunctionBugCallers(callers);
    }
  } catch (error) {
    console.error("Cleanup error:", error);
    throw error;
  } finally {
    if (deleteTimers.get(targetPath) === timer) {
      deleteTimers.delete(targetPath);
    }
  }
}

/**
 * Clears indexes for a removed source and refreshes affected dependencies.
 * @param targetPath The removed source path.
 * @param kind The removed target type.
 * @returns A promise that resolves after dependent entries are refreshed.
 * @environment Needs review. Observed imports: `../indexing`, `../../config`, `../fileParsing`.
 */
export async function clearKnownTarget(
  targetPath: string,
  kind: TargetType,
): Promise<void> {
  switch (kind) {
    case "directory":
      clearKnownSubtree(targetPath);
      return;
    case "file":
      const removedDeps = directImportsByFile.get(targetPath);
      directImportsByFile.delete(targetPath);

      if (removedDeps) {
        for (const depPath of removedDeps) {
          await refreshWhereUsedField(depPath);
        }
      }
  }

  deleteKnownFile(targetPath);
  deleteKnownHash(targetPath);
}

/**
 * Cancels a pending deletion for a path.
 * @param filePath The path whose deletion should be cancelled.
 * @environment Needs review. Observed imports: `../indexing`.
 */
export function clearPendingDelete(filePath: string): void {
  const timer = deleteTimers.get(filePath);
  if (!timer) return;

  clearTimeout(timer);
  deleteTimers.delete(filePath);
}

export { clearPendingDelete as clearDeleteTimer };

/**
 * Clears deletion timers for paths within a directory subtree.
 * @param dir The subtree root.
 * @environment Needs review. Observed imports: `../indexing`.
 */
export function clearPendingTimersForSubtree(dir: string): void {
  for (const filePath of [...deleteTimers.keys()]) {
    if (isPathInSubtree(filePath, dir)) clearPendingDelete(filePath);
  }
}
