import * as vscode from "vscode";
import { syncFileDoc } from "../commands/docSync";
import {
  isUntypedDocPropertyValue,
  validateDocPropertyDefinition,
} from "../config/docProperties";
import type {
  DocPropertyDefinition,
  DocPropertyValue,
} from "../config/docProperties";
import { isInsideRoot } from "../fileSync/paths";
import { isRecord } from "../isRecord";
import {
  getActiveDocPair,
  openInObsidian,
  saveTask,
} from "./documentActions";
import { matchesDocPair } from "./documentPair";
import { getActivePropertiesState, saveProperties } from "./documentProperties";
import type { WebviewMessageContext } from "./documentationPanel";
import { restoreDoc } from "./restoreDocument";
import { applyPendingTask } from "./taskChanges";

/**
 * Handles messages sent from the dashboard related to document actions.
 * @param message The message sent from the dashboard.
 * @param context The context of the webview message, including state and utility functions.
 * @environment Needs review. Observed imports: `./documentActions`, `vscode`, `./documentPair`, `../commands/docSync`, `./restoreDocument`, `./documentProperties`, `./taskChanges`, `../fileSync/paths`.
 */
export function handleDashboardDocMessage(
  message: { type: string; filePath: string },
  context: WebviewMessageContext,
): void {
  const {
    view,
    state,
    storage,
    update,
    getAccountName,
    postErrorResult,
    refreshRoot,
    refreshHealthFinding,
  } = context;

  if (message.type === "openInObsidian") {
    void openInObsidian(message.filePath)
      .then(() =>
        view.webview.postMessage({ type: "openResult", success: true }),
      )
      .catch((error: unknown) => postErrorResult("openResult", error));
    return;
  }

  if (message.type === "syncDocument") {
    const filePath = message.filePath;
    state.saveQueue = state.saveQueue
      .then(async () => {
        const pair = await getActiveDocPair();
        if (!pair || pair.markdownPath !== filePath)
          throw new Error("The active file changed. Refresh the panel.");
        const activeDoc = vscode.window.activeTextEditor?.document;
        const source =
          activeDoc?.uri.fsPath === pair.sourcePath
            ? activeDoc
            : await vscode.workspace.openTextDocument(
                vscode.Uri.file(pair.sourcePath),
              );
        const currentPair = await getActiveDocPair();
        if (!matchesDocPair(currentPair, pair.sourcePath, filePath))
          throw new Error("The active file changed. Refresh the panel.");
        await syncFileDoc(source);
        await view.webview.postMessage({
          type: "syncDocumentResult",
          filePath,
          success: true,
        });
      })
      .catch(async (error: unknown) => {
        console.error("Failed to queue document sync:", error);
        await postErrorResult("syncDocumentResult", error, { filePath });
      });
    return;
  }

  if (message.type === "restoreDocument") {
    const filePath = message.filePath;
    state.saveQueue = state.saveQueue
      .then(async () => {
        if (!storage)
          throw new Error("Document backup storage is unavailable.");
        const pair = await restoreDoc(filePath, storage);
        if (pair) {
          refreshHealthFinding(pair.sourcePath, filePath);
          refreshRoot(filePath);
          update(true);
        }
        await view.webview.postMessage({
          type: "restoreDocumentResult",
          filePath,
          success: true,
          cancelled: !pair,
        });
      })
      .catch(async (error: unknown) => {
        console.error("Failed to restore document:", error);
        await postErrorResult("restoreDocumentResult", error, { filePath });
      });
    return;
  }

  if (
    message.type === "componentSuggestion" &&
    "suggestion" in message &&
    typeof message.suggestion === "string" &&
    "accept" in message &&
    typeof message.accept === "boolean"
  ) {
    const filePath = message.filePath;
    const suggestion = message.suggestion;
    const accept = message.accept;
    state.saveQueue = state.saveQueue
      .then(async () => {
        if (!storage)
          throw new Error("Component suggestion storage is unavailable.");
        const pair = await getActiveDocPair();
        if (!pair || pair.markdownPath !== filePath)
          throw new Error("The active file changed.");
        const current = await getActivePropertiesState(getAccountName, storage);
        if (current.componentSuggestion !== suggestion)
          throw new Error(
            "The component suggestion changed. Refresh the panel.",
          );
        const currentPair = await getActiveDocPair();
        if (!matchesDocPair(currentPair, pair.sourcePath, filePath))
          throw new Error("The active file changed.");
        const cancelled = accept
          ? await saveProperties(filePath, { componentType: suggestion })
          : undefined;
        if (!accept)
          await storage.update(
            `componentSuggestion:${pair.sourcePath}`,
            suggestion,
          );
        update(true);
        await view.webview.postMessage({
          type: "componentSuggestionResult",
          filePath,
          success: true,
          cancelled: cancelled !== undefined,
        });
      })
      .catch(async (error: unknown) => {
        await postErrorResult("componentSuggestionResult", error, { filePath });
      });
    return;
  }

  if (message.type === "saveTask") {
    if (
      !("line" in message) ||
      typeof message.line !== "number" ||
      !Number.isInteger(message.line) ||
      message.line < 0 ||
      !("source" in message) ||
      typeof message.source !== "string" ||
      !("checked" in message) ||
      typeof message.checked !== "boolean"
    )
      return;
    const filePath = message.filePath;
    const line = message.line;
    const source = message.source;
    const checked = message.checked;
    state.saveQueue = state.saveQueue
      .then(() => saveTask(filePath, line, source, checked))
      .then(async () => {
        state.editorVersion++;
        const task = state.cachedPropertiesState.completionTasks?.find(
          (item) => item.line === line && item.source === source,
        );
        if (task) {
          state.cachedPropertiesState = applyPendingTask(
            state.cachedPropertiesState,
            { filePath, task, checked },
          );
        }
        update(true);
        if (
          state.activeDocumentationRoot &&
          isInsideRoot(state.activeDocumentationRoot, filePath)
        ) {
          refreshRoot(filePath);
        }
        await view.webview.postMessage({
          type: "taskSaveResult",
          filePath,
          line,
          success: true,
        });
      })
      .catch(async (error: unknown) => {
        update(true);
        await postErrorResult("taskSaveResult", error, { filePath, line });
      });
    return;
  }

  if (
    message.type === "addProperty" &&
    "name" in message &&
    typeof message.name === "string" &&
    "field" in message &&
    isDocPropertyDefinition(message.name, message.field) &&
    "requestId" in message &&
    typeof message.requestId === "number" &&
    Number.isInteger(message.requestId)
  ) {
    const filePath = message.filePath;
    const name = message.name;
    const field = message.field;
    const requestId = message.requestId;
    state.saveQueue = state.saveQueue
      .then(() =>
        saveProperties(filePath, { [name]: field.default }, { name, field }),
      )
      .then(async () => {
        await view.webview.postMessage({
          type: "addPropertyResult",
          filePath,
          requestId,
          success: true,
        });
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("addPropertyResult", error, {
          filePath,
          requestId,
        });
      });
    return;
  }

  if (
    message.type === "removeProperty" &&
    "name" in message &&
    typeof message.name === "string" &&
    "requestId" in message &&
    typeof message.requestId === "number" &&
    Number.isInteger(message.requestId)
  ) {
    const { filePath, name, requestId } = message;
    state.saveQueue = state.saveQueue
      .then(() => saveProperties(filePath, {}, undefined, name))
      .then(async () => {
        await view.webview.postMessage({
          type: "removePropertyResult",
          filePath,
          requestId,
          success: true,
        });
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("removePropertyResult", error, {
          filePath,
          requestId,
        });
      });
    return;
  }

  if (
    message.type !== "saveProperties" ||
    !("values" in message) ||
    !isPropertyValues(message.values) ||
    !("revision" in message) ||
    typeof message.revision !== "number" ||
    !Number.isInteger(message.revision)
  ) {
    return;
  }

  const filePath = message.filePath;
  const values = message.values;
  const revision = message.revision;
  state.saveQueue = state.saveQueue
    .then(() => saveProperties(filePath, values))
    .then(async (cancelledType) => {
      await view.webview.postMessage({
        type: "saveResult",
        revision,
        success: true,
        ...(cancelledType !== undefined
          ? { cancelled: true, previousComponentType: cancelledType }
          : {}),
      });
      update(true);
    })
    .catch(async (error: unknown) => {
      await postErrorResult("saveResult", error, { revision });
    });
}

/**
 * Checks whether a value is a record of supported document property values.
 * @param value The value to inspect.
 * @returns Whether all entries have supported value shapes.
 */
function isPropertyValues(
  value: unknown,
): value is Record<string, DocPropertyValue> {
  return (
    isRecord(value) && Object.values(value).every(isUntypedDocPropertyValue)
  );
}

/**
 * Checks whether a value is a valid document property definition.
 * @param name The property name.
 * @param value The candidate definition.
 * @returns Whether the definition is valid.
 */
function isDocPropertyDefinition(
  name: string,
  value: unknown,
): value is DocPropertyDefinition {
  return (
    isRecord(value) && validateDocPropertyDefinition(name, value) === undefined
  );
}
