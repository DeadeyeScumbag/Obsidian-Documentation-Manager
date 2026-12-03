import { readDir } from "@FileSystem";
import { joinPath } from "@Paths";
import {
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  WATCHED_FILE_PATTERN,
} from "@Config";

export async function collectWatchedFiles(dirPath: string): Promise<string[]> {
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
