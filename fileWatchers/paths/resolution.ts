import path from "node:path";
import { assertNoSymlinksInPath, isOutsideRoot, repExt } from "@Paths";
import { TargetType } from "../watcher.types";
import { getRealPath } from "../fileSystem/resolution";

export async function resolveInsideRoot(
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

  await assertNoSymlinksInPath(rootPath, normalizedRelative);
  return targetPath;
}

export async function resolvePath(
  root: string,
  targetPath: string,
  kind: TargetType,
): Promise<string> {
  const relativePath = kind === "file" ? repExt(targetPath, ".md") : targetPath;
  return resolveInsideRoot(root, relativePath);
}
