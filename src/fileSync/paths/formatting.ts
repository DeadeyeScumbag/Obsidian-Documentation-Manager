import path from "node:path";

/**
 * Converts native path separators to forward slashes.
 * @param filePath The path to convert.
 * @returns The path with forward-slash separators.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function toPosixPath(filePath: string): string {
  return filePath.split(path.sep).join("/");
}
