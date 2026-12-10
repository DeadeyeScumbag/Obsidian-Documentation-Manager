import * as vscode from "vscode";
import chokidar, { type FSWatcher } from "chokidar";
import path from "node:path";
import { EventEmitter } from "node:events";
import {
  docRoot,
  projectRoot,
  reloadComponentKinds,
  templateRoot,
  WRITE_POLL_INTERVAL_MS,
  WRITE_STABILITY_MS,
} from "../../config";
import { getErrorMessage } from "../../errorMessage";
import { refreshHeaderCodeLenses } from "../../editorFeatures";
import { getBaseName, getExt } from "../paths";
import { isTemplateFile, refreshDocumentationRootIndexes } from "../markdown";
import { fsStat } from "../fileSystem";
import { WriteStability } from "./writeStability";
import { initialize } from "../scheduling";
import { TEMPLATE_FRAGMENTS_DIRECTORY } from "../templateFiles";

let documentationWatcher: FSWatcher | undefined;
let watchedDocumentationPaths: string[] = [];
let watchedProjectRoot = "";
let clearPendingWrites: (() => void) | undefined;
type DocumentationWatcherStatus =
  | "stopped"
  | "starting"
  | "watching"
  | "paused"
  | "error";
let documentationWatcherStatus: DocumentationWatcherStatus = "stopped";
let documentationWatcherError: string | undefined;
const statusEvents = new EventEmitter();
let paused = false;
let resuming = false;
const pausedEvents: Array<{
  path: string;
  isTemplateChange: boolean;
  refreshRootIndex: boolean;
  removed: boolean;
  root: string;
}> = [];
let handleMarkdownEvent: (
  filePath: string,
  isTemplateChange?: boolean,
  refreshRootIndex?: boolean,
  removed?: boolean,
) => void;
let rootIndexRefreshRunning = false;
let rootIndexRefreshRequested = false;
let rootIndexRefreshTimer: ReturnType<typeof setTimeout> | undefined;
let lastRootIndexError: string | undefined;

/**
 * Debounces a documentation root index refresh.
 */
function scheduleRootIndexRefresh(): void {
  if (rootIndexRefreshTimer) clearTimeout(rootIndexRefreshTimer);
  rootIndexRefreshTimer = setTimeout(() => {
    rootIndexRefreshTimer = undefined;
    requestRootIndexRefresh();
  }, WRITE_STABILITY_MS);
}

/**
 * Starts or queues a root index refresh and reports failures.
 */
function requestRootIndexRefresh(): void {
  rootIndexRefreshRequested = true;
  if (rootIndexRefreshRunning) return;
  rootIndexRefreshRunning = true;

  void (async () => {
    try {
      while (rootIndexRefreshRequested) {
        rootIndexRefreshRequested = false;
        await refreshDocumentationRootIndexes();
        lastRootIndexError = undefined;
      }
    } catch (error) {
      const message = getErrorMessage(error);
      console.error("Failed to refresh documentation root indexes:", error);
      if (message !== lastRootIndexError) {
        void vscode.window.showErrorMessage(
          `Failed to refresh documentation root indexes: ${message}`,
        );
        lastRootIndexError = message;
      }
    } finally {
      rootIndexRefreshRunning = false;
      if (rootIndexRefreshRequested) requestRootIndexRefresh();
    }
  })();
}

/**
 * Gets the current documentation watcher state.
 * @returns The status and optional error.
 * @environment
 */
export function getDocumentationWatcherStatus(): {
  status: DocumentationWatcherStatus;
  error?: string;
} {
  return {
    status: documentationWatcherStatus,
    error: documentationWatcherError,
  };
}

/**
 *
 * @param listener
 * @returns
 * @environment
 */
export function onDidChangeDocumentationWatcherStatus(
  listener: (status: ReturnType<typeof getDocumentationWatcherStatus>) => void,
): () => void {
  statusEvents.on("change", listener);
  return () => statusEvents.off("change", listener);
}

function updateDocumentationWatcherStatus(
  status: DocumentationWatcherStatus,
  error?: string,
): void {
  documentationWatcherStatus = status;
  documentationWatcherError = error;
  statusEvents.emit("change", getDocumentationWatcherStatus());
}

/**
 * Pauses documentation event processing or replays queued events when resumed.
 * @param value Whether the watcher should be paused.
 * @returns A promise that resolves after the state change and any replay.
 * @environment Needs review. Observed imports: `../../config`, `../markdown`, `../fileSystem`.
 */
export async function setDocumentationWatcherPaused(
  value: boolean,
): Promise<void> {
  if (
    !documentationWatcher ||
    (documentationWatcherStatus !== "watching" &&
      documentationWatcherStatus !== "paused")
  ) {
    throw new Error("The documentation watcher is not available.");
  }
  if (resuming)
    throw new Error("The documentation watcher is already resuming.");
  if (value) {
    paused = true;
    updateDocumentationWatcherStatus("paused");
    return;
  }
  if (!paused) return;

  const watcher = documentationWatcher;
  resuming = true;
  let processed = 0;
  try {
    while (processed < pausedEvents.length) {
      const event = pausedEvents[processed];
      if (event.root !== projectRoot) {
        throw new Error(
          `Switch back to ${event.root} to resume its paused documentation changes.`,
        );
      }
      let isTemplateChange = event.isTemplateChange;
      if (isTemplateChange && isTemplateFile(event.path)) {
        const stats = await fsStat(event.path);
        if (event.root !== projectRoot) {
          throw new Error(
            `Switch back to ${event.root} to resume its paused documentation changes.`,
          );
        }
        if (
          documentationWatcher !== watcher ||
          getDocumentationWatcherStatus().status === "error"
        ) {
          throw new Error("The documentation watcher stopped while resuming.");
        }
        isTemplateChange = !!stats?.isFile();
      }
      handleMarkdownEvent(
        event.path,
        isTemplateChange,
        event.refreshRootIndex,
        event.removed,
      );
      processed++;
    }
    paused = false;
    updateDocumentationWatcherStatus("watching");
  } finally {
    pausedEvents.splice(0, processed);
    resuming = false;
  }
}

/**
 * Collects the distinct documentation and template watch paths.
 * @returns The paths to watch.
 */
function getDocumentationWatchPaths(): string[] {
  return [...new Set([docRoot, templateRoot])];
}

/**
 * Starts watching documentation and template files.
 * @param context The extension context used to register cleanup.
 * @environment Needs review. Observed imports: `chokidar`, `../paths`, `../markdown`, `node:path`, `../../config`, `../templateFiles`, `vscode`, `../../editorFeatures`, `./writeStability`.
 */
export function startDocumentationWatcher(
  context: vscode.ExtensionContext,
): void {
  const watchPaths = getDocumentationWatchPaths();
  updateDocumentationWatcherStatus("starting");
  let watcher: FSWatcher;
  let ready = false;
  try {
    watcher = chokidar.watch(watchPaths, {
      ignoreInitial: false,
      atomic: false,
      awaitWriteFinish: false,
    });
  } catch (error) {
    updateDocumentationWatcherStatus("error", String(error));
    throw error;
  }

  handleMarkdownEvent = (
    filePath: string,
    isTemplateChange = false,
    refreshRootIndex = false,
    removed = false,
  ) => {
    if (getExt(filePath).toLowerCase() !== ".md") return;

    if (isTemplateFile(filePath)) {
      const isFragment =
        path.dirname(filePath) ===
        path.join(templateRoot, TEMPLATE_FRAGMENTS_DIRECTORY);
      try {
        reloadComponentKinds();
      } catch (error) {
        console.error(
          "Failed to refresh component types from templates:",
          error,
        );
        void vscode.window.showErrorMessage(
          "Failed to refresh component types from templates.",
        );
      }

      if (isFragment && ready && removed) {
        void vscode.window.showErrorMessage(
          `Shared template was removed: ${filePath}`,
        );
      } else if (isFragment && ready && isTemplateChange) {
        void Promise.resolve(
          vscode.commands.executeCommand("source-doc-watcher.syncAll"),
        ).catch((error: unknown) => {
          console.error(
            "Failed to refresh documentation after a shared template change:",
            error,
          );
          void vscode.window.showErrorMessage(
            "Failed to refresh documentation after a shared template change.",
          );
        });
      } else if (!isFragment && isTemplateChange) {
        const componentType = getBaseName(filePath, ".md");
        void Promise.resolve(
          vscode.commands.executeCommand<number>(
            "source-doc-watcher.syncComponentDocumentation",
            componentType,
          ),
        )
          .then((count) => {
            if (count > 0) {
              void vscode.window.showInformationMessage(
                `Queued ${count} documentation files for the "${componentType}" template.`,
              );
            }
          })
          .catch((error: unknown) => {
            console.error(
              `Failed to refresh documentation for the "${componentType}" template:`,
              error,
            );
            void vscode.window.showErrorMessage(
              `Failed to refresh documentation for the "${componentType}" template.`,
            );
          });
      }

      return;
    }

    refreshHeaderCodeLenses();
    if (refreshRootIndex) scheduleRootIndexRefresh();
  };

  const receiveMarkdownEvent = (
    path: string,
    isTemplateChange = false,
    refreshRootIndex = false,
    removed = false,
  ) => {
    if (getExt(path).toLowerCase() !== ".md") return;
    if (paused) {
      pausedEvents.push({
        path,
        isTemplateChange,
        refreshRootIndex,
        removed,
        root: watchedProjectRoot,
      });
    } else {
      handleMarkdownEvent(path, isTemplateChange, refreshRootIndex, removed);
    }
  };

  const reportError = (error: unknown) => {
    updateDocumentationWatcherStatus("error", String(error));
    console.error("Documentation watcher error:", error);
  };
  const writes = new WriteStability(
    (type, path) => receiveMarkdownEvent(path, true, type === "add"),
    reportError,
  );
  clearPendingWrites = () => writes.clear();
  const queueWrite = (type: "add" | "change", path: string) => {
    if (getExt(path).toLowerCase() !== ".md") return;
    if (!ready) receiveMarkdownEvent(path, type === "change");
    else writes.queue(type, path, WRITE_STABILITY_MS, WRITE_POLL_INTERVAL_MS);
  };
  watcher
    .on("ready", () => {
      ready = true;
      if (documentationWatcherStatus === "starting")
        updateDocumentationWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on("unlink", (filePath) => {
      const cancelled = writes.cancel(filePath);
      if (
        !cancelled ||
        path.dirname(filePath) ===
          path.join(templateRoot, TEMPLATE_FRAGMENTS_DIRECTORY)
      ) {
        receiveMarkdownEvent(filePath, false, true, true);
      }
    })
    .on("error", reportError);

  documentationWatcher = watcher;
  watchedDocumentationPaths = watchPaths;
  watchedProjectRoot = projectRoot;
  context.subscriptions.push(
    new vscode.Disposable(() => {
      if (documentationWatcher === watcher) {
        documentationWatcher = undefined;
        watchedDocumentationPaths = [];
        watchedProjectRoot = "";
        updateDocumentationWatcherStatus("stopped");
        paused = false;
        pausedEvents.length = 0;
        clearPendingWrites = undefined;
        if (rootIndexRefreshTimer) clearTimeout(rootIndexRefreshTimer);
        rootIndexRefreshTimer = undefined;
      }
      writes.clear();
      void watcher.close();
    }),
  );
}

/**
 * Updates an active documentation watcher to use the current paths.
 * @returns A promise that resolves after watch paths are updated.
 * @environment Needs review. Observed imports: `../scheduling`, `../../config`.
 */
export async function reconfigureDocumentationWatcher(): Promise<void> {
  if (!documentationWatcher) return;

  await initialize();

  const watchPaths = getDocumentationWatchPaths();
  if (watchedDocumentationPaths.length) {
    clearPendingWrites?.();
    await documentationWatcher.unwatch(watchedDocumentationPaths);
  }
  watchedProjectRoot = projectRoot;
  if (watchPaths.length) {
    await documentationWatcher.add(watchPaths);
  }
  watchedDocumentationPaths = watchPaths;
}
