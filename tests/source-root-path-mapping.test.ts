import { describe, expect, it } from "vitest";
import {
  mapSourcePathToDocumentationPath,
  remapSourceRootsForDirectoryRename,
} from "../src/fileSync/paths/docRelative";

describe("mapSourcePathToDocumentationPath", () => {
  it("maps workspace-root entry files alongside directory roots", () => {
    expect(mapSourcePathToDocumentationPath("extension.ts", "/workspace", [
      "/workspace/src", "/workspace/extension.ts",
    ])).toBe("extension.ts");
  });

  it("maps nested conventional roots to their containing project directory", () => {
    expect(
      mapSourcePathToDocumentationPath(
        "admin/src/components/Button.ts",
        "/workspace",
        ["/workspace/admin/src"],
      ),
    ).toBe("admin/components/Button.ts");
  });

  it("preserves top-level source roots and maps nested packages", () => {
    expect(
      mapSourcePathToDocumentationPath("src/index.ts", "/workspace", [
        "/workspace/src",
      ]),
    ).toBe("src/index.ts");
    expect(
      mapSourcePathToDocumentationPath(
        "packages/ui/src/index.ts",
        "/workspace",
        ["/workspace/packages/ui/src"],
      ),
    ).toBe("packages/ui/index.ts");
  });

  it("uses the most specific configured root", () => {
    expect(
      mapSourcePathToDocumentationPath(
        "admin/src/components/Button.ts",
        "/workspace",
        ["/workspace/admin", "/workspace/admin/src"],
      ),
    ).toBe("admin/components/Button.ts");
  });

  it("remaps nested source roots when a parent directory is renamed", () => {
    const sourceRoots = remapSourceRootsForDirectoryRename(
      ["admin/src"],
      "/workspace",
      "/workspace/admin",
      "/workspace/dashboard",
    );

    expect(sourceRoots).toEqual(["dashboard/src"]);
    expect(
      mapSourcePathToDocumentationPath(
        "dashboard/src/components/Button.ts",
        "/workspace",
        ["/workspace/dashboard/src"],
      ),
    ).toBe("dashboard/components/Button.ts");
  });

  it("remaps the source root when the root directory itself is renamed", () => {
    const sourceRoots = remapSourceRootsForDirectoryRename(
      ["admin/src", "mobile/src"],
      "/workspace",
      "/workspace/admin/src",
      "/workspace/admin/source",
    );

    expect(sourceRoots).toEqual(["admin/source", "mobile/src"]);
    expect(
      mapSourcePathToDocumentationPath(
        "admin/source/components/Button.ts",
        "/workspace",
        ["/workspace/admin/source"],
      ),
    ).toBe("admin/components/Button.ts");
  });
});
