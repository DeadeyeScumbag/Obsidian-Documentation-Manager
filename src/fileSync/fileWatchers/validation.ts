import { getBaseName, getRelPath, pathSep } from "../paths";
import {
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  projectRoot,
  WATCHED_FILE_PATTERN,
} from "../../config";

/**
 * Checks whether a path matches the watched source extension pattern.
 * @param filePath The file path to check.
 * @returns Whether the path matches the watched pattern.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function isWatchedFile(filePath: string): boolean {
  return WATCHED_FILE_PATTERN.test(filePath);
}

/**
 * Checks whether a path matches configured directory, filename, or extension exclusions.
 * @param filePath The path to check.
 * @returns Whether the path should be ignored.
 * @environment Needs review. Observed imports: `../paths`, `../../config`.
 */
export function shouldIgnorePath(filePath: string): boolean {
  const relativePath = getRelPath(projectRoot, filePath);
  const segments = relativePath.split(pathSep);

  if (segments.some((segment) => IGNORED_DIRECTORIES.has(segment))) {
    return true;
  }

  const fileName = getBaseName(filePath);

  return (
    IGNORED_FILES.has(fileName) ||
    [...IGNORE_FILE_EXTENSIONS].some((extension) =>
      fileName.endsWith(extension),
    )
  );
}
