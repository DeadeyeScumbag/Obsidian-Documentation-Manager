import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";
import { createMissingHealthDoc } from "./createMissingHealthDocument";
import {
  getActiveDocPair,
  getDashboardDocPair,
  isHealthIssueEditorActive,
  openProjectHealthFile,
  resolveDocPair,
} from "./documentActions";
import type { WebviewMessageContext } from "./documentationPanel";
import { prepareHealthFinding } from "./healthFindingEditor";
import { openHealthIssueEditorPanel } from "./healthIssueEditorPanel";
import { saveHealthIssueEdit, StaleHealthIssueError } from "./healthIssueEdits";

/**
 * Handles messages sent from the dashboard related to health findings.
 * @param message The message sent from the dashboard.
 * @param context The context of the webview message, including state and utility functions.
 * @environment Needs review. Observed imports: `./createMissingHealthDocument`, `./healthFindingEditor`, `./healthIssueEditorPanel`, `./documentActions`, `./healthIssueEdits`, `vscode`, `../errorMessage`.
 */
export function handleDashboardHealthMessage(
  message: { type: string },
  context: WebviewMessageContext,
): void {
  const {
    view,
    extensionUri,
    healthEditors,
    state,
    postErrorResult,
    update,
    refreshRoot,
    auditHealthFinding,
    refreshHealthFinding,
  } = context;

  if (message.type === "openHealthFinding") {
    if (
      !("index" in message) ||
      typeof message.index !== "number" ||
      !Number.isInteger(message.index) ||
      message.index < 0 ||
      !("requestId" in message) ||
      typeof message.requestId !== "number" ||
      !Number.isSafeInteger(message.requestId) ||
      message.requestId < 1
    )
      return;
    const requestId = message.requestId;
    if (
      !("revision" in message) ||
      message.revision !== state.documentHealthRevision
    ) {
      void postErrorResult(
        "healthFindingOpenResult",
        new Error("The health report changed. Refresh and try again."),
        { requestId },
      );
      update(true);
      return;
    }
    const generation = ++state.healthEditGeneration;
    const report = state.cachedPropertiesState.documentHealth;
    const finding = report?.findings[message.index];
    const mdPath = state.cachedPropertiesState.propertiesFile;
    const resolveActivePair = () =>
      isHealthIssueEditorActive() ? getDashboardDocPair() : getActiveDocPair();
    state.saveQueue = state.saveQueue
      .then(async () => {
        try {
          if (!finding || !mdPath)
            throw new Error(
              "The health finding is no longer available. Refresh the dashboard.",
            );
          if (finding.target.kind === "document") {
            if (finding.target.markdownPath !== mdPath)
              throw new Error(
                "The documentation path changed. Refresh the health report.",
              );
            const created = await createMissingHealthDoc(
              finding.filePath,
              mdPath,
              () => {
                if (
                  generation !== state.healthEditGeneration ||
                  state.cachedPropertiesState.documentHealth !== report ||
                  state.cachedPropertiesState.propertiesFile !== mdPath
                )
                  throw new Error(
                    "The health report changed. Refresh and try again.",
                  );
              },
              resolveActivePair,
            );
            refreshHealthFinding(finding.filePath, mdPath);
            refreshRoot(mdPath);
            if (generation === state.healthEditGeneration)
              await view.webview.postMessage({
                type: "healthFindingOpenResult",
                requestId,
                success: true,
                completed: true,
                created,
              });
            return;
          }
          let prepared = await prepareHealthFinding(
            finding,
            mdPath,
            auditHealthFinding,
            resolveActivePair,
          );
          if (generation !== state.healthEditGeneration) return;
          if (
            state.cachedPropertiesState.documentHealth !== report ||
            state.cachedPropertiesState.propertiesFile !== mdPath
          )
            throw new Error(
              "The health report changed. Refresh and try again.",
            );
          const panel = openHealthIssueEditorPanel(
            extensionUri,
            prepared,
            (content, editor) => {
              const save = state.saveQueue.then(async () => {
                const resolvePair = async () => {
                  if (!healthEditors.has(editor) || !editor.active)
                    throw new Error(
                      "The issue editor is no longer active. Return to it and try again.",
                    );
                  const pair = await resolveDocPair(
                    prepared.session.target.document,
                  );
                  if (!healthEditors.has(editor) || !editor.active)
                    throw new Error(
                      "The issue editor is no longer active. Return to it and try again.",
                    );
                  return pair;
                };
                try {
                  await saveHealthIssueEdit(
                    prepared.session,
                    prepared.formatReplacement(content),
                    resolvePair,
                  );
                } catch (error) {
                  if (!(error instanceof StaleHealthIssueError)) throw error;
                  refreshHealthFinding(
                    prepared.session.pair.sourcePath,
                    prepared.session.target.document.uri.fsPath,
                  );
                  const refreshed = await prepareHealthFinding(
                    finding,
                    mdPath,
                    auditHealthFinding,
                    resolvePair,
                    true,
                  );
                  if (
                    refreshed.content !== prepared.content ||
                    refreshed.functionSource !== prepared.functionSource ||
                    refreshed.unsupportedReason ||
                    (finding.target.kind === "link" &&
                      refreshed.session.target.content !== prepared.session.target.content)
                  )
                    throw new Error(
                      "The health issue changed. Your edit was not saved; copy it and reopen the issue to review the latest content.",
                    );
                  prepared = refreshed;
                  await saveHealthIssueEdit(
                    prepared.session,
                    prepared.formatReplacement(content),
                    resolvePair,
                  );
                }
                refreshHealthFinding(
                  prepared.session.pair.sourcePath,
                  prepared.session.target.document.uri.fsPath,
                );
              });
              state.saveQueue = save.then(
                () => undefined,
                () => undefined,
              );
              return save;
            },
            () => {
              healthEditors.delete(panel);
            },
          );
          healthEditors.add(panel);
          await view.webview.postMessage({
            type: "healthFindingOpenResult",
            requestId,
            success: true,
          });
        } catch (error) {
          if (generation !== state.healthEditGeneration) return;
          console.error("Failed to prepare health issue edit:", error);
          await postErrorResult("healthFindingOpenResult", error, {
            requestId,
          });
          update(true);
        }
      })
      .catch((error: unknown) => {
        console.error("Failed to send health issue edit result:", error);
      });
    return;
  }

  if (message.type === "openProjectHealthFile") {
    if (
      !("index" in message) ||
      typeof message.index !== "number" ||
      !Number.isInteger(message.index) ||
      message.index < 0
    )
      return;
    let finding: { filePath: string; line: number } | undefined;
    if (
      "revision" in message &&
      message.revision === state.projectHealthReportRevision
    ) {
      const file = state.projectHealth?.files[message.index];
      if (file)
        finding = file.sourceFilePath
          ? { filePath: file.sourceFilePath, line: 0 }
          : file;
    }

    const selectedFinding = finding;
    void (async () => {
      try {
        if (!selectedFinding) {
          void vscode.window.showWarningMessage(
            "The health finding is no longer available. Refresh the dashboard and try again.",
          );
          return;
        }
        await openProjectHealthFile(
          selectedFinding.filePath,
          selectedFinding.line,
        );
      } catch (error) {
        console.error("Failed to open documentation health finding:", error);
        void vscode.window.showErrorMessage(
          `Failed to open health finding: ${getErrorMessage(error)}`,
        );
      }
    })();
    return;
  }
}
