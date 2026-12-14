// @vitest-environment jsdom
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SettingEditor } from "../src/views/components/forms/SettingEditor";
import { SettingsPanel } from "../src/views/components/SettingsPanel";
import { DEFAULT_DOC_PROP_DEFINITIONS } from "../src/config/docProperties";
import type { PanelSettingField } from "../src/views/documentationPanel";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function renderSetting(
  setting: PanelSettingField,
  componentKinds: string[] = [],
  sourceRoots: string[] = [],
) {
  const onSave = vi.fn();
  const props = {
    setting,
    componentKinds,
    sourceRoots,
    busy: false,
    onSave,
    onBrowse: vi.fn(),
    onDirty: vi.fn(),
    onClean: vi.fn(),
  };
  return { ...render(createElement(SettingEditor, props)), onSave, props };
}

describe("checkbox settings", () => {
  it("updates collision remediation help and saves the switch state", () => {
    const manifest = require("../package.json") as {
      contributes: { configuration: { properties: Record<string, { default?: unknown }> }[] };
    };
    const schema = manifest.contributes.configuration
      .find((group) => group.properties["source-doc-watcher.markdownCollisionRemediation"])
      ?.properties["source-doc-watcher.markdownCollisionRemediation"];
    const { onSave, rerender, props } = renderSetting({
      key: "markdownCollisionRemediation",
      label: "Markdown Collision Remediation",
      type: "boolean",
      description: "Collision handling.",
      value: schema?.default,
    });
    const toggle = screen.getByRole("switch", { name: "Markdown Collision Remediation" });
    expect(screen.getByText("On: Prompt for selection when manual edits collide with generated Markdown.")).toBeTruthy();
    fireEvent.click(toggle);
    expect(onSave).toHaveBeenCalledWith("markdownCollisionRemediation", false);
    expect(screen.getByText("Off: Preserve manual edits in generated Markdown.")).toBeTruthy();
    rerender(createElement(SettingEditor, { ...props, status: { text: "Save failed.", error: true } }));
    expect(screen.getByText("On: Prompt for selection when manual edits collide with generated Markdown.")).toBeTruthy();
  });
  it("saves the workspace Markdown preview control", () => {
    const { onSave } = renderSetting({
      key: "workspaceMarkdownPreview",
      label: "Open Markdown as preview",
      type: "boolean",
      description: "Set Markdown Preview as the default editor for this workspace.",
      value: false,
    });
    fireEvent.click(screen.getByRole("checkbox", {
      name: "Open Markdown as preview",
    }));
    expect(onSave).toHaveBeenCalledWith("workspaceMarkdownPreview", true);
  });

  it("switches between per-root and project-wide indexes in Settings", () => {
    const manifest = require("../package.json") as {
      contributes: {
        configuration: {
          title: string;
          properties: Record<string, {
            type: string;
            default: string;
            description: string;
            enum: string[];
          }>;
        }[];
      };
    };
    const group = manifest.contributes.configuration.find(
      (item) => item.title === "Markdown Generation",
    );
    const schema = group?.properties["source-doc-watcher.indexMode"];
    if (!group || !schema) throw new Error("Index mode setting is missing");
    const setting: PanelSettingField = {
      key: "indexMode",
      label: "Index mode",
      type: schema.type,
      description: schema.description,
      enum: schema.enum,
      value: schema.default,
    };
    const onSaveSetting = vi.fn();
    const props = {
      state: {
        watcher: { status: "stopped" as const },
        documentationWatcher: { status: "stopped" as const },
        pendingFiles: [],
        componentKinds: [],
        settingGroups: [{ title: group.title, settings: [setting] }],
      },
      hidden: false,
      pendingSettings: new Set<string>(),
      pendingBrowses: new Set<string>(),
      settingStatuses: {},
      onSaveSetting,
      onBrowseDirectory: vi.fn(),
      onSettingDirty: vi.fn(),
      onBack: vi.fn(),
    };
    const { rerender } = render(createElement(SettingsPanel, props));
    fireEvent.click(screen.getByText("Markdown Generation"));
    const toggle = screen.getByRole("switch", {
      name: "Project-wide index",
    }) as HTMLInputElement;
    expect(toggle.checked).toBe(false);
    fireEvent.click(toggle);
    expect(onSaveSetting).toHaveBeenLastCalledWith("indexMode", "project");

    setting.value = "project";
    rerender(createElement(SettingsPanel, {
      ...props,
      pendingSettings: new Set(["indexMode"]),
    }));
    expect(toggle.checked).toBe(true);
    expect(toggle.disabled).toBe(true);
    rerender(createElement(SettingsPanel, props));
    fireEvent.click(toggle);
    expect(onSaveSetting).toHaveBeenLastCalledWith("indexMode", "per-root");
  });

  it("places the labeled checkbox above its help text and saves changes", () => {
    const { onSave } = renderSetting({
      key: "includeAuthor",
      label: "Include author",
      type: "boolean",
      description: "Include the author in documents.",
      value: false,
    });

    const checkbox = screen.getByRole("checkbox", { name: "Include author" });
    const label = checkbox.closest("label");
    const help = screen.getByText("Include the author in documents.");
    expect(label?.textContent).toBe("Include author");
    expect(label?.parentElement).toBe(help.parentElement);
    expect(label?.nextElementSibling).toBe(help);
    fireEvent.click(screen.getByText("Include author"));
    expect(onSave).toHaveBeenCalledWith("includeAuthor", true);
  });

  it("shows document inclusion settings before the property editor", () => {
    const manifest: {
      contributes: {
        configuration: {
          title: string;
          properties: Record<string, { order?: number }>;
        }[];
      };
    } = require("../package.json");
    const group = manifest.contributes.configuration.find(
      (item) => item.title === "Document Properties",
    );
    if (!group) throw new Error("Document Properties configuration is missing");
    const fields: Record<string, PanelSettingField> = {
      "source-doc-watcher.includeWhereUsed": {
        key: "includeWhereUsed",
        label: "Include where used",
        type: "boolean",
        description: "",
        value: true,
      },
      "source-doc-watcher.includeAuthor": {
        key: "includeAuthor",
        label: "Include author",
        type: "boolean",
        description: "",
        value: true,
      },
      "source-doc-watcher.docProps": {
        key: "docProps",
        label: "Doc props",
        type: "object",
        description: "",
        value: {
          owner: { type: "text", default: "Alice", validValues: [] },
        },
      },
    };
    const keys = Object.keys(group.properties).filter((key) => key in fields);
    const onSaveSetting = vi.fn();
    render(
      createElement(SettingsPanel, {
        state: {
          watcher: { status: "stopped" },
          documentationWatcher: { status: "stopped" },
          pendingFiles: [],
          componentKinds: [],
          settingGroups: [
            { title: group.title, settings: keys.map((key) => fields[key]) },
          ],
        },
        hidden: false,
        pendingSettings: new Set<string>(),
        pendingBrowses: new Set<string>(),
        settingStatuses: {},
        onSaveSetting,
        onBrowseDirectory: vi.fn(),
        onSettingDirty: vi.fn(),
        onBack: vi.fn(),
      }),
    );
    const details = screen.getByText("Document Properties").closest("details");
    if (details) details.open = true;
    const whereUsed = screen.getByRole("checkbox", {
      name: "Include where used",
    });
    const author = screen.getByRole("checkbox", { name: "Include author" });
    const prop = screen.getByRole("group", { name: "owner" });
    expect(
      whereUsed.compareDocumentPosition(author) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      author.compareDocumentPosition(prop) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(keys.map((key) => group.properties[key].order)).toEqual([0, 1, 2]);
    fireEvent.click(whereUsed);
    fireEvent.click(author);
    expect(onSaveSetting).toHaveBeenCalledWith("includeWhereUsed", false);
    expect(onSaveSetting).toHaveBeenCalledWith("includeAuthor", false);
  });
});

describe("framework settings", () => {
  it("edits a fallback separately for each source root, including custom frameworks", () => {
    const onSaveSetting = vi.fn();
    render(
      createElement(SettingsPanel, {
        state: {
          watcher: { status: "stopped" },
          documentationWatcher: { status: "stopped" },
          pendingFiles: [],
          componentKinds: [],
          detectedRootFrameworks: {
            src: { frameworks: ["react", "nextjs"] },
            "mobile/src": { frameworks: [] },
          },
          settingGroups: [
            {
              title: "File Watcher",
              settings: [
                {
                  key: "sourceRoots",
                  label: "Source roots",
                  type: "array",
                  itemType: "string",
                  description: "",
                  value: ["src", "mobile/src"],
                },
                {
                  key: "rootFrameworks",
                  label: "Root frameworks",
                  type: "object",
                  valueType: "string",
                  description: "",
                  value: { src: "react" },
                },
                {
                  key: "frameworkDefinitions",
                  label: "Framework definitions",
                  type: "object",
                  valueType: "object",
                  description: "",
                  value: {
                    custom: { imports: ["custom"], dependencies: ["custom"] },
                  },
                },
              ],
            },
          ],
        },
        hidden: false,
        pendingSettings: new Set<string>(),
        pendingBrowses: new Set<string>(),
        settingStatuses: {},
        onSaveSetting,
        onBrowseDirectory: vi.fn(),
        onSettingDirty: vi.fn(),
        onBack: vi.fn(),
      }),
    );
    const details = screen.getByText("File Watcher").closest("details");
    if (details) details.open = true;
    const rootHeading = screen.getByText("Detected: react, nextjs").parentElement;
    expect(rootHeading?.classList.contains("root-framework-heading")).toBe(true);
    expect(within(rootHeading as HTMLElement).getByText("src")).toBeTruthy();
    expect(screen.getByText("None detected")).toBeTruthy();
    fireEvent.change(
      screen.getByRole("combobox", { name: "Framework for mobile/src" }),
      { target: { value: "custom" } },
    );
    expect(onSaveSetting).toHaveBeenCalledWith("rootFrameworks", {
      src: "react",
      "mobile/src": "custom",
    });
    fireEvent.change(
      screen.getByRole("combobox", { name: "Framework for src" }),
      { target: { value: "" } },
    );
    expect(onSaveSetting).toHaveBeenCalledWith("rootFrameworks", {});
  });
});

describe("inline workspace settings", () => {
  it.each([
    { key: "docRoot", label: "Doc root", value: "docs", isDirectory: true },
    { key: "templateRoot", label: "Template root", value: "templates", isDirectory: true },
    { key: "sourceLanguage", label: "Source language", value: "typescript", enum: ["typescript", "javascript"] },
    { key: "hashAlgorithm", label: "Hash algorithm", value: "sha256", enum: ["sha256", "sha512"] },
  ])("places $label and its control above the help text", (setting) => {
    const { container, onSave, props } = renderSetting({
      ...setting,
      type: "string",
      description: "Help text",
    });
    const row = container.querySelector(".setting-inline-row");
    const control = row?.querySelector(".setting-inline-control");
    const help = screen.getByText("Help text");
    expect(row?.textContent).toContain(setting.label);
    expect(help.previousElementSibling).toBe(row);
    if (setting.isDirectory) {
      const browse = within(control as HTMLElement).getByRole("button", {
        name: "Browse for directory",
      });
      fireEvent.click(browse);
      expect(props.onBrowse).toHaveBeenCalledWith(setting.key);
    } else {
      const select = within(control as HTMLElement).getByRole("combobox", {
        name: setting.label,
      });
      fireEvent.change(select, { target: { value: setting.enum?.[1] } });
      expect(onSave).toHaveBeenCalledWith(setting.key, setting.enum?.[1]);
    }
  });
});

describe("text settings", () => {
  beforeEach(() => vi.useFakeTimers());

  it("saves a single-line text edit only after blur", () => {
    const { onSave } = renderSetting({
      key: "mdCheckboxString",
      label: "Markdown checkbox string",
      type: "string",
      description: "",
      value: "old",
    });

    const input = screen.getByDisplayValue("old");
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "new" } });
    act(() => vi.advanceTimersByTime(2000));
    expect(onSave).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(input);
    act(() => input.blur());
    expect(onSave).toHaveBeenCalledWith("mdCheckboxString", "new");
  });

  it("validates number edits on blur and saves a valid correction", () => {
    const { onSave } = renderSetting({
      key: "retryDelayMs",
      label: "Retry delay",
      type: "integer",
      description: "",
      value: 5,
      minimum: 1,
    });
    const input = screen.getByRole("spinbutton");
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "0" } });
    act(() => vi.advanceTimersByTime(2000));
    expect(onSave).not.toHaveBeenCalled();
    act(() => input.blur());
    expect(screen.getByRole("status").textContent).toBe(
      "Enter a valid number.",
    );
    expect(onSave).not.toHaveBeenCalled();
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "2" } });
    act(() => input.blur());
    expect(onSave).toHaveBeenCalledWith("retryDelayMs", 2);
  });

  it("allows configuring dashboard cache rechecks to five minutes", () => {
    const manifest = require("../package.json") as {
      contributes: {
        configuration: Array<{
          title: string;
          properties: Record<string, { type: string; default: number; minimum: number; maximum: number; description: string }>;
        }>;
      };
    };
    const schema = manifest.contributes.configuration.find((group) => group.title === "Dashboard")
      ?.properties["source-doc-watcher.dashboardCacheRefreshSeconds"];
    if (!schema) throw new Error("Dashboard cache setting is missing");
    const { onSave } = renderSetting({
      key: "dashboardCacheRefreshSeconds",
      label: "Dashboard cache refresh seconds",
      type: schema.type,
      description: schema.description,
      value: schema.default,
      minimum: schema.minimum,
      maximum: schema.maximum,
    });
    const input = screen.getByRole("spinbutton");
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "300" } });
    act(() => input.blur());
    expect(onSave).toHaveBeenCalledWith("dashboardCacheRefreshSeconds", 300);
  });

  it("applies a number button to the current draft without saving the old value first", () => {
    const { onSave } = renderSetting({
      key: "retryDelayMs",
      label: "Retry delay",
      type: "integer",
      description: "",
      value: 5,
      minimum: 1,
    });
    const input = screen.getByRole("spinbutton");
    const increase = screen.getByRole("button", { name: "Increase value" });
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "7" } });
    act(() => increase.focus());
    fireEvent.click(increase);
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith("retryDelayMs", 8);
  });
});

describe("scheduler sliders", () => {
  it("runs analysis from the scheduler title without toggling the group", () => {
    const onAnalyzeScheduler = vi.fn();
    render(
      createElement(SettingsPanel, {
        state: {
          watcher: { status: "stopped" },
          documentationWatcher: { status: "stopped" },
          pendingFiles: [],
          componentKinds: [],
          settingGroups: [{ title: "Scheduler Settings", settings: [] }],
        },
        hidden: false,
        pendingSettings: new Set<string>(),
        pendingBrowses: new Set<string>(),
        settingStatuses: {},
        onSaveSetting: vi.fn(),
        onBrowseDirectory: vi.fn(),
        onSettingDirty: vi.fn(),
        onBack: vi.fn(),
        onAnalyzeScheduler,
      }),
    );
    const details = screen.getByText("Scheduler Settings").closest("details");
    expect(details?.open).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Re-analyze" }));
    expect(onAnalyzeScheduler).toHaveBeenCalledOnce();
    expect(details?.open).toBe(false);
  });

  it("shows a newly analyzed scheduler value", () => {
    const { props, rerender, onSave } = renderSetting({
      key: "retryDelayMs",
      label: "Retry delay",
      type: "integer",
      description: "",
      value: 100,
      minimum: 0,
      sliderMaximum: 1000,
    });
    rerender(
      createElement(SettingEditor, {
        ...props,
        setting: { ...props.setting, value: 800 },
      }),
    );
    expect(
      (
        screen.getByRole("spinbutton", {
          name: "Retry delay",
        }) as HTMLInputElement
      ).value,
    ).toBe("800");
    expect(
      (
        screen.getByRole("slider", {
          name: "Retry delay slider",
        }) as HTMLInputElement
      ).value,
    ).toBe("800");
    expect(onSave).not.toHaveBeenCalled();
  });

  it("saves slider changes on release and permits numeric values beyond the slider range", () => {
    const { onSave, props, rerender } = renderSetting({
      key: "retryDelayMs",
      label: "Retry delay",
      type: "integer",
      description: "",
      value: 100,
      minimum: 0,
      sliderMaximum: 1000,
    });
    const slider = screen.getByRole("slider", { name: "Retry delay slider" });
    const input = screen.getByRole("spinbutton", { name: "Retry delay" });
    expect(screen.queryByRole("button", { name: "Increase value" })).toBeNull();
    fireEvent.change(slider, { target: { value: "250" } });
    expect((input as HTMLInputElement).value).toBe("250");
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.pointerUp(slider);
    expect(onSave).toHaveBeenLastCalledWith("retryDelayMs", 250);
    rerender(
      createElement(SettingEditor, {
        ...props,
        setting: { ...props.setting, value: 250 },
      }),
    );
    fireEvent.change(input, { target: { value: "3000" } });
    fireEvent.blur(input);
    expect(onSave).toHaveBeenLastCalledWith("retryDelayMs", 3000);
    rerender(
      createElement(SettingEditor, {
        ...props,
        setting: { ...props.setting, value: 3000 },
      }),
    );
    expect((slider as HTMLInputElement).max).toBe("3000");
  });

  it("saves keyboard changes to a slider", () => {
    const { onSave } = renderSetting({
      key: "maxRetries",
      label: "Max retries",
      type: "integer",
      description: "",
      value: 3,
      minimum: 1,
      sliderMaximum: 30,
    });
    const slider = screen.getByRole("slider", { name: "Max retries slider" });
    fireEvent.change(slider, { target: { value: "4" } });
    fireEvent.keyUp(slider, { key: "ArrowRight" });
    expect(onSave).toHaveBeenCalledOnce();
    expect(onSave).toHaveBeenCalledWith("maxRetries", 4);
    fireEvent.blur(slider);
    expect(onSave).toHaveBeenCalledOnce();
  });
});

describe("cell style settings", () => {
  beforeEach(() => vi.useFakeTimers());

  it.each(["cellStyleLeft", "cellStyleCenter", "cellStyleRight"])(
    "edits and saves multiline CSS for %s",
    (key) => {
      const { onSave } = renderSetting({
        key,
        label: "Cell style",
        type: "string",
        description: "",
        value: "vertical-align: middle;",
      });
      const input = screen.getByRole("textbox", { name: "Cell style" });
      expect(input.tagName).toBe("TEXTAREA");
      const css = 'color: var(--color);\nfont-family: "A & B";\n--custom: 1;';
      fireEvent.change(input, { target: { value: css } });
      expect(input.getAttribute("aria-invalid")).toBe("false");
      act(() => vi.advanceTimersByTime(1000));
      expect(onSave).not.toHaveBeenCalled();
      fireEvent.blur(input);
      expect(onSave).toHaveBeenCalledWith(key, css);
    },
  );

  it("highlights CSS tokens while preserving editable text and scroll position", () => {
    const css =
      'color: #fff;\nwidth: calc(100% - 2px);\ncontent: "<img>"; /* note */';
    const { container } = renderSetting({
      key: "cellStyleLeft",
      label: "Cell style",
      type: "string",
      description: "",
      value: css,
    });
    const input = screen.getByRole("textbox", { name: "Cell style" });
    const highlight = container.querySelector("pre");
    if (!highlight) throw new Error("CSS highlight layer is missing");
    expect(highlight.getAttribute("aria-hidden")).toBe("true");
    expect(highlight.textContent).toBe(css);
    expect(highlight.querySelector(".css-token-property")?.textContent).toBe(
      "color",
    );
    expect(highlight.querySelector(".css-token-color")?.textContent).toBe(
      "#fff",
    );
    expect(highlight.querySelector(".css-token-function")?.textContent).toBe(
      "calc(",
    );
    expect(highlight.querySelector(".css-token-number")?.textContent).toBe(
      "100%",
    );
    expect(highlight.querySelector(".css-token-string")?.textContent).toBe(
      '"<img>"',
    );
    expect(highlight.querySelector(".css-token-comment")?.textContent).toBe(
      "/* note */",
    );
    expect(highlight.querySelector("img")).toBeNull();
    input.scrollTop = 20;
    input.scrollLeft = 5;
    fireEvent.scroll(input);
    expect(highlight.scrollTop).toBe(20);
    expect(highlight.scrollLeft).toBe(5);
    fireEvent.change(input, { target: { value: "text-align: center;" } });
    expect(highlight.textContent).toBe("text-align: center;");
    expect(highlight.querySelector(".css-token-value")?.textContent).toBe(
      "center",
    );
  });

  it("uses distinct theme colors for CSS tokens", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      join(__dirname, "../src/views/documentationPanel.css"),
      "utf8",
    );
    document.head.appendChild(style);
    try {
      const { container } = renderSetting({
        key: "cellStyleLeft",
        label: "Cell style",
        type: "string",
        description: "",
        value: 'color: red; width: calc(2px); font-family: "test";',
      });
      const editor = container.querySelector<HTMLElement>(".css-style-editor");
      if (!editor) throw new Error("CSS editor is missing");
      editor.style.setProperty("--vscode-foreground", "#cccccc");
      editor.style.setProperty(
        "--vscode-symbolIcon-propertyForeground",
        "#cccccc",
      );
      editor.style.setProperty(
        "--vscode-symbolIcon-keywordForeground",
        "#cccccc",
      );
      editor.style.setProperty("--vscode-charts-blue", "#0000ff");
      editor.style.setProperty("--vscode-charts-purple", "#800080");
      editor.style.setProperty("--vscode-charts-yellow", "#ffff00");
      editor.style.setProperty("--vscode-charts-green", "#008000");
      editor.style.setProperty("--vscode-charts-orange", "#ff8000");
      const color = (selector: string) => {
        const element = editor.querySelector(selector);
        if (!element) throw new Error(`Missing ${selector}`);
        return getComputedStyle(element).color;
      };
      expect(color(".css-token-property")).toBe("rgb(0, 0, 255)");
      expect(color(".css-token-value")).toBe("rgb(128, 0, 128)");
      expect(color(".css-token-function")).toBe("rgb(255, 255, 0)");
      expect(color(".css-token-string")).toBe("rgb(0, 128, 0)");
      expect(color(".css-token-number")).toBe("rgb(255, 128, 0)");
    } finally {
      style.remove();
    }
  });

  it("overrides inherited native scrollbar styling in both editor layers", () => {
    const style = document.createElement("style");
    style.textContent =
      "body { scrollbar-color: #777 #252526; scrollbar-width: thin; }\n" +
      readFileSync(
        join(__dirname, "../src/views/documentationPanel.css"),
        "utf8",
      );
    document.head.appendChild(style);
    try {
      const { container } = renderSetting({
        key: "cellStyleLeft",
        label: "Cell style",
        type: "string",
        description: "",
        value: "color: red;",
      });
      const input = screen.getByRole("textbox", { name: "Cell style" });
      const highlight = container.querySelector("pre");
      if (!highlight) throw new Error("CSS highlight layer is missing");
      expect(getComputedStyle(input).scrollbarColor).toBe("auto");
      expect(getComputedStyle(input).scrollbarWidth).toBe("auto");
      expect(getComputedStyle(highlight).scrollbarColor).toBe("auto");
      expect(getComputedStyle(highlight).scrollbarWidth).toBe("auto");
    } finally {
      style.remove();
    }
  });

  it.each(["cellStyleLeft", "cellStyleCenter", "cellStyleRight"])(
    "defers Enter in %s until blur",
    (key) => {
      const { onSave } = renderSetting({
        key,
        label: "Cell style",
        type: "string",
        description: "",
        value: "color: red;",
      });
      const input = screen.getByRole("textbox", { name: "Cell style" });
      fireEvent.change(input, { target: { value: "color: blue;" } });
      fireEvent.input(input, {
        target: { value: "color: blue;\n" },
        inputType: "insertLineBreak",
      });
      act(() => vi.advanceTimersByTime(1000));
      expect(onSave).not.toHaveBeenCalled();
      expect((input as HTMLTextAreaElement).value).toBe("color: blue;\n");
      fireEvent.blur(input);
      expect(onSave).toHaveBeenCalledWith(key, "color: blue;\n");
    },
  );

  it("keeps CSS edits unsaved until blur after Enter and further typing", () => {
    const { onSave } = renderSetting({
      key: "cellStyleLeft",
      label: "Cell style",
      type: "string",
      description: "",
      value: "color: red;",
    });
    const input = screen.getByRole("textbox", { name: "Cell style" });
    fireEvent.input(input, {
      target: { value: "color: red;\n" },
      inputType: "insertParagraph",
    });
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.input(input, {
      target: { value: "color: red;\ncolor: blue;" },
      inputType: "insertText",
    });
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.blur(input);
    expect(onSave).toHaveBeenCalledWith(
      "cellStyleLeft",
      "color: red;\ncolor: blue;",
    );
  });

  it("does not save invalid CSS when leaving after Enter", () => {
    const { onSave } = renderSetting({
      key: "cellStyleLeft",
      label: "Cell style",
      type: "string",
      description: "",
      value: "color: red;",
    });
    const input = screen.getByRole("textbox", { name: "Cell style" });
    fireEvent.input(input, {
      target: { value: "color: nope;\n" },
      inputType: "insertLineBreak",
    });
    fireEvent.blur(input);
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole("status").textContent).toMatch(/Invalid value/);
  });

  it.each([
    ["color red;", /Colon is expected/],
    ["colorr: red;", /Unknown CSS property/],
    ["colorr: var(--color);", /Unknown CSS property/],
    ["color: not-a-color;", /Invalid value/],
    ["color: var(--color) !invalid;", /Invalid CSS priority/],
    ['font-family: "unfinished', /Unclosed CSS string/],
    ["color: rgb(", /Unclosed CSS bracket/],
    ["color: var(--color", /Unclosed CSS bracket/],
    ["color: red; /* unfinished", /Unclosed CSS comment/],
    ["@media screen {}", /Only CSS declarations/],
  ])("blocks invalid CSS: %s", (css, message) => {
    const { onSave } = renderSetting({
      key: "cellStyleLeft",
      label: "Cell style",
      type: "string",
      description: "",
      value: "",
    });
    const input = screen.getByRole("textbox", { name: "Cell style" });
    fireEvent.change(input, { target: { value: css } });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("status").textContent).toMatch(message);
    expect(input.getAttribute("aria-describedby")).toBe(
      screen.getByRole("status").id,
    );
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).not.toHaveBeenCalled();
  });

  it("keeps an invalid draft unsaved and saves the correction on blur", () => {
    const { onSave } = renderSetting({
      key: "cellStyleLeft",
      label: "Cell style",
      type: "string",
      description: "",
      value: "",
    });
    const input = screen.getByRole("textbox", { name: "Cell style" });
    fireEvent.change(input, { target: { value: "color: red;" } });
    fireEvent.change(input, { target: { value: "color: wrong;" } });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.change(input, {
      target: { value: "color: blue;\ntext-align: center;" },
    });
    fireEvent.blur(input);
    expect(onSave).toHaveBeenCalledWith(
      "cellStyleLeft",
      "color: blue;\ntext-align: center;",
    );
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("property table header settings", () => {
  beforeEach(() => vi.useFakeTimers());

  const setting: PanelSettingField = {
    key: "propsTableHeader",
    label: "Props table header",
    type: "object",
    description: "",
    value: {
      id: "header",
      header: false,
      extra: "kept",
      content: [
        { id: "name", value: "Name", style: "color: red;", extra: "kept" },
        { id: "type", value: "Type" },
      ],
    },
  };

  it("shows grouped cells, hides the header flag, and saves edits after leaving text fields", () => {
    const { onSave } = renderSetting(setting);
    expect(screen.getByText("id")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Edit id" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Add property" })).toBeNull();
    expect(screen.getByRole("button", { name: "Add column" })).toBeTruthy();
    expect(screen.queryByText("header", { exact: true })).toBeNull();
    const name = within(screen.getByRole("group", { name: "name" }));
    const value = name.getByRole("textbox", { name: "Content" });
    expect(value.tagName).toBe("INPUT");
    const style = name.getByRole("textbox", { name: "Style for column 1" });
    act(() => value.focus());
    fireEvent.change(value, { target: { value: "Label" } });
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    act(() => style.focus());
    fireEvent.change(style, {
      target: { value: "color: blue;\ntext-align: center;" },
    });
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(style);
    act(() => style.blur());
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenLastCalledWith("propsTableHeader", {
      id: "header",
      header: true,
      extra: "kept",
      content: [
        {
          id: "name",
          value: "Label",
          style: "color: blue;\ntext-align: center;",
          extra: "kept",
        },
        { id: "type", value: "Type" },
      ],
    });
  });

  it("adds and removes header cells without changing the row ID", () => {
    const { onSave } = renderSetting(setting);
    fireEvent.click(screen.getByRole("button", { name: "Add column" }));
    let group = within(screen.getByRole("group", { name: "New column" }));
    const id = group.getByRole("textbox", { name: "ID" });
    fireEvent.change(id, { target: { value: "owner" } });
    group = within(screen.getByRole("group", { name: "owner" }));
    const value = group.getByRole("textbox", { name: "Content" });
    act(() => value.focus());
    fireEvent.change(value, { target: { value: "Owner" } });
    act(() => value.blur());
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenLastCalledWith(
      "propsTableHeader",
      expect.objectContaining({
        id: "header",
        header: true,
        content: expect.arrayContaining([
          expect.objectContaining({ id: "owner", value: "Owner" }),
        ]),
      }),
    );
    fireEvent.click(
      within(screen.getByRole("group", { name: "owner" })).getByRole("button", {
        name: "Remove owner",
      }),
    );
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenLastCalledWith(
      "propsTableHeader",
      expect.objectContaining({
        id: "header",
        header: true,
        content: [
          { id: "name", value: "Name", style: "color: red;", extra: "kept" },
          { id: "type", value: "Type" },
        ],
      }),
    );
  });

  it("retains the existing row ID editor and preserves the cells", () => {
    const { onSave } = renderSetting(setting);
    expect(screen.queryByRole("button", { name: "Remove id" })).toBeNull();
    expect(screen.getByRole("button", { name: "Remove extra" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Edit id" }));
    expect(screen.queryByRole("button", { name: "Remove id" })).toBeNull();
    expect(
      (
        screen.getByRole("textbox", {
          name: "Property name",
        }) as HTMLInputElement
      ).readOnly,
    ).toBe(true);
    const input = screen.getByRole("textbox", { name: "Default value" });
    fireEvent.change(input, { target: { value: '"custom-header"' } });
    fireEvent.blur(input);
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenCalledWith("propsTableHeader", {
      id: "custom-header",
      header: true,
      extra: "kept",
      content: [
        { id: "name", value: "Name", style: "color: red;", extra: "kept" },
        { id: "type", value: "Type" },
      ],
    });
  });

  it("allows multiple additional header columns", () => {
    const { onSave } = renderSetting(setting);
    for (const id of ["owner", "status"]) {
      fireEvent.click(screen.getByRole("button", { name: "Add column" }));
      const input = within(
        screen.getByRole("group", { name: "New column" }),
      ).getByRole("textbox", { name: "ID" });
      fireEvent.change(input, { target: { value: id } });
      fireEvent.blur(input);
      act(() => vi.advanceTimersByTime(1));
    }
    expect(onSave).toHaveBeenLastCalledWith(
      "propsTableHeader",
      expect.objectContaining({
        content: expect.arrayContaining([
          expect.objectContaining({ id: "owner", value: "Owner" }),
          expect.objectContaining({ id: "status", value: "Status" }),
        ]),
      }),
    );
  });

  it("defaults new column content to the capitalized ID without changing existing content", () => {
    const { onSave } = renderSetting(setting);
    fireEvent.click(screen.getByRole("button", { name: "Add column" }));
    const id = within(
      screen.getByRole("group", { name: "New column" }),
    ).getByRole("textbox", { name: "ID" });
    fireEvent.change(id, { target: { value: "ownerName" } });
    const content = within(
      screen.getByRole("group", { name: "ownerName" }),
    ).getByRole("textbox", { name: "Content" }) as HTMLInputElement;
    expect(content.value).toBe("OwnerName");
    act(() => content.focus());
    fireEvent.change(content, { target: { value: "Custom" } });
    act(() => content.blur());
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenLastCalledWith(
      "propsTableHeader",
      expect.objectContaining({
        content: expect.arrayContaining([
          expect.objectContaining({ id: "ownerName", value: "Custom" }),
        ]),
      }),
    );
    fireEvent.click(
      within(screen.getByRole("group", { name: "name" })).getByRole("button", {
        name: "Edit name ID",
      }),
    );
    const existingId = within(
      screen.getByRole("group", { name: "name" }),
    ).getByRole("textbox", { name: "ID" });
    fireEvent.change(existingId, { target: { value: "title" } });
    fireEvent.blur(existingId);
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenLastCalledWith(
      "propsTableHeader",
      expect.objectContaining({
        content: expect.arrayContaining([
          expect.objectContaining({ id: "title", value: "Name" }),
        ]),
      }),
    );
  });

  it("preserves edited content when correcting a new column ID", () => {
    const { onSave } = renderSetting(setting);
    fireEvent.click(screen.getByRole("button", { name: "Add column" }));
    const id = within(
      screen.getByRole("group", { name: "New column" }),
    ).getByRole("textbox", { name: "ID" });
    fireEvent.change(id, { target: { value: "name" } });
    fireEvent.blur(id);
    const content = within(
      screen.getAllByRole("group", { name: "name" })[1],
    ).getByRole("textbox", { name: "Content" });
    fireEvent.change(content, { target: { value: "Custom" } });
    fireEvent.change(id, { target: { value: "owner" } });
    fireEvent.blur(id);
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenLastCalledWith(
      "propsTableHeader",
      expect.objectContaining({
        content: expect.arrayContaining([
          expect.objectContaining({ id: "owner", value: "Custom" }),
        ]),
      }),
    );
  });

  it("retains duplicate IDs and invalid CSS as editable drafts", () => {
    const { onSave } = renderSetting(setting);
    fireEvent.click(screen.getByRole("button", { name: "Add column" }));
    const id = within(
      screen.getByRole("group", { name: "New column" }),
    ).getByRole("textbox", { name: "ID" });
    fireEvent.change(id, { target: { value: "name" } });
    fireEvent.blur(id);
    expect(screen.getByRole("alert").textContent).toContain(
      "listed more than once",
    );
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.change(id, { target: { value: "owner" } });
    fireEvent.blur(id);
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenCalledTimes(1);
    const style = within(
      screen.getByRole("group", { name: "owner" }),
    ).getByRole("textbox", { name: "Style for column 3" });
    fireEvent.change(style, { target: { value: "color: invalid;" } });
    fireEvent.blur(style);
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alert").textContent).toContain(
      "Fix the CSS style",
    );
    fireEvent.change(style, { target: { value: "color: blue;" } });
    fireEvent.blur(style);
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenCalledTimes(2);
  });

  it("keeps a failed header save available for retry", () => {
    const { onSave, props, rerender } = renderSetting(setting);
    const value = within(screen.getByRole("group", { name: "name" })).getByRole(
      "textbox",
      { name: "Content" },
    );
    fireEvent.change(value, { target: { value: "Changed" } });
    fireEvent.blur(value);
    act(() => vi.advanceTimersByTime(1));
    const saved = onSave.mock.calls[0][1];
    rerender(createElement(SettingEditor, { ...props, busy: true }));
    rerender(
      createElement(SettingEditor, {
        ...props,
        busy: false,
        status: { text: "Save failed.", error: true },
      }),
    );
    expect(
      (
        within(screen.getByRole("group", { name: "name" })).getByRole(
          "textbox",
          { name: "Content" },
        ) as HTMLInputElement
      ).value,
    ).toBe("Changed");
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onSave).toHaveBeenLastCalledWith("propsTableHeader", saved);
  });
});

describe("inline setting editing", () => {
  beforeEach(() => vi.useFakeTimers());

  it.each([
    {
      type: "date",
      initial: "2028-02-29",
      changed: "2028-03-01",
      inputType: "date",
    },
    {
      type: "datetime",
      initial: "2028-02-29T12:30:45",
      changed: "2028-03-01T10:15:30",
      inputType: "datetime-local",
    },
  ])(
    "uses a $type picker for custom defaults",
    ({ type, initial, changed, inputType }) => {
      const { onSave } = renderSetting({
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: { scheduled: { type, default: initial, validValues: [] } },
      });
      const group = within(screen.getByRole("group", { name: "scheduled" }));
      const input = group.getByLabelText("Default value") as HTMLInputElement;
      expect(input.type).toBe(inputType);
      act(() => input.focus());
      fireEvent.change(input, { target: { value: changed } });
      act(() => vi.advanceTimersByTime(1000));
      expect(onSave).not.toHaveBeenCalled();
      act(() => input.blur());
      act(() => vi.advanceTimersByTime(501));
      expect(onSave).toHaveBeenLastCalledWith("docProps", {
        scheduled: { type, default: changed, validValues: [] },
      });
    },
  );

  it("adds and removes typed list chips and saves after leaving the input", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { sizes: { type: "list", default: ["small"], validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "sizes" }));
    const input = group.getByRole("textbox", {
      name: "Default value",
    }) as HTMLInputElement;
    expect(input.tagName).toBe("INPUT");
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "2.5" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.click(
      group.getByRole("button", { name: "Remove default value small (1)" }),
    );
    expect(
      group.getByRole("list", { name: "Default values" }).textContent,
    ).toContain("2.5");
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    act(() => input.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      sizes: { type: "list", default: [2.5], validValues: [] },
    });
  });

  it("keeps numeric-looking tags as strings", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { tags: { type: "tags", default: [], validValues: [] } },
    });
    const input = within(screen.getByRole("group", { name: "tags" })).getByRole(
      "textbox",
      { name: "Default value" },
    );
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "42" } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => input.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      tags: { type: "tags", default: ["42"], validValues: [] },
    });
  });

  it("preserves empty and whitespace-only list entries", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { sizes: { type: "list", default: [], validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "sizes" }));
    const input = group.getByRole("textbox", { name: "Default value" });
    act(() => input.focus());
    fireEvent.click(group.getByRole("button", { name: "Add empty value" }));
    expect(
      group.getByRole("button", { name: "Remove default value (empty) (1)" }),
    ).toBeTruthy();
    fireEvent.change(input, { target: { value: "  " } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => input.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      sizes: { type: "list", default: ["", "  "], validValues: [] },
    });
  });

  it("retains non-finite numeric drafts without saving", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { sizes: { type: "list", default: [], validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "sizes" }));
    const input = group.getByRole("textbox", { name: "Default value" });
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "1e999" } });
    act(() => input.blur());
    expect(group.getByRole("alert").textContent).toBe("Enter a finite number.");
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("1e999");
  });

  it("retains an invalid constrained list draft until it is corrected", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        sizes: { type: "list", default: [2], validValues: [2, "large"] },
      },
    });
    const group = within(screen.getByRole("group", { name: "sizes" }));
    const input = group.getByRole("combobox", { name: "Default value" });
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "other" } });
    act(() => input.blur());
    expect(group.getByRole("alert").textContent).toBe(
      "Choose an allowed value.",
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "large" } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => input.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      sizes: { type: "list", default: [2, "large"], validValues: [2, "large"] },
    });
  });

  it("edits list chips independently for a source-root default", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          sizes: { type: "list", default: ["global"], validValues: [] },
        },
      },
      [],
      ["src"],
    );
    let group = within(screen.getByRole("group", { name: "sizes" }));
    fireEvent.click(group.getByRole("radio", { name: "src" }));
    group = within(screen.getByRole("group", { name: "sizes" }));
    const input = group.getByRole("textbox", { name: "Default value" });
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "3" } });
    act(() => input.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      sizes: {
        type: "list",
        default: ["global"],
        validValues: [],
        rootDefaults: { src: ["global", 3] },
      },
    });
  });

  it("defers Enter in a list default until the field loses focus", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { tags: { type: "tags", default: ["a"], validValues: [] } },
    });
    const input = within(screen.getByRole("group", { name: "tags" })).getByRole(
      "textbox",
      { name: "Default value" },
    );
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "b" } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.blur(input);
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      tags: { type: "tags", default: ["a", "b"], validValues: [] },
    });
  });

  it("waits until text inputs lose focus before saving property drafts", () => {
    vi.useFakeTimers();
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        owner: { type: "text", default: "Alice", validValues: [] },
        status: { type: "text", default: "Open", validValues: [] },
      },
    });
    const owner = within(
      screen.getByRole("group", { name: "owner" }),
    ).getByRole("textbox", { name: "Default value" });
    act(() => owner.focus());
    fireEvent.change(owner, { target: { value: "Bob" } });
    const status = within(
      screen.getByRole("group", { name: "status" }),
    ).getByRole("textbox", { name: "Default value" });
    act(() => status.focus());
    fireEvent.change(status, { target: { value: "Closed" } });
    expect(onSave).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(status);
    act(() => status.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: { type: "text", default: "Bob", validValues: [] },
      status: { type: "text", default: "Closed", validValues: [] },
    });
    expect(
      within(screen.getByRole("group", { name: "owner" })).getByRole(
        "textbox",
        { name: "Default value" },
      ),
    ).toBe(owner);
  });

  it("retains an invalid draft and autosaves it after correction", () => {
    vi.useFakeTimers();
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { count: { type: "number", default: 1, validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "count" }));
    const input = group.getByRole("spinbutton", { name: "Default value" });
    fireEvent.change(input, { target: { value: "" } });
    act(() => vi.advanceTimersByTime(501));
    expect(group.getByRole("alert").textContent).toContain("Invalid default");
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "2" } });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      count: { type: "number", default: 2, validValues: [] },
    });
  });

  it("autosaves a new property after leaving its group", () => {
    vi.useFakeTimers();
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {},
    });
    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    const group = within(screen.getByRole("group", { name: "New property" }));
    const name = group.getByRole("textbox", { name: "Name" });
    fireEvent.focus(name);
    fireEvent.change(name, { target: { value: "priority" } });
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.blur(name);
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      priority: { type: "text", default: "", validValues: [] },
    });
  });

  it("replaces an entered name with a title and an edit button", () => {
    vi.useFakeTimers();
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {},
    });
    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    let group = within(screen.getByRole("group", { name: "New property" }));
    const input = group.getByRole("textbox", { name: "Name" });
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "priority" } });
    fireEvent.keyDown(input, { key: "Enter" });
    group = within(screen.getByRole("group", { name: "priority" }));
    expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
    fireEvent.click(group.getByRole("button", { name: "Edit priority name" }));
    expect(
      (group.getByRole("textbox", { name: "Name" }) as HTMLInputElement).value,
    ).toBe("priority");
    fireEvent.blur(group.getByRole("textbox", { name: "Name" }));
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      priority: { type: "text", default: "", validValues: [] },
    });
  });

  it("edits an existing name on blur and autosaves without losing root defaults", () => {
    vi.useFakeTimers();
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          owner: {
            type: "text",
            default: "Alice",
            validValues: [],
            rootDefaults: { src: "Bob" },
          },
        },
      },
      [],
      ["src"],
    );
    let group = within(screen.getByRole("group", { name: "owner" }));
    expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
    fireEvent.click(group.getByRole("button", { name: "Edit owner name" }));
    const input = group.getByRole("textbox", { name: "Name" });
    fireEvent.change(input, { target: { value: "writer" } });
    fireEvent.blur(input);
    group = within(screen.getByRole("group", { name: "writer" }));
    expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
    expect(
      group.getByRole("button", { name: "Edit writer name" }),
    ).toBeTruthy();
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      writer: {
        type: "text",
        default: "Alice",
        validValues: [],
        rootDefaults: { src: "Bob" },
      },
    });
  });

  it("cancels a name edit without discarding other property changes", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "owner" }));
    fireEvent.change(group.getByRole("textbox", { name: "Default value" }), {
      target: { value: "Bob" },
    });
    fireEvent.click(group.getByRole("button", { name: "Edit owner name" }));
    const input = group.getByRole("textbox", { name: "Name" });
    fireEvent.change(input, { target: { value: "writer" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
    expect(
      (
        group.getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Bob");
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      owner: { type: "text", default: "Bob", validValues: [] },
    });
  });

  it("keeps a duplicate name editable and displays the validation error", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        owner: { type: "text", default: "Alice", validValues: [] },
        reviewer: { type: "text", default: "Bob", validValues: [] },
      },
    });
    const group = within(screen.getByRole("group", { name: "owner" }));
    fireEvent.click(group.getByRole("button", { name: "Edit owner name" }));
    const input = group.getByRole("textbox", { name: "Name" });
    fireEvent.change(input, { target: { value: "REVIEWER" } });
    fireEvent.blur(input);
    expect(group.getByRole("textbox", { name: "Name" })).toBeTruthy();
    expect(group.getByRole("alert").textContent).toContain(
      "listed more than once",
    );
    expect(onSave).not.toHaveBeenCalled();
  });

  it("keeps an empty constraint open until a valid value is added", () => {
    vi.useFakeTimers();
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "owner" }));
    fireEvent.click(group.getByRole("checkbox", { name: "Constrain values" }));
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    expect(
      group.getByText("Add a valid value or turn off the constraint."),
    ).toBeTruthy();
    fireEvent.click(group.getByRole("button", { name: "Add item" }));
    const input = group.getByRole("textbox", { name: "Valid values item 1" });
    fireEvent.change(input, { target: { value: "Alice" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: { type: "text", default: "Alice", validValues: ["Alice"] },
    });
  });

  it("preserves another pending draft while a property save is in flight", () => {
    vi.useFakeTimers();
    const { onSave, props, rerender } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        owner: { type: "text", default: "Alice", validValues: [] },
        status: { type: "text", default: "Open", validValues: [] },
      },
    });
    fireEvent.change(
      within(screen.getByRole("group", { name: "owner" })).getByRole(
        "textbox",
        { name: "Default value" },
      ),
      { target: { value: "Bob" } },
    );
    act(() => vi.advanceTimersByTime(250));
    fireEvent.change(
      within(screen.getByRole("group", { name: "status" })).getByRole(
        "textbox",
        { name: "Default value" },
      ),
      { target: { value: "Closed" } },
    );
    act(() => vi.advanceTimersByTime(251));
    const first = {
      owner: { type: "text", default: "Bob", validValues: [] },
      status: { type: "text", default: "Open", validValues: [] },
    };
    expect(onSave).toHaveBeenCalledWith("docProps", first);
    rerender(createElement(SettingEditor, { ...props, busy: true }));
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).toHaveBeenCalledTimes(1);
    rerender(
      createElement(SettingEditor, {
        ...props,
        busy: false,
        setting: { ...props.setting, value: first },
      }),
    );
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: { type: "text", default: "Bob", validValues: [] },
      status: { type: "text", default: "Closed", validValues: [] },
    });
  });

  it("waits to flush an autosave when the setting becomes busy", () => {
    vi.useFakeTimers();
    const { onSave, props, rerender } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    fireEvent.change(
      within(screen.getByRole("group", { name: "owner" })).getByRole(
        "textbox",
        { name: "Default value" },
      ),
      { target: { value: "Bob" } },
    );
    act(() => vi.advanceTimersByTime(500));
    rerender(createElement(SettingEditor, { ...props, busy: true }));
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).not.toHaveBeenCalled();
    rerender(createElement(SettingEditor, { ...props, busy: false }));
    act(() => vi.advanceTimersByTime(1));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      owner: { type: "text", default: "Bob", validValues: [] },
    });
  });

  it("retains a queued autosave after a save error without silently retrying", () => {
    vi.useFakeTimers();
    const { onSave, props, rerender } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    fireEvent.change(
      within(screen.getByRole("group", { name: "owner" })).getByRole(
        "textbox",
        { name: "Default value" },
      ),
      { target: { value: "Bob" } },
    );
    act(() => vi.advanceTimersByTime(500));
    rerender(createElement(SettingEditor, { ...props, busy: true }));
    act(() => vi.advanceTimersByTime(1));
    rerender(
      createElement(SettingEditor, {
        ...props,
        busy: false,
        status: { text: "Save failed.", error: true },
      }),
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(onSave).not.toHaveBeenCalled();
    const group = within(screen.getByRole("group", { name: "owner" }));
    expect(
      (
        group.getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Bob");
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      owner: { type: "text", default: "Bob", validValues: [] },
    });
  });

  it("retains a failed submitted change and retries only when requested", () => {
    const { onSave, props, rerender } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    const group = within(screen.getByRole("group", { name: "owner" }));
    fireEvent.change(group.getByRole("textbox", { name: "Default value" }), {
      target: { value: "Bob" },
    });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledTimes(1);
    rerender(
      createElement(SettingEditor, {
        ...props,
        status: { text: "Save failed.", error: true },
      }),
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(
      (
        group.getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Bob");
    expect(onSave).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onSave).toHaveBeenCalledTimes(2);
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: { type: "text", default: "Bob", validValues: [] },
    });
  });

  it("uses configured source roots in the dashboard scope selector", () => {
    render(
      createElement(SettingsPanel, {
        state: {
          watcher: { status: "stopped" },
          documentationWatcher: { status: "stopped" },
          pendingFiles: [],
          componentKinds: [],
          settingGroups: [
            {
              title: "Watcher",
              settings: [
                {
                  key: "sourceRoots",
                  label: "Source roots",
                  type: "array",
                  itemType: "string",
                  description: "",
                  value: ["src"],
                },
              ],
            },
            {
              title: "Document",
              settings: [
                {
                  key: "docProps",
                  label: "Doc props",
                  type: "object",
                  description: "",
                  value: {
                    owner: { type: "text", default: "Alice", validValues: [] },
                  },
                },
              ],
            },
          ],
        },
        hidden: false,
        pendingSettings: new Set<string>(),
        pendingBrowses: new Set<string>(),
        settingStatuses: {},
        onSaveSetting: vi.fn(),
        onBrowseDirectory: vi.fn(),
        onSettingDirty: vi.fn(),
        onBack: vi.fn(),
      }),
    );
    const details = screen.getByText("Document").closest("details");
    if (details) details.open = true;
    expect(screen.getByRole("radio", { name: "src" })).toBeTruthy();
  });

  it("edits a source-root default without changing the global value and can restore inheritance", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: { owner: { type: "text", default: "Alice", validValues: [] } },
      },
      [],
      ["src", "other"],
    );
    const scope = () =>
      within(
        within(screen.getByRole("group", { name: "owner" })).getByRole(
          "group",
          { name: "Defaults scope" },
        ),
      );
    expect(
      (scope().getByRole("radio", { name: "Global" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
    fireEvent.click(scope().getByRole("radio", { name: "src" }));
    let group = within(screen.getByRole("group", { name: "owner" }));
    expect(
      (
        group.getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Alice");
    expect(group.getByText("Using global default")).toBeTruthy();
    expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
    fireEvent.change(group.getByRole("textbox", { name: "Default value" }), {
      target: { value: "Bob" },
    });
    expect(
      scope().getByRole("radio", { name: "Global" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(group.queryByRole("button", { name: "Save" })).toBeNull();
    expect(
      group.queryByText("Save or cancel changes before changing scope."),
    ).toBeNull();
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: {
        type: "text",
        default: "Alice",
        validValues: [],
        rootDefaults: { src: "Bob" },
      },
    });
    group = within(screen.getByRole("group", { name: "owner" }));
    expect(group.getByText("Source root override")).toBeTruthy();
    fireEvent.click(scope().getByRole("radio", { name: "other" }));
    group = within(screen.getByRole("group", { name: "owner" }));
    expect(
      (
        group.getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Alice");
    fireEvent.click(scope().getByRole("radio", { name: "src" }));
    group = within(screen.getByRole("group", { name: "owner" }));
    expect(
      (
        group.getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Bob");
    fireEvent.click(group.getByRole("button", { name: "Use global default" }));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: {
        type: "text",
        default: "Alice",
        validValues: [],
        rootDefaults: { src: null },
      },
    });
  });

  it("places scalar and list defaults alongside their scope controls", () => {
    renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          owner: { type: "text", default: "Alice", validValues: [] },
          tags: { type: "tags", default: ["one"], validValues: [] },
        },
      },
      [],
      ["src"],
    );
    for (const name of ["owner", "tags"]) {
      const group = within(screen.getByRole("group", { name }));
      const scope = group.getByRole("group", { name: "Defaults scope" });
      const input = group.getByRole("textbox", { name: "Default value" });
      expect(scope.parentElement?.classList.contains("property-row")).toBe(true);
      expect(input.closest(".doc-property-default")?.parentElement).toBe(
        scope.parentElement,
      );
    }
  });

  it("selects scopes independently for each property without discarding other drafts", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          owner: { type: "text", default: "Alice", validValues: [] },
          status: { type: "text", default: "Open", validValues: [] },
        },
      },
      [],
      ["src", "other"],
    );
    const group = (name: string) => within(screen.getByRole("group", { name }));
    const scope = (name: string) =>
      within(group(name).getByRole("group", { name: "Defaults scope" }));

    fireEvent.click(scope("owner").getByRole("radio", { name: "src" }));
    fireEvent.change(
      group("owner").getByRole("textbox", { name: "Default value" }),
      { target: { value: "Bob" } },
    );
    expect(
      scope("owner")
        .getByRole("radio", { name: "Global" })
        .hasAttribute("disabled"),
    ).toBe(true);
    expect(
      (
        scope("status").getByRole("radio", {
          name: "Global",
        }) as HTMLInputElement
      ).checked,
    ).toBe(true);
    fireEvent.click(scope("status").getByRole("radio", { name: "other" }));
    expect(
      (scope("owner").getByRole("radio", { name: "src" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
    expect(
      (
        group("owner").getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Bob");
    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    fireEvent.change(
      group("New property").getByRole("textbox", { name: "Name" }),
      { target: { value: "priority" } },
    );
    fireEvent.change(
      group("status").getByRole("textbox", { name: "Default value" }),
      { target: { value: "Closed" } },
    );
    expect(
      (
        group("owner").getByRole("textbox", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("Bob");
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: {
        type: "text",
        default: "Alice",
        validValues: [],
        rootDefaults: { src: "Bob" },
      },
      status: {
        type: "text",
        default: "Open",
        validValues: [],
        rootDefaults: { other: "Closed" },
      },
    });
    expect(
      (
        scope("status").getByRole("radio", {
          name: "other",
        }) as HTMLInputElement
      ).checked,
    ).toBe(true);
    expect(
      (
        group("New property").getByRole("textbox", {
          name: "Name",
        }) as HTMLInputElement
      ).value,
    ).toBe("priority");
  });

  it("rejects changing global constraints when a source-root default would become invalid", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          count: {
            type: "number",
            default: 1,
            validValues: [1, 2],
            rootDefaults: { src: 2 },
          },
        },
      },
      [],
      ["src"],
    );
    const group = within(screen.getByRole("group", { name: "count" }));
    fireEvent.click(
      group.getByRole("button", { name: "Edit Valid values item 2" }),
    );
    const option = group.getByRole("textbox", { name: "Valid values item 2" });
    fireEvent.change(option, { target: { value: "3" } });
    fireEvent.keyDown(option, { key: "Enter" });
    expect(group.getByRole("alert").textContent).toContain('source root "src"');
    expect(onSave).not.toHaveBeenCalled();
  });

  it("can discard an invalid root draft before changing scope", () => {
    const { onSave, props } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: { count: { type: "number", default: 1, validValues: [] } },
      },
      [],
      ["src"],
    );
    const scope = () =>
      within(
        within(screen.getByRole("group", { name: "count" })).getByRole(
          "group",
          { name: "Defaults scope" },
        ),
      );
    fireEvent.click(scope().getByRole("radio", { name: "src" }));
    let group = within(screen.getByRole("group", { name: "count" }));
    fireEvent.change(group.getByRole("spinbutton", { name: "Default value" }), {
      target: { value: "" },
    });
    expect(
      scope().getByRole("radio", { name: "Global" }).hasAttribute("disabled"),
    ).toBe(true);
    fireEvent.click(group.getByRole("button", { name: "Cancel" }));
    group = within(screen.getByRole("group", { name: "count" }));
    expect(
      (
        group.getByRole("spinbutton", {
          name: "Default value",
        }) as HTMLInputElement
      ).value,
    ).toBe("1");
    expect(
      scope().getByRole("radio", { name: "Global" }).hasAttribute("disabled"),
    ).toBe(false);
    expect(props.onClean).toHaveBeenCalledWith("docProps");
    expect(onSave).not.toHaveBeenCalled();
  });

  it("rejects reserved names when creating or renaming custom fields", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    const owner = within(screen.getByRole("group", { name: "owner" }));
    fireEvent.click(owner.getByRole("button", { name: "Edit owner name" }));
    const ownerName = owner.getByRole("textbox", { name: "Name" });
    fireEvent.change(ownerName, { target: { value: "sTaTuS" } });
    fireEvent.blur(ownerName);
    expect(owner.getByRole("textbox", { name: "Name" })).toBeTruthy();
    expect(owner.getByRole("alert").textContent).toContain("reserved");
    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    const added = within(screen.getByRole("group", { name: "New property" }));
    fireEvent.change(added.getByRole("textbox", { name: "Name" }), {
      target: { value: "FILENAME" },
    });
    fireEvent.blur(added.getByRole("textbox", { name: "Name" }));
    expect(added.getByRole("alert").textContent).toContain("reserved");
    expect(onSave).not.toHaveBeenCalled();
  });

  it("uses the only numeric allowed value as the list default", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {},
    });
    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    const group = within(screen.getByRole("group", { name: "New property" }));
    fireEvent.change(group.getByRole("textbox", { name: "Name" }), {
      target: { value: "sizes" },
    });
    fireEvent.change(group.getByRole("combobox", { name: "Type" }), {
      target: { value: "list" },
    });
    const defaultInput = group.getByRole("textbox", { name: "Default value" });
    fireEvent.change(defaultInput, { target: { value: "2" } });
    fireEvent.keyDown(defaultInput, { key: "Enter" });
    expect(group.queryByRole("button", { name: "Add item" })).toBeNull();
    fireEvent.click(group.getByRole("checkbox", { name: "Constrain values" }));
    fireEvent.click(group.getByRole("button", { name: "Add item" }));
    fireEvent.change(
      group.getByRole("combobox", { name: "Valid values item 1 type" }),
      { target: { value: "number" } },
    );
    const option = group.getByRole("textbox", { name: "Valid values item 1" });
    fireEvent.change(option, { target: { value: "2" } });
    fireEvent.keyDown(option, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("docProps", {
      sizes: { type: "list", default: [2], validValues: [2] },
    });
  });

  it("selects constrained scalar defaults independently for each scope", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: { count: { type: "number", default: 1, validValues: [1, 2] } },
      },
      [],
      ["src"],
    );
    let group = within(screen.getByRole("group", { name: "count" }));
    fireEvent.click(group.getByRole("radio", { name: "src" }));
    group = within(screen.getByRole("group", { name: "count" }));
    const select = group.getByRole("combobox", {
      name: "Default value",
    }) as HTMLSelectElement;
    expect(select.value).toBe("1");
    fireEvent.change(select, { target: { value: "2" } });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      count: {
        type: "number",
        default: 1,
        validValues: [1, 2],
        rootDefaults: { src: 2 },
      },
    });
  });

  it("shows a single boolean option as text and preserves its boolean type", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        enabled: { type: "checkbox", default: false, validValues: [false] },
      },
    });
    const group = within(screen.getByRole("group", { name: "enabled" }));
    expect(group.getByLabelText("Default value").textContent).toBe("false");
    expect(group.queryByRole("checkbox", { name: "Default value" })).toBeNull();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("saves a boolean selected from multiple valid values", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        enabled: {
          type: "checkbox",
          default: false,
          validValues: [false, true],
        },
      },
    });
    const group = within(screen.getByRole("group", { name: "enabled" }));
    fireEvent.change(group.getByRole("combobox", { name: "Default value" }), {
      target: { value: "true" },
    });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      enabled: { type: "checkbox", default: true, validValues: [false, true] },
    });
  });

  it("uses autocomplete chips for list defaults without confusing numbers and strings", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        sizes: { type: "list", default: [2], validValues: [2, "2", "large"] },
      },
    });
    const group = within(screen.getByRole("group", { name: "sizes" }));
    const input = group.getByRole("combobox", { name: "Default value" });
    act(() => input.focus());
    expect(group.getByRole("option", { name: "2 (text)" })).toBeTruthy();
    fireEvent.change(input, { target: { value: "2" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.change(input, { target: { value: "lar" } });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).not.toHaveBeenCalled();
    act(() => input.blur());
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      sizes: {
        type: "list",
        default: [2, "2", "large"],
        validValues: [2, "2", "large"],
      },
    });
  });

  it("applies a single list option to an existing empty default on request", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: { sizes: { type: "list", default: [], validValues: [2] } },
      },
      [],
      ["src"],
    );
    let group = within(screen.getByRole("group", { name: "sizes" }));
    expect(group.getByLabelText("Default value").textContent).toBe("[]");
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.click(group.getByRole("radio", { name: "src" }));
    group = within(screen.getByRole("group", { name: "sizes" }));
    fireEvent.click(
      group.getByRole("button", { name: "Use only valid value" }),
    );
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      sizes: {
        type: "list",
        default: [],
        validValues: [2],
        rootDefaults: { src: [2] },
      },
    });
  });

  it("edits valid values as text and saves on blur, then removes them", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        owner: {
          type: "text",
          default: "Alice",
          validValues: ["Alice", "Bob"],
        },
      },
    });
    let group = within(screen.getByRole("group", { name: "owner" }));
    expect(
      group.getByText("Bob", { selector: ".directory-value" }),
    ).toBeTruthy();
    expect(
      group.queryByRole("textbox", { name: "Valid values item 2" }),
    ).toBeNull();
    fireEvent.click(
      group.getByRole("button", { name: "Edit Valid values item 2" }),
    );
    const input = group.getByRole("textbox", { name: "Valid values item 2" });
    fireEvent.change(input, { target: { value: "Eve" } });
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.blur(input);
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: { type: "text", default: "Alice", validValues: ["Alice", "Eve"] },
    });
    group = within(screen.getByRole("group", { name: "owner" }));
    expect(
      group.getByText("Eve", { selector: ".directory-value" }),
    ).toBeTruthy();
    const rows = group.getAllByRole("button", {
      name: "Remove Valid values item",
    });
    fireEvent.click(rows[1]);
    expect(onSave).toHaveBeenLastCalledWith("docProps", {
      owner: { type: "text", default: "Alice", validValues: ["Alice"] },
    });
  });

  it("adds boolean valid values on Enter without converting them to strings", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        enabled: { type: "checkbox", default: false, validValues: [false] },
      },
    });
    const group = within(screen.getByRole("group", { name: "enabled" }));
    fireEvent.click(group.getByRole("button", { name: "Add item" }));
    const input = group.getByRole("textbox", { name: "Valid values item 2" });
    fireEvent.change(input, { target: { value: "true" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("docProps", {
      enabled: { type: "checkbox", default: false, validValues: [false, true] },
    });
  });

  it("keeps an invalid numeric valid-value edit open without saving", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { count: { type: "number", default: 1, validValues: [1, 2] } },
    });
    const group = within(screen.getByRole("group", { name: "count" }));
    fireEvent.click(
      group.getByRole("button", { name: "Edit Valid values item 2" }),
    );
    const input = group.getByRole("textbox", { name: "Valid values item 2" });
    fireEvent.change(input, { target: { value: "not a number" } });
    fireEvent.blur(input);
    expect(group.getByRole("alert").textContent).toBe("Enter a valid number.");
    expect(
      group.getByRole("textbox", { name: "Valid values item 2" }),
    ).toBeTruthy();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("cancels a valid-value edit without leaving the field dirty", () => {
    const { onSave, props } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          owner: {
            type: "text",
            default: "Alice",
            validValues: ["Alice", "Bob"],
          },
        },
      },
      [],
      ["src"],
    );
    const group = within(screen.getByRole("group", { name: "owner" }));
    fireEvent.click(
      group.getByRole("button", { name: "Edit Valid values item 2" }),
    );
    const input = group.getByRole("textbox", { name: "Valid values item 2" });
    fireEvent.change(input, { target: { value: "Eve" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(
      within(screen.getByRole("group", { name: "owner" })).getByText("Bob", {
        selector: ".directory-value",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("radio", { name: "src" }).hasAttribute("disabled"),
    ).toBe(false);
    expect(props.onClean).toHaveBeenCalledWith("docProps");
    expect(onSave).not.toHaveBeenCalled();
  });

  it("preserves numeric and text item types when editing mixed valid values", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { sizes: { type: "list", default: [], validValues: [2, "2"] } },
    });
    const group = within(screen.getByRole("group", { name: "sizes" }));
    fireEvent.click(
      group.getByRole("button", { name: "Edit Valid values item 1" }),
    );
    const input = group.getByRole("textbox", { name: "Valid values item 1" });
    expect(
      (
        group.getByRole("combobox", {
          name: "Valid values item 1 type",
        }) as HTMLSelectElement
      ).value,
    ).toBe("number");
    fireEvent.change(input, { target: { value: "3" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("docProps", {
      sizes: { type: "list", default: [], validValues: [3, "2"] },
    });
  });

  it("hides and disables saved constraints when unchecked, retaining drafts until saved", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        owner: {
          type: "text",
          default: "Alice",
          validValues: ["Alice", "Bob"],
        },
      },
    });
    const group = within(screen.getByRole("group", { name: "owner" }));
    const checkbox = group.getByRole("checkbox", {
      name: "Constrain values",
    }) as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
    fireEvent.click(checkbox);
    expect(group.queryByText("Bob")).toBeNull();
    fireEvent.click(checkbox);
    expect(
      group.getByText("Bob", { selector: ".directory-value" }),
    ).toBeTruthy();
    fireEvent.click(checkbox);
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      owner: { type: "text", default: "Alice", validValues: [] },
    });
  });

  it("retains component type constraints while hiding their controls", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          componentType: { type: "text", default: "", validValues: ["view"] },
        },
      },
      ["view"],
    );
    const group = within(screen.getByRole("group", { name: "componentType" }));
    expect(
      group.queryByRole("checkbox", { name: "Constrain values" }),
    ).toBeNull();
    expect(group.queryByRole("button", { name: "Add valid value" })).toBeNull();
    fireEvent.change(group.getByRole("combobox", { name: "Default value" }), {
      target: { value: "view" },
    });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      componentType: { type: "text", default: "view", validValues: ["view"] },
    });
  });

  it("does not show component type constraint controls when unconstrained", () => {
    renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          componentType: { type: "text", default: "", validValues: [] },
        },
      },
      ["view"],
    );
    const group = within(screen.getByRole("group", { name: "componentType" }));
    expect(
      group.queryByRole("checkbox", { name: "Constrain values" }),
    ).toBeNull();
    expect(group.queryByRole("button", { name: "Add valid value" })).toBeNull();
  });

  it("shows a single available component type as text", () => {
    renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          componentType: { type: "text", default: "view", validValues: [] },
        },
      },
      ["view"],
    );
    const group = within(screen.getByRole("group", { name: "componentType" }));
    expect(group.getByLabelText("Default value").textContent).toBe("view");
  });

  it.each(["generic", "general"])(
    "defaults the component type to the available %s template",
    (template) => {
      const { onSave } = renderSetting(
        {
          key: "docProps",
          label: "Doc props",
          type: "object",
          valueType: "string",
          description: "",
          value: {
            componentType: { type: "text", default: "", validValues: [] },
          },
        },
        ["view", template],
      );
      const group = within(
        screen.getByRole("group", { name: "componentType" }),
      );
      const select = group.getByRole("combobox", {
        name: "Default value",
      }) as HTMLSelectElement;
      expect(select.value).toBe(template);
      expect(
        group.queryByRole("option", { name: "Use default component type" }),
      ).toBeNull();
      expect(onSave).not.toHaveBeenCalled();
    },
  );

  it("preserves an existing component default and reports missing templates", () => {
    renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          componentType: { type: "text", default: "missing", validValues: [] },
        },
      },
      ["generic", "view"],
    );
    const group = within(screen.getByRole("group", { name: "componentType" }));
    const select = group.getByRole("combobox", {
      name: "Default value",
    }) as HTMLSelectElement;
    expect(select.value).toBe("missing");
    expect(
      group
        .getByRole("option", { name: "Unavailable: missing" })
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  it("honors the component property's configured default", () => {
    renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          componentType: { type: "text", default: "view", validValues: [] },
        },
      },
      ["generic", "view"],
    );
    expect(
      (
        within(screen.getByRole("group", { name: "componentType" })).getByRole(
          "combobox",
          { name: "Default value" },
        ) as HTMLSelectElement
      ).value,
    ).toBe("view");
  });

  it("does not silently select another template when the default is unavailable", () => {
    const { onSave } = renderSetting(
      {
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: {
          componentType: { type: "text", default: "", validValues: [] },
        },
      },
      ["view"],
    );
    const group = within(screen.getByRole("group", { name: "componentType" }));
    expect(
      (
        group.getByRole("combobox", {
          name: "Default value",
        }) as HTMLSelectElement
      ).value,
    ).toBe("generic");
    expect(
      group
        .getByRole("option", { name: "Unavailable: generic" })
        .hasAttribute("disabled"),
    ).toBe(true);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("allows built-in document property values to change but not their names or removal", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: {
        Status: {
          type: "text",
          default: "alpha",
          validValues: ["alpha", "beta"],
        },
        owner: { type: "text", default: "Alice", validValues: [] },
      },
    });

    expect(screen.queryByRole("button", { name: "Remove Status" })).toBeNull();
    expect(screen.getByRole("button", { name: "Remove owner" })).toBeTruthy();
    const group = within(screen.getByRole("group", { name: "Status" }));
    expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
    expect(
      within(screen.getByRole("group", { name: "owner" })).queryByRole(
        "textbox",
        { name: "Name" },
      ),
    ).toBeNull();
    expect(
      within(screen.getByRole("group", { name: "owner" })).getByRole("button", {
        name: "Edit owner name",
      }),
    ).toBeTruthy();
    expect(group.queryByRole("combobox", { name: "Type" })).toBeNull();
    expect(
      within(screen.getByRole("group", { name: "owner" })).getByRole(
        "combobox",
        { name: "Type" },
      ),
    ).toBeTruthy();
    const value = group.getByRole("combobox", { name: "Default value" });
    fireEvent.change(value, { target: { value: "beta" } });
    act(() => vi.advanceTimersByTime(501));
    expect(onSave).toHaveBeenCalledWith("docProps", {
      Status: { type: "text", default: "beta", validValues: ["alpha", "beta"] },
      owner: { type: "text", default: "Alice", validValues: [] },
    });
  });

  it("places the custom property removal and new property cancellation in the group legend", () => {
    const { onSave } = renderSetting({
      key: "docProps",
      label: "Doc props",
      type: "object",
      valueType: "string",
      description: "",
      value: { owner: { type: "text", default: "Alice", validValues: [] } },
    });
    const owner = within(screen.getByRole("group", { name: "owner" }));
    const remove = owner.getByRole("button", { name: "Remove owner" });
    expect(remove.closest("legend")?.className).toBe("doc-property-legend");
    fireEvent.click(remove);
    expect(onSave).toHaveBeenLastCalledWith("docProps", {});

    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    const newProp = within(
      screen.getByRole("group", { name: "New property" }),
    );
    const cancel = newProp.getByRole("button", {
      name: "Cancel new property",
    });
    expect(cancel.closest("legend")?.className).toBe("doc-property-legend");
    fireEvent.click(cancel);
    expect(screen.queryByRole("group", { name: "New property" })).toBeNull();
  });

  it.each(Object.keys(DEFAULT_DOC_PROP_DEFINITIONS))(
    "hides name and type inputs for built-in property %s",
    (name) => {
      renderSetting({
        key: "docProps",
        label: "Doc props",
        type: "object",
        valueType: "string",
        description: "",
        value: DEFAULT_DOC_PROP_DEFINITIONS,
      });
      const group = within(screen.getByRole("group", { name }));
      expect(group.queryByRole("textbox", { name: "Name" })).toBeNull();
      expect(group.queryByRole("combobox", { name: "Type" })).toBeNull();
    },
  );

  it("edits a text list item and saves it on Enter", () => {
    const { onSave } = renderSetting({
      key: "statuses",
      label: "Statuses",
      type: "array",
      itemType: "string",
      description: "",
      value: ["alpha", "beta"],
    });

    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(
      screen.getByRole("button", { name: "Edit Statuses item 1" }),
    );
    const input = screen.getByRole("textbox", { name: "Statuses item 1" });
    fireEvent.change(input, { target: { value: " revised " } });
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledOnce();
    expect(onSave).toHaveBeenCalledWith("statuses", ["revised", "beta"]);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.getByText("revised")).toBeTruthy();
  });

  it("adds a text item and saves it on blur", () => {
    const { onSave } = renderSetting({
      key: "statuses",
      label: "Statuses",
      type: "array",
      itemType: "string",
      description: "",
      value: ["alpha"],
    });

    fireEvent.click(screen.getByRole("button", { name: "Add item" }));
    expect(screen.getByRole("button", { name: "Add item" }).textContent).toBe(
      "+",
    );
    const input = screen.getByRole("textbox", { name: "Statuses item 2" });
    fireEvent.change(input, { target: { value: "beta" } });
    fireEvent.blur(input);
    expect(onSave).toHaveBeenCalledWith("statuses", ["alpha", "beta"]);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.getByText("beta")).toBeTruthy();
  });

  it("edits property names and values together and saves when leaving the row", () => {
    const { onSave } = renderSetting({
      key: "defaults",
      label: "Defaults",
      type: "object",
      valueType: "string",
      description: "",
      value: { author: "Alice" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Edit author" }));
    const name = screen.getByRole("textbox", { name: "Property name" });
    const value = screen.getByRole("textbox", { name: "Default value" });
    fireEvent.change(name, { target: { value: "reviewer" } });
    fireEvent.blur(name, { relatedTarget: value });
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.change(value, { target: { value: "Bob" } });
    fireEvent.blur(value, { relatedTarget: document.body });
    expect(onSave).toHaveBeenCalledOnce();
    expect(onSave).toHaveBeenCalledWith("defaults", { reviewer: "Bob" });
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.getByText("reviewer")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
  });

  it("keeps invalid property edits open until valid JSON is entered", () => {
    const { onSave } = renderSetting({
      key: "options",
      label: "Options",
      type: "object",
      valueType: "array",
      description: "",
      value: { example: ["one"] },
    });

    fireEvent.click(screen.getByRole("button", { name: "Edit example" }));
    const input = screen.getByRole("textbox", { name: "Default value" });
    fireEvent.change(input, { target: { value: "[" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).not.toHaveBeenCalled();
    expect(
      screen.getByText("Enter a valid JSON value for each property."),
    ).toBeTruthy();
    fireEvent.change(input, { target: { value: '["two"]' } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("options", { example: ["two"] });
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("adds a property on Enter and allows an unfinished property to be cancelled", () => {
    const { onSave } = renderSetting({
      key: "defaults",
      label: "Defaults",
      type: "object",
      valueType: "string",
      description: "",
      value: {},
    });

    expect(
      screen.getByRole("button", { name: "Add property" }).textContent,
    ).toBe("+");
    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    const name = screen.getByRole("textbox", { name: "Property name" });
    const value = screen.getByRole("textbox", { name: "Default value" });
    fireEvent.change(name, { target: { value: "author" } });
    fireEvent.blur(name, { relatedTarget: value });
    fireEvent.change(value, { target: { value: "Alice" } });
    fireEvent.keyDown(value, { key: "Enter" });
    expect(onSave).toHaveBeenCalledOnce();
    expect(onSave).toHaveBeenCalledWith("defaults", { author: "Alice" });

    fireEvent.click(screen.getByRole("button", { name: "Add property" }));
    const cancel = screen.getByRole("button", { name: "Cancel" });
    fireEvent.blur(screen.getByRole("textbox", { name: "Property name" }), {
      relatedTarget: cancel,
    });
    fireEvent.click(cancel);
    expect(onSave).toHaveBeenCalledOnce();
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByText("Enter a property name.")).toBeNull();
  });

  it("restores the saved value if an edit fails", () => {
    const { onSave, props, rerender } = renderSetting({
      key: "statuses",
      label: "Statuses",
      type: "array",
      itemType: "string",
      description: "",
      value: ["alpha"],
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Edit Statuses item 1" }),
    );
    const input = screen.getByRole("textbox", { name: "Statuses item 1" });
    fireEvent.change(input, { target: { value: "beta" } });
    fireEvent.blur(input);
    expect(onSave).toHaveBeenCalledWith("statuses", ["beta"]);
    rerender(
      createElement(SettingEditor, {
        ...props,
        status: { text: "Save failed", error: true },
      }),
    );
    expect(screen.getByText("alpha")).toBeTruthy();
    expect(screen.getByText("Save failed")).toBeTruthy();
  });
});
