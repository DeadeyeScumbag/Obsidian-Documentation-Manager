import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  files: new Map<string, string>(),
  frameworks: ["nextjs"] as string[],
  fileFrameworks: [] as string[],
}));
vi.mock("node:fs/promises", () => ({
  default: {
    readFile: async (file: string) => {
      const text = state.files.get(file);
      if (text === undefined) throw new Error(`Missing ${file}`);
      return text;
    },
  },
}));
vi.mock("../src/config", () => ({
  projectRoot: "/project",
  sourceRootNames: ["src"],
  ROOT_FRAMEWORKS: {},
  FRAMEWORK_DEFINITIONS: {},
}));
vi.mock("../src/config/frameworks", () => ({
  detectRootFrameworks: async () => state.frameworks,
  detectFileFrameworks: async () => state.fileFrameworks,
}));

import { inferComponentType } from "../src/fileSync/tsParsing/componentInference";

describe("component inference", () => {
  const allowed = [
    "generic",
    "hook",
    "reactComponent",
    "nextPage",
    "nextLayout",
    "nextBoundary",
    "nextRouteHandler",
  ];
  beforeEach(() => {
    state.files.clear();
    state.frameworks = ["nextjs"];
    state.fileFrameworks = [];
  });

  it.each([
    ["src/app/page.tsx", "nextPage"],
    ["src/app/settings/layout.tsx", "nextLayout"],
    ["src/app/api/items/route.ts", "nextRouteHandler"],
    ["src/app/error.tsx", "nextBoundary"],
    ["src/pages/api/items.ts", "nextRouteHandler"],
    ["src/pages/account.tsx", "nextPage"],
  ])("recognizes Next.js conventions for %s", async (file, expected) => {
    state.files.set(`/project/${file}`, "export default function Example() {}");
    expect(await inferComponentType(file, allowed)).toBe(expected);
    state.frameworks = ["react"];
    expect(await inferComponentType(file, allowed)).toBeUndefined();
  });

  it("recognizes a single exported hook, not comments or unexported functions", async () => {
    state.files.set(
      "/project/src/useData.ts",
      "export function useData() { return 1; }",
    );
    expect(await inferComponentType("src/useData.ts", allowed)).toBe("hook");
    state.files.set(
      "/project/src/useData.ts",
      "// export function useData() {}\nfunction useData() {}",
    );
    expect(await inferComponentType("src/useData.ts", allowed)).toBeUndefined();
    state.files.set(
      "/project/src/useData.ts",
      "export const useOne = () => 1, useTwo = () => 2;",
    );
    expect(await inferComponentType("src/useData.ts", allowed)).toBeUndefined();
    state.files.set("/project/src/useData.ts", "export function useData() {}");
    state.frameworks = [];
    expect(await inferComponentType("src/useData.ts", allowed)).toBeUndefined();
  });

  it("recognizes a single exported web component with JSX, but not ambiguous native code", async () => {
    state.files.set(
      "/project/src/Widget.tsx",
      "export const Widget = () => <div />;",
    );
    state.frameworks = ["react"];
    expect(await inferComponentType("src/Widget.tsx", allowed)).toBe(
      "reactComponent",
    );
    state.frameworks = ["react", "react-native"];
    expect(await inferComponentType("src/Widget.tsx", allowed)).toBeUndefined();
    state.frameworks = ["react"];
    state.fileFrameworks = ["react-native"];
    expect(await inferComponentType("src/Widget.tsx", allowed)).toBeUndefined();
    state.fileFrameworks = [];
    state.frameworks = ["react"];
    state.files.set(
      "/project/src/Widget.tsx",
      "export const Widget = () => <div />; export function useData() {}",
    );
    expect(await inferComponentType("src/Widget.tsx", allowed)).toBeUndefined();
  });

  it("recognizes the filename-matching component when a file also exports JSX helpers", async () => {
    state.frameworks = ["react"];
    state.files.set(
      "/project/src/CompletionSummary.tsx",
      `
      export function CompletionTaskList() { return <div />; }
      export function CompletionSummary() { return <section><CompletionTaskList /></section>; }
    `,
    );
    expect(await inferComponentType("src/CompletionSummary.tsx", allowed)).toBe(
      "reactComponent",
    );
    expect(
      await inferComponentType("src/CompletionSummary.tsx", ["generic"]),
    ).toBeUndefined();
    state.frameworks = ["react-native"];
    expect(
      await inferComponentType("src/CompletionSummary.tsx", allowed),
    ).toBeUndefined();
    state.frameworks = ["react"];
    state.files.set(
      "/project/src/CompletionSummary.tsx",
      `
      export function First() { return <div />; }
      export function Second() { return <div />; }
    `,
    );
    expect(
      await inferComponentType("src/CompletionSummary.tsx", allowed),
    ).toBeUndefined();
    state.files.set(
      "/project/src/CompletionSummary.tsx",
      `
      export function CompletionSummary() { return <div />; }
      export function useCompletion() {}
    `,
    );
    expect(
      await inferComponentType("src/CompletionSummary.tsx", allowed),
    ).toBeUndefined();
  });
  it("does not select unavailable or disallowed templates", async () => {
    state.files.set(
      "/project/src/useData.ts",
      "export const useData = () => 1;",
    );
    expect(
      await inferComponentType("src/useData.ts", ["generic"]),
    ).toBeUndefined();
  });

  it("does not mistake unrelated folders for Next.js routers", async () => {
    state.files.set(
      "/project/src/components/pages/example.tsx",
      "export default function Example() {}",
    );
    expect(
      await inferComponentType("src/components/pages/example.tsx", allowed),
    ).toBeUndefined();
  });
});
