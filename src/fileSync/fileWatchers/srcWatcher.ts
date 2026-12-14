import * as vscode from "vscode";
import chokidar, { type FSWatcher } from "chokidar";
import type { Stats } from "node:fs";
import { EventEmitter } from "node:events";
import {
  projectRoot,
  srcRoots,
  WRITE_POLL_INTERVAL_MS,
  WRITE_STABILITY_MS,
  detectSourceConfig,
  persistDetectedSourceExtensions,
  setDetectedSourceConfig,
} from "../../config";
import { getRelPath, toRelPath } from "../paths";
import { fsStat } from "../fileSystem";
import { WriteStability } from "./writeStability";
import {
  getFrameworkManifestPaths,
  invalidateFrameworkManifest,
} from "../../config/frameworks";
import { isWatchedFile, shouldIgnorePath } from ".";
import {
  queueFileEvent,
  queueWatchedFile,
  shutdownScheduling,
  initialize,
  scheduleCleanup,
  isSuppressedWrite,
} from "../scheduling";

export let isInitialScanComplete = false;
export type SourceWatcherStatus =
  | "stopped"
  | "starting"
  | "watching"
  | "paused"
  | "error";
let sourceWatcherStatus: SourceWatcherStatus = "stopped";
let sourceWatcherError: string | undefined;
const statusEvents = new EventEmitter();
let sourceWatcher: FSWatcher | undefined;
let watchedSourceRoots: string[] = [];
let watchedProjectRoot = "";
let watchedManifests = new Set<string>();
let clearPendingWrites: (() => void) | undefined;
type SourceEvent = {
  type: "add" | "change" | "unlink" | "addDir" | "unlinkDir";
  path: string;
  stats?: Stats;
};
type PausedEvent = { event: SourceEvent; root: string };
let paused = false;
let resuming = false;
const pausedEvents: PausedEvent[] = [];

/**
 * Processes a source or framework manifest watcher event.
 * @param event The watcher event.
 * @param expectedRoot The workspace root required during replay.
 * @param expectedWatcher The watcher required during replay.
 * @returns A promise that resolves after the event is dispatched.
 */
async function processSourceEvent(
  event: SourceEvent,
  expectedRoot?: string,
  expectedWatcher?: FSWatcher,
): Promise<void> {
  if (
    watchedManifests.has(event.path) &&
    (event.type === "add" || event.type === "change" || event.type === "unlink")
  ) {
    await vscode.commands.executeCommand("source-doc-watcher.syncAll");
    return;
  }
  switch (event.type) {
    case "add":
      if (!isWatchedFile(event.path)) await refreshSourceDetection();
      if (expectedRoot !== undefined && expectedRoot !== projectRoot) {
        throw new Error(
          `Switch back to ${expectedRoot} to resume its paused source changes.`,
        );
      }
      if (expectedWatcher && sourceWatcher !== expectedWatcher) {
        throw new Error("The source watcher stopped while resuming.");
      }
      queueWatchedFile(event.path, event.stats, true);
      break;
    case "change":
      if (event.stats && isWatchedFile(event.path)) {
        queueFileEvent(toRelPath(event.path), event.stats);
      }
      break;
    case "unlink":
      if (isWatchedFile(event.path))
        scheduleCleanup(toRelPath(event.path), "file");
      break;
    case "addDir":
      if (event.stats) queueFileEvent(toRelPath(event.path), event.stats);
      break;
    case "unlinkDir":
      scheduleCleanup(toRelPath(event.path), "directory");
      break;
  }
}

/**
 * Suppresses, queues, or dispatches a source watcher event.
 * @param event The watcher event.
 */
function receiveSourceEvent(event: SourceEvent): void {
  if (event.type === "change" && isSuppressedWrite(event.path)) return;
  if (watchedManifests.has(event.path)) invalidateFrameworkManifest(event.path);
  if (paused) {
    pausedEvents.push({ event, root: watchedProjectRoot });
    return;
  }
  void processSourceEvent(event).catch((error: unknown) => {
    console.error("Failed to process source watcher event:", error);
    if (watchedManifests.has(event.path)) {
      void vscode.window.showErrorMessage(
        "Failed to sync documentation after a framework manifest change.",
      );
    }
  });
}

/**
 * Pauses source event processing or replays queued events when resumed.
 * @param value Whether the watcher should be paused.
 * @returns A promise that resolves after the state change and any replay.
 * @environment Needs review. Observed imports: `../../config`, `../fileSystem`.
 */
export async function setSourceWatcherPaused(value: boolean): Promise<void> {
  if (
    !sourceWatcher ||
    (sourceWatcherStatus !== "watching" && sourceWatcherStatus !== "paused")
  ) {
    throw new Error("The source watcher is not available.");
  }
  if (resuming) throw new Error("The source watcher is already resuming.");
  if (value) {
    paused = true;
    updateSourceWatcherStatus("paused");
    return;
  }
  if (!paused) return;

  const watcher = sourceWatcher;
  resuming = true;
  let processed = 0;
  try {
    while (processed < pausedEvents.length) {
      const { event, root } = pausedEvents[processed];
      if (root !== projectRoot) {
        throw new Error(
          `Switch back to ${root} to resume its paused source changes.`,
        );
      }
      if (
        event.type === "add" ||
        event.type === "change" ||
        event.type === "addDir"
      ) {
        const stats = await fsStat(event.path);
        if (root !== projectRoot) {
          throw new Error(
            `Switch back to ${root} to resume its paused source changes.`,
          );
        }
        if (sourceWatcher !== watcher) {
          throw new Error("The source watcher stopped while resuming.");
        }
        const matchesType =
          event.type === "addDir" ? stats?.isDirectory() : stats?.isFile();
        if (stats && matchesType) {
          await processSourceEvent({ ...event, stats }, root, watcher);
        }
      } else {
        await processSourceEvent(event, root);
      }
      if (
        sourceWatcher !== watcher ||
        getSourceWatcherStatus().status === "error"
      ) {
        throw new Error("The source watcher stopped while resuming.");
      }
      processed++;
    }
    paused = false;
    updateSourceWatcherStatus("watching");
  } finally {
    pausedEvents.splice(0, processed);
    resuming = false;
  }
}

/**
 * Gets the current source watcher state.
 * @returns The status and optional error.
 * @environment
 */
export function getSourceWatcherStatus(): {
  status: SourceWatcherStatus;
  error?: string;
} {
  return { status: sourceWatcherStatus, error: sourceWatcherError };
}

/**
 * Subscribes to source watcher status changes.
 * @param listener Receives the updated status.
 * @returns A function that removes the listener.
 */
export function onDidChangeSourceWatcherStatus(
  listener: (status: ReturnType<typeof getSourceWatcherStatus>) => void,
): () => void {
  statusEvents.on("change", listener);
  return () => statusEvents.off("change", listener);
}

function updateSourceWatcherStatus(status: SourceWatcherStatus, error?: string): void {
  sourceWatcherStatus = status;
  sourceWatcherError = error;
  statusEvents.emit("change", getSourceWatcherStatus());
}

/**
 * Registers source watcher listeners and write-stability handling.
 * @param fsWatcher The filesystem watcher to attach to.
 * @returns A function that clears pending write timers.
 * @environment Needs review. Observed imports: `./writeStability`, `../../config`, `../paths`.
 */
export function registerWatcherListeners(fsWatcher: FSWatcher): () => void {
  const reportError = (error: unknown) => {
    updateSourceWatcherStatus("error", String(error));
    console.error("Watcher error:", error);
  };
  const writes = new WriteStability(
    (type, path, stats) => receiveSourceEvent({ type, path, stats }),
    reportError,
  );
  const queueWrite = (type: "add" | "change", path: string, stats?: Stats) => {
    if (!isInitialScanComplete) receiveSourceEvent({ type, path, stats });
    else writes.queue(type, path, WRITE_STABILITY_MS, WRITE_POLL_INTERVAL_MS);
  };
  fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      updateSourceWatcherStatus("watching");
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on("unlink", (path) => {
      if (!writes.cancel(path)) receiveSourceEvent({ type: "unlink", path });
    })
    .on("addDir", (path, stats) =>
      receiveSourceEvent({ type: "addDir", path, stats }),
    )
    .on("unlinkDir", (path) => receiveSourceEvent({ type: "unlinkDir", path }))
    .on("change", (path, stats) => queueWrite("change", path, stats))
    .on("error", reportError);
  return () => writes.clear();
}

/**
 * Starts watching source roots and framework manifests.
 * @param context The extension context used to register cleanup.
 * @returns A promise that resolves after the watcher is started.
 * @environment Needs review. Observed imports: `../scheduling`, `../../config/frameworks`, `../../config`, `chokidar`, `.`, `vscode`.
 */
export async function startSourceWatcher(
  context: vscode.ExtensionContext,
): Promise<void> {
  updateSourceWatcherStatus("starting");
  isInitialScanComplete = false;
  try {
    await refreshSourceDetection();
    await initialize();
  } catch (error) {
    updateSourceWatcherStatus("error", String(error));
    throw error;
  }

  watchedManifests = new Set(getFrameworkManifestPaths(projectRoot, srcRoots));
  const watchPaths = [...new Set([...srcRoots, ...watchedManifests])];
  const watcher = chokidar.watch(watchPaths, {
    ignoreInitial: true,
    atomic: false,
    awaitWriteFinish: false,
    ignored: (filePath) =>
      !watchedManifests.has(filePath) && shouldIgnorePath(filePath),
  });

  sourceWatcher = watcher;
  watchedSourceRoots = watchPaths;
  watchedProjectRoot = projectRoot;
  const clearWrites = registerWatcherListeners(watcher);
  clearPendingWrites = clearWrites;

  context.subscriptions.push(
    new vscode.Disposable(() => {
      if (sourceWatcher === watcher) {
        sourceWatcher = undefined;
        watchedSourceRoots = [];
        watchedManifests.clear();
        watchedProjectRoot = "";
        updateSourceWatcherStatus("stopped");
        paused = false;
        pausedEvents.length = 0;
        clearPendingWrites = undefined;
      }
      clearWrites();
      void watcher.close().finally(shutdownScheduling);
    }),
  );
}

/**
 * Detects and applies the current source language and extension configuration.
 * @param resource The optional workspace resource.
 * @returns A promise that resolves after detected extensions are persisted.
 * @environment Needs review. Observed imports: `../../config`.
 */
export async function refreshSourceDetection(
  resource?: vscode.Uri,
): Promise<void> {
  const detected = await detectSourceConfig(resource);
  await persistDetectedSourceExtensions(
    detected.detectedSourceFileExtensions,
    resource,
  );
  setDetectedSourceConfig(
    detected.languages,
    detected.sourceFileExtensions,
    detected.ignoreFileExtensions,
  );
}

/**
 * Updates an active source watcher to use the current roots and manifests.
 * @returns A promise that resolves after watch paths are updated.
 * @environment Needs review. Observed imports: `../../config/frameworks`, `../../config`.
 */
export async function reconfigureSourceWatcher(): Promise<void> {
  if (!sourceWatcher) return;

  await refreshSourceDetection();
  watchedManifests = new Set(getFrameworkManifestPaths(projectRoot, srcRoots));
  const roots = [...new Set([...srcRoots, ...watchedManifests])];
  if (watchedSourceRoots.length) {
    clearPendingWrites?.();
    await sourceWatcher.unwatch(watchedSourceRoots);
  }
  watchedProjectRoot = projectRoot;
  if (roots.length) {
    await sourceWatcher.add(roots);
  }
  watchedSourceRoots = roots;
}
