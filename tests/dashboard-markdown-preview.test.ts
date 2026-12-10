import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  folder: { uri: { fsPath: "/workspace" } },
  workspaceValue: undefined as unknown,
  globalValue: undefined as unknown,
  update: vi.fn(),
}));

vi.mock("vscode", () => ({
  ConfigurationTarget: { Workspace: 2 },
  workspace: {
    getConfiguration: (section: string) => {
      if (section === "workbench") {
        return {
          inspect: () => ({
            workspaceValue: mocks.workspaceValue,
            globalValue: mocks.globalValue,
          }),
          update: mocks.update,
        };
      }
      return { get: (_key: string, fallback: unknown) => fallback };
    },
  },
}));

vi.mock("../src/config", () => ({
  COMPONENT_KINDS: new Set<string>(),
  getActiveWorkspaceFolder: () => mocks.folder,
  requireActiveWorkspaceFolder: () => mocks.folder,
  getWorkspaceConfigurationTarget: () => 2,
}));

import {
  getSettingsState,
  saveConfigurationSetting,
} from "../src/views/dashboardSettings";

const key = "workspaceMarkdownPreview";
const preview = "vscode.markdown.preview.editor";

beforeEach(() => {
  mocks.workspaceValue = undefined;
  mocks.globalValue = undefined;
  mocks.update.mockReset().mockResolvedValue(undefined);
});

describe("workspace Markdown preview setting", () => {
  it("reads the workspace association and saves without changing other associations", async () => {
    mocks.workspaceValue = { "*.txt": "other.editor" };
    expect(getSettingsState([]).settingGroups[0].settings[0].value).toBe(false);
    await saveConfigurationSetting([], key, true);
    expect(mocks.update).toHaveBeenCalledWith(
      "editorAssociations",
      { "*.txt": "other.editor", "*.md": preview },
      2,
    );

    mocks.workspaceValue = { "*.txt": "other.editor", "*.md": preview };
    expect(getSettingsState([]).settingGroups[0].settings[0].value).toBe(true);
    await saveConfigurationSetting([], key, false);
    expect(mocks.update).toHaveBeenLastCalledWith(
      "editorAssociations",
      { "*.txt": "other.editor" },
      2,
    );
  });

  it("removes the workspace override when it is the only association", async () => {
    mocks.workspaceValue = { "*.md": preview };
    await saveConfigurationSetting([], key, false);
    expect(mocks.update).toHaveBeenCalledWith("editorAssociations", undefined, 2);
  });

  it("does not copy or change user-level associations", async () => {
    mocks.globalValue = { "*.md": "other.editor", "*.txt": "other.editor" };
    await saveConfigurationSetting([], key, true);
    expect(mocks.update).toHaveBeenCalledWith(
      "editorAssociations",
      { "*.md": preview },
      2,
    );
    expect(mocks.globalValue).toEqual({
      "*.md": "other.editor",
      "*.txt": "other.editor",
    });
  });

  it("does not overwrite a different Markdown editor association", async () => {
    mocks.workspaceValue = { "*.md": "other.editor" };
    await expect(saveConfigurationSetting([], key, true)).rejects.toThrow(
      "already has a Markdown editor association",
    );
    await saveConfigurationSetting([], key, false);
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("surfaces invalid values and update failures", async () => {
    await expect(saveConfigurationSetting([], key, "true")).rejects.toThrow(
      "Invalid value",
    );
    mocks.update.mockRejectedValue(new Error("Cannot write workspace settings"));
    await expect(saveConfigurationSetting([], key, true)).rejects.toThrow(
      "Cannot write workspace settings",
    );
  });
});
