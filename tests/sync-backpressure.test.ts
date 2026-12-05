import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  files: Array.from({ length: 130 }, (_, index) => `/workspace/src/${index}.ts`),
  queueFileEvent: vi.fn(),
}));

vi.mock("../src/config", () => ({
  docRoot: "/workspace/docs",
  projectRoot: "/workspace",
  srcRoots: ["/workspace/src"],
}));

vi.mock("../src/fileSync/fileSystem", () => ({
  fsStat: async () => ({ isFile: () => true }),
  readFile: vi.fn(),
}));

vi.mock("../src/fileSync/paths", () => ({
  getRelPath: (_root: string, filePath: string) => filePath,
  isInsideRoot: () => true,
  repExt: (filePath: string, extension: string) => filePath + extension,
  resInRoot: async (_root: string, filePath: string) => filePath,
}));

vi.mock("../src/fileSync/indexing", () => ({
  clearKnownHashes: vi.fn(),
  deleteKnownHash: vi.fn(),
}));

vi.mock("../src/fileSync/scheduling", () => ({
  initialize: async () => undefined,
  queueFileEvent: mocks.queueFileEvent,
}));

vi.mock("../src/fileSync/markdown", () => ({
  readComponentTypeMarker: vi.fn(),
}));

vi.mock("../src/fileSync/fileWatchers", () => ({
  collectWatchedFiles: async () => mocks.files,
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));

import { syncAllDocumentation } from "../src/commands/docSync";

describe("syncAllDocumentation backpressure", () => {
  beforeEach(() => {
    mocks.queueFileEvent.mockReset();
  });

  it("waits after 64 outstanding events before scanning more files", async () => {
    let releaseFirst!: () => void;
    mocks.queueFileEvent.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          releaseFirst = resolve;
        }),
    );
    mocks.queueFileEvent.mockResolvedValue(undefined);

    const sync = syncAllDocumentation();
    await vi.waitFor(() =>
      expect(mocks.queueFileEvent).toHaveBeenCalledTimes(64),
    );

    releaseFirst();
    await expect(sync).resolves.toBe(130);
    expect(mocks.queueFileEvent).toHaveBeenCalledTimes(130);
  });
});
