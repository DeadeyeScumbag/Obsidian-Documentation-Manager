import { getAbsPath } from "../paths";
import { projectRoot } from "../../config";
import { suppressedWrites } from ".";

/**
 * Consumes an unexpired internal-write suppression for a path.
 * @param absoluteOrRelativePath The absolute or project-relative path.
 * @returns Whether an unexpired suppression was found.
 * @environment Needs review. Observed imports: `../paths`, `../../config`, `.`.
 */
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
