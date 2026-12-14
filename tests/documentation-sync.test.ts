// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/layout/OverlayScrollbar", () => ({
  OverlayScrollbar: () => null,
}));

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it("queues the current document and saves pending edits before syncing", async () => {
  vi.useFakeTimers();
  const postMessage = vi.fn();
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => {
    await import("../src/views/documentationPanelApp");
  });
  const state = {
    watcher: { status: "stopped" },
    documentationWatcher: { status: "stopped" },
    pendingFiles: [],
    settingGroups: [],
    componentKinds: [],
    propertiesFile: "/docs/file.md",
    hasSyncedMarkdown: true,
    hasDocumentBackup: true,
    componentSuggestion: "hook",
    properties: [
      {
        key: "componentType",
        type: "text",
        value: "generic",
        options: ["generic", "hook"],
      },
      { key: "lastReviewed", type: "date", value: "2026-12-06", options: [] },
      { key: "note", type: "text", value: "old", options: [] },
    ],
  };
  const send = (data: object) =>
    act(() => window.dispatchEvent(new MessageEvent("message", { data })));
  send({ type: "state", state });
  fireEvent.click(screen.getByRole("tab", { name: "Props" }));
  const suggestion = screen.getByText("Suggested component type:", {
    exact: false,
  });
  const component = screen.getByRole("combobox", { name: "componentType" });
  expect(suggestion.parentElement?.nextElementSibling).toBe(
    component.closest(".property-row"),
  );
  expect(screen.getByRole("button", { name: "Accept" }).textContent).toBe("✓");
  expect(screen.getByRole("button", { name: "Reject" }).className).toContain(
    "setting-remove-button",
  );
  const style = document.createElement("style");
  style.textContent = readFileSync(
    join(__dirname, "../src/views/documentationPanel.css"),
    "utf8",
  );
  document.head.appendChild(style);
  try {
    suggestion.style.setProperty("--vscode-charts-yellow", "#ffff00");
    expect(getComputedStyle(suggestion).color).toBe("rgb(255, 255, 0)");
    const hoverRule = [...(style.sheet?.cssRules ?? [])].find(
      (rule) =>
        rule instanceof CSSStyleRule &&
        rule.selectorText ===
          ".component-suggestion-accept:hover:not(:disabled)",
    );
    expect((hoverRule as CSSStyleRule | undefined)?.style.color).toContain(
      "--vscode-charts-green",
    );
  } finally {
    style.remove();
  }
  send({
    type: "state",
    state: {
      ...state,
      properties: state.properties.filter(
        (prop) => prop.key !== "lastReviewed",
      ),
    },
  });
  expect(
    screen.getByText("Suggested component type:", { exact: false })
      .parentElement?.nextElementSibling,
  ).toBe(
    screen.getByRole("combobox", { name: "componentType" }).closest("label"),
  );
  send({ type: "state", state });
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  const button = screen.getByRole("button", {
    name: "Sync document",
  }) as HTMLButtonElement;
  const restore = screen.getByRole("button", {
    name: "Restore previous document",
  }) as HTMLButtonElement;
  expect(restore.nextElementSibling).toBe(button);
  expect(button.parentElement).toBe(
    screen.getByRole("button", { name: "Open in Obsidian" }).parentElement,
  );
  send({ type: "state", state: { ...state, hasDocumentBackup: false } });
  expect(restore.disabled).toBe(true);
  send({ type: "state", state });
  postMessage.mockClear();
  fireEvent.click(restore);
  expect(postMessage).toHaveBeenCalledWith({
    type: "restoreDocument",
    filePath: "/docs/file.md",
  });
  expect(restore.disabled).toBe(true);
  expect(button.disabled).toBe(true);
  send({ type: "restoreDocumentResult", filePath: "/docs/file.md", success: true });
  expect(screen.getByText("Document restored.")).toBeTruthy();
  expect(restore.disabled).toBe(false);
  postMessage.mockClear();
  fireEvent.click(button);
  expect(postMessage).toHaveBeenCalledWith({
    type: "syncDocument",
    filePath: "/docs/file.md",
  });
  expect(button.disabled).toBe(true);
  send({
    type: "syncDocumentResult",
    filePath: "/docs/file.md",
    success: false,
    error: "Sync failed",
  });
  expect(button.disabled).toBe(false);
  expect(screen.getByText("Sync failed").className).toContain("error");

  fireEvent.click(screen.getByRole("tab", { name: /Props/ }));
  postMessage.mockClear();
  fireEvent.click(screen.getByRole("button", { name: "Accept" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "componentSuggestion",
    filePath: "/docs/file.md",
    suggestion: "hook",
    accept: true,
  });
  expect(
    (screen.getByRole("button", { name: "Reject" }) as HTMLButtonElement)
      .disabled,
  ).toBe(true);
  send({
    type: "componentSuggestionResult",
    filePath: "/docs/file.md",
    success: true,
  });
  fireEvent.click(screen.getByRole("button", { name: "Reject" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "componentSuggestion",
    filePath: "/docs/file.md",
    suggestion: "hook",
    accept: false,
  });
  send({
    type: "componentSuggestionResult",
    filePath: "/docs/file.md",
    success: true,
  });

  fireEvent.change(screen.getByRole("combobox", { name: "componentType" }), {
    target: { value: '"hook"' },
  });
  act(() => vi.advanceTimersByTime(401));
  const componentSave = postMessage.mock.calls
    .filter(([message]) => message.type === "saveProperties")
    .at(-1)?.[0];
  send({
    type: "saveResult",
    revision: componentSave.revision,
    success: true,
    cancelled: true,
    previousComponentType: "generic",
  });
  expect(
    (
      screen.getByRole("combobox", {
        name: "componentType",
      }) as HTMLSelectElement
    ).value,
  ).toBe('"generic"');
  expect(screen.getByText("Component type change cancelled.")).toBeTruthy();
  expect(
    (screen.getByRole("button", { name: "Accept" }) as HTMLButtonElement)
      .disabled,
  ).toBe(false);

  const note = screen.getByRole("textbox", { name: "note" });
  act(() => note.focus());
  fireEvent.change(note, { target: { value: "new" } });
  expect(restore.disabled).toBe(true);
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  postMessage.mockClear();
  fireEvent.click(button);
  const save = postMessage.mock.calls.find(
    ([message]) => message.type === "saveProperties",
  )?.[0];
  expect(save).toEqual(
    expect.objectContaining({
      filePath: "/docs/file.md",
      values: {
        componentType: "generic",
        lastReviewed: "2026-12-06",
        note: "new",
      },
    }),
  );
  expect(postMessage).not.toHaveBeenCalledWith(
    expect.objectContaining({ type: "syncDocument" }),
  );
  send({
    type: "saveResult",
    revision: save.revision,
    success: false,
    error: "Save failed",
  });
  expect(
    screen.getByText("Save failed", { selector: ".status-message" }),
  ).toBeTruthy();
  expect(postMessage).not.toHaveBeenCalledWith(
    expect.objectContaining({ type: "syncDocument" }),
  );

  fireEvent.click(button);
  const retry = postMessage.mock.calls
    .filter(([message]) => message.type === "saveProperties")
    .at(-1)?.[0];
  send({ type: "saveResult", revision: retry.revision, success: true });
  expect(postMessage).toHaveBeenCalledWith({
    type: "syncDocument",
    filePath: "/docs/file.md",
  });
  send({
    type: "syncDocumentResult",
    filePath: "/docs/file.md",
    success: true,
  });
  expect(screen.getByText("Document sync queued.")).toBeTruthy();

  fireEvent.click(screen.getByRole("tab", { name: /Props/ }));
  act(() => note.focus());
  fireEvent.change(note, { target: { value: "later" } });
  act(() => note.blur());
  postMessage.mockClear();
  act(() => vi.advanceTimersByTime(401));
  const inFlight = postMessage.mock.calls.find(
    ([message]) => message.type === "saveProperties",
  )?.[0];
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  fireEvent.click(button);
  expect(
    postMessage.mock.calls.filter(
      ([message]) => message.type === "saveProperties",
    ),
  ).toHaveLength(1);
  send({ type: "saveResult", revision: inFlight.revision, success: true });
  expect(postMessage).toHaveBeenCalledWith({
    type: "syncDocument",
    filePath: "/docs/file.md",
  });
  send({
    type: "syncDocumentResult",
    filePath: "/docs/file.md",
    success: true,
  });

  const allButton = screen.getByRole("button", {
    name: "Sync all documentation",
  }) as HTMLButtonElement;
  fireEvent.click(screen.getByRole("tab", { name: /Props/ }));
  act(() => note.focus());
  fireEvent.change(note, { target: { value: "before all" } });
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  postMessage.mockClear();
  fireEvent.click(allButton);
  const allSave = postMessage.mock.calls.find(
    ([message]) => message.type === "saveProperties",
  )?.[0];
  expect(allSave.values).toEqual({
    componentType: "generic",
    lastReviewed: "2026-12-06",
    note: "before all",
  });
  expect(postMessage).not.toHaveBeenCalledWith({ type: "syncAll" });
  expect(allButton.disabled).toBe(true);
  send({
    type: "saveResult",
    revision: allSave.revision,
    success: false,
    error: "Save failed",
  });
  expect(allButton.disabled).toBe(false);
  expect(
    screen.getAllByText("Save failed", { selector: ".status-message" }).length,
  ).toBeGreaterThan(0);

  fireEvent.click(allButton);
  const allRetry = postMessage.mock.calls
    .filter(([message]) => message.type === "saveProperties")
    .at(-1)?.[0];
  send({ type: "saveResult", revision: allRetry.revision, success: true });
  expect(postMessage).toHaveBeenCalledWith({ type: "syncAll" });
  send({ type: "syncAllResult", success: false, error: "Sync all failed" });
  expect(allButton.disabled).toBe(false);
  expect(screen.getByText("Sync all failed").className).toContain("error");
  send({ type: "syncState", state: { pendingFiles: [], currentFile: undefined } });
  expect(screen.getByText("Sync all failed")).toBeTruthy();

  send({
    type: "state",
    state: { ...state, propertiesFile: undefined, properties: undefined },
  });
  postMessage.mockClear();
  fireEvent.click(allButton);
  expect(postMessage).toHaveBeenCalledWith({ type: "syncAll" });
  send({ type: "syncState", state: { pendingFiles: ["src/next.ts"], currentFile: "src/file.ts" } });
  send({ type: "syncAllResult", success: true, count: 3 });
  expect(
    screen.getByText("Queued 3 source files for documentation sync."),
  ).toBeTruthy();
  expect(allButton.disabled).toBe(false);
  send({ type: "syncState", state: { pendingFiles: [], currentFile: "src/next.ts" } });
  expect(screen.getByText("Queued 3 source files for documentation sync.")).toBeTruthy();
  send({ type: "syncState", state: { pendingFiles: [], currentFile: undefined } });
  expect(screen.queryByText("Queued 3 source files for documentation sync.")).toBeNull();

  send({ type: "syncAllResult", success: true, count: 3 });
  expect(screen.queryByText("Queued 3 source files for documentation sync.")).toBeNull();
  send({ type: "syncAllResult", success: true, count: 0 });
  expect(screen.queryByText("Queued 0 source files for documentation sync.")).toBeNull();
  send({ type: "syncState", state: { pendingFiles: ["src/other.ts"], currentFile: undefined } });
  send({ type: "syncAllResult", success: true, count: 0 });
  expect(screen.queryByText("Queued 0 source files for documentation sync.")).toBeNull();
  expect(screen.queryByText("Pending syncs (1)")).toBeNull();
});
