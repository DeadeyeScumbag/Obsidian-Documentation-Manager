// @vitest-environment jsdom
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { DocumentationFindingTarget, DocumentationHealthReport } from "../src/fileSync/markdown/documentationHealth";
import {
  HealthSummary,
  ProjectHealthSummary,
  summarizeDocHealthIssues,
} from "../src/views/components/display/HealthSummary";
import { DocHealthPanel } from "../src/views/components/DocHealthPanel";
import { TodoPanel } from "../src/views/components/TodoPanel";
import { PanelTabs } from "../src/views/components/layout/PanelTabs";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const targets: Record<DocumentationHealthReport["findings"][number]["category"], DocumentationFindingTarget> = {
  document: { kind: "document", markdownPath: "/workspace/docs/file.md" },
  link: { kind: "link", format: "markdown", occurrence: 0 },
  jsdoc: { kind: "jsdoc", functionName: "run", sourceOffset: 0, field: "description" },
  description: { kind: "markdown", functionName: "run", sourceOffset: 0, field: "description" },
  contract: { kind: "markdown", functionName: "run", sourceOffset: 0, field: "sideEffects" },
  example: { kind: "markdown", functionName: "run", sourceOffset: 0, field: "example" },
};

it("summarizes the current document's findings using the highest severity", () => {
  const finding = (category: "example" | "jsdoc" | "link", line: number) => ({
    category, line, filePath: "/workspace/docs/file.md", destination: "",
    target: targets[category], message: `${category} issue`,
  });
  const info = finding("example", 1);
  const warning = finding("jsdoc", 2);
  const document = { score: 50, pairedDocument: true, checks: [], findings: [info, warning] };
  const error = finding("link", 3);
  expect(summarizeDocHealthIssues({ ...document, findings: [info, warning, error] }))
    .toEqual({ count: 3, severity: "error" });
  expect(summarizeDocHealthIssues(document)).toEqual({ count: 2, severity: "warning" });
  expect(summarizeDocHealthIssues({ ...document, findings: [info] }))
    .toEqual({ count: 1, severity: "info" });
  expect(summarizeDocHealthIssues()).toEqual({ count: 0, severity: undefined });
});

it.each([
  ["error", "rgb(241, 76, 76)"],
  ["warning", "rgb(209, 134, 22)"],
  ["info", "rgb(204, 167, 0)"],
] as const)("uses the %s health color for the tab badge", (severity, color) => {
  const style = document.createElement("style");
  style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
  document.head.append(style);
  try {
    render(createElement(PanelTabs, {
      activeTab: "dashboard", healthCount: 2, healthSeverity: severity,
      saveStatus: "", saveError: false, onChange: vi.fn(),
    }));
    const tab = screen.getByRole("tab", { name: `Health, 2 issues, ${severity} severity` });
    const badge = tab.querySelector(".health-count-badge")!;
    expect(badge.getAttribute("data-health-tone")).toBe(severity);
    expect(getComputedStyle(badge).backgroundColor).toBe(color);
  } finally {
    style.remove();
  }
});

it("wraps whole tabs while keeping their titles on one line", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
  document.head.append(style);
  try {
    render(createElement(PanelTabs, {
      activeTab: "dashboard", healthCount: 2, healthSeverity: "warning",
      bugCount: 3, saveStatus: "", saveError: false, onChange: vi.fn(),
    }));
    const tablist = getComputedStyle(screen.getByRole("tablist"));
    expect(tablist.display).toBe("flex");
    expect(tablist.flexWrap).toBe("wrap");
    for (const tab of screen.getAllByRole("tab"))
      expect(getComputedStyle(tab).whiteSpace).toBe("nowrap");
    const health = screen.getByRole("tab", { name: "Health, 2 issues, warning severity" });
    expect(getComputedStyle(health.querySelector(".tab-count-badge")!).flexShrink).toBe("0");
  } finally {
    style.remove();
  }
});

it("lets the document health findings fill remaining card space", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
  document.head.append(style);
  try {
    render(createElement(DocHealthPanel, {
      state: {
        watcher: { status: "stopped" }, documentationWatcher: { status: "stopped" },
        pendingFiles: [], settingGroups: [], componentKinds: [],
        documentHealth: {
          score: 50, pairedDocument: true, checks: [],
          findings: [{
            category: "link", filePath: "/workspace/docs/file.md", line: 0,
            destination: "", target: targets.link, message: "Broken link",
          }],
        },
      },
      hidden: false, readOnly: false, actionStatus: "", actionError: false,
      documentActionStatus: "Saved",
      onOpenFinding: vi.fn(), onOpenFile: vi.fn(),
    }));
    const project = screen.getByRole("heading", { name: "Project" }).closest(".status-card")!;
    const documentCard = screen.getByRole("heading", { name: "Document" }).closest(".status-card")!;
    const panel = documentCard.parentElement!;
    expect(getComputedStyle(panel).display).toBe("flex");
    expect(getComputedStyle(panel).flexDirection).toBe("column");
    expect(getComputedStyle(project).flexGrow).not.toBe("1");
    expect(getComputedStyle(documentCard).flexGrow).toBe("1");
    expect(getComputedStyle(documentCard).flexShrink).toBe("0");
    const audit = screen.getByRole("button", { name: /Broken link/ }).closest(".health-audit-content")!;
    expect(getComputedStyle(audit).flexGrow).toBe("1");
    expect(getComputedStyle(audit).minHeight).toBe("160px");
    expect(getComputedStyle(audit).maxHeight).toBe("none");
    expect(getComputedStyle(audit).overflowY).toBe("auto");
    expect(getComputedStyle(audit.querySelector(".health-findings")!).alignContent).toBe("start");
  } finally {
    style.remove();
  }
});

it("keeps health navigation and read-only protection in the Health panel", () => {
  const onOpenFinding = vi.fn();
  const onOpenFile = vi.fn();
  const finding = {
    category: "link" as const, filePath: "/workspace/docs/file.md", line: 0, destination: "",
    target: targets.link, message: "Broken link",
  };
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [],
    projectHealth: {
      score: 50, sourceCount: 1,
      files: [{ filePath: finding.filePath, label: "docs/file.md", line: 0, issueCount: 1, findings: [finding] }],
    },
    documentHealth: { score: 50, pairedDocument: true, checks: [], findings: [finding] },
  };
  const props = { state, hidden: false, readOnly: false, actionStatus: "", actionError: false, onOpenFinding, onOpenFile };
  const { rerender } = render(createElement(DocHealthPanel, props));
  const projectCard = screen.getByRole("heading", { name: "Project" }).closest<HTMLElement>(".status-card")!;
  expect(screen.queryByText("View affected files")).toBeNull();
  expect(screen.queryByText("View audit")).toBeNull();
  fireEvent.click(within(projectCard).getByRole("button", { name: /docs\/file.md/ }));
  expect(onOpenFile).toHaveBeenCalledWith(0);
  fireEvent.click(screen.getByRole("button", { name: /Broken link/ }));
  expect(onOpenFinding).toHaveBeenCalledWith(0);
  rerender(createElement(DocHealthPanel, {
    ...props, state: { ...state, previewReadOnly: true, readOnlyNotice: "Document actions disabled." }, readOnly: true,
  }));
  expect(screen.getByRole("button", { name: /Broken link/ })).toHaveProperty("disabled", true);
  expect(screen.getByText("Document actions disabled.")).toBeTruthy();
  rerender(createElement(DocHealthPanel, {
    ...props, state: { ...state, previewReadOnly: true, healthIssueEditorActive: true }, readOnly: true,
  }));
  expect(screen.getByRole("button", { name: /Broken link/ })).toHaveProperty("disabled", false);
  fireEvent.click(screen.getByRole("button", { name: /Broken link/ }));
  expect(onOpenFinding).toHaveBeenCalledTimes(2);
  rerender(createElement(DocHealthPanel, {
    ...props, state: { ...state, previewReadOnly: true, healthIssueEditorActive: true }, readOnly: true, restoreBusy: true,
  }));
  expect(screen.getByRole("button", { name: /Broken link/ })).toHaveProperty("disabled", true);
});

it("clears project health popups when the Health tab is hidden", () => {
  vi.useFakeTimers();
  const finding = {
    category: "link" as const, filePath: "/workspace/docs/file.md", line: 0, destination: "",
    target: targets.link, message: "Broken link",
  };
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [],
    projectHealth: {
      score: 50, sourceCount: 1,
      files: [{ filePath: finding.filePath, label: "docs/file.md", line: 0, issueCount: 1, findings: [finding] }],
    },
  };
  const props = { state, hidden: false, readOnly: false, actionStatus: "", actionError: false, onOpenFinding: vi.fn(), onOpenFile: vi.fn() };
  const { rerender } = render(createElement(DocHealthPanel, props));
  fireEvent.mouseEnter(screen.getByRole("button", { name: /docs\/file.md/ }));
  act(() => vi.advanceTimersByTime(1000));
  expect(screen.getByRole("tooltip")).toBeTruthy();
  rerender(createElement(DocHealthPanel, { ...props, hidden: true }));
  expect(screen.queryByRole("tooltip")).toBeNull();
  rerender(createElement(DocHealthPanel, props));
  fireEvent.mouseEnter(screen.getByRole("button", { name: /docs\/file.md/ }));
  rerender(createElement(DocHealthPanel, { ...props, hidden: true }));
  act(() => vi.advanceTimersByTime(1000));
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it("keeps document controls usable and respects read-only mode", () => {
  const task = { line: 1, source: "- [ ] Task", label: "Task", checked: false, headings: [] };
  const onSyncAll = vi.fn();
  const onSyncDocument = vi.fn();
  const onRestoreDocument = vi.fn();
  const onOpenInObsidian = vi.fn();
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [],
    propertiesFile: "/docs/file.md", hasSyncedMarkdown: true, hasDocumentBackup: true,
    completionStats: { checked: 0, total: 1, percent: 0 }, completionTasks: [task],
  };
  const props = {
    state, hidden: false, readOnly: false, actionStatus: "", actionError: false,
    onOpenFinding: vi.fn(), onOpenFile: vi.fn(), onSyncAll,
    onSyncDocument, onRestoreDocument, onOpenInObsidian,
  };
  const { rerender } = render(createElement(DocHealthPanel, props));
  fireEvent.click(screen.getByRole("button", { name: "Sync all documentation" }));
  fireEvent.click(screen.getByRole("button", { name: "Sync document" }));
  fireEvent.click(screen.getByRole("button", { name: "Restore previous document" }));
  fireEvent.click(screen.getByRole("button", { name: "Open in Obsidian" }));
  expect(onSyncAll).toHaveBeenCalledOnce();
  expect(onSyncDocument).toHaveBeenCalledOnce();
  expect(onRestoreDocument).toHaveBeenCalledOnce();
  expect(onOpenInObsidian).toHaveBeenCalledOnce();
  expect(screen.queryByRole("checkbox", { name: "Task" })).toBeNull();

  rerender(createElement(DocHealthPanel, { ...props, state: { ...state, previewReadOnly: true }, readOnly: true }));
  expect(screen.getByRole("button", { name: "Sync document" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("button", { name: "Restore previous document" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("button", { name: "Open in Obsidian" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("button", { name: "Sync all documentation" })).toHaveProperty("disabled", false);
});

it("shows tasks in the To Do panel and respects read-only mode", () => {
  const task = { line: 1, source: "- [ ] Task", label: "Task", checked: false, headings: [] };
  const onToggleTask = vi.fn();
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [],
    propertiesFile: "/docs/file.md", documentName: "file", completionTasks: [task],
    documentationRootName: "docs",
    rootCompletionStats: { checked: 3, total: 10, percent: 30 },
    completionStats: { checked: 0, total: 1, percent: 0 },
  };
  const props = { state, hidden: false, readOnly: false, onToggleTask };
  const { rerender } = render(createElement(TodoPanel, props));
  expect(screen.getByRole("heading", { name: "To Do: file" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Project: docs" })).toBeTruthy();
  expect(screen.getByRole("progressbar", { name: "Docs completion:" })).toBeTruthy();
  expect(screen.getByRole("progressbar", { name: "file completion:" })).toBeTruthy();
  expect(screen.getByText("3 of 10 tasks completed")).toBeTruthy();
  expect(screen.getByText("0 of 1 tasks completed")).toBeTruthy();
  fireEvent.click(screen.getByRole("checkbox", { name: "Task" }));
  expect(onToggleTask).toHaveBeenCalledWith(task, true);
  rerender(createElement(TodoPanel, {
    ...props, state: { ...state, previewReadOnly: true }, readOnly: true, taskError: "Save failed",
  }));
  expect(screen.getByRole("checkbox", { name: "Task" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("alert").textContent).toBe("Save failed");
  expect(screen.getByRole("status").textContent).toContain("Preview file cannot be verified");
});

it("shows project completion loading and errors in To Do", () => {
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [],
    rootCompletionLoading: true,
  };
  const props = { state, hidden: false, readOnly: false, onToggleTask: vi.fn() };
  const { rerender } = render(createElement(TodoPanel, props));
  expect(screen.getByRole("progressbar", { name: "Root completion:" }).hasAttribute("value")).toBe(false);
  expect(screen.getByText("Loading…")).toBeTruthy();
  rerender(createElement(TodoPanel, {
    ...props, state: { ...state, rootCompletionLoading: false, rootCompletionError: "Unable to count tasks" },
  }));
  expect(screen.getByText("Unable to count tasks")).toBeTruthy();
  expect(screen.queryByRole("progressbar", { name: "Root completion:" })).toBeNull();
});

it("refreshes project health and disables the action while loading", () => {
  const onRefreshProjectHealth = vi.fn();
  const state = {
    watcher: { status: "stopped" as const }, documentationWatcher: { status: "stopped" as const },
    pendingFiles: [], settingGroups: [], componentKinds: [],
  };
  const props = {
    state, hidden: false, readOnly: false, actionStatus: "", actionError: false,
    onOpenFinding: vi.fn(), onOpenFile: vi.fn(), onRefreshProjectHealth,
  };
  const { rerender } = render(createElement(DocHealthPanel, props));
  const refreshButton = screen.getByRole("button", { name: "Refresh project health" });
  expect(refreshButton.querySelector("path")?.getAttribute("fill")).toBe("currentColor");
  fireEvent.click(refreshButton);
  expect(onRefreshProjectHealth).toHaveBeenCalledOnce();
  rerender(createElement(DocHealthPanel, { ...props, state: { ...state, projectHealthLoading: true } }));
  expect(screen.getByRole("button", { name: "Refresh project health" })).toHaveProperty("disabled", true);
});

describe("document health summary", () => {
  it("shows affected files immediately without a disclosure", () => {
    const report = {
      score: 0,
      sourceCount: 1,
      files: [{
        filePath: "/workspace/src/file.ts", label: "src/file.ts", line: 0,
        issueCount: 1, findings: [],
      }],
    };
    render(createElement(ProjectHealthSummary, {
      report, onOpenFile: vi.fn(),
    }));
    expect(screen.getByRole("button", { name: /src\/file.ts/ })).toBeTruthy();
    expect(screen.queryByText("View affected files")).toBeNull();
  });

  it("keeps health heading parentheticals together when wrapping", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      join(__dirname, "../src/views/documentationPanel.css"),
      "utf8",
    );
    document.head.append(style);
    try {
      render(createElement(HealthSummary, { onOpenFinding: vi.fn() }));
      render(createElement(ProjectHealthSummary, { onOpenFile: vi.fn() }));
      for (const detail of screen.getAllByText("(documentation checks):")) {
        expect(getComputedStyle(detail).whiteSpace).toBe("nowrap");
      }
    } finally {
      style.remove();
    }
  });

  it.each([
    [0, "error"],
    [49, "error"],
    [50, "error"],
    [51, "warning"],
    [75, "warning"],
    [76, "info"],
    [99, "info"],
    [100, "success"],
  ])("colors %i%% completion in document and project reports", (score, tone) => {
    render(createElement(HealthSummary, {
      report: {
        score,
        pairedDocument: true,
        checks: [{ key: "jsdoc", label: "JSDoc", passed: score, total: 100, weight: 20 }],
        findings: [],
      },
      onOpenFinding: vi.fn(),
    }));
    render(createElement(ProjectHealthSummary, {
      report: { score, sourceCount: 1, files: [] },
      onOpenFile: vi.fn(),
    }));
    for (const percentage of screen.getAllByText(`${score}%`)) {
      expect(percentage.getAttribute("data-health-tone")).toBe(tone);
    }
    expect(screen.getByText("JSDoc").closest("li")?.getAttribute("data-health-tone"))
      .toBe(tone);
  });

  it("does not color checks without applicable items as complete", () => {
    render(createElement(HealthSummary, {
      report: {
        score: 100,
        pairedDocument: true,
        checks: [{ key: "example", label: "Usage examples", passed: 0, total: 0, weight: 10 }],
        findings: [],
      },
      onOpenFinding: vi.fn(),
    }));
    expect(screen.getByText("N/A").closest("li")?.hasAttribute("data-health-tone"))
      .toBe(false);
  });

  it("applies distinct text colors to the rendered completion bands", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      join(__dirname, "../src/views/documentationPanel.css"),
      "utf8",
    );
    document.head.append(style);
    try {
      render(createElement(HealthSummary, {
        report: {
          score: 100,
          pairedDocument: true,
          checks: (["jsdoc", "description", "example", "link"] as const).map((key, i) => ({
            key,
            passed: [50, 75, 99, 100][i],
            label: `Check ${[50, 75, 99, 100][i]}`,
            total: 100,
            weight: 10,
          })),
          findings: [],
        },
        onOpenFinding: vi.fn(),
      }));
      const colors = [50, 75, 99, 100].map((score) =>
        getComputedStyle(screen.getByText(`Check ${score}`).closest("li")!).color,
      );
      expect(colors).toEqual([
        "rgb(241, 76, 76)",
        "rgb(209, 134, 22)",
        "rgb(204, 167, 0)",
        "rgb(56, 138, 52)",
      ]);
    } finally {
      style.remove();
    }
  });

  it("colors issue links by severity without changing their navigation", () => {
    const categories = ["document", "link", "jsdoc", "description", "contract", "example"] as const;
    const tones = ["error", "error", "warning", "warning", "warning", "info"];
    const onOpenFinding = vi.fn();
    render(createElement(HealthSummary, {
      report: {
        score: 50,
        pairedDocument: true,
        checks: [],
        findings: categories.map((category) => ({
          category,
          filePath: "/workspace/src/file.ts",
          line: 0,
          destination: "",
          target: targets[category],
          message: `${category} issue`,
        })),
      },
      onOpenFinding,
    }));
    categories.forEach((category, i) => {
      const link = screen.getByRole("button", { name: new RegExp(`${category} issue`) });
      expect(link.getAttribute("data-health-tone")).toBe(tones[i]);
      fireEvent.click(link);
      expect(onOpenFinding).toHaveBeenLastCalledWith(i);
    });
  });

  it("uses the highest file severity and individual popup issue severities", () => {
    vi.useFakeTimers();
    render(createElement(ProjectHealthSummary, {
      report: {
        score: 50,
        sourceCount: 1,
        files: [{
          filePath: "/workspace/src/file.ts",
          label: "src/file.ts",
          line: 0,
          issueCount: 3,
          findings: (["example", "jsdoc", "link"] as const).map((category) => ({
            category,
            filePath: "/workspace/src/file.ts",
            line: 0,
            destination: "",
            target: targets[category],
            message: `${category} issue`,
          })),
        }],
      },
      onOpenFile: vi.fn(),
    }));
    const file = screen.getByRole("button", { name: /src\/file.ts/ });
    expect(file.getAttribute("data-health-tone")).toBe("error");
    fireEvent.mouseEnter(file);
    act(() => vi.advanceTimersByTime(1000));
    for (const [category, tone] of [["example", "info"], ["jsdoc", "warning"], ["link", "error"]]) {
      expect(screen.getByText(`${category} issue`).getAttribute("data-health-tone"))
        .toBe(tone);
    }
  });

  it("limits the audit to the affected-files height and keeps findings accessible", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      join(__dirname, "../src/views/documentationPanel.css"),
      "utf8",
    );
    document.head.append(style);
    const onOpenFinding = vi.fn();
    try {
      render(createElement(HealthSummary, {
        report: {
          score: 50,
          pairedDocument: true,
          checks: [{ key: "link", label: "Internal links", passed: 0, total: 12, weight: 10 }],
          findings: Array.from({ length: 12 }, (_, line) => ({
            category: "link" as const,
            filePath: "/workspace/docs/guide.md",
            line,
            destination: "./missing.md",
            target: targets.link,
            message: `Broken link ${line + 1}`,
          })),
        },
        onOpenFinding,
      }));
      const lastFinding = screen.getByRole("button", { name: /Broken link 12/ });
      const audit = lastFinding.closest(".health-audit-content");
      expect(audit).not.toBeNull();
      expect(audit?.classList.contains("native-scrollbar")).toBe(true);
      const checks = screen.getByText("Internal links").closest(".health-checks");
      expect(checks).not.toBeNull();
      expect(audit?.contains(checks)).toBe(false);
      expect(checks?.nextElementSibling).toBe(audit);
      expect(getComputedStyle(audit!).maxHeight).toBe("160px");
      expect(getComputedStyle(audit!).overflowY).toBe("auto");
      fireEvent.click(lastFinding);
      expect(onOpenFinding).toHaveBeenCalledWith(11);
    } finally {
      style.remove();
    }
  });

  it("shows audit errors instead of prompting for a source file", () => {
    render(
      createElement(HealthSummary, {
        error: "Audit unavailable",
        onOpenFinding: vi.fn(),
      }),
    );

    expect(
      screen.getByText("Health audit failed: Audit unavailable"),
    ).toBeTruthy();
  });

  describe("project health summary", () => {
    it("virtualizes long lists while preserving scrolling, focus, and navigation", () => {
      const scrollBy = vi.spyOn(window, "scrollBy").mockImplementation(() => {});
      const clientHeight = vi.spyOn(HTMLElement.prototype, "clientHeight", "get")
        .mockImplementation(function (this: HTMLElement) {
          return this.classList.contains("health-affected-files") ? 160 : 0;
        });
      const offsetHeight = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get")
        .mockImplementation(function (this: HTMLElement) {
          return this.dataset.index === "1" ? 96 : 48;
        });
      try {
        const files = Array.from({ length: 5000 }, (_, i) => ({
          filePath: `/workspace/src/file-${i}.ts`,
          label: `src/file-${i}.ts`,
          line: 0,
          issueCount: 1,
          findings: [],
        }));
        const onOpenFile = vi.fn();
        const { container, rerender } = render(createElement(ProjectHealthSummary, {
          report: { score: 0, sourceCount: files.length, files },
          onOpenFile,
        }));
        const scroll = container.querySelector<HTMLElement>(".health-affected-files")!;
        Object.defineProperty(scroll, "scrollHeight", { value: 48 * files.length + 48 });
        Object.defineProperty(scroll, "scrollTo", {
          value: ({ top }: ScrollToOptions) => {
            scroll.scrollTop = top ?? 0;
            fireEvent.scroll(scroll);
          },
        });
        const rows = () => [...container.querySelectorAll<HTMLElement>("li[data-index]")];
        expect(rows().length).toBeLessThan(30);
        expect(rows()[0].getAttribute("aria-setsize")).toBe("5000");
        expect(rows()[0].getAttribute("aria-posinset")).toBe("1");
        expect(container.querySelector<HTMLElement>('li[data-index="2"]')?.style.transform)
          .toBe("translateY(144px)");

        const first = screen.getByRole("button", { name: /src\/file-0\.ts/ });
        first.focus();
        scroll.scrollTop = 48 * 500;
        fireEvent.scroll(scroll);
        expect(document.activeElement).toBe(first);
        expect(rows().length).toBeLessThan(30);
        const middle = screen.getByRole("button", { name: /src\/file-499\.ts/ });
        fireEvent.click(middle);
        expect(onOpenFile).toHaveBeenCalledWith(499);

        const lastRendered = rows().at(-1)!;
        const lastIndex = Number(lastRendered.dataset.index);
        const lastButton = within(lastRendered).getByRole("button");
        lastButton.focus();
        fireEvent.keyDown(lastButton, { key: "Tab" });
        expect(document.activeElement?.closest("li")?.getAttribute("data-index"))
          .toBe(String(lastIndex + 1));

        const firstRendered = rows()[0];
        const firstIndex = Number(firstRendered.dataset.index);
        expect(firstIndex).toBeGreaterThan(0);
        const firstButton = within(firstRendered).getByRole("button");
        firstButton.focus();
        fireEvent.keyDown(firstButton, { key: "Tab", shiftKey: true });
        const focused = document.activeElement as HTMLElement;
        expect(focused.closest("li")?.getAttribute("data-index"))
          .toBe(String(firstIndex - 1));

        const remaining = files.slice(100);
        rerender(createElement(ProjectHealthSummary, {
          report: { score: 0, sourceCount: remaining.length, files: remaining },
          onOpenFile,
        }));
        expect(document.activeElement).toBe(focused);
        expect(focused.closest("li")?.getAttribute("data-index"))
          .toBe(String(firstIndex - 101));
      } finally {
        cleanup();
        scrollBy.mockRestore();
        clientHeight.mockRestore();
        offsetHeight.mockRestore();
      }
    });

    it("limits the affected files list height and allows scrolling", () => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        join(__dirname, "../src/views/documentationPanel.css"),
        "utf8",
      );
      document.head.append(style);
      try {
        render(
          createElement(ProjectHealthSummary, {
            report: {
              score: 60,
              sourceCount: 1,
              files: [
                {
                  filePath: "/workspace/src/file.ts",
                  label: "src/file.ts",
                  line: 0,
                  issueCount: 1,
                  findings: [],
                },
              ],
            },
            onOpenFile: vi.fn(),
          }),
        );

        const list = screen
          .getByRole("button", { name: /src\/file.ts/ })
          .closest(".health-audit-content");
        expect(list).not.toBeNull();
        expect(list?.classList.contains("native-scrollbar")).toBe(true);
        expect(getComputedStyle(list!).maxHeight).toBe("160px");
        expect(getComputedStyle(list!).overflowY).toBe("auto");
      } finally {
        style.remove();
      }
    });

    it("allows path wrapping only at slash separators", () => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        join(__dirname, "../src/views/documentationPanel.css"),
        "utf8",
      );
      document.head.append(style);
      try {
        render(createElement(ProjectHealthSummary, {
          report: {
            score: 60,
            sourceCount: 1,
            files: [{
              filePath: "/workspace/src/long-name/file.ts",
              label: "src/long-name/file.ts",
              line: 0,
              issueCount: 1,
              findings: [],
            }],
          },
          onOpenFile: vi.fn(),
        }));
        const path = screen.getByRole("button", { name: /src\/long-name\/file.ts/ })
          .querySelector(".health-file-path")!;
        expect(path.textContent).toBe("src/long-name/file.ts");
        expect(path.querySelectorAll("wbr")).toHaveLength(2);
        expect(getComputedStyle(path).whiteSpace).toBe("nowrap");
        expect(getComputedStyle(path).overflowWrap).toBe("normal");
      } finally {
        style.remove();
      }
    });

    it("right-aligns issue counts and separates affected files without increasing spacing", () => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        join(__dirname, "../src/views/documentationPanel.css"),
        "utf8",
      );
      document.head.append(style);
      try {
        render(createElement(ProjectHealthSummary, {
          report: {
            score: 60,
            sourceCount: 2,
            files: ["first", "second"].map((name) => ({
              filePath: `/workspace/src/${name}.ts`,
              label: `src/${name}.ts`,
              line: 0,
              issueCount: 1,
              findings: [],
            })),
          },
          onOpenFile: vi.fn(),
        }));
        const list = screen.getByRole("button", { name: /src\/first.ts/ }).closest("ul")!;
        const items = list.querySelectorAll("li");
        expect(getComputedStyle(list).gap).toBe("4px");
        expect(getComputedStyle(items[0]).borderTopWidth).toBe("0px");
        expect(getComputedStyle(items[1]).borderTopWidth).toBe("1px");
        expect(getComputedStyle(within(items[0]).getByText("1 issue")).textAlign).toBe("right");
      } finally {
        style.remove();
      }
    });

    it("does not intercept pointer events in the popup", () => {
      vi.useFakeTimers();
      const style = document.createElement("style");
      style.textContent = readFileSync(
        join(__dirname, "../src/views/documentationPanel.css"),
        "utf8",
      );
      document.head.append(style);
      try {
        render(createElement(ProjectHealthSummary, {
          report: {
            score: 60,
            sourceCount: 1,
            files: [{
              filePath: "/workspace/src/file.ts",
              label: "src/file.ts",
              line: 0,
              issueCount: 1,
              findings: [{ category: "jsdoc", filePath: "/workspace/src/file.ts", line: 0, destination: "", target: targets.jsdoc, message: "Missing JSDoc" }],
            }],
          },
          onOpenFile: vi.fn(),
        }));
        const file = screen.getByRole("button", { name: /src\/file.ts/ });
        fireEvent.mouseEnter(file);
        act(() => vi.advanceTimersByTime(1000));
        expect(getComputedStyle(screen.getByRole("tooltip")).pointerEvents).toBe("none");
        fireEvent.scroll(file.closest(".health-affected-files")!);
        expect(screen.queryByRole("tooltip")).toBeNull();
      } finally {
        style.remove();
      }
    });

    it("shows one link per affected file and opens the chosen file", () => {
      vi.useFakeTimers();
      const onOpenFile = vi.fn();
      render(
        createElement(ProjectHealthSummary, {
          report: {
            score: 60,
            sourceCount: 3,
            files: [
              {
                filePath: "/workspace/src/missing.ts",
                label: "src/missing.ts",
                line: 0,
                issueCount: 2,
                findings: [
                  { category: "jsdoc", filePath: "/workspace/src/missing.ts", line: 2, destination: "", target: targets.jsdoc, message: "Missing JSDoc for run." },
                  { category: "description", filePath: "/workspace/src/missing.ts", line: 5, destination: "", target: targets.description, message: "Missing parameter description." },
                ],
              },
              {
                filePath: "/workspace/docs/guide.md",
                label: "docs/guide.md",
                line: 3,
                issueCount: 1,
                findings: [],
              },
            ],
          },
          onOpenFile,
        }),
      );

      expect(
        (
          screen.getByRole("progressbar", {
            name: "Project health",
          }) as HTMLProgressElement
        ).value,
      ).toBe(60);
      expect(screen.getAllByRole("button")).toHaveLength(2);
      const sourceFile = screen.getByRole("button", { name: /src\/missing.ts/ });
      fireEvent.mouseEnter(sourceFile);
      act(() => vi.advanceTimersByTime(999));
      expect(screen.queryByRole("tooltip")).toBeNull();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByRole("tooltip").textContent).toContain("Missing JSDoc for run.");
      expect(screen.getByRole("tooltip").textContent).toContain("Missing parameter description.");
      expect(screen.getByRole("tooltip").textContent).toContain("line 3");
      fireEvent.mouseLeave(sourceFile, { relatedTarget: screen.getByRole("tooltip") });
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.focus(sourceFile);
      act(() => vi.advanceTimersByTime(999));
      expect(screen.queryByRole("tooltip")).toBeNull();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByRole("tooltip")).toBeTruthy();
      fireEvent.keyDown(sourceFile, { key: "Escape" });
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: /docs\/guide.md/ }));
      expect(onOpenFile).toHaveBeenCalledWith(1);
    });

    it("cancels the delayed popup when the pointer leaves, the list scrolls, or Escape is pressed", () => {
      vi.useFakeTimers();
      const { unmount } = render(createElement(ProjectHealthSummary, {
        report: {
          score: 60,
          sourceCount: 1,
          files: [{
            filePath: "/workspace/src/file.ts",
            label: "src/file.ts",
            line: 0,
            issueCount: 1,
            findings: [{ category: "jsdoc", filePath: "/workspace/src/file.ts", line: 0, destination: "", target: targets.jsdoc, message: "Missing JSDoc" }],
          }],
        },
        onOpenFile: vi.fn(),
      }));
      const file = screen.getByRole("button", { name: /src\/file.ts/ });
      fireEvent.mouseEnter(file);
      fireEvent.mouseLeave(file);
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.mouseEnter(file);
      fireEvent.scroll(file.closest(".health-affected-files")!);
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.focus(file);
      fireEvent.keyDown(file, { key: "Escape" });
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.mouseEnter(file);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("keeps affected files visible across audits and removes resolved files", () => {
      const report = {
        score: 60,
        sourceCount: 2,
        files: [
          {
            filePath: "/workspace/src/first.ts",
            label: "src/first.ts",
            line: 0,
            issueCount: 1,
            findings: [{ category: "jsdoc" as const, filePath: "/workspace/src/first.ts", line: 0, destination: "", target: targets.jsdoc, message: "Missing JSDoc" }],
          },
          {
            filePath: "/workspace/src/second.ts",
            label: "src/second.ts",
            line: 0,
            issueCount: 1,
            findings: [{ category: "jsdoc" as const, filePath: "/workspace/src/second.ts", line: 0, destination: "", target: targets.jsdoc, message: "Missing JSDoc" }],
          },
        ],
      };
      const onOpenFile = vi.fn();
      const { rerender } = render(createElement(ProjectHealthSummary, { report, onOpenFile }));
      expect(screen.getByRole("button", { name: /src\/first.ts/ })).toBeTruthy();

      rerender(createElement(ProjectHealthSummary, { report, loading: true, onOpenFile }));
      expect((screen.getByRole("progressbar", { name: "Project health" }) as HTMLProgressElement).value).toBe(60);
      expect(screen.getByText("60%")).toBeTruthy();
      expect(screen.getByText("2 files with documentation issues.")).toBeTruthy();
      expect(screen.getByRole("button", { name: /src\/first.ts/ })).toBeTruthy();
      rerender(createElement(ProjectHealthSummary, {
        report: { ...report, files: [report.files[1]] },
        onOpenFile,
      }));
      expect(screen.queryByText("src/first.ts")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: /src\/second.ts/ }));
      expect(onOpenFile).toHaveBeenCalledWith(0);
    });

    it("retains the last report and displays audit errors", () => {
      render(createElement(ProjectHealthSummary, {
        report: { score: 100, sourceCount: 1, files: [] },
        error: "Scan failed",
        onOpenFile: vi.fn(),
      }));
      expect(screen.getByText("100%")).toBeTruthy();
      expect(screen.getByText("No documentation issues found.")).toBeTruthy();
      expect(screen.getByText("Health audit failed: Scan failed")).toBeTruthy();
    });

    it("does not cancel the popup when an unchanged report is published again", () => {
      vi.useFakeTimers();
      const report = {
        score: 60,
        sourceCount: 1,
        files: [{
          filePath: "/workspace/src/file.ts",
          label: "src/file.ts",
          line: 0,
          issueCount: 1,
          findings: [{ category: "jsdoc" as const, filePath: "/workspace/src/file.ts", line: 0, destination: "", target: targets.jsdoc, message: "Missing JSDoc" }],
        }],
      };
      const onOpenFile = vi.fn();
      const { rerender } = render(createElement(ProjectHealthSummary, { report, onOpenFile }));
      fireEvent.mouseEnter(screen.getByRole("button", { name: /src\/file.ts/ }));
      act(() => vi.advanceTimersByTime(600));
      rerender(createElement(ProjectHealthSummary, {
        report: structuredClone(report),
        onOpenFile,
      }));
      act(() => vi.advanceTimersByTime(400));
      expect(screen.getByRole("tooltip").textContent).toContain("Missing JSDoc");
    });

    it("shows an empty state without file links", () => {
      render(
        createElement(ProjectHealthSummary, {
          report: { score: 100, sourceCount: 1, files: [] },
          onOpenFile: vi.fn(),
        }),
      );
      expect(screen.getByText("No documentation issues found.")).toBeTruthy();
      expect(screen.queryByText("View affected files")).toBeNull();
    });
  });

  it("shows the score and opens the selected finding", () => {
    const report: DocumentationHealthReport = {
      score: 80,
      pairedDocument: true,
      checks: [
        {
          key: "link",
          label: "Internal links",
          passed: 1,
          total: 2,
          weight: 10,
        },
      ],
      findings: [
        {
          category: "link",
          filePath: "/workspace/docs/guide.md",
          line: 4,
          destination: "./missing.md",
          target: targets.link,
          message: "Broken internal link: ./missing.md",
        },
      ],
    };
    const onOpenFinding = vi.fn();
    render(createElement(HealthSummary, { report, onOpenFinding }));

    expect(
      (
        screen.getByRole("progressbar", {
          name: "Document health",
        }) as HTMLProgressElement
      ).value,
    ).toBe(80);
    fireEvent.click(
      screen.getByRole("button", {
        name: /Broken internal link: \.\/missing\.md/,
      }),
    );

    expect(onOpenFinding).toHaveBeenCalledWith(0);
    expect(
      screen.getByRole("button").textContent?.replace(/\s/g, ""),
    ).toContain("docs/guide.md:5");
  });

  it("shows contract checks and opens missing details", () => {
    const report: DocumentationHealthReport = {
      score: 92,
      pairedDocument: true,
      checks: [
        { key: "contract", label: "Function contract details", passed: 3, total: 4, weight: 10 },
      ],
      findings: [
        {
          category: "contract",
          filePath: "/workspace/docs/file.md",
          line: 12,
          destination: "",
          target: targets.contract,
          message: "Missing or unreviewed side effects for run",
        },
      ],
    };
    const onOpenFinding = vi.fn();
    render(createElement(HealthSummary, { report, onOpenFinding }));
    expect(screen.getByText("Function contract details")).toBeTruthy();
    expect(screen.getByText("3/4")).toBeTruthy();
    const finding = screen.getByRole("button", { name: /side effects/ });
    expect(within(finding).getByText("Missing or unreviewed side effects")).toBeTruthy();
    const location = finding.querySelector(".health-finding-location");
    expect(location?.textContent).toContain("docs/file.md:13");
    expect(within(location as HTMLElement).getByText("run")).toBeTruthy();
    fireEvent.click(finding);
    expect(onOpenFinding).toHaveBeenCalledWith(0);
  });

  it("shows parameter names in the issue and function names beside the path", () => {
    render(createElement(HealthSummary, {
      report: {
        score: 50,
        pairedDocument: true,
        checks: [],
        findings: [{
          category: "jsdoc",
          filePath: "/workspace/src/file.ts",
          line: 3,
          destination: "",
          target: { kind: "jsdoc", functionName: "run", sourceOffset: 0, field: "parameter", parameterName: "value" },
          message: "Missing JSDoc description for parameter value in run",
        }],
      },
      onOpenFinding: vi.fn(),
    }));
    expect(screen.getByText("Missing JSDoc description for parameter value")).toBeTruthy();
    const location = screen.getByText("src/file.ts:4").parentElement;
    expect(within(location as HTMLElement).getByText("run")).toBeTruthy();
  });
});
