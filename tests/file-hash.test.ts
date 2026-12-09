import { createHash } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config", () => ({
  HASH_ALGORITHM: "sha256",
}));

import { computeFileHash } from "../src/fileSync/fileWatchers/changeTracking";

describe("computeFileHash", () => {
  it("hashes files across multiple stream chunks", async () => {
    const directory = await mkdtemp(join(tmpdir(), "obsidian-doc-hash-"));
    const filePath = join(directory, "source.ts");
    const content = Buffer.from(
      "source content spanning many chunks".repeat(100),
    );

    try {
      await writeFile(filePath, content);

      const expected = createHash("sha256").update(content).digest("hex");
      await expect(computeFileHash(filePath, 13)).resolves.toBe(expected);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});
