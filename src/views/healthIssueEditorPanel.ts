import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";
import { registerEditorDocument } from "../fileSync/editorDocumentContext";
import type { PreparedHealthFinding } from "./healthFindingEditor";
import { createWebviewHtml } from "./webviewHtml";

/**
 * Opens a webview panel for editing a health issue, providing the necessary context and handling save and close actions.
 * @param extensionUri The URI of the extension, used to resolve local resources.
 * @param prepared The prepared health finding containing the edit session and related metadata.
 * @param onSave Callback invoked when the user saves the edited content.
 * @param onClose Callback invoked when the editor panel is closed.
 * @returns The created webview panel for the health issue editor.
 * @environment Needs review. Observed imports: `vscode`, `../errorMessage`.
 */
export function openHealthIssueEditorPanel(
  extensionUri: vscode.Uri,
  prepared: PreparedHealthFinding,
  onSave: (content: string, panel: vscode.WebviewPanel) => Promise<void>,
  onClose: () => void,
): vscode.WebviewPanel {
  const resources = vscode.Uri.joinPath(extensionUri, "dist", "webview");
  const panel = vscode.window.createWebviewPanel(
    "source-doc-watcher.healthIssueEditor",
    prepared.title,
    vscode.ViewColumn.Active,
    {
      enableScripts: true,
      localResourceRoots: [resources],
      retainContextWhenHidden: true,
    },
  );
  registerEditorDocument(panel, prepared.session.pair.sourcePath);
  let disposed = false;
  let saving = false;
  const post = async (message: object) => {
    if (disposed) return;
    if (!(await panel.webview.postMessage(message)))
      throw new Error("Could not communicate with the issue editor.");
  };
  panel.onDidDispose(() => {
    disposed = true;
    onClose();
  });
  panel.webview.onDidReceiveMessage((message: unknown) => {
    if (!message || typeof message !== "object" || !("type" in message)) return;
    if (message.type === "ready") {
      void post({
        type: "healthEditorInit",
        description: prepared.description,
        exampleLabel: prepared.exampleLabel,
        expectedExample: prepared.expectedExample,
        content: prepared.content,
        functionSource: prepared.functionSource,
        functionLanguage: prepared.functionLanguage,
        unsupportedReason: prepared.unsupportedReason,
      }).catch((error: unknown) => {
        console.error("Failed to initialize the issue editor:", error);
        void vscode.window.showErrorMessage(
          `Failed to initialize the issue editor: ${getErrorMessage(error)}`,
        );
      });
    } else if (message.type === "cancel" && !saving) {
      panel.dispose();
    } else if (
      message.type === "save" &&
      "content" in message &&
      typeof message.content === "string" &&
      !saving
    ) {
      saving = true;
      void onSave(message.content, panel)
        .then(
          () => {
            if (!disposed) panel.dispose();
          },
          async (error: unknown) => {
            console.error("Failed to save health issue edit:", error);
            if (disposed) {
              void vscode.window.showErrorMessage(
                `Failed to save health issue edit: ${getErrorMessage(error)}`,
              );
              return;
            }
            saving = false;
            await post({
              type: "healthEditorSaveError",
              error: getErrorMessage(error),
            });
          },
        )
        .catch((error: unknown) => {
          console.error("Failed to report health issue save result:", error);
          void vscode.window.showErrorMessage(
            `Failed to report health issue save result: ${getErrorMessage(error)}`,
          );
        });
    }
  });
  panel.webview.html = createWebviewHtml(
    panel.webview,
    resources,
    '  <div id="root" data-health-editor="true"></div>',
    "health-editor-page",
  );
  return panel;
}
