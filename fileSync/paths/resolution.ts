import path from "node:path";
import {
  noSymlinksInPath,
  isOutsideRoot,
  repExt,
  joinPath,
  getDirName,
  getBaseName,
} from "@Paths";
import { TargetType } from "@Types";
import { getRealPath } from "@FileSystem";
import { randomUUID } from "node:crypto";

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

export async function resPath(
  root: string,
  targetPath: string,
  kind: TargetType,
): Promise<string> {
  const relativePath = kind === "file" ? repExt(targetPath, ".md") : targetPath;
  return resInRoot(root, relativePath);
}

export function createSiblingTempPath(
  targetPath: string,
  suffix: string,
): string {
  return joinPath(
    getDirName(targetPath),
    `.${getBaseName(targetPath)}.${randomUUID()}.${suffix}`,
  );
}
