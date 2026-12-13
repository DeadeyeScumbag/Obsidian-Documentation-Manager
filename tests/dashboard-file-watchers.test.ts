import { expect, it, vi } from "vitest";
import * as vscode from "vscode";

const mocks = vi.hoisted(() => ({ createWatcher: vi.fn() }));

vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  RelativePattern: class {
    constructor(public base: string, public pattern: string) {}
  },
  workspace: { createFileSystemWatcher: mocks.createWatcher },
}));
vi.mock("../src/config/sourceEntries", () => ({
  isSourceEntryRoot: (root: string) => root === "/project/extension.ts",
}));

import { DashboardFileWatchers } from "../src/views/dashboardFileWatchers";

function setupWatchers() {
  const created: {
    pattern: { base: string; pattern: string };
    handlers: Partial<Record<"create" | "change" | "delete", (uri: vscode.Uri) => void>>;
    dispose: ReturnType<typeof vi.fn>;
  }[] = [];
  mocks.createWatcher.mockReset().mockImplementation((pattern) => {
    const item: (typeof created)[number] = {
      pattern,
      handlers: {},
      dispose: vi.fn(),
    };
    created.push(item);
    return {
      onDidCreate: (handler: (uri: vscode.Uri) => void) => { item.handlers.create = handler; },
      onDidChange: (handler: (uri: vscode.Uri) => void) => { item.handlers.change = handler; },
      onDidDelete: (handler: (uri: vscode.Uri) => void) => { item.handlers.delete = handler; },
      dispose: item.dispose,
    };
  });
  return created;
}

it("replaces the vault watcher only when roots change and preserves event semantics", () => {
  const created = setupWatchers();
  const watchers = new DashboardFileWatchers();
  const invalidate = vi.fn();
  expect(watchers.updateDoc("/docs", "/vault", invalidate)).toBe(true);
  expect(watchers.updateDoc("/docs", "/vault", invalidate)).toBe(false);
  expect(created).toHaveLength(1);
  expect(created[0].pattern).toEqual({ base: "/vault", pattern: "**/*" });

  const markdown = vscode.Uri.file("/vault/guide.MD");
  const image = vscode.Uri.file("/vault/image.png");
  created[0].handlers.create?.(markdown);
  created[0].handlers.change?.(markdown);
  created[0].handlers.change?.(image);
  created[0].handlers.delete?.(image);
  expect(invalidate.mock.calls).toEqual([
    [markdown], [markdown, true, true], [image, true, false], [image],
  ]);
  expect(watchers.updateDoc("/docs", "/new-vault", invalidate)).toBe(true);
  expect(created[0].dispose).toHaveBeenCalledOnce();
  expect(watchers.healthRoot).toBe("/new-vault");
  watchers.disposeDoc();
  expect(created[1].dispose).toHaveBeenCalledOnce();
});

it("watches source entry files and directories and disposes replaced watchers", () => {
  const created = setupWatchers();
  const watchers = new DashboardFileWatchers();
  const invalidate = vi.fn();
  watchers.updateSources(() => ["/project/src", "/project/extension.ts"], invalidate);
  expect(created.map((item) => item.pattern)).toEqual([
    { base: "/project/src", pattern: "**/*" },
    { base: "/project", pattern: "extension.ts" },
  ]);
  const source = vscode.Uri.file("/project/extension.ts");
  created[1].handlers.change?.(source);
  expect(invalidate).toHaveBeenCalledWith(source);

  watchers.updateSources(() => ["/project/other"], invalidate);
  expect(created[0].dispose).toHaveBeenCalledOnce();
  expect(created[1].dispose).toHaveBeenCalledOnce();
  watchers.disposeSources();
  expect(created[2].dispose).toHaveBeenCalledOnce();
});

it("watches manifest changes and replaces and disposes those watchers", () => {
  const created = setupWatchers();
  const watchers = new DashboardFileWatchers();
  const invalidate = vi.fn();
  watchers.updateManifests(["/project/package.json", "/project/src/package.json"], invalidate);
  expect(created.map((item) => item.pattern)).toEqual([
    { base: "/project", pattern: "package.json" },
    { base: "/project/src", pattern: "package.json" },
  ]);
  created[0].handlers.create?.(vscode.Uri.file("/project/package.json"));
  created[0].handlers.change?.(vscode.Uri.file("/project/package.json"));
  created[0].handlers.delete?.(vscode.Uri.file("/project/package.json"));
  expect(invalidate).toHaveBeenCalledTimes(3);
  watchers.updateManifests([], invalidate);
  expect(created[0].dispose).toHaveBeenCalledOnce();
  expect(created[1].dispose).toHaveBeenCalledOnce();
});
