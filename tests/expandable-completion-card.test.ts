// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { createElement, createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ActivityPanel } from "../src/views/components/ActivityPanel";
import { CompletionSummary } from "../src/views/components/display/CompletionSummary";
import { ExpandableCompletionCard } from "../src/views/components/display/ExpandableCompletionCard";

afterEach(cleanup);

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
          .getByText("Document health (documentation checks):")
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
          .getByText("Document health (documentation checks):")
          .closest(".completion-reveal")
          ?.getAttribute("data-expanded"),
      ).toBe("true");
    }
  }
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
