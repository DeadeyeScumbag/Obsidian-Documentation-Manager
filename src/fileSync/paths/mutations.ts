import path from "node:path";
import { projectRoot, srcRoots } from "../../config";
import { isOutsideRoot } from ".";
import { mapSourcePathToDocumentationPath } from "./docRelative";

/**
 * Maps a source path to its documentation-relative path using the current roots.
 * @param sourcePath The source path to map.
 * @returns The documentation-relative path.
 * @environment Needs review. Observed imports: `./docRelative`, `../../config`.
 */
export function getDocRelativePath(sourcePath: string): string {
  return mapSourcePathToDocumentationPath(sourcePath, projectRoot, srcRoots);
}

/**
 * Converts a path to a validated project-relative path.
 * @param targetPath The absolute or project-relative target path.
 * @returns The path relative to the project root.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function toRelPath(targetPath: string): string {
  return normalizePath(projectRoot, targetPath);
}

/**
 * Resolves a target relative to a root and rejects paths outside it.
 * @param root The root directory.
 * @param target The absolute or root-relative target.
 * @returns The target path relative to the root.
 * @environment Needs review. Observed imports: `node:path`, `.`.
 */
export function normalizePath(root: string, target: string): string {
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

/**
 * Normalizes an extension to lowercase with a leading period.
 * @param value The extension to normalize.
 * @returns The normalized extension, or an empty string for blank input.
 * @environment
 */
export function normalizeExtension(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "";
  return trimmed.startsWith(".") ? trimmed : `.${trimmed}`;
}

/**
 * Normalizes extensions and removes blank entries.
 * @param values The extensions to normalize.
 * @returns The nonempty normalized extensions.
 * @environment
 */
export const normalizeExtensions = (values: string[]): string[] =>
  values.map(normalizeExtension).filter(Boolean);

/**
 * Converts native path separators to forward slashes.
 * @param filePath The path to convert.
 * @returns The path with forward-slash separators.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function toPosixPath(filePath: string): string {
  return filePath.split(path.sep).join("/");
}

/**
 * Replaces the final extension of a path if it has one.
 * @param filePath The path whose extension should be replaced.
 * @param newExt The replacement extension, with or without a leading period.
 * @returns The updated path, or the original path if it has no extension.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function repExt(filePath: string, newExt: string): string {
  const currentExt = path.extname(filePath);
  if (!currentExt) return filePath;

  const formattedExt = newExt.startsWith(".") ? newExt : `.${newExt}`;
  return `${filePath.slice(0, -currentExt.length)}${formattedExt}`;
}

/**
 * Gets the final component of a path.
 * @param filePath The path to inspect.
 * @param suffix An optional suffix to remove from the basename.
 * @returns The basename.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function getBaseName(filePath: string, suffix?: string): string {
  return path.basename(filePath, suffix);
}

/**
 * Computes a path relative to a root.
 * @param root The starting directory.
 * @param filePath The target path.
 * @returns The relative path.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function getRelPath(root: string, filePath: string): string {
  return path.relative(root, filePath);
}

/**
 * Gets the directory portion of a path.
 * @param target The path to inspect.
 * @returns The directory path.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function getDirName(target: string): string {
  return path.dirname(target);
}

/**
 * Gets the final extension of a filename.
 * @param fileName The filename or path to inspect.
 * @returns The extension including its leading period, or an empty string.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function getExt(fileName: string): string {
  return path.extname(fileName);
}

/**
 * Resolves path segments to an absolute path.
 * @param targets The path segments to resolve.
 * @returns The resolved absolute path.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function getAbsPath(...targets: string[]): string {
  return path.resolve(...targets);
}

/**
 * Joins and normalizes path segments.
 * @param targets The path segments to join.
 * @returns The joined path.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function joinPath(...targets: string[]): string {
  return path.join(...targets);
}
