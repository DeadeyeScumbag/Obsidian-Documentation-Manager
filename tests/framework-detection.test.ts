import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ files: new Map<string, string>() }));
vi.mock("node:fs/promises", () => ({
  default: {
    readFile: async (file: string) => {
      const content = state.files.get(file);
      if (content === undefined) throw Object.assign(new Error(`Missing ${file}`), { code: "ENOENT" });
      return content;
    },
  },
}));

import { detectFileFrameworks, getFrameworkDefinitions, getFrameworkManifestPaths } from "../src/config/frameworks";

describe("framework detection", () => {
  const definitions = getFrameworkDefinitions({
    custom: { dependencies: ["custom-framework"], imports: ["custom-framework"] },
  });
  const detect = (file: string, overrides: Record<string, string> = {}, template?: string) =>
    detectFileFrameworks(file, "/workspace", ["src", "src/mobile"], overrides, definitions, template);

  beforeEach(() => {
    state.files.clear();
    state.files.set("/workspace/package.json", JSON.stringify({ dependencies: { next: "1", react: "1" } }));
  });

  it("uses imports from the file and also includes the template framework", async () => {
    state.files.set("/workspace/src/mobile/component.tsx", [
      'import React from "react";',
      'import { View } from "react-native";',
      'const dynamic = import("custom-framework/client");',
    ].join("\n"));
    expect(await detect("src/mobile/component.tsx", { "src/mobile": "nextjs" }, "nextjs"))
      .toEqual(["react", "react-native", "custom", "nextjs"]);
  });

  it("uses the template, then the most specific root override, then the manifest", async () => {
    state.files.set("/workspace/src/mobile/component.ts", "// import 'react-native';");
    const overrides = { src: "react", "src/mobile": "react-native" };
    expect(await detect("src/mobile/component.ts", overrides, "nextjs")).toEqual(["nextjs"]);
    expect(await detect("src/mobile/component.ts", overrides)).toEqual(["react-native"]);
    expect(await detect("src/mobile/component.ts")).toEqual(["nextjs"]);
    state.files.set("/workspace/src/mobile/package.json", JSON.stringify({ dependencies: { "custom-framework": "1" } }));
    expect(await detect("src/mobile/component.ts")).toEqual(["custom"]);
  });

  it("does not select an arbitrary framework for an ambiguous manifest", async () => {
    state.files.set("/workspace/src/component.ts", "export const component = true;");
    state.files.set("/workspace/package.json", JSON.stringify({ dependencies: { next: "1", "react-native": "1" } }));
    expect(await detect("src/component.ts")).toEqual([]);
  });

  it("re-evaluates framework imports when source content changes", async () => {
    state.files.set("/workspace/src/component.ts", 'export { useState } from "react";');
    expect(await detect("src/component.ts")).toEqual(["react"]);
    state.files.set("/workspace/src/component.ts", 'const native = require("react-native");');
    expect(await detect("src/component.ts")).toEqual(["react-native"]);
  });

  it("validates definitions and restricts manifest candidates to the workspace", () => {
    expect(() => getFrameworkDefinitions({ "../bad": { imports: [], dependencies: [] } })).toThrow();
    expect(() => getFrameworkDefinitions({ custom: { imports: [] } })).toThrow();
    expect(getFrameworkManifestPaths("/workspace", ["/workspace/apps/web/src", "/outside"]))
      .toEqual(["/workspace/apps/web/src/package.json", "/workspace/apps/web/package.json", "/workspace/apps/package.json", "/workspace/package.json"]);
  });
});
