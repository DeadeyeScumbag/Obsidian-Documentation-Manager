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
import { mapVaultFiles, VAULT_READ_BATCH_SIZE } from "../fileSync/markdown/vaultReads";
import { getFenceMarker, updateFence } from "../fileSync/markdown/primitives/codeFence";
import type { MarkdownFence } from "../fileSync/markdown/primitives/codeFence";

/**
 * Maps a file-backed source document to its paired Markdown path.
 * @param doc The source document.
 * @returns The paired Markdown path, or undefined if the document is outside the project.
 * @environment Needs review. Observed imports: `../fileSync/paths`, `../config`.
 */
export function getPairedMarkdownPath(
  doc: vscode.TextDocument,
): string | undefined {
  if (doc.uri.scheme !== "file") return undefined;

  const relativePath = getRelPath(projectRoot, doc.uri.fsPath);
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

function* markdownLines(markdown: string): Generator<string> {
  let start = 0;
  while (start <= markdown.length) {
    const newline = markdown.indexOf("\n", start);
    const end = newline === -1 ? markdown.length : newline;
    yield markdown.slice(
      start,
      newline !== -1 && markdown[end - 1] === "\r" ? end - 1 : end,
    );
    if (newline === -1) break;
    start = newline + 1;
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
  for (const line of markdownLines(markdown)) {
    const match = TASK_CHECKBOX_REGEX.exec(line);
    if (match) {
      total++;
      if (match[1].toLowerCase() === "x") checked++;
    }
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
 * Removes all To Do checklist lines when every todo is completed.
 * @param markdown The Markdown content to inspect.
 * @returns The Markdown with completed todo lines removed, if all todos were complete.
 * @environment Needs review. Observed imports: `../config`.
 */
export function removeCompletedTodoTasks(markdown: string): string {
  const tasks = getCompletionTasks(markdown).filter((task) =>
    task.headings.some((heading) => /^to\s*do$/i.test(heading.label)),
  );
  if (!tasks.length || !tasks.every((task) => task.checked)) return markdown;
  const completedLines = new Set(tasks.map((task) => task.line));
  const lineEnding = markdown.match(/\r\n|\n|\r/)?.[0] ?? "\n";
  return markdown
    .split(/\r\n|\n|\r/)
    .filter((_source, index) => !completedLines.has(index))
    .join(lineEnding);
}

/**
 * Extracts task checkboxes and their surrounding heading hierarchy.
 * @param markdown The Markdown content to inspect.
 * @returns The task entries with source lines and heading context.
 * @environment Needs review. Observed imports: `../config`.
 */
export function getCompletionTasks(markdown: string): CompletionTask[] {
  const tasks: CompletionTask[] = [];
  const headings: CompletionHeading[] = [];
  const initialLines = markdownLines(markdown);
  let frontmatter = false;
  if (initialLines.next().value?.trim() === "---") {
    for (const source of initialLines) {
      if (/^(?:---|\.\.\.)\s*$/.test(source)) {
        frontmatter = true;
        break;
      }
    }
  }
  let fence: MarkdownFence | undefined;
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
  let line = 0;
  let previous = "";
  for (const source of markdownLines(markdown)) {
    if (frontmatter) {
      if (line > 0 && /^(?:---|\.\.\.)\s*$/.test(source)) frontmatter = false;
    } else {
      const marker = getFenceMarker(source);
      if (!fence && (comment || source.trimStart().startsWith("<!--"))) {
        comment = !source.includes("-->");
      } else if (marker) {
        fence = updateFence(marker, fence);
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
          previous.trim() &&
          !/^ {0,3}(?:#{1,6}(?:[ \t]|$)|[-*+][ \t]|`{3,}|~{3,}|[-*_]{3,}[ \t]*$)/.test(
            previous,
          )
        ) {
          addHeading({
            line: line - 1,
            level: setext[1][0] === "=" ? 1 : 2,
            label: previous.trim(),
          });
        }
      }
    }
    const match = TASK_CHECKBOX_REGEX.exec(source);
    if (match) {
      tasks.push({
        line,
        source,
        label: source.slice(match[0].length),
        checked: match[1].toLowerCase() === "x",
        headings: [...headings],
      });
    }
    previous = source;
    line++;
  }
  return tasks;
}

/**
 * Finds the documentation root corresponding to a source file.
 * @param sourcePath The source file path.
 * @returns The documentation root, or undefined if no source root matches.
 * @environment Needs review. Observed imports: `../config`, `../fileSync/paths`.
 */
export function getDocRootForSourceFile(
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
  private checked = 0;
  private total = 0;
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
    const pending: string[] = [];
    const readPending = async () => {
      const results = await mapVaultFiles(pending, readCompletionStats);
      for (const [index, stats] of results.entries())
        if (stats) entries.set(pending[index], stats);
      pending.length = 0;
    };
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
          pending.push(entryPath);
          if (pending.length === VAULT_READ_BATCH_SIZE) await readPending();
        }
      }
    }
    if (pending.length) await readPending();
    this.entries = entries;
    this.checked = 0;
    this.total = 0;
    for (const stats of entries.values()) {
      this.checked += stats.checked;
      this.total += stats.total;
    }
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
      if (!this.entries.has(target)) {
        for (const file of this.entries.keys()) {
          if (file !== target && isInsideRoot(target, file))
            this.setEntry(file);
        }
      }
      if (stat.isFile() && target.toLowerCase().endsWith(".md")) {
        const stats = await readCompletionStats(target);
        this.setEntry(target, stats);
      } else {
        this.setEntry(target);
      }
    } catch (error) {
      if (!isMissingFileError(error)) {
        this.loaded = false;
        throw error;
      }
      if (this.entries.has(target)) this.setEntry(target);
      else
        for (const file of this.entries.keys()) {
          if (isInsideRoot(target, file)) this.setEntry(file);
        }
    }
    return this.summary();
  }

  private setEntry(
    file: string,
    stats?: { checked: number; total: number },
  ): void {
    const previous = this.entries.get(file);
    if (previous) {
      this.checked -= previous.checked;
      this.total -= previous.total;
    }
    if (stats) {
      this.entries.set(file, stats);
      this.checked += stats.checked;
      this.total += stats.total;
    } else this.entries.delete(file);
  }

  /**
   * Aggregates completion statistics for cached documents.
   * @returns The checked and total task counts and completion percentage.
   */
  private summary(): { checked: number; total: number; percent: number } {
    return {
      checked: this.checked,
      total: this.total,
      percent: this.total ? Math.round((this.checked / this.total) * 100) : 0,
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
