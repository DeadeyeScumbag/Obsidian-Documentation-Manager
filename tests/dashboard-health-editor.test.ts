// @vitest-environment jsdom
import { createElement } from "react";
import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/ActivityPanel", () => ({
  ActivityPanel: ({ onRefreshBugs, onOpenBug }: {
    onRefreshBugs: () => void;
    onOpenBug: (i: number, location: number, target: "source") => void;
  }) => createElement("div", null,
    createElement("button", { onClick: onRefreshBugs }, "Refresh bugs"),
    createElement("button", { onClick: () => onOpenBug(0, 1, "source") }, "Open bug")),
}));
vi.mock("../src/views/components/DocHealthPanel", () => ({
  DocHealthPanel: ({ onOpenFinding, onOpenFile, onRefreshProjectHealth, actionStatus, hidden }: {
    onOpenFinding: (i: number) => void; onOpenFile: (i: number) => void;
    onRefreshProjectHealth: () => void; actionStatus: string; hidden: boolean;
  }) => createElement("div", { hidden },
    createElement("button", { onClick: () => onOpenFinding(0) }, "Issue"),
    createElement("button", { onClick: () => onOpenFile(0) }, "Health file"),
    createElement("button", { onClick: onRefreshProjectHealth }, "Refresh project health"),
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
  expect(screen.getByRole("tab", { name: "Bugs" }).textContent).toBe("Bugs");
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  expect(screen.getByRole("tab", { name: "Health" }).getAttribute("aria-selected")).toBe("true");
  const receive = (data: object) => act(() => {
    window.dispatchEvent(new MessageEvent("message", { data }));
  });
  receive({ type: "state", state: {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [], documentHealthRevision: 7, projectHealthRevision: 5,
  } });
  fireEvent.click(screen.getByText("Refresh project health"));
  expect(postMessage).toHaveBeenCalledWith({ type: "refreshProjectHealth" });
  fireEvent.click(screen.getByText("Health file"));
  expect(postMessage).toHaveBeenCalledWith({ type: "openProjectHealthFile", index: 0, revision: 5 });
  fireEvent.click(screen.getByText("Issue"));
  expect(postMessage).toHaveBeenCalledWith({ type: "openHealthFinding", index: 0, requestId: 1, revision: 7 });
  receive({ type: "healthFindingOpenResult", requestId: 2, success: false, error: "Stale result." });
  expect(screen.queryByText("Stale result.")).toBeNull();
  receive({ type: "healthFindingOpenResult", requestId: 1, success: true });
  expect(screen.queryByText("Save issue")).toBeNull();
  receive({ type: "state", state: {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [], documentHealthRevision: 8,
    documentHealth: { findings: [{ category: "document", filePath: "/docs/file.md", line: 0, destination: "", message: "Missing document", target: { kind: "document", markdownPath: "/docs/file.md" } }] },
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
  receive({ type: "state", state: {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [], bugsRevision: 9,
  } });
  fireEvent.click(screen.getByText("Refresh bugs"));
  expect(postMessage).toHaveBeenCalledWith({ type: "refreshBugs" });
  fireEvent.click(screen.getByText("Open bug"));
  expect(postMessage).toHaveBeenCalledWith({ type: "openBug", index: 0, location: 1, target: "source", revision: 9 });
  const bug = { key: "local", title: "Bug", descriptions: [], status: "local", locations: [] };
  const state = {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [],
  };
  receive({ type: "state", state: { ...state, bugs: { label: "bug", stale: false, bugs: [bug, { ...bug, key: "other" }] } } });
  expect(screen.getByRole("tab", { name: "Bugs, 2 active bugs" }).textContent).toBe("Bugs2");
  receive({ type: "state", state: { ...state, bugs: { label: "bug", stale: false, bugs: [bug] } } });
  expect(screen.getByRole("tab", { name: "Bugs, 1 active bug" }).textContent).toBe("Bugs1");
  receive({ type: "state", state: { ...state, bugs: { label: "bug", stale: false, bugs: [] } } });
  const emptyTab = screen.getByRole("tab", { name: "Bugs, 0 active bugs" });
  expect(emptyTab.textContent).toBe("Bugs");
  expect(emptyTab.querySelector(".tab-count-badge")).toBeNull();
  const projectFinding = { category: "link", filePath: "/docs/other.md", line: 0, destination: "", message: "Broken link", target: { kind: "link", format: "markdown", occurrence: 0 } };
  const documentFinding = { ...projectFinding, category: "example", filePath: "/docs/file.md", message: "Missing example" };
  const projectHealth = { score: 50, sourceCount: 1, files: [{ filePath: "/docs/other.md", label: "other.md", line: 0, issueCount: 1, findings: [projectFinding] }] };
  receive({ type: "state", state: { ...state, projectHealth } });
  expect(screen.getByRole("tab", { name: "Health" }).querySelector(".health-count-badge")).toBeNull();
  receive({ type: "state", state: { ...state, projectHealth, documentHealth: { score: 50, pairedDocument: true, checks: [], findings: [documentFinding] } } });
  const healthTab = screen.getByRole("tab", { name: "Health, 1 issue, info severity" });
  expect(healthTab.textContent).toBe("Health1");
  expect(healthTab.querySelector(".health-count-badge")?.getAttribute("data-health-tone")).toBe("info");
  receive({ type: "state", state: { ...state, projectHealth, documentHealth: { score: 100, pairedDocument: true, checks: [], findings: [] } } });
  expect(screen.getByRole("tab", { name: "Health" }).querySelector(".health-count-badge")).toBeNull();

  const task = { line: 2, source: "- [ ] Task", label: "Task", checked: false, headings: [] };
  receive({ type: "state", state: {
    ...state, propertiesFile: "/docs/file.md", documentName: "file",
    completionTasks: [task], completionStats: { checked: 0, total: 1, percent: 0 },
  } });
  expect(screen.getAllByRole("tab").map((tab) => tab.id)).toEqual([
    "todo-tab", "dashboard-tab", "doc-health-tab", "bugs-tab",
  ]);
  fireEvent.click(screen.getByRole("tab", { name: "To Do" }));
  expect(screen.getByRole("tabpanel", { name: "To Do" }).id).toBe("todo-panel");
  fireEvent.click(screen.getByRole("checkbox", { name: "Task" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "saveTask", filePath: "/docs/file.md", line: 2, source: "- [ ] Task", checked: true,
  });
  expect(screen.getByRole("checkbox", { name: "Task" })).toHaveProperty("checked", true);
  receive({ type: "taskSaveResult", filePath: "/docs/file.md", line: 2, success: false, error: "Save failed" });
  expect(screen.getByRole("checkbox", { name: "Task" })).toHaveProperty("checked", false);
  expect(screen.getByRole("alert").textContent).toBe("Save failed");
  fireEvent.click(screen.getByRole("checkbox", { name: "Task" }));
  receive({ type: "taskSaveResult", filePath: "/docs/file.md", line: 2, success: true });
  expect(screen.getByRole("checkbox", { name: "Task" })).toHaveProperty("checked", true);
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  expect(screen.queryByRole("checkbox", { name: "Task" })).toBeNull();

  const heading = { line: 0, level: 1, label: "To Do" };
  const tasks = [
    { ...task, headings: [heading] },
    { ...task, line: 3, source: "- [ ] Other", label: "Other", headings: [heading] },
  ];
  receive({ type: "state", state: {
    ...state, propertiesFile: "/docs/file.md", completionTasks: tasks,
    completionStats: { checked: 0, total: 2, percent: 0 },
  } });
  fireEvent.click(screen.getByRole("tab", { name: "To Do" }));
  postMessage.mockClear();
  fireEvent.click(screen.getByRole("checkbox", { name: "Task" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "Other" }));
  expect(screen.getByText("No tasks")).toBeTruthy();
  expect(postMessage).toHaveBeenCalledTimes(1);
  receive({ type: "taskSaveResult", filePath: "/docs/file.md", line: 2, success: true });
  expect(postMessage).toHaveBeenCalledWith({
    type: "saveTask", filePath: "/docs/file.md", line: 3, source: "- [ ] Other", checked: true,
  });
  receive({ type: "taskSaveResult", filePath: "/docs/file.md", line: 3, success: true });
  expect(screen.getByText("No tasks")).toBeTruthy();
});
