import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  files: new Map<string, string>(),
  documents: [] as Array<{
    uri: { scheme: string; fsPath: string };
    isDirty: boolean;
    version: number;
    getText: () => string;
  }>,
  quickPick: vi.fn(),
  warning: vi.fn(),
  update: vi.fn(),
}));

vi.mock("vscode", () => ({
  window: { showQuickPick: mocks.quickPick, showWarningMessage: mocks.warning },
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
    readdir: vi.fn(async () =>
      [...mocks.files.keys()].map((file) => ({
        name: file.slice("/vault/docs/".length),
        isDirectory: () => false,
        isFile: () => true,
        isSymbolicLink: () => false,
      })),
    ),
    readFile: vi.fn(async (file: string) => {
      const content = mocks.files.get(file);
      if (content === undefined)
        throw Object.assign(new Error("Missing"), { code: "ENOENT" });
      return content;
    }),
  },
}));
vi.mock("../src/fileSync/fileSystem", () => ({ updateFile: mocks.update }));
vi.mock("../src/fileSync/scheduling", () => ({ markInternalWrite: vi.fn() }));

import { repairExistingObsidianLinks } from "../src/commands/obsidianLinkRepair";
import * as templateSections from "../src/fileSync/markdown/templateSections";
import * as obsidianLinks from "../src/fileSync/markdown/obsidianLinks";

const target = "/vault/docs/Target.md";
const first = "/vault/docs/First.md";
const second = "/vault/docs/Second.md";

beforeEach(() => {
  mocks.files.clear();
  mocks.files.set(target, "# Overview and Notes\n\nBlock ^new\n");
  mocks.files.set(
    first,
    "[[docs/Target#Overview Notes|display]] [block](./Target.md#%5Eold) [[Target#Overview Notes]]\n",
  );
  mocks.files.set(second, "![embed](./Target.md#Overview%20Notes)\n");
  mocks.documents = [];
  mocks.quickPick
    .mockReset()
    .mockImplementation(async (items, options) =>
      items.find(
        (item: { label: string }) =>
          item.label ===
          (options.title.includes("^old") ? "^new" : "Overview and Notes"),
      ),
    );
  mocks.warning.mockReset().mockResolvedValue(undefined);
  mocks.update
    .mockReset()
    .mockImplementation(async (root, relative, _extension, content, verify) => {
      await verify();
      mocks.files.set(`${root}/${relative}`, content);
    });
});

describe("existing Obsidian link repair", () => {
  it("suggests similar targets and repairs only confirmed explicit links", async () => {
    expect(await repairExistingObsidianLinks()).toEqual({
      files: 2,
      links: 3,
      unresolved: 1,
    });
    expect(mocks.files.get(first)).toBe(
      "[[docs/Target#Overview and Notes|display]] [block](./Target.md#%5Enew) [[Target#Overview Notes]]\n",
    );
    expect(mocks.files.get(second)).toBe(
      "![embed](./Target.md#Overview%20and%20Notes)\n",
    );
    expect(mocks.warning).toHaveBeenCalledWith(
      expect.stringContaining(`${first}: Target#Overview Notes`),
    );
    const headingItems = mocks.quickPick.mock.calls.find(([, options]) =>
      options.title.includes("Overview Notes"),
    )?.[0];
    expect(
      headingItems.find(
        (item: { label: string }) => item.label === "Overview and Notes",
      ).description,
    ).toBe("Suggested match");
    const blockItems = mocks.quickPick.mock.calls.find(([, options]) =>
      options.title.includes("^old"),
    )?.[0];
    expect(
      blockItems.find((item: { label: string }) => item.label === "^new")
        .description,
    ).toBeUndefined();
  });

  it("reuses unambiguous candidates for different broken anchors in the same note", async () => {
    mocks.files.set(target, "# Overview and Notes\n# Duplicate\n# Duplicate\n\nBlock ^new\n");
    const matches = vi.spyOn(obsidianLinks, "matchingTargets");
    try {
      expect(await repairExistingObsidianLinks()).toEqual({ files: 2, links: 3, unresolved: 1 });
      expect(mocks.quickPick).toHaveBeenCalledTimes(2);
      for (const [items] of mocks.quickPick.mock.calls)
        expect(items.map((item: { label: string }) => item.label)).not.toContain("Duplicate");
      expect(matches.mock.calls.filter(([anchor]) => anchor === "^new")).toHaveLength(1);
    } finally {
      matches.mockRestore();
    }
  });

  it("leaves all files unchanged on cancellation", async () => {
    mocks.quickPick.mockResolvedValue(undefined);
    expect(await repairExistingObsidianLinks()).toBeUndefined();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("reports links explicitly left unchanged", async () => {
    mocks.quickPick.mockImplementation(async (items) => items[0]);
    expect(await repairExistingObsidianLinks()).toEqual({
      files: 0,
      links: 0,
      unresolved: 4,
    });
    expect(mocks.update).not.toHaveBeenCalled();
    expect(mocks.warning).toHaveBeenCalledOnce();
  });

  it("reports links in properties and headings without rewriting them", async () => {
    const content =
      '---\nreference: "[[docs/Target#Old]]"\n---\n# [[docs/Target#Old]]\n';
    mocks.files.set(first, content);
    mocks.files.delete(second);
    expect(await repairExistingObsidianLinks()).toEqual({
      files: 0,
      links: 0,
      unresolved: 1,
    });
    expect(mocks.quickPick).not.toHaveBeenCalled();
    expect(mocks.warning).toHaveBeenCalledWith(
      expect.stringContaining(`${first}: docs/Target#Old`),
    );
    expect(mocks.files.get(first)).toBe(content);
  });

  it("only scans heading ranges for broken links that may be repaired", async () => {
    const broken = "# [[docs/Target#Overview Notes]]\n[[docs/Target#Overview Notes]]\n";
    const healthy = "[[docs/Target#Overview and Notes]]\n";
    mocks.files.set(first, broken);
    mocks.files.set(second, healthy);
    const events = vi.spyOn(templateSections, "markdownEvents");
    try {
      expect(await repairExistingObsidianLinks()).toEqual({
        files: 1,
        links: 1,
        unresolved: 1,
      });
      expect(mocks.files.get(first)).toBe(
        "# [[docs/Target#Overview Notes]]\n[[docs/Target#Overview and Notes]]\n",
      );
      expect(events.mock.calls.filter(([input]) => input === healthy)).toHaveLength(1);
      expect(events.mock.calls.filter(([input]) => input === broken)).toHaveLength(2);
    } finally {
      events.mockRestore();
    }
  });

  it.each([first, target])(
    "refuses to overwrite after %s changes during selection",
    async (changed) => {
      mocks.quickPick.mockImplementation(async (items, options) => {
        mocks.files.set(changed, "external change");
        return items.find(
          (item: { label: string }) =>
            item.label ===
            (options.title.includes("^old") ? "^new" : "Overview and Notes"),
        );
      });
      await expect(repairExistingObsidianLinks()).rejects.toThrow(
        "changed during sync",
      );
      expect(mocks.update).not.toHaveBeenCalled();
    },
  );

  it("refuses to repair links to a target with unsaved changes", async () => {
    mocks.documents = [
      {
        uri: { scheme: "file", fsPath: target },
        isDirty: true,
        version: 1,
        getText: () => "# Unsaved\n",
      },
    ];
    await expect(repairExistingObsidianLinks()).rejects.toThrow(
      "Save or review",
    );
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("uses the first open file document for a target", async () => {
    mocks.files.set(first, "[[docs/Target#Overview and Notes]]\n");
    mocks.files.delete(second);
    mocks.documents = [
      { uri: { scheme: "other", fsPath: target }, isDirty: true, version: 1, getText: () => "" },
      { uri: { scheme: "file", fsPath: target }, isDirty: false, version: 1, getText: () => "" },
      { uri: { scheme: "file", fsPath: target }, isDirty: true, version: 1, getText: () => "" },
    ];

    expect(await repairExistingObsidianLinks()).toEqual({ files: 0, links: 0, unresolved: 0 });
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("reports successfully written files when a later write fails", async () => {
    mocks.update.mockImplementationOnce(
      async (root, relative, _extension, content, verify) => {
        await verify();
        mocks.files.set(`${root}/${relative}`, content);
        mocks.files.set(second, "external change");
      },
    );
    await expect(repairExistingObsidianLinks()).rejects.toThrow(
      `Updated: ${first}. Still to update: ${second}`,
    );
    expect(mocks.files.get(second)).toBe("external change");
  });

});
