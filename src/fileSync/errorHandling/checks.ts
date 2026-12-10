import { MISSING_PATH_CODES } from "../../config";

/**
 * Checks whether an error indicates a missing file or path component.
 * @param error The error to inspect.
 * @returns Whether the error code indicates a missing path.
 * @environment
 */
export function isMissingFileError(error: unknown): boolean {
  const code = (error as NodeJS.ErrnoException)?.code;
  return code === "ENOENT" || code === "ENOTDIR";
}

/**
 * Gets the error code from a Node.js error.
 * @param error The error to inspect.
 * @returns The error code, if present.
 * @environment
 */
export const errorCode = (error: unknown) =>
  (error as NodeJS.ErrnoException).code;

/**
 * Checks whether an error code indicates a missing path.
 * @param error The error to inspect.
 * @returns Whether the error code indicates a missing path.
 * @environment Needs review. Observed imports: `../../config`.
 */
export const isMissingPathError = (error: unknown) =>
  MISSING_PATH_CODES.has(errorCode(error) ?? "");
