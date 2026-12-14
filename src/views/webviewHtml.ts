import * as vscode from "vscode";
import { escapeHtml } from "./escapeHtml";

/**
 * Creates the HTML content for a VS Code webview with the specified resources and body content.
 * @param webview The VS Code webview instance.
 * @param resources The base URI for the webview resources.
 * @param body The HTML content to include within the body of the webview.
 * @param bodyClass An optional CSS class to apply to the body element.
 * @returns The complete HTML content as a string.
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
