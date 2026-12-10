import { getAbsPath } from "../paths";
import { suppressedWrites, SUPPRESSION_TTL_MS } from ".";
import {
  projectRoot,
  recentlyRenamedDirs,
  RENAME_MARK_DURATION_MS,
} from "../../config";
import { renamedDirTimers } from "../indexing";

/**
 * Marks a path so its next watcher event can be suppressed.
 * @param absoluteOrRelativePath The absolute or project-relative path.
 * @environment Needs review. Observed imports: `../paths`, `../../config`, `.`.
 */
export function markInternalWrite(absoluteOrRelativePath: string): void {
  const key = getAbsPath(projectRoot, absoluteOrRelativePath);
  suppressedWrites.set(key, Date.now() + SUPPRESSION_TTL_MS);
}

/**
 * Marks a renamed directory until its suppression timer expires.
 * @param dirPath The renamed directory path.
 * @environment Needs review. Observed imports: `../../config`, `../indexing`.
 */
export function markRenamedDir(dirPath: string): void {
  recentlyRenamedDirs.add(dirPath);

  const existingTimer = renamedDirTimers.get(dirPath);
  if (existingTimer) clearTimeout(existingTimer);

  renamedDirTimers.set(
    dirPath,
    setTimeout(() => {
      recentlyRenamedDirs.delete(dirPath);
      renamedDirTimers.delete(dirPath);
    }, RENAME_MARK_DURATION_MS),
  );
}
