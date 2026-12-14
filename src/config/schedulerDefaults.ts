import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { randomBytes, randomFillSync } from "node:crypto";
import type * as vscode from "vscode";

const STORAGE_KEY = "schedulerDefaults.v1";
const SAMPLE_BYTES = 1024 * 1024;
const SAMPLE_COUNT = 3;

export interface SchedulerDefaults {
  hashStreamChunkSize: number;
  retryDelayMs: number;
  baseRetryDelayMs: number;
  writeStabilityMs: number;
  writePollIntervalMs: number;
  renameMarkDurationMs: number;
  cleanupDebounceMs: number;
}

let machineDefaults: SchedulerDefaults | undefined;

/**
 * Checks whether stored scheduler defaults contain positive integer values.
 * @param value The stored value to validate.
 * @returns Whether the value is a valid scheduler defaults object.
 */
function isSchedulerDefaults(value: unknown): value is SchedulerDefaults {
  if (!value || typeof value !== "object") return false;
  return [
    "hashStreamChunkSize",
    "retryDelayMs",
    "baseRetryDelayMs",
    "writeStabilityMs",
    "writePollIntervalMs",
    "renameMarkDurationMs",
    "cleanupDebounceMs",
  ].every((key) => {
    const number = (value as Record<string, unknown>)[key];
    return (
      typeof number === "number" && Number.isSafeInteger(number) && number > 0
    );
  });
}

/**
 * Measures the slowest sample write and read in a workspace.
 * @param root The workspace directory for the temporary benchmark file.
 * @returns The slowest measured duration in milliseconds.
 */
async function benchmarkWorkspace(root: string): Promise<number> {
  const filePath = path.join(
    root,
    `.odm-benchmark-${randomBytes(16).toString("hex")}`,
  );
  const file = await fs.open(filePath, "wx");
  try {
    const sample = Buffer.alloc(SAMPLE_BYTES);
    let slowest = 0;
    for (let i = 0; i < SAMPLE_COUNT; i++) {
      randomFillSync(sample);
      const start = performance.now();
      let written = 0;
      while (written < sample.length) {
        const result = await file.write(
          sample,
          written,
          sample.length - written,
          written,
        );
        if (!result.bytesWritten)
          throw new Error("Unable to write the benchmark sample.");
        written += result.bytesWritten;
      }
      await file.sync();
      await fs.readFile(filePath);
      slowest = Math.max(slowest, performance.now() - start);
    }
    return slowest;
  } finally {
    try {
      await file.close();
    } finally {
      await fs.unlink(filePath);
    }
  }
}

/**
 * Calculates scheduler defaults from measured latency and available memory.
 * @param durationMs The measured filesystem duration in milliseconds.
 * @param memoryBytes The machine's total memory in bytes.
 * @returns The calculated scheduler defaults.
 */
function defaultsForHardware(
  durationMs: number,
  memoryBytes: number,
): SchedulerDefaults {
  const latency = Math.min(5000, Math.max(1, Math.ceil(durationMs)));
  const chunkLimit = memoryBytes < 4 * 1024 ** 3 ? 64 * 1024 : 256 * 1024;
  const chunk = Math.max(
    16 * 1024,
    Math.min(chunkLimit, SAMPLE_BYTES / latency),
  );
  const hashStreamChunkSize = 2 ** Math.floor(Math.log2(chunk));
  const retryDelayMs = Math.max(100, latency * 2);
  const writePollIntervalMs = Math.max(100, latency);
  const writeStabilityMs = Math.max(500, writePollIntervalMs * 5);
  return {
    hashStreamChunkSize,
    retryDelayMs,
    baseRetryDelayMs: Math.max(200, retryDelayMs * 2),
    writeStabilityMs,
    writePollIntervalMs,
    renameMarkDurationMs: Math.max(1500, writeStabilityMs * 3),
    cleanupDebounceMs: Math.max(1000, writeStabilityMs * 2),
  };
}

/**
 * Loads stored scheduler defaults or measures them if none are valid.
 * @param storage The storage containing measured defaults.
 * @param root The workspace root to benchmark when necessary.
 * @returns A promise that resolves once defaults are initialized.
 * @environment vscode
 */
export async function initializeSchedulerDefaults(
  storage: vscode.Memento,
  root: string,
): Promise<void> {
  const stored = storage.get<unknown>(STORAGE_KEY);
  if (isSchedulerDefaults(stored)) {
    machineDefaults = stored;
    return;
  }
  machineDefaults = undefined;
  await reanalyzeSchedulerDefaults(storage, root);
}

/**
 * Benchmarks the workspace and stores new scheduler defaults.
 * @param storage The storage for the measured defaults.
 * @param root The workspace root to benchmark.
 * @returns The measured scheduler defaults.
 * @environment Needs review. Observed imports: `node:os`.
 */
export async function reanalyzeSchedulerDefaults(
  storage: vscode.Memento,
  root: string,
): Promise<SchedulerDefaults> {
  const measured = defaultsForHardware(
    await benchmarkWorkspace(root),
    os.totalmem(),
  );
  await storage.update(STORAGE_KEY, measured);
  machineDefaults = measured;
  return measured;
}

/**
 * Checks whether a setting is explicitly configured at any supported scope.
 * @param settings The workspace configuration.
 * @param key The setting key.
 * @returns Whether an explicit value exists.
 */
function hasExplicitValue(
  settings: vscode.WorkspaceConfiguration,
  key: string,
): boolean {
  const inspected = settings.inspect<number>(key);
  return (
    !!inspected &&
    [
      inspected.globalValue,
      inspected.workspaceValue,
      inspected.workspaceFolderValue,
      inspected.globalLanguageValue,
      inspected.workspaceLanguageValue,
      inspected.workspaceFolderLanguageValue,
    ].some((value) => value !== undefined)
  );
}

/**
 * Replaces explicitly configured scheduler values with analyzed defaults.
 * @param settings The scheduler configuration to update.
 * @param target The configuration scope to update.
 * @param defaults The analyzed values to apply.
 * @returns A promise that resolves after the overrides are updated.
 * @environment vscode
 */
export async function applyAnalyzedSchedulerOverrides(
  settings: vscode.WorkspaceConfiguration,
  target: vscode.ConfigurationTarget,
  defaults: SchedulerDefaults,
): Promise<void> {
  for (const [key, value] of Object.entries(defaults)) {
    if (hasExplicitValue(settings, key)) {
      await settings.update(key, value, target);
    }
  }
}

/**
 * Resolves a scheduler setting using explicit configuration or measured defaults.
 * @param settings The configuration to inspect.
 * @param key The scheduler setting name.
 * @param fallback The value to use if no setting is available.
 * @returns The effective scheduler setting.
 * @environment vscode
 */
export function getSchedulerSetting(
  settings: vscode.WorkspaceConfiguration,
  key: string,
  fallback: number,
): number {
  const machineValue =
    machineDefaults && Object.hasOwn(machineDefaults, key)
      ? machineDefaults[key as keyof SchedulerDefaults]
      : undefined;
  if (machineValue === undefined) return settings.get<number>(key, fallback);
  if (hasExplicitValue(settings, key)) {
    return settings.get<number>(key, fallback);
  }
  return machineValue;
}
