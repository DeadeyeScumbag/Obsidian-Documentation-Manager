#!/usr/bin/env node
import * as vscode from "vscode";
import chokidar, { type FSWatcher } from "chokidar";
import path from "node:path";
import { initialize } from "./fileEvents";
import {
  isSuppressedWrite,
  queueFileEvent,
  scheduleCleanup,
  shutdownScheduling,
} from "./scheduling";
import { normalizeWatcherPath } from "./paths";
import {
  IGNORE_FILE_EXTENSIONS,
  IGNORED_DIRECTORIES,
  IGNORED_FILES,
  projectRoot,
  srcRoots,
  WATCHED_FILE_PATTERN,
  WRITE_POLL_INTERVAL_MS,
  WRITE_STABILITY_MS,
} from "./constants";

let isInitialScanComplete = false;

function isWatchedFile(filePath: string): boolean {
  return WATCHED_FILE_PATTERN.test(filePath);
}

function shouldIgnorePath(filePath: string): boolean {
  const relativePath = path.relative(projectRoot, filePath);
  const segments = relativePath.split(path.sep);

  if (segments.some((segment) => IGNORED_DIRECTORIES.has(segment))) {
    return true;
  }

  const fileName = path.basename(filePath);

  return (
    IGNORED_FILES.has(fileName) ||
    [...IGNORE_FILE_EXTENSIONS].some((extension) =>
      fileName.endsWith(extension),
    )
  );
}

function toRelativePath(targetPath: string): string {
  return normalizeWatcherPath(projectRoot, targetPath);
}

function queueWatchedFile(
  filePath: string,
  stats: Parameters<typeof queueFileEvent>[1] | undefined,
  isInitialScanEvent = false,
): void {
  if (!stats || !isWatchedFile(filePath)) return;
  if (!isInitialScanEvent && isSuppressedWrite(filePath)) return;

  queueFileEvent(
    toRelativePath(filePath),
    stats,
    isInitialScanEvent ? isInitialScanComplete : undefined,
  );
}

function registerWatcherListeners(fsWatcher: FSWatcher): void {
  fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      const watchedLabels = srcRoots
        .map((root) => `@/${path.relative(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (filePath, stats) => queueWatchedFile(filePath, stats, true))
    .on("unlink", (filePath) => {
      if (isWatchedFile(filePath)) {
        scheduleCleanup(toRelativePath(filePath), "file");
      }
    })
    .on("addDir", (dirPath, stats) => {
      if (stats) queueFileEvent(toRelativePath(dirPath), stats);
    })
    .on("unlinkDir", (dirPath) => {
      scheduleCleanup(toRelativePath(dirPath), "directory");
    })
    .on("change", (filePath, stats) => queueWatchedFile(filePath, stats))
    .on("error", (error) => {
      console.error("Watcher error:", error);
    });
}

export async function startSourceWatcher(
  context: vscode.ExtensionContext,
): Promise<void> {
  await initialize();

  const watcher = chokidar.watch(srcRoots, {
    ignoreInitial: false,
    atomic: false,
    awaitWriteFinish: {
      stabilityThreshold: WRITE_STABILITY_MS,
      pollInterval: WRITE_POLL_INTERVAL_MS,
    },
    ignored: shouldIgnorePath,
  });

  registerWatcherListeners(watcher);

  context.subscriptions.push(
    new vscode.Disposable(() => {
      void watcher.close().finally(shutdownScheduling);
    }),
  );
}
