import fs from "fs/promises";
import { Dirent, Stats } from "node:fs";
import { isMissingPathError } from "@ErrorHandling";
import { getExt, getRelPath, isSupportedExt, joinPath } from "@Paths";
import { TargetType } from "@Types";
import { recentlyRenamedDirs } from "@Config";
import { isAbsolute } from "node:path";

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

export async function isSymLink(path: string) {
  return (await fs.lstat(path)).isSymbolicLink();
}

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

export async function targType(
  targetPath: string,
): Promise<TargetType | undefined> {
  const stats = await safeLstat(targetPath);
  if (stats?.isDirectory()) return "directory";
  if (stats?.isFile()) return "file";
  return undefined;
}

export function isUnderRecentlyRenamedDir(filePath: string): boolean {
  return [...recentlyRenamedDirs].some((dirPath) => {
    const relative = getRelPath(dirPath, filePath);
    return (
      relative === "" || (!relative.startsWith("..") && !isAbsolute(relative))
    );
  });
}
