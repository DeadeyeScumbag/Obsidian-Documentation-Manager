import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import path from "node:path";
import type * as vscode from "vscode";

const mocks = vi.hoisted(() => {
  const file = {
    write: vi.fn(),
    sync: vi.fn(),
    close: vi.fn(),
  };
  return {
    file,
    fs: {
      open: vi.fn(),
      readFile: vi.fn(),
      unlink: vi.fn(),
    },
    totalmem: vi.fn(),
  };
});

vi.mock("node:fs/promises", () => ({ default: mocks.fs }));
vi.mock("node:os", () => ({ default: { totalmem: mocks.totalmem } }));

import {
  applyAnalyzedSchedulerOverrides,
  getSchedulerSetting,
  initializeSchedulerDefaults,
  reanalyzeSchedulerDefaults,
} from "../src/config/schedulerDefaults";

class Memory implements vscode.Memento {
  private values = new Map<string, unknown>();
  keys(): readonly string[] {
    return [...this.values.keys()];
  }
  get<T>(key: string): T | undefined;
  get<T>(key: string, defaultValue: T): T;
  get<T>(key: string, defaultValue?: T): T | undefined {
    return this.values.has(key) ? (this.values.get(key) as T) : defaultValue;
  }
  async update(key: string, value: unknown): Promise<void> {
    this.values.set(key, value);
  }
}

describe("machine scheduler defaults", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.fs.open.mockResolvedValue(mocks.file);
    mocks.fs.readFile.mockResolvedValue(Buffer.alloc(0));
    mocks.fs.unlink.mockResolvedValue(undefined);
    mocks.file.write.mockImplementation(async (_buffer, _offset, length) => ({
      bytesWritten: length,
    }));
    mocks.file.sync.mockResolvedValue(undefined);
    mocks.file.close.mockResolvedValue(undefined);
    mocks.totalmem.mockReturnValue(8 * 1024 ** 3);
    let time = 0;
    vi.spyOn(performance, "now").mockImplementation(() => {
      const result = time;
      time += 150;
      return result;
    });
  });

  afterEach(() => vi.restoreAllMocks());

  it("benchmarks workspace storage once and reuses the saved machine defaults", async () => {
    const storage = new Memory();
    await initializeSchedulerDefaults(storage, "/workspace");
    const filePath = mocks.fs.open.mock.calls[0][0] as string;
    expect(path.dirname(filePath)).toBe(path.normalize("/workspace"));
    expect(path.basename(filePath)).toMatch(/^\.odm-benchmark-[0-9a-f]{32}$/);
    expect(mocks.fs.open).toHaveBeenCalledWith(filePath, "wx");
    expect(mocks.file.sync).toHaveBeenCalledTimes(3);
    expect(mocks.fs.unlink).toHaveBeenCalledWith(filePath);
    await initializeSchedulerDefaults(storage, "/another-workspace");
    expect(mocks.fs.open).toHaveBeenCalledTimes(1);

    const settings = {
      get: vi.fn().mockReturnValue(100),
      inspect: vi.fn().mockReturnValue({}),
      has: vi.fn(),
      update: vi.fn(),
    } as vscode.WorkspaceConfiguration;
    expect(getSchedulerSetting(settings, "retryDelayMs", 100)).toBe(300);
    expect(getSchedulerSetting(settings, "writeStabilityMs", 500)).toBe(750);
    expect(getSchedulerSetting(settings, "hashStreamChunkSize", 65536)).toBe(
      16384,
    );
  });

  it("preserves explicit user, workspace and language overrides", async () => {
    await initializeSchedulerDefaults(new Memory(), "/workspace");
    const settings = {
      get: vi.fn().mockReturnValue(0),
      inspect: vi.fn(),
      has: vi.fn(),
      update: vi.fn(),
    } as vscode.WorkspaceConfiguration;
    for (const key of [
      "globalValue",
      "workspaceValue",
      "workspaceFolderValue",
      "globalLanguageValue",
      "workspaceLanguageValue",
      "workspaceFolderLanguageValue",
    ]) {
      vi.mocked(settings.inspect).mockReturnValue({
        key: "retryDelayMs",
        [key]: 0,
      });
      expect(getSchedulerSetting(settings, "retryDelayMs", 100)).toBe(0);
    }
    expect(getSchedulerSetting(settings, "maxRetries", 3)).toBe(0);
  });

  it("uses available memory to limit the measured hash chunk size", async () => {
    let time = 0;
    vi.mocked(performance.now).mockImplementation(() => time++);
    const settings = {
      get: vi.fn().mockReturnValue(65536),
      inspect: vi.fn().mockReturnValue({}),
      has: vi.fn(),
      update: vi.fn(),
    } as vscode.WorkspaceConfiguration;
    mocks.totalmem.mockReturnValue(2 * 1024 ** 3);
    await initializeSchedulerDefaults(new Memory(), "/workspace");
    expect(getSchedulerSetting(settings, "hashStreamChunkSize", 65536)).toBe(
      65536,
    );
    mocks.totalmem.mockReturnValue(8 * 1024 ** 3);
    await initializeSchedulerDefaults(new Memory(), "/workspace");
    expect(getSchedulerSetting(settings, "hashStreamChunkSize", 65536)).toBe(
      262144,
    );
  });

  it("cleans up and reports benchmark failures without storing defaults", async () => {
    const storage = new Memory();
    mocks.file.sync.mockRejectedValue(new Error("storage failed"));
    await expect(
      initializeSchedulerDefaults(storage, "/workspace"),
    ).rejects.toThrow("storage failed");
    expect(mocks.file.close).toHaveBeenCalledOnce();
    expect(mocks.fs.unlink).toHaveBeenCalledOnce();
    expect(storage.keys()).toEqual([]);
  });

  it("reruns the benchmark and preserves previous defaults if it fails", async () => {
    const storage = new Memory();
    const settings = {
      get: vi.fn().mockReturnValue(100),
      inspect: vi.fn().mockReturnValue({}),
      has: vi.fn(),
      update: vi.fn(),
    } as vscode.WorkspaceConfiguration;
    await initializeSchedulerDefaults(storage, "/workspace");
    let time = 0;
    vi.mocked(performance.now).mockImplementation(() => {
      const result = time;
      time += 400;
      return result;
    });
    await reanalyzeSchedulerDefaults(storage, "/workspace");
    expect(mocks.fs.open).toHaveBeenCalledTimes(2);
    expect(getSchedulerSetting(settings, "retryDelayMs", 100)).toBe(800);
    mocks.file.sync.mockRejectedValueOnce(new Error("storage failed"));
    await expect(
      reanalyzeSchedulerDefaults(storage, "/workspace"),
    ).rejects.toThrow("storage failed");
    expect(getSchedulerSetting(settings, "retryDelayMs", 100)).toBe(800);
    await initializeSchedulerDefaults(storage, "/workspace");
    expect(mocks.fs.open).toHaveBeenCalledTimes(3);
    expect(getSchedulerSetting(settings, "retryDelayMs", 100)).toBe(800);
  });

  it("replaces explicit values in the active workspace without changing user settings", async () => {
    const storage = new Memory();
    const globalValues: Record<string, number> = { retryDelayMs: 42 };
    const workspaceValues: Record<string, number> = {
      writeStabilityMs: 1200,
      maxRetries: 9,
    };
    const settings = {
      get: vi
        .fn()
        .mockImplementation(
          (key: string, fallback: number) =>
            workspaceValues[key] ?? globalValues[key] ?? fallback,
        ),
      inspect: vi.fn().mockImplementation((key: string) => ({
        globalValue: globalValues[key],
        workspaceValue: workspaceValues[key],
      })),
      update: vi.fn(
        async (
          key: string,
          value: number,
          target: vscode.ConfigurationTarget,
        ) => {
          expect(target).toBe(2);
          workspaceValues[key] = value;
        },
      ),
      has: vi.fn(),
    } as vscode.WorkspaceConfiguration;
    await initializeSchedulerDefaults(storage, "/workspace");
    let time = 0;
    vi.mocked(performance.now).mockImplementation(() => {
      const result = time;
      time += 400;
      return result;
    });
    const defaults = await reanalyzeSchedulerDefaults(storage, "/workspace");
    await applyAnalyzedSchedulerOverrides(settings, 2, defaults);

    expect(settings.update).toHaveBeenCalledTimes(2);
    expect(globalValues.retryDelayMs).toBe(42);
    expect(getSchedulerSetting(settings, "retryDelayMs", 100)).toBe(800);
    expect(getSchedulerSetting(settings, "writeStabilityMs", 500)).toBe(2000);
    expect(getSchedulerSetting(settings, "maxRetries", 3)).toBe(9);
    expect(getSchedulerSetting(settings, "writePollIntervalMs", 100)).toBe(400);
  });

  it("surfaces failures to update an explicit scheduler setting", async () => {
    const storage = new Memory();
    const defaults = await reanalyzeSchedulerDefaults(storage, "/workspace");
    const settings = {
      inspect: vi.fn().mockReturnValue({ workspaceValue: 5 }),
      update: vi.fn().mockRejectedValue(new Error("Cannot update settings")),
      get: vi.fn(),
      has: vi.fn(),
    } as vscode.WorkspaceConfiguration;
    await expect(
      applyAnalyzedSchedulerOverrides(settings, 2, defaults),
    ).rejects.toThrow("Cannot update settings");
  });
});
