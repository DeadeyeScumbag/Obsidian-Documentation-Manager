import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";
import { registerEditorDocument } from "../fileSync/editorDocumentContext";
import type { PreparedHealthFinding } from "./healthFindingEditor";

/**
 *
 * @param extensionUri
 * @param prepared
 * @param onSave
 * @param onClose
 * @returns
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
  const script = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(resources, "activityPanel.js"),
  );
  const style = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(resources, "activityPanel.css"),
  );
  const csp = `default-src 'none'; style-src ${panel.webview.cspSource}; script-src ${panel.webview.cspSource};`;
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
        title: prepared.title,
        content: prepared.content,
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
  panel.webview.html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="${style}">
</head>
<body class="health-editor-page">
  <div id="root" data-health-editor="true"></div>
  <script src="${script}"></script>
</body>
</html>`;
  return panel;
}
