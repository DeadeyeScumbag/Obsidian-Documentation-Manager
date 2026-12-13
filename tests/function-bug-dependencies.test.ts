import { describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ root: "/one" }));
vi.mock("../src/config", () => ({ get projectRoot() { return state.root; } }));

import {
  getFunctionBugDependents,
  removeFunctionBugDependencies,
  setFunctionBugDependencies,
} from "../src/fileSync/fileParsing/functionBugDependencies";

describe("function bug dependency tracking", () => {
  it("finds transitive callers without looping and removes stale callers", () => {
    state.root = "/graph";
    setFunctionBugDependencies("a.ts", ["b.ts"]);
    setFunctionBugDependencies("b.ts", ["c.ts"]);
    setFunctionBugDependencies("c.ts", ["a.ts"]);
    expect(getFunctionBugDependents(["c.ts"])).toEqual(["b.ts", "a.ts"]);
    removeFunctionBugDependencies(["b.ts"]);
    expect(getFunctionBugDependents(["c.ts"])).toEqual([]);
  });

  it("does not share dependency information between workspaces", () => {
    state.root = "/first";
    setFunctionBugDependencies("a.ts", ["b.ts"]);
    state.root = "/second";
    expect(getFunctionBugDependents(["b.ts"])).toEqual([]);
  });
});
