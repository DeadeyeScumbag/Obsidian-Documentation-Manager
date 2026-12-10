import fs from "fs/promises";
import { Dirent, Stats } from "node:fs";
import { isMissingPathError } from "../errorHandling";
import { getExt, getRelPath, isSupportedExt, joinPath } from "../paths";
import { TargetType } from "../../types";
import { recentlyRenamedDirs } from "../../config";
import { isAbsolute } from "node:path";

/**
 * Reads file information without following symbolic links.
 * @param targetPath The path to inspect.
 * @returns The file statistics, or undefined if the path is missing.
 * @environment Needs review. Observed imports: `fs/promises`, `../errorHandling`.
 */
export async function safeLstat(
  targetPath: string,
): Promise<Stats | undefined> {
  try {
    return await fs.lstat(targetPath);
  } catch (error) {
    if (isMissingPathError(error)) return undefined;
    throw error;
  }
}

/**
 * Checks whether a path is a symbolic link.
 * @param path The path to inspect.
 * @returns Whether the path is a symbolic link.
 * @environment Needs review. Observed imports: `fs/promises`.
 */
export async function isSymLink(path: string) {
  return (await fs.lstat(path)).isSymbolicLink();
}

/**
 * Searches a directory tree for a file with a supported source extension.
 * @param dirPath The directory to search.
 * @returns Whether a matching file was found.
 * @environment Needs review. Observed imports: `node:fs`, `fs/promises`, `../errorHandling`, `../paths`.
 */
export async function containsMatchingFile(dirPath: string): Promise<boolean> {
  let entries: Dirent<string>[];

  try {
    entries = await fs.readdir(dirPath, {
      withFileTypes: true,
      encoding: "utf8",
    });
  } catch (error) {
    if (isMissingPathError(error)) return false;
    throw error;
  }

  for (const entry of entries) {
    const fullPath = joinPath(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (await containsMatchingFile(fullPath)) return true;
    } else if (entry.isFile() && isSupportedExt(getExt(entry.name))) {
      return true;
    }
  }

  return false;
}

/**
 * Determines whether a path refers to a file or directory.
 * @param targetPath The path to inspect.
 * @returns The target type, or undefined if it is missing or neither type.
 * @environment
 */
export async function targType(
  targetPath: string,
): Promise<TargetType | undefined> {
  const stats = await safeLstat(targetPath);
  if (stats?.isDirectory()) return "directory";
  if (stats?.isFile()) return "file";
  return undefined;
}

/**
 * Checks whether a path lies within a recently renamed directory.
 * @param filePath The path to check.
 * @returns Whether the path is inside a recently renamed directory.
 * @environment Needs review. Observed imports: `../../config`, `../paths`, `node:path`.
 */
export function isUnderRecentlyRenamedDir(filePath: string): boolean {
  return [...recentlyRenamedDirs].some((dirPath) => {
    const relative = getRelPath(dirPath, filePath);
    return (
      relative === "" || (!relative.startsWith("..") && !isAbsolute(relative))
    );
  });
}
