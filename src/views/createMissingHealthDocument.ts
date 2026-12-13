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
import { matchesDocumentPair } from "./documentPair";
import { matchesDocumentSnapshot } from "./documentSnapshot";

/**
 * Creates a missing paired document without modifying its source file.
 * @param sourcePath The path to the source file for which documentation is being created.
 * @param markdownPath The path to the Markdown documentation file to be created.
 * @param verifyReport A callback function to verify the current health report before proceeding.
 * @returns A promise that resolves to `true` if the documentation was created, otherwise `false`.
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
      if (!matchesDocumentPair(pair, sourcePath, markdownPath))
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
    const snapshot = { document, version, content };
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
        !matchesDocumentSnapshot(snapshot) ||
        (await fs.readFile(sourcePath, "utf8")) !== content ||
        !matchesDocumentSnapshot(snapshot)
      )
        throw new Error(
          "The source changed. Save it and refresh the health report.",
        );
      await verifyPair();
      if (
        !matchesDocumentSnapshot(snapshot) ||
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
