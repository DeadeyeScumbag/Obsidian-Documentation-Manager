import { mkdtemp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  docRoot: "",
  projectRoot: "",
  sourceRoots: [] as string[],
  documentationPaths: new Map<string, string>(),
  templateRoot: "",
  indexMode: "project" as "per-root" | "project",
}));

vi.mock("../src/config", () => ({
  get docRoot() {
    return state.docRoot;
  },
  get projectRoot() {
    return state.projectRoot;
  },
  get srcRoots() {
    return state.sourceRoots;
  },
  get templateRoot() {
    return state.templateRoot;
  },
  get DOC_INDEX_MODE() {
    return state.indexMode;
  },
}));

vi.mock("../src/fileSync/paths", async () => {
  const { default: pathModule } = await import("node:path");
  const { repExt } = await import("../src/fileSync/paths/mutations");
  return {
    getBaseName: (target: string) => pathModule.basename(target),
    getDocRelativePath: (sourceRoot: string) =>
      state.documentationPaths.get(sourceRoot) ??
      pathModule.relative(state.projectRoot, sourceRoot),
    getRelPath: (root: string, target: string) =>
      pathModule.relative(root, target),
    isInsideRoot: (root: string, target: string) => {
      const relative = pathModule.relative(root, target);
      return (
        relative === "" ||
        (!relative.startsWith("..") && !pathModule.isAbsolute(relative))
      );
    },
    joinPath: (...parts: string[]) => pathModule.join(...parts),
    repExt,
    resInRoot: async (root: string, relative: string) => {
      const resolved = pathModule.resolve(root, relative);
      const withinRoot = pathModule.relative(root, resolved);
      if (
        withinRoot === ".." ||
        withinRoot.startsWith(`..${pathModule.sep}`) ||
        pathModule.isAbsolute(withinRoot)
      ) {
        throw new Error("Path must stay inside root");
      }
      return resolved;
    },
    toPosixPath: (target: string) => target.split(pathModule.sep).join("/"),
  };
});

vi.mock("../src/fileSync/fileSystem", async () => {
  const fs = await import("node:fs/promises");
  const pathModule = await import("node:path");
  const { repExt } = await import("../src/fileSync/paths/mutations");
  return {
    readDir: vi.fn(async (target: string) => {
      try {
        return await fs.readdir(target, { withFileTypes: true });
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
        throw error;
      }
    }),
    fsStat: async (target: string) => {
      try {
        return await fs.stat(target);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT")
          return undefined;
        throw error;
      }
    },
    readFile: vi.fn((target: string, encoding: BufferEncoding) =>
      fs.readFile(target, encoding),
    ),
    createMDFile: async (root: string, relative: string, content: string) => {
      const target = pathModule.join(root, repExt(relative, ".md"));
      await fs.mkdir(pathModule.dirname(target), { recursive: true });
      try {
        await fs.writeFile(target, content, { flag: "wx" });
        return target;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "EEXIST")
          return undefined;
        throw error;
      }
    },
    updateFile: async (
      root: string,
      relative: string,
      extension: string,
      content: string,
      beforeReplace?: () => Promise<void>,
    ) => {
      await beforeReplace?.();
      const target = pathModule.join(root, repExt(relative, extension));
      await fs.stat(target);
      await fs.writeFile(target, content);
    },
    remove: async (root: string, relative: string) => {
      await fs.rm(pathModule.join(root, repExt(relative, ".md")), {
        force: true,
      });
    },
  };
});

vi.mock("../src/fileSync/errorHandling", () => ({
  isMissingFileError: (error: NodeJS.ErrnoException) =>
    error.code === "ENOENT" || error.code === "ENOTDIR",
}));

import { refreshDocRootIndexes } from "../src/fileSync/markdown/rootIndex";
import { readDir as readManagedDirectory, readFile as readManagedFile } from "../src/fileSync/fileSystem";

let workspace: string;

beforeEach(async () => {
  workspace = await mkdtemp(path.join(os.tmpdir(), "odm-root-index-"));
  state.projectRoot = workspace;
  state.docRoot = path.join(workspace, "docs");
  state.templateRoot = path.join(state.docRoot, "templates");
  state.indexMode = "project";
  const sourceRoot = path.join(workspace, "src");
  state.sourceRoots = [sourceRoot];
  state.documentationPaths = new Map([[sourceRoot, "src"]]);
  vi.mocked(readManagedFile).mockClear();
  await mkdir(path.join(state.docRoot, "src", "nested"), { recursive: true });
});

afterEach(async () => {
  await rm(workspace, { recursive: true, force: true });
});

describe("documentation root indexes", () => {
  it("serializes concurrent refreshes while replacing obsolete indexes", async () => {
    const legacy = path.join(state.docRoot, "mobile-src.md");
    await writeFile(legacy, [
      "<!-- ODM root index:start:mobile-src -->",
      "# mobile-src",
      "<!-- ODM root index:end:mobile-src -->",
      "",
    ].join("\n"));
    let release!: () => void;
    let started!: () => void;
    const blocked = new Promise<void>((resolve) => { release = resolve; });
    const reading = new Promise<void>((resolve) => { started = resolve; });
    vi.mocked(readManagedFile).mockImplementationOnce(async (file) => {
      const content = await readFile(file, "utf8");
      started();
      await blocked;
      return content;
    });

    const first = refreshDocRootIndexes();
    await reading;
    const second = refreshDocRootIndexes();
    await new Promise<void>((resolve) => setImmediate(resolve));
    const readsBeforeRelease = vi.mocked(readManagedFile).mock.calls.length;
    release();
    await expect(Promise.all([first, second])).resolves.toEqual([undefined, undefined]);
    expect(readsBeforeRelease).toBe(1);
    await expect(readFile(legacy, "utf8")).rejects.toMatchObject({ code: "ENOENT" });
    await expect(readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"))
      .resolves.toContain("ODM root index:start:.");
  });

  it("skips a file removed during the index scan but reports other read errors", async () => {
    const file = path.join(state.docRoot, "mobile-src.md");
    await writeFile(file, "A note");
    vi.mocked(readManagedFile).mockImplementationOnce(async () => {
      await rm(file);
      throw Object.assign(new Error("File removed"), { code: "ENOENT" });
    });
    await expect(refreshDocRootIndexes()).resolves.toBeUndefined();

    const error = Object.assign(new Error("Permission denied"), { code: "EACCES" });
    vi.mocked(readManagedFile).mockRejectedValueOnce(error);
    await expect(refreshDocRootIndexes()).rejects.toBe(error);
    await expect(refreshDocRootIndexes()).resolves.toBeUndefined();
  });

  it("retains user notes in obsolete indexes and includes root entries", async () => {
    const entry = path.join(workspace, "extension.ts");
    await writeFile(entry, "export function activate() {}");
    state.sourceRoots.push(entry);
    state.documentationPaths.set(entry, "extension.ts");
    await writeFile(path.join(state.docRoot, "extension.md"), "# Entry");
    await writeFile(path.join(state.docRoot, "src", "File.md"), "");
    await writeFile(path.join(state.docRoot, "src.md"), [
      "Keep this note.",
      "<!-- ODM root index:start:src -->",
      "# src",
      "<!-- ODM root index:end:src -->",
      "",
    ].join("\n"));
    await refreshDocRootIndexes();
    const index = await readFile(path.join(state.docRoot, "projectIndex.md"), "utf8");
    expect(index).toContain("[extension](extension.md)");
    expect(index).toContain("[File](src/File.md)");
    expect(index).not.toContain("](src.md)");
    const retired = await readFile(path.join(state.docRoot, "src.md"), "utf8");
    expect(retired).toContain("Keep this note.");
    expect(retired).not.toContain("# src");
  });

  it("creates a sorted, folder-grouped index with links relative to docs", async () => {
    await writeFile(path.join(state.docRoot, "src", "Alpha.md"), "");
    await writeFile(path.join(state.docRoot, "src", "Zebra.md"), "");
    await writeFile(path.join(state.docRoot, "src", "nested", "A note.md"), "");
    await writeFile(path.join(state.docRoot, "src", "nested", "skip.txt"), "");

    await refreshDocRootIndexes();

    const index = await readFile(path.join(state.docRoot, "projectIndex.md"), "utf8");
    expect(index).toContain(`# ${path.basename(workspace)}`);
    expect(index).toContain(
      "## src\n\n- [Alpha](src/Alpha.md)\n- [Zebra](src/Zebra.md)",
    );
    expect(index).toContain("## src/nested\n\n- [A note](src/nested/A%20note.md)");
    expect(index).not.toContain("skip");
  });

  it("indexes a nested directory larger than the array argument limit", async () => {
    const directory = path.join(state.docRoot, "src", "nested");
    await writeFile(path.join(directory, "sample.md"), "");
    const [template] = await readdir(directory, { withFileTypes: true });
    const entries = Array.from({ length: 130_000 }, (_, index) => {
      const entry: typeof template = Object.create(template);
      entry.name = `note-${index}.md`;
      return entry;
    });
    const readDirectory = vi.mocked(readManagedDirectory);
    const original = readDirectory.getMockImplementation();
    if (!original) throw new Error("Missing directory reader");
    readDirectory.mockImplementation(async (target, options) =>
      target === directory ? entries : original(target, options),
    );
    try {
      await refreshDocRootIndexes();
      const index = await readFile(path.join(state.docRoot, "projectIndex.md"), "utf8");
      expect((index.match(/^- \[/gm) ?? [])).toHaveLength(entries.length);
      expect(index).toContain("[note-0](src/nested/note-0.md)");
      expect(index).toContain("[note-129999](src/nested/note-129999.md)");
    } finally {
      readDirectory.mockImplementation(original);
    }
  }, 30_000);

  it("combines all configured source roots in one index", async () => {
    const mobileRoot = path.join(workspace, "mobile");
    state.sourceRoots.push(mobileRoot);
    state.documentationPaths.set(mobileRoot, "mobile");
    await mkdir(path.join(state.docRoot, "mobile"));
    await writeFile(path.join(state.docRoot, "mobile", "Screen.md"), "");

    await refreshDocRootIndexes();

    await expect(
      readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"),
    ).resolves.toContain("[Screen](mobile/Screen.md)");
    await expect(
      readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"),
    ).resolves.toContain(`# ${path.basename(workspace)}`);
  });

  it("refreshes links after file changes and preserves text outside the generated section", async () => {
    const document = path.join(state.docRoot, "src", "First.md");
    await writeFile(document, "");
    await refreshDocRootIndexes();

    const indexPath = path.join(state.docRoot, "projectIndex.md");
    await writeFile(
      indexPath,
      `${await readFile(indexPath, "utf8")}Personal notes.\n`,
    );
    await rm(document);
    await writeFile(path.join(state.docRoot, "src", "Second.md"), "");
    await refreshDocRootIndexes();

    const index = await readFile(indexPath, "utf8");
    expect(index).not.toContain("[First]");
    expect(index).toContain("[Second](src/Second.md)");
    expect(index).toContain("Personal notes.");
  });

  it("does not overwrite an existing Markdown document with the generated index name", async () => {
    const existing = path.join(state.docRoot, "projectIndex.md");
    await writeFile(existing, "# My document\n");

    await expect(refreshDocRootIndexes()).rejects.toThrow(
      "already contains a file not generated by ODM",
    );
    await expect(readFile(existing, "utf8")).resolves.toBe("# My document\n");
  });

  it("keeps matching source-root names distinct by their documentation paths", async () => {
    const webRoot = path.join(workspace, "apps", "web", "src");
    const mobileRoot = path.join(workspace, "apps", "mobile", "src");
    state.sourceRoots = [webRoot, mobileRoot];
    state.documentationPaths = new Map([
      [webRoot, "apps/web"],
      [mobileRoot, "apps/mobile"],
    ]);
    await mkdir(path.join(state.docRoot, "apps", "web"), { recursive: true });
    await mkdir(path.join(state.docRoot, "apps", "mobile"), {
      recursive: true,
    });
    await writeFile(path.join(state.docRoot, "apps", "web", "Web.md"), "");
    await writeFile(
      path.join(state.docRoot, "apps", "mobile", "Mobile.md"),
      "",
    );

    await refreshDocRootIndexes();

    await expect(
      readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"),
    ).resolves.toContain("## apps/web");
    await expect(
      readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"),
    ).resolves.toContain("[Mobile](apps/mobile/Mobile.md)");
    await expect(
      readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"),
    ).resolves.toContain("[Web](apps/web/Web.md)");
  });

  it("removes an obsolete generated index but retains user-authored text", async () => {
    await refreshDocRootIndexes();
    const indexPath = path.join(state.docRoot, "projectIndex.md");
    await writeFile(
      indexPath,
      `${await readFile(indexPath, "utf8")}Keep this note.\n`,
    );
    state.sourceRoots = [];

    await refreshDocRootIndexes();

    const retired = await readFile(indexPath, "utf8");
    expect(retired).toContain("Keep this note.");
    expect(retired).not.toContain(`# ${path.basename(workspace)}`);
  });

  it("deletes an obsolete index when it has no user-authored text", async () => {
    await refreshDocRootIndexes();
    const indexPath = path.join(state.docRoot, "projectIndex.md");
    state.sourceRoots = [];

    await refreshDocRootIndexes();

    await expect(readFile(indexPath, "utf8")).rejects.toMatchObject({
      code: "ENOENT",
    });
  });

  it("creates distinct per-root indexes and groups workspace entry files separately", async () => {
    state.indexMode = "per-root";
    const webRoot = path.join(workspace, "apps", "web", "src");
    const entry = path.join(workspace, "extension.ts");
    state.sourceRoots.push(webRoot, entry);
    state.documentationPaths.set(webRoot, "apps/web");
    state.documentationPaths.set(entry, "extension.ts");
    await mkdir(path.join(state.docRoot, "apps", "web"), { recursive: true });
    await writeFile(entry, "export function activate() {}");
    await writeFile(path.join(state.docRoot, "extension.md"), "# Entry");
    await writeFile(path.join(state.docRoot, "src", "First.md"), "");
    await writeFile(path.join(state.docRoot, "apps", "web", "Page.md"), "");

    await refreshDocRootIndexes();

    const sourceIndex = await readFile(path.join(state.docRoot, "src.md"), "utf8");
    expect(sourceIndex).toContain("# src");
    expect(sourceIndex).toContain("## Root\n\n- [First](src/First.md)");
    expect(sourceIndex).not.toContain("[Page]");
    const webIndex = await readFile(path.join(state.docRoot, "apps-web.md"), "utf8");
    expect(webIndex).toContain("# apps/web");
    expect(webIndex).toContain("[Page](apps/web/Page.md)");
    expect(webIndex).not.toContain("[First]");
    const entryIndex = await readFile(path.join(state.docRoot, "projectIndex.md"), "utf8");
    expect(entryIndex).toContain("[extension](extension.md)");
    expect(entryIndex).not.toContain("[First]");
    expect(entryIndex).not.toContain("[Page]");
  });

  it("switches index modes in both directions while preserving user notes", async () => {
    state.indexMode = "per-root";
    await writeFile(path.join(state.docRoot, "src", "First.md"), "");
    await refreshDocRootIndexes();
    const sourceIndex = path.join(state.docRoot, "src.md");
    const projectIndex = path.join(state.docRoot, "projectIndex.md");
    await expect(readFile(projectIndex, "utf8"))
      .rejects.toMatchObject({ code: "ENOENT" });
    await writeFile(sourceIndex, `${await readFile(sourceIndex, "utf8")}Root notes.\n`);

    state.indexMode = "project";
    await refreshDocRootIndexes();
    expect(await readFile(sourceIndex, "utf8")).toContain("Root notes.");
    expect(await readFile(sourceIndex, "utf8")).not.toContain("[First]");
    await writeFile(projectIndex, `${await readFile(projectIndex, "utf8")}Project notes.\n`);

    state.indexMode = "per-root";
    await refreshDocRootIndexes();
    const restored = await readFile(sourceIndex, "utf8");
    expect(restored).toContain("[First](src/First.md)");
    expect(restored).toContain("Root notes.");
    expect(await readFile(projectIndex, "utf8")).toContain("Project notes.");
    expect(await readFile(projectIndex, "utf8")).not.toContain("[First]");

    state.indexMode = "project";
    await refreshDocRootIndexes();
    const project = await readFile(projectIndex, "utf8");
    expect(project).toContain("[First](src/First.md)");
    expect(project).toContain("Project notes.");
    expect(project).not.toContain("](src.md)");
  });

  it("rejects colliding per-root index names before creating indexes", async () => {
    state.indexMode = "per-root";
    const first = path.join(workspace, "apps", "web");
    const second = path.join(workspace, "apps-web");
    state.sourceRoots = [first, second];
    state.documentationPaths = new Map([[first, "apps/web"], [second, "apps-web"]]);

    await expect(refreshDocRootIndexes()).rejects.toThrow("index names collide");
    await expect(readFile(path.join(state.docRoot, "apps-web.md"), "utf8"))
      .rejects.toMatchObject({ code: "ENOENT" });
  });

  it("stops a refresh when the index mode changes during a scan", async () => {
    await writeFile(path.join(state.docRoot, "note.md"), "User notes.");
    vi.mocked(readManagedFile).mockImplementationOnce(async (file) => {
      state.indexMode = "per-root";
      return readFile(file, "utf8");
    });

    await expect(refreshDocRootIndexes()).rejects.toThrow(
      "changed during documentation index refresh",
    );
    await expect(readFile(path.join(state.docRoot, "projectIndex.md"), "utf8"))
      .rejects.toMatchObject({ code: "ENOENT" });
  });
});
