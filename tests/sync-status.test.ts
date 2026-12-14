import { expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  item: { name: "", text: "", tooltip: "", accessibilityInformation: undefined as { label: string } | undefined, show: vi.fn(), dispose: vi.fn() },
  createStatusBarItem: vi.fn(),
}));

vi.mock("vscode", () => ({
  StatusBarAlignment: { Left: 1 },
  window: { createStatusBarItem: mocks.createStatusBarItem },
  Disposable: class {
    constructor(private callback: () => void) {}
    dispose() { this.callback(); }
  },
}));

import { createSyncStatus } from "../src/views/syncStatus";

it("updates the window status for queued, active, and completed syncs", () => {
  mocks.createStatusBarItem.mockReturnValue(mocks.item);
  let pending = 0;
  let current: string | undefined;
  let notify = () => {};
  const unsubscribe = vi.fn();
  const status = createSyncStatus({
    getPendingFileEventCount: () => pending,
    getCurrentFileEvent: () => current,
    onDidChangeFileEvents: (listener) => { notify = listener; return unsubscribe; },
  });
  expect(mocks.createStatusBarItem).toHaveBeenCalledWith("source-doc-watcher.syncStatus", 1, 0);
  expect(mocks.item.text).toBe("Pending syncs (0)");
  expect(mocks.item.show).toHaveBeenCalledOnce();
  pending = 2;
  notify();
  expect(mocks.item.text).toBe("$(sync) Pending syncs (2)");
  current = "src/current.ts";
  notify();
  expect(mocks.item.text).toBe("$(sync~spin) Pending syncs (3): src/current.ts");
  expect(mocks.item.tooltip).toBe("Currently syncing: src/current.ts");
  expect(mocks.item.accessibilityInformation?.label).toBe("Pending syncs (3), currently syncing src/current.ts");
  pending = 0;
  current = undefined;
  notify();
  expect(mocks.item.text).toBe("Pending syncs (0)");
  expect(mocks.item.tooltip).toBe("Pending syncs (0)");
  status.dispose();
  expect(unsubscribe).toHaveBeenCalledOnce();
  expect(mocks.item.dispose).toHaveBeenCalledOnce();
});
