import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";
import type { DocPanelProvider } from "../src/views/documentationPanel";

const mocks = vi.hoisted(() => ({
  folders: [{ uri: {} }] as { uri: object }[],
  workspaceListeners: new Set<() => void>(),
}));

vi.mock("vscode", () => ({
  Uri: { joinPath: () => "resource" },
  workspace: {
    get workspaceFolders() {
      return mocks.folders;
    },
    onDidChangeWorkspaceFolders: (listener: () => void) => {
      mocks.workspaceListeners.add(listener);
      return { dispose: () => mocks.workspaceListeners.delete(listener) };
    },
  },
}));

import { createDeferredDashboardProvider } from "../src/views/dashboardProvider";
import {
  loadingFooter,
  loadingProps,
} from "../src/views/dashboardLoading";

function createView() {
  const listeners = new Set<(message: { type: string }) => void>();
  let dispose: () => void = () => undefined;
  const view = {
    webview: {
      options: {},
      html: "",
      cspSource: "test",
      asWebviewUri: () => "resource",
      postMessage: vi.fn(async (_message: object) => true),
      onDidReceiveMessage: (listener: (message: { type: string }) => void) => {
        listeners.add(listener);
        return { dispose: () => listeners.delete(listener) };
      },
    },
    onDidDispose: (listener: () => void) => {
      dispose = listener;
    },
  };
  return {
    view,
    sendReady: () =>
      listeners.forEach((listener) => listener({ type: "ready" })),
    dispose: () => dispose(),
    listeners,
  };
}

describe("deferred dashboard provider", () => {
  beforeEach(() => {
    mocks.folders = [{ uri: {} }];
    mocks.workspaceListeners.clear();
  });

  it("renders immediately and forwards readiness before or after attachment", async () => {
    for (const readyBeforeAttachment of [true, false]) {
      const { view, sendReady, listeners, dispose } = createView();
      let release!: (provider: DocPanelProvider) => void;
      const load = vi.fn(
        () =>
          new Promise<DocPanelProvider>((resolve) => {
            release = resolve;
          }),
      );
      const readyAfterAttachment = vi.fn();
      const attach = vi.fn(() => {
        view.webview.onDidReceiveMessage(readyAfterAttachment);
      });
      const provider = createDeferredDashboardProvider(
        {} as vscode.Uri,
        load,
        () => undefined,
      );
      provider.resolveWebviewView(
        view as unknown as vscode.WebviewView,
        {} as vscode.WebviewViewResolveContext,
        {} as vscode.CancellationToken,
      );
      expect(view.webview.html).toContain("Loading properties…");
      expect(view.webview.html).not.toContain('class="status-card"');
      expect(view.webview.html).toContain(loadingProps);
      expect(view.webview.html).toContain(loadingFooter);
      expect(view.webview.html).toContain("default-src 'none'; style-src test; script-src test;");
      expect(view.webview.html).toContain('<link rel="stylesheet" href="resource">');
      expect(view.webview.html).toContain('<script src="resource"></script>');
      expect(view.webview.html.indexOf('class="panel-footer"')).toBeLessThan(
        view.webview.html.indexOf('class="panel-tabs"'),
      );
      expect(load).toHaveBeenCalledOnce();
      if (readyBeforeAttachment) sendReady();
      release({
        attachWebviewView: attach,
      } as unknown as DocPanelProvider);
      await vi.waitFor(() =>
        expect(attach).toHaveBeenCalledWith(view, readyBeforeAttachment),
      );
      expect(listeners.size).toBe(2);
      if (!readyBeforeAttachment) {
        provider.openSettings();
        expect(view.webview.postMessage).not.toHaveBeenCalledWith({ type: "openDashboardSettings" });
        sendReady();
        expect(view.webview.postMessage).toHaveBeenCalledWith({ type: "openDashboardSettings" });
        expect(readyAfterAttachment).toHaveBeenCalledWith({ type: "ready" });
      }
      dispose();
    }
  });

  it("opens settings after readiness, including requests made before attachment", async () => {
    const { view, sendReady, dispose } = createView();
    let release!: (provider: DocPanelProvider) => void;
    const provider = createDeferredDashboardProvider(
      {} as vscode.Uri,
      () => new Promise<DocPanelProvider>((resolve) => { release = resolve; }),
      () => undefined,
    );
    provider.resolveWebviewView(
      view as unknown as vscode.WebviewView,
      {} as vscode.WebviewViewResolveContext,
      {} as vscode.CancellationToken,
    );
    provider.openSettings();
    expect(view.webview.postMessage).not.toHaveBeenCalled();
    sendReady();
    expect(view.webview.postMessage).toHaveBeenCalledWith({ type: "openDashboardSettings" });
    const attach = vi.fn();
    release({ attachWebviewView: attach } as unknown as DocPanelProvider);
    await vi.waitFor(() => expect(attach).toHaveBeenCalled());
    view.webview.postMessage.mockClear();
    provider.openSettings();
    expect(view.webview.postMessage).toHaveBeenCalledWith({ type: "openDashboardSettings" });
    dispose();
  });

  it("reports a missing workspace and starts when a folder opens", async () => {
    mocks.folders = [];
    const { view, sendReady, dispose } = createView();
    const attach = vi.fn();
    const load = vi.fn(
      async () =>
        ({
          attachWebviewView: attach,
        }) as unknown as DocPanelProvider,
    );
    const provider = createDeferredDashboardProvider(
      {} as vscode.Uri,
      load,
      () => undefined,
    );
    provider.resolveWebviewView(
      view as unknown as vscode.WebviewView,
      {} as vscode.WebviewViewResolveContext,
      {} as vscode.CancellationToken,
    );
    sendReady();
    expect(view.webview.postMessage).toHaveBeenCalledWith({
      type: "initializationError",
      error: "Open a workspace folder to use the dashboard.",
    });
    expect(load).not.toHaveBeenCalled();
    mocks.folders = [{ uri: {} }];
    mocks.workspaceListeners.forEach((listener) => listener());
    expect(view.webview.postMessage).toHaveBeenCalledWith({
      type: "initializing",
    });
    await vi.waitFor(() => expect(attach).toHaveBeenCalledWith(view, true));
    dispose();
  });

  it("reports initialization failures after the webview becomes ready", async () => {
    const { view, sendReady, dispose } = createView();
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const provider = createDeferredDashboardProvider(
      {} as vscode.Uri,
      async () => {
        throw new Error("Runtime failed");
      },
      () => undefined,
    );
    provider.resolveWebviewView(
      view as unknown as vscode.WebviewView,
      {} as vscode.WebviewViewResolveContext,
      {} as vscode.CancellationToken,
    );
    await vi.waitFor(() => expect(log).toHaveBeenCalled());
    sendReady();
    expect(view.webview.postMessage).toHaveBeenCalledWith({
      type: "initializationError",
      error: "Runtime failed",
    });
    dispose();
    log.mockRestore();
  });

  it("does not attach a provider after the view is disposed", async () => {
    const { view, dispose, listeners } = createView();
    let release!: (provider: DocPanelProvider) => void;
    const load = () =>
      new Promise<DocPanelProvider>((resolve) => {
        release = resolve;
      });
    const attach = vi.fn();
    const provider = createDeferredDashboardProvider(
      {} as vscode.Uri,
      load,
      () => undefined,
    );
    provider.resolveWebviewView(
      view as unknown as vscode.WebviewView,
      {} as vscode.WebviewViewResolveContext,
      {} as vscode.CancellationToken,
    );
    dispose();
    release({
      attachWebviewView: attach,
    } as unknown as DocPanelProvider);
    await Promise.resolve();
    expect(attach).not.toHaveBeenCalled();
    expect(listeners.size).toBe(0);
    expect(mocks.workspaceListeners.size).toBe(0);
  });
});
