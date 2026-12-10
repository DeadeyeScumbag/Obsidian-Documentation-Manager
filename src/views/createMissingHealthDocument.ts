import fs from "node:fs/promises";
import path from "node:path";
import * as vscode from "vscode";
import { docRoot } from "../config";
import { isMissingFileError } from "../fileSync/errorHandling";
import {
  metaToPropTable,
  scaffoldNewDocumentation,
} from "../fileSync/markdown";
import { getDocRelativePath, repExt } from "../fileSync/paths";
import { queueFilesystemCheckpoint } from "../fileSync/scheduling";
import { parseFile } from "../fileSync/tsParsing";
import { getActiveDocumentPair } from "./documentActions";

/**
 * Creates a missing paired document without modifying its source file.
 * @param sourcePath
 * @param markdownPath
 * @param verifyReport
 * @returns
 * @environment Needs review. Observed imports: `../fileSync/scheduling`, `./documentActions`, `node:path`, `../config`, `../fileSync/paths`, `node:fs/promises`, `../fileSync/errorHandling`, `vscode`, `../fileSync/tsParsing`, `../fileSync/markdown`.
 */
export async function createMissingHealthDocument(
  sourcePath: string,
  markdownPath: string,
  verifyReport: () => void,
): Promise<boolean> {
  let created = false;
  await queueFilesystemCheckpoint(async () => {
    const verifyPair = async () => {
      const pair = await getActiveDocumentPair();
      if (
        !pair ||
        pair.sourcePath !== sourcePath ||
        pair.markdownPath !== markdownPath
      )
        throw new Error(
          "The active document changed. Refresh the health report.",
        );
      const expectedPath = path.resolve(
        docRoot,
        repExt(getDocRelativePath(sourcePath), ".md"),
      );
      if (expectedPath !== path.resolve(markdownPath))
        throw new Error(
          "The documentation path changed. Refresh the health report.",
        );
    };
    verifyReport();
    await verifyPair();
    try {
      const existing = await fs.lstat(markdownPath);
      if (!existing.isFile() || existing.isSymbolicLink())
        throw new Error("The documentation path is not a regular file.");
      await verifyPair();
      return;
    } catch (error) {
      if (!isMissingFileError(error)) throw error;
    }

    const document = await vscode.workspace.openTextDocument(
      vscode.Uri.file(sourcePath),
    );
    if (document.isDirty)
      throw new Error("Save the source file before generating documentation.");
    const version = document.version;
    const content = document.getText();
    const verifySource = async () => {
      await verifyPair();
      const openMarkdown = vscode.workspace.textDocuments.find(
        (item) =>
          item.uri.scheme === "file" && item.uri.fsPath === markdownPath,
      );
      if (openMarkdown?.isDirty)
        throw new Error(
          "Save or close the changed Markdown document before generating documentation.",
        );
      const stat = await fs.lstat(sourcePath);
      if (!stat.isFile() || stat.isSymbolicLink())
        throw new Error("The source file is not a regular file.");
      if (
        document.isDirty ||
        document.version !== version ||
        document.getText() !== content ||
        (await fs.readFile(sourcePath, "utf8")) !== content ||
        document.isDirty ||
        document.version !== version ||
        document.getText() !== content
      )
        throw new Error(
          "The source changed. Save it and refresh the health report.",
        );
      await verifyPair();
      if (
        document.isDirty ||
        document.version !== version ||
        document.getText() !== content ||
        vscode.workspace.textDocuments.some(
          (item) =>
            item.uri.scheme === "file" &&
            item.uri.fsPath === markdownPath &&
            item.isDirty,
        )
      )
        throw new Error(
          "The files changed. Save them and refresh the health report.",
        );
    };
    await verifySource();
    const metadata = parseFile(sourcePath);
    if (!metadata)
      throw new Error("Could not read the source file for documentation.");
    await verifySource();
    created = await scaffoldNewDocumentation(
      sourcePath,
      metadata.map(metaToPropTable),
      verifySource,
    );
    if (!created)
      throw new Error("Could not generate the paired documentation.");
  });
  return created;
}
