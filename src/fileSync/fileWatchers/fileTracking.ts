import { readDir } from "../fileSystem";
import { joinPath } from "../paths";
import {
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  WATCHED_FILE_PATTERN,
} from "../../config";
import { stat } from "node:fs/promises";
import { isWatchedFile, shouldIgnorePath } from "./validation";

/**
 * Collects watched source files under a directory or at a single file path.
 * @param dirPath The source directory or file to inspect.
 * @returns The paths of matching, non-ignored files.
 * @environment Needs review. Observed imports: `node:fs/promises`, `./validation`, `../fileSystem`, `../paths`, `../../config`.
 */
export async function collectWatchedFiles(dirPath: string): Promise<string[]> {
  const files: string[] = [];
  for await (const file of walkWatchedFiles(dirPath)) files.push(file);
  return files;
}

/**
 * Visits matching source files as their directories are read.
 * @param dirPath The source directory or file to inspect.
 * @returns The matching, non-ignored paths.
 * @environment Needs review. Observed imports: `node:fs/promises`, `./validation`, `../fileSystem`, `../paths`, `../../config`.
 */
export async function* walkWatchedFiles(
  dirPath: string,
): AsyncGenerator<string> {
  const stats = await stat(dirPath).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return undefined;
    throw error;
  });
  if (stats?.isFile()) {
    if (isWatchedFile(dirPath) && !shouldIgnorePath(dirPath)) yield dirPath;
    return;
  }
  const entries = await readDir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = joinPath(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRECTORIES.has(entry.name)) {
        yield* walkWatchedFiles(fullPath);
      }
      continue;
    }

    if (!entry.isFile() || !WATCHED_FILE_PATTERN.test(entry.name)) continue;
    if (IGNORED_FILES.has(entry.name)) continue;
    let ignoredExtension = false;
    for (const extension of IGNORE_FILE_EXTENSIONS) {
      if (entry.name.endsWith(extension)) {
        ignoredExtension = true;
        break;
      }
    }
    if (ignoredExtension) continue;

    yield fullPath;
  }
}
