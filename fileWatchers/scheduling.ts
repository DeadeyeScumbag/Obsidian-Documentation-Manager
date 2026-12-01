import type { Stats } from "node:fs";
import { eventRouter, refreshWhereUsedField } from "./fileEvents";
import type { TargetType } from "./watcher.types";
import { remove, targType } from "./fileManagement";
import { deleteKnownFile, deleteKnownHash } from "./indexers";
import { clearKnownSubtree } from "./indexing";
import { FileKeptChangingError } from "./fileHashing";
import {
  BASE_RETRY_DELAY_MS,
  CLEANUP_DEBOUNCE_MS,
  deleteTimers,
  directImportsByFile,
  docRoot,
  MAX_RETRIES,
  projectRoot,
} from "./constants";
import path from "node:path";

let eventQueue: Promise<void> = Promise.resolve();
let isAcceptingEvents = true;

function isMissingFileError(error: unknown): boolean {
  const code = (error as NodeJS.ErrnoException)?.code;
  return code === "ENOENT" || code === "ENOTDIR";
}

function handleEventError(
  error: unknown,
  targetPath: string,
  stats: Stats,
  detectCopies: boolean,
  attempt: number,
): void {
  if (error instanceof FileKeptChangingError && attempt < MAX_RETRIES) {
    setTimeout(
      () => queueFileEvent(targetPath, stats, detectCopies, attempt + 1),
      BASE_RETRY_DELAY_MS * 2 ** attempt,
    );
    return;
  }

  if (!isMissingFileError(error)) {
    console.error("Filesystem event failed:", error);
  }
}

function clearKnownTarget(targetPath: string, kind: TargetType): void {
  switch (kind) {
    case "directory":
      clearKnownSubtree(targetPath);
      return;
    case "file":
      const removedDeps = directImportsByFile.get(targetPath);
      directImportsByFile.delete(targetPath);

      if (removedDeps) {
        for (const depPath of removedDeps) {
          void refreshWhereUsedField(depPath).catch((error: any) =>
            console.error("Failed to refresh whereUsed on delete:", error),
          );
        }
      }
  }

  deleteKnownFile(targetPath);
  deleteKnownHash(targetPath);
}

const SUPPRESSION_TTL_MS = 1500;
const suppressedWrites = new Map<string, number>();

export function markInternalWrite(absoluteOrRelativePath: string): void {
  const key = path.resolve(projectRoot, absoluteOrRelativePath);
  suppressedWrites.set(key, Date.now() + SUPPRESSION_TTL_MS);
}

export function isSuppressedWrite(absoluteOrRelativePath: string): boolean {
  const key = path.resolve(projectRoot, absoluteOrRelativePath);
  const expiresAt = suppressedWrites.get(key);
  if (!expiresAt) return false;

  if (Date.now() > expiresAt) {
    suppressedWrites.delete(key);
    return false;
  }

  suppressedWrites.delete(key);
  return true;
}

async function executeCleanup(
  targetPath: string,
  kind: TargetType,
  timer: ReturnType<typeof setTimeout>,
): Promise<void> {
  // Ignore a stale timer replaced by a newer event.
  if (deleteTimers.get(targetPath) !== timer) return;

  try {
    // The source may have been recreated during the debounce interval.
    if (await targType(targetPath)) return;

    if (await remove(docRoot, targetPath, kind)) {
      clearKnownTarget(targetPath, kind);
    }
  } catch (error) {
    console.error("Cleanup error:", error);
  } finally {
    if (deleteTimers.get(targetPath) === timer) {
      deleteTimers.delete(targetPath);
    }
  }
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

export function scheduleCleanup(targetPath: string, kind: TargetType): void {
  if (!isAcceptingEvents) return;

  const existingTimer = deleteTimers.get(targetPath);
  if (existingTimer) clearTimeout(existingTimer);

  const timer = setTimeout(() => {
    void serializeFilesystemTask(() =>
      executeCleanup(targetPath, kind, timer),
    ).catch(() => {});
  }, CLEANUP_DEBOUNCE_MS);

  deleteTimers.set(targetPath, timer);
}

export async function shutdownScheduling(): Promise<void> {
  isAcceptingEvents = false;

  for (const timer of deleteTimers.values()) clearTimeout(timer);
  deleteTimers.clear();

  await eventQueue;
}
