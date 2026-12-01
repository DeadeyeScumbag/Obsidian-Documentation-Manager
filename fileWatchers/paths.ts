import fs from "node:fs/promises";
import path from "node:path";
import { SOURCE_FILE_EXTENSIONS } from "./constants";
import type { SupportedExtension } from "./watcher.types";

function isOutsideRoot(relativePath: string): boolean {
  return (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  );
}

async function assertNoSymlinksInPath(
  rootPath: string,
  relativePath: string,
): Promise<void> {
  let currentPath = rootPath;

  for (const segment of relativePath.split(path.sep).filter(Boolean)) {
    currentPath = path.join(currentPath, segment);

    try {
      if ((await fs.lstat(currentPath)).isSymbolicLink()) {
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

export function normalizeWatcherPath(root: string, target: string): string {
  const rootPath = path.resolve(root);
  const targetPath = path.isAbsolute(target)
    ? path.resolve(target)
    : path.resolve(rootPath, target);
  const relativePath = path.relative(rootPath, targetPath);

  if (isOutsideRoot(relativePath)) {
    throw new Error("Watcher path must stay inside root");
  }

  return relativePath;
}

export async function resolveInsideRoot(
  root: string,
  relativePath: string,
): Promise<string> {
  if (path.isAbsolute(relativePath)) {
    throw new Error("Path must be relative to root");
  }

  const rootPath = await fs.realpath(path.resolve(root));
  const targetPath = path.resolve(rootPath, relativePath);
  const normalizedRelative = path.relative(rootPath, targetPath);

  if (isOutsideRoot(normalizedRelative)) {
    throw new Error("Path must stay inside root");
  }

  await assertNoSymlinksInPath(rootPath, normalizedRelative);
  return targetPath;
}

export function replaceExtension(filePath: string, newExt: string): string {
  const currentExt = path.extname(filePath);
  if (!currentExt) return filePath;

  const formattedExt = newExt.startsWith(".") ? newExt : `.${newExt}`;
  return `${filePath.slice(0, -currentExt.length)}${formattedExt}`;
}

export function extractExtension(filePath: string): SupportedExtension {
  const ext = path.extname(filePath);
  if (SOURCE_FILE_EXTENSIONS.has(ext)) return ext as SupportedExtension;

  throw new Error(`Unsupported file extension: ${ext || "(none)"}`);
}
