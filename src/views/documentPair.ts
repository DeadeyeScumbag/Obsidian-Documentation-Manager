import type { DocumentPair } from "./documentActions";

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
