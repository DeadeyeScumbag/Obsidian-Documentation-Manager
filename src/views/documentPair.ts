import type { DocumentPair } from "./documentActions";

/**
 *
 * @param pair
 * @param sourcePath
 * @param markdownPath
 * @returns
 * @environment
 */
export function matchesDocumentPair(
  pair: DocumentPair | undefined,
  sourcePath: string,
  markdownPath: string,
): boolean {
  return (
    !!pair &&
    pair.sourcePath === sourcePath &&
    pair.markdownPath === markdownPath
  );
}
