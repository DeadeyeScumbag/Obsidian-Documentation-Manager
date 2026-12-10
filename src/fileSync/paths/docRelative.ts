import path from "node:path";
import { SOURCE_DIRECTORY_NAMES } from "./constants";

/**
 * Maps a source path to its documentation path using the most specific source root.
 * @param sourcePath The source path to map.
 * @param projectRoot The project root used to resolve relative paths.
 * @param sourceRoots The absolute source roots to consider.
 * @returns The path relative to the documentation root, without changing its extension.
 * @environment Needs review. Observed imports: `node:path`, `./constants`.
 */
export function mapSourcePathToDocumentationPath(
  sourcePath: string,
  projectRoot: string,
  sourceRoots: string[],
): string {
  const absolutePath = path.resolve(projectRoot, sourcePath);
  const matchingRoot = [...sourceRoots]
    .filter((root) => isPathInside(root, absolutePath))
    .sort((a, b) => b.length - a.length)[0];

  if (!matchingRoot) return path.relative(projectRoot, absolutePath);
  if (matchingRoot === absolutePath && path.extname(matchingRoot)) {
    return path.relative(projectRoot, absolutePath);
  }

  const rootRelativePath = path.relative(projectRoot, matchingRoot);
  const rootSegments = rootRelativePath.split(path.sep).filter(Boolean);
  const rootName = rootSegments.at(-1)?.toLowerCase();
  const documentationPrefix =
    rootName && SOURCE_DIRECTORY_NAMES.has(rootName) && rootSegments.length > 1
      ? rootSegments.slice(0, -1).join(path.sep)
      : rootRelativePath;
  const fileRelativePath = path.relative(matchingRoot, absolutePath);

  return path.join(documentationPrefix, fileRelativePath);
}

/**
 * Updates source roots contained in a renamed directory.
 * @param sourceRoots The configured source roots.
 * @param projectRoot The project root used to resolve source roots.
 * @param oldDirectory The directory's previous path.
 * @param newDirectory The directory's new path.
 * @returns The source roots with affected paths remapped.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function remapSourceRootsForDirectoryRename(
  sourceRoots: string[],
  projectRoot: string,
  oldDirectory: string,
  newDirectory: string,
): string[] {
  const oldAbsoluteDirectory = path.resolve(oldDirectory);
  const newAbsoluteDirectory = path.resolve(newDirectory);

  return sourceRoots.map((root) => {
    const absoluteRoot = path.resolve(projectRoot, root);
    if (!isPathInside(oldAbsoluteDirectory, absoluteRoot)) return root;

    const relativeRoot = path.relative(oldAbsoluteDirectory, absoluteRoot);
    return path
      .relative(projectRoot, path.resolve(newAbsoluteDirectory, relativeRoot))
      .split(path.sep)
      .join("/");
  });
}

/**
 * Checks whether a path is equal to or inside a root.
 * @param root The root path.
 * @param target The target path.
 * @returns Whether the target is inside the root.
 */
function isPathInside(root: string, target: string): boolean {
  const relativePath = path.relative(root, target);
  return (
    relativePath === "" ||
    (relativePath !== ".." &&
      !relativePath.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relativePath))
  );
}
