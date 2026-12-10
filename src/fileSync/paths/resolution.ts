import path from "node:path";
import {
  noSymlinksInPath,
  isOutsideRoot,
  repExt,
  joinPath,
  getDirName,
  getBaseName,
} from ".";
import { TargetType } from "../../types";
import { getRealPath } from "../fileSystem";
import { randomUUID } from "node:crypto";

/**
 * Resolves a relative path within a root, rejecting escapes and symbolic links.
 * @param root The managed root directory.
 * @param relativePath The path relative to the root.
 * @returns The resolved absolute path.
 * @environment Needs review. Observed imports: `node:path`, `../fileSystem`, `.`.
 */
export async function resInRoot(
  root: string,
  relativePath: string,
): Promise<string> {
  if (path.isAbsolute(relativePath)) {
    throw new Error("Path must be relative to root");
  }

  const rootPath = await getRealPath(path.resolve(root));
  const targetPath = path.resolve(rootPath, relativePath);
  const normalizedRelative = path.relative(rootPath, targetPath);

  if (isOutsideRoot(normalizedRelative)) {
    throw new Error("Path must stay inside root");
  }

  await noSymlinksInPath(rootPath, normalizedRelative);
  return targetPath;
}

/**
 * Resolves a managed file or directory path within a root.
 * @param root The managed root directory.
 * @param targetPath The relative target path.
 * @param kind Whether the target is a file or directory; files use the Markdown extension.
 * @returns The resolved absolute path.
 * @environment Needs review. Observed imports: `.`.
 */
export async function resPath(
  root: string,
  targetPath: string,
  kind: TargetType,
): Promise<string> {
  const relativePath = kind === "file" ? repExt(targetPath, ".md") : targetPath;
  return resInRoot(root, relativePath);
}

/**
 * Creates a unique temporary path alongside a target.
 * @param targetPath The path whose directory will contain the temporary file.
 * @param suffix The suffix to append to the temporary filename.
 * @returns The temporary sibling path.
 * @environment Needs review. Observed imports: `.`, `node:crypto`.
 */
export function createSiblingTempPath(
  targetPath: string,
  suffix: string,
): string {
  return joinPath(
    getDirName(targetPath),
    `.${getBaseName(targetPath)}.${randomUUID()}.${suffix}`,
  );
}
