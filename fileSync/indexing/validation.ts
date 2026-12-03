import { pathSep } from "@Paths";

export const isPathInSubtree = (targetPath: string, rootDir: string) =>
  targetPath === rootDir || targetPath.startsWith(rootDir + pathSep);
