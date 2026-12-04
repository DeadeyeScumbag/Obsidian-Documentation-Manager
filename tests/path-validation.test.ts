import { describe, expect, it, vi } from "vitest";
import { join } from "node:path";

vi.mock("@Paths", () => ({
  pathSep: process.platform === "win32" ? "\\" : "/",
}));

import { isPathInSubtree } from "../src/fileSync/indexing/validation";

describe("isPathInSubtree", () => {
  const root = join("workspace", "src");

  it("includes the root and its descendants", () => {
    expect(isPathInSubtree(root, root)).toBe(true);
    expect(isPathInSubtree(join(root, "components", "Button.tsx"), root)).toBe(
      true,
    );
  });

  it("does not include a sibling with a matching path prefix", () => {
    expect(isPathInSubtree(join("workspace", "src-old", "file.ts"), root)).toBe(
      false,
    );
  });
});
