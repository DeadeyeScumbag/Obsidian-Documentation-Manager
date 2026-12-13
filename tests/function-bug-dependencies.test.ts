import { describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ root: "/one" }));
vi.mock("../src/config", () => ({ get projectRoot() { return state.root; } }));

import {
  getFuncBugDependents,
  getFuncBugDependencySnapshot,
  removeFuncBugDependencies,
  restoreFuncBugDependencies,
  setFuncBugDependencies,
} from "../src/fileSync/fileParsing/functionBugDependencies";

describe("function bug dependency tracking", () => {
  it("finds transitive callers without looping and removes stale callers", () => {
    state.root = "/graph";
    setFuncBugDependencies("a.ts", ["b.ts"]);
    setFuncBugDependencies("b.ts", ["c.ts"]);
    setFuncBugDependencies("c.ts", ["a.ts"]);
    expect(getFuncBugDependents(["c.ts"])).toEqual(["b.ts", "a.ts"]);
    removeFuncBugDependencies(["b.ts"]);
    expect(getFuncBugDependents(["c.ts"])).toEqual([]);
  });

  it("does not share dependency information between workspaces", () => {
    state.root = "/first";
    setFuncBugDependencies("a.ts", ["b.ts"]);
    state.root = "/second";
    expect(getFuncBugDependents(["b.ts"])).toEqual([]);
  });

  it("updates reverse edges when dependencies change while preserving caller order", () => {
    state.root = "/updates";
    setFuncBugDependencies("a.ts", ["old.ts"]);
    setFuncBugDependencies("b.ts", ["target.ts"]);
    setFuncBugDependencies("a.ts", ["target.ts", "target.ts"]);
    expect(getFuncBugDependents(["old.ts"])).toEqual([]);
    expect(getFuncBugDependents(["target.ts"])).toEqual(["a.ts", "b.ts"]);
    removeFuncBugDependencies(["a.ts"]);
    expect(getFuncBugDependents(["target.ts"])).toEqual(["b.ts"]);
    setFuncBugDependencies("a.ts", ["target.ts"]);
    expect(getFuncBugDependents(["target.ts"])).toEqual(["b.ts", "a.ts"]);
  });

  it("returns fresh cached caller order after repeated edge changes", () => {
    state.root = "/cache";
    setFuncBugDependencies("first.ts", ["target.ts"]);
    expect(getFuncBugDependents(["target.ts"])).toEqual(["first.ts"]);
    setFuncBugDependencies("second.ts", ["target.ts"]);
    expect(getFuncBugDependents(["target.ts"])).toEqual(["first.ts", "second.ts"]);
    removeFuncBugDependencies(["first.ts"]);
    expect(getFuncBugDependents(["target.ts"])).toEqual(["second.ts"]);
  });

  it("restores reverse edges and retains callers of a removed dependency", () => {
    state.root = "/restore";
    restoreFuncBugDependencies([
      ["caller.ts", ["removed.ts"]],
      ["removed.ts", ["leaf.ts"]],
    ]);
    removeFuncBugDependencies(["removed.ts"]);
    expect(getFuncBugDependents(["removed.ts"])).toEqual(["caller.ts"]);
    expect(getFuncBugDependents(["leaf.ts"])).toEqual([]);
    const snapshot = getFuncBugDependencySnapshot();
    restoreFuncBugDependencies(snapshot);
    expect(getFuncBugDependents(["removed.ts"])).toEqual(["caller.ts"]);
    restoreFuncBugDependencies([]);
    expect(getFuncBugDependents(["removed.ts"])).toEqual([]);
  });
});
