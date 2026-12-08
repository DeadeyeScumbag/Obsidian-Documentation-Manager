// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/layout/OverlayScrollbar", () => ({ OverlayScrollbar: () => null }));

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
  await act(async () => { await import("../src/views/documentationPanelApp"); });
  const state = {
    watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
    pendingFiles: [], settingGroups: [], componentKinds: [],
    propertiesFile: "/docs/file.md", hasSyncedMarkdown: true,
    componentSuggestion: "hook",
    properties: [{ key: "note", type: "text", value: "old", options: [] }],
  };
  const send = (data: object) => act(() => window.dispatchEvent(new MessageEvent("message", { data })));
  send({ type: "state", state });
  const button = screen.getByRole("button", { name: "Sync document" }) as HTMLButtonElement;
  expect(button.parentElement).toBe(screen.getByRole("button", { name: "Open in Obsidian" }).parentElement);
  postMessage.mockClear();
  fireEvent.click(button);
  expect(postMessage).toHaveBeenCalledWith({ type: "syncDocument", filePath: "/docs/file.md" });
  expect(button.disabled).toBe(true);
  send({ type: "syncDocumentResult", filePath: "/docs/file.md", success: false, error: "Sync failed" });
  expect(button.disabled).toBe(false);
  expect(screen.getByText("Sync failed").className).toContain("error");

  postMessage.mockClear();
  fireEvent.click(screen.getByRole("button", { name: "Accept" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "componentSuggestion", filePath: "/docs/file.md", suggestion: "hook", accept: true,
  });
  expect((screen.getByRole("button", { name: "Reject" }) as HTMLButtonElement).disabled).toBe(true);
  send({ type: "componentSuggestionResult", filePath: "/docs/file.md", success: true });
  fireEvent.click(screen.getByRole("button", { name: "Reject" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "componentSuggestion", filePath: "/docs/file.md", suggestion: "hook", accept: false,
  });
  send({ type: "componentSuggestionResult", filePath: "/docs/file.md", success: true });

  const note = screen.getByRole("textbox", { name: "note" });
  act(() => note.focus());
  fireEvent.change(note, { target: { value: "new" } });
  postMessage.mockClear();
  fireEvent.click(button);
  const save = postMessage.mock.calls.find(([message]) => message.type === "saveProperties")?.[0];
  expect(save).toEqual(expect.objectContaining({ filePath: "/docs/file.md", values: { note: "new" } }));
  expect(postMessage).not.toHaveBeenCalledWith(expect.objectContaining({ type: "syncDocument" }));
  send({ type: "saveResult", revision: save.revision, success: false, error: "Save failed" });
  expect(screen.getByText("Save failed", { selector: ".status-message" })).toBeTruthy();
  expect(postMessage).not.toHaveBeenCalledWith(expect.objectContaining({ type: "syncDocument" }));

  fireEvent.click(button);
  const retry = postMessage.mock.calls.filter(([message]) => message.type === "saveProperties").at(-1)?.[0];
  send({ type: "saveResult", revision: retry.revision, success: true });
  expect(postMessage).toHaveBeenCalledWith({ type: "syncDocument", filePath: "/docs/file.md" });
  send({ type: "syncDocumentResult", filePath: "/docs/file.md", success: true });
  expect(screen.getByText("Document sync queued.")).toBeTruthy();

  act(() => note.focus());
  fireEvent.change(note, { target: { value: "later" } });
  act(() => note.blur());
  postMessage.mockClear();
  act(() => vi.advanceTimersByTime(401));
  const inFlight = postMessage.mock.calls.find(([message]) => message.type === "saveProperties")?.[0];
  fireEvent.click(button);
  expect(postMessage.mock.calls.filter(([message]) => message.type === "saveProperties")).toHaveLength(1);
  send({ type: "saveResult", revision: inFlight.revision, success: true });
  expect(postMessage).toHaveBeenCalledWith({ type: "syncDocument", filePath: "/docs/file.md" });
  send({ type: "syncDocumentResult", filePath: "/docs/file.md", success: true });

  const allButton = screen.getByRole("button", { name: "Sync all documentation" }) as HTMLButtonElement;
  act(() => note.focus());
  fireEvent.change(note, { target: { value: "before all" } });
  postMessage.mockClear();
  fireEvent.click(allButton);
  const allSave = postMessage.mock.calls.find(([message]) => message.type === "saveProperties")?.[0];
  expect(allSave.values).toEqual({ note: "before all" });
  expect(postMessage).not.toHaveBeenCalledWith({ type: "syncAll" });
  expect(allButton.disabled).toBe(true);
  send({ type: "saveResult", revision: allSave.revision, success: false, error: "Save failed" });
  expect(allButton.disabled).toBe(false);
  expect(screen.getAllByText("Save failed", { selector: ".status-message" }).length).toBeGreaterThan(0);

  fireEvent.click(allButton);
  const allRetry = postMessage.mock.calls.filter(([message]) => message.type === "saveProperties").at(-1)?.[0];
  send({ type: "saveResult", revision: allRetry.revision, success: true });
  expect(postMessage).toHaveBeenCalledWith({ type: "syncAll" });
  send({ type: "syncAllResult", success: false, error: "Sync all failed" });
  expect(allButton.disabled).toBe(false);
  expect(screen.getByText("Sync all failed").className).toContain("error");

  send({ type: "state", state: { ...state, propertiesFile: undefined, properties: undefined } });
  postMessage.mockClear();
  fireEvent.click(allButton);
  expect(postMessage).toHaveBeenCalledWith({ type: "syncAll" });
  send({ type: "syncAllResult", success: true, count: 3 });
  expect(screen.getByText("Queued 3 source files for documentation sync.")).toBeTruthy();
  expect(allButton.disabled).toBe(false);
});
