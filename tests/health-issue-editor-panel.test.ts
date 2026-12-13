import { beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  receive: undefined as ((message: unknown) => void) | undefined,
  close: undefined as (() => void) | undefined,
  closeHandlers: [] as Array<() => void>,
  postMessage: vi.fn(),
  showErrorMessage: vi.fn(),
  panel: {
    viewType: "source-doc-watcher.healthIssueEditor",
    active: true,
    onDidChangeViewState: () => ({ dispose: vi.fn() }),
    webview: {
      cspSource: "webview:",
      html: "",
      asWebviewUri: (uri: string) => uri,
      postMessage: vi.fn(),
      onDidReceiveMessage: (callback: (message: unknown) => void) => { mocks.receive = callback; },
    },
    onDidDispose: (callback: () => void) => {
      mocks.closeHandlers.push(callback);
      mocks.close = () => mocks.closeHandlers.forEach((handler) => handler());
    },
    dispose: vi.fn(() => { mocks.panel.active = false; mocks.close?.(); }),
  },
  createWebviewPanel: vi.fn(),
}));

vi.mock("vscode", () => ({
  Uri: { joinPath: (...parts: string[]) => parts.join("/") },
  ViewColumn: { Active: -1 },
  window: {
    createWebviewPanel: mocks.createWebviewPanel,
    showErrorMessage: mocks.showErrorMessage,
  },
}));

import { openHealthIssueEditorPanel } from "../src/views/healthIssueEditorPanel";
import { getEditorDocument } from "../src/fileSync/editorDocumentContext";
import type { PreparedHealthFinding } from "../src/views/healthFindingEditor";
import type * as vscode from "vscode";

const prepared = {
  title: "Fix issue",
  description: "Explain the issue.",
  exampleLabel: "Expected Markdown example",
  expectedExample: "[Guide](./guide.md)",
  content: "Original.",
  functionSource: "function run() {}",
  functionLanguage: "typescript",
  unsupportedReason: undefined,
  session: { pair: { sourcePath: "/src/file.ts", markdownPath: "/docs/file.md" } },
} as PreparedHealthFinding;

beforeEach(() => {
  mocks.receive = undefined;
  mocks.close = undefined;
  mocks.closeHandlers = [];
  mocks.panel.active = true;
  mocks.panel.dispose.mockClear();
  mocks.panel.webview.postMessage.mockReset().mockResolvedValue(true);
  mocks.createWebviewPanel.mockReset().mockReturnValue(mocks.panel);
  mocks.showErrorMessage.mockReset();
});

it("initializes on readiness and closes without saving on cancel or tab close", async () => {
  const onSave = vi.fn();
  const onClose = vi.fn();
  openHealthIssueEditorPanel("extension" as unknown as vscode.Uri, prepared, onSave, onClose);
  expect(mocks.panel.webview.html).toContain("default-src 'none'; style-src webview:; script-src webview:;");
  expect(mocks.panel.webview.html).toContain('<link rel="stylesheet" href="extension/dist/webview/activityPanel.css">');
  expect(mocks.panel.webview.html).toContain('<body class="health-editor-page">');
  expect(mocks.panel.webview.html).toContain('<script src="extension/dist/webview/activityPanel.js"></script>');
  expect(getEditorDocument("source-doc-watcher.healthIssueEditor")).toBe("/src/file.ts");
  expect(mocks.panel.webview.postMessage).not.toHaveBeenCalled();
  expect(mocks.createWebviewPanel.mock.calls[0][3]).toMatchObject({ retainContextWhenHidden: true });
  mocks.receive?.({ type: "ready" });
  await vi.waitFor(() => expect(mocks.panel.webview.postMessage).toHaveBeenCalledWith({
    type: "healthEditorInit", description: "Explain the issue.",
    exampleLabel: "Expected Markdown example", expectedExample: "[Guide](./guide.md)",
    content: "Original.", functionSource: "function run() {}",
    functionLanguage: "typescript", unsupportedReason: undefined,
  }));
  mocks.receive?.({ type: "cancel" });
  expect(onClose).toHaveBeenCalledOnce();
  expect(getEditorDocument("source-doc-watcher.healthIssueEditor")).toBeUndefined();
  expect(onSave).not.toHaveBeenCalled();
});

it("reports a save error and permits retry before closing on success", async () => {
  const onSave = vi.fn().mockRejectedValueOnce(new Error("File changed.")).mockResolvedValueOnce(undefined);
  const onClose = vi.fn();
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
  try {
    openHealthIssueEditorPanel("extension" as unknown as vscode.Uri, prepared, onSave, onClose);
    mocks.receive?.({ type: "save", content: "Edited." });
    await vi.waitFor(() => expect(mocks.panel.webview.postMessage).toHaveBeenCalledWith({
      type: "healthEditorSaveError", error: "File changed.",
    }));
    expect(onClose).not.toHaveBeenCalled();
    mocks.receive?.({ type: "save", content: "Edited again." });
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(onSave).toHaveBeenCalledTimes(2);
  } finally {
    consoleError.mockRestore();
  }
});

it("does not start duplicate saves and reports failures after the tab closes", async () => {
  let rejectSave: (error: Error) => void = () => undefined;
  const onSave = vi.fn(() => new Promise<void>((_resolve, reject) => { rejectSave = reject; }));
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
  try {
    openHealthIssueEditorPanel("extension" as unknown as vscode.Uri, prepared, onSave, vi.fn());
    mocks.receive?.({ type: "save", content: "Edited." });
    mocks.receive?.({ type: "save", content: "Again." });
    expect(onSave).toHaveBeenCalledOnce();
    mocks.panel.dispose();
    rejectSave(new Error("File changed."));
    await vi.waitFor(() => expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      "Failed to save health issue edit: File changed.",
    ));
  } finally {
    consoleError.mockRestore();
  }
});
