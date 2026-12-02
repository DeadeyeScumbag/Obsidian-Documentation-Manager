import { SOURCE_FILE_EXTENSIONS } from "../constants";
import { getDirName, getBaseName } from "../paths/mutations";
import { FileName } from "../watcher.types";

export function getDocumentName(markdownPath: string): string {
  const fileName = getBaseName(markdownPath, ".md");
  return fileName === "index"
    ? getBaseName(getDirName(markdownPath))
    : fileName;
}

export function isSrcFileType(fileName: string): fileName is FileName {
  return SOURCE_FILE_EXTENSIONS.entries().some(([, extension]) =>
    fileName.endsWith(extension),
  );
}
