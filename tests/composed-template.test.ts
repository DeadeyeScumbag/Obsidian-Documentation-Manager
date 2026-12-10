import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const state = vi.hoisted(() => ({ files: new Map<string, string>() }));
vi.mock("../src/fileSync/fileSystem", () => ({
  readFile: async (file: string) => {
    const content = state.files.get(file);
    if (content === undefined) throw new Error(`Missing: ${file}`);
    return content;
  },
}));

import { readComposedTemplate } from "../src/fileSync/markdown/composedTemplate";
import { scanTemplateFiles } from "../src/fileSync/templateFiles";

describe("composed templates", () => {
  it("does not include shared behavior contracts or examples in bundled templates", () => {
    const root = path.resolve(__dirname, "../templates");
    for (const file of scanTemplateFiles(root).values()) {
      expect(readFileSync(file, "utf8")).not.toMatch(/^## Behavior contract\s*$/m);
      expect(readFileSync(file, "utf8")).not.toMatch(/^## Example\s*$/m);
    }
  });

  beforeEach(() => {
    state.files.clear();
    state.files.set(
      "/templates/_fragments/universal.md",
      "## Review\nUniversal",
    );
    for (const framework of ["react", "react-native", "nextjs"]) {
      state.files.set(
        `/templates/_fragments/${framework}.md`,
        `## Framework\n${framework}`,
      );
      state.files.set(
        `/templates/${framework}/component.md`,
        "# To Do\nComponent",
      );
    }
    state.files.set("/templates/generic.md", "# To Do\nGeneric");
  });

  it.each(["react", "react-native", "nextjs"])(
    "composes %s content before its shared and universal checks",
    async (framework) => {
      expect(
        await readComposedTemplate(
          `/templates/${framework}/component.md`,
          "/templates",
          [framework],
        ),
      ).toBe(
        `# To Do\nComponent\n\n## Framework\n${framework}\n\n## Review\nUniversal\n`,
      );
    },
  );

  it("adds only universal checks to framework-neutral templates", async () => {
    expect(
      await readComposedTemplate("/templates/generic.md", "/templates"),
    ).toBe("# To Do\nGeneric\n\n## Review\nUniversal\n");
  });

  it("composes all detected frameworks before universal checks", async () => {
    expect(
      await readComposedTemplate("/templates/generic.md", "/templates", [
        "react",
        "react-native",
      ]),
    ).toBe(
      "# To Do\nGeneric\n\n## Framework\nreact\n\n## Framework\nreact-native\n\n## Review\nUniversal\n",
    );
  });

  it("composes a configured framework fragment", async () => {
    state.files.set(
      "/templates/_fragments/custom.md",
      "## Custom\nCustom checks",
    );
    expect(
      await readComposedTemplate("/templates/generic.md", "/templates", [
        "custom",
      ]),
    ).toContain("## Custom\nCustom checks\n\n## Review\nUniversal");
  });

  it("expands explicitly included checks before framework and universal checks", async () => {
    state.files.set(
      "/templates/react-native/component.md",
      "<!-- odm:include:react-native-list -->\n<!-- odm:include:react-native-animation -->\n# To Do\nComponent",
    );
    state.files.set(
      "/templates/_fragments/react-native-list.md",
      "## List\nList checks",
    );
    state.files.set(
      "/templates/_fragments/react-native-animation.md",
      "## Motion\nMotion checks",
    );
    expect(
      await readComposedTemplate(
        "/templates/react-native/component.md",
        "/templates",
        ["react-native"],
      ),
    ).toBe(
      "# To Do\nComponent\n\n## List\nList checks\n\n## Motion\nMotion checks\n\n## Framework\nreact-native\n\n## Review\nUniversal\n",
    );
  });

  it("rejects invalid, duplicate, or nested includes", async () => {
    state.files.set(
      "/templates/react/component.md",
      "<!-- odm:include:../unsafe -->\nComponent",
    );
    await expect(
      readComposedTemplate("/templates/react/component.md", "/templates"),
    ).rejects.toThrow("Invalid template include");
    state.files.set(
      "/templates/react/component.md",
      "<!-- odm:include:universal -->\nComponent",
    );
    await expect(
      readComposedTemplate("/templates/react/component.md", "/templates"),
    ).rejects.toThrow("Duplicate template include");
    state.files.set(
      "/templates/react/component.md",
      "<!-- odm:include:extra -->\n<!-- odm:include:extra -->\nComponent",
    );
    await expect(
      readComposedTemplate("/templates/react/component.md", "/templates"),
    ).rejects.toThrow("Duplicate template include");
    state.files.set(
      "/templates/react/component.md",
      "<!-- odm:include:extra -->\nComponent",
    );
    state.files.set(
      "/templates/_fragments/extra.md",
      "<!-- odm:include:other -->\nContent",
    );
    await expect(
      readComposedTemplate("/templates/react/component.md", "/templates"),
    ).rejects.toThrow("cannot include other fragments");
  });

  it("uses the component template's line endings and preserves leading indentation", async () => {
    state.files.set(
      "/templates/generic.md",
      "  Indented\r\n\r\n# To Do\r\nComponent\r\n",
    );
    expect(
      await readComposedTemplate("/templates/generic.md", "/templates"),
    ).toBe(
      "  Indented\r\n\r\n# To Do\r\nComponent\r\n\r\n## Review\r\nUniversal\r\n",
    );
  });

  it("reports missing fragments rather than silently omitting checks", async () => {
    state.files.delete("/templates/_fragments/react.md");
    await expect(
      readComposedTemplate("/templates/react/component.md", "/templates", [
        "react",
      ]),
    ).rejects.toThrow("Missing: /templates/_fragments/react.md");
  });

  it("composes every bundled template in order without duplicate checks or category titles", async () => {
    const root = path.resolve(__dirname, "../templates");
    const templates = scanTemplateFiles(root);
    for (const fragment of [
      "react",
      "react-native",
      "nextjs",
      "universal",
      "react-native-list",
      "react-native-animation",
      "react-native-touchable",
    ]) {
      const file = path.join(root, "_fragments", `${fragment}.md`);
      state.files.set(file, readFileSync(file, "utf8"));
    }
    for (const file of templates.values()) {
      const source = readFileSync(file, "utf8").trimEnd();
      const component = source.replace(
        /^(?:<!-- odm:include:[A-Za-z0-9_-]+ -->\r?\n)+/,
        "",
      );
      state.files.set(file, source);
      const framework = path.relative(root, file).split(path.sep)[0];
      const shared = state.files.get(
        path.join(root, "_fragments", `${framework}.md`),
      );
      const universal = state.files
        .get(path.join(root, "_fragments", "universal.md"))!
        .trimEnd();
      const result = await readComposedTemplate(
        file,
        root,
        shared ? [framework] : [],
      );
      expect(result.startsWith(component), file).toBe(true);
      expect(result.endsWith(`${universal}\n`), file).toBe(true);
      if (shared) {
        expect(result.indexOf(shared.trimEnd()), file).toBeGreaterThanOrEqual(
          component.length,
        );
        expect(result.indexOf(shared.trimEnd()), file).toBeLessThan(
          result.lastIndexOf(universal),
        );
      }
      expect(result).not.toMatch(
        /^#{1,6}\s+(Component Specific|Framework Shared|Universal)\s*$/im,
      );
      expect(result).not.toMatch(/^<!-- odm:include:/m);
      const checks = result.split("\n").filter((line) => /^- \[ \]/.test(line));
      expect(new Set(checks).size, file).toBe(checks.length);
    }
  });

  it.each([
    ["touchableHighlight", "supported child and underlay"],
    ["touchableOpacity", "Opacity feedback"],
    ["touchableNativeFeedback", "Android-only support"],
    ["touchableWithoutFeedback", "required responder props"],
  ])(
    "composes shared and specific touchable checks for %s",
    async (name, specific) => {
      for (const directory of ["templates", "docs/templates"]) {
        const root = path.resolve(__dirname, "..", directory);
        const file = path.join(root, "react-native", `${name}.md`);
        for (const fragment of [
          "react-native-touchable",
          "react-native",
          "universal",
        ]) {
          const shared = path.join(root, "_fragments", `${fragment}.md`);
          state.files.set(shared, readFileSync(shared, "utf8"));
        }
        state.files.set(file, readFileSync(file, "utf8"));
        const result = await readComposedTemplate(file, root, ["react-native"]);
        expect(result).toContain(specific);
        expect(result.match(/## Touchable behavior/g)).toHaveLength(1);
        expect(result).toContain(
          "Tests cover enabled and disabled interaction",
        );
        expect(result).not.toContain("<!-- odm:include:");
      }
    },
  );

  it("does not repeat checklist entries between React Native component templates", () => {
    const root = path.resolve(__dirname, "../templates");
    const seen = new Map<string, string>();
    for (const file of scanTemplateFiles(root).values()) {
      if (path.relative(root, file).split(path.sep)[0] !== "react-native")
        continue;
      const checks = new Set(
        readFileSync(file, "utf8")
          .split(/\r?\n/)
          .filter((line) => /^- \[ \]/.test(line)),
      );
      for (const check of checks) {
        expect(seen.get(check), `${check} in ${file}`).toBeUndefined();
        seen.set(check, file);
      }
    }
  });
});
