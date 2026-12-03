import { getAbsPath } from "@Paths";
import { projectRoot } from "@Config";
import { suppressedWrites } from "@Scheduling";

export function isSuppressedWrite(absoluteOrRelativePath: string): boolean {
  const key = getAbsPath(projectRoot, absoluteOrRelativePath);
  const expiresAt = suppressedWrites.get(key);
  if (!expiresAt) return false;

  if (Date.now() > expiresAt) {
    suppressedWrites.delete(key);
    return false;
  }

  suppressedWrites.delete(key);
  return true;
}
