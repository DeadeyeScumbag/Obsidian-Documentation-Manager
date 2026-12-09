import { beforeEach, describe, expect, it, vi } from "vitest";
import YAML from "yaml";
import path from "node:path";
import { DEFAULT_DOC_PROPERTY_DEFINITIONS } from "../src/config/docProperties";

const mocks = vi.hoisted(() => ({
  componentKinds: new Set(["generic"]),
  infer: vi.fn(),
}));
vi.mock("../src/fileSync/tsParsing/componentInference", () => ({
  inferComponentType: mocks.infer,
}));

vi.mock("../src/config", async () => {
  const { DEFAULT_DOC_PROPERTY_DEFINITIONS } =
    await import("../src/config/docProperties");
  return {
    COMPONENT_KINDS: mocks.componentKinds,
    CUSTOM_DOC_PROPS: {
      link: "[Example](https://example.com)",
      count: 2,
      enabled: true,
      released: "2028-02-29",
      updated: "2028-02-29T12:30",
      sizes: ["small", 2],
      tags: ["example"],
    },
    srcRoots: ["/project/src", "/project/src/nested", "/project/other"],
    sourceRootNames: ["src", "src/nested", "other"],
    DEFAULT_DOC_PROPS: Object.fromEntries(
      Object.entries(DEFAULT_DOC_PROPERTY_DEFINITIONS).map(([name, field]) => [
        name,
        field.default,
      ]),
    ),
    DOC_PROPERTY_DEFINITIONS: {
      ...DEFAULT_DOC_PROPERTY_DEFINITIONS,
      link: {
        type: "link",
        default: "[Example](https://example.com)",
        validValues: [],
      },
      count: { type: "number", default: 2, validValues: [2] },
      enabled: { type: "checkbox", default: true, validValues: [] },
      released: { type: "date", default: "2028-02-29", validValues: [] },
      updated: {
        type: "datetime",
        default: "2028-02-29T12:30",
        validValues: [],
      },
      sizes: { type: "list", default: ["small", 2], validValues: ["small", 2] },
      tags: { type: "tags", default: ["example"], validValues: [] },
    },
    DOC_STATUSES: new Set(["alpha"]),
    PLATFORMS: new Set(["Both"]),
    FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
    INCLUDE_AUTHOR: false,
    INCLUDE_WHERE_USED: false,
    projectRoot: "/project",
    templateRoot: "/project/docs/templates",
  };
});
vi.mock("../src/fileSync/fileParsing", () => ({
  getDefaultPlatformForPath: () => "Both",
  getWhereUsed: () => [],
}));
vi.mock("../src/fileSync/paths", () => ({
  joinPath: (...parts: string[]) => path.join(...parts),
  getAbsPath: (...parts: string[]) => path.resolve(...parts),
  isInsideRoot: (root: string, target: string) =>
    target === root || target.startsWith(`${root}/`),
}));
vi.mock("../src/fileSync/markdown", () => ({
  mdSrcLink: () => "[file](vscode:/project/file.ts)",
}));

import {
  buildInitialDocProps,
  buildSourceYamlProps,
  extractDocProps,
  getCustomDocDefaults,
  getDefaultComponentType,
  mdYAMLHeader,
} from "../src/fileSync/markdown/blocks/docProps";
import { DEFAULT_DOC_PROPS, DOC_PROPERTY_DEFINITIONS } from "../src/config";
import {
  copyRenamedRootDefaults,
  isDocPropertyValue,
  validateDocProperties,
  validateDocPropertyDefinition,
} from "../src/config/docProperties";

beforeEach(() => {
  mocks.infer.mockReset().mockResolvedValue(undefined);
  mocks.componentKinds.clear();
  mocks.componentKinds.add("generic");
  DEFAULT_DOC_PROPS.componentType = "";
  for (const field of Object.values(DOC_PROPERTY_DEFINITIONS))
    delete field.rootDefaults;
});

describe("typed document properties", () => {
  it("validates shared property rules", () => {
    expect(
      validateDocProperties(DEFAULT_DOC_PROPERTY_DEFINITIONS),
    ).toBeUndefined();
    expect(
      validateDocProperties({
        ...DEFAULT_DOC_PROPERTY_DEFINITIONS,
        owner: { type: "text", default: "alpha", validValues: [] },
        OWNER: { type: "text", default: "alpha", validValues: [] },
      }),
    ).toContain("duplicate");
  });

  it("generates YAML preserving all supported value shapes", async () => {
    const yaml = mdYAMLHeader(await buildInitialDocProps("file.ts"));
    const parsed = extractDocProps(yaml);
    expect(parsed).toMatchObject({
      link: "[Example](https://example.com)",
      count: 2,
      enabled: true,
      released: "2028-02-29",
      updated: "2028-02-29T12:30",
      sizes: ["small", 2],
      tags: ["example"],
    });
    expect(YAML.parse(yaml.slice(4, -3))).toEqual(parsed);
  });

  it("writes long links without wrapping them in new headers", () => {
    const link = "[TableHeaderCellEditor](src/views/components/forms/TableHeaderCellEditor.md)";
    const yaml = mdYAMLHeader({
      fileName: "[file](vscode:/project/file.ts)",
      whereUsed: [link],
    });

    expect(yaml).toContain(`  - "${link}"\n`);
    expect(extractDocProps(yaml).whereUsed).toEqual([link]);
  });

  it("explains how to restore missing component templates", async () => {
    mocks.componentKinds.clear();
    await expect(buildInitialDocProps("file.ts")).rejects.toThrow(
      'No component templates found in "/project/docs/templates". Run ODM: Re-create Default Templates',
    );
  });

  it.each(["generic", "general"])(
    "uses the available %s template for an unset default",
    async (template) => {
      mocks.componentKinds.clear();
      mocks.componentKinds.add(template);
      expect((await buildInitialDocProps("file.ts")).componentType).toBe(
        template,
      );
    },
  );

  it("keeps explicitly configured component defaults", async () => {
    mocks.componentKinds.add("view");
    DEFAULT_DOC_PROPS.componentType = "view";
    expect((await buildInitialDocProps("file.ts")).componentType).toBe("view");
  });

  it("uses inference for new documents only when no component default is configured", async () => {
    mocks.componentKinds.add("hook");
    mocks.infer.mockResolvedValue("hook");
    expect((await buildInitialDocProps("src/useData.ts")).componentType).toBe(
      "hook",
    );
    DEFAULT_DOC_PROPS.componentType = "generic";
    mocks.infer.mockClear();
    expect((await buildInitialDocProps("src/useData.ts")).componentType).toBe(
      "generic",
    );
    expect(mocks.infer).not.toHaveBeenCalled();
  });

  it("resolves component defaults from the most specific source root", () => {
    mocks.componentKinds.add("view");
    mocks.componentKinds.add("service");
    DEFAULT_DOC_PROPS.componentType = "view";
    DOC_PROPERTY_DEFINITIONS.componentType.rootDefaults = {
      src: "service",
      "src/nested": "view",
    };
    expect(getDefaultComponentType("src/file.ts")).toBe("service");
    expect(getDefaultComponentType("src/nested/file.ts")).toBe("view");
    expect(getDefaultComponentType("other/file.ts")).toBe("view");
  });

  it("rejects an unavailable default rather than choosing an unrelated template", async () => {
    mocks.componentKinds.clear();
    mocks.componentKinds.add("view");
    await expect(buildInitialDocProps("file.ts")).rejects.toThrow(
      'document property "componentType"',
    );
  });

  it("does not replace an explicit general default when only generic is available", async () => {
    DEFAULT_DOC_PROPS.componentType = "general";
    await expect(buildInitialDocProps("file.ts")).rejects.toThrow(
      'document property "componentType"',
    );
  });

  it("applies typed root overrides while falling back to global values for other roots", async () => {
    mocks.componentKinds.add("view");
    DOC_PROPERTY_DEFINITIONS.componentType.rootDefaults = { src: "view" };
    DOC_PROPERTY_DEFINITIONS.fileName.rootDefaults = {
      src: "[Source](vscode:/custom)",
    };
    DOC_PROPERTY_DEFINITIONS.Status.rootDefaults = { src: "beta" };
    DOC_PROPERTY_DEFINITIONS.Platforms.rootDefaults = { src: "Web" };
    DOC_PROPERTY_DEFINITIONS.lastReviewed.rootDefaults = { src: "2028-02-29" };
    DOC_PROPERTY_DEFINITIONS.reviewedBy.rootDefaults = { src: "Alice" };
    DOC_PROPERTY_DEFINITIONS.sizes.rootDefaults = { src: [2] };
    DOC_PROPERTY_DEFINITIONS.enabled.rootDefaults = { src: false };

    expect(getCustomDocDefaults("/project/src/file.ts")).toMatchObject({
      sizes: [2],
      enabled: false,
    });
    expect(getCustomDocDefaults("/project/other/file.ts")).toMatchObject({
      sizes: ["small", 2],
      enabled: true,
    });
    expect(await buildInitialDocProps("src/file.ts")).toMatchObject({
      fileName: "[Source](vscode:/custom)",
      componentType: "view",
      Status: "beta",
      Platforms: "Web",
      lastReviewed: "2028-02-29",
      reviewedBy: "Alice",
      sizes: [2],
      enabled: false,
    });
    expect((await buildSourceYamlProps("src/file.ts")).fileName).toBe(
      "[Source](vscode:/custom)",
    );
    expect(await buildInitialDocProps("other/file.ts")).toMatchObject({
      componentType: "generic",
      Status: "alpha",
      Platforms: "Both",
      sizes: ["small", 2],
      enabled: true,
    });
    expect(await buildInitialDocProps("src/nested/file.ts")).toMatchObject({
      componentType: "generic",
      Status: "alpha",
      Platforms: "Both",
      sizes: ["small", 2],
    });
  });

  it("treats a cleared root override as the global default", async () => {
    DOC_PROPERTY_DEFINITIONS.Status.rootDefaults = { src: null };
    expect((await buildInitialDocProps("/project/src/file.ts")).Status).toBe(
      "alpha",
    );
  });

  it("rejects invalid per-root values and accepts valid null inheritance markers", () => {
    const field = {
      type: "list",
      default: [2],
      validValues: [2],
      rootDefaults: { src: [3] },
    };
    expect(validateDocPropertyDefinition("sizes", field)).toContain(
      'source root "src"',
    );
    expect(
      validateDocPropertyDefinition("sizes", {
        ...field,
        rootDefaults: { src: null },
      }),
    ).toBeUndefined();
  });

  it("copies overrides to renamed roots without losing old values and reports conflicts", () => {
    const fields = {
      Status: {
        ...DEFAULT_DOC_PROPERTY_DEFINITIONS.Status,
        rootDefaults: { src: "beta" },
      },
    };
    expect(
      copyRenamedRootDefaults(fields, ["src"], ["app/src"])?.Status
        .rootDefaults,
    ).toEqual({ src: "beta", "app/src": "beta" });
    expect(fields.Status.rootDefaults).toEqual({ src: "beta" });
    expect(() =>
      copyRenamedRootDefaults(
        {
          Status: {
            ...fields.Status,
            rootDefaults: { src: "beta", "app/src": "active" },
          },
        },
        ["src"],
        ["app/src"],
      ),
    ).toThrow("override already exists");
  });

  it("uses explicit review defaults instead of the dynamic placeholders", async () => {
    const previousDate = DEFAULT_DOC_PROPS.lastReviewed;
    const previousReviewer = DEFAULT_DOC_PROPS.reviewedBy;
    DEFAULT_DOC_PROPS.lastReviewed = "2028-02-29";
    DEFAULT_DOC_PROPS.reviewedBy = "Alice";
    try {
      expect(await buildInitialDocProps("file.ts")).toMatchObject({
        lastReviewed: "2028-02-29",
        reviewedBy: "Alice",
      });
    } finally {
      DEFAULT_DOC_PROPS.lastReviewed = previousDate;
      DEFAULT_DOC_PROPS.reviewedBy = previousReviewer;
    }
  });

  it("validates dates, tags, and constraints on individual list values", () => {
    expect(isDocPropertyValue("date", "2028-02-29")).toBe(true);
    expect(isDocPropertyValue("date", "2027-02-29")).toBe(false);
    expect(isDocPropertyValue("date", "0000-01-01")).toBe(false);
    expect(isDocPropertyValue("datetime", "2028-02-29T24:00")).toBe(false);
    expect(isDocPropertyValue("list", ["small", 2], ["small", 2])).toBe(true);
    expect(isDocPropertyValue("list", ["small", 3], ["small", 2])).toBe(false);
    expect(isDocPropertyValue("tags", ["example", 2])).toBe(false);
    expect(
      validateDocPropertyDefinition("custom", {
        type: "tags",
        default: [],
        validValues: [],
      }),
    ).toBeTruthy();
    expect(
      validateDocPropertyDefinition("lastReviewed", {
        ...DEFAULT_DOC_PROPERTY_DEFINITIONS.lastReviewed,
        validValues: ["2028-02-29"],
      }),
    ).toBeUndefined();
  });
});
