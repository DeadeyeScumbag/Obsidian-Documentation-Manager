#!/usr/bin/env node
import * as vscode from "vscode";
import chokidar, { type FSWatcher } from "chokidar";
import { initialize } from "./fileEvents";
import {
  isSuppressedWrite,
  queueFileEvent,
  scheduleCleanup,
  shutdownScheduling,
} from "./scheduling";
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
import { getBaseName, getRelPath, toRelPath, pathSep } from "./paths";

let isInitialScanComplete = false;

function isWatchedFile(filePath: string): boolean {
  return WATCHED_FILE_PATTERN.test(filePath);
}

function shouldIgnorePath(filePath: string): boolean {
  const relativePath = getRelPath(projectRoot, filePath);
  const segments = relativePath.split(pathSep);

  if (segments.some((segment) => IGNORED_DIRECTORIES.has(segment))) {
    return true;
  }

  const fileName = getBaseName(filePath);

  return (
    IGNORED_FILES.has(fileName) ||
    [...IGNORE_FILE_EXTENSIONS].some((extension) =>
      fileName.endsWith(extension),
    )
  );
}

function queueWatchedFile(
  filePath: string,
  stats: Parameters<typeof queueFileEvent>[1] | undefined,
  isInitialScanEvent = false,
): void {
  if (!stats || !isWatchedFile(filePath)) return;
  if (!isInitialScanEvent && isSuppressedWrite(filePath)) return;

  queueFileEvent(
    toRelPath(filePath),
    stats,
    isInitialScanEvent ? isInitialScanComplete : undefined,
  );
}

function registerWatcherListeners(fsWatcher: FSWatcher): void {
  fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (filePath, stats) => queueWatchedFile(filePath, stats, true))
    .on("unlink", (filePath) => {
      if (isWatchedFile(filePath)) {
        scheduleCleanup(toRelPath(filePath), "file");
      }
    })
    .on("addDir", (dirPath, stats) => {
      if (stats) queueFileEvent(toRelPath(dirPath), stats);
    })
    .on("unlinkDir", (dirPath) => {
      scheduleCleanup(toRelPath(dirPath), "directory");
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
