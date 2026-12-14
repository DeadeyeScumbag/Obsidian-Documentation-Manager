import { Uri } from "vscode";
import { SOURCE_FILE_EXTENSIONS } from "../../../config";
import { getBaseName, isSrcFileType } from "../../paths";
import { MDSrcLink } from "../../../types";

/**
 * Formats a Markdown link.
 * @param content The link text.
 * @param targetPath The link destination.
 * @returns The Markdown link.
 * @environment node
 */
export function mdLink(content: string, targetPath: string): string {
  return `[${content}](${targetPath})`;
}

/**
 * Formats a VS Code link to a supported source file.
 * @param filePath The source file path.
 * @returns The Markdown link to the source file.
 * @environment Needs review. Observed imports: `../../paths`, `../../../config`, `vscode`.
 */
export function mdSrcLink(filePath: string): MDSrcLink {
  const fileName = getBaseName(filePath);

  if (!isSrcFileType(fileName)) {
    throw new Error(
      `Expected a ${SOURCE_FILE_EXTENSIONS.keys()} file: ${fileName}`,
    );
  }

  const uri = Uri.file(filePath)
    .with({ scheme: "vscode", authority: "file" })
    .toString() as `vscode://file${string}`;
  return `[${fileName}](${uri})`;
}

/**
 * Formats an HTML anchor.
 * @param content The anchor content.
 * @param href The link destination.
 * @returns The HTML anchor.
 * @environment node
 */
export function mdHtmlLink(content: string, href: string): string {
  return `<a href="${href}">${content}</a>`;
}
