import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  files: new Map<string, string>(),
  reads: [] as string[],
  version: undefined as number | undefined,
}));
vi.mock("vscode", () => ({
  workspace: {
    getConfiguration: () => ({
      get: (key: string, fallback: unknown) =>
        key === "sourceRoots" ? ["src", "src/mobile"] : fallback,
    }),
  },
}));
vi.mock("../src/config", () => ({
  getActiveWorkspaceFolder: () => ({ uri: { fsPath: "/workspace" } }),
}));
vi.mock("node:fs/promises", () => ({
  default: {
    readFile: async (file: string) => {
      state.reads.push(file);
      const content = state.files.get(file);
      if (content === undefined)
        throw Object.assign(new Error(`Missing ${file}`), { code: "ENOENT" });
      return content;
    },
    stat: async (file: string) => {
      const content = state.files.get(file);
      if (content === undefined)
        throw Object.assign(new Error(`Missing ${file}`), { code: "ENOENT" });
      const version =
        state.version ??
        [...content].reduce(
          (sum, character, index) =>
            sum + character.charCodeAt(0) * (index + 1),
          0,
        );
      return {
        mtimeMs: version,
        ctimeMs: version,
        size: content.length,
        ino: 1,
        dev: 1,
      };
    },
  },
}));

import {
  detectFileFrameworks,
  getFrameworkDefinitions,
  getFrameworkManifestPaths,
  invalidateFrameworkManifest,
} from "../src/config/frameworks";
import { getDetectedRootFrameworks } from "../src/views/dashboardSettings";

describe("framework detection", () => {
  const definitions = getFrameworkDefinitions({
    custom: {
      dependencies: ["custom-framework"],
      imports: ["custom-framework"],
    },
  });
  const detect = (
    file: string,
    overrides: Record<string, string> = {},
    template?: string,
  ) =>
    detectFileFrameworks(
      file,
      "/workspace",
      ["src", "src/mobile"],
      overrides,
      definitions,
      template,
    );

  beforeEach(() => {
    state.files.clear();
    state.reads.length = 0;
    state.version = undefined;
    invalidateFrameworkManifest("/workspace/package.json");
    invalidateFrameworkManifest("/workspace/src/mobile/package.json");
    state.files.set(
      "/workspace/package.json",
      JSON.stringify({ dependencies: { next: "1", react: "1" } }),
    );
  });

  it("uses imports from the file and also includes the template framework", async () => {
    state.files.set(
      "/workspace/src/mobile/component.tsx",
      [
        'import React from "react";',
        'import { View } from "react-native";',
        'const dynamic = import("custom-framework/client");',
      ].join("\n"),
    );
    expect(
      await detect(
        "src/mobile/component.tsx",
        { "src/mobile": "nextjs" },
        "nextjs",
      ),
    ).toEqual(["react", "react-native", "custom", "nextjs"]);
  });

  it("uses the template, then the most specific root override, then the manifest", async () => {
    state.files.set(
      "/workspace/src/mobile/component.ts",
      "// import 'react-native';",
    );
    const overrides = { src: "react", "src/mobile": "react-native" };
    expect(
      await detect("src/mobile/component.ts", overrides, "nextjs"),
    ).toEqual(["nextjs"]);
    expect(await detect("src/mobile/component.ts", overrides)).toEqual([
      "react-native",
    ]);
    expect(await detect("src/mobile/component.ts")).toEqual(["nextjs"]);
    state.files.set(
      "/workspace/src/mobile/package.json",
      JSON.stringify({ dependencies: { "custom-framework": "1" } }),
    );
    expect(await detect("src/mobile/component.ts")).toEqual(["custom"]);
  });

  it("does not select an arbitrary framework for an ambiguous manifest", async () => {
    state.files.set(
      "/workspace/src/component.ts",
      "export const component = true;",
    );
    state.files.set(
      "/workspace/package.json",
      JSON.stringify({ dependencies: { next: "1", "react-native": "1" } }),
    );
    expect(await detect("src/component.ts")).toEqual([]);
  });

  it("re-evaluates framework imports when source content changes", async () => {
    state.files.set(
      "/workspace/src/component.ts",
      'export { useState } from "react";',
    );
    expect(await detect("src/component.ts")).toEqual(["react"]);
    state.files.set(
      "/workspace/src/component.ts",
      'const native = require("react-native");',
    );
    expect(await detect("src/component.ts")).toEqual(["react-native"]);
  });

  it("reports all detected dependencies per root and surfaces manifest errors", async () => {
    state.files.set(
      "/workspace/src/mobile/package.json",
      JSON.stringify({ dependencies: { "react-native": "1" } }),
    );
    expect(await getDetectedRootFrameworks()).toEqual({
      src: { frameworks: ["react", "nextjs"] },
      "src/mobile": { frameworks: ["react-native"] },
    });
    state.files.set("/workspace/src/mobile/package.json", "{");
    const result = await getDetectedRootFrameworks();
    expect(result.src).toEqual({ frameworks: ["react", "nextjs"] });
    expect(result["src/mobile"].error).toBeTruthy();
  });

  it("reuses unchanged manifests and refreshes changed or newly created ones", async () => {
    state.files.set(
      "/workspace/src/mobile/component.ts",
      "export const component = true;",
    );
    expect(await detect("src/mobile/component.ts")).toEqual(["nextjs"]);
    expect(await detect("src/mobile/component.ts")).toEqual(["nextjs"]);
    expect(
      state.reads.filter((file) => file === "/workspace/package.json"),
    ).toHaveLength(1);

    state.files.set(
      "/workspace/src/mobile/package.json",
      JSON.stringify({ dependencies: { "custom-framework": "1" } }),
    );
    expect(await detect("src/mobile/component.ts")).toEqual(["custom"]);
    expect(await detect("src/mobile/component.ts")).toEqual(["custom"]);
    expect(
      state.reads.filter(
        (file) => file === "/workspace/src/mobile/package.json",
      ),
    ).toHaveLength(1);
    state.files.delete("/workspace/src/mobile/package.json");
    state.files.set(
      "/workspace/package.json",
      JSON.stringify({ dependencies: { "react-native": "1" } }),
    );
    expect(await detect("src/mobile/component.ts")).toEqual(["react-native"]);
  });

  it("reloads an invalidated manifest even when its metadata is unchanged", async () => {
    state.version = 1;
    state.files.set(
      "/workspace/src/component.ts",
      "export const component = true;",
    );
    state.files.set(
      "/workspace/package.json",
      JSON.stringify({ dependencies: { react: "1" } }),
    );
    expect(await detect("src/component.ts")).toEqual(["react"]);
    state.files.set(
      "/workspace/package.json",
      JSON.stringify({ dependencies: { other: "1" } }),
    );
    invalidateFrameworkManifest("/workspace/package.json");
    expect(await detect("src/component.ts")).toEqual([]);
    expect(
      state.reads.filter((file) => file === "/workspace/package.json"),
    ).toHaveLength(2);
  });

  it("validates definitions and restricts manifest candidates to the workspace", () => {
    expect(() =>
      getFrameworkDefinitions({ "../bad": { imports: [], dependencies: [] } }),
    ).toThrow();
    expect(() =>
      getFrameworkDefinitions({ custom: { imports: [] } }),
    ).toThrow();
    expect(
      getFrameworkManifestPaths("/workspace", [
        "/workspace/apps/web/src",
        "/outside",
      ]),
    ).toEqual([
      "/workspace/apps/web/src/package.json",
      "/workspace/apps/web/package.json",
      "/workspace/apps/package.json",
      "/workspace/package.json",
    ]);
  });
});
