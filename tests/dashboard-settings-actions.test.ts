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
  const mdGeneration = manifest.contributes.configuration.find(
    ({ title }) => title === "Markdown Generation",
  );
  const key = "source-doc-watcher.includeNonExportedFunctions";

  expect(mdGeneration?.properties[key]?.order).toBe(0);
  expect(Object.keys(mdGeneration?.properties ?? {})[0]).toBe(key);
});

it("adds a settings cog to the dashboard title", () => {
  const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
    contributes: {
      commands: Array<{ command: string; icon?: string }>;
      menus: { "view/title": Array<{ command: string; when: string; group: string }> };
    };
  };
  const command = "source-doc-watcher.openDashboardSettings";
  expect(manifest.contributes.commands).toContainEqual(expect.objectContaining({ command, icon: "$(gear)" }));
  expect(manifest.contributes.menus["view/title"]).toContainEqual({
    command, when: "view == source-doc-watcher.dashboard", group: "navigation",
  });
});

it("opens settings, returns to the previous tab, and runs scheduler analysis", async () => {
  const postMessage = vi.fn();
  vi.stubGlobal("acquireVsCodeApi", () => ({ postMessage }));
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  document.body.innerHTML = '<div id="root"></div>';
  await act(async () => {
    await import("../src/views/documentationPanelApp");
  });
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "initializationError", error: "Open a workspace." },
  })));
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "openDashboardSettings" },
  })));
  expect(screen.getByRole("alert").textContent).toBe("Open a workspace.");
  fireEvent.click(screen.getByRole("button", { name: "Back to dashboard" }));
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "initializing" },
  })));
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
  expect(screen.queryByRole("button", { name: "Expand Project details" })).toBeNull();
  fireEvent.click(screen.getByRole("tab", { name: "Health" }));
  expect(screen.getByRole("heading", { name: "Project" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Document: First" })).toBeTruthy();
  expect(screen.queryByRole("tab", { name: "Settings" })).toBeNull();
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "openDashboardSettings" },
  })));
  expect(screen.getByRole("heading", { name: "Settings" })).toBeTruthy();
  expect(screen.queryByRole("tablist")).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Back to dashboard" }));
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
  fireEvent.click(screen.getByRole("button", { name: "Back to dashboard" }));
  expect(postMessage).toHaveBeenCalledWith({
    type: "setDashboardTab",
    settings: false,
  });
  expect(screen.getByRole("tab", { name: "Health", selected: true })).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Health" }));
  expect(screen.getByRole("heading", { name: "Project" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Document: First" })).toBeTruthy();
  act(() => {
    window.dispatchEvent(new MessageEvent("message", {
      data: { type: "state", state: { ...state, propertiesFile: "/workspace/docs/second.md", documentName: "Second" } },
    }));
  });
  expect(screen.getByRole("heading", { name: "Document: Second" })).toBeTruthy();
  act(() => window.dispatchEvent(new MessageEvent("message", {
    data: { type: "openDashboardSettings" },
  })));
  expect(settingsGroup.open).toBe(true);
});
