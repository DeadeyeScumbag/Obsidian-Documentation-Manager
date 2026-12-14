import { createElement, createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ActivityPanel } from "../src/views/components/ActivityPanel";
import { DocHealthPanel } from "../src/views/components/DocHealthPanel";
import {
  CompletionSummary,
  CompletionTaskList,
} from "../src/views/components/display/CompletionSummary";
import { PanelTabs } from "../src/views/components/layout/PanelTabs";
import { loadingProps } from "../src/views/dashboardLoading";
import { applyPendingTask } from "../src/views/taskChanges";

describe("completion summaries", () => {
  it("shows only the property placeholder while data loads", () => {
    const html = renderToStaticMarkup(
      createElement(ActivityPanel, {
        state: {
          watcher: { status: "stopped" },
          documentationWatcher: { status: "stopped" },
          pendingFiles: [],
          settingGroups: [],
          componentKinds: [],
          propertiesLoading: true,
        },
        hidden: false,
        draftProperties: {},
        propertiesForm: createRef<HTMLFormElement>(),
        actionStatus: "",
        actionError: false,
        addPropStatus: "",
        addingProp: false,
        onPropChange: () => undefined,
        onAddProp: () => undefined,
        onPropTextFocus: () => undefined,
        onPropTextBlur: () => undefined,
        onSubmit: () => undefined,
      }),
    );

    expect(html).toContain(loadingProps);
    expect(html).not.toContain('class="status-card"');
    expect(html).toContain("componentType");
    expect(html).toContain("Approve document");
    expect(html).toContain("Authors");
  });

  it("shows properties without project or document completion cards", () => {
    const html = renderToStaticMarkup(
      createElement(ActivityPanel, {
        state: {
          watcher: { status: "watching" },
          documentationWatcher: { status: "watching" },
          pendingFiles: [],
          settingGroups: [],
          componentKinds: [],
          completionStats: { checked: 0, total: 98, percent: 0 },
          documentName: "Button",
          propertiesFile: "/workspace/docs/admin/Button.md",
          hasSyncedMarkdown: true,
          documentationRoot: "docs/admin",
          documentationRootName: "admin",
          rootCompletionStats: { checked: 3, total: 10, percent: 30 },
        },
        hidden: false,
        draftProperties: {},
        propertiesForm: createRef<HTMLFormElement>(),
        actionStatus: "",
        actionError: false,
        addPropStatus: "",
        addingProp: false,
        onPropChange: () => undefined,
        onAddProp: () => undefined,
        onPropTextFocus: () => undefined,
        onPropTextBlur: () => undefined,
        onSubmit: () => undefined,
      }),
    );

    expect(html).toContain("Current document properties");
    expect(html).not.toContain('class="status-card"');
    expect(html).not.toContain("completion:");
  });

  it("shows the properties error when no tracked document is open", () => {
    const html = renderToStaticMarkup(
      createElement(ActivityPanel, {
        state: {
          watcher: { status: "watching" },
          documentationWatcher: { status: "watching" },
          pendingFiles: [],
          settingGroups: [],
          componentKinds: [],
          documentationRoot: "docs",
          documentationRootName: "docs",
          rootCompletionStats: { checked: 4, total: 10, percent: 40 },
          propertiesError: "Open a watched source file to view its properties.",
        },
        hidden: false,
        draftProperties: {},
        propertiesForm: createRef<HTMLFormElement>(),
        actionStatus: "",
        actionError: false,
        addPropStatus: "",
        addingProp: false,
        onPropChange: () => undefined,
        onAddProp: () => undefined,
        onPropTextFocus: () => undefined,
        onPropTextBlur: () => undefined,
        onSubmit: () => undefined,
      }),
    );

    expect(html).toContain("Open a watched source file to view its properties.");
    expect(html).not.toContain('class="status-card"');
  });

  it("shows property save status in the Props tab, including errors", () => {
    for (const [saveStatus, saveError] of [
      ["Saved.", false],
      ["Unable to save properties", true],
    ] as const) {
      const html = renderToStaticMarkup(
        createElement(PanelTabs, {
          activeTab: "dashboard",
          healthCount: 0,
          saveStatus,
          saveError,
          onChange: () => undefined,
        }),
      );
      const activityTab = html
        .split('id="dashboard-tab"')[1]
        .split("</button>")[0];
      expect(activityTab).toContain(`title="${saveStatus}"`);
      expect(activityTab).toContain(`role="status"`);
      expect(activityTab).toContain(
        saveError ? "tab-save-status error" : "tab-save-status muted",
      );
      expect(activityTab).toContain(saveStatus);
      expect(html.split('id="doc-health-tab"')[1]).not.toContain(saveStatus);
    }
  });

  it("shows an accessible alert badge for unsaved properties", () => {
    const html = renderToStaticMarkup(
      createElement(PanelTabs, {
        activeTab: "dashboard",
        healthCount: 0,
        saveStatus: "Unsaved changes",
        saveError: false,
        onChange: () => undefined,
      }),
    );
    const tab = html.split('id="dashboard-tab"')[1].split("</button>")[0];
    expect(tab).toContain('class="tab-count-badge tab-unsaved-badge"');
    expect(tab).toContain('role="status" title="Unsaved changes"');
    expect(tab).toContain('<svg width="12" height="12"');
    expect(tab).toContain('<span class="visually-hidden">Unsaved changes</span>');
    expect(tab).not.toContain("tab-save-status");
  });

  it("keeps a completion caption while loading or when there are no tasks", () => {
    const loading = renderToStaticMarkup(
      createElement(CompletionSummary, {
        completion: undefined,
        loading: true,
      }),
    );
    const empty = renderToStaticMarkup(
      createElement(CompletionSummary, {
        completion: { checked: 0, total: 0, percent: 0 },
      }),
    );

    expect(loading).toContain('aria-busy="true"');
    expect(loading).toContain("Loading…");
    expect(loading).not.toContain('value="0"');
    expect(empty).toContain(
      'class="muted completion-caption" aria-hidden="true"',
    );
    expect(empty).toContain("No tasks");
  });

  it("keeps completion counts and tasks out of health", () => {
    const html = renderToStaticMarkup(
      createElement(DocHealthPanel, {
        state: {
          watcher: { status: "watching" },
          documentationWatcher: { status: "watching" },
          pendingFiles: [],
          settingGroups: [],
          componentKinds: [],
          documentationRoot: "docs/admin",
          rootCompletionStats: { checked: 0, total: 2, percent: 0 },
          completionStats: { checked: 0, total: 1, percent: 0 },
          completionTasks: [
            {
              line: 1,
              source: "- [ ] Task",
              label: "Task",
              checked: false,
              headings: [],
            },
          ],
        },
        hidden: false,
        readOnly: false,
        actionStatus: "",
        actionError: false,
        onOpenFinding: () => undefined,
        onOpenFile: () => undefined,
      }),
    );

    expect(html).toContain(">Project</span>");
    expect(html).not.toContain('aria-label="Document tasks"');
    expect(html).not.toContain(">0 of 1 tasks completed</span>");
    expect(html).not.toContain(">0 of 2 tasks completed</span>");
  });

  it("nests tasks under collapsed headings while preserving unheaded tasks and document order", () => {
    const parent = { line: 2, level: 1, label: "Parent" };
    const first = { line: 4, level: 2, label: "First" };
    const second = { line: 7, level: 2, label: "Second" };
    const task = (
      line: number,
      label: string,
      headings: (typeof parent)[],
    ) => ({
      line,
      source: `- [ ] ${label}`,
      label,
      checked: false,
      headings,
    });
    const html = renderToStaticMarkup(
      createElement(CompletionTaskList, {
        id: "tasks",
        tasks: [
          task(0, "Unheaded", []),
          task(3, "Parent task", [parent]),
          task(5, "First task", [parent, first]),
          task(8, "Second task", [parent, second]),
        ],
        onToggleTask: () => undefined,
      }),
    );

    expect(
      html.match(/<details class="completion-task-section">/g),
    ).toHaveLength(3);
    expect(html).not.toContain("<details open");
    expect(html.indexOf("Unheaded")).toBeLessThan(
      html.indexOf(">Parent</span>"),
    );
    expect(html.indexOf(">Parent</span>")).toBeLessThan(
      html.indexOf("Parent task"),
    );
    expect(html.indexOf("Parent task")).toBeLessThan(
      html.indexOf(">First</span>"),
    );
    expect(html).toMatch(
      />First<\/span>[\s\S]*<\/summary>[\s\S]*First task[\s\S]*<\/details><details class="completion-task-section"><summary>/,
    );
    expect(html.indexOf(">Second</span>")).toBeLessThan(
      html.indexOf("Second task"),
    );
  });

  it("enables clearing a section when it or a nested section has checked tasks", () => {
    const parent = { line: 0, level: 1, label: "Parent" };
    const nested = { line: 1, level: 2, label: "Nested" };
    const other = { line: 3, level: 1, label: "Other" };
    const html = renderToStaticMarkup(
      createElement(CompletionTaskList, {
        id: "tasks",
        tasks: [
          {
            line: 2,
            source: "- [x] Done",
            label: "Done",
            checked: true,
            headings: [parent, nested],
          },
          {
            line: 4,
            source: "- [ ] Todo",
            label: "Todo",
            checked: false,
            headings: [other],
          },
        ],
        onToggleTask: () => undefined,
      }),
    );

    expect(html).toContain('aria-label="Clear tasks in Parent">Clear</button>');
    expect(html).toContain('aria-label="Clear tasks in Nested">Clear</button>');
    expect(html).toContain(
      'aria-label="Clear tasks in Other" disabled="">Clear</button>',
    );
  });

  it("omits To Do headings while keeping direct tasks and nested sections in order", () => {
    const todo = { line: 0, level: 1, label: "To Do" };
    const nested = { line: 2, level: 2, label: "Overview" };
    const sibling = { line: 4, level: 1, label: "TODO" };
    const similar = { line: 6, level: 2, label: "Todo list" };
    const innerTodo = { line: 8, level: 3, label: "todo" };
    const task = (line: number, label: string, headings: (typeof todo)[]) => ({
      line,
      source: `- [ ] ${label}`,
      label,
      checked: false,
      headings,
    });
    const html = renderToStaticMarkup(
      createElement(CompletionTaskList, {
        id: "tasks",
        tasks: [
          task(1, "Direct task", [todo]),
          task(3, "Section task", [todo, nested]),
          task(5, "Another direct task", [sibling]),
          task(7, "Similar heading task", [sibling, similar]),
          task(9, "Nested direct task", [sibling, similar, innerTodo]),
        ],
        onToggleTask: () => undefined,
      }),
    );

    expect(html).not.toContain('aria-label="Clear tasks in To Do"');
    expect(html).not.toContain('aria-label="Clear tasks in TODO"');
    expect(
      html.match(/<details class="completion-task-section">/g),
    ).toHaveLength(2);
    expect(html).toMatch(
      /Direct task<\/span><\/label><details class="completion-task-section">/,
    );
    expect(html).toMatch(
      /Section task<\/span><\/label><\/div><\/details><label class="completion-task"/,
    );
    expect(html.indexOf("Another direct task")).toBeLessThan(
      html.indexOf(">Todo list</span>"),
    );
    expect(html).toMatch(
      />Todo list<\/span>[\s\S]*Similar heading task<\/span><\/label><label class="completion-task"[\s\S]*Nested direct task<\/span><\/label><\/div><\/details>/,
    );
  });

  it("applies queued task changes in order without changing stale tasks or other files", () => {
    const task = {
      line: 1,
      source: "- [ ] Task",
      label: "Task",
      checked: false,
      headings: [],
    };
    const state = {
      watcher: { status: "watching" as const },
      pendingFiles: [],
      settingGroups: [],
      componentKinds: [],
      propertiesFile: "/doc.md",
      completionTasks: [task],
      completionStats: { checked: 0, total: 1, percent: 0 },
    };
    const checked = applyPendingTask(state, {
      filePath: "/doc.md",
      task,
      checked: true,
    });
    expect(checked.completionStats).toEqual({
      checked: 1,
      total: 1,
      percent: 100,
    });
    expect(checked.completionTasks?.[0].source).toBe("- [x] Task");
    expect(state.completionTasks[0].checked).toBe(false);
    const unchecked = applyPendingTask(checked, {
      filePath: "/doc.md",
      task: checked.completionTasks![0],
      checked: false,
    });
    expect(unchecked.completionStats).toEqual({
      checked: 0,
      total: 1,
      percent: 0,
    });
    expect(
      applyPendingTask(checked, { filePath: "/doc.md", task, checked: true }),
    ).toBe(checked);
    expect(
      applyPendingTask(state, { filePath: "/other.md", task, checked: true }),
    ).toBe(state);
  });

  it("removes To Do tasks from the card when the final todo is completed", () => {
    const todo = { line: 0, level: 1, label: "To Do" };
    const first = {
      line: 1,
      source: "- [ ] First",
      label: "First",
      checked: false,
      headings: [todo],
    };
    const second = {
      line: 2,
      source: "- [ ] Second",
      label: "Second",
      checked: false,
      headings: [todo],
    };
    const state = {
      propertiesFile: "/doc.md",
      completionTasks: [first, second],
      completionStats: { checked: 0, total: 2, percent: 0 },
    };
    const firstChecked = applyPendingTask(state, {
      filePath: "/doc.md",
      task: first,
      checked: true,
    });
    expect(firstChecked.completionTasks).toHaveLength(2);
    expect(firstChecked.completionStats).toEqual({ checked: 1, total: 2, percent: 50 });

    const allChecked = applyPendingTask(firstChecked, {
      filePath: "/doc.md",
      task: second,
      checked: true,
    });
    expect(allChecked.completionTasks).toEqual([]);
    expect(allChecked.completionStats).toEqual({ checked: 0, total: 0, percent: 0 });
  });
});
