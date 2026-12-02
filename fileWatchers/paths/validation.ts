import path from "node:path";
import { isSymLink, safeLstat } from "../fileSystem/validation";
import { SOURCE_FILE_EXTENSIONS } from "../constants";

export function isOutsideRoot(relativePath: string): boolean {
  return (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  );
}

export async function assertNoSymlinksInPath(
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

export async function ensureRegularFileDestination(
  targetPath: string,
): Promise<void> {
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

export function isSupportedExtension(ext: string): boolean {
  return SOURCE_FILE_EXTENSIONS.has(ext);
}
