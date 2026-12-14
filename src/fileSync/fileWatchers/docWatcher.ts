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
import { isTemplateFile, refreshDocRootIndexes } from "../markdown";
import { fsStat } from "../fileSystem";
import { WriteStability } from "./writeStability";
import { initialize } from "../scheduling";
import {
  scanTemplateFilesAsync,
  TEMPLATE_FRAGMENTS_DIRECTORY,
} from "../templateFiles";
import { initializeDefaultTemplates } from "../../commands/defaultTemplates";
import { isMissingFileError } from "../errorHandling/checks";

let docWatcher: FSWatcher | undefined;
let watchedDocPaths: string[] = [];
let watchedProjectRoot = "";
let clearPendingWrites: (() => void) | undefined;
let clearTemplateRecovery: (() => void) | undefined;
type DocumentationWatcherStatus =
  | "stopped"
  | "starting"
  | "watching"
  | "paused"
  | "error";
let docWatcherStatus: DocumentationWatcherStatus = "stopped";
let docWatcherError: string | undefined;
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
let handleMDEvent: (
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
        await refreshDocRootIndexes();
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
 * @environment Node.js
 */
export function getDocWatcherStatus(): {
  status: DocumentationWatcherStatus;
  error?: string;
} {
  return {
    status: docWatcherStatus,
    error: docWatcherError,
  };
}

/**
 * Registers a listener for changes to the documentation watcher status.
 * @param listener The callback function to invoke when the documentation watcher status changes.
 * @returns A function to unregister the listener.
 * @environment Node.js
 */
export function onDidChangeDocWatcherStatus(
  listener: (status: ReturnType<typeof getDocWatcherStatus>) => void,
): () => void {
  statusEvents.on("change", listener);
  return () => statusEvents.off("change", listener);
}

function updateDocWatcherStatus(
  status: DocumentationWatcherStatus,
  error?: string,
): void {
  docWatcherStatus = status;
  docWatcherError = error;
  statusEvents.emit("change", getDocWatcherStatus());
}

/**
 * Pauses documentation event processing or replays queued events when resumed.
 * @param value Whether the watcher should be paused.
 * @returns A promise that resolves after the state change and any replay.
 * @environment Needs review. Observed imports: `../../config`, `../markdown`, `../fileSystem`.
 */
export async function setDocWatcherPaused(value: boolean): Promise<void> {
  if (
    !docWatcher ||
    (docWatcherStatus !== "watching" && docWatcherStatus !== "paused")
  ) {
    throw new Error("The documentation watcher is not available.");
  }
  if (resuming)
    throw new Error("The documentation watcher is already resuming.");
  if (value) {
    paused = true;
    updateDocWatcherStatus("paused");
    return;
  }
  if (!paused) return;

  const watcher = docWatcher;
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
          docWatcher !== watcher ||
          getDocWatcherStatus().status === "error"
        ) {
          throw new Error("The documentation watcher stopped while resuming.");
        }
        isTemplateChange = !!stats?.isFile();
      }
      handleMDEvent(
        event.path,
        isTemplateChange,
        event.refreshRootIndex,
        event.removed,
      );
      processed++;
    }
    paused = false;
    updateDocWatcherStatus("watching");
  } finally {
    pausedEvents.splice(0, processed);
    resuming = false;
  }
}

/**
 * Collects the distinct documentation and template watch paths.
 * @returns The paths to watch.
 */
function getDocWatchPaths(): string[] {
  return docRoot === templateRoot ? [docRoot] : [docRoot, templateRoot];
}

/**
 * Starts watching documentation and template files.
 * @param context The extension context used to register cleanup.
 * @environment Needs review. Observed imports: `chokidar`, `../paths`, `../markdown`, `node:path`, `../../config`, `../templateFiles`, `vscode`, `../../editorFeatures`, `./writeStability`.
 */
export function startDocWatcher(context: vscode.ExtensionContext): void {
  const watchPaths = getDocWatchPaths();
  updateDocWatcherStatus("starting");
  let watcher: FSWatcher;
  let ready = false;
  let templateRecoveryTimer: ReturnType<typeof setTimeout> | undefined;
  try {
    watcher = chokidar.watch(watchPaths, {
      ignoreInitial: false,
      atomic: false,
      awaitWriteFinish: false,
    });
  } catch (error) {
    updateDocWatcherStatus("error", String(error));
    throw error;
  }

  handleMDEvent = (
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
      if (ready && removed && !isFragment) {
        if (templateRecoveryTimer) clearTimeout(templateRecoveryTimer);
        const root = templateRoot;
        const workspace = projectRoot;
        templateRecoveryTimer = setTimeout(() => {
          templateRecoveryTimer = undefined;
          if (paused) {
            receiveMDEvent(filePath, false, false, true);
            return;
          }
          void (async () => {
            try {
              let templates: Map<string, string>;
              try {
                templates = await scanTemplateFilesAsync(root);
              } catch (error) {
                if (!isMissingFileError(error)) throw error;
                templates = new Map();
              }
              if (
                templates.size ||
                docWatcher !== watcher ||
                projectRoot !== workspace ||
                templateRoot !== root
              )
                return;
              if (paused) {
                receiveMDEvent(filePath, false, false, true);
                return;
              }
              await initializeDefaultTemplates(
                path.join(context.extensionUri.fsPath, "templates"),
                root,
              );
              if (
                docWatcher === watcher &&
                projectRoot === workspace &&
                templateRoot === root
              )
                reloadComponentKinds();
            } catch (error) {
              console.error("Failed to restore default templates:", error);
              void vscode.window.showErrorMessage(
                `Failed to restore default templates: ${getErrorMessage(error)}`,
              );
            }
          })();
        }, WRITE_STABILITY_MS);
      }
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

  const receiveMDEvent = (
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
      handleMDEvent(path, isTemplateChange, refreshRootIndex, removed);
    }
  };

  const reportError = (error: unknown) => {
    updateDocWatcherStatus("error", String(error));
    console.error("Documentation watcher error:", error);
  };
  const writes = new WriteStability(
    (type, path) => receiveMDEvent(path, true, type === "add"),
    reportError,
  );
  clearPendingWrites = () => writes.clear();
  clearTemplateRecovery = () => {
    if (templateRecoveryTimer) clearTimeout(templateRecoveryTimer);
    templateRecoveryTimer = undefined;
  };
  const queueWrite = (type: "add" | "change", path: string) => {
    if (getExt(path).toLowerCase() !== ".md") return;
    if (!ready) receiveMDEvent(path, type === "change");
    else writes.queue(type, path, WRITE_STABILITY_MS, WRITE_POLL_INTERVAL_MS);
  };
  watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting") updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on("unlink", (filePath) => {
      const cancelled = writes.cancel(filePath);
      if (
        !cancelled ||
        isTemplateFile(filePath) ||
        path.dirname(filePath) ===
          path.join(templateRoot, TEMPLATE_FRAGMENTS_DIRECTORY)
      ) {
        receiveMDEvent(filePath, false, true, true);
      }
    })
    .on("error", reportError);

  docWatcher = watcher;
  watchedDocPaths = watchPaths;
  watchedProjectRoot = projectRoot;
  context.subscriptions.push(
    new vscode.Disposable(() => {
      if (docWatcher === watcher) {
        docWatcher = undefined;
        watchedDocPaths = [];
        watchedProjectRoot = "";
        updateDocWatcherStatus("stopped");
        paused = false;
        pausedEvents.length = 0;
        clearPendingWrites = undefined;
        clearTemplateRecovery?.();
        clearTemplateRecovery = undefined;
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
export async function reconfigureDocWatcher(): Promise<void> {
  if (!docWatcher) return;

  await initialize();

  const watchPaths = getDocWatchPaths();
  if (watchedDocPaths.length) {
    clearPendingWrites?.();
    clearTemplateRecovery?.();
    await docWatcher.unwatch(watchedDocPaths);
  }
  watchedProjectRoot = projectRoot;
  if (watchPaths.length) {
    await docWatcher.add(watchPaths);
  }
  watchedDocPaths = watchPaths;
}
