import { beforeEach, describe, expect, it, vi } from "vitest";

const vscode = vi.hoisted(() => {
  const first = { uri: { fsPath: "/workspace/first" } };
  const active = { uri: { fsPath: "/workspace/active" } };
  const resource = { fsPath: "/workspace/resource/src/file.ts" };

  return {
    first,
    active,
    resource,
    activeTextEditor: undefined as { document: { uri: { fsPath: string; scheme: string } } } | undefined,
    workspaceFolders: [first, active],
    getWorkspaceFolder: vi.fn(),
  };
});

vi.mock("vscode", () => ({
  workspace: {
    workspaceFolders: vscode.workspaceFolders,
    getWorkspaceFolder: vscode.getWorkspaceFolder,
  },
  window: {
    get activeTextEditor() {
      return vscode.activeTextEditor;
    },
  },
  EventEmitter: class {
    fire(): void {}
  },
}));

import { getActiveWorkspaceFolder } from "../src/config/config";

describe("getActiveWorkspaceFolder", () => {
  beforeEach(() => {
    vscode.getWorkspaceFolder.mockReset();
    vscode.activeTextEditor = undefined;
  });

  it("uses the workspace folder containing an explicit resource", () => {
    vscode.getWorkspaceFolder.mockReturnValue(vscode.active);

    expect(getActiveWorkspaceFolder(vscode.resource as never)).toBe(
      vscode.active,
    );
  });

  it("falls back to the first workspace folder without an active resource", () => {
    expect(getActiveWorkspaceFolder()).toBe(vscode.first);
  });

  it("uses the active editor's workspace when available", () => {
    vscode.activeTextEditor = { document: { uri: { fsPath: "/workspace/active/file.ts", scheme: "file" } } };
    vscode.getWorkspaceFolder.mockReturnValue(vscode.active);
    expect(getActiveWorkspaceFolder()).toBe(vscode.active);
  });

  it.each(["search-editor", "output", "file"])(
    "falls back when the active %s document does not belong to a workspace",
    (scheme) => {
      vscode.activeTextEditor = { document: { uri: { fsPath: "/outside/search", scheme } } };
      expect(getActiveWorkspaceFolder()).toBe(vscode.first);
    },
  );

  it("does not substitute another workspace for an explicit external resource", () => {
    expect(getActiveWorkspaceFolder(vscode.resource as never)).toBeUndefined();
  });
});
