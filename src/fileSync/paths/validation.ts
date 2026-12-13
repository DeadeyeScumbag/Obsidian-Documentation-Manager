import path from "node:path";
import { isSymLink, safeLstat } from "../fileSystem";
import { SOURCE_FILE_EXTENSIONS } from "../../config";
import { FileName } from "../../types";

/**
 * Checks whether a relative path escapes its root or is absolute.
 * @param relativePath The path relative to the root.
 * @returns Whether the path is outside the root.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function isOutsideRoot(relativePath: string): boolean {
  return (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  );
}

/**
 * Rejects symbolic links in existing components of a managed path.
 * @param rootPath The root from which to check.
 * @param relativePath The path to check beneath the root.
 * @returns A promise that resolves when the path has been checked.
 * @environment Needs review. Observed imports: `node:path`, `../fileSystem`.
 */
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

/**
 * Checks whether a target is the root or lies beneath it.
 * @param root The root path.
 * @param target The target path to check.
 * @returns Whether the target is inside the root.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function isInsideRoot(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return (
    relative === "" ||
    (!relative.startsWith("..") && !path.isAbsolute(relative))
  );
}

/**
 * Rejects an existing destination unless it is a regular file.
 * @param targetPath The destination path to check.
 * @returns A promise that resolves when the destination is acceptable.
 * @environment Needs review. Observed imports: `../fileSystem`.
 */
export async function ensureRegFileDest(targetPath: string): Promise<void> {
  const stats = await safeLstat(targetPath);
  if (!stats) return;

  if (!stats.isFile() || stats.isSymbolicLink()) {
    throw new Error(`Destination already exists: ${targetPath}`);
  }
}

/**
 * Rejects a destination that already exists.
 * @param targetPath The destination path to check.
 * @returns A promise that resolves if the path does not exist.
 * @environment Needs review. Observed imports: `../fileSystem`.
 */
export async function ensurePathDoesNotExist(
  targetPath: string,
): Promise<void> {
  if (await safeLstat(targetPath)) {
    throw new Error(`Destination already exists: ${targetPath}`);
  }
}

/**
 * Checks whether a path is absolute.
 * @param target The path to check.
 * @returns Whether the path is absolute.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function isAbsolute(target: string): boolean {
  return path.isAbsolute(target);
}

/**
 * Checks whether an extension is configured for source files.
 * @param ext The extension to check.
 * @returns Whether the extension is supported.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function isSupportedExt(ext: string): boolean {
  return SOURCE_FILE_EXTENSIONS.has(ext);
}

/**
 * Checks whether a filename ends with a configured source extension.
 * @param fileName The filename to check.
 * @returns Whether the filename has a supported source extension.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function isSrcFileType(fileName: string): fileName is FileName {
  for (const extension of SOURCE_FILE_EXTENSIONS) {
    if (fileName.endsWith(extension)) return true;
  }
  return false;
}
