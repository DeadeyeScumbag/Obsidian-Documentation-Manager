import { beforeEach, describe, expect, it, vi } from "vitest";

const vscode = vi.hoisted(() => {
  const first = { uri: { fsPath: "/workspace/first" } };
  const active = { uri: { fsPath: "/workspace/active" } };
  const resource = { fsPath: "/workspace/resource/src/file.ts" };

  return {
    first,
    active,
    resource,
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
    activeTextEditor: undefined,
  },
  EventEmitter: class {
    fire(): void {}
  },
}));

import { getActiveWorkspaceFolder } from "../src/config/config";

describe("getActiveWorkspaceFolder", () => {
  beforeEach(() => {
    vscode.getWorkspaceFolder.mockReset();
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
});
