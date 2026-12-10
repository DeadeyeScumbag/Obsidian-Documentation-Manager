import { describe, expect, it, vi } from "vitest";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => ({
  values: {} as Record<string, unknown>,
}));

vi.mock("vscode", () => ({
  EventEmitter: class {},
  workspace: {
    workspaceFolders: [{ uri: { fsPath: "/workspace" } }],
    getConfiguration: () => ({
      get: (key: string, fallback: unknown) => mocks.values[key] ?? fallback,
      inspect: (key: string) =>
        key in mocks.values ? { workspaceValue: mocks.values[key] } : undefined,
    }),
  },
  window: { activeTextEditor: undefined },
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  refreshComponentKinds: () => new Set<string>(),
}));

import { getWatcherConfig } from "../src/config/config";
import * as constants from "../src/config/constants";
import { DEFAULT_DOC_PROPERTY_DEFINITIONS } from "../src/config/docProperties";
import { initializeSchedulerDefaults } from "../src/config/schedulerDefaults";

describe("document property configuration", () => {
  it("defaults to per-root indexes and reloads the project-wide option", () => {
    mocks.values = {};
    expect(getWatcherConfig().indexMode).toBe("per-root");
    mocks.values = { indexMode: "project" };
    constants.reloadConstants();
    expect(constants.DOCUMENTATION_INDEX_MODE).toBe("project");
    mocks.values = { indexMode: "invalid" };
    expect(() => getWatcherConfig()).toThrow("Invalid documentation index mode");
  });

  it("defaults to exported functions and reloads the function selection", () => {
    mocks.values = {};
    expect(getWatcherConfig().includeNonExportedFunctions).toBe(false);
    mocks.values = { includeNonExportedFunctions: true };
    constants.reloadConstants();
    expect(constants.INCLUDE_NON_EXPORTED_FUNCTIONS).toBe(true);
    mocks.values = {};
    constants.reloadConstants();
    expect(constants.INCLUDE_NON_EXPORTED_FUNCTIONS).toBe(false);
  });

  it("reads built-in and custom defaults from the combined setting", () => {
    mocks.values = {
      docProps: {
        ...DEFAULT_DOC_PROPERTY_DEFINITIONS,
        Status: { type: "text", default: "beta", validValues: ["beta"] },
        owner: { type: "text", default: "Alice", validValues: [] },
      },
    };

    expect(getWatcherConfig().docProps).toEqual(mocks.values.docProps);
    expect(getWatcherConfig()).not.toHaveProperty("customDocProps");
    expect(getWatcherConfig()).not.toHaveProperty("defaultDocProps");
    expect(getWatcherConfig()).not.toHaveProperty("defaultComponentType");
    constants.reloadConstants();
    expect(constants.DEFAULT_DOC_PROPS.Status).toBe("beta");
    expect(constants.CUSTOM_DOC_PROPS).toEqual({ owner: "Alice" });
  });

  it.each(["status", "author", "WhereUsed"])(
    "rejects reserved property %s",
    (name) => {
      mocks.values = {
        docProps: {
          ...DEFAULT_DOC_PROPERTY_DEFINITIONS,
          [name]: { type: "text", default: "value", validValues: [] },
        },
      };
      expect(() => getWatcherConfig()).toThrow(/reserved|duplicate/);
    },
  );

  it("uses machine defaults only for scheduler settings without explicit values", async () => {
    const stored = {
      retryDelayMs: 300,
      hashStreamChunkSize: 16384,
      baseRetryDelayMs: 600,
      writeStabilityMs: 750,
      writePollIntervalMs: 150,
      renameMarkDurationMs: 2250,
      cleanupDebounceMs: 1500,
    };
    const storage = {
      get: vi.fn().mockReturnValue(stored),
      update: vi.fn(),
      keys: vi.fn(),
    } as vscode.Memento;
    await initializeSchedulerDefaults(storage, "/workspace");
    mocks.values = { retryDelayMs: 42, maxRetries: 7 };
    const config = getWatcherConfig();
    expect(config.retryDelayMs).toBe(42);
    expect(config.hashStreamChunkSize).toBe(16384);
    expect(config.writeStabilityMs).toBe(750);
    expect(config.maxRetries).toBe(7);
    constants.setDetectedSourceConfiguration(
      ["typescript", "javascript"],
      [".ts", ".js"],
      [],
    );
    constants.reloadSchedulerConstants();
    expect(constants.SOURCE_LANGUAGE).toBe("mixed");
    expect(constants.HASH_STREAM_CHUNK_SIZE).toBe(16384);
    expect(constants.RETRY_DELAY_MS).toBe(42);
  });

  it("refreshes document properties without resetting detected source settings", () => {
    mocks.values = {
      includeAuthor: false,
      docProps: {
        ...DEFAULT_DOC_PROPERTY_DEFINITIONS,
        Status: { type: "text", default: "beta", validValues: ["beta"] },
      },
    };
    constants.setDetectedSourceConfiguration(
      ["typescript", "javascript"],
      [".ts", ".js"],
      [],
    );
    constants.reloadDocumentPropertyConstants();
    expect(constants.DEFAULT_DOC_PROPS.Status).toBe("beta");
    expect(constants.INCLUDE_AUTHOR).toBe(false);
    expect(constants.SOURCE_LANGUAGE).toBe("mixed");
    expect([...constants.SOURCE_FILE_EXTENSIONS]).toEqual([".ts", ".js"]);
  });
});
