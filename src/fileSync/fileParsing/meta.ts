import { getDirName, getBaseName } from "../paths";

/**
 * Gets a document's display name, using the parent directory for index files.
 * @param mdPath The Markdown document path.
 * @returns The document display name.
 * @environment
 */
export function getDocName(mdPath: string): string {
  const fileName = getBaseName(mdPath, ".md");
  return fileName === "index" ? getBaseName(getDirName(mdPath)) : fileName;
}
