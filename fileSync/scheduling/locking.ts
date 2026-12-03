import { getAbsPath } from "@Paths";
import { suppressedWrites, SUPPRESSION_TTL_MS } from "@Scheduling";
import {
  projectRoot,
  recentlyRenamedDirs,
  RENAME_MARK_DURATION_MS,
} from "@Config";
import { renamedDirTimers } from "@Indexing";

export function markInternalWrite(absoluteOrRelativePath: string): void {
  const key = getAbsPath(projectRoot, absoluteOrRelativePath);
  suppressedWrites.set(key, Date.now() + SUPPRESSION_TTL_MS);
}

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
