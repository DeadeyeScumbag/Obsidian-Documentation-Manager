import type { DocumentPair } from "./documentActions";

/**
 * Checks if the given document pair matches the specified source and markdown paths.
 * @param pair The document pair to check against the specified paths.
 * @param sourcePath The path to the source document.
 * @param markdownPath The path to the corresponding markdown document.
 * @returns `true` if the document pair matches the specified paths, otherwise `false`.
 * @environment Needs review. Observed imports: none.
 */
export function matchesDocPair(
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
