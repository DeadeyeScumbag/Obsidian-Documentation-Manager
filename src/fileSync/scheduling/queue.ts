import { getDocRelativePath, toRelPath } from "../paths";
import { isWatchedFile, isInitialScanComplete } from "../fileWatchers";
import { Stats } from "node:fs";
import { EventEmitter } from "node:events";
import { handleEventError } from "../errorHandling";
import { docRoot } from "../../config";
import { createDir, handleFile, tryHandleRename } from "../fileSystem";
import { isSuppressedWrite, clearPendingDelete } from ".";
import { setKnownFile, deleteKnownHash, deleteTimers } from "../indexing";

export let isAcceptingEvents = true;
let eventQueue: Promise<void> = Promise.resolve();
let initializationPromise: Promise<void> | undefined;
let initializedRoot: string | undefined;
const pendingFileEvents = new Map<string, PendingFileEvent>();
const queuedFileEvents = new Set<PendingFileEvent>();
const deferredFileEvents = new Set<string>();
const queuedFileCounts = new Map<string, number>();
let queuedFileCount = 0;
let deferredOverlap = 0;
const fileEvents = new EventEmitter();
let currentFileEvent: string | undefined;
let beforeFilesystemTask: (() => Promise<void>) | undefined;

interface PendingFileEvent {
  targetPath: string;
  stats: Stats;
  detectCopies: boolean;
  attempt: number;
  force: boolean;
  completion: Promise<void>;
}

function updateQueuedFileCount(targetPath: string, change: 1 | -1): void {
  const previous = queuedFileCounts.get(targetPath) ?? 0;
  const next = previous + change;
  queuedFileCount += change;
  if (next) queuedFileCounts.set(targetPath, next);
  else queuedFileCounts.delete(targetPath);
  if (deferredFileEvents.has(targetPath)) {
    if (!previous) deferredOverlap++;
    else if (!next) deferredOverlap--;
  }
}

/**
 * Ensures the current documentation root exists before processing events.
 * @returns A promise that resolves after initialization.
 * @environment Needs review. Observed imports: `../../config`, `../fileSystem`.
 */
export function initialize(): Promise<void> {
  if (initializedRoot === docRoot) return Promise.resolve();
  if (initializationPromise) {
    return initializationPromise.then(() => initialize());
  }

  const root = docRoot;
  initializationPromise = createDir(root, ".")
    .then(() => {
      initializedRoot = root;
    })
    .finally(() => {
      initializationPromise = undefined;
    });
  return initializationPromise;
}

/**
 * Routes a source event to rename handling, directory creation, or file synchronization.
 * @param targetPath The project-relative source path.
 * @param stats The source file or directory statistics.
 * @param detectCopies Whether to check for copied files.
 * @returns A promise that resolves when the event is processed.
 * @environment Needs review. Observed imports: `.`, `../fileSystem`, `../indexing`, `../../config`, `../paths`.
 */
export async function eventRouter(
  targetPath: string,
  stats: Stats,
  detectCopies = true,
): Promise<void> {
  await initialize();
  clearPendingDelete(targetPath);

  const inodeId = `${stats.dev}:${stats.ino}`;
  if (await tryHandleRename(targetPath, stats, inodeId)) return;

  setKnownFile(targetPath, inodeId);

  if (stats.isDirectory()) {
    await createDir(docRoot, getDocRelativePath(targetPath));
  } else if (stats.isFile()) {
    await handleFile(targetPath, detectCopies);
  }
}

/**
 * Queues an eligible watched file unless its event was suppressed.
 * @param filePath The watched file path.
 * @param stats The file statistics, if available.
 * @param isInitialScanEvent Whether the event came from the initial scan.
 * @environment Needs review. Observed imports: `../fileWatchers`, `.`, `../paths`.
 */
export function queueWatchedFile(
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

/**
 * Queues or coalesces a source file event for serialized processing.
 * @param targetPath The project-relative source path.
 * @param stats The latest file statistics.
 * @param detectCopies Whether to check for copied files.
 * @param attempt The current retry attempt.
 * @param force Whether to clear the known hash before processing.
 * @returns A promise that resolves after the event has been processed or handled.
 * @environment Needs review. Observed imports: `../indexing`, `../errorHandling`.
 */
export function queueFileEvent(
  targetPath: string,
  stats: Stats,
  detectCopies = true,
  attempt = 0,
  force = false,
): Promise<void> {
  if (!isAcceptingEvents) return Promise.resolve();

  const existing = pendingFileEvents.get(targetPath);
  if (existing) {
    const wasFile = existing.stats.isFile();
    existing.stats = stats;
    if (wasFile !== stats.isFile())
      updateQueuedFileCount(targetPath, wasFile ? -1 : 1);
    existing.detectCopies ||= detectCopies;
    existing.attempt = Math.min(existing.attempt, attempt);
    existing.force ||= force;
    fileEvents.emit("change");
    return existing.completion;
  }

  const pending: PendingFileEvent = {
    targetPath,
    stats,
    detectCopies,
    attempt,
    force,
    completion: Promise.resolve(),
  };
  pending.completion = enqueueFilesystemTask(async () => {
    queuedFileEvents.delete(pending);
    if (pending.stats.isFile()) updateQueuedFileCount(targetPath, -1);
    if (pendingFileEvents.get(targetPath) === pending) {
      pendingFileEvents.delete(targetPath);
    }

    currentFileEvent = pending.stats.isFile() ? targetPath : undefined;
    fileEvents.emit("change");
    try {
      await beforeFilesystemTask?.();
      if (pending.force) deleteKnownHash(targetPath);
      await eventRouter(targetPath, pending.stats, pending.detectCopies);
    } finally {
      currentFileEvent = undefined;
      fileEvents.emit("change");
    }
  }).catch((error) =>
    handleEventError(
      error,
      targetPath,
      pending.stats,
      pending.detectCopies,
      pending.attempt,
      pending.force,
    ),
  );
  pendingFileEvents.set(targetPath, pending);
  queuedFileEvents.add(pending);
  if (pending.stats.isFile()) updateQueuedFileCount(targetPath, 1);
  fileEvents.emit("change");
  return pending.completion;
}

/**
 * Marks an already queued source for a forced refresh.
 * @param targetPath The project-relative source path.
 * @returns Whether a pending event will refresh the source.
 * @environment node
 */
export function forcePendingFileEvent(targetPath: string): boolean {
  const pending = pendingFileEvents.get(targetPath);
  if (!pending) return false;
  pending.force = true;
  return true;
}

/**
 * Lists queued and deferred source file events.
 * @returns The pending file paths.
 * @environment node
 */
export function getPendingFileEvents(): string[] {
  const pending: string[] = [];
  const queuedPaths = new Set<string>();
  for (const event of queuedFileEvents) {
    if (!event.stats.isFile()) continue;
    pending.push(event.targetPath);
    queuedPaths.add(event.targetPath);
  }
  for (const file of deferredFileEvents) {
    if (!queuedPaths.has(file)) pending.push(file);
  }
  return pending;
}

/**
 * Counts queued and deferred file events without building a path list.
 * @returns The number of pending file events.
 * @environment node
 */
export function getPendingFileEventCount(): number {
  return queuedFileCount + deferredFileEvents.size - deferredOverlap;
}

/**
 * Replaces the list of deferred file events.
 * @param files The file paths awaiting deferred synchronization.
 * @environment node
 */
export function setDeferredFileEvents(files: Iterable<string>): void {
  deferredFileEvents.clear();
  for (const file of files) deferredFileEvents.add(file);
  deferredOverlap = 0;
  for (const file of deferredFileEvents) {
    if (queuedFileCounts.has(file)) deferredOverlap++;
  }
  fileEvents.emit("change");
}

/**
 * Gets the file currently being processed by the scheduler.
 * @returns The current file path, or undefined if no file is active.
 * @environment node
 */
export function getCurrentFileEvent(): string | undefined {
  return currentFileEvent;
}

/**
 * Checks whether source events are queued or being processed.
 * @returns Whether source synchronization is active.
 * @environment node
 */
export function hasActiveFileEvents(): boolean {
  return queuedFileEvents.size > 0 || currentFileEvent !== undefined;
}

/**
 * Subscribes to changes in pending and current file events.
 * @param listener The callback invoked when event state changes.
 * @returns A function that removes the listener.
 * @environment node
 */
export function onDidChangeFileEvents(listener: () => void): () => void {
  fileEvents.on("change", listener);
  return () => fileEvents.off("change", listener);
}

/**
 * Sets a callback to run before scheduled filesystem tasks.
 * @param callback The callback, or undefined to remove it.
 * @environment node
 */
export function setBeforeFilesystemTask(
  callback: (() => Promise<void>) | undefined,
): void {
  beforeFilesystemTask = callback;
}

/**
 * Subscribes to filesystem task completion events.
 * @param listener The callback receiving whether each task succeeded.
 * @returns A function that removes the listener.
 * @environment node
 */
export function onDidFinishFilesystemTask(
  listener: (success: boolean) => void,
): () => void {
  fileEvents.on("finish", listener);
  return () => fileEvents.off("finish", listener);
}

/**
 * Queues a filesystem task after previously scheduled work.
 * @param task The asynchronous task to run.
 * @returns The task's result.
 * @environment node
 */
export function serializeFilesystemTask<T>(task: () => Promise<T>): Promise<T> {
  if (!isAcceptingEvents) {
    return Promise.reject(new Error("Filesystem scheduler is shutting down"));
  }

  pendingFileEvents.clear();
  return enqueueFilesystemTask(async () => {
    await beforeFilesystemTask?.();
    return task();
  });
}

/**
 * Queues a filesystem checkpoint after previously scheduled work.
 * @param task The asynchronous checkpoint to run.
 * @returns A promise that settles with the checkpoint.
 * @environment node
 */
export function queueFilesystemCheckpoint(
  task: () => Promise<void>,
): Promise<void> {
  if (!isAcceptingEvents) {
    return Promise.reject(new Error("Filesystem scheduler is shutting down"));
  }
  return enqueueFilesystemTask(task);
}

/**
 * Appends a task to the serialized filesystem queue and reports completion.
 * @param task The asynchronous task to run.
 * @returns The task's original result.
 */
function enqueueFilesystemTask<T>(task: () => Promise<T>): Promise<T> {
  const result = eventQueue.then(task);

  // Keep the queue moving, while returning the task's original result.
  eventQueue = result.then(
    () => {
      fileEvents.emit("finish", true);
    },
    (error) => {
      console.error("Filesystem task error:", error);
      fileEvents.emit("finish", false);
    },
  );

  return result;
}

/**
 * Stops accepting events, clears deletion timers, and waits for queued work.
 * @returns A promise that resolves when the queue drains.
 * @environment node
 */
export async function shutdownScheduling(): Promise<void> {
  isAcceptingEvents = false;

  for (const timer of deleteTimers.values()) clearTimeout(timer);
  deleteTimers.clear();

  await eventQueue;
}
