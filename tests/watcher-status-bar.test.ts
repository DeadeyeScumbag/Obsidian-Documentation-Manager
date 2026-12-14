import { afterEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  items: new Map<string, {
    text: string; priority: number; color?: { id: string }; tooltip?: string; command?: string;
    show: ReturnType<typeof vi.fn>; dispose: ReturnType<typeof vi.fn>;
  }>(),
  commands: new Map<string, () => Promise<void>>(),
  showErrorMessage: vi.fn(),
}));

vi.mock("vscode", () => ({
  StatusBarAlignment: { Left: 1 },
  ThemeColor: class { constructor(public id: string) {} },
  Disposable: class {
    constructor(private callback: () => void) {}
    dispose() { this.callback(); }
  },
  commands: {
    registerCommand: (id: string, handler: () => Promise<void>) => {
      mocks.commands.set(id, handler);
      return { dispose: () => mocks.commands.delete(id) };
    },
  },
  window: {
    createStatusBarItem: (id: string, _alignment: number, priority: number) => {
      const item = { text: "", priority, show: vi.fn(), dispose: vi.fn() };
      mocks.items.set(id, item);
      return item;
    },
    showErrorMessage: mocks.showErrorMessage,
  },
}));

import { createWatcherStatus } from "../src/views/watcherStatus";

afterEach(() => {
  mocks.items.clear();
  mocks.commands.clear();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it.each(["source", "documentation"] as const)(
  "updates and toggles the %s watcher, including failures",
  async (target) => {
    let status: "starting" | "watching" | "paused" | "error" = "starting";
    let error: string | undefined;
    let notify = () => {};
    const unsubscribe = vi.fn();
    const setPaused = vi.fn(async (paused: boolean) => {
      status = paused ? "paused" : "watching";
      notify();
    });
    const disposable = createWatcherStatus(
      () => ({ status, error }),
      (listener) => { notify = () => listener({ status, error }); return unsubscribe; },
      setPaused,
      target,
    );
    const item = mocks.items.get(`source-doc-watcher.${target}WatcherStatus`)!;
    const shortLabel = target === "source" ? "Src" : "Docs";
    const command = `source-doc-watcher.toggle${target === "source" ? "Source" : "Documentation"}Watcher`;
    expect(item.color?.id).toBe("charts.yellow");
    expect(item.priority).toBeGreaterThan(0);
    expect(item.text).toBe(`$(eye) ${shortLabel}: starting`);
    expect(item.command).toBeUndefined();
    expect(item.show).toHaveBeenCalledOnce();
    status = "watching";
    notify();
    expect(item.color?.id).toBe("charts.green");
    expect(item.text).toBe(`$(eye) ${shortLabel}: watching`);
    expect(item.command).toBe(command);
    await mocks.commands.get(command)!();
    expect(setPaused).toHaveBeenLastCalledWith(true);
    expect(item.color?.id).toBe("charts.yellow");
    expect(item.text).toBe(`$(eye) ${shortLabel}: paused`);
    expect(item.tooltip).toBe(`Resume ${target} watcher`);
    await mocks.commands.get(command)!();
    expect(setPaused).toHaveBeenLastCalledWith(false);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    setPaused.mockRejectedValueOnce(new Error("Cannot pause"));
    await mocks.commands.get(command)!();
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(`Failed to control ${target} watcher: Cannot pause`);
    expect(item.command).toBe(command);
    expect(log).toHaveBeenCalledOnce();
    status = "error";
    error = "Watcher failed";
    notify();
    expect(item.color?.id).toBe("errorForeground");
    expect(item.text).toBe(`$(eye) ${shortLabel}: error`);
    expect(item.tooltip).toBe("Watcher failed");
    expect(item.command).toBeUndefined();
    disposable.dispose();
    expect(unsubscribe).toHaveBeenCalledOnce();
    expect(item.dispose).toHaveBeenCalledOnce();
    expect(mocks.commands.has(command)).toBe(false);
  },
);

it("blocks repeated clicks while a watcher is resuming", async () => {
  let release!: () => void;
  const setPaused = vi.fn(() => new Promise<void>((resolve) => { release = resolve; }));
  const disposable = createWatcherStatus(
    () => ({ status: "paused" }),
    () => () => {},
    setPaused,
    "source",
  );
  const item = mocks.items.get("source-doc-watcher.sourceWatcherStatus")!;
  const action = mocks.commands.get("source-doc-watcher.toggleSourceWatcher")!;
  const pending = action();
  expect(item.command).toBeUndefined();
  await action();
  expect(setPaused).toHaveBeenCalledOnce();
  release();
  await pending;
  expect(item.command).toBe("source-doc-watcher.toggleSourceWatcher");
  disposable.dispose();
});
