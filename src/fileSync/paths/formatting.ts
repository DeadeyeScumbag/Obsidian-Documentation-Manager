import path from "node:path";

/**
 * Converts native path separators to forward slashes.
 * @param filePath The path to convert.
 * @returns The path with forward-slash separators.
 * @environment
 */
export function toPosixPath(filePath: string): string {
  return filePath.split(path.sep).join("/");
}
