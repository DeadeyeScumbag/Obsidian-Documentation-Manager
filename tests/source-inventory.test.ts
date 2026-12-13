import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ stat: vi.fn() }));
vi.mock("node:fs/promises", () => ({ default: { stat: mocks.stat } }));
vi.mock("../src/config", () => ({}));
vi.mock("../src/fileSync/paths", () => ({
  isInsideRoot: (root: string, target: string) => {
    const relative = path.relative(root, target);
    return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
  },
}));

import { SourceInventoryCache } from "../src/fileSync/fileWatchers/sourceInventory";
import {
  getDashboardCacheRefreshMs,
  getDashboardMarkdownCacheBytes,
} from "../src/config/dashboardCache";

afterEach(() => {
  vi.restoreAllMocks();
  mocks.stat.mockReset();
});

it("reuses known sources, rescans structural changes and respects the configured interval", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1000);
  const cache = new SourceInventoryCache();
  const roots = ["/workspace/src"];
  const scan = vi.fn().mockResolvedValue(["/workspace/src/a.ts"]);
  const interval = getDashboardCacheRefreshMs(300);
  mocks.stat.mockResolvedValue({ isFile: () => true });

  await cache.load(roots, "sources", interval, scan);
  cache.invalidate("/workspace/src/a.ts");
  await cache.load(roots, "sources", interval, scan);
  now.mockReturnValue(1000 + interval - 1);
  await cache.load(roots, "sources", interval, scan);
  expect(scan).toHaveBeenCalledOnce();

  now.mockReturnValue(1000 + interval);
  await cache.load(roots, "sources", interval, scan);
  expect(scan).toHaveBeenCalledTimes(2);
  cache.invalidate("/workspace/src/new.ts");
  await cache.load(roots, "sources", interval, scan);
  expect(scan).toHaveBeenCalledTimes(3);

  cache.invalidate("/workspace/src/a.ts");
  mocks.stat.mockRejectedValueOnce(Object.assign(new Error("Missing"), { code: "ENOENT" }));
  await cache.load(roots, "sources", interval, scan);
  expect(scan).toHaveBeenCalledTimes(4);
  await cache.load(roots, "sources", interval, scan, true);
  expect(scan).toHaveBeenCalledTimes(5);
});

it("checks changed source files concurrently", async () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(1000);
  const cache = new SourceInventoryCache();
  const scan = vi.fn().mockResolvedValue([
    "/workspace/src/a.ts",
    "/workspace/src/b.ts",
  ]);
  await cache.load(["/workspace/src"], "sources", 30000, scan);
  cache.invalidate("/workspace/src/a.ts");
  cache.invalidate("/workspace/src/b.ts");
  const pending: Array<(value: { isFile: () => boolean }) => void> = [];
  mocks.stat.mockImplementation(() => new Promise((resolve) => { pending.push(resolve); }));
  const load = cache.load(["/workspace/src"], "sources", 30000, scan);
  await vi.waitFor(() => expect(pending).toHaveLength(2));
  pending.forEach((resolve) => resolve({ isFile: () => true }));
  await expect(load).resolves.toEqual(["/workspace/src/a.ts", "/workspace/src/b.ts"]);
  expect(scan).toHaveBeenCalledOnce();
  now.mockRestore();
});

it("does not cache a scan invalidated while it was running", async () => {
  const cache = new SourceInventoryCache();
  let release!: (files: string[]) => void;
  const scan = vi.fn()
    .mockImplementationOnce(() => new Promise<string[]>((resolve) => { release = resolve; }))
    .mockResolvedValue(["/workspace/src/new.ts"]);
  const old = cache.load(["/workspace/src"], "sources", 30000, scan);
  cache.invalidate("/workspace/src/new.ts");
  expect(await cache.load(["/workspace/src"], "sources", 30000, scan))
    .toEqual(["/workspace/src/new.ts"]);
  release(["/workspace/src/old.ts"]);
  await old;
  expect(await cache.load(["/workspace/src"], "sources", 30000, scan))
    .toEqual(["/workspace/src/new.ts"]);
  expect(scan).toHaveBeenCalledTimes(2);
});

it("reports validation errors and does not cache aborted scans", async () => {
  const cache = new SourceInventoryCache();
  const roots = ["/workspace/src"];
  const scan = vi.fn().mockResolvedValue(["/workspace/src/a.ts"]);
  await cache.load(roots, "sources", 30000, scan);
  cache.invalidate("/workspace/src/a.ts");
  mocks.stat.mockRejectedValueOnce(new Error("Access denied"));
  await expect(cache.load(roots, "sources", 30000, scan)).rejects.toThrow("Access denied");

  const controller = new AbortController();
  let release!: (files: string[]) => void;
  scan.mockImplementationOnce(() => new Promise<string[]>((resolve) => { release = resolve; }));
  const pending = cache.load(roots, "new", 30000, scan, false, controller.signal);
  controller.abort();
  release(["/workspace/src/a.ts"]);
  await expect(pending).rejects.toThrow();
  await cache.load(roots, "new", 30000, scan);
  expect(scan).toHaveBeenCalledTimes(3);
});

it.each([0, -1, 1.5, "30", Infinity])("rejects an invalid refresh interval: %s", (value) => {
  expect(() => getDashboardCacheRefreshMs(value)).toThrow("positive whole number of seconds");
});

it("accepts the configured maximum interval and rejects larger values", () => {
  const manifest = require("../package.json") as {
    contributes: { configuration: Array<{ properties: Record<string, { maximum: number }> }> };
  };
  const setting = manifest.contributes.configuration
    .map((group) => group.properties["source-doc-watcher.dashboardCacheRefreshSeconds"])
    .find(Boolean);
  if (!setting) throw new Error("Dashboard cache setting is missing");
  expect(getDashboardCacheRefreshMs(setting.maximum)).toBe(setting.maximum * 1000);
  expect(() => getDashboardCacheRefreshMs(setting.maximum + 1)).toThrow();
});

it("validates the Markdown memory limit and its configured maximum", () => {
  const manifest = require("../package.json") as {
    contributes: { configuration: Array<{ properties: Record<string, { default: number; maximum: number }> }> };
  };
  const setting = manifest.contributes.configuration
    .map((group) => group.properties["source-doc-watcher.dashboardMarkdownCacheMiB"])
    .find(Boolean);
  if (!setting) throw new Error("Markdown cache setting is missing");
  expect(setting.default).toBe(256);
  expect(getDashboardMarkdownCacheBytes(0)).toBe(0);
  expect(getDashboardMarkdownCacheBytes(256)).toBe(256 * 1024 * 1024);
  expect(getDashboardMarkdownCacheBytes(setting.maximum)).toBe(setting.maximum * 1024 * 1024);
  for (const value of [-1, 1.5, "256", Infinity, setting.maximum + 1])
    expect(() => getDashboardMarkdownCacheBytes(value)).toThrow("non-negative whole number of MiB");
});
