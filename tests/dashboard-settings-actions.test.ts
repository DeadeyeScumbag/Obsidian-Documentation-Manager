// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("../src/views/components/layout/OverlayScrollbar", () => ({ OverlayScrollbar: () => null }));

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
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => { await import("../src/views/documentationPanelApp"); });
  act(() => {
    window.dispatchEvent(new MessageEvent("message", { data: {
      type: "state",
      state: {
        watcher: { status: "watching" }, documentationWatcher: { status: "watching" },
        pendingFiles: [], componentKinds: [],
        settingGroups: [{ title: "Scheduler Settings", settings: [] }],
      },
    } }));
  });
  fireEvent.click(screen.getByRole("tab", { name: "Settings" }));
  expect(postMessage).toHaveBeenCalledWith({ type: "setDashboardTab", settings: true });
  const button = screen.getByRole("button", { name: "Re-analyze" }) as HTMLButtonElement;
  fireEvent.click(button);
  expect(postMessage).toHaveBeenCalledWith({ type: "reanalyzeSchedulerDefaults" });
  expect(button.disabled).toBe(true);
  act(() => {
    window.dispatchEvent(new MessageEvent("message", { data: {
      type: "schedulerAnalysisResult", success: true,
    } }));
  });
  expect(button.disabled).toBe(false);
  fireEvent.click(screen.getByRole("tab", { name: /Activity/ }));
  expect(postMessage).toHaveBeenCalledWith({ type: "setDashboardTab", settings: false });
});
