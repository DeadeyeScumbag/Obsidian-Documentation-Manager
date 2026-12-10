import * as vscode from "vscode";
import fs from "node:fs/promises";
import {
  codeLensChangeEmitter,
  docRoot,
  projectRoot,
  srcRoots,
  templateRoot,
  TASK_CHECKBOX_REGEX,
} from "../config";
import {
  getDocRelativePath,
  getDirName,
  getRelPath,
  repExt,
  isAbsolute,
  isInsideRoot,
  joinPath,
} from "../fileSync/paths";
import { isMissingFileError } from "../fileSync/errorHandling";
import { readFile } from "../fileSync/fileSystem";

/**
 * Maps a file-backed source document to its paired Markdown path.
 * @param document The source document.
 * @returns The paired Markdown path, or undefined if the document is outside the project.
 * @environment Needs review. Observed imports: `../fileSync/paths`, `../config`.
 */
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

  return joinPath(docRoot, repExt(getDocRelativePath(relativePath), ".md"));
}

/**
 * Reads task completion statistics from a Markdown file.
 * @param markdownPath The Markdown file path.
 * @returns The completion statistics, or undefined if the file is missing.
 * @environment Needs review. Observed imports: `../fileSync/fileSystem`, `../fileSync/errorHandling`.
 */
export async function readCompletionStats(
  markdownPath: string,
): Promise<{ checked: number; total: number; percent: number } | undefined> {
  try {
    const markdown = await readFile(markdownPath, "utf8");
    return countCompletionStats(markdown);
  } catch (error) {
    if (isMissingFileError(error)) return undefined;
    throw error;
  }
}

/**
 * Counts checked and total task checkboxes in Markdown.
 * @param markdown The Markdown content to inspect.
 * @returns The checked count, total count, and rounded completion percentage.
 * @environment Needs review. Observed imports: `../config`.
 */
export function countCompletionStats(markdown: string): {
  checked: number;
  total: number;
  percent: number;
} {
  let checked = 0;
  let total = 0;
  for (const line of markdown.split(/\r?\n/)) {
    const match = TASK_CHECKBOX_REGEX.exec(line);
    if (!match) continue;
    total++;
    if (match[1].toLowerCase() === "x") checked++;
  }
  return {
    checked,
    total,
    percent: total ? Math.round((checked / total) * 100) : 0,
  };
}

export interface CompletionTask {
  line: number;
  source: string;
  label: string;
  checked: boolean;
  headings: CompletionHeading[];
}

export interface CompletionHeading {
  line: number;
  level: number;
  label: string;
}

/**
 * Extracts task checkboxes and their surrounding heading hierarchy.
 * @param markdown The Markdown content to inspect.
 * @returns The task entries with source lines and heading context.
 * @environment Needs review. Observed imports: `../config`.
 */
export function getCompletionTasks(markdown: string): CompletionTask[] {
  const tasks: CompletionTask[] = [];
  const lines = markdown.split(/\r?\n/);
  const headings: CompletionHeading[] = [];
  let frontmatter =
    lines[0]?.trim() === "---" &&
    lines.some(
      (source, line) => line > 0 && /^(?:---|\.\.\.)\s*$/.test(source),
    );
  let fence: { character: string; length: number } | undefined;
  let comment = false;
  const addHeading = (heading: CompletionHeading) => {
    while (
      headings.length &&
      headings[headings.length - 1].level >= heading.level
    ) {
      headings.pop();
    }
    headings.push(heading);
  };
  for (const [line, source] of lines.entries()) {
    if (frontmatter) {
      if (line > 0 && /^(?:---|\.\.\.)\s*$/.test(source)) frontmatter = false;
    } else {
      const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(source);
      if (!fence && (comment || source.trimStart().startsWith("<!--"))) {
        comment = !source.includes("-->");
      } else if (marker) {
        if (!fence) {
          fence = { character: marker[1][0], length: marker[1].length };
        } else if (
          marker[1][0] === fence.character &&
          marker[1].length >= fence.length &&
          !marker[2].trim()
        ) {
          fence = undefined;
        }
      } else if (!fence) {
        const heading = /^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec(source);
        const setext = /^ {0,3}(=+|-+)\s*$/.exec(source);
        if (heading) {
          addHeading({
            line,
            level: heading[1].length,
            label: (heading[2] ?? "").replace(/[ \t]+#+[ \t]*$/, "").trim(),
          });
        } else if (
          setext &&
          line > 0 &&
          lines[line - 1].trim() &&
          !/^ {0,3}(?:#{1,6}(?:[ \t]|$)|[-*+][ \t]|`{3,}|~{3,}|[-*_]{3,}[ \t]*$)/.test(
            lines[line - 1],
          )
        ) {
          addHeading({
            line: line - 1,
            level: setext[1][0] === "=" ? 1 : 2,
            label: lines[line - 1].trim(),
          });
        }
      }
    }
    const match = TASK_CHECKBOX_REGEX.exec(source);
    if (!match) continue;
    tasks.push({
      line,
      source,
      label: source.slice(match[0].length),
      checked: match[1].toLowerCase() === "x",
      headings: [...headings],
    });
  }
  return tasks;
}

/**
 * Finds the documentation root corresponding to a source file.
 * @param sourcePath The source file path.
 * @returns The documentation root, or undefined if no source root matches.
 * @environment Needs review. Observed imports: `../config`, `../fileSync/paths`.
 */
export function getDocumentationRootForSourceFile(
  sourcePath: string,
): string | undefined {
  const sourceRoot = [...srcRoots]
    .filter((root) => isInsideRoot(root, sourcePath))
    .sort((a, b) => b.length - a.length)[0];
  return sourceRoot
    ? sourceRoot === sourcePath
      ? docRoot
      : joinPath(docRoot, getDocRelativePath(sourceRoot))
    : undefined;
}

export class RootCompletionCache {
  private entries = new Map<string, { checked: number; total: number }>();
  private loaded = false;

  constructor(private readonly root: string) {}

  /**
   * Scans the root and replaces cached completion statistics.
   * @returns The aggregate completion statistics.
   * @environment Needs review. Observed imports: `node:fs/promises`, `../fileSync/paths`, `../config`.
   */
  async load(): Promise<{ checked: number; total: number; percent: number }> {
    this.loaded = false;
    const entries = new Map<string, { checked: number; total: number }>();
    const directories = [this.root];
    while (directories.length) {
      const directory = directories.pop()!;
      for (const entry of await fs.readdir(directory, {
        withFileTypes: true,
      })) {
        const entryPath = joinPath(directory, entry.name);
        if (isInsideRoot(templateRoot, entryPath)) continue;
        if (entry.isDirectory()) {
          directories.push(entryPath);
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
          const stats = await readCompletionStats(entryPath);
          if (stats) entries.set(entryPath, stats);
        }
      }
    }
    this.entries = entries;
    this.loaded = true;
    return this.summary();
  }

  /**
   * Refreshes cached statistics after a file or directory changes.
   * @param target The changed path.
   * @returns The updated aggregate completion statistics.
   * @environment Needs review. Observed imports: `../fileSync/paths`, `../config`, `node:fs/promises`, `../fileSync/errorHandling`.
   */
  async refresh(
    target: string,
  ): Promise<{ checked: number; total: number; percent: number }> {
    if (isInsideRoot(templateRoot, target)) return this.summary();
    if (!this.loaded || isInsideRoot(target, this.root)) return this.load();
    try {
      for (
        let parent = getDirName(target);
        parent !== this.root && isInsideRoot(this.root, parent);
        parent = getDirName(parent)
      ) {
        try {
          if (!(await fs.lstat(parent)).isDirectory()) return this.load();
        } catch (error) {
          if (isMissingFileError(error)) return this.load();
          throw error;
        }
      }
      const stat = await fs.lstat(target);
      if (stat.isDirectory()) return this.load();
      for (const file of this.entries.keys()) {
        if (file !== target && isInsideRoot(target, file))
          this.entries.delete(file);
      }
      if (stat.isFile() && target.toLowerCase().endsWith(".md")) {
        const stats = await readCompletionStats(target);
        if (stats) this.entries.set(target, stats);
        else this.entries.delete(target);
      } else {
        this.entries.delete(target);
      }
    } catch (error) {
      if (!isMissingFileError(error)) {
        this.loaded = false;
        throw error;
      }
      for (const file of this.entries.keys()) {
        if (isInsideRoot(target, file)) this.entries.delete(file);
      }
    }
    return this.summary();
  }

  /**
   * Aggregates completion statistics for cached documents.
   * @returns The checked and total task counts and completion percentage.
   */
  private summary(): { checked: number; total: number; percent: number } {
    let checked = 0;
    let total = 0;
    for (const stats of this.entries.values()) {
      checked += stats.checked;
      total += stats.total;
    }
    return {
      checked,
      total,
      percent: total ? Math.round((checked / total) * 100) : 0,
    };
  }
}

/**
 * Notifies listeners that header CodeLenses should be refreshed.
 * @environment Needs review. Observed imports: `../config`.
 */
export function refreshHeaderCodeLenses(): void {
  codeLensChangeEmitter.fire();
}
