import { SOURCE_FILE_EXTENSIONS } from "@Config";
import { getBaseName, isSrcFileType } from "@Paths";
import { MDSrcLink } from "@Types";

export function mdLink(content: string, targetPath: string): string {
  return `[${content}](${targetPath})`;
}

export function mdSrcLink(filePath: string): MDSrcLink {
  const fileName = getBaseName(filePath);

  if (!isSrcFileType(fileName)) {
    throw new Error(
      `Expected a ${SOURCE_FILE_EXTENSIONS.keys()} file: ${fileName}`,
    );
  }

  return `[${fileName}](vscode:${filePath})`;
}

export function mdHtmlLink(content: string, href: string): string {
  return `<a href="${href}">${content}</a>`;
}
