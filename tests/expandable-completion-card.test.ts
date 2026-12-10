// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement, createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ActivityPanel } from "../src/views/components/ActivityPanel";
import { CompletionSummary } from "../src/views/components/display/CompletionSummary";
import { ExpandableCompletionCard } from "../src/views/components/display/ExpandableCompletionCard";

afterEach(cleanup);

it("wraps only between the card title and its unbroken subtitle", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(
    join(__dirname, "../src/views/documentationPanel.css"),
    "utf8",
  );
  document.head.appendChild(style);
  try {
    const { container } = render(
      createElement(ExpandableCompletionCard, {
        title: "Document",
        subtitle: "A long document name",
        summary: () => null,
      }),
    );
    const toggle = screen.getByRole("button", {
      name: "Expand Document: A long document name details",
    });
    const title = container.querySelector(".completion-card-title")!;
    const subtitle = container.querySelector(".completion-card-subtitle")!;

    expect(toggle.title).toBe("Document: A long document name");
    expect(title.firstElementChild?.textContent).toBe("Document:");
    expect(getComputedStyle(title).flexWrap).toBe("wrap");
    expect(getComputedStyle(subtitle).whiteSpace).toBe("nowrap");
    expect(getComputedStyle(subtitle).textOverflow).toBe("ellipsis");
  } finally {
    style.remove();
  }
});

it("keeps the completion bar and title actions visible when collapsed", () => {
  const { container } = render(
    createElement(
      ExpandableCompletionCard,
      {
        title: "Project",
        summary: () =>
          createElement("progress", {
            "aria-label": "Project completion",
            max: 100,
            value: 30,
          }),
        actions: createElement("button", {
          type: "button",
          "aria-label": "Sync all documentation",
        }),
      },
      createElement("span", null, "Project Root: admin"),
    ),
  );
  const progress = container.querySelector("progress");
  const action = screen.getByRole("button", { name: "Sync all documentation" });

  expect(progress).not.toBeNull();
  expect(action.closest(".completion-card-heading")).not.toBeNull();
  expect(
    screen.getByRole("button", { name: "Expand Project details" }),
  ).toBeTruthy();
  expect(
    container
      .querySelector(".completion-card-details")
      ?.getAttribute("aria-hidden"),
  ).toBe("true");
  fireEvent.click(
    screen.getByRole("button", { name: "Expand Project details" }),
  );
  expect(
    screen.getByRole("button", { name: "Collapse Project details" }),
  ).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", { name: "Collapse Project details" }),
  );

  expect(progress?.isConnected).toBe(true);
  expect(
    container
      .querySelector(".completion-card-details")
      ?.getAttribute("aria-hidden"),
  ).toBe("true");
  expect(
    container.querySelector(".completion-card-details")?.hasAttribute("inert"),
  ).toBe(true);
  expect(
    screen.getByRole("button", { name: "Expand Project details" }),
  ).toBeTruthy();
  expect(action.isConnected).toBe(true);
});

it("toggles from non-interactive card areas without affecting controls", () => {
  const onAction = vi.fn();
  const { container } = render(
    createElement(
      ExpandableCompletionCard,
      {
        title: "Project",
        actions: createElement(
          "button",
          { type: "button", onClick: onAction },
          createElement("span", null, "Sync"),
        ),
        summary: () =>
          createElement("progress", {
            "aria-label": "Progress",
            max: 100,
            value: 30,
          }),
      },
      createElement("span", null, "Details"),
      createElement(
        "label",
        null,
        createElement("input", { type: "checkbox" }),
        "Option",
      ),
    ),
  );

  const card = container.querySelector(".status-card")!;
  fireEvent.click(screen.getByText("Sync"));
  expect(onAction).toHaveBeenCalledOnce();
  expect(
    screen.getByRole("button", { name: "Expand Project details" }),
  ).toBeTruthy();

  fireEvent.click(screen.getByRole("progressbar", { name: "Progress" }));
  expect(
    screen.getByRole("button", { name: "Collapse Project details" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByText("Option"));
  expect(screen.getByRole("checkbox", { name: "Option" })).toHaveProperty(
    "checked",
    true,
  );
  expect(
    screen.getByRole("button", { name: "Collapse Project details" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByText("Sync"));
  expect(onAction).toHaveBeenCalledTimes(2);
  expect(
    screen.getByRole("button", { name: "Collapse Project details" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByText("Details"));
  expect(
    screen.getByRole("button", { name: "Expand Project details" }),
  ).toBeTruthy();
  fireEvent.click(card);
  expect(
    screen.getByRole("button", { name: "Collapse Project details" }),
  ).toBeTruthy();
  fireEvent.click(card);
  expect(
    screen.getByRole("button", { name: "Expand Project details" }),
  ).toBeTruthy();
});

it("shows only completion bars when project and document cards are collapsed", () => {
  const onOpenProjectHealthFile = vi.fn();
  const { container } = render(
    createElement(ActivityPanel, {
      state: {
        watcher: { status: "watching" },
        documentationWatcher: { status: "watching" },
        pendingFiles: [],
        settingGroups: [],
        componentKinds: [],
        documentationRoot: "docs/admin",
        documentationRootName: "admin",
        rootCompletionStats: { checked: 3, total: 10, percent: 30 },
        projectHealth: {
          score: 60,
          sourceCount: 2,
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
        documentName: "Button",
        completionStats: { checked: 1, total: 2, percent: 50 },
        completionTasks: [
          {
            line: 1,
            source: "- [x] Task",
            label: "Task",
            checked: true,
            headings: [],
          },
        ],
      },
      hidden: false,
      draftProperties: {},
      propertiesForm: createRef<HTMLFormElement>(),
      actionStatus: "",
      actionError: false,
      addPropertyStatus: "",
      addingProperty: false,
      syncBusy: false,
      syncAllBusy: false,
      syncAllStatus: "",
      syncAllError: false,
      onPropertyChange: () => undefined,
      onAddProperty: () => undefined,
      onPropertyTextFocus: () => undefined,
      onPropertyTextBlur: () => undefined,
      onOpenInObsidian: () => undefined,
      onSyncDocument: () => undefined,
      onSyncAll: () => undefined,
      onOpenProjectHealthFile,
      onSubmit: () => undefined,
      onToggleTask: () => undefined,
    }),
  );
  const cards = container.querySelectorAll<HTMLElement>(".status-card");

  for (const [index, title, label, caption] of [
    [0, "Project: admin", "Admin completion:", "3 of 10 tasks completed"],
    [1, "Document: Button", "Button completion:", "1 of 2 tasks completed"],
  ] as const) {
    const card = within(cards[index]);
    expect(
      card.getByRole("button", { name: `Expand ${title} details` }),
    ).toBeTruthy();
    fireEvent.click(card.getByRole("progressbar", { name: label }));
    expect(card.getByText(label)).toBeTruthy();
    expect(card.getByText(caption)).toBeTruthy();
    if (title.startsWith("Project:")) {
      fireEvent.click(card.getByText("View affected files"));
      fireEvent.click(card.getByRole("button", { name: /src\/file.ts/ }));
      expect(onOpenProjectHealthFile).toHaveBeenCalledWith(0);
      expect(
        card.getByRole("button", { name: `Collapse ${title} details` }),
      ).toBeTruthy();
    }
    fireEvent.click(
      card.getByRole("button", { name: `Collapse ${title} details` }),
    );
    expect(
      card.getByRole("button", { name: `Expand ${title} details` }),
    ).toBeTruthy();
    expect(card.getByRole("progressbar", { name: label })).toBeTruthy();
    expect(
      card
        .getByText(label)
        .closest(".completion-reveal")
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(
      card
        .getByText(caption)
        .closest(".completion-reveal")
        ?.hasAttribute("inert"),
    ).toBe(true);
    if (title.startsWith("Project:")) {
      const healthBar = card.getByRole("progressbar", {
        name: "Project health",
      });
      expect(healthBar.closest('[aria-hidden="true"]')).toBeNull();
      expect(healthBar.closest("[inert]")).toBeNull();
    }
    if (title.startsWith("Document:")) {
      const healthBar = card.getByRole("progressbar", {
        name: "Document health",
      });
      expect(healthBar.closest('[aria-hidden="true"]')).toBeNull();
      expect(healthBar.closest("[inert]")).toBeNull();
      expect(
        card
          .getByText("(documentation checks):")
          .closest(".completion-reveal")
          ?.getAttribute("data-expanded"),
      ).toBe("false");
    }
    fireEvent.click(
      card.getByRole("button", { name: `Expand ${title} details` }),
    );
    expect(card.getByText(label)).toBeTruthy();
    expect(card.getByText(caption)).toBeTruthy();
    if (title.startsWith("Document:")) {
      expect(
        card
          .getByText("(documentation checks):")
          .closest(".completion-reveal")
          ?.getAttribute("data-expanded"),
      ).toBe("true");
    }
  }
});

it.each([
  [undefined, "Preview file cannot be verified"],
  ["Document actions are disabled while the issue or collision editor is active.", "Document actions are disabled while the issue or collision editor is active."],
])("keeps document data visible and disables document actions in read-only mode", (notice, expectedNotice) => {
  const onToggleTask = vi.fn();
  const onOpenFinding = vi.fn();
  render(createElement(ActivityPanel, {
    state: {
      watcher: { status: "watching" },
      documentationWatcher: { status: "watching" },
      pendingFiles: [],
      settingGroups: [],
      componentKinds: [],
      previewReadOnly: true,
      readOnlyNotice: notice,
      propertiesFile: "/docs/file.md",
      hasSyncedMarkdown: true,
      documentName: "file",
      properties: [{ key: "title", value: "Guide", type: "text", options: [] }],
      completionStats: { checked: 0, total: 1, percent: 0 },
      completionTasks: [{ line: 1, source: "- [ ] Task", label: "Task", checked: false, headings: [] }],
      documentHealth: {
        score: 50,
        pairedDocument: true,
        checks: [],
        findings: [{ category: "link", filePath: "/docs/file.md", line: 1, destination: "", target: { kind: "link", format: "markdown", occurrence: 0 }, message: "Broken link" }],
      },
    },
    hidden: false,
    draftProperties: {},
    propertiesForm: createRef<HTMLFormElement>(),
    actionStatus: "",
    actionError: false,
    addPropertyStatus: "",
    addingProperty: false,
    syncBusy: false,
    syncAllBusy: false,
    syncAllStatus: "",
    syncAllError: false,
    onPropertyChange: vi.fn(),
    onAddProperty: vi.fn(),
    onPropertyTextFocus: vi.fn(),
    onPropertyTextBlur: vi.fn(),
    onOpenInObsidian: vi.fn(),
    onSyncDocument: vi.fn(),
    onSyncAll: vi.fn(),
    onOpenHealthFinding: onOpenFinding,
    onToggleTask,
    onSubmit: vi.fn(),
  }));
  expect(screen.getByRole("textbox", { name: "title" })).toHaveProperty("value", "Guide");
  expect(screen.getByRole("textbox", { name: "title" }).matches(":disabled")).toBe(true);
  expect(screen.getByRole("button", { name: "Sync document" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("button", { name: "Open in Obsidian" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("button", { name: "Sync all documentation" })).toHaveProperty("disabled", false);
  fireEvent.click(screen.getByRole("button", { name: "Expand Document: file details" }));
  expect(screen.getAllByText((text) => text.includes(expectedNotice))).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "0 of 1 tasks completed" }));
  expect(screen.getByRole("checkbox", { name: "Task" })).toHaveProperty("disabled", true);
  fireEvent.click(screen.getByText("View audit"));
  const finding = screen.getByRole("button", { name: /Broken link/ });
  expect(finding).toHaveProperty("disabled", true);
  fireEvent.click(finding);
  expect(onToggleTask).not.toHaveBeenCalled();
  expect(onOpenFinding).not.toHaveBeenCalled();
});

it("keeps the task list inaccessible while it is collapsed", () => {
  const { container } = render(
    createElement(CompletionSummary, {
      completion: { checked: 0, total: 1, percent: 0 },
      tasks: [
        {
          line: 1,
          source: "- [ ] Task",
          label: "Task",
          checked: false,
          headings: [],
        },
      ],
      onToggleTask: () => undefined,
    }),
  );
  const list = container.querySelector(
    '[aria-label="Document tasks"]',
  )?.parentElement;
  expect(list?.getAttribute("aria-hidden")).toBe("true");
  expect(list?.hasAttribute("inert")).toBe(true);

  const toggle = screen.getByRole("button", { name: "0 of 1 tasks completed" });
  fireEvent.click(toggle);
  expect(list?.getAttribute("aria-hidden")).toBe("false");
  expect(list?.hasAttribute("inert")).toBe(false);
  expect(screen.getByRole("checkbox", { name: "Task" })).toBeTruthy();

  fireEvent.click(toggle);
  expect(list?.getAttribute("aria-hidden")).toBe("true");
  expect(list?.hasAttribute("inert")).toBe(true);
});
