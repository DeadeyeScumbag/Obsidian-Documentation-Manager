import { beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";

const mocks = vi.hoisted(() => ({
  files: new Map<string, string>(),
  documents: [] as Array<{
    uri: { scheme: string; fsPath: string };
    isDirty: boolean;
    version: number;
    getText: () => string;
  }>,
  showQuickPick: vi.fn(),
  showWarningMessage: vi.fn(),
  updateFile: vi.fn(),
}));

vi.mock("vscode", () => ({
  window: {
    showQuickPick: mocks.showQuickPick,
    showWarningMessage: mocks.showWarningMessage,
  },
  workspace: {
    get textDocuments() {
      return mocks.documents;
    },
  },
}));
vi.mock("../src/config", () => ({
  docRoot: "/vault/docs",
  projectRoot: "/vault",
  templateRoot: "/vault/docs/templates",
  MISSING_PATH_CODES: new Set(["ENOENT"]),
}));
vi.mock("node:fs/promises", () => ({
  default: {
    stat: vi.fn(async (file: string) => {
      if (file === "/vault/.obsidian") return { isDirectory: () => true };
      throw Object.assign(new Error("Missing"), { code: "ENOENT" });
    }),
    readdir: vi.fn(async (directory: string) => {
      if (directory !== "/vault/docs")
        throw new Error(`Unexpected directory: ${directory}`);
      return [...mocks.files.keys()].map((file) => ({
        name: file.slice("/vault/docs/".length),
        isDirectory: () => false,
        isFile: () => true,
        isSymbolicLink: () => false,
      }));
    }),
    readFile: vi.fn(async (file: string) => {
      const contents = mocks.files.get(file);
      if (contents === undefined)
        throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return contents;
    }),
  },
}));
vi.mock("../src/fileSync/fileSystem", () => ({ updateFile: mocks.updateFile }));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));
vi.mock("../src/fileSync/markdown/obsidianLinks", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("../src/fileSync/markdown/obsidianLinks")
    >();
  return { ...actual, obsidianLinks: vi.fn(actual.obsidianLinks) };
});

import { prepareObsidianLinkUpdates } from "../src/fileSync/markdown/obsidianLinkUpdates";
import { obsidianLinks } from "../src/fileSync/markdown/obsidianLinks";
import * as linkHelpers from "../src/fileSync/markdown/obsidianLinks";

const target = "/vault/docs/Target.md";
const other = "/vault/docs/Other.md";
const third = "/vault/docs/Third.md";
const original = "# Old\nOld block ^old\n\n[[#Old]]\n";
const updated = "# New\nNew block ^new\n\n[[#Old]]\n";

beforeEach(() => {
  mocks.files.clear();
  mocks.files.set(target, original);
  mocks.files.set(
    other,
    "[[docs/Target#Old|alias]] [block](./Target.md#%5Eold) [[Target#Old]]\n",
  );
  mocks.files.set(third, "![embed](./Target.md#Old) `[[docs/Target#Old]]`\n");
  mocks.documents = [];
  mocks.showQuickPick
    .mockReset()
    .mockImplementation(async (items, options) =>
      items.find(
        (item: { label: string }) =>
          item.label === (options.title.includes("^old") ? "^new" : "New"),
      ),
    );
  mocks.showWarningMessage.mockReset().mockResolvedValue(undefined);
  mocks.updateFile
    .mockReset()
    .mockImplementation(async (root, relative, _extension, content, verify) => {
      await verify();
      mocks.files.set(`${root}/${relative}`, content);
    });
  vi.mocked(obsidianLinks).mockClear();
});

describe("Obsidian link updates", () => {
  it("skips unrelated documents without hiding encoded destinations or aliases", async () => {
    const aliased = "---\naliases: [OtherName]\n---\n# Old\n";
    mocks.files.set(target, aliased);
    mocks.files.set(other, "[[OtherName#Old]] [encoded](./%54arget.md#Old)\n");
    mocks.files.set(third, "Unrelated content\n");
    const plan = await prepareObsidianLinkUpdates(target, aliased, "# New\n");
    if (!plan) throw new Error("Unexpected cancellation.");
    expect(obsidianLinks).not.toHaveBeenCalledWith("Unrelated content\n");
    mocks.files.set(target, plan.markdown);
    await plan.writeLinks();
    expect(mocks.files.get(other)).toBe("[[OtherName#Old]] [encoded](./%54arget.md#New)\n");
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining("OtherName#Old"),
    );
  });

  it("rechecks a previously skipped note when it gains a link", async () => {
    mocks.files.set(other, "Unrelated content\n");
    mocks.files.set(third, "Unrelated content\n");
    await prepareObsidianLinkUpdates(target, original, "# New\n");
    mocks.files.set(other, "[[docs/Target#Old]]\n");
    const plan = await prepareObsidianLinkUpdates(target, original, "# New\n");
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(target, plan.markdown);
    await plan.writeLinks();
    expect(mocks.files.get(other)).toBe("[[docs/Target#New]]\n");
  });

  it("reuses parsed unchanged notes but reparses changed and unsaved content", async () => {
    mocks.files.set(other, "No links\n");
    mocks.files.set(third, "No links\n");
    await prepareObsidianLinkUpdates(target, original, "# New\n");
    vi.mocked(obsidianLinks).mockClear();

    await prepareObsidianLinkUpdates(target, original, "# New\n");
    expect(obsidianLinks).toHaveBeenCalledTimes(1);
    vi.mocked(obsidianLinks).mockClear();

    mocks.files.set(other, "[[docs/Target#Old|fresh]]\n");
    mocks.documents = [
      {
        uri: { scheme: "file", fsPath: third },
        isDirty: true,
        version: 1,
        getText: () => "[[docs/Target#Old|edited]]\n",
      },
    ];
    await expect(
      prepareObsidianLinkUpdates(target, original, "# New\n"),
    ).rejects.toThrow("Save or review the linked Markdown document");
    expect(obsidianLinks).toHaveBeenCalledWith("[[docs/Target#Old|fresh]]\n");
    expect(obsidianLinks).toHaveBeenCalledWith("[[docs/Target#Old|edited]]\n");
  });
  it("maps local and explicit links, leaves ambiguous links untouched, and writes multiple files", async () => {
    const plan = await prepareObsidianLinkUpdates(target, original, updated);
    if (!plan) throw new Error("Unexpected cancellation.");
    expect(plan.markdown).toContain("[[#New]]");
    await plan.verify();
    mocks.files.set(target, plan.markdown);
    await plan.writeLinks();
    expect(mocks.files.get(other)).toBe(
      "[[docs/Target#New|alias]] [block](./Target.md#%5Enew) [[Target#Old]]\n",
    );
    expect(mocks.files.get(third)).toBe(
      "![embed](./Target.md#New) `[[docs/Target#Old]]`\n",
    );
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining(`${other}: Target#Old`),
    );
  });

  it("reuses unambiguous replacements for different removed targets", async () => {
    const matches = vi.spyOn(linkHelpers, "matchingTargets");
    try {
      const next = "# New\n# Duplicate\n# Duplicate\nNew block ^new\n\n[[#Old]]\n";
      const plan = await prepareObsidianLinkUpdates(target, original, next);
      if (!plan) throw new Error("Unexpected cancellation.");
      expect(mocks.showQuickPick).toHaveBeenCalledTimes(2);
      for (const [items] of mocks.showQuickPick.mock.calls)
        expect(items.map((item: { label: string }) => item.label)).not.toContain("Duplicate");
      expect(matches.mock.calls.filter(([anchor]) => anchor === "^new")).toHaveLength(1);
      expect(plan.markdown).toContain("[[#New]]");
    } finally {
      matches.mockRestore();
    }
  });

  it("does not rewrite generated function bug links during link repair", async () => {
    const entry = "- [ ] Bug - [[docs/Target#Old]]";
    const hash = createHash("sha256").update(entry).digest("hex");
    const managed = `<!-- odm:function-bugs:${hash} -->\n${entry}\n<!-- /odm:function-bugs -->`;
    mocks.files.set(other, `${managed}\n[[docs/Target#Old]]\n`);
    mocks.files.set(third, "No links\n");
    const plan = await prepareObsidianLinkUpdates(target, original, "# New\n");
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(target, plan.markdown);
    await plan.writeLinks();
    expect(mocks.files.get(other)).toBe(`${managed}\n[[docs/Target#New]]\n`);
    expect(mocks.showQuickPick).toHaveBeenCalledOnce();
  });

  it("preserves links in multiple generated bug blocks while updating links between them", async () => {
    const managed = (text: string) => {
      const entry = `- [ ] ${text} [[docs/Target#Old]]`;
      const hash = createHash("sha256").update(entry).digest("hex");
      return `<!-- odm:function-bugs:${hash} -->\n${entry}\n<!-- /odm:function-bugs -->`;
    };
    const first = managed("First");
    const second = managed("Second");
    mocks.files.set(other, `[[docs/Target#Old]]\n${first}\n[[docs/Target#Old]]\n${second}\n[[docs/Target#Old]]\n`);
    mocks.files.set(third, "No links\n");

    const plan = await prepareObsidianLinkUpdates(target, original, "# New\n");
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(target, plan.markdown);
    await plan.writeLinks();
    expect(mocks.files.get(other)).toBe(`[[docs/Target#New]]\n${first}\n[[docs/Target#New]]\n${second}\n[[docs/Target#New]]\n`);
  });

  it("cancels without writing when the replacement prompt is dismissed", async () => {
    mocks.showQuickPick.mockResolvedValue(undefined);
    expect(
      await prepareObsidianLinkUpdates(target, original, updated),
    ).toBeUndefined();
    expect(mocks.updateFile).not.toHaveBeenCalled();
    expect(mocks.files.get(target)).toBe(original);
  });

  it("reports affected links without prompting when regenerating", async () => {
    const plan = await prepareObsidianLinkUpdates(target, original, updated, {
      promptForReplacements: false,
    });
    if (!plan) throw new Error("Unexpected cancellation.");
    expect(plan.markdown).toBe(updated);
    expect(mocks.showQuickPick).not.toHaveBeenCalled();
    mocks.files.set(target, updated);
    await plan.writeLinks();
    expect(mocks.updateFile).not.toHaveBeenCalled();
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining(`${other}: docs/Target#Old`),
    );
  });

  it("reports links in YAML properties without modifying them", async () => {
    const properties = '---\nreference: "[[docs/Target#Old]]"\n---\n';
    mocks.files.set(other, properties);
    const plan = await prepareObsidianLinkUpdates(target, original, updated);
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(target, plan.markdown);
    await plan.writeLinks();
    expect(mocks.files.get(other)).toBe(properties);
    expect(mocks.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining(`${other}: docs/Target#Old`),
    );
  });

  it("rejects linked documents that change while replacements are selected", async () => {
    const plan = await prepareObsidianLinkUpdates(target, original, updated);
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(other, "external change");
    await expect(plan.verify()).rejects.toThrow("changed during sync");
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("refuses to update links if the target has unsaved changes", async () => {
    const plan = await prepareObsidianLinkUpdates(target, original, updated);
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(target, plan.markdown);
    mocks.documents = [
      {
        uri: { scheme: "file", fsPath: target },
        isDirty: true,
        version: 1,
        getText: () => plan.markdown,
      },
    ];
    await expect(plan.writeLinks()).rejects.toThrow("unsaved changes");
    expect(mocks.updateFile).not.toHaveBeenCalled();
  });

  it("reports partial writes if a later linked document changes", async () => {
    const plan = await prepareObsidianLinkUpdates(target, original, updated);
    if (!plan) throw new Error("Unexpected cancellation.");
    mocks.files.set(target, plan.markdown);
    mocks.updateFile.mockImplementationOnce(
      async (root, relative, _extension, content, verify) => {
        await verify();
        mocks.files.set(`${root}/${relative}`, content);
        mocks.files.set(third, "external change");
      },
    );
    await expect(plan.writeLinks()).rejects.toThrow(
      `Updated: ${other}. Still to update: ${third}`,
    );
    expect(mocks.files.get(third)).toBe("external change");
  });
});
