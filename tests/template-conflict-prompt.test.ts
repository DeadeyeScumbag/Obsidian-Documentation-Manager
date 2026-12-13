import { fireEvent, waitFor, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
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
  disposeHandlers: [] as Array<() => void>,
  createPanel: vi.fn(),
  panel: {
    viewType: "templateConflict",
    active: true,
    webview: { html: "", onDidReceiveMessage: vi.fn(), postMessage: vi.fn() },
    onDidChangeViewState: vi.fn(() => ({ dispose: vi.fn() })),
    onDidDispose: vi.fn(),
    dispose: vi.fn(),
  },
}));
vi.mock("vscode", () => ({
  ViewColumn: { Active: 1 },
  window: { createWebviewPanel: mocks.createPanel },
}));

import { chooseTemplateSections } from "../src/fileSync/markdown/templateConflictPrompt";
import {
  mergeTemplateBody,
  type AddedTemplateSection,
  type TemplateConflict,
} from "../src/fileSync/markdown/templateMerge";
import { createTemplateBaseline } from "../src/fileSync/markdown/templateSections";
import { templateConflictSession } from "../src/fileSync/markdown/templateConflictSession";
import { getEditorDocument } from "../src/fileSync/editorDocumentContext";
import overlayScrollbarCss from "../src/views/overlayScrollbar.css?raw";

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
    mocks.disposeHandlers = [];
    mocks.createPanel.mockReturnValue(mocks.panel);
    mocks.panel.webview.onDidReceiveMessage.mockImplementation((handler) => {
      mocks.message = handler;
    });
    mocks.panel.webview.postMessage.mockResolvedValue(true);
    mocks.panel.onDidDispose.mockImplementation((handler) => {
      mocks.disposeHandlers.push(handler);
      mocks.dispose = () => mocks.disposeHandlers.forEach((callback) => callback());
    });
    mocks.panel.dispose.mockImplementation(() => mocks.dispose?.());
  });

  function openPrompt(
    items = conflicts,
    additions: AddedTemplateSection[] = [],
    generatedSections = false,
  ) {
    const result = chooseTemplateSections(
      "/docs/<example>.md",
      items,
      additions,
      generatedSections,
    );
    const scrollIntoView = vi.fn();
    let dom: { window: Window & typeof globalThis & { close(): void } };
    mocks.panel.webview.postMessage.mockImplementation(async (message) => {
      dom.window.dispatchEvent(new dom.window.MessageEvent("message", { data: message }));
      return true;
    });
    dom = new JSDOM(mocks.panel.webview.html, {
      runScripts: "dangerously",
      beforeParse(window) {
        Object.defineProperty(window, "ResizeObserver", {
          value: class { observe() {} disconnect() {} },
        });
        Object.defineProperty(window.HTMLElement.prototype, "scrollIntoView", {
          value: scrollIntoView,
        });
        Object.defineProperty(window, "acquireVsCodeApi", {
          value: () => ({
            postMessage: (message: unknown) => mocks.message?.(message),
          }),
        });
      },
    });
    return { result, dom, page: within(dom.window.document.body), scrollIntoView };
  }

  it("uses the shared scrollbar styles within its nonce-protected stylesheet", async () => {
    const { result, dom, page } = openPrompt();
    try {
      const style = dom.window.document.querySelector("style");
      const policy = dom.window.document.querySelector('meta[http-equiv="Content-Security-Policy"]');
      expect(style?.textContent).toContain(overlayScrollbarCss);
      expect(policy?.getAttribute("content")).toContain(`style-src 'nonce-${style?.nonce}'`);
      expect(readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8"))
        .toContain('@import "./overlayScrollbar.css";');
      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("insets the remediation scrollbar by the root font size", async () => {
    const { result, dom, page } = openPrompt(conflicts, [], true);
    try {
      dom.window.document.documentElement.style.fontSize = "20px";
      Object.defineProperty(dom.window, "innerHeight", { configurable: true, value: 400 });
      Object.defineProperty(dom.window.document.documentElement, "scrollHeight", { configurable: true, value: 1000 });
      fireEvent(dom.window, new dom.window.Event("resize"));
      const scrollbar = page.getByRole("scrollbar", { name: "Editor scrollbar" });
      expect(scrollbar.style.top).toBe("20px");
      expect(scrollbar.style.height).toBe("360px");
      expect(scrollbar.getAttribute("aria-valuemax")).toBe("600");
      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("highlights changed words in both cards and updates them after editing", async () => {
    const { result, dom, page } = openPrompt([{
      key: "words",
      path: [{ level: 1, title: "Words", occurrence: 1 }],
      existing: "The <old> value stays.",
      template: "The <new> value stays.",
      reason: "changed",
    }], [], true);
    try {
      const group = page.getByRole("group", { name: "Words" });
      const cards = group.querySelectorAll(".card");
      await waitFor(() => {
        expect(cards[0].querySelector(".editor-highlight mark")?.textContent).toBe("old");
        expect(cards[1].querySelector(".preview mark")?.textContent).toBe("new");
      }, { container: dom.window.document.body });
      expect(cards[0].querySelector(".editor-highlight")?.textContent).toBe("The <old> value stays.");
      expect(cards[1].querySelector(".preview")?.querySelector("new")).toBeNull();
      const editor = within(group).getByRole("textbox", { name: "Edit Original text" });
      fireEvent.input(editor, { target: { value: "The <new> value stays." } });
      await waitFor(() => {
        expect(cards[0].querySelector(".editor-highlight mark")).toBeNull();
        expect(cards[1].querySelector(".preview mark")).toBeNull();
        expect(cards[0].querySelector(".editor-highlight")?.textContent).toBe("The <new> value stays.");
      }, { container: dom.window.document.body });
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["words"]),
        edits: new Map([["words", "The <new> value stays."]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("matches health editor button styling while preserving icon control layout", async () => {
    const { result, dom, page } = openPrompt(conflicts, [], true);
    try {
      const rules = Array.from(dom.window.document.styleSheets[0].cssRules) as CSSStyleRule[];
      const buttons = rules.find((rule) => rule.selectorText === ".actions button, .merge-toggle, .split-toggle");
      expect(buttons?.style.font).toBe("inherit");
      expect(buttons?.style.minHeight).toBe("28px");
      expect(buttons?.style.padding).toBe("4px 9px");
      expect(buttons?.style.color).toBe("var(--vscode-input-foreground)");
      expect(buttons?.style.background).toBe("var(--vscode-input-background)");
      expect(buttons?.style.border).toBe("1px solid var(--vscode-input-border, transparent)");
      expect(buttons?.style.borderRadius).toBe("4px");
      const hover = rules.find((rule) => rule.selectorText === ".actions button:hover:not(:disabled), .merge-toggle:hover:not(:disabled), .split-toggle:hover:not(:disabled)");
      expect(hover?.style.background).toBe("var(--vscode-toolbar-hoverBackground)");
      const focus = rules.find((rule) => rule.selectorText === "button:focus-visible");
      expect(focus?.style.outline).toBe("1px solid var(--vscode-focusBorder)");
      expect(focus?.style.outlineOffset).toBe("1px");
      const icons = rules.find((rule) => rule.selectorText === ".merge-toggle, .split-toggle");
      expect(icons?.style.display).toBe("grid");
      expect(icons?.style.width).toBe("2rem");
      const actions = rules.find((rule) => rule.selectorText === ".actions");
      expect(actions?.style.gap).toBe("6px");
      expect(actions?.style.flexWrap).toBe("wrap");
      expect(rules.some((rule) => rule.selectorText === "#cancel, #skip-all")).toBe(false);
      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("styles text editors with padded, rounded borders matching their cards", async () => {
    const { result, dom, page } = openPrompt([{
      key: "editor",
      path: [{ level: 1, title: "Editor", occurrence: 1 }],
      existing: "Original text",
      template: "Generated text",
      reason: "changed",
    }]);
    try {
      const rules = Array.from(dom.window.document.styleSheets[0].cssRules) as CSSStyleRule[];
      const cardRule = rules.find((rule) => rule.selectorText === ".card");
      const activeCardRule = rules.find((rule) => rule.selectorText === '.card:hover, .card[data-selected="true"]');
      const editorBaseRule = rules.find((rule) => rule.selectorText === ".editor-highlight, .card textarea, .merged-editor textarea");
      const editorLayoutRule = rules.find((rule) => rule.selectorText === ".card textarea, .merged-editor textarea");
      const editorRule = rules.find((rule) => rule.selectorText === ".card textarea");
      const mergedRule = rules.find((rule) => rule.selectorText === ".merged-editor textarea");

      expect(cardRule?.style.getPropertyValue("--card-border-color")).toBe("var(--vscode-panel-border)");
      expect(activeCardRule?.style.getPropertyValue("--card-border-color")).toBe("var(--vscode-focusBorder)");
      expect(editorBaseRule?.style.padding).toBe("0.5rem");
      expect(editorBaseRule?.style.borderRadius).toBe("5px");
      expect(editorLayoutRule?.style.resize).toBe("none");
      expect(editorLayoutRule?.style.overflow).toBe("hidden");
      expect(editorRule?.style.borderColor).toBe("var(--card-border-color)");
      expect(mergedRule?.style.borderColor).toBe("var(--vscode-focusBorder)");
      expect(mergedRule?.style.color).toBe("var(--vscode-editor-foreground)");

      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("keeps the custom editor borders without an extra focus outline", async () => {
    const { result, dom, page } = openPrompt([{
      key: "editor",
      path: [{ level: 1, title: "Editor", occurrence: 1 }],
      existing: "Original text",
      template: "Generated text",
      reason: "changed",
    }], [], true);
    try {
      for (const label of ["Original text", "Generated text"]) {
        fireEvent.click(page.getByRole("button", { name: label }));
        const editor = page.getByRole("textbox", { name: `Edit ${label}` });
        expect(dom.window.document.activeElement).toBe(editor);
        expect(dom.window.getComputedStyle(editor).outlineStyle).toBe("none");
      }

      fireEvent.click(page.getByRole("button", { name: "Merge sections" }));
      const merged = await page.findByRole("textbox", { name: "Edit Merged text" });
      await waitFor(() => {
        expect(dom.window.document.activeElement).toBe(merged);
      }, { container: dom.window.document.body });
      expect(dom.window.getComputedStyle(merged).outlineStyle).toBe("none");

      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("merges independent collisions using both drafts and accepts the edited results", async () => {
    const items: TemplateConflict[] = [
      { key: "description", path: [{ level: 1, title: "Description", occurrence: 1 }],
        existing: "Loads the local cache.", template: "Loads the remote cache.", reason: "changed" },
      { key: "return", path: [{ level: 1, title: "Return", occurrence: 1 }],
        existing: "Returns a user.", template: "Returns a user or null.", reason: "changed" },
    ];
    const { result, dom, page } = openPrompt(items, [], true);
    try {
      const description = within(page.getByRole("group", { name: "Description" }));
      const returns = within(page.getByRole("group", { name: "Return" }));
      fireEvent.click(description.getByRole("button", { name: "Merge sections" }));
      const merged = await description.findByRole("textbox", { name: "Edit Merged text" }) as HTMLTextAreaElement;
      expect(merged.value).toBe("Loads the local / remote cache.");
      expect(returns.getByRole("textbox", { name: "Edit Original text" })).toBeTruthy();
      fireEvent.input(merged, { target: { value: "Loads either cache." } });
      fireEvent.click(returns.getByRole("button", { name: "Merge sections" }));
      const mergedReturn = await returns.findByRole("textbox", { name: "Edit Merged text" }) as HTMLTextAreaElement;
      expect(mergedReturn.value).toBe("Returns a user or null.");
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["description", "return"]),
        edits: new Map([["description", "Loads either cache."], ["return", "Returns a user or null."]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("splits back to the original drafts and retains a merged draft", async () => {
    const { result, dom, page } = openPrompt([{
      key: "notes", path: [{ level: 1, title: "Notes", occurrence: 1 }],
      existing: "Old text", template: "New text", reason: "changed",
    }], [], true);
    try {
      const notes = within(page.getByRole("group", { name: "Notes" }));
      fireEvent.input(notes.getByRole("textbox", { name: "Edit Original text" }), { target: { value: "Edited old text" } });
      fireEvent.click(notes.getByRole("button", { name: "Generated text" }));
      fireEvent.input(notes.getByRole("textbox", { name: "Edit Generated text" }), { target: { value: "Edited new text" } });
      fireEvent.click(notes.getByRole("button", { name: "Merge sections" }));
      const merged = await notes.findByRole("textbox", { name: "Edit Merged text" }) as HTMLTextAreaElement;
      expect(merged.value).toBe("Edited old / new text");
      fireEvent.input(merged, { target: { value: "Edited merged text" } });
      await waitFor(
        () => expect(notes.getByRole("button", { name: "Split sections" }).closest(".choices")?.querySelector(".choice-pair")?.hasAttribute("hidden")).toBe(true),
        { container: dom.window.document.body },
      );
      fireEvent.click(notes.getByRole("button", { name: "Split sections" }));
      expect((notes.getByRole("textbox", { name: "Edit Generated text" }) as HTMLTextAreaElement).value).toBe("Edited new text");
      fireEvent.click(notes.getByRole("button", { name: "Original text" }));
      expect((notes.getByRole("textbox", { name: "Edit Original text" }) as HTMLTextAreaElement).value).toBe("Edited old text");
      fireEvent.click(notes.getByRole("button", { name: "Merge sections" }));
      expect((notes.getByRole("textbox", { name: "Edit Merged text" }) as HTMLTextAreaElement).value).toBe("Edited merged text");
      fireEvent.click(notes.getByRole("button", { name: "Split sections" }));
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["notes"]),
        edits: new Map([["notes", "Edited old text"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("merges empty and multiline sections while preserving the original line endings", async () => {
    const items: TemplateConflict[] = [
      { key: "empty", path: [{ level: 1, title: "Empty", occurrence: 1 }],
        existing: "", template: "New text", reason: "changed" },
      { key: "lines", path: [{ level: 1, title: "Lines", occurrence: 1 }],
        existing: "First\r\nold line\r\nLast", template: "First\r\nnew line\r\nLast", reason: "changed" },
    ];
    const { result, dom, page } = openPrompt(items, [], true);
    try {
      const empty = within(page.getByRole("group", { name: "Empty" }));
      const lines = within(page.getByRole("group", { name: "Lines" }));
      fireEvent.click(empty.getByRole("button", { name: "Merge sections" }));
      expect((await empty.findByRole("textbox", { name: "Edit Merged text" }) as HTMLTextAreaElement).value).toBe("New text");
      fireEvent.click(lines.getByRole("button", { name: "Merge sections" }));
      expect((await lines.findByRole("textbox", { name: "Edit Merged text" }) as HTMLTextAreaElement).value).toBe("First\nold / new line\nLast");
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["empty", "lines"]),
        edits: new Map([["empty", "New text"], ["lines", "First\r\nold / new line\r\nLast"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("offers merge only for Markdown collisions with both sections present", async () => {
    const collision = openPrompt(conflicts, [], true);
    try {
      expect(collision.page.getAllByRole("button", { name: "Merge sections" })).toHaveLength(1);
      fireEvent.click(collision.page.getByRole("button", { name: "Cancel" }));
      await expect(collision.result).resolves.toBeUndefined();
    } finally {
      collision.dom.window.close();
    }
    const template = openPrompt(conflicts);
    try {
      expect(template.page.queryByRole("button", { name: "Merge sections" })).toBeNull();
      fireEvent.click(template.page.getByRole("button", { name: "Cancel" }));
      await expect(template.result).resolves.toBeUndefined();
    } finally {
      template.dom.window.close();
    }
  });

  it("reports a timed out or stale merge without replacing the existing drafts", async () => {
    const { result, dom, page } = openPrompt([conflicts[0]], [], true);
    try {
      const editor = page.getByRole("textbox", { name: "Edit Original text" }) as HTMLTextAreaElement;
      dom.window.dispatchEvent(new dom.window.MessageEvent("message", {
        data: { type: "merge", index: 0, revision: 0 },
      }));
      expect(page.getByRole("status").textContent).toBe("The merge timed out. Try again or edit a selected version.");
      fireEvent.input(editor, { target: { value: "New draft" } });
      dom.window.dispatchEvent(new dom.window.MessageEvent("message", {
        data: { type: "merge", index: 0, revision: 0, changes: [{ value: "Stale" }] },
      }));
      expect(page.getByRole("status").textContent).toBe("The text changed while preparing the merge. Try again.");
      expect(editor.value).toBe("New draft");
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["notes"]), edits: new Map([["notes", "New draft"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("highlights only changed lines while preserving multiline text and word highlights", async () => {
    const original = "Unchanged\nThe old value.\n\nLast line.\n";
    const generated = "Unchanged\nThe new value.\n\nLast line.\n";
    const { result, dom, page } = openPrompt([{
      key: "lines",
      path: [],
      existing: original,
      template: generated,
      reason: "changed",
    }], [], true);
    try {
      await waitFor(() => {
        const cards = page.getByRole("group").querySelectorAll(".card");
        for (const [index, card] of [...cards].entries()) {
          const content = card.querySelector(index === 0 ? ".editor-highlight" : ".preview")!;
          expect(content.textContent).toBe(index === 0 ? original : generated);
          expect(content.querySelectorAll(".diff-line")).toHaveLength(5);
          expect(content.querySelectorAll(".diff-line.changed")).toHaveLength(1);
          expect(content.querySelector(".diff-line.changed")?.textContent).toBe(index === 0 ? "The old value.\n" : "The new value.\n");
          expect(content.querySelector(".diff-line.changed mark")?.textContent).toBe(index === 0 ? "old" : "new");
        }
      }, { container: dom.window.document.body });
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({ keepExisting: new Set(["lines"]), edits: new Map() });
    } finally {
      dom.window.close();
    }
  });

  it("ignores stale highlights and reports a highlighting timeout without losing edits", async () => {
    const { result, dom, page } = openPrompt([conflicts[0]], [], true);
    try {
      const editor = page.getByRole("textbox", { name: "Edit Original text" });
      fireEvent.input(editor, { target: { value: "New draft" } });
      const highlight = page.getByRole("group", { name: "Notes" }).querySelector(".editor-highlight")!;
      dom.window.dispatchEvent(new dom.window.MessageEvent("message", {
        data: { type: "diff", index: 0, revision: 0, changes: [{ value: "Stale", removed: true }] },
      }));
      expect(highlight.textContent).toBe("New draft");
      dom.window.dispatchEvent(new dom.window.MessageEvent("message", {
        data: { type: "diff", index: 0, revision: 1 },
      }));
      expect(page.getByRole("status").textContent).toBe("Difference highlighting timed out.");
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["notes"]),
        edits: new Map([["notes", "New draft"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("keeps the current collision in view when selecting remedies or editing", async () => {
    const { result, dom, page, scrollIntoView } = openPrompt(conflicts, [], true);
    try {
      const groups = page.getAllByRole("group");
      const first = within(groups[0]);
      fireEvent.click(first.getByRole("button", { name: "Original text" }));
      expect(scrollIntoView).not.toHaveBeenCalled();

      const editor = first.getByRole("textbox", { name: "Edit Original text" });
      fireEvent.click(editor);
      fireEvent.input(editor, { target: { value: "Edited" } });
      expect(scrollIntoView).not.toHaveBeenCalled();

      fireEvent.click(within(groups[1]).getByRole("button", { name: "Generated text" }));
      fireEvent.click(within(groups[2]).getByRole("button", { name: "Generated text" }));
      expect(scrollIntoView).not.toHaveBeenCalled();

      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["notes"]),
        edits: new Map([["notes", "Edited"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("does not scroll between template conflicts when selecting a card", async () => {
    const { result, dom, page, scrollIntoView } = openPrompt();
    try {
      fireEvent.click(within(page.getByRole("group", { name: "Notes" }))
        .getByRole("button", { name: "Generated text" }));
      expect(scrollIntoView).not.toHaveBeenCalled();
      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("fits textareas to content when shown, edited, and resized", async () => {
    const { result, dom, page } = openPrompt();
    try {
      const notes = within(page.getByRole("group", { name: "Notes" }));
      const original = notes.getByRole("textbox", { name: "Edit Original text" });
      const generated = notes.getByLabelText("Edit Generated text");
      let height = 240;
      Object.defineProperty(original, "scrollHeight", { get: () => height });
      Object.defineProperty(generated, "scrollHeight", { get: () => 480 });

      fireEvent.click(notes.getByRole("button", { name: "Original text" }));
      expect(original.style.height).toBe("240px");
      height = 640;
      fireEvent.input(original, { target: { value: "Longer\ncontent" } });
      expect(original.style.height).toBe("640px");
      height = 24;
      fireEvent.input(original, { target: { value: "" } });
      expect(original.style.height).toBe("24px");
      height = 96;
      fireEvent(dom.window, new dom.window.Event("resize"));
      expect(original.style.height).toBe("96px");

      fireEvent.click(notes.getByRole("button", { name: "Generated text" }));
      expect(generated.style.height).toBe("480px");
      expect(original.hidden).toBe(true);
      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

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
      expect(generated.querySelector(".preview")?.textContent).toBe("new");
      expect(original.getAttribute("aria-pressed")).toBe("true");
      expect(generated.getAttribute("aria-pressed")).toBe("false");
      const originalEditor = notes.getByRole("textbox", { name: "Edit Original text" });
      expect(originalEditor.closest(".card")).toBe(original.closest(".card"));
      expect(dom.window.document.querySelectorAll("script")).toHaveLength(1);
      expect(page.getAllByText("Section not present")).toHaveLength(2);
      expect(page.getByText("Section is empty")).toBeTruthy();

      fireEvent.click(generated.closest(".card")!);
      expect(original.getAttribute("aria-pressed")).toBe("false");
      expect(generated.getAttribute("aria-pressed")).toBe("true");
      const generatedEditor = notes.getByRole("textbox", { name: "Edit Generated text" });
      expect(generatedEditor.closest(".card")).toBe(generated.closest(".card"));
      expect(dom.window.document.activeElement).toBe(generatedEditor);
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
      await expect(result).resolves.toEqual({ keepExisting: new Set(["removed", "deleted"]), edits: new Map() });
      expect(mocks.panel.dispose).toHaveBeenCalledOnce();
    } finally {
      dom.window.close();
    }
  });

  it("labels generated-section collisions without exposing their content as HTML", async () => {
    const result = chooseTemplateSections("/docs/example.md", [conflicts[0]], [], true);
    expect(getEditorDocument("templateConflict")).toBe("/docs/example.md");
    const dom = new JSDOM(mocks.panel.webview.html, {
      runScripts: "dangerously",
      beforeParse(window) {
        Object.defineProperty(window, "ResizeObserver", {
          value: class { observe() {} disconnect() {} },
        });
        Object.defineProperty(window, "acquireVsCodeApi", {
          value: () => ({ postMessage: (message: unknown) => mocks.message?.(message) }),
        });

      },
    });
    try {
      const page = within(dom.window.document.body);
      expect(page.getByRole("heading", { name: "Resolve Markdown collisions" })).toBeTruthy();
      expect(page.getByRole("button", { name: "Original text" }).querySelector("script")).toBeNull();
      fireEvent.click(page.getByRole("button", { name: "Cancel" }));
      await expect(result).resolves.toBeUndefined();
      expect(getEditorDocument("templateConflict")).toBeUndefined();
    } finally {
      dom.window.close();
    }
  });

  it("edits either selected version, retains drafts when switching, and preserves absence", async () => {
    const { result, dom, page } = openPrompt();
    try {
      const notes = within(page.getByRole("group", { name: "Notes" }));
      const original = notes.getByRole("textbox", { name: "Edit Original text" }) as HTMLTextAreaElement;
      expect(original.value).toBe("edited\n<script>bad()</script>");
      fireEvent.input(original, { target: { value: "My original draft" } });
      fireEvent.click(notes.getByRole("button", { name: "Generated text" }));
      const generated = notes.getByRole("textbox", { name: "Edit Generated text" }) as HTMLTextAreaElement;
      expect(generated.value).toBe("new");
      fireEvent.input(generated, { target: { value: "My generated draft" } });
      fireEvent.click(notes.getByRole("button", { name: "Original text" }));
      expect(original.value).toBe("My original draft");
      expect(generated.hidden).toBe(true);
      expect(notes.getByRole("button", { name: "Generated text" }).querySelector(".preview")?.textContent).toBe("My generated draft");
      fireEvent.click(notes.getByRole("button", { name: "Generated text" }));
      expect(generated.value).toBe("My generated draft");
      expect(original.hidden).toBe(true);
      expect(notes.getByRole("button", { name: "Original text" }).querySelector(".preview")?.textContent).toBe("My original draft");
      const removed = within(page.getByRole("group", { name: "Notes (2)" }));
      fireEvent.click(removed.getByRole("button", { name: "Generated text" }));
      expect(removed.queryByRole("textbox")).toBeNull();
      expect(removed.getByText("Section not present")).toBeTruthy();
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["deleted"]),
        edits: new Map([["notes", "My generated draft"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("retains the selected version's line endings when edited", async () => {
    const { result, dom, page } = openPrompt([{
      key: "windows",
      path: [{ level: 1, title: "Windows", occurrence: 1 }],
      existing: "\r\nFirst\r\nSecond",
      template: "New\r\nText",
      reason: "changed",
    }]);
    try {
      const editor = page.getByLabelText("Edit Original text") as HTMLTextAreaElement;
      expect(editor.value).toBe("\nFirst\nSecond");
      fireEvent.input(editor, { target: { value: "\nEdited\nSecond" } });
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["windows"]),
        edits: new Map([["windows", "\r\nEdited\r\nSecond"]]),
      });
    } finally {
      dom.window.close();
    }
  });

  it("allows editing an empty selected section within its card", async () => {
    const { result, dom, page } = openPrompt();
    try {
      const deleted = within(page.getByRole("group", { name: "Preamble" }));
      expect(deleted.queryByRole("textbox")).toBeNull();
      fireEvent.click(deleted.getByRole("button", { name: "Generated text" }));
      const editor = deleted.getByRole("textbox", { name: "Edit Generated text" }) as HTMLTextAreaElement;
      expect(editor.value).toBe("");
      fireEvent.input(editor, { target: { value: "New content" } });
      fireEvent.click(page.getByRole("button", { name: "Accept" }));
      await expect(result).resolves.toEqual({
        keepExisting: new Set(["notes", "removed"]),
        edits: new Map([["deleted", "New content"]]),
      });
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
    await expect(generated.result).resolves.toEqual({ keepExisting: new Set(), edits: new Map() });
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
      expect(mocks.createPanel).toHaveBeenCalledOnce();
    } finally {
      skipped.dom.window.close();
    }

    const nextSync = templateConflictSession.run(
      { skipAll: false },
      openPrompt,
    );
    try {
      expect(mocks.createPanel).toHaveBeenCalledTimes(2);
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
