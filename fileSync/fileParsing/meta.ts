import { getDirName, getBaseName } from "@Paths";

export function getDocumentName(markdownPath: string): string {
  const fileName = getBaseName(markdownPath, ".md");
  return fileName === "index"
    ? getBaseName(getDirName(markdownPath))
    : fileName;
}
