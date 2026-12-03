#!/usr/bin/env node
import * as vscode from "vscode";
import chokidar, { type FSWatcher } from "chokidar";
import {
  projectRoot,
  srcRoots,
  WRITE_POLL_INTERVAL_MS,
  WRITE_STABILITY_MS,
} from "@Config";
import { getRelPath, toRelPath } from "@Paths";
import { isWatchedFile, shouldIgnorePath } from "@FileWatchers";
import {
  queueFileEvent,
  queueWatchedFile,
  shutdownScheduling,
  initialize,
  scheduleCleanup,
} from "@Scheduling";

export let isInitialScanComplete = false;

export function registerWatcherListeners(fsWatcher: FSWatcher): void {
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
