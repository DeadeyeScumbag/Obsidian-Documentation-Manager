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
 */
export async function collectWatchedFiles(dirPath: string): Promise<string[]> {
  const stats = await stat(dirPath).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return undefined;
    throw error;
  });
  if (stats?.isFile()) return isWatchedFile(dirPath) && !shouldIgnorePath(dirPath) ? [dirPath] : [];
  const entries = await readDir(dirPath, { withFileTypes: true });
  const results: string[] = [];

  for (const entry of entries) {
    const fullPath = joinPath(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRECTORIES.has(entry.name)) {
        results.push(...(await collectWatchedFiles(fullPath)));
      }
      continue;
    }

    if (!entry.isFile() || !WATCHED_FILE_PATTERN.test(entry.name)) continue;
    if (IGNORED_FILES.has(entry.name)) continue;
    if ([...IGNORE_FILE_EXTENSIONS].some((ext) => entry.name.endsWith(ext))) {
      continue;
    }

    results.push(fullPath);
  }

  return results;
}
