import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  entries: new Map<string, { name: string; directory: boolean }[]>(),
}));

function readEntries(directory: string) {
  const entries = state.entries.get(directory);
  if (!entries)
    throw Object.assign(new Error("Missing directory"), { code: "ENOENT" });
  return entries.map(({ name, directory: isDirectory }) => ({
    name,
    isDirectory: () => isDirectory,
    isFile: () => !isDirectory,
  }));
}

vi.mock("node:fs", () => ({ readdirSync: readEntries }));
vi.mock("node:fs/promises", () => ({
  default: { readdir: async (directory: string) => readEntries(directory) },
}));

import {
  scanTemplateFiles,
  scanTemplateFilesAsync,
} from "../src/fileSync/templateFiles";

describe("template discovery", () => {
  beforeEach(() => {
    state.entries.clear();
    state.entries.set("/templates", [
      { name: "generic.md", directory: false },
      { name: "react", directory: true },
    ]);
    state.entries.set("/templates/react", [
      { name: "component.md", directory: false },
    ]);
  });

  it("finds flat and nested templates by their existing component names", async () => {
    const expected = new Map([
      ["generic", "/templates/generic.md"],
      ["component", "/templates/react/component.md"],
    ]);
    expect(scanTemplateFiles("/templates")).toEqual(expected);
    await expect(scanTemplateFilesAsync("/templates")).resolves.toEqual(
      expected,
    );
  });

  it("rejects ambiguous duplicate names", async () => {
    state.entries
      .get("/templates/react")
      ?.push({ name: "generic.md", directory: false });
    expect(() => scanTemplateFiles("/templates")).toThrow(
      'Duplicate template "generic"',
    );
    await expect(scanTemplateFilesAsync("/templates")).rejects.toThrow(
      'Duplicate template "generic"',
    );
  });

  it("excludes fragments from component names but includes them when scanning assets", async () => {
    state.entries
      .get("/templates")
      ?.push({ name: "_fragments", directory: true });
    state.entries.set("/templates/_fragments", [
      { name: "universal.md", directory: false },
    ]);
    expect(scanTemplateFiles("/templates").has("universal")).toBe(false);
    expect((await scanTemplateFilesAsync("/templates")).has("universal")).toBe(
      false,
    );
    expect(
      (await scanTemplateFilesAsync("/templates", true)).get(
        "_fragments/universal",
      ),
    ).toBe("/templates/_fragments/universal.md");
  });
});
