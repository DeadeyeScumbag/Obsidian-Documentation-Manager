import { expect, it, vi } from "vitest";
import { Project } from "ts-morph";
import fs from "node:fs/promises";

const state = vi.hoisted(() => ({
  markdown: "",
  source: "",
  otherSources: new Map<string, string>(),
  otherDocs: new Map<string, string>(),
  beforeRead: undefined as ((file: string) => Promise<void>) | undefined,
  prompt: false as boolean | undefined,
  tableMD: "",
  created: "",
  cachedProject: undefined as Project | undefined,
  saveBackup: vi.fn().mockResolvedValue(undefined),
  choose: vi.fn(async (_path: string, conflicts: { key: string }[]) =>
    new Set(conflicts.map((conflict) => conflict.key)) as import("../src/fileSync/markdown/templateMerge").ConflictResolution | undefined),
}));
vi.mock("../src/fileSync/markdown/documentBackups", () => ({
  saveDocBackup: state.saveBackup,
}));
vi.mock("vscode", () => ({
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  workspace: { textDocuments: [], getConfiguration: () => ({ get: (_key: string, fallback: boolean) => state.prompt ?? fallback }) },
}));
vi.mock("../src/fileSync/markdown/templateConflictPrompt", () => ({
  chooseTemplateSections: state.choose,
}));
vi.mock("node:fs/promises", () => ({
  default: {
    readFile: vi.fn(async (file: string) => {
      await state.beforeRead?.(file);
      if (file === "/workspace/src/example.ts") return state.source;
      if (state.otherSources.has(file)) return state.otherSources.get(file)!;
      if (state.otherDocs.has(file)) return state.otherDocs.get(file)!;
      if (file.startsWith("/docs/") && file !== "/docs/src/example.md")
        throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return state.markdown;
    }),
    stat: vi.fn(async () => {
      throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    }),
    readdir: vi.fn(async () => []),
  },
}));
vi.mock("../src/config", () => ({
  DOC_BODY_MARKER: "\n<!-- DOC-BODY -->\n",
  FRONT_MATTER_REGEX: /^---\n([\s\S]*?)\n---/,
  PROPS_TABLE_HEADER: { id: "header", content: [] },
  docRoot: "/docs",
  projectRoot: "/workspace",
  templateRoot: "/templates",
  MISSING_PATH_CODES: new Set(["ENOENT"]),
  sourceRootNames: ["src"],
  ROOT_FRAMEWORKS: {},
  FRAMEWORK_DEFINITIONS: {},
  mdCheckboxString: "- [ ]",
  INCLUDE_NON_EXPORTED_FUNCS: false,
  MAX_READ_ATTEMPTS: 3,
  srcRoots: ["/workspace/src"],
}));
vi.mock("../src/config/frameworks", () => ({
  detectFileFrameworks: async () => [],
}));
vi.mock("../src/fileSync/paths", () => ({
  getDocRelativePath: (target: string) => target,
  joinPath: (...parts: string[]) => parts.join("/"),
  repExt: (target: string) => target.replace(/\.ts$/, ".md"),
  resInRoot: async (root: string, target: string) => `${root}/${target}`,
  toPosixPath: (target: string) => target,
}));
vi.mock("../src/fileSync/fileSystem", () => ({
  readFile: vi.fn(async () => "template"),
  updateFile: vi.fn(
    async (_root: string, _path: string, _ext: string, content: string) => {
      state.markdown = content;
    },
  ),
  createMDFile: vi.fn(async (_root: string, _path: string, content: string, verify: () => Promise<void>) => {
    await verify();
    state.created = content;
    return "/docs/src/example.md";
  }),
  resolveComponentTemplatePath: (name: string, root: string) =>
    `${root}/${name}.md`,
}));
vi.mock("../src/fileSync/markdown/composedTemplate", () => ({
  readComposedTemplate: async () => "template",
}));
vi.mock("../src/fileSync/tsParsing", () => ({
  parseFile: () => [],
  getSourceFile: () => {
    if (state.cachedProject)
      return state.cachedProject.getSourceFileOrThrow("/workspace/src/example.ts");
    const project = new Project({ useInMemoryFileSystem: true });
    for (const [file, content] of state.otherSources) project.createSourceFile(file, content);
    return project.createSourceFile("/workspace/src/example.ts", state.source);
  },
}));
vi.mock("../src/fileSync/fileWatchers/validation", () => ({
  isWatchedFile: () => true,
  shouldIgnorePath: () => false,
}));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));
vi.mock("../src/fileSync/markdown", () => ({
  buildInitialDocProps: async () => ({ componentType: "generic" }),
  buildSourceYamlProps: async () => ({ fileName: "example.ts" }),
  getDefaultComponentType: () => "generic",
  extractDocProps: () => ({ componentType: "generic" }),
  resolveComponentKind: (value: string) => value,
  extractExistingPropDescriptions: (md: string) =>
    extractExistingPropDescriptions(md),
  mergePropDescriptions: (...args: Parameters<typeof mergePropDescriptions>) =>
    mergePropDescriptions(...args),
  extractIdBlock: (md: string, id: string) =>
    extractIdBlock(md, id),
  addComponentTypeMarker: (header: string, type: string) =>
    `${header}\n<!-- component-type:${type} -->\n`,
  readComponentTypeMarker: (header: string) =>
    /<!-- component-type:([^\s>]+) -->/.exec(header)?.[1],
  mdHeader: (
    _props: unknown,
    tables:
      | Parameters<typeof renderPropsSection>[0]
      | Parameters<typeof renderPropsSection>[0][],
  ) =>
    "---\n---" +
    (Array.isArray(tables) ? tables : [tables])
      .map(renderPropsSection)
      .join("\n") +
    "\n## Bugs\n---",
  mdHeading: (value: string, level: number) =>
    `\n${"#".repeat(level)} ${value}\n---`,
  mdIDMarker: (id: string, value: string) =>
    `\n<!-- id:${id} -->\n${value}\n<!-- /id:${id} -->`,
  mdCode: (value: string) => value,
  mdTable: () => state.tableMD,
  createLeftCell: (id: string, value: string) => ({ id, value }),
  createCenteredCell: (id: string, value: string) => ({ id, value }),
}));
vi.mock("../src/fileSync/markdown/templateBody", () => ({
  mergeTemplateSections: (body: string) => body,
}));
vi.mock("../src/fileSync/markdown/blocks/yamlHeader", async (importOriginal) => ({
  ...await importOriginal<typeof import("../src/fileSync/markdown/blocks/yamlHeader")>(),
  parseYamlHeader: () => ({}),
}));

import { scaffoldNewDoc, updateDoc } from "../src/fileSync/markdown/crud";
import { addGeneratedBaseline } from "../src/fileSync/markdown/generatedCollisions";
import { FileKeptChangingError } from "../src/fileSync/fileSystem/errors";
import { initializeGitHubBugIssues } from "../src/fileSync/markdown/githubBugIssues";
import { getFuncBugDependencySnapshot, getFuncBugState } from "../src/fileSync/fileParsing/functionBugDependencies";
import { VAULT_READ_BATCH_SIZE } from "../src/fileSync/markdown/vaultReads";
import { extractIdBlock } from "../src/fileSync/markdown/blocks/idBlocks";
import {
  extractExistingPropDescriptions,
  mergePropDescriptions,
  metaToPropTable,
  renderPropsSection,
  getFuncSections,
} from "../src/fileSync/markdown/blocks/propTables";

it("backs up the previous document only when sync changes it", async () => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  state.prompt = false;
  state.saveBackup.mockClear();
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const previous = state.markdown;

  await updateDoc("src/example.ts", [table]);
  expect(state.saveBackup).toHaveBeenCalledWith("/docs/src/example.md", previous);
  state.saveBackup.mockClear();
  await updateDoc("src/example.ts", [table]);
  expect(state.saveBackup).not.toHaveBeenCalled();
});

it.each([true, false])("removes formatted empty function bug headings on repeated syncs with prompting %s", async (prompt) => {
  const tables = ["run", "other"].map((name) =>
    metaToPropTable({ name, arguments: [], return: "void" }));
  const first = renderPropsSection(tables[0]).replace(
    "\n\n\n---\n<br>\n<br>",
    "\n### Bugs\n  \n\t\n--- \n <br>\n<br />",
  );
  const second = renderPropsSection(tables[1]).replace(
    "\n\n\n---\n<br>",
    "\n### Bugs\n\n\n---\n<br>",
  );
  state.prompt = prompt;
  state.source = "export function run() {}\nexport function other() {}";
  state.markdown = addGeneratedBaseline(
    `---\n---${first}\n${second}\n## Bugs\n---\n<!-- component-type:generic -->`,
  ).replace("\n### Bugs\n\n\n---", "\n### Bugs\nManual bug note.\n\n\n---") +
    "\n<!-- DOC-BODY -->\ntemplate";
  try {
    for (let i = 0; i < 2; i++) {
      await updateDoc("src/example.ts", tables);
      const sections = getFuncSections(state.markdown);
      expect(sections.find((section) => section.name === "run")?.content)
        .not.toMatch(/^### Bugs[ \t]*$/m);
      expect(sections.find((section) => section.name === "other")?.content)
        .toContain("Manual bug note.");
    }
  } finally {
    state.source = "";
    state.prompt = false;
  }
});

it.each([true, false])("removes empty bugs from spaced function footers during repeated syncs with prompting %s", async (prompt) => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  const section = renderPropsSection(table).replace(
    "\n\n\n---\n<br>\n<br>",
    "\n### Bugs\n\n---\n\n<br>\n<br>",
  );
  state.prompt = prompt;
  state.source = "export function run() {}";
  state.markdown = addGeneratedBaseline(
    `---\n---${section}\n## Bugs\n---\n<!-- component-type:generic -->`,
  ) + "\n<!-- DOC-BODY -->\ntemplate";
  try {
    for (let i = 0; i < 2; i++) {
      expect(await updateDoc("src/example.ts", [table])).toBe(true);
      expect(getFuncSections(state.markdown).find(({ name }) => name === "run")?.content)
        .not.toMatch(/^### Bugs[ \t]*$/m);
    }
  } finally {
    state.source = "";
    state.prompt = false;
  }
});

it("synchronizes JSDoc bugs while retaining manual notes and removing obsolete entries", async () => {
  state.prompt = false;
  state.source = "/** @bug First bug https://github.com/acme/app/issues/5 */\nconst x = 1;";
  state.markdown = "---\n---\n## Bugs\n---\n<!-- id:bugs -->\nManual bug.\n<!-- /id:bugs -->\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDoc("src/example.ts", []);
    expect(state.markdown).toContain("- [ ] First bug <https://github.com/acme/app/issues/5>");
    expect(state.markdown).toContain("Manual bug.");
    const first = state.markdown;
    await updateDoc("src/example.ts", []);
    expect(state.markdown).toBe(first);
    state.source = "/** @bug Updated bug */\nconst x = 1;";
    await updateDoc("src/example.ts", []);
    expect(state.markdown).toContain("- [ ] Updated bug");
    expect(state.markdown).not.toContain("First bug");
    state.source = "const x = 1;";
    await updateDoc("src/example.ts", []);
    expect(state.markdown).not.toContain("Updated bug");
    expect(state.markdown).toContain("Manual bug.");
  } finally {
    state.source = "";
  }
});

it("shows transitive called bugs in function sections and updates them without disturbing notes", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  state.source = 'import { middle } from "./middle";\n/** @bug Caller issue */\nexport function caller() { middle(); }';
  state.otherSources.set("/workspace/src/middle.ts", 'import { leaf } from "./leaf";\nexport function middle() { leaf(); }');
  state.otherSources.set("/workspace/src/leaf.ts", "/** @bug Leaf issue */\nexport function leaf() {}");
  state.otherDocs.set("/docs/src/middle.md", "# middle\n---\n### Bugs\n");
  state.otherDocs.set("/docs/src/leaf.md", "# leaf\n---\n### Bugs\n");
  state.markdown = "---\n---" + renderPropsSection(table).replace("\n\n\n---\n<br>", "\n### Bugs\nManual function note.\n\n\n---\n<br>") +
    "\n## Bugs\n---\nManual file note.\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = false;
  try {
    vi.mocked(fs.readFile).mockClear();
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toContain("- [ ] Caller issue");
    expect(state.markdown).toContain("- [ ] Leaf issue - [[src/leaf.md#leaf]]");
    expect(state.markdown).toContain("Manual function note.");
    expect(state.markdown).toContain("Manual file note.");
    expect(fs.readFile).not.toHaveBeenCalledWith("/docs/src/middle.md", "utf8");
    expect(fs.readFile).toHaveBeenCalledWith("/docs/src/leaf.md", "utf8");
    const first = state.markdown;
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toBe(first);
    state.otherSources.set("/workspace/src/leaf.ts", "/** @bug Changed issue */\nexport function leaf() {}");
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toContain("- [ ] Changed issue - [[src/leaf.md#leaf]]");
    expect(state.markdown).not.toContain("Leaf issue");
  } finally {
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("reads documentation only for bug origins while tracking all called sources", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  const count = 12;
  state.source = 'import { f0 } from "./f0";\nexport function caller() { f0(); }';
  for (let i = 0; i < count; i++) {
    state.otherSources.set(
      `/workspace/src/f${i}.ts`,
      i + 1 < count
        ? `import { f${i + 1} } from "./f${i + 1}";\nexport function f${i}() { f${i + 1}(); }`
        : `/** @bug Leaf issue */\nexport function f${i}() {}`,
    );
  }
  const leafDoc = `/docs/src/f${count - 1}.md`;
  state.otherDocs.set(leafDoc, `# f${count - 1}\n---\n`);
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = false;
  try {
    vi.mocked(fs.readFile).mockClear();
    await updateDoc("src/example.ts", [table]);
    const dependencyDocs = vi.mocked(fs.readFile).mock.calls
      .map(([file]) => file)
      .filter((file) => typeof file === "string" && /^\/docs\/src\/f\d+\.md$/.test(file));
    expect(new Set(dependencyDocs)).toEqual(new Set([leafDoc]));
    expect(state.markdown).toContain(`[[src/f${count - 1}.md#f${count - 1}]]`);
    const dependencies = getFuncBugDependencySnapshot()
      .find(([file]) => file === "src/example.ts")?.[1];
    expect(dependencies).toHaveLength(count);
  } finally {
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("reads called-bug documents concurrently with a bounded batch", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  const count = VAULT_READ_BATCH_SIZE + 2;
  const imports: string[] = [];
  const calls: string[] = [];
  for (let i = 0; i < count; i++) {
    imports.push(`import { f${i} } from "./f${i}";`);
    calls.push(`f${i}();`);
    state.otherSources.set(`/workspace/src/f${i}.ts`, `/** @bug Issue ${i} */\nexport function f${i}() {}`);
    state.otherDocs.set(`/docs/src/f${i}.md`, `# f${i}\n---\n`);
  }
  state.source = `${imports.join("\n")}\nexport function caller() { ${calls.join(" ")} }`;
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = false;
  let release = () => {};
  const gate = new Promise<void>((resolve) => { release = resolve; });
  let active = 0;
  let peak = 0;
  let started = 0;
  state.beforeRead = async (file) => {
    if (!/^\/docs\/src\/f\d+\.md$/.test(file)) return;
    started++;
    active++;
    peak = Math.max(peak, active);
    try {
      await gate;
    } finally {
      active--;
    }
  };
  const sync = updateDoc("src/example.ts", [table]);
  try {
    await vi.waitFor(() => expect(started).toBe(VAULT_READ_BATCH_SIZE));
    expect(peak).toBe(VAULT_READ_BATCH_SIZE);
    release();
    await sync;
    expect(peak).toBeLessThanOrEqual(VAULT_READ_BATCH_SIZE);
    for (let i = 0; i < count; i++)
      expect(state.markdown).toContain(`[[src/f${i}.md#f${i}]]`);
  } finally {
    release();
    await Promise.allSettled([sync]);
    state.beforeRead = undefined;
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("surfaces called-bug document read failures without writing", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  state.source = 'import { leaf } from "./leaf";\nexport function caller() { leaf(); }';
  state.otherSources.set("/workspace/src/leaf.ts", "/** @bug Leaf issue */\nexport function leaf() {}");
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  state.beforeRead = async (file) => {
    if (file === "/docs/src/leaf.md") throw new Error("Read failed");
  };
  try {
    await expect(updateDoc("src/example.ts", [table])).rejects.toThrow("Read failed");
    expect(state.markdown).toBe(original);
  } finally {
    state.beforeRead = undefined;
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("rejects a changed called-bug document before writing", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  const docPath = "/docs/src/leaf.md";
  state.source = 'import { leaf } from "./leaf";\nexport function caller() { leaf(); }';
  state.otherSources.set("/workspace/src/leaf.ts", "/** @bug Leaf issue */\nexport function leaf() {}");
  state.otherDocs.set(docPath, "# leaf\n---\n");
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  let reads = 0;
  state.beforeRead = async (file) => {
    if (file === docPath && ++reads === 2) state.otherDocs.set(docPath, "Changed");
  };
  try {
    await expect(updateDoc("src/example.ts", [table]))
      .rejects.toThrow(`The called documentation changed during sync: ${docPath}`);
    expect(state.markdown).toBe(original);
  } finally {
    state.beforeRead = undefined;
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("adds a called bug once its target document becomes available", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  state.source = 'import { leaf } from "./leaf";\nexport function caller() { leaf(); }';
  state.otherSources.set("/workspace/src/leaf.ts", "/** @bug Leaf issue */\nexport function leaf() {}");
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = false;
  try {
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).not.toContain("Leaf issue");
    state.otherDocs.set("/docs/src/leaf.md", "# leaf\n---\n### Bugs\n");
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toContain("- [ ] Leaf issue - [[src/leaf.md#leaf]]");
  } finally {
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("links called bugs only when their documentation section is unique", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  state.source = 'import { leaf } from "./leaf";\nexport function caller() { leaf(); }';
  state.otherSources.set("/workspace/src/leaf.ts", "/** @bug Leaf issue */\nexport function leaf() {}");
  state.otherDocs.set("/docs/src/leaf.md", "# leaf\n---\n# leaf\n---\n# leaf\n---\n");
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = false;
  try {
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).not.toContain("Leaf issue");
    state.otherDocs.set("/docs/src/leaf.md", "# leaf\n---\n");
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toContain("- [ ] Leaf issue - [[src/leaf.md#leaf]]");
  } finally {
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("refreshes stale transitive dependency caches before collecting bugs", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  const middlePath = "/workspace/src/middle.ts";
  const leafPath = "/workspace/src/leaf.ts";
  state.source = 'import { middle } from "./middle";\nexport function caller() { middle(); }';
  state.otherSources.set(middlePath, 'import { leaf } from "./leaf";\nexport function middle() { leaf(); }');
  state.otherSources.set(leafPath, "/** @bug Current leaf bug */\nexport function leaf() {}");
  state.otherDocs.set("/docs/src/middle.md", "# middle\n---\n");
  state.otherDocs.set("/docs/src/leaf.md", "# leaf\n---\n");
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const project = new Project({ useInMemoryFileSystem: true });
  project.createSourceFile("/workspace/src/example.ts", state.source);
  project.createSourceFile(middlePath, "export function middle() {}");
  project.createSourceFile(leafPath, "/** @bug Old leaf bug */\nexport function leaf() {}");
  project.getFileSystem().writeFileSync(middlePath, state.otherSources.get(middlePath)!);
  project.getFileSystem().writeFileSync(leafPath, state.otherSources.get(leafPath)!);
  state.cachedProject = project;
  state.prompt = false;
  try {
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toContain("Current leaf bug - [[src/leaf.md#leaf]]");
    expect(state.markdown).not.toContain("Old leaf bug");
  } finally {
    state.cachedProject = undefined;
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
  }
});

it("reports repeatedly changing dependencies without writing stale bug data", async () => {
  const table = metaToPropTable({ name: "caller", arguments: [], return: "void" });
  const leafPath = "/workspace/src/leaf.ts";
  state.source = 'import { leaf } from "./leaf";\nexport function caller() { leaf(); }';
  state.otherSources.set(leafPath, "/** @bug New */\nexport function leaf() {}");
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  const project = new Project({ useInMemoryFileSystem: true });
  project.createSourceFile("/workspace/src/example.ts", state.source);
  project.createSourceFile(leafPath, "/** @bug Old */\nexport function leaf() {}");
  project.getFileSystem().writeFileSync(leafPath, "/** @bug Old */\nexport function leaf() {}");
  state.cachedProject = project;
  try {
    const sync = updateDoc("src/example.ts", [table]);
    await expect(sync).rejects.toThrow(`The source changed during sync: ${leafPath}`);
    await expect(sync).rejects.toBeInstanceOf(FileKeptChangingError);
    expect(state.markdown).toBe(original);
  } finally {
    state.cachedProject = undefined;
    state.source = "";
    state.otherSources.clear();
  }
});

it("adds and removes empty bug sections across repeated synchronization", async () => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  state.source = "export function run() {}";
  state.markdown = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = true;
  state.choose.mockClear();
  try {
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).not.toMatch(/^#{2,3} Bugs$/m);
    const empty = state.markdown;
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toBe(empty);
    state.source = "/** @bug File bug */\nconst value = 1;\n/** @bug Function bug */\nexport function run() {}";
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).toContain("## Bugs\n---");
    expect(state.markdown).toContain("### Bugs\n");
    expect(state.markdown).toContain("File bug");
    expect(state.markdown).toContain("Function bug");
    state.source = "export function run() {}";
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).not.toMatch(/^#{2,3} Bugs$/m);
    await updateDoc("src/example.ts", [table]);
    expect(state.markdown).not.toMatch(/^#{2,3} Bugs$/m);
    expect(state.choose).not.toHaveBeenCalled();
  } finally {
    state.source = "";
    state.prompt = false;
  }
});

it("omits closed GitHub bugs at file, function, and called-function levels without losing manual notes", async () => {
  const url = "https://github.com/acme/app/issues/12";
  const tables = ["run", "leaf"].map((name) =>
    metaToPropTable({ name, arguments: [], return: "void" }));
  state.source = [
    `/** @bug File issue ${url} */`, "const value = 1;",
    "export function run() { leaf(); }",
    `/** @bug Function issue ${url} */`, "export function leaf() {}",
  ].join("\n");
  state.markdown = "---\n---" + tables.map(renderPropsSection).join("\n") +
    "\n## Bugs\n---\nManual file note.\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.markdown = state.markdown.replace("\n\n\n---\n<br>", "\n### Bugs\nManual function note.\n\n\n---\n<br>");
  const initialize = (status: string) => initializeGitHubBugIssues({
    keys: () => [],
    get: vi.fn(() => ({
      issues: [[url, { state: status, checkedAt: Date.now() }]], sources: [],
    })),
    update: vi.fn(async () => {}),
  }, vi.fn(async () => {}));
  let service = initialize("open");
  try {
    await updateDoc("src/example.ts", tables);
    expect(state.markdown).toContain("(GitHub: open)");
    expect(state.markdown).toContain("[[#leaf]]");
    service.dispose();
    service = initialize("closed");
    await updateDoc("src/example.ts", tables);
    expect(state.markdown).not.toContain(url);
    expect(state.markdown).not.toContain("[[#leaf]]");
    expect(state.markdown).toContain("Manual file note.");
    expect(state.markdown).toContain("Manual function note.");
    expect(getFuncSections(state.markdown).find((section) => section.name === "leaf")?.content)
      .not.toMatch(/^### Bugs$/m);
    state.markdown = state.markdown.replace("Manual file note.\n", "").replace("Manual function note.\n", "");
    await updateDoc("src/example.ts", tables);
    expect(state.markdown).not.toMatch(/^#{2,3} Bugs$/m);
    service.dispose();
    service = initialize("open");
    await updateDoc("src/example.ts", tables);
    expect(state.markdown).toContain("(GitHub: open)");
    expect(state.markdown).toContain("[[#leaf]]");
  } finally {
    service.dispose();
    state.source = "";
  }
});

it("changes caller-refresh state only for bugs, calls, or documented function headings", async () => {
  const tables = ["run", "leaf"].map((name) =>
    metaToPropTable({ name, arguments: [], return: "void" }));
  state.source = "export function run() {}\nexport function leaf() {}";
  state.markdown = "---\n---" + tables.map(renderPropsSection).join("\n") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = false;
  try {
    await updateDoc("src/example.ts", tables);
    const original = getFuncBugState("src/example.ts");
    state.source = "/** Description changed */\nexport function run() {}\nexport function leaf() {}";
    await updateDoc("src/example.ts", tables);
    expect(getFuncBugState("src/example.ts")).toBe(original);
    state.source = "export function run() { leaf(); }\nexport function leaf() {}";
    await updateDoc("src/example.ts", tables);
    const called = getFuncBugState("src/example.ts");
    expect(called).not.toBe(original);
    state.source = "/** @bug New issue */\nexport function run() { leaf(); }\nexport function leaf() {}";
    await updateDoc("src/example.ts", tables);
    const bug = getFuncBugState("src/example.ts");
    expect(bug).not.toBe(called);
    await updateDoc("src/example.ts", tables.slice(0, 1));
    expect(getFuncBugState("src/example.ts")).not.toBe(bug);
  } finally {
    state.source = "";
  }
});

it("omits empty bug sections in newly scaffolded documents", async () => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  state.source = "export function run() {}";
  try {
    await scaffoldNewDoc("src/example.ts", [table]);
    expect(state.created).not.toMatch(/^#{2,3} Bugs$/m);
  } finally {
    state.source = "";
    state.created = "";
  }
});

it("does not save bug data when the source changes during collision resolution", async () => {
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });
  state.source = "/** @bug Original */\nfunction run() {}";
  state.markdown = "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  state.prompt = true;
  state.choose.mockReset().mockImplementation(async (_path, conflicts) => {
    state.source = "/** @bug Changed */\nfunction run() {}";
    return new Set(conflicts.map((conflict) => conflict.key));
  });
  try {
    const sync = updateDoc("src/example.ts", [table("Generated")]);
    await expect(sync).rejects.toThrow("The source changed during sync");
    await expect(sync).rejects.toBeInstanceOf(FileKeptChangingError);
    expect(state.markdown).toBe(original);
  } finally {
    state.source = "";
    state.prompt = false;
    state.choose.mockReset().mockImplementation(async (_path, conflicts) =>
      new Set(conflicts.map((conflict) => conflict.key)));
  }
});

it("retries when a called source changes during collision resolution", async () => {
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });
  const leafPath = "/workspace/src/leaf.ts";
  state.source = 'import { leaf } from "./leaf";\nexport function run() { leaf(); }';
  state.otherSources.set(leafPath, "/** @bug Original */\nexport function leaf() {}");
  state.otherDocs.set("/docs/src/leaf.md", "# leaf\n---\n");
  state.markdown = "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  state.prompt = true;
  state.choose.mockReset().mockImplementation(async (_path, conflicts) => {
    state.otherSources.set(leafPath, "/** @bug Changed */\nexport function leaf() {}");
    return new Set(conflicts.map((conflict) => conflict.key));
  });
  try {
    const sync = updateDoc("src/example.ts", [table("Generated")]);
    await expect(sync).rejects.toThrow(`The source changed during sync: ${leafPath}`);
    await expect(sync).rejects.toBeInstanceOf(FileKeptChangingError);
    expect(state.markdown).toBe(original);
  } finally {
    state.source = "";
    state.otherSources.clear();
    state.otherDocs.clear();
    state.prompt = false;
    state.choose.mockReset().mockImplementation(async (_path, conflicts) =>
      new Set(conflicts.map((conflict) => conflict.key)));
  }
});

it("does not write a sync when saving its backup fails", async () => {
  const table = metaToPropTable({ name: "run", arguments: [], return: "void" });
  state.markdown = "---\n---\n<!-- DOC-BODY -->\ntemplate";
  const previous = state.markdown;
  state.saveBackup.mockRejectedValueOnce(new Error("Backup failed."));

  await expect(updateDoc("src/example.ts", [table])).rejects.toThrow("Backup failed.");
  expect(state.markdown).toBe(previous);
});

it.each([
  ["\n", false],
  ["\n", true],
  ["\r\n", false],
  ["\r\n", true],
])("preserves multiline function spacing and manual content with %j line endings and baseline %s", async (ending, hasBaseline) => {
  const table = metaToPropTable({
    name: "mdHeader",
    arguments: [],
    return: "string",
    description: "Renders the documentation header.",
    example: "mdHeader();",
  });
  state.prompt = false;
  const header = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- id:bugs -->\nManual bug.\n<!-- /id:bugs -->\n<!-- component-type:generic -->";
  state.markdown = (hasBaseline ? addGeneratedBaseline(header) : header)
    .replace("# mdHeader\n---", "# mdHeader\n\n---")
    .replace("## Bugs\n---", "## Bugs\n\n---")
    .replace("Renders the documentation header.", "Manual description.")
    .replace(/\n/g, ending) +
    "\n<!-- DOC-BODY -->\ntemplate";

  await updateDoc("src/example.ts", [table]);
  expect(state.markdown).toContain(`# mdHeader${ending}${ending}---`);
  expect(state.markdown).toContain("Manual description.");
  expect(state.markdown).toContain("Manual bug.");
  await updateDoc("src/example.ts", [table]);
  expect(state.markdown).toContain(`# mdHeader${ending}${ending}---`);
  expect(state.markdown).toContain("Manual description.");
  expect(state.markdown).toContain("Manual bug.");
});

it("syncs a whitespace-only function heading change without prompting", async () => {
  const table = metaToPropTable({ name: "mdHeader", arguments: [], return: "string" });
  const header = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->";
  state.markdown = addGeneratedBaseline(header)
    .replace("# mdHeader\n---", "# mdHeader \n \t\n--- ") +
    "\n<!-- DOC-BODY -->\ntemplate";
  state.prompt = true;
  state.choose.mockClear();

  try {
    await updateDoc("src/example.ts", [table]);
    expect(state.choose).not.toHaveBeenCalled();
    expect(state.markdown).toContain("# mdHeader \n \t\n--- ");
  } finally {
    state.prompt = false;
  }
});

it("preserves excluded edits across repeated syncs and restores them when re-enabled", async () => {
  const table = (name: string) =>
    metaToPropTable({
      name,
      arguments: [],
      return: "void",
      example: `${name}();`,
    });
  const exported = table("exported");
  const internal = table("internal");
  state.markdown =
    "---\n---" +
    [exported, internal]
      .map(renderPropsSection)
      .join("\n")
      .replace("internal();", "internal('edited');") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\nbody";

  await updateDoc("src/example.ts", [exported]);
  expect(state.markdown).not.toContain("# internal\n");
  expect(state.markdown).toContain("<!-- odm:excluded-functions:");
  await updateDoc("src/example.ts", [exported]);
  await updateDoc("src/example.ts", [exported, internal]);
  expect(state.markdown).toContain("# internal\n");
  expect(state.markdown).toContain("internal('edited');");
  expect(state.markdown).not.toContain("<!-- odm:excluded-functions:");
  expect(state.markdown.match(/^---\n<br>\n<br>$/gm)).toHaveLength(2);
  await updateDoc("src/example.ts", [exported, internal]);
  expect(state.markdown.match(/^---\n<br>\n<br>$/gm)).toHaveLength(2);
  expect(state.markdown).toContain("internal('edited');");
});

it("preserves edited function details while removing the shared contract", async () => {
  const table = {
    ...metaToPropTable({ name: "run", arguments: [], return: "void" }),
    details: {
      returnDetails: "No result.",
      sideEffects: "Original side effect.",
      failureBehavior: "No failures.",
      environment: "Node.js.",
    },
  };
  state.markdown =
    "---\n---" +
    renderPropsSection(table).replace(
      "\nOriginal side effect.\n",
      "\nEdited side effect.\n",
    ) +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\n## Behavior contract\nRemove shared content.\n";

  await updateDoc("src/example.ts", [table]);
  expect(state.markdown).toContain("Edited side effect.");
  expect(state.markdown).toContain("Node.js.");
  expect(state.markdown).not.toContain("Remove shared content.");
});

it("uses the collision selection during sync and does not prompt again for an unchanged choice", async () => {
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });
  state.prompt = true;
  state.choose.mockReset().mockResolvedValue(new Set());
  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDoc("src/example.ts", [table("Generated")]);
    expect(state.choose).toHaveBeenCalledOnce();
    expect(state.markdown).toContain("Generated");
    expect(state.markdown).not.toContain("Manual");
    await updateDoc("src/example.ts", [table("Generated")]);
    expect(state.choose).toHaveBeenCalledOnce();
  } finally {
    state.prompt = false;
  }
});

it.each([
  [undefined, true],
  [false, false],
])("handles a property table edit with setting %s", async (setting, prompts) => {
  state.prompt = setting;
  state.choose.mockReset().mockResolvedValue(new Set());
  state.tableMD = "\n<!-- id:propsTable -->\n<table><th>Name</th></table>\n<!-- /id:propsTable -->";
  const argument = { name: "value", type: "string", required: true, default: "-", description: "" };
  const table = metaToPropTable({
    name: "mdHeader", arguments: [argument, { ...argument, name: "notes" }], return: "string",
  });
  const header = "---\n---" + renderPropsSection(table) +
    "\n## Bugs\n---\n<!-- component-type:generic -->";
  state.markdown = addGeneratedBaseline(header).replace("<th>Name</th>", "<th>Manual name</th>") +
    "\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDoc("src/example.ts", [table]);
    if (prompts) {
      expect(state.choose).toHaveBeenCalledOnce();
      expect(state.choose.mock.calls[0][1]).toEqual(expect.arrayContaining([
        expect.objectContaining({ key: JSON.stringify(["mdHeader", "propsTable"]) }),
      ]));
      expect(state.markdown).toContain("<th>Name</th>");
    } else {
      expect(state.choose).not.toHaveBeenCalled();
      expect(state.markdown).toContain("<th>Manual name</th>");
    }
  } finally {
    state.prompt = false;
    state.tableMD = "";
  }
});

it("does not write when generated collision selection is cancelled", async () => {
  state.prompt = true;
  state.choose.mockReset().mockResolvedValue(undefined);
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });

  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\nbody";
  const original = state.markdown;
  try {
    expect(await updateDoc("src/example.ts", [table("Generated")])).toBe(false);
    expect(state.markdown).toBe(original);
  } finally {
    state.prompt = false;
  }
});

it("keeps the selected original through later syncs without prompting again", async () => {
  state.prompt = true;
  state.choose.mockReset().mockImplementation(async (_path, conflicts) =>
    new Set(conflicts.map((conflict) => conflict.key)));
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });

  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDoc("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Manual");
    expect(state.choose).toHaveBeenCalledOnce();
    await updateDoc("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Manual");
    expect(state.choose).toHaveBeenCalledOnce();
  } finally {
    state.prompt = false;
  }
});

it("rechecks the source after a collision selection before writing", async () => {
  state.prompt = true;
  state.choose.mockReset().mockResolvedValue(new Set());
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });

  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  const original = state.markdown;
  const verify = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("Source changed."));
  try {
    await expect(updateDoc("src/example.ts", [table("Generated")], verify)).rejects.toThrow("Source changed.");
    expect(verify).toHaveBeenCalledTimes(2);
    expect(state.markdown).toBe(original);
  } finally {
    state.prompt = false;
  }
});

it("writes text edited in a selected collision and preserves it on later syncs", async () => {
  state.prompt = true;
  state.choose.mockReset().mockImplementation(async (_path, conflicts) => ({
    keepExisting: new Set<string>(),
    edits: new Map([[conflicts[0].key, "Edited in the resolver."]]),
  }));
  const table = (description: string) => metaToPropTable({
    name: "run", arguments: [], return: "void", description,
  });
  state.markdown =
    "---\n---" + renderPropsSection(table("Original")).replace("Original", "Manual") +
    "\n## Bugs\n---\n<!-- component-type:generic -->\n<!-- DOC-BODY -->\ntemplate";
  try {
    await updateDoc("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Edited in the resolver.");
    await updateDoc("src/example.ts", [table("Generated")]);
    expect(state.markdown).toContain("Edited in the resolver.");
    expect(state.choose).toHaveBeenCalledOnce();
  } finally {
    state.prompt = false;
  }
});
