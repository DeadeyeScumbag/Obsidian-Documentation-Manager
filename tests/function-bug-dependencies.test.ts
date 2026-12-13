import { describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ root: "/one" }));
vi.mock("../src/config", () => ({ get projectRoot() { return state.root; } }));

import {
  getFunctionBugDependents,
  getFunctionBugDependencySnapshot,
  removeFunctionBugDependencies,
  restoreFunctionBugDependencies,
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

  it("updates reverse edges when dependencies change while preserving caller order", () => {
    state.root = "/updates";
    setFunctionBugDependencies("a.ts", ["old.ts"]);
    setFunctionBugDependencies("b.ts", ["target.ts"]);
    setFunctionBugDependencies("a.ts", ["target.ts", "target.ts"]);
    expect(getFunctionBugDependents(["old.ts"])).toEqual([]);
    expect(getFunctionBugDependents(["target.ts"])).toEqual(["a.ts", "b.ts"]);
    removeFunctionBugDependencies(["a.ts"]);
    expect(getFunctionBugDependents(["target.ts"])).toEqual(["b.ts"]);
    setFunctionBugDependencies("a.ts", ["target.ts"]);
    expect(getFunctionBugDependents(["target.ts"])).toEqual(["b.ts", "a.ts"]);
  });

  it("returns fresh cached caller order after repeated edge changes", () => {
    state.root = "/cache";
    setFunctionBugDependencies("first.ts", ["target.ts"]);
    expect(getFunctionBugDependents(["target.ts"])).toEqual(["first.ts"]);
    setFunctionBugDependencies("second.ts", ["target.ts"]);
    expect(getFunctionBugDependents(["target.ts"])).toEqual(["first.ts", "second.ts"]);
    removeFunctionBugDependencies(["first.ts"]);
    expect(getFunctionBugDependents(["target.ts"])).toEqual(["second.ts"]);
  });

  it("restores reverse edges and retains callers of a removed dependency", () => {
    state.root = "/restore";
    restoreFunctionBugDependencies([
      ["caller.ts", ["removed.ts"]],
      ["removed.ts", ["leaf.ts"]],
    ]);
    removeFunctionBugDependencies(["removed.ts"]);
    expect(getFunctionBugDependents(["removed.ts"])).toEqual(["caller.ts"]);
    expect(getFunctionBugDependents(["leaf.ts"])).toEqual([]);
    const snapshot = getFunctionBugDependencySnapshot();
    restoreFunctionBugDependencies(snapshot);
    expect(getFunctionBugDependents(["removed.ts"])).toEqual(["caller.ts"]);
    restoreFunctionBugDependencies([]);
    expect(getFunctionBugDependents(["removed.ts"])).toEqual([]);
  });
});
