import { beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  executeCommand: vi.fn(),
  showErrorMessage: vi.fn(),
}));

vi.mock("vscode", () => ({
  commands: { executeCommand: mocks.executeCommand },
  window: { showErrorMessage: mocks.showErrorMessage },
}));

import { DashboardSaveCoordinator } from "../src/views/dashboardSaveCoordinator";

beforeEach(() => {
  vi.resetAllMocks();
  mocks.executeCommand.mockResolvedValue(undefined);
});

it("waits for pending saves in every dashboard session before completing", async () => {
  let finishFirst!: () => void;
  let finishSecond!: () => void;
  const first = new Promise<void>((resolve) => { finishFirst = resolve; });
  const second = new Promise<void>((resolve) => { finishSecond = resolve; });
  const coordinator = new DashboardSaveCoordinator();
  coordinator.createSession(() => first);
  coordinator.createSession(() => second);
  let finished = false;
  const flushing = coordinator.waitForPendingSaves().then(() => { finished = true; });

  finishFirst();
  await vi.waitFor(() => expect(mocks.executeCommand).toHaveBeenCalledTimes(1));
  expect(finished).toBe(false);
  finishSecond();
  await flushing;
  expect(mocks.executeCommand).toHaveBeenCalledTimes(2);
  expect(mocks.executeCommand).toHaveBeenCalledWith(
    "source-doc-watcher.dashboardTabChanged",
    false,
  );
});

it("keeps a disposed session registered until its saves finish", async () => {
  let finish!: () => void;
  const pending = new Promise<void>((resolve) => { finish = resolve; });
  const coordinator = new DashboardSaveCoordinator();
  const session = coordinator.createSession(() => pending);
  session.dispose();
  const flushing = coordinator.waitForPendingSaves();
  expect(mocks.executeCommand).not.toHaveBeenCalled();

  finish();
  await flushing;
  expect(mocks.executeCommand).toHaveBeenCalledTimes(2);
  await coordinator.waitForPendingSaves();
  expect(mocks.executeCommand).toHaveBeenCalledTimes(2);
});

it("recovers a failed tab transition and reports the error", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
  try {
    mocks.executeCommand.mockRejectedValueOnce(new Error("Transition failed"));
    const session = new DashboardSaveCoordinator().createSession(
      () => Promise.resolve(),
    );
    session.setDashboardTab(true);
    await expect(session.tabQueue).rejects.toThrow("Transition failed");
    expect(mocks.showErrorMessage).toHaveBeenCalledWith(
      "Failed to apply pending document property changes: Transition failed",
    );
    session.setDashboardTab(false);
    await session.tabQueue;
    expect(mocks.executeCommand).toHaveBeenLastCalledWith(
      "source-doc-watcher.dashboardTabChanged",
      false,
    );
  } finally {
    log.mockRestore();
  }
});
