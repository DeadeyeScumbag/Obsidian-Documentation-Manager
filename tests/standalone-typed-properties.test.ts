import { beforeEach, describe, expect, it, vi } from "vitest";
import YAML from "yaml";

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
  readFile: vi.fn(),
  updateFile: vi.fn(),
  postMessage: vi.fn(),
  getCustomDocDefaults: vi.fn(),
  regenerate: vi.fn(),
  verifyDocument: vi.fn(),
  prepareLinks: vi.fn(),
  handler: undefined as ((message: unknown) => void) | undefined,
  panel: {
    webview: { html: "", onDidReceiveMessage: vi.fn(), postMessage: vi.fn() },
    dispose: vi.fn(),
  },
}));

vi.mock("vscode", () => ({
  ViewColumn: { Active: 1 },
  window: {
    showErrorMessage: vi.fn(),
    createWebviewPanel: () => mocks.panel,
  },
}));
vi.mock("node:fs/promises", () => ({ default: { readFile: mocks.readFile } }));
vi.mock("../src/config", () => ({
  COMPONENT_KINDS: new Set(["view", "text"]),
  CUSTOM_DOC_PROPS: { note: "global default" },
  CUSTOM_DOC_PROP_OPTIONS: {},
  DOC_PROPERTY_DEFINITIONS: {
    componentType: {
      type: "text",
      default: "view",
      validValues: ["view", "text"],
    },
    count: { type: "number", default: 1, validValues: [1, 2] },
    sizes: { type: "list", default: [2], validValues: [2, "large"] },
    note: {
      type: "text",
      default: "global default",
      validValues: [],
      rootDefaults: { src: "root default" },
    },
  },
  DOC_STATUSES: new Set(),
  PLATFORMS: new Set(),
  docRoot: "/docs",
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
}));
vi.mock("../src/fileSync/fileSystem", () => ({ updateFile: mocks.updateFile }));
vi.mock("../src/fileSync/markdown/blocks/docProps", () => ({
  getCustomDocDefaults: mocks.getCustomDocDefaults,
}));
vi.mock("../src/fileSync/markdown/crud", () => ({
  updateComponentTemplate: mocks.regenerate,
}));
vi.mock("../src/fileSync/markdown/documentGuard", () => ({
  guardDocumentation: () => mocks.verifyDocument,
}));
vi.mock("../src/fileSync/markdown/obsidianLinkUpdates", () => ({
  prepareObsidianLinkUpdates: mocks.prepareLinks,
}));
vi.mock("../src/fileSync/paths", () => ({ getRelPath: () => "file.md" }));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));

import { openPropsEditor } from "../src/commands/propsEditor";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.readFile.mockResolvedValue(
    "---\ncomponentType: view\ncount: 9\nsizes: [2]\n---\nBody",
  );
  mocks.updateFile.mockReset().mockResolvedValue(undefined);
  mocks.postMessage.mockResolvedValue(true);
  mocks.getCustomDocDefaults.mockReturnValue({ note: "root default" });
  mocks.verifyDocument.mockResolvedValue(undefined);
  mocks.regenerate.mockReset();
  mocks.prepareLinks.mockReset();
  mocks.panel.webview.html = "";
  mocks.panel.webview.postMessage = mocks.postMessage;
  mocks.panel.webview.onDidReceiveMessage.mockImplementation((handler) => {
    mocks.handler = handler;
  });
  mocks.handler = undefined;
});

describe("standalone typed properties", () => {
  it("defers text saves until focus leaves the input", async () => {
    mocks.readFile.mockResolvedValue(
      "---\ncomponentType: view\ncount: 1\nsizes: [2]\nnote: original\n---\nBody",
    );
    await openPropsEditor("/docs/file.md");
    const postMessage = vi.fn();
    let timer: (() => void) | undefined;
    const dom = new JSDOM(mocks.panel.webview.html, {
      runScripts: "dangerously",
      beforeParse(window) {
        Object.defineProperty(window, "acquireVsCodeApi", {
          value: () => ({ postMessage }),
        });
        Object.defineProperty(window, "setTimeout", {
          value: (callback: () => void) => { timer = callback; return 1; },
        });
        Object.defineProperty(window, "clearTimeout", {
          value: () => { timer = undefined; },
        });
      },
    });
    try {
      const input = dom.window.document.querySelector<HTMLInputElement>('input[name="note"]')!;
      input.value = "changed";
      input.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
      expect(timer).toBeUndefined();
      expect(postMessage).not.toHaveBeenCalled();
      input.dispatchEvent(new dom.window.FocusEvent("focusout", { bubbles: true }));
      expect(timer).toBeDefined();
      timer!();
      expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({
        type: "save",
        values: expect.objectContaining({ note: "changed" }),
      }));
    } finally {
      dom.window.close();
    }
  });

  it("cancels component changes without writing and requires a paired source", async () => {
    mocks.regenerate.mockResolvedValueOnce(undefined);
    await openPropsEditor("/docs/file.md", "/project/src/file.ts");
    mocks.handler?.({
      type: "save",
      revision: 1,
      values: { componentType: "text" },
    });
    await vi.waitFor(() =>
      expect(mocks.postMessage).toHaveBeenCalledWith({
        type: "cancelled",
        revision: 1,
        previousComponentType: "view",
      }),
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();

    await openPropsEditor("/docs/file.md");
    mocks.handler?.({
      type: "save",
      revision: 2,
      values: { componentType: "text" },
    });
    await vi.waitFor(() =>
      expect(mocks.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "saveError",
          revision: 2,
          error: expect.stringContaining("paired source"),
        }),
      ),
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("writes a regenerated document and refreshes the editor after overwrite", async () => {
    const regenerated = "---\ncomponentType: text\n---\nNew template";
    mocks.regenerate.mockResolvedValueOnce({
      markdown: regenerated,
      verifyTemplate: vi.fn(),
      recordDependencies: vi.fn(),
    });
    mocks.prepareLinks.mockResolvedValueOnce({
      markdown: regenerated,
      verify: vi.fn(),
      writeLinks: vi.fn(),
    });
    mocks.updateFile.mockImplementation(async () => {
      mocks.readFile.mockResolvedValue(regenerated);
    });
    await openPropsEditor("/docs/file.md", "/project/src/file.ts");
    mocks.handler?.({
      type: "save",
      revision: 1,
      values: { componentType: "text" },
    });
    await vi.waitFor(() => expect(mocks.panel.dispose).toHaveBeenCalledOnce());
    expect(mocks.updateFile).toHaveBeenCalledWith(
      "/docs",
      "file.md",
      ".md",
      regenerated,
      expect.any(Function),
    );
    await vi.waitFor(() =>
      expect(mocks.panel.webview.html).toContain('value="text" selected'),
    );
  });

  it("does not replace invalid current choices and validates saves", async () => {
    await openPropsEditor("/docs/file.md");
    expect(mocks.panel.webview.html).toContain(
      '<option value="" selected disabled>Choose a valid value</option>',
    );

    mocks.handler?.({
      type: "save",
      revision: 1,
      values: { componentType: "view", count: 9, sizes: [2] },
    });
    await vi.waitFor(() =>
      expect(mocks.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({ type: "saveError", revision: 1 }),
      ),
    );
    expect(mocks.updateFile).not.toHaveBeenCalled();

    mocks.handler?.({
      type: "save",
      revision: 2,
      values: { componentType: "view", count: 2, sizes: [2, "large"] },
    });
    await vi.waitFor(() =>
      expect(mocks.postMessage).toHaveBeenCalledWith({
        type: "saved",
        revision: 2,
      }),
    );
    const markdown = mocks.updateFile.mock.calls[0][3] as string;
    expect(
      YAML.parse(/^---\n([\s\S]*?)\n---/.exec(markdown)![1]),
    ).toMatchObject({
      componentType: "view",
      count: 2,
      sizes: [2, "large"],
    });
  });

  it("keeps existing links on one line when saving properties", async () => {
    const link = "[TableHeaderCellEditor](src/views/components/forms/TableHeaderCellEditor.md)";
    mocks.readFile.mockResolvedValue(
      `---\ncomponentType: view\nwhereUsed:\n  - "${link}"\n---\nBody`,
    );
    await openPropsEditor("/docs/file.md");
    mocks.handler?.({
      type: "save",
      revision: 1,
      values: { componentType: "view", count: 2 },
    });
    await vi.waitFor(() => expect(mocks.updateFile).toHaveBeenCalledOnce());
    const markdown = mocks.updateFile.mock.calls[0][3] as string;
    expect(markdown).toContain(`  - "${link}"\n`);
  });

  it("renders configured controls for values of the wrong type", async () => {
    mocks.readFile.mockResolvedValue(
      "---\ncomponentType: view\nsizes: 2\nnote: [old]\n---\nBody",
    );
    await openPropsEditor("/docs/file.md");
    expect(mocks.panel.webview.html).toContain(
      '<textarea name="sizes" data-kind="list">2</textarea>',
    );
    expect(mocks.panel.webview.html).toContain(
      'name="note" value="old" data-invalid-value="true"',
    );
  });

  it("uses the source root default for missing custom properties", async () => {
    mocks.readFile.mockResolvedValue("---\ncomponentType: view\n---\nBody");
    await openPropsEditor("/docs/file.md", "/project/src/file.ts");
    expect(mocks.getCustomDocDefaults).toHaveBeenCalledWith(
      "/project/src/file.ts",
    );
    expect(mocks.panel.webview.html).toContain(
      'name="note" value="root default"',
    );
  });

  it("does not invent a global value when the source root is unknown", async () => {
    mocks.readFile.mockResolvedValue("---\ncomponentType: view\n---\nBody");
    await openPropsEditor("/docs/file.md");
    expect(mocks.panel.webview.html).toContain("Open the paired source file");
    expect(mocks.panel.webview.html).not.toContain('name="note"');
  });

  it("defers text and list changes until the field loses focus", async () => {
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
    const postMessage = vi.fn();
    vi.useFakeTimers();
    mocks.readFile.mockResolvedValue(
      "---\ncomponentType: view\ncount: 2\nsizes: [2]\nnote: old\n---\nBody",
    );
    let dom:
      | { window: Window & typeof globalThis & { close(): void } }
      | undefined;
    try {
      await openPropsEditor("/docs/file.md");
      dom = new JSDOM(mocks.panel.webview.html, {
        runScripts: "dangerously",
        beforeParse(window) {
          Object.defineProperty(window, "acquireVsCodeApi", {
            value: () => ({ postMessage }),
          });
        },
      });
      const { window } = dom;
      const textarea = window.document.querySelector<HTMLTextAreaElement>(
        'textarea[name="sizes"]',
      );
      if (!textarea) throw new Error("List field is missing");
      textarea.focus();
      textarea.value = "[2,";
      textarea.dispatchEvent(
        new window.InputEvent("input", {
          bubbles: true,
          inputType: "insertText",
        }),
      );
      textarea.value = "[2,\n3]";
      textarea.dispatchEvent(
        new window.InputEvent("input", {
          bubbles: true,
          inputType: "insertLineBreak",
        }),
      );
      vi.advanceTimersByTime(1000);
      expect(postMessage).not.toHaveBeenCalled();
      textarea.blur();
      vi.advanceTimersByTime(401);
      expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "save",
          values: expect.objectContaining({ sizes: [2, 3] }),
        }),
      );
      postMessage.mockClear();
      const note =
        window.document.querySelector<HTMLInputElement>('input[name="note"]');
      if (!note) throw new Error("Text field is missing");
      note.focus();
      note.value = "new";
      note.dispatchEvent(
        new window.InputEvent("input", {
          bubbles: true,
          inputType: "insertText",
        }),
      );
      vi.advanceTimersByTime(1000);
      expect(postMessage).not.toHaveBeenCalled();
      note.blur();
      vi.advanceTimersByTime(401);
      expect(postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "save",
          values: expect.objectContaining({ note: "new" }),
        }),
      );
    } finally {
      dom?.window.close();
      vi.useRealTimers();
    }
  });
});
