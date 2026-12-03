import { toRelPath } from "@Paths";
import { isWatchedFile, isInitialScanComplete } from "@FileWatchers";
import { Stats } from "node:fs";
import { handleEventError } from "@ErrorHandling";
import { docRoot } from "@Config";
import { createDir, handleFile, tryHandleRename } from "@FileSystem";
import { isSuppressedWrite, clearPendingDelete } from "@Scheduling";
import { setKnownFile, deleteTimers } from "@Indexing";

export let isAcceptingEvents = true;
let eventQueue: Promise<void> = Promise.resolve();
let initializationPromise: Promise<void> | undefined;

export function initialize(): Promise<void> {
  initializationPromise ??= createDir(docRoot, ".").then(() => undefined);
  return initializationPromise;
}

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
    await createDir(docRoot, targetPath);
  } else if (stats.isFile()) {
    await handleFile(targetPath, inodeId, detectCopies);
  }
}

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

export function queueFileEvent(
  targetPath: string,
  stats: Stats,
  detectCopies = true,
  attempt = 0,
): void {
  if (!isAcceptingEvents) return;

  void serializeFilesystemTask(() =>
    eventRouter(targetPath, stats, detectCopies),
  ).catch((error) =>
    handleEventError(error, targetPath, stats, detectCopies, attempt),
  );
}

export function serializeFilesystemTask<T>(task: () => Promise<T>): Promise<T> {
  if (!isAcceptingEvents) {
    return Promise.reject(new Error("Filesystem scheduler is shutting down"));
  }

  const result = eventQueue.then(task);

  // Keep the queue moving, while returning the task's original result.
  eventQueue = result.then(
    () => undefined,
    (error) => console.error("Filesystem task error:", error),
  );

  return result;
}

export async function shutdownScheduling(): Promise<void> {
  isAcceptingEvents = false;

  for (const timer of deleteTimers.values()) clearTimeout(timer);
  deleteTimers.clear();

  await eventQueue;
}
