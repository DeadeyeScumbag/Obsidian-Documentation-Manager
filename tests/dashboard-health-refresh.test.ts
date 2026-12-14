import { beforeEach, describe, expect, it, vi } from "vitest";
import type { WebviewMessageContext } from "../src/views/documentationPanel";

const mocks = vi.hoisted(() => ({
  prepare: vi.fn(),
  save: vi.fn(),
  resolvePair: vi.fn(),
  getActivePair: vi.fn(),
  getDashboardPair: vi.fn(),
  issueEditorActive: vi.fn(),
  openEditor: vi.fn(),
}));

vi.mock("vscode", () => ({
  window: { showWarningMessage: vi.fn(), showErrorMessage: vi.fn() },
}));
vi.mock("../src/views/createMissingHealthDocument", () => ({
  createMissingHealthDoc: vi.fn(),
}));
vi.mock("../src/views/documentActions", () => ({
  getActiveDocPair: mocks.getActivePair,
  getDashboardDocPair: mocks.getDashboardPair,
  isHealthIssueEditorActive: mocks.issueEditorActive,
  openProjectHealthFile: vi.fn(),
  resolveDocPair: mocks.resolvePair,
}));
vi.mock("../src/views/healthFindingEditor", () => ({
  prepareHealthFinding: mocks.prepare,
}));
vi.mock("../src/views/healthIssueEditorPanel", () => ({
  openHealthIssueEditorPanel: mocks.openEditor,
}));
vi.mock("../src/views/healthIssueEdits", () => ({
  StaleHealthIssueError: class extends Error {},
  saveHealthIssueEdit: mocks.save,
}));

import { handleDashboardHealthMessage } from "../src/views/dashboardHealthMessages";
import { StaleHealthIssueError } from "../src/views/healthIssueEdits";

describe("health issue save refresh", () => {
  const pair = { sourcePath: "/src/file.ts", markdownPath: "/docs/file.md" };
  const finding = {
    filePath: pair.markdownPath,
    destination: "",
    target: { kind: "markdown", functionName: "run", sourceOffset: 0, field: "environment" },
  };
  const panel = { active: true, reveal: vi.fn() };
  const makePrepared = (content = "Needs review.", funcSource = "function run() {}") => ({
    content,
    functionSource: funcSource,
    session: {
      pair,
      target: { document: { uri: { fsPath: pair.markdownPath } }, content: "document" },
    },
    formatReplacement: (value: string) => value,
  });
  let onSave: (content: string, editor: typeof panel) => Promise<void>;
  let refresh: ReturnType<typeof vi.fn>;
  let context: WebviewMessageContext;

  beforeEach(() => {
    vi.clearAllMocks();
    panel.active = true;
    const report = { findings: [finding] };
    refresh = vi.fn();
    mocks.prepare.mockReset().mockResolvedValue(makePrepared());
    mocks.save.mockReset().mockResolvedValue(undefined);
    mocks.resolvePair.mockReset().mockResolvedValue(pair);
    mocks.getActivePair.mockReset().mockResolvedValue(pair);
    mocks.getDashboardPair.mockReset().mockResolvedValue(pair);
    mocks.issueEditorActive.mockReset().mockReturnValue(false);
    mocks.openEditor.mockImplementation((_uri, _prepared, save) => {
      onSave = save;
      return panel;
    });
    context = {
      view: { webview: { postMessage: vi.fn().mockResolvedValue(true) } },
      extensionUri: {},
      healthEditors: new Set(),
      state: {
        documentHealthRevision: 1,
        healthEditGeneration: 0,
        cachedPropertiesState: { documentHealth: report, propertiesFile: pair.markdownPath },
        saveQueue: Promise.resolve(),
      },
      postErrorResult: vi.fn(),
      update: vi.fn(),
      refreshRoot: vi.fn(),
      auditHealthFinding: vi.fn(),
      refreshHealthFinding: refresh,
    } as unknown as WebviewMessageContext;
  });

  async function open() {
    handleDashboardHealthMessage(
      { type: "openHealthFinding", index: 0, requestId: 1, revision: 1 } as { type: string },
      context,
    );
    await context.state.saveQueue;
  }

  it("refreshes and retries when the issue itself is unchanged", async () => {
    await open();
    const next = makePrepared();
    mocks.prepare.mockResolvedValueOnce(next);
    mocks.save.mockRejectedValueOnce(new StaleHealthIssueError()).mockResolvedValueOnce(undefined);
    await onSave("Edited.", panel);
    expect(mocks.prepare).toHaveBeenCalledTimes(2);
    expect(mocks.save).toHaveBeenLastCalledWith(next.session, "Edited.", expect.any(Function));
    expect(refresh).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["issue content", "Changed.", "function run() {}"],
    ["function", "Needs review.", "function run() { changed(); }"],
  ])("preserves the draft when the %s changed", async (_label, content, source) => {
    await open();
    mocks.prepare.mockResolvedValueOnce(makePrepared(content, source));
    mocks.save.mockRejectedValueOnce(new StaleHealthIssueError());
    await expect(onSave("Edited.", panel)).rejects.toThrow("Your edit was not saved");
    expect(mocks.save).toHaveBeenCalledOnce();
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("reports refresh failures without retrying the edit", async () => {
    await open();
    mocks.prepare.mockRejectedValueOnce(new Error("The health issue changed."));
    mocks.save.mockRejectedValueOnce(new StaleHealthIssueError());
    await expect(onSave("Edited.", panel)).rejects.toThrow("The health issue changed.");
    expect(mocks.save).toHaveBeenCalledOnce();
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("does not retry unrelated save errors", async () => {
    await open();
    mocks.save.mockRejectedValueOnce(new Error("Could not save."));
    await expect(onSave("Edited.", panel)).rejects.toThrow("Could not save.");
    expect(mocks.prepare).toHaveBeenCalledOnce();
    expect(refresh).not.toHaveBeenCalled();
  });

  it("opens another issue and keeps both editor sessions usable", async () => {
    const editors: Array<{
      panel: typeof panel;
      save: typeof onSave;
      close: () => void;
    }> = [];
    mocks.openEditor.mockImplementation((_uri, _prepared, save, close) => {
      const next = { active: true, reveal: vi.fn() };
      editors.push({ panel: next, save, close });
      return next;
    });
    await open();
    editors[0].panel.active = false;
    mocks.issueEditorActive.mockReturnValue(true);
    await open();
    expect(editors).toHaveLength(2);
    expect(mocks.prepare).toHaveBeenCalledTimes(2);
    const resolveActivePair = mocks.prepare.mock.calls[1][3] as () => Promise<unknown>;
    await expect(resolveActivePair()).resolves.toEqual(pair);
    expect(mocks.getDashboardPair).toHaveBeenCalledOnce();
    editors[1].close();
    editors[0].panel.active = true;
    await editors[0].save("First draft", editors[0].panel);
    const resolvePair = mocks.save.mock.calls.at(-1)?.[2] as () => Promise<unknown>;
    await expect(resolvePair()).resolves.toEqual(pair);
    editors[0].close();
    await expect(resolvePair()).rejects.toThrow("no longer active");
  });
});
