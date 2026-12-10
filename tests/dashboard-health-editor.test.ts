// @vitest-environment jsdom
import { createElement } from "react";
import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/ActivityPanel", () => ({
  ActivityPanel: ({ onOpenHealthFinding, actionStatus }: {
    onOpenHealthFinding: (index: number) => void; actionStatus: string;
  }) => createElement("div", null,
    createElement("button", { onClick: () => onOpenHealthFinding(0) }, "Issue"),
    createElement("span", { role: "status" }, actionStatus)),
}));
vi.mock("../src/views/components/SettingsPanel", () => ({ SettingsPanel: () => null }));
vi.mock("../src/views/components/layout/OverlayScrollbar", () => ({ OverlayScrollbar: () => null }));
vi.mock("../src/views/components/HealthIssueEditor", () => ({
  HealthIssueEditor: ({ title, content, busy, error, onSave, onCancel }: {
    title: string; content: string; busy: boolean; error?: string;
    onSave: (content: string) => void; onCancel: () => void;
  }) => createElement("div", { role: "dialog" },
    createElement("span", null, title),
    createElement("span", null, content),
    error && createElement("span", { role: "alert" }, error),
    createElement("button", { disabled: busy, onClick: () => onSave("Edited.") }, "Save issue"),
    createElement("button", { disabled: busy, onClick: onCancel }, "Cancel issue")),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it("requests an editor tab and reports generation results", async () => {
  const postMessage = vi.fn();
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => { await import("../src/views/documentationPanelApp"); });
  const receive = (data: object) => act(() => {
    window.dispatchEvent(new MessageEvent("message", { data }));
  });
  receive({ type: "state", state: {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [], documentHealthRevision: 7,
  } });
  fireEvent.click(screen.getByText("Issue"));
  expect(postMessage).toHaveBeenCalledWith({ type: "openHealthFinding", index: 0, requestId: 1, revision: 7 });
  receive({ type: "healthFindingOpenResult", requestId: 2, success: false, error: "Stale result." });
  expect(screen.queryByText("Stale result.")).toBeNull();
  receive({ type: "healthFindingOpenResult", requestId: 1, success: true });
  expect(screen.queryByText("Save issue")).toBeNull();
  receive({ type: "state", state: {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [], documentHealthRevision: 8,
    documentHealth: { findings: [{ target: { kind: "document" } }] },
  } });
  fireEvent.click(screen.getByText("Issue"));
  expect(screen.getByText("Generating documentation…")).toBeTruthy();
  receive({ type: "healthFindingOpenResult", requestId: 2, success: true, completed: true, created: true });
  expect(screen.getByText("Documentation generated.")).toBeTruthy();
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByText("Issue"));
  receive({ type: "healthFindingOpenResult", requestId: 3, success: false, error: "Template unavailable." });
  expect(screen.getByText("Template unavailable.")).toBeTruthy();
  expect(screen.queryByRole("dialog")).toBeNull();
});
