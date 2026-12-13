import type { Stats } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  queue: vi.fn(),
  showError: vi.fn(),
}));

vi.mock("../src/config", () => ({ BASE_RETRY_DELAY_MS: 100, MAX_RETRIES: 2 }));
vi.mock("../src/fileSync/scheduling", () => ({ queueFileEvent: mocks.queue }));
vi.mock("../src/fileSync/errorHandling", () => ({ isMissingFileError: () => false }));
vi.mock("../src/fileSync/fileSystem", async () => {
  const { FileKeptChangingError } = await import("../src/fileSync/fileSystem/errors");
  return { FileKeptChangingError };
});
vi.mock("vscode", () => ({ window: { showErrorMessage: mocks.showError } }));

import { handleEventError } from "../src/fileSync/errorHandling/handlers";
import { SourceChangedError } from "../src/fileSync/fileSystem/errors";

describe("source change retries", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("retries a source change with the original event options", () => {
    vi.useFakeTimers();
    const stats = {} as Stats;
    handleEventError(new SourceChangedError("/dependency.ts"), "caller.ts", stats, true, 0, true);
    vi.advanceTimersByTime(100);
    expect(mocks.queue).toHaveBeenCalledWith("caller.ts", stats, true, 1, true);
    expect(mocks.showError).not.toHaveBeenCalled();
  });

  it("reports a source that keeps changing after retries", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      handleEventError(new SourceChangedError("/dependency.ts"), "caller.ts", {} as Stats, false, 2);
      expect(mocks.showError).toHaveBeenCalledWith(
        "Failed to sync caller.ts: The source changed during sync: /dependency.ts",
      );
    } finally {
      log.mockRestore();
    }
  });
});
