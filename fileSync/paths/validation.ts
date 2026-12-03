import path from "node:path";
import { isSymLink, safeLstat } from "@FileSystem";
import { SOURCE_FILE_EXTENSIONS } from "@Config";
import { FileName } from "@Types";

export function isOutsideRoot(relativePath: string): boolean {
  return (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  );
}

export async function noSymlinksInPath(
  rootPath: string,
  relativePath: string,
): Promise<void> {
  let currentPath = rootPath;

  for (const segment of relativePath.split(path.sep).filter(Boolean)) {
    currentPath = path.join(currentPath, segment);

    try {
      if (await isSymLink(currentPath)) {
        throw new Error(
          `Symlinks are not allowed in managed paths: ${currentPath}`,
        );
      }
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") break;
      throw error;
    }
  }
}

export function isInsideRoot(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return (
    relative === "" ||
    (!relative.startsWith("..") && !path.isAbsolute(relative))
  );
}

export async function ensureRegFileDest(targetPath: string): Promise<void> {
  const stats = await safeLstat(targetPath);
  if (!stats) return;

  if (!stats.isFile() || stats.isSymbolicLink()) {
    throw new Error(`Destination already exists: ${targetPath}`);
  }
}

export async function ensurePathDoesNotExist(
  targetPath: string,
): Promise<void> {
  if (await safeLstat(targetPath)) {
    throw new Error(`Destination already exists: ${targetPath}`);
  }
}

export function isAbsolute(target: string): boolean {
  return path.isAbsolute(target);
}

export function isSupportedExt(ext: string): boolean {
  return SOURCE_FILE_EXTENSIONS.has(ext);
}

export function isSrcFileType(fileName: string): fileName is FileName {
  return SOURCE_FILE_EXTENSIONS.entries().some(([, extension]) =>
    fileName.endsWith(extension),
  );
}
