import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  values: {} as Record<
    string,
    { globalValue?: unknown; workspaceValue?: unknown }
  >,
  update: vi.fn(),
}));

vi.mock("vscode", async () => {
  const { DEFAULT_DOC_PROPERTY_DEFINITIONS } =
    await import("../src/config/docProperties");
  return {
    ConfigurationTarget: { Global: 1, Workspace: 2 },
    workspace: {
      getConfiguration: () => ({
        inspect: (key: string) =>
          key === "docProps"
            ? {
                defaultValue: DEFAULT_DOC_PROPERTY_DEFINITIONS,
                ...mocks.values[key],
              }
            : mocks.values[key],
        update: mocks.update,
      }),
    },
  };
});

import { migrateDocPropsSettings } from "../src/config/docPropsMigration";

beforeEach(() => {
  mocks.values = {};
  mocks.update
    .mockReset()
    .mockImplementation(async (key: string, value: unknown, target: number) => {
      const scope = target === 1 ? "globalValue" : "workspaceValue";
      mocks.values[key] ??= {};
      mocks.values[key][scope] = value;
    });
});

describe("document property settings migration", () => {
  it("migrates standalone component defaults at their original scopes", async () => {
    mocks.values = {
      defaultComponentType: { globalValue: "view", workspaceValue: "service" },
      docProps: { globalValue: { Status: { default: "beta" } } },
    };
    await migrateDocPropsSettings();
    expect(mocks.values.docProps.globalValue).toEqual({
      Status: { default: "beta" },
      componentType: { default: "view" },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({
      componentType: { default: "service" },
    });
    expect(mocks.values.defaultComponentType).toEqual({
      globalValue: undefined,
      workspaceValue: undefined,
    });
    mocks.update.mockClear();
    await migrateDocPropsSettings();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("preserves explicit property defaults over standalone defaults", async () => {
    mocks.values = {
      defaultComponentType: { globalValue: "view", workspaceValue: "service" },
      docProps: {
        globalValue: {
          componentType: { default: "widget", rootDefaults: { src: "view" } },
        },
      },
    };
    await migrateDocPropsSettings();
    expect(mocks.values.docProps.globalValue).toEqual({
      componentType: { default: "widget", rootDefaults: { src: "view" } },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({});
  });

  it("preserves inherited legacy defaults when a workspace property resets the default", async () => {
    mocks.values = {
      defaultComponentType: { globalValue: "view" },
      docProps: {
        workspaceValue: {
          componentType: { default: "", rootDefaults: { src: "service" } },
        },
      },
    };
    await migrateDocPropsSettings();
    expect(mocks.values.docProps.globalValue).toEqual({
      componentType: { default: "view" },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({
      componentType: { default: "view", rootDefaults: { src: "service" } },
    });
  });

  it("retains generic fallback when the legacy workspace default overrides a global default", async () => {
    mocks.values = {
      defaultComponentType: { globalValue: "view", workspaceValue: "generic" },
    };
    await migrateDocPropsSettings();
    expect(mocks.values.docProps.globalValue).toEqual({
      componentType: { default: "view" },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({
      componentType: { default: "" },
    });
  });

  it("retries a partially written component migration without losing workspace precedence", async () => {
    mocks.values = {
      defaultComponentType: { globalValue: "view", workspaceValue: "service" },
    };
    const update = mocks.update.getMockImplementation()!;
    mocks.update
      .mockImplementationOnce(update)
      .mockRejectedValueOnce(new Error("Write failed"));
    await expect(migrateDocPropsSettings()).rejects.toThrow("Write failed");
    expect(mocks.values.defaultComponentType.globalValue).toBe("view");
    await migrateDocPropsSettings();
    expect(mocks.values.docProps.globalValue).toEqual({
      componentType: { default: "view" },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({
      componentType: { default: "service" },
    });
  });

  it("migrates each scope, preserves precedence, and removes legacy values", async () => {
    mocks.values = {
      defaultDocProps: {
        globalValue: { Status: "beta", shared: "default" },
        workspaceValue: { Platforms: "Web", shared: "workspace default" },
      },
      customDocProps: {
        globalValue: { shared: "custom", owner: "Alice" },
        workspaceValue: { extra: "value" },
      },
      docProps: { globalValue: { Status: "active" } },
    };

    await migrateDocPropsSettings();

    expect(mocks.values.docProps).toEqual({
      globalValue: {
        Status: { type: "text", default: "active" },
        shared: { type: "text", default: "custom", validValues: [] },
        owner: { type: "text", default: "Alice", validValues: [] },
      },
      workspaceValue: {
        Platforms: { type: "text", default: "Web" },
        extra: { type: "text", default: "value", validValues: [] },
      },
    });
    expect(mocks.values.defaultDocProps).toEqual({
      globalValue: undefined,
      workspaceValue: undefined,
    });
    expect(mocks.values.customDocProps).toEqual({
      globalValue: undefined,
      workspaceValue: undefined,
    });
    mocks.update.mockClear();
    await migrateDocPropsSettings();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("keeps legacy values when a new setting cannot be saved and retries safely", async () => {
    mocks.values = {
      defaultDocProps: {
        globalValue: { Status: "beta" },
        workspaceValue: { Platforms: "Web" },
      },
      customDocProps: { globalValue: { owner: "Alice" } },
    };
    const update = mocks.update.getMockImplementation()!;
    mocks.update
      .mockImplementationOnce(update)
      .mockRejectedValueOnce(new Error("Write failed"));

    await expect(migrateDocPropsSettings()).rejects.toThrow("Write failed");
    expect(mocks.values.defaultDocProps.workspaceValue).toEqual({
      Platforms: "Web",
    });
    expect(mocks.values.customDocProps.globalValue).toEqual({ owner: "Alice" });
    await migrateDocPropsSettings();
    expect(mocks.values.docProps).toEqual({
      globalValue: {
        Status: { type: "text", default: "beta" },
        owner: { type: "text", default: "Alice", validValues: [] },
      },
      workspaceValue: { Platforms: { type: "text", default: "Web" } },
    });
  });

  it("reports built-in name conflicts without changing settings", async () => {
    mocks.values = { customDocProps: { workspaceValue: { Status: "custom" } } };
    await expect(migrateDocPropsSettings()).rejects.toThrow(
      '"Status" is a built-in property',
    );
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("migrates allowed values and creates defaults for orphaned options", async () => {
    mocks.values = {
      customDocProps: { globalValue: { owner: "Alice" } },
      customDocPropOptions: {
        globalValue: { owner: ["Alice", "Bob"], priority: ["High", "Low"] },
      },
      docStatuses: { globalValue: ["alpha", "review"] },
      platforms: { workspaceValue: ["Both", "Web"] },
    };

    await migrateDocPropsSettings();

    expect(mocks.values.docProps.globalValue).toEqual({
      owner: { type: "text", default: "Alice", validValues: ["Alice", "Bob"] },
      priority: { type: "text", default: "High", validValues: ["High", "Low"] },
      Status: { validValues: ["alpha", "review"] },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({
      Platforms: { validValues: ["Both", "Web"] },
    });
    expect(mocks.values.customDocPropOptions.globalValue).toBeUndefined();
  });

  it.each(["status", " COMPONENTTYPE ", "author", "WhereUsed"])(
    "rejects reserved custom name %s before writing",
    async (name) => {
      mocks.values = { customDocProps: { globalValue: { [name]: "value" } } };
      await expect(migrateDocPropsSettings()).rejects.toThrow(
        "built-in property",
      );
      expect(mocks.update).not.toHaveBeenCalled();
    },
  );

  it("rejects an invalid global value even if a workspace override is valid", async () => {
    mocks.values = {
      defaultDocProps: {
        globalValue: { Status: "invalid" },
        workspaceValue: { Status: "alpha" },
      },
    };
    await expect(migrateDocPropsSettings()).rejects.toThrow(
      'Invalid default value for "Status"',
    );
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("validates inherited root defaults when migrating partial scoped fields", async () => {
    mocks.values = {
      defaultDocProps: { globalValue: { Status: "alpha" } },
      docProps: {
        globalValue: {
          count: {
            type: "number",
            default: 1,
            validValues: [1, 4],
            rootDefaults: { src: 4 },
          },
        },
        workspaceValue: {
          count: { validValues: [1, 3], rootDefaults: { other: 3 } },
        },
      },
    };
    await expect(migrateDocPropsSettings()).rejects.toThrow(
      'source root "src"',
    );
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("preserves precedence when cleanup fails and the migration is retried", async () => {
    mocks.values = {
      defaultDocProps: { workspaceValue: { shared: "workspace default" } },
      customDocProps: { globalValue: { shared: "global custom" } },
    };
    const update = mocks.update.getMockImplementation()!;
    mocks.update.mockImplementation(
      async (key: string, value: unknown, target: number) => {
        if (key === "defaultDocProps" && value === undefined)
          throw new Error("Cleanup failed");
        return update(key, value, target);
      },
    );

    await expect(migrateDocPropsSettings()).rejects.toThrow("Cleanup failed");
    expect(mocks.values.customDocProps.globalValue).toEqual({
      shared: "global custom",
    });
    mocks.update.mockImplementation(update);
    await migrateDocPropsSettings();
    expect(mocks.values.docProps.globalValue).toEqual({
      shared: { type: "text", default: "global custom", validValues: [] },
    });
    expect(mocks.values.docProps.workspaceValue).toEqual({});
  });
});
