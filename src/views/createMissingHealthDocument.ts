import fs from "node:fs/promises";
import path from "node:path";
import * as vscode from "vscode";
import { docRoot } from "../config";
import { isMissingFileError } from "../fileSync/errorHandling";
import {
  metaToPropTable,
  scaffoldNewDoc,
} from "../fileSync/markdown";
import { getDocRelativePath, repExt } from "../fileSync/paths";
import { queueFilesystemCheckpoint } from "../fileSync/scheduling";
import { parseFile } from "../fileSync/tsParsing";
import { getActiveDocPair } from "./documentActions";
import type { DocumentPair } from "./documentActions";
import { matchesDocPair } from "./documentPair";
import { matchesDocSnapshot } from "./documentSnapshot";

/**
 * Creates a missing paired document without modifying its source file.
 * @param sourcePath The path to the source file for which documentation is being created.
 * @param mdPath The path to the Markdown documentation file to be created.
 * @param verifyReport A callback function to verify the current health report before proceeding.
 * @param resolvePair Resolves the active document pair.
 * @returns A promise that resolves to `true` if the documentation was created, otherwise `false`.
 * @environment Needs review. Observed imports: `../fileSync/scheduling`, `./documentActions`, `node:path`, `../config`, `../fileSync/paths`, `node:fs/promises`, `../fileSync/errorHandling`, `vscode`, `../fileSync/tsParsing`, `../fileSync/markdown`.
 */
export async function createMissingHealthDoc(
  sourcePath: string,
  mdPath: string,
  verifyReport: () => void,
  resolvePair: () => Promise<DocumentPair | undefined> = getActiveDocPair,
): Promise<boolean> {
  let created = false;
  await queueFilesystemCheckpoint(async () => {
    const verifyPair = async () => {
      const pair = await resolvePair();
      if (!matchesDocPair(pair, sourcePath, mdPath))
        throw new Error(
          "The active document changed. Refresh the health report.",
        );
      const expectedPath = path.resolve(
        docRoot,
        repExt(getDocRelativePath(sourcePath), ".md"),
      );
      if (expectedPath !== path.resolve(mdPath))
        throw new Error(
          "The documentation path changed. Refresh the health report.",
        );
    };
    verifyReport();
    await verifyPair();
    try {
      const existing = await fs.lstat(mdPath);
      if (!existing.isFile() || existing.isSymbolicLink())
        throw new Error("The documentation path is not a regular file.");
      await verifyPair();
      return;
    } catch (error) {
      if (!isMissingFileError(error)) throw error;
    }

    const doc = await vscode.workspace.openTextDocument(
      vscode.Uri.file(sourcePath),
    );
    if (doc.isDirty)
      throw new Error("Save the source file before generating documentation.");
    const version = doc.version;
    const content = doc.getText();
    const snapshot = { document: doc, version, content };
    const verifySource = async () => {
      await verifyPair();
      const openMD = vscode.workspace.textDocuments.find(
        (item) =>
          item.uri.scheme === "file" && item.uri.fsPath === mdPath,
      );
      if (openMD?.isDirty)
        throw new Error(
          "Save or close the changed Markdown document before generating documentation.",
        );
      const stat = await fs.lstat(sourcePath);
      if (!stat.isFile() || stat.isSymbolicLink())
        throw new Error("The source file is not a regular file.");
      if (
        !matchesDocSnapshot(snapshot) ||
        (await fs.readFile(sourcePath, "utf8")) !== content ||
        !matchesDocSnapshot(snapshot)
      )
        throw new Error(
          "The source changed. Save it and refresh the health report.",
        );
      await verifyPair();
      if (
        !matchesDocSnapshot(snapshot) ||
        vscode.workspace.textDocuments.some(
          (item) =>
            item.uri.scheme === "file" &&
            item.uri.fsPath === mdPath &&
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
    created = await scaffoldNewDoc(
      sourcePath,
      metadata.map(metaToPropTable),
      verifySource,
    );
    if (!created)
      throw new Error("Could not generate the paired documentation.");
  });
  return created;
}
