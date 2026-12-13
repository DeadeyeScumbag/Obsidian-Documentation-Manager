import path from "node:path";
import * as vscode from "vscode";
import YAML from "yaml";
import { docRoot, projectRoot, srcRoots } from "../config";
import {
  shouldIgnorePath,
  walkWatchedFiles,
} from "../fileSync/fileWatchers";
import { fsStat, readFile, remove } from "../fileSync/fileSystem";
import { getDocRelativePath, isInsideRoot, repExt } from "../fileSync/paths";

/**
 * Remove generated documents whose linked source is now ignored.
 * @returns A promise that resolves when cleanup is complete.
 * @environment Needs review. Observed imports: `../config`, `../fileSync/fileWatchers`, `node:path`, `../fileSync/paths`, `vscode`, `../fileSync/fileSystem`, `yaml`.
 */
export async function removeIgnoredDoc(): Promise<void> {
  const root = docRoot;
  const workspace = projectRoot;
  const roots = [...srcRoots];
  const activeDocs = new Set<string>();
  for (const sourceRoot of roots) {
    for await (const source of walkWatchedFiles(sourceRoot)) {
      activeDocs.add(
        path.resolve(root, repExt(getDocRelativePath(source), ".md")),
      );
    }
  }

  const files = await vscode.workspace.findFiles(
    new vscode.RelativePattern(vscode.Uri.file(root), "**/*.md"),
    null,
  );
  for (const file of files) {
    const mdPath = path.resolve(file.fsPath);
    if (!isInsideRoot(root, mdPath) || activeDocs.has(mdPath))
      continue;
    const content = await readFile(mdPath, "utf8");
    const frontMatter = /^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(
      content,
    );
    if (!frontMatter) continue;
    const yaml = YAML.parseDocument(frontMatter[1]);
    if (yaml.errors.length) continue;
    const fileName = yaml.get("fileName");
    if (typeof fileName !== "string") continue;
    const link = /^\[[^\]]+\]\((vscode:\/\/file\/[^)\r\n]+)\)$/.exec(fileName);
    if (!link) continue;
    const uri = vscode.Uri.parse(link[1]);
    if (
      uri.scheme !== "vscode" ||
      uri.authority !== "file" ||
      uri.query ||
      uri.fragment
    )
      continue;
    const sourcePath = path.resolve(
      uri.with({ scheme: "file", authority: "" }).fsPath,
    );
    if (
      !roots.some((sourceRoot) => isInsideRoot(sourceRoot, sourcePath)) ||
      !shouldIgnorePath(sourcePath) ||
      path.resolve(root, repExt(getDocRelativePath(sourcePath), ".md")) !==
        mdPath ||
      !(await fsStat(sourcePath))?.isFile()
    )
      continue;
    if (
      root !== docRoot ||
      workspace !== projectRoot ||
      roots.length !== srcRoots.length ||
      roots.some((sourceRoot, i) => sourceRoot !== srcRoots[i])
    )
      throw new Error(
        "Source configuration changed during ignored documentation cleanup.",
      );
    if (
      vscode.workspace.textDocuments.some(
        (doc) =>
          doc.uri.scheme === "file" &&
          path.resolve(doc.uri.fsPath) === mdPath &&
          doc.isDirty,
      )
    )
      throw new Error(
        `Save the documentation file before removing it: ${mdPath}`,
      );
    if (
      !shouldIgnorePath(sourcePath) ||
      (await readFile(mdPath, "utf8")) !== content
    )
      throw new Error(
        `Documentation or ignore settings changed during cleanup: ${mdPath}`,
      );
    await remove(root, path.relative(root, mdPath), "file");
  }
}
