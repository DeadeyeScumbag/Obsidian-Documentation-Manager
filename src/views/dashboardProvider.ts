import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";
import type { DocPanelProvider } from "./documentationPanel";
import {
  loadingFooter,
  loadingProps,
} from "./dashboardLoading";
import { createWebviewHtml } from "./webviewHtml";

/**
 * Initializes a dashboard webview with its loading layout and resource URIs.
 * @param view The webview view to initialize.
 * @param extensionUri The extension installation URI.
 * @environment Needs review. Observed imports: `vscode`, `./dashboardLoading`.
 */
export function initializeDashboardWebview(
  view: vscode.WebviewView,
  extensionUri: vscode.Uri,
): void {
  const resources = vscode.Uri.joinPath(extensionUri, "dist", "webview");
  view.webview.options = {
    enableScripts: true,
    localResourceRoots: [resources],
  };
  view.webview.html = createWebviewHtml(view.webview, resources, `  <div id="root">
    <main class="panel-shell">
      <div class="dashboard-panel" aria-busy="true">
        <section class="content-card" aria-labelledby="properties-title" aria-busy="true">${loadingProps}</section>
      </div>
      <div class="panel-bottom">
        <footer class="panel-footer" aria-busy="true">${loadingFooter}</footer>
        <nav class="panel-tabs" role="tablist" aria-label="ODM panel">
          <button type="button" role="tab" aria-selected="false" disabled>To Do</button>
          <button type="button" role="tab" aria-selected="true" disabled>Props</button>
          <button type="button" role="tab" aria-selected="false" disabled>Health</button>
          <button type="button" role="tab" aria-selected="false" disabled>Bugs</button>
        </nav>
      </div>
    </main>
  </div>`);
}

/**
 * Creates a dashboard provider that loads its implementation when a workspace is available.
 * @param extensionUri The extension installation URI.
 * @param load The function that loads the dashboard provider.
 * @param profile Records dashboard initialization phases.
 * @returns The deferred webview view provider and settings action.
 * @environment Needs review. Observed imports: `vscode`, `../errorMessage`.
 */
export function createDeferredDashboardProvider(
  extensionUri: vscode.Uri,
  load: () => Promise<DocPanelProvider>,
  profile: (phase: string) => void,
): vscode.WebviewViewProvider & { openSettings(): void } {
  let openSettings: (() => void) | undefined;
  return {
    openSettings() {
      if (openSettings) openSettings();
      else void vscode.window.showErrorMessage("Open the ODM dashboard to access settings.");
    },
    resolveWebviewView(view) {
      let disposed = false;
      let ready = false;
      let started = false;
      let attached = false;
      let settingsRequested = false;
      let initializationError: string | undefined;
      const postMessage = (message: object) => {
        void Promise.resolve(view.webview.postMessage(message)).then(
          (delivered) => {
            if (!delivered && !disposed) {
              console.error(
                "Failed to deliver documentation panel initialization status.",
              );
            }
          },
          (error: unknown) => {
            console.error(
              "Failed to deliver documentation panel initialization status:",
              error,
            );
          },
        );
      };
      const reportError = () => {
        if (ready && initializationError && !disposed) {
          postMessage({
            type: "initializationError",
            error: initializationError,
          });
        }
      };
      const requestSettings = () => {
        if (ready) postMessage({ type: "openDashboardSettings" });
        else settingsRequested = true;
      };
      openSettings = requestSettings;
      const messages = view.webview.onDidReceiveMessage((message: unknown) => {
        if (
          message &&
          typeof message === "object" &&
          "type" in message &&
          message.type === "ready"
        ) {
          ready = true;
          if (!attached) {
            profile("dashboard webview ready");
            reportError();
          }
          if (settingsRequested) {
            settingsRequested = false;
            postMessage({ type: "openDashboardSettings" });
          }
        }
      });
      const start = () => {
        if (disposed || started) return;
        if (!vscode.workspace.workspaceFolders?.length) {
          initializationError = "Open a workspace folder to use the dashboard.";
          reportError();
          return;
        }
        initializationError = undefined;
        if (ready) postMessage({ type: "initializing" });
        started = true;
        void load()
          .then((provider) => {
            if (disposed) return;
            provider.attachWebviewView(view, ready);
            attached = true;
            workspaceChanges.dispose();
          })
          .catch((error: unknown) => {
            if (disposed) return;
            console.error(
              "Failed to initialize the documentation panel:",
              error,
            );
            initializationError = getErrorMessage(error);
            reportError();
          });
      };
      const workspaceChanges =
        vscode.workspace.onDidChangeWorkspaceFolders(start);
      view.onDidDispose(() => {
        disposed = true;
        if (openSettings === requestSettings) openSettings = undefined;
        messages.dispose();
        workspaceChanges.dispose();
      });
      initializeDashboardWebview(view, extensionUri);
      profile("dashboard webview created");
      start();
    },
  };
}
