import fs from "fs/promises";
import { Stats } from "node:fs";
import { isMissingPathError } from "../errorHandling/checks";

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
