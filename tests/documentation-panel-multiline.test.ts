// @vitest-environment jsdom
import { act, fireEvent, screen, within } from "@testing-library/react";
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

it("defers autosaves while text or multiline properties are focused", async () => {
  vi.useFakeTimers();
  const saveRevisions: number[] = [];
  const postMessage = vi.fn((message: { type: string; revision?: number }) => {
    if (message.type === "saveProperties" && message.revision !== undefined)
      saveRevisions.push(message.revision);
  });
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => {
    await import("../src/views/documentationPanelApp");
  });
  expect(screen.getByRole("tab", { name: "To Do", selected: true })).toBeTruthy();
  expect(screen.getByRole("tabpanel", { name: "To Do" })).toBeTruthy();
  expect(screen.queryByRole("region", { name: /watcher/i })).toBeNull();
  const style = document.createElement("style");
  style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
  document.head.append(style);
  try {
    const panelStyle = getComputedStyle(screen.getByRole("tabpanel", { name: "To Do" }));
    expect(panelStyle.flexGrow).toBe("1");
    expect(panelStyle.alignContent).toBe("start");
  } finally {
    style.remove();
  }
  const state = {
    watcher: { status: "stopped" },
    documentationWatcher: { status: "stopped" },
    pendingFiles: [],
    settingGroups: [],
    componentKinds: [],
    propertiesFile: "/docs/file.md",
    hasSyncedMarkdown: true,
    properties: [
      { key: "sizes", type: "list", value: [2], options: [] },
      { key: "note", type: "text", value: "old", options: [] },
      { key: "enabled", type: "checkbox", value: false, options: [] },
      {
        key: "broken",
        type: "text",
        value: "fallback",
        options: [],
        invalidValue: true,
      },
      { key: "nested", value: "value: true", options: [], readOnly: true },
    ],
  };
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "state",
          state,
        },
      }),
    );
  });
  expect(screen.getByRole("tab", { name: "To Do", selected: true })).toBeTruthy();
  expect(screen.queryByRole("region", { name: /watcher/i })).toBeNull();
  fireEvent.click(screen.getByRole("tab", { name: "Props" }));
  expect(
    screen.getByText(
      'Existing value for "broken" is invalid. Edit the field to replace it.',
    ),
  ).toBeTruthy();
  expect(screen.getByRole("textbox", { name: /nested/ })).toHaveProperty(
    "readOnly",
    true,
  );
  postMessage.mockClear();
  fireEvent.click(screen.getByRole("button", { name: "Add custom property" }));
  fireEvent.change(screen.getByLabelText("Name"), {
    target: { value: "priority" },
  });
  fireEvent.change(screen.getByLabelText("Type"), {
    target: { value: "number" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add property" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "addProperty",
    filePath: "/docs/file.md",
    requestId: 1,
    name: "priority",
    field: { type: "number", default: 0, validValues: [] },
  });
  expect(screen.getByRole("button", { name: "Add property" })).toHaveProperty(
    "disabled",
    true,
  );
  act(() =>
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "addPropertyResult",
          filePath: "/docs/file.md",
          requestId: 0,
          success: true,
        },
      }),
    ),
  );
  expect(screen.getByRole("button", { name: "Add property" })).toHaveProperty(
    "disabled",
    true,
  );
  act(() =>
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "addPropertyResult",
          filePath: "/docs/file.md",
          requestId: 1,
          success: false,
          error: "Name already in use.",
        },
      }),
    ),
  );
  expect(screen.getByText("Name already in use.")).toBeTruthy();
  postMessage.mockClear();
  const input = screen.getByRole("textbox", { name: "sizes" });
  fireEvent.click(screen.getByRole("checkbox", { name: "enabled" }));
  act(() => input.focus());
  fireEvent.click(
    screen.getByRole("button", { name: "Remove sizes value 2 (1)" }),
  );
  fireEvent.change(input, { target: { value: "3" } });
  fireEvent.keyDown(input, { key: "Enter" });
  act(() => vi.advanceTimersByTime(1000));
  expect(postMessage).not.toHaveBeenCalled();
  const note = screen.getByRole("textbox", { name: "note" });
  act(() => note.focus());
  fireEvent.change(note, { target: { value: "new" } });
  const propsTab = screen.getByRole("tab", { name: "Props, Unsaved changes" });
  expect(within(propsTab).getByRole("status").querySelector("svg")).toBeTruthy();
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "state",
          state: {
            ...state,
            properties: [
              ...state.properties,
              { key: "priority", type: "number", value: 7, options: [] },
            ],
          },
        },
      }),
    );
  });
  expect(
    (screen.getByRole("spinbutton", { name: "priority" }) as HTMLInputElement)
      .value,
  ).toBe("7");
  act(() => vi.advanceTimersByTime(1000));
  expect(postMessage).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(note);
  act(() => note.blur());
  act(() => vi.advanceTimersByTime(401));
  expect(postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      type: "saveProperties",
      filePath: "/docs/file.md",
      values: { sizes: [3], note: "new", enabled: true, priority: 7 },
    }),
  );
  postMessage.mockClear();
  const broken = screen.getByRole("textbox", { name: "broken" });
  act(() => broken.focus());
  fireEvent.change(broken, { target: { value: "repaired" } });
  act(() => broken.blur());
  act(() => vi.advanceTimersByTime(401));
  expect(postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      type: "saveProperties",
      values: expect.objectContaining({ broken: "repaired" }),
    }),
  );
  postMessage.mockClear();
  act(() => input.focus());
  fireEvent.change(input, { target: { value: "1e999" } });
  act(() => input.blur());
  expect(screen.getByRole("alert").textContent).toBe("Enter a finite number.");
  fireEvent.click(screen.getByRole("checkbox", { name: "enabled" }));
  act(() => vi.advanceTimersByTime(401));
  expect(postMessage).not.toHaveBeenCalled();
  act(() => input.focus());
  fireEvent.change(input, { target: { value: "4" } });
  fireEvent.keyDown(input, { key: "Enter" });
  act(() => input.blur());
  act(() => vi.advanceTimersByTime(401));
  expect(postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      type: "saveProperties",
      values: expect.objectContaining({ sizes: [3, 4], enabled: false }),
    }),
  );
  act(() => input.focus());
  fireEvent.change(input, { target: { value: "unfinished" } });
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "state",
          state: { ...state, propertiesFile: "/docs/other.md" },
        },
      }),
    );
  });
  expect(
    (screen.getByRole("textbox", { name: "sizes" }) as HTMLInputElement).value,
  ).toBe("");
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "state",
          state: {
            ...state,
            propertiesFile: "/docs/third.md",
            properties: [
              { key: "note", type: "text", value: "old", options: [] },
              {
                key: "priority",
                type: "number",
                value: 3,
                options: [],
                documentOnly: true,
              },
            ],
          },
        },
      }),
    );
  });
  expect(screen.queryByRole("button", { name: "Remove note" })).toBeNull();
  expect(
    screen.getByRole("button", { name: "Remove priority" }),
  ).toHaveProperty("disabled", true);
  act(() => {
    for (const revision of saveRevisions) {
      window.dispatchEvent(
        new MessageEvent("message", {
          data: { type: "saveResult", revision, success: true },
        }),
      );
    }
  });
  postMessage.mockClear();
  fireEvent.click(screen.getByRole("button", { name: "Remove priority" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "removeProperty",
    filePath: "/docs/third.md",
    requestId: 1,
    name: "priority",
  });
  expect(document.querySelector("form")?.hasAttribute("inert")).toBe(true);
  act(() =>
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "removePropertyResult",
          filePath: "/docs/third.md",
          requestId: 0,
          success: true,
        },
      }),
    ),
  );
  expect(document.querySelector("form")?.hasAttribute("inert")).toBe(true);
  act(() =>
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "removePropertyResult",
          filePath: "/docs/third.md",
          requestId: 1,
          success: false,
          error: "Cannot remove.",
        },
      }),
    ),
  );
  expect(screen.getByText("Cannot remove.")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Remove priority" }));
  act(() =>
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "removePropertyResult",
          filePath: "/docs/third.md",
          requestId: 2,
          success: true,
        },
      }),
    ),
  );
  expect(screen.queryByRole("button", { name: "Remove priority" })).toBeNull();
  expect(screen.getByRole("textbox", { name: "note" })).toBeTruthy();

  const thirdState = {
    ...state,
    propertiesFile: "/docs/third.md",
    properties: [{ key: "note", type: "text", value: "old", options: [] }],
  };
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "state", state: thirdState },
  })));
  postMessage.mockClear();
  fireEvent.change(screen.getByRole("textbox", { name: "note" }), {
    target: { value: "draft" },
  });
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "state", state: { ...thirdState, previewReadOnly: true } },
  })));
  act(() => vi.advanceTimersByTime(1000));
  expect(postMessage).not.toHaveBeenCalledWith(
    expect.objectContaining({ type: "saveProperties" }),
  );
  expect(screen.getByRole("textbox", { name: "note" })).toHaveProperty("value", "draft");
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "state", state: thirdState },
  })));
  act(() => vi.advanceTimersByTime(401));
  expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
    type: "saveProperties", filePath: "/docs/third.md", values: { note: "draft" },
  }));
});
