import * as vscode from "vscode";
import { escapeHtml } from "./escapeHtml";

/**
 *
 * @param webview
 * @param resources
 * @param body
 * @param bodyClass
 * @returns
 * @environment Needs review. Observed imports: `vscode`, `./escapeHtml`.
 */
export function createWebviewHtml(
  webview: vscode.Webview,
  resources: vscode.Uri,
  body: string,
  bodyClass?: string,
): string {
  const script = webview.asWebviewUri(
    vscode.Uri.joinPath(resources, "activityPanel.js"),
  );
  const style = webview.asWebviewUri(
    vscode.Uri.joinPath(resources, "activityPanel.css"),
  );
  const csp = `default-src 'none'; style-src ${webview.cspSource}; script-src ${webview.cspSource};`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="${style}">
</head>
<body${bodyClass ? ` class="${escapeHtml(bodyClass)}"` : ""}>
${body}
  <script src="${script}"></script>
</body>
</html>`;
}
