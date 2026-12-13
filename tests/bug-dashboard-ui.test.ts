// @vitest-environment jsdom
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { BugSummary } from "../src/views/components/display/BugSummary";
import { BugsPanel } from "../src/views/components/BugsPanel";
import type { BugDashboardReport } from "../src/views/bugDashboard";

afterEach(cleanup);

const report: BugDashboardReport = {
  repository: "acme/app", label: "bug", checkedAt: 1234, stale: false,
  bugs: [{
    key: "issue-12", title: "Broken cache", descriptions: ["Failure in run"],
    issueUrl: "https://github.com/acme/app/issues/12", issueNumber: 12, status: "open",
    locations: [{
      sourcePath: "/workspace/src/cache.ts", sourceLine: 3, functionName: "run",
      documentationPath: "/docs/src/cache.md", documentationLine: 4,
    }],
  }, {
    key: "local", title: "Local bug", descriptions: ["Local bug"], status: "local",
    locations: [{ sourcePath: "/workspace/src/local.ts", sourceLine: 0 }],
  }],
};

it("shows deduplicated bug descriptions and opens GitHub, source, and document targets", () => {
  const open = vi.fn();
  render(createElement(BugSummary, { report, onOpen: open }));
  expect(screen.getByText("2 active bugs.")).toBeTruthy();
  expect(screen.getByText("Broken cache")).toBeTruthy();
  expect(screen.getByRole("list").classList.contains("native-scrollbar")).toBe(true);
  expect(screen.getByText("Failure in run")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "GitHub #12" }));
  expect(open).toHaveBeenLastCalledWith(0, 0, "github");
  fireEvent.click(screen.getByRole("button", { name: "run · src/cache.ts" }));
  expect(open).toHaveBeenLastCalledWith(0, 0, "source");
  fireEvent.click(screen.getByRole("button", { name: "Open documentation for run" }));
  expect(open).toHaveBeenLastCalledWith(0, 0, "documentation");
  expect(screen.getAllByRole("button", { name: /Open documentation/ })).toHaveLength(1);
});

it("shows stale/error information without hiding cached bugs", () => {
  render(createElement(BugSummary, {
    report: { ...report, stale: true, error: "Offline", localError: "Cannot read source" },
    onOpen: vi.fn(),
  }));
  expect(screen.getByRole("status").textContent).toContain("Cached results may be stale");
  expect(screen.getAllByRole("alert").map((element) => element.textContent)).toEqual(["Offline", "Cannot read source"]);
  expect(screen.getByText("Broken cache")).toBeTruthy();
});

it("clears bug cards when the report has no bugs", () => {
  const { rerender } = render(createElement(BugSummary, { report, onOpen: vi.fn() }));
  expect(screen.getByText("Broken cache")).toBeTruthy();

  rerender(createElement(BugSummary, {
    report: { repository: "acme/app", label: "bug", checkedAt: 1234, stale: false, bugs: [] },
    onOpen: vi.fn(),
  }));
  expect(screen.queryByText("Broken cache")).toBeNull();
  expect(screen.queryByText("Local bug")).toBeNull();
  expect(screen.getByRole("status").textContent).toBe("0 active bugs.");
});

it("renders Bugs as a dedicated panel and disables duplicate refreshes while loading", () => {
  const refresh = vi.fn();
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [], bugs: report, bugsLoading: false,
  };
  const { rerender } = render(createElement(BugsPanel, {
    state, hidden: false, onRefresh: refresh, onOpen: vi.fn(),
  }));
  expect(screen.getByText("Broken cache")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Refresh bugs" }));
  expect(refresh).toHaveBeenCalledOnce();
  rerender(createElement(BugsPanel, {
    state: { ...state, bugsLoading: true }, hidden: false, onRefresh: refresh, onOpen: vi.fn(),
  }));
  expect((screen.getByRole("button", { name: "Refresh bugs" }) as HTMLButtonElement).disabled).toBe(true);
  expect(screen.getByRole("status").textContent).toContain("Refreshing bugs");
});

it("keeps the Bugs card content-sized when the panel has extra height", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
  document.head.append(style);
  try {
    const state = {
      watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
      pendingFiles: [], settingGroups: [], componentKinds: [], bugs: report,
    };
    render(createElement(BugsPanel, { state, hidden: false, onRefresh: vi.fn(), onOpen: vi.fn() }));
    expect(getComputedStyle(screen.getByRole("tabpanel")).alignContent).toBe("start");
    const list = screen.getByRole("list");
    expect(getComputedStyle(list).maxHeight).toBe("none");
    expect(getComputedStyle(list).overflowY).toBe("visible");
  } finally {
    style.remove();
  }
});
