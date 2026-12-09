import { fireEvent, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  JSDOM,
}: {
  JSDOM: new (
    html: string,
    options: {
      runScripts: string;
      beforeParse(window: Window & typeof globalThis): void;
    },
  ) => { window: Window & typeof globalThis & { close(): void } };
} = require("jsdom");

const mocks = vi.hoisted(() => ({
  message: undefined as ((message: unknown) => void) | undefined,
  dispose: undefined as (() => void) | undefined,
  panel: {
    webview: { html: "", onDidReceiveMessage: vi.fn() },
    onDidDispose: vi.fn(),
    dispose: vi.fn(),
  },
}));
vi.mock("vscode", () => ({
  ViewColumn: { Active: 1 },
  window: { createWebviewPanel: () => mocks.panel },
}));

import { chooseTemplateSections } from "../src/fileSync/markdown/templateConflictPrompt";
import {
  mergeTemplateBody,
  type AddedTemplateSection,
  type TemplateConflict,
} from "../src/fileSync/markdown/templateMerge";
import { createTemplateBaseline } from "../src/fileSync/markdown/templateSections";
import { templateConflictSession } from "../src/fileSync/markdown/templateConflictSession";

describe("template conflict prompt", () => {
  const conflicts: TemplateConflict[] = [
    {
      key: "notes",
      path: [{ level: 1, title: "Notes", occurrence: 1 }],
      existing: "edited\n<script>bad()</script>",
      template: "new",
      reason: "changed",
    },
    {
      key: "removed",
      path: [{ level: 1, title: "Notes", occurrence: 2 }],
      existing: "old",
      template: undefined,
      reason: "removed",
    },
    {
      key: "deleted",
      path: [],
      existing: undefined,
      template: "",
      reason: "changed",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.message = undefined;
    mocks.dispose = undefined;
    mocks.panel.webview.onDidReceiveMessage.mockImplementation((handler) => {
      mocks.message = handler;
    });
    mocks.panel.onDidDispose.mockImplementation((handler) => {
      mocks.dispose = handler;
    });
    mocks.panel.dispose.mockImplementation(() => mocks.dispose?.());
  });

  function openPrompt(
    items = conflicts,
    additions: AddedTemplateSection[] = [],
  ) {
    const result = chooseTemplateSections(
      "/docs/<example>.md",
      items,
      additions,
    );
    const dom = new JSDOM(mocks.panel.webview.html, {
      runScripts: "dangerously",
      beforeParse(window) {
        Object.defineProperty(window, "acquireVsCodeApi", {
          value: () => ({
            postMessage: (message: unknown) => mocks.message?.(message),
          }),
        });
      },
    });
    return { result, dom, page: within(dom.window.document.body) };
  }

  it("shows automatically added sections alongside removed sections when switching templates", async () => {
    const previous =
      "## Behavior contract\nOriginal\n# To Do\n## Old task\n- [ ] Old\n";
    const template =
      "## Component contract\nNew <component>\n# To Do\n## New task\n- [ ] New\n";
    let prompt: ReturnType<typeof openPrompt> | undefined;
    const result = mergeTemplateBody(
      previous,
      template,
      "reactComponent",
      createTemplateBaseline("generic", previous),
      async (items, additions) => {
        prompt = openPrompt(items, additions);
        const newSections = within(
          prompt.page.getByRole("region", { name: "New template sections" }),
        );
        expect(
          newSections.getByText("## Component contract New <component>"),
        ).toBeTruthy();
        expect(newSections.getByText("## New task - [ ] New")).toBeTruthy();
        expect(
          newSections.getByRole("heading", { name: "To Do > New task" }),
        ).toBeTruthy();
        const removed = within(
          prompt.page.getByRole("group", { name: "Behavior contract" }),
        );
        expect(
          within(
            removed.getByRole("button", { name: "Generated text" }),
          ).getByText("Section not present"),
        ).toBeTruthy();
        for (const card of prompt.page.getAllByRole("button", {
          name: "Generated text",
        }))
          fireEvent.click(card);
        fireEvent.click(prompt.page.getByRole("button", { name: "Accept" }));
        return prompt.result;
      },
    );
    try {
      await expect(result).resolves.toMatchObject({ body: template });
    } finally {
      prompt?.dom.window.close();
    }
  });

  it("shows both values as selectable cards and submits the chosen sections", async () => {
    const { result, dom, page } = openPrompt();
    try {
      expect(page.getByText("/docs/<example>.md")).toBeTruthy();
      const groups = page.getAllByRole("group");
      expect(groups).toHaveLength(conflicts.length);
      for (const group of groups) {
        expect(within(group).getAllByRole("button")).toHaveLength(2);
        expect(
          within(group).getByRole("button", { name: "Original text" }),
        ).toBeTruthy();
        expect(
          within(group).getByRole("button", { name: "Generated text" }),
        ).toBeTruthy();
      }
      const notes = within(page.getByRole("group", { name: "Notes" }));
      const original = notes.getByRole("button", { name: "Original text" });
      const generated = notes.getByRole("button", { name: "Generated text" });
      expect(original.querySelector(".preview")?.textContent).toBe(
        "edited\n<script>bad()</script>",
      );
      expect(notes.getByText("new")).toBeTruthy();
      expect(original.getAttribute("aria-pressed")).toBe("true");
      expect(generated.getAttribute("aria-pressed")).toBe("false");
      expect(
        dom.window.document.querySelectorAll("input, textarea"),
      ).toHaveLength(0);
      expect(dom.window.document.querySelectorAll("script")).toHaveLength(1);
      expect(page.getAllByText("Section not present")).toHaveLength(2);
      expect(page.getByText("Section is empty")).toBeTruthy();

      fireEvent.click(notes.getByText("new"));
      expect(original.getAttribute("aria-pressed")).toBe("false");
      expect(generated.getAttribute("aria-pressed")).toBe("true");
      for (const group of groups.slice(1)) {
        expect(
          within(group)
            .getByRole("button", { name: "Original text" })
            .getAttribute("aria-pressed"),
        ).toBe("true");
      }
      fireEvent.click(original);
      expect(original.getAttribute("aria-pressed")).toBe("true");
      expect(generated.getAttribute("aria-pressed")).toBe("false");
      fireEvent.click(generated);
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual(new Set(["removed", "deleted"]));
      expect(mocks.panel.dispose).toHaveBeenCalledOnce();
    } finally {
      dom.window.close();
    }
  });

  it("distinguishes cancellation from choosing all generated values", async () => {
    const session = { skipAll: false };
    const cancelled = templateConflictSession.run(session, openPrompt);
    fireEvent.click(cancelled.page.getByRole("button", { name: "Cancel" }));
    await expect(cancelled.result).resolves.toBeUndefined();
    cancelled.dom.window.close();

    const generated = templateConflictSession.run(session, openPrompt);
    for (const card of generated.page.getAllByRole("button", {
      name: "Generated text",
    }))
      fireEvent.click(card);
    fireEvent.click(generated.page.getByRole("button", { name: "Accept" }));
    await expect(generated.result).resolves.toEqual(new Set());
    generated.dom.window.close();
  });

  it("skips remaining conflict prompts only within the current sync", async () => {
    const session = { skipAll: false };
    const skipped = templateConflictSession.run(session, openPrompt);
    try {
      fireEvent.click(skipped.page.getByRole("button", { name: "Skip All" }));
      await expect(skipped.result).resolves.toBeUndefined();
      await expect(
        templateConflictSession.run(session, () =>
          chooseTemplateSections("/docs/next.md", conflicts),
        ),
      ).resolves.toBeUndefined();
      expect(mocks.panel.onDidDispose).toHaveBeenCalledOnce();
    } finally {
      skipped.dom.window.close();
    }

    const nextSync = templateConflictSession.run(
      { skipAll: false },
      openPrompt,
    );
    try {
      expect(mocks.panel.onDidDispose).toHaveBeenCalledTimes(2);
      fireEvent.click(nextSync.page.getByRole("button", { name: "Cancel" }));
      await expect(nextSync.result).resolves.toBeUndefined();
    } finally {
      nextSync.dom.window.close();
    }
  });

  it("cancels when the panel is closed and rejects malformed selections", async () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { result, dom } = openPrompt();
    try {
      mocks.message?.({ type: "accept", current: [true] });
      expect(warning).toHaveBeenCalledOnce();
      expect(mocks.panel.dispose).not.toHaveBeenCalled();
      mocks.dispose?.();
      await expect(result).resolves.toBeUndefined();
    } finally {
      warning.mockRestore();
      dom.window.close();
    }
  });
});
