import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SettingEditor } from "../src/views/components/forms/SettingEditor";

describe("directory settings", () => {
  it.each([
    { type: "string", value: "docs", label: "Browse for directory" },
    {
      type: "array",
      itemType: "string",
      value: ["src"],
      label: "Change directory",
    },
  ])(
    "renders an accessible folder button for $type settings",
    ({ label, ...setting }) => {
      const html = renderToStaticMarkup(
        createElement(SettingEditor, {
          setting: {
            ...setting,
            key: "directory",
            label: "Directory",
            description: "",
            isDirectory: true,
          },
          componentKinds: [],
          busy: true,
          onSave: () => undefined,
          onBrowse: () => undefined,
          onDirty: () => undefined,
        }),
      );

      expect(html).toContain(
        `disabled="" aria-label="${label}" title="${label}"`,
      );
      expect(html).toContain('class="setting-action-button"');
      expect(html).toContain('<svg width="1em" height="1em"');
      expect(html).toContain('aria-hidden="true" focusable="false"');
      expect(html).not.toContain(">Browse");
    },
  );

  it.each([
    { key: "docRoot", value: "docs" },
    { key: "templateRoot", value: "docs/templates" },
  ])("displays the $key path without a text input", ({ key, value }) => {
    const html = renderToStaticMarkup(
      createElement(SettingEditor, {
        setting: {
          key,
          label: key,
          type: "string",
          description: "",
          value,
          isDirectory: true,
        },
        componentKinds: [],
        busy: false,
        onSave: () => undefined,
        onBrowse: () => undefined,
        onDirty: () => undefined,
      }),
    );

    expect(html).toContain(
      `<span class="directory-value" title="${value}">${value}</span>`,
    );
    expect(html).not.toContain("<input");
    expect(html).toContain('aria-label="Browse for directory"');
  });

  it("renders labeled add and remove buttons for directory lists", () => {
    const html = renderToStaticMarkup(
      createElement(SettingEditor, {
        setting: {
          key: "sourceRoots",
          label: "Source roots",
          type: "array",
          itemType: "string",
          description: "",
          value: ["src"],
          isDirectory: true,
        },
        componentKinds: [],
        busy: false,
        onSave: () => undefined,
        onBrowse: () => undefined,
        onDirty: () => undefined,
      }),
    );

    expect(html).toContain(
      'aria-label="Remove Source roots item" title="Remove directory"><span class="setting-action-symbol" aria-hidden="true">×</span></button>',
    );
    expect(html).toContain(
      'aria-label="Add directory" title="Add directory"><span class="setting-action-symbol" aria-hidden="true">+</span></button>',
    );
    expect(
      html.match(/class="setting-action-button(?: setting-remove-button)?"/g),
    ).toHaveLength(3);
    expect(html).toContain(
      'class="setting-action-button setting-remove-button"',
    );
  });
});

describe("setting removal", () => {
  it.each([
    {
      type: "array",
      itemType: "string",
      value: ["alpha"],
      label: "Remove Options item",
    },
    {
      type: "object",
      valueType: "string",
      value: { alpha: "value" },
      label: "Remove alpha",
    },
  ])(
    "renders a labeled remove icon for $type settings",
    ({ label, ...setting }) => {
      const html = renderToStaticMarkup(
        createElement(SettingEditor, {
          setting: {
            ...setting,
            key: "options",
            label: "Options",
            description: "",
          },
          componentKinds: [],
          busy: false,
          onSave: () => undefined,
          onBrowse: () => undefined,
          onDirty: () => undefined,
        }),
      );

      expect(html).toContain(
        `class="setting-action-button setting-remove-button" type="button" aria-label="${label}"`,
      );
      expect(html).toContain(
        `<span class="setting-action-symbol" aria-hidden="true">×</span>`,
      );
    },
  );
});
