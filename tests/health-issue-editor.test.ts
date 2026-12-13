// @vitest-environment jsdom
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import MDIt from "markdown-it";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HealthIssueEditor } from "../src/views/components/HealthIssueEditor";
import type { Editor } from "@tiptap/react";

const rects = Object.getOwnPropertyDescriptor(Range.prototype, "getClientRects");
const boundingRect = Object.getOwnPropertyDescriptor(Range.prototype, "getBoundingClientRect");

beforeEach(() => {
  Object.defineProperty(Range.prototype, "getClientRects", { configurable: true, value: () => [] });
  Object.defineProperty(Range.prototype, "getBoundingClientRect", { configurable: true, value: () => new DOMRect(0, 0, 1, 1) });
});

afterEach(() => {
  cleanup();
  if (rects) Object.defineProperty(Range.prototype, "getClientRects", rects);
  else Reflect.deleteProperty(Range.prototype, "getClientRects");
  if (boundingRect) Object.defineProperty(Range.prototype, "getBoundingClientRect", boundingRect);
  else Reflect.deleteProperty(Range.prototype, "getBoundingClientRect");
});

describe("health issue editor", () => {
  it("uses thumb-only scrollbars for the function preview and editor panel", () => {
    const style = document.createElement("style");
    style.textContent =
      "body { scrollbar-color: #777 #252526; scrollbar-width: thin; }\n" +
      readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
    document.head.append(style);
    try {
      render(createElement(HealthIssueEditor, {
        content: "", functionSource: "function run() {}",
        onSave: vi.fn(), onCancel: vi.fn(),
      }));
      expect(screen.queryByRole("heading", { level: 2 })).toBeNull();
      const source = screen.getByRole("region", { name: "Function source" });
      for (const element of [source, source.closest("main")!, source.parentElement!.querySelector(".health-editor-content")!]) {
        expect(element.classList.contains("native-scrollbar")).toBe(true);
        expect(getComputedStyle(element).scrollbarColor).toBe("auto");
        expect(getComputedStyle(element).scrollbarWidth).toBe("auto");
      }
      const rules = Array.from(style.sheet!.cssRules).filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule);
      const buttons = rules.find((rule) => rule.selectorText.includes(".native-scrollbar::-webkit-scrollbar-button"));
      const track = rules.find((rule) => rule.selectorText.includes(".native-scrollbar::-webkit-scrollbar-track-piece"));
      expect(buttons?.style.display).toBe("none");
      expect(buttons?.style.height).toBe("0px");
      expect(track?.style.backgroundColor).toBe("transparent");
    } finally {
      style.remove();
    }
  });

  it("shows the full function as read-only source above the editor", async () => {
    const funcSource = 'export function run() {\n  return "<script>unsafe</script>";\n}';
    const style = document.createElement("style");
    style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
    document.head.append(style);
    try {
      render(createElement(HealthIssueEditor, {
        content: "Details.", functionSource: funcSource, onSave: vi.fn(), onCancel: vi.fn(),
      }));
      const source = screen.getByRole("region", { name: "Function source" });
      const editor = await screen.findByRole("textbox", { name: "Issue content" });
      expect(source.textContent).toBe(funcSource);
      expect(source.querySelector("script")).toBeNull();
      expect(source.querySelector(".hljs-keyword")?.textContent).toBe("export");
      expect(source.querySelector(".hljs-string")?.textContent).toBe('"<script>unsafe</script>"');
      expect(source.compareDocumentPosition(editor) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(source.tabIndex).toBe(0);
      expect(getComputedStyle(source).overflow).toBe("auto");
      expect(getComputedStyle(source).borderWidth).toBe("0px");
      expect(source.nextElementSibling?.tagName).toBe("HR");
      expect(source.nextElementSibling?.className).toBe("health-editor-source-divider");
      expect(getComputedStyle(source.nextElementSibling!).borderTopStyle).toBe("solid");
      expect(getComputedStyle(source.closest("main")!).maxHeight).toBe(`${window.innerHeight}px`);
    } finally {
      style.remove();
    }
  });

  it.each(["javascript", "typescript"] as const)("highlights %s JSX without changing the source", (funcLanguage) => {
    const funcSource = 'export const Component = () => <div className="card">Hello</div>;';
    render(createElement(HealthIssueEditor, {
      content: "", functionSource: funcSource, functionLanguage: funcLanguage, onSave: vi.fn(), onCancel: vi.fn(),
    }));
    const source = screen.getByRole("region", { name: "Function source" });
    expect(source.textContent).toBe(funcSource);
    expect(source.querySelector(".hljs-keyword")).not.toBeNull();
    expect(source.querySelector(".hljs-name")?.textContent).toBe("div");
    expect(source.querySelector(".hljs-string")?.textContent).toBe('"card"');
  });

  it("uses 5px rounded borders for the content editor and link input", async () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(join(__dirname, "../src/views/documentationPanel.css"), "utf8");
    document.head.append(style);
    try {
      render(createElement(HealthIssueEditor, {
        content: "Details.", onSave: vi.fn(), onCancel: vi.fn(),
      }));
      const editor = await screen.findByRole("textbox", { name: "Issue content" });
      const content = editor.closest(".health-editor-content");
      expect(content).not.toBeNull();
      expect(getComputedStyle(content!).borderRadius).toBe("5px");
      expect(getComputedStyle(screen.getByRole("textbox", { name: "Link destination" })).borderRadius).toBe("5px");
    } finally {
      style.remove();
    }
  });

  it("shows an issue description and expected Markdown example", () => {
    render(createElement(HealthIssueEditor, {
      description: "Add a representative usage example for run.",
      exampleLabel: "Expected Markdown example",
      expectedExample: "```ts\nconst result = run(input);\n```",
      content: "",
      onSave: vi.fn(),
      onCancel: vi.fn(),
    }));
    expect(screen.getByText("Add a representative usage example for run.")).toBeTruthy();
    const example = screen.getByRole("region", { name: "Expected Markdown example" });
    expect(example.textContent).toContain("const result = run(input);");
  });

  it("renders Markdown visually and returns unchanged content without rewriting it", async () => {
    const content = "A **bold** [link](./guide.md).\n\n```ts\nrun();\n```";
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { content, onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    expect(editor.querySelector("strong")?.textContent).toBe("bold");
    expect(editor.querySelector("a")?.getAttribute("href")).toBe("./guide.md");
    expect(editor.querySelector("pre code")?.textContent).toBe("run();");
    const save = screen.getByRole("button", { name: "Save" }) as HTMLButtonElement;
    await waitFor(() => expect(save.disabled).toBe(false));
    fireEvent.click(save);
    expect(onSave).toHaveBeenCalledWith(content);
  });

  it("allows generated observations containing nested backticks", async () => {
    const content = "Needs review. Observed calls: ``[notes ? `\\n${notes}` : ''].join``.";
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { content, onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    expect(editor.querySelector("code")?.textContent).toBe("[notes ? `\\n${notes}` : ''].join");
    const save = screen.getByRole("button", { name: "Save" }) as HTMLButtonElement;
    await waitFor(() => expect(save.disabled).toBe(false));
    fireEvent.click(save);
    expect(onSave).toHaveBeenCalledWith(content);
    const instance = (editor as HTMLElement & { editor: Editor }).editor;
    instance.commands.insertContentAt(1, "Reviewed. ");
    fireEvent.click(save);
    const tokens = new MDIt().parse(onSave.mock.lastCall?.[0], {});
    expect(tokens[1].children?.find((token) => token.type === "code_inline")?.content)
      .toBe("[notes ? `\\n${notes}` : ''].join");
  });

  it("retains the editor on a save error and disables actions while saving", async () => {
    const onCancel = vi.fn();
    const props = { content: "Details.", onSave: vi.fn(), onCancel };
    const { rerender } = render(createElement(HealthIssueEditor, props));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    rerender(createElement(HealthIssueEditor, { ...props, busy: true }));
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(createElement(HealthIssueEditor, { ...props, error: "Save failed." }));
    expect(screen.getByRole("alert").textContent).toBe("Save failed.");
    expect(screen.getByRole("textbox", { name: "Issue content" })).toBe(editor);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledOnce();
  });

  it("saves formatting applied to selected text", async () => {
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { content: "Details.", onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    const instance = (editor as HTMLElement & { editor: Editor }).editor;
    instance.commands.setTextSelection({ from: 1, to: 9 });
    fireEvent.mouseDown(screen.getByRole("button", { name: "Bold" }));
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    await waitFor(() => expect(editor.querySelector("strong")?.textContent).toBe("Details."));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledWith("**Details.**");
  });

  it.each(["[[A note|Label]]", "<!-- managed marker -->\nDetails."])(
    "refuses to save unsupported content: %s",
    async (content) => {
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { content, onSave, onCancel: vi.fn() }));
    expect((await screen.findByRole("alert")).textContent).toContain("cannot safely preserve");
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("blocks saving when the host reports unsupported link syntax", async () => {
    render(createElement(HealthIssueEditor, {
      content: "[guide][ref]",
      unsupportedReason: "Reference links require context.",
      onSave: vi.fn(), onCancel: vi.fn(),
    }));
    expect((await screen.findByRole("alert")).textContent).toBe("Reference links require context.");
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("applies a link to selected text and saves Markdown", async () => {
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { content: "Guide", onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    const instance = (editor as HTMLElement & { editor: Editor }).editor;
    instance.commands.setTextSelection({ from: 1, to: 6 });
    fireEvent.change(screen.getByLabelText("Link destination"), { target: { value: "./guide.md" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply link" }));
    await waitFor(() => expect(editor.querySelector("a")?.getAttribute("href")).toBe("./guide.md"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledWith("[Guide](./guide.md)");
  });

  it("creates and saves fenced code blocks", async () => {
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { content: "run();", onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    fireEvent.click(screen.getByRole("button", { name: "Code block" }));
    await waitFor(() => expect(editor.querySelector("pre code")?.textContent).toBe("run();"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave.mock.lastCall?.[0].trimEnd()).toBe("```\nrun();\n```");
  });

  it("rejects unsafe link destinations", async () => {
    render(createElement(HealthIssueEditor, { content: "Guide", onSave: vi.fn(), onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    const instance = (editor as HTMLElement & { editor: Editor }).editor;
    instance.commands.setTextSelection({ from: 1, to: 6 });
    fireEvent.change(screen.getByLabelText("Link destination"), { target: { value: "javascript:alert(1)" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply link" }));
    expect(screen.getByRole("alert").textContent).toContain("valid link");
    expect(editor.querySelector("a")).toBeNull();
  });

  it("requires a selection before applying a link", async () => {
    render(createElement(HealthIssueEditor, { content: "Details.", onSave: vi.fn(), onCancel: vi.fn() }));
    await screen.findByRole("textbox", { name: "Issue content" });
    fireEvent.change(screen.getByLabelText("Link destination"), { target: { value: "./guide.md" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply link" }));
    expect(screen.getByRole("alert").textContent).toContain("Select text");
  });
});
