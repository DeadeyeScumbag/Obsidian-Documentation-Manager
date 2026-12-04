import * as vscode from "vscode";
import {
  codeLensChangeEmitter,
  docRoot,
  projectRoot,
  TASK_CHECKBOX_REGEX,
} from "@Config";
import { getRelPath, repExt, isAbsolute, joinPath } from "@Paths";
import { readFile } from "@FileSystem";

export function getPairedMarkdownPath(
  document: vscode.TextDocument,
): string | undefined {
  if (document.uri.scheme !== "file") return undefined;

  const relativePath = getRelPath(projectRoot, document.uri.fsPath);
  if (
    !relativePath ||
    relativePath.startsWith("..") ||
    isAbsolute(relativePath)
  ) {
    return undefined;
  }

  return joinPath(docRoot, repExt(relativePath, ".md"));
}

export async function readCompletionStats(
  markdownPath: string,
): Promise<{ checked: number; total: number; percent: number } | undefined> {
  try {
    const markdown = await readFile(markdownPath, "utf8");
    let checked = 0;
    let total = 0;

    for (const line of markdown.split(/\r?\n/)) {
      const match = TASK_CHECKBOX_REGEX.exec(line);
      if (!match) continue;

      total++;
      if (match[1].toLowerCase() === "x") checked++;
    }

    const percent = total === 0 ? 0 : Math.round((checked / total) * 100);
    return { checked, total, percent };
  } catch {
    return undefined;
  }
}

export function refreshHeaderCodeLenses(): void {
  codeLensChangeEmitter.fire();
}
