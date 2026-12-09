import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  readFile: vi.fn(),
  stat: vi.fn(),
}));
vi.mock("node:fs", () => ({
  readFileSync: mocks.readFile,
  statSync: mocks.stat,
}));

import { getPackageSourceEntries } from "../src/config/sourceEntries";

beforeEach(() => {
  mocks.readFile.mockReset();
  mocks.stat.mockReset().mockImplementation(() => {
    throw Object.assign(new Error("Missing file"), { code: "ENOENT" });
  });
});

describe("workspace package source entries", () => {
  it("finds a root TypeScript counterpart for a compiled package entry", () => {
    mocks.readFile.mockReturnValue(JSON.stringify({ main: "./dist/extension.js" }));
    mocks.stat.mockImplementation((file: string) => {
      if (file === "/workspace/extension.ts") return { isFile: () => true };
      throw Object.assign(new Error("Missing file"), { code: "ENOENT" });
    });
    expect(getPackageSourceEntries("/workspace", [".ts", ".tsx", ".js", ".jsx"])).toEqual(["extension.ts"]);
  });

  it("supports conditional exports, browser, module and bin entries without duplicates", () => {
    mocks.readFile.mockReturnValue(JSON.stringify({
      exports: { ".": { import: "./build/index.js", require: "./build/index.cjs" } },
      browser: "./build/index.js",
      module: "./build/index.js",
      bin: { cli: "./build/cli.js" },
    }));
    mocks.stat.mockImplementation((file: string) => {
      if (["/workspace/index.ts", "/workspace/cli.js"].includes(file)) return { isFile: () => true };
      throw Object.assign(new Error("Missing file"), { code: "ENOENT" });
    });
    expect(getPackageSourceEntries("/workspace", [".ts", ".js"])).toEqual(["index.ts", "cli.js"]);
  });

  it("does not include unrelated root files, external entries, or directories", () => {
    mocks.readFile.mockReturnValue(JSON.stringify({ main: "../external.js" }));
    mocks.stat.mockReturnValue({ isFile: () => false });
    expect(getPackageSourceEntries("/workspace", [".ts"])).toEqual([]);
    expect(mocks.stat).not.toHaveBeenCalledWith("/external.js");
  });

  it("allows missing manifests but reports malformed manifests and read failures", () => {
    mocks.readFile.mockImplementation(() => {
      throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    });
    expect(getPackageSourceEntries("/workspace", [".ts"])).toEqual([]);
    mocks.readFile.mockReturnValue("{ invalid");
    expect(() => getPackageSourceEntries("/workspace", [".ts"])).toThrow("Could not read package entry points");
    mocks.readFile.mockImplementation(() => { throw new Error("Permission denied"); });
    expect(() => getPackageSourceEntries("/workspace", [".ts"])).toThrow("Could not read package entry points");
  });
});
