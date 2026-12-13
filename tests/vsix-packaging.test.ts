import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { minimatch } from "minimatch";
import { describe, expect, it, vi } from "vitest";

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
  it("runs the packaging script with tracing enabled", () => {
    const manifest = JSON.parse(readFileSync(join(__dirname, "../package.json"), "utf8")) as {
      scripts: Record<string, string>;
    };
    const script = manifest.scripts["package:vsix:trace"];
    expect(script.startsWith('node -e "')).toBe(true);
    expect(script.endsWith('"')).toBe(true);
    const env: Record<string, string> = {};
    const execSync = vi.fn();
    runInNewContext(script.slice('node -e "'.length, -1), {
      process: { env },
      require: (module: string) => {
        expect(module).toBe("node:child_process");
        return { execSync };
      },
    });
    expect(env.NODE_OPTIONS).toBe("--trace-deprecation");
    expect(execSync).toHaveBeenCalledWith("npm run package:vsix", { stdio: "inherit" });
  });

  it("includes the default template assets", () => {
    const root = join(__dirname, "../templates");
    const files = readdirSync(root, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile());
    expect(files.some((entry) => entry.name === "generic.md")).toBe(true);
    for (const entry of files) {
      const relative = `${entry.parentPath.slice(root.length + 1)}/${entry.name}`.replace(/^\//, "");
      expect(isIncluded(`templates/${relative}`)).toBe(true);
    }
  });

  it("omits project files and packaged archives while retaining extension runtime assets", () => {
    for (const file of [
      "docs/src/commands/startupSync.md",
      "docs/templates/generic.md",
      "meta.json",
      "Obsidian Documentation Manager.code-workspace",
      "dist/obsidian-doc-manager-0.1.0.vsix",
      "dist/archive/older.vsix",
      "dist/extension.js.map",
    ]) {
      expect(isIncluded(file), file).toBe(false);
    }
    for (const file of [
      "dist/extension.js",
      "dist/webview/activityPanel.js",
      "dist/webview/activityPanel.css",
      "media/source-docs.svg",
    ]) {
      expect(isIncluded(file), file).toBe(true);
    }
  });

  it("excludes bundled webview dependencies but preserves their licenses", () => {
    for (const [name, entry] of [
      ["css-tree", "cjs/index.cjs"],
      ["mdn-data", "css/properties.json"],
      ["source-map-js", "source-map.js"],
      ["highlight.js", "lib/core.js"],
      ["react", "cjs/react.production.js"],
      ["react-dom", "cjs/react-dom-client.production.js"],
      ["scheduler", "cjs/scheduler.production.js"],
    ]) {
      expect(isIncluded(`node_modules/${name}/${entry}`)).toBe(false);
      expect(isIncluded(`node_modules/${name}/LICENSE`)).toBe(true);
    }
  });

  it("excludes bundled editor dependencies but preserves their licenses and notices", () => {
    for (const [name, license] of [
      ["@tiptap/core", "LICENSE.md"],
      ["@tiptap/pm", "LICENSE"],
      ["@floating-ui/dom", "LICENSE"],
      ["@types/react", "LICENSE"],
      ["@types/react-dom", "LICENSE"],
      ["@types/use-sync-external-store", "LICENSE"],
      ["csstype", "LICENSE"],
      ["fast-equals", "LICENSE"],
      ["linkifyjs", "LICENSE"],
      ["marked", "LICENSE.md"],
      ["orderedmap", "LICENSE"],
      ["prosemirror-view", "LICENSE"],
      ["rope-sequence", "LICENSE"],
      ["use-sync-external-store", "LICENSE"],
      ["w3c-keyname", "LICENSE"],
    ]) {
      expect(isIncluded(`node_modules/${name}/package.json`), name).toBe(false);
      expect(isIncluded(`node_modules/${name}/${license}`), name).toBe(true);
    }
    expect(isIncluded("node_modules/@tiptap/pm/THIRD_PARTY_LICENSES.md")).toBe(true);
  });

  it("excludes bundled Markdown parsers and their dependencies but preserves licenses", () => {
    for (const [name, license] of [
      ["markdown-it", "LICENSE"],
      ["argparse", "LICENSE"],
      ["entities", "LICENSE"],
      ["linkify-it", "LICENSE"],
      ["uc.micro", "LICENSE.txt"],
      ["mdurl", "LICENSE"],
      ["punycode.js", "LICENSE-MIT.txt"],
      ["micromark", "license"],
      ["micromark-core-commonmark", "license"],
      ["micromark-extension-gfm-table", "license"],
      ["micromark-extension-math", "license"],
      ["micromark-factory-space", "license"],
      ["micromark-util-character", "license"],
      ["decode-named-character-reference", "license"],
      ["character-entities", "license"],
      ["devlop", "license"],
      ["dequal", "license"],
      ["katex", "LICENSE"],
      ["commander", "LICENSE"],
      ["debug", "LICENSE"],
      ["ms", "license.md"],
      ["parse5", "LICENSE"],
    ]) {
      expect(isIncluded(`node_modules/${name}/package.json`)).toBe(false);
      expect(isIncluded(`node_modules/${name}/${license}`)).toBe(true);
    }
    expect(isIncluded("node_modules/katex/fonts/KaTeX_Main-Regular.woff2")).toBe(false);
    expect(isIncluded("node_modules/markdown-it/node_modules/entities/LICENSE")).toBe(true);
  });

  it("retains the external TypeScript runtime and its dependencies", () => {
    const manifest = JSON.parse(readFileSync(join(__dirname, "../package.json"), "utf8")) as {
      scripts: Record<string, string>;
    };
    for (const script of ["bundle", "bundle:dev", "bundle:analyze"]) {
      expect(manifest.scripts[script]).toContain("--external:ts-morph");
    }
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

  it("retains all packages required by the external TypeScript runtime", () => {
    const lock = JSON.parse(readFileSync(join(__dirname, "../package-lock.json"), "utf8")) as {
      packages: Record<string, { dependencies?: Record<string, string> }>;
    };
    const pending = ["ts-morph"];
    const seen = new Set<string>();
    while (pending.length) {
      const name = pending.pop()!;
      if (seen.has(name)) continue;
      seen.add(name);
      const entry = lock.packages[`node_modules/${name}`];
      expect(entry, `Missing locked runtime package ${name}`).toBeDefined();
      expect(isIncluded(`node_modules/${name}/package.json`), name).toBe(true);
      expect(isIncluded(`node_modules/${name}/index.js`), name).toBe(true);
      pending.push(...Object.keys(entry.dependencies ?? {}));
    }
  });
});
