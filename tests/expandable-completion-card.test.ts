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
import { DocHealthPanel } from "../src/views/components/DocHealthPanel";
import { CompletionSummary } from "../src/views/components/display/CompletionSummary";
import { ExpandableCompletionCard } from "../src/views/components/display/ExpandableCompletionCard";

afterEach(cleanup);

it("keeps progress tracks distinct in light and dark themes and rounds the fill", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
  document.head.append(style);
  const { container } = render(createElement("progress", { value: 50, max: 100 }));
  const progress = container.querySelector("progress")!;
  const luminance = (value: number) => value <= 0.04045
    ? value / 12.92
    : ((value + 0.055) / 1.055) ** 2.4;
  const contrast = (a: number, b: number) => {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };
  try {
    for (const [background, foreground, input] of [
      [30, 204, 60],
      [255, 59, 255],
    ]) {
      progress.style.setProperty("--vscode-editor-background", `rgb(${background}, ${background}, ${background})`);
      progress.style.setProperty("--vscode-foreground", `rgb(${foreground}, ${foreground}, ${foreground})`);
      const color = getComputedStyle(progress).backgroundColor;
      const track = Number(/^color\(srgb ([\d.]+)/.exec(color)?.[1]);
      expect(contrast(track, background / 255)).toBeGreaterThan(3);
      expect(contrast(track, background / 255)).toBeGreaterThan(contrast(input / 255, background / 255));
    }
    const fill = [...style.sheet!.cssRules].find(
      (rule) => rule instanceof CSSStyleRule && rule.selectorText === "progress::-webkit-progress-value",
    ) as CSSStyleRule;
    expect(fill.style.borderRadius).toBe("6px");
  } finally {
    style.remove();
  }
});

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

it("keeps project and document health cards expanded when clicked", () => {
  const { container } = render(
    createElement(DocHealthPanel, {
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
      readOnly: false,
      actionStatus: "",
      actionError: false,
      onOpenFinding: () => undefined,
      onOpenFile: () => undefined,
    }),
  );
  const cards = container.querySelectorAll<HTMLElement>(".status-card");

  for (const [i, title, label] of [
    [0, "Project: admin", "Project health"],
    [1, "Document: Button", "Document health"],
  ] as const) {
    const card = within(cards[i]);
    expect(card.queryByRole("button", { name: /(?:Expand|Collapse).*details/ })).toBeNull();
    expect(card.getByRole("heading", { name: title })).toBeTruthy();
    for (const target of [cards[i], card.getByRole("progressbar", { name: label })]) {
      fireEvent.click(target);
      expect(card.getByRole("progressbar", { name: label })).toBeTruthy();
      expect(card.getByText("(documentation checks):").closest(".completion-reveal")?.getAttribute("aria-hidden")).toBe("false");
    }
  }
  expect(screen.queryByText("3 of 10 tasks completed")).toBeNull();
  expect(screen.queryByText("1 of 2 tasks completed")).toBeNull();
  expect(screen.queryByRole("checkbox", { name: "Task" })).toBeNull();
});

it.each([
  [undefined, "Preview file cannot be verified"],
  ["Document actions are disabled while the issue or collision editor is active.", "Document actions are disabled while the issue or collision editor is active."],
])("keeps document data visible and disables document actions in read-only mode", (notice, expectedNotice) => {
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
    addPropStatus: "",
    addingProp: false,
    onPropChange: vi.fn(),
    onAddProp: vi.fn(),
    onPropTextFocus: vi.fn(),
    onPropTextBlur: vi.fn(),
    onSubmit: vi.fn(),
  }));
  expect(screen.getByRole("textbox", { name: "title" })).toHaveProperty("value", "Guide");
  expect(screen.getByRole("textbox", { name: "title" }).matches(":disabled")).toBe(true);
  expect(screen.getByText((text) => text.includes(expectedNotice))).toBeTruthy();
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
