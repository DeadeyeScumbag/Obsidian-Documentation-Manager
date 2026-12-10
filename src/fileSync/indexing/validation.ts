import { pathSep } from "../paths";

/**
 * Checks whether a path is a subtree root or one of its descendants.
 * @param targetPath The path to check.
 * @param rootDir The subtree root.
 * @returns Whether the target is in the subtree.
 * @environment Needs review. Observed imports: `../paths`.
 */
export const isPathInSubtree = (targetPath: string, rootDir: string) =>
  targetPath === rootDir || targetPath.startsWith(rootDir + pathSep);
