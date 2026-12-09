// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/layout/OverlayScrollbar", () => ({
  OverlayScrollbar: () => null,
}));

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it("places function filtering first under Markdown Generation", () => {
  const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
    contributes: {
      configuration: Array<{
        title: string;
        properties: Record<string, { order?: number }>;
      }>;
    };
  };
  const markdownGeneration = manifest.contributes.configuration.find(
    ({ title }) => title === "Markdown Generation",
  );
  const key = "source-doc-watcher.includeNonExportedFunctions";

  expect(markdownGeneration?.properties[key]?.order).toBe(0);
  expect(Object.keys(markdownGeneration?.properties ?? {})[0]).toBe(key);
});

it("reports tab changes and runs scheduler analysis from Settings", async () => {
  const postMessage = vi.fn();
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => {
    await import("../src/views/documentationPanelApp");
  });
  const state = {
    watcher: { status: "watching" },
    documentationWatcher: { status: "watching" },
    pendingFiles: [],
    componentKinds: [],
    settingGroups: [{ title: "Scheduler Settings", settings: [] }],
    propertiesFile: "/workspace/docs/first.md",
    documentName: "First",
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
  fireEvent.click(screen.getByRole("button", { name: "Expand Project details" }));
  fireEvent.click(screen.getByRole("button", { name: "Expand Document: First details" }));
  fireEvent.click(screen.getByRole("tab", { name: "Settings" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "setDashboardTab",
    settings: true,
  });
  const settingsGroup = screen.getByText("Scheduler Settings").closest("details")!;
  expect(settingsGroup.open).toBe(false);
  fireEvent.click(screen.getByText("Scheduler Settings"));
  expect(settingsGroup.open).toBe(true);
  const button = screen.getByRole("button", {
    name: "Re-analyze",
  }) as HTMLButtonElement;
  fireEvent.click(button);
  expect(postMessage).toHaveBeenCalledWith({
    type: "reanalyzeSchedulerDefaults",
  });
  expect(button.disabled).toBe(true);
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: {
          type: "schedulerAnalysisResult",
          success: true,
        },
      }),
    );
  });
  expect(button.disabled).toBe(false);
  fireEvent.click(screen.getByRole("tab", { name: /Activity/ }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "setDashboardTab",
    settings: false,
  });
  expect(screen.getByRole("button", { name: "Collapse Project details" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Collapse Document: First details" })).toBeTruthy();
  act(() => {
    window.dispatchEvent(new MessageEvent("message", {
      data: { type: "state", state: { ...state, propertiesFile: "/workspace/docs/second.md", documentName: "Second" } },
    }));
  });
  expect(screen.getByRole("button", { name: "Collapse Document: Second details" })).toBeTruthy();
  fireEvent.click(screen.getByRole("tab", { name: "Settings" }));
  expect(settingsGroup.open).toBe(true);
});
