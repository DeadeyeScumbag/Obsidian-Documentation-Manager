// @vitest-environment jsdom
import { createElement } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import MarkdownIt from "markdown-it";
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
  it("renders Markdown visually and returns unchanged content without rewriting it", async () => {
    const content = "A **bold** [link](./guide.md).\n\n```ts\nrun();\n```";
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { title: "Edit issue", content, onSave, onCancel: vi.fn() }));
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
    render(createElement(HealthIssueEditor, { title: "Edit issue", content, onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    expect(editor.querySelector("code")?.textContent).toBe("[notes ? `\\n${notes}` : ''].join");
    const save = screen.getByRole("button", { name: "Save" }) as HTMLButtonElement;
    await waitFor(() => expect(save.disabled).toBe(false));
    fireEvent.click(save);
    expect(onSave).toHaveBeenCalledWith(content);
    const instance = (editor as HTMLElement & { editor: Editor }).editor;
    instance.commands.insertContentAt(1, "Reviewed. ");
    fireEvent.click(save);
    const tokens = new MarkdownIt().parse(onSave.mock.lastCall?.[0], {});
    expect(tokens[1].children?.find((token) => token.type === "code_inline")?.content)
      .toBe("[notes ? `\\n${notes}` : ''].join");
  });

  it("retains the editor on a save error and disables actions while saving", async () => {
    const onCancel = vi.fn();
    const props = { title: "Edit issue", content: "Details.", onSave: vi.fn(), onCancel };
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
    render(createElement(HealthIssueEditor, { title: "Edit issue", content: "Details.", onSave, onCancel: vi.fn() }));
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
    render(createElement(HealthIssueEditor, { title: "Edit issue", content, onSave, onCancel: vi.fn() }));
    expect((await screen.findByRole("alert")).textContent).toContain("cannot safely preserve");
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("blocks saving when the host reports unsupported link syntax", async () => {
    render(createElement(HealthIssueEditor, {
      title: "Edit issue", content: "[guide][ref]",
      unsupportedReason: "Reference links require context.",
      onSave: vi.fn(), onCancel: vi.fn(),
    }));
    expect((await screen.findByRole("alert")).textContent).toBe("Reference links require context.");
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("applies a link to selected text and saves Markdown", async () => {
    const onSave = vi.fn();
    render(createElement(HealthIssueEditor, { title: "Edit issue", content: "Guide", onSave, onCancel: vi.fn() }));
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
    render(createElement(HealthIssueEditor, { title: "Edit issue", content: "run();", onSave, onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    fireEvent.click(screen.getByRole("button", { name: "Code block" }));
    await waitFor(() => expect(editor.querySelector("pre code")?.textContent).toBe("run();"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave.mock.lastCall?.[0].trimEnd()).toBe("```\nrun();\n```");
  });

  it("rejects unsafe link destinations", async () => {
    render(createElement(HealthIssueEditor, { title: "Edit issue", content: "Guide", onSave: vi.fn(), onCancel: vi.fn() }));
    const editor = await screen.findByRole("textbox", { name: "Issue content" });
    const instance = (editor as HTMLElement & { editor: Editor }).editor;
    instance.commands.setTextSelection({ from: 1, to: 6 });
    fireEvent.change(screen.getByLabelText("Link destination"), { target: { value: "javascript:alert(1)" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply link" }));
    expect(screen.getByRole("alert").textContent).toContain("valid link");
    expect(editor.querySelector("a")).toBeNull();
  });

  it("requires a selection before applying a link", async () => {
    render(createElement(HealthIssueEditor, { title: "Edit issue", content: "Details.", onSave: vi.fn(), onCancel: vi.fn() }));
    await screen.findByRole("textbox", { name: "Issue content" });
    fireEvent.change(screen.getByLabelText("Link destination"), { target: { value: "./guide.md" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply link" }));
    expect(screen.getByRole("alert").textContent).toContain("Select text");
  });
});
