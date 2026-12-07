import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { minimatch } from "minimatch";
import { describe, expect, it } from "vitest";

const patterns = readFileSync(join(__dirname, "../.vscodeignore"), "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"));

function isIncluded(file: string): boolean {
  const matches = (pattern: string) => minimatch(file, pattern, { dot: true });
  return !patterns.some((pattern) => !pattern.startsWith("!") && matches(pattern)) ||
    patterns.some((pattern) => pattern.startsWith("!") && matches(pattern.slice(1)));
}

describe("VSIX dependency packaging", () => {
  it("includes the default template assets", () => {
    const templates = readdirSync(join(__dirname, "../templates"));
    expect(templates).toContain("generic.md");
    for (const template of templates) {
      expect(isIncluded(`templates/${template}`)).toBe(true);
    }
  });

  it("excludes bundled webview dependencies but preserves their licenses", () => {
    for (const [name, entry] of [
      ["css-tree", "cjs/index.cjs"],
      ["mdn-data", "css/properties.json"],
      ["source-map-js", "source-map.js"],
      ["react", "cjs/react.production.js"],
      ["react-dom", "cjs/react-dom-client.production.js"],
      ["scheduler", "cjs/scheduler.production.js"],
    ]) {
      expect(isIncluded(`node_modules/${name}/${entry}`)).toBe(false);
      expect(isIncluded(`node_modules/${name}/LICENSE`)).toBe(true);
    }
  });

  it("retains the external TypeScript runtime and its dependencies", () => {
    for (const file of [
      "node_modules/ts-morph/package.json",
      "node_modules/ts-morph/dist/ts-morph.js",
      "node_modules/@ts-morph/common/dist/ts-morph-common.js",
      "node_modules/code-block-writer/script/mod.js",
      "node_modules/minimatch/dist/commonjs/index.js",
      "node_modules/tinyglobby/package.json",
    ]) {
      expect(isIncluded(file)).toBe(true);
    }
  });
});
