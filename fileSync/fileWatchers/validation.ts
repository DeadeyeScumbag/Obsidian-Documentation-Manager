import { getBaseName, getRelPath, pathSep } from "@Paths";
import {
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  projectRoot,
  WATCHED_FILE_PATTERN,
} from "@Config";

export function isWatchedFile(filePath: string): boolean {
  return WATCHED_FILE_PATTERN.test(filePath);
}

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
