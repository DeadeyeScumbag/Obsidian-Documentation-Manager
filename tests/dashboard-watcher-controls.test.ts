// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/layout/OverlayScrollbar", () => ({
  OverlayScrollbar: () => null,
}));

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it("controls each watcher independently and displays its own result", async () => {
  const postMessage = vi.fn();
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => {
    await import("../src/views/documentationPanelApp");
  });
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "state",
          state: {
            watcher: { status: "watching" },
            documentationWatcher: { status: "watching" },
            pendingFiles: [],
            settingGroups: [],
            componentKinds: [],
          },
        },
      }),
    );
  });
  const source = screen.getByRole("button", {
    name: "Pause source watcher",
  }) as HTMLButtonElement;
  const docs = screen.getByRole("button", {
    name: "Pause documentation watcher",
  }) as HTMLButtonElement;
  const docsSection = screen.getByRole("region", { name: "Documentation watcher" });
  act(() => {
    window.dispatchEvent(new MessageEvent("message", {
      data: { type: "documentationWatcherStatus", watcher: { status: "starting" } },
    }));
  });
  expect(docsSection.textContent).toContain("starting");
  expect(docs.disabled).toBe(true);
  act(() => {
    window.dispatchEvent(new MessageEvent("message", {
      data: { type: "documentationWatcherStatus", watcher: { status: "watching" } },
    }));
  });
  expect(docsSection.textContent).toContain("watching");
  expect(docs.disabled).toBe(false);
  fireEvent.click(docs);
  expect(postMessage).toHaveBeenCalledWith({
    type: "setWatcherPaused",
    target: "documentation",
    paused: true,
  });
  expect(docs.disabled).toBe(true);
  expect(source.disabled).toBe(false);
  fireEvent.click(source);
  expect(postMessage).toHaveBeenCalledWith({
    type: "setWatcherPaused",
    target: "source",
    paused: true,
  });
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "watcherControlResult",
          target: "documentation",
          success: true,
          watcher: { status: "paused" },
        },
      }),
    );
  });
  expect(
    screen.getByRole("button", { name: "Resume documentation watcher" }),
  ).toBeTruthy();
  expect(source.disabled).toBe(true);
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "watcherControlResult",
          target: "source",
          success: false,
          error: "Source failed",
          watcher: { status: "watching" },
        },
      }),
    );
  });
  expect(source.disabled).toBe(false);
  expect(
    screen
      .getByText("Source failed")
      .closest("section")
      ?.getAttribute("aria-label"),
  ).toBe("Source watcher");
});
