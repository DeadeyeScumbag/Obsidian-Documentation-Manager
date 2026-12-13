// @vitest-environment jsdom
import { createElement } from "react";
import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/HealthIssueEditor", () => ({
  HealthIssueEditor: ({ content, functionSource: funcSource, functionLanguage: funcLanguage, busy, error, onSave, onCancel }: {
    content: string; functionSource?: string; functionLanguage?: string; busy: boolean; error?: string;
    onSave: (content: string) => void; onCancel: () => void;
  }) => createElement("main", null,
    createElement("span", null, content),
    createElement("pre", null, funcSource),
    createElement("span", null, funcLanguage),
    error && createElement("span", { role: "alert" }, error),
    createElement("button", { disabled: busy, onClick: () => onSave("Edited.") }, "Save issue"),
    createElement("button", { disabled: busy, onClick: onCancel }, "Cancel issue")),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("health-editor-window");
  document.documentElement.style.removeProperty("font-size");
  document.body.replaceChildren();
});

it("initializes the tab, retains content on save failure and permits retry or cancel", async () => {
  const postMessage = vi.fn();
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  document.documentElement.style.fontSize = "20px";
  vi.stubGlobal("innerHeight", 400);
  document.body.innerHTML = '<div id="root" data-health-editor="true"></div>';
  await act(async () => { await import("../src/views/documentationPanelApp"); });
  expect(postMessage).toHaveBeenCalledWith({ type: "ready" });
  const receive = (data: object) => act(() => {
    window.dispatchEvent(new MessageEvent("message", { data }));
  });
  receive({ type: "healthEditorInit", content: "Original.", functionSource: "function run() {}", functionLanguage: "javascript" });
  const scrollbar = screen.getByRole("scrollbar", { hidden: true });
  expect(scrollbar.getAttribute("aria-controls")).toBe("root");
  expect(scrollbar.style.top).toBe("20px");
  expect(scrollbar.style.height).toBe("360px");
  expect(screen.getByText("Original.")).toBeTruthy();
  expect(screen.getByText("function run() {}")).toBeTruthy();
  expect(screen.getByText("javascript")).toBeTruthy();
  fireEvent.click(screen.getByText("Save issue"));
  expect(postMessage).toHaveBeenCalledWith({ type: "save", content: "Edited." });
  expect((screen.getByText("Save issue") as HTMLButtonElement).disabled).toBe(true);
  receive({ type: "healthEditorSaveError", error: "File changed." });
  expect(screen.getByRole("alert").textContent).toBe("File changed.");
  expect(screen.getByText("Original.")).toBeTruthy();
  fireEvent.click(screen.getByText("Save issue"));
  expect(postMessage).toHaveBeenCalledTimes(3);
  receive({ type: "healthEditorSaveError", error: "File changed." });
  fireEvent.click(screen.getByText("Cancel issue"));
  expect(postMessage).toHaveBeenCalledWith({ type: "cancel" });
});
