import { getDirName, getBaseName } from "../paths";

/**
 * Gets a document's display name, using the parent directory for index files.
 * @param markdownPath The Markdown document path.
 * @returns The document display name.
 * @environment Needs review. Observed imports: `../paths`.
 */
export function getDocumentName(markdownPath: string): string {
  const fileName = getBaseName(markdownPath, ".md");
  return fileName === "index"
    ? getBaseName(getDirName(markdownPath))
    : fileName;
}
