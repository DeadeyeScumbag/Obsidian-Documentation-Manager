import { constants } from "node:fs";
import type { Memento } from "vscode";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  files: new Map<string, string>(),
  directories: new Set<string>(),
  failCopy: false,
}));

vi.mock("node:fs/promises", () => ({
  default: {
    readdir: async (
      directory: string,
      options?: { withFileTypes: boolean },
    ) => {
      if (!mocks.directories.has(directory)) {
        throw Object.assign(new Error("Directory not found"), {
          code: "ENOENT",
        });
      }
      const names = [
        ...new Set(
          [...mocks.files.keys(), ...mocks.directories]
            .filter((file) => file.startsWith(`${directory}/`))
            .map((file) => file.slice(directory.length + 1).split("/")[0]),
        ),
      ];
      return options?.withFileTypes
        ? names.map((name) => ({
            name,
            isFile: () => mocks.files.has(`${directory}/${name}`),
            isDirectory: () => mocks.directories.has(`${directory}/${name}`),
          }))
        : names;
    },
    mkdir: async (directory: string) => {
      const parts = directory.split("/");
      for (let index = 2; index <= parts.length; index++) {
        mocks.directories.add(parts.slice(0, index).join("/"));
      }
    },
    stat: async (directory: string) => {
      if (!mocks.directories.has(directory)) {
        throw Object.assign(new Error("Directory not found"), {
          code: "ENOENT",
        });
      }
      return {};
    },
    realpath: async (directory: string) => directory,
    copyFile: async (source: string, destination: string, flags: number) => {
      if (mocks.failCopy) throw new Error("Copy failed");
      if (flags === constants.COPYFILE_EXCL && mocks.files.has(destination)) {
        throw Object.assign(new Error("Already exists"), { code: "EEXIST" });
      }
      const content = mocks.files.get(source);
      if (content === undefined) throw new Error("Source missing");
      mocks.files.set(destination, content);
    },
    unlink: async (file: string) => {
      mocks.files.delete(file);
    },
  },
}));

import {
  createDefaultTemplates,
  getExistingDefaultTemplates,
  initializeDefaultTemplates,
} from "../src/commands/defaultTemplates";

describe("default templates", () => {
  const values = new Map<string, unknown>();
  const storage: Memento = {
    keys: () => [...values.keys()],
    get<T>(key: string, defaultValue?: T): T | undefined {
      return values.has(key) ? (values.get(key) as T) : defaultValue;
    },
    update: async (key: string, value: unknown) => {
      values.set(key, value);
    },
  };

  beforeEach(() => {
    values.clear();
    mocks.files.clear();
    mocks.directories.clear();
    mocks.directories.add("/extension/templates");
    mocks.files.set("/extension/templates/generic.md", "default generic");
    mocks.files.set("/extension/templates/button.md", "default button");
    mocks.failCopy = false;
  });

  it("initializes once per workspace root without replacing existing templates", async () => {
    mocks.directories.add("/workspace/templates");
    mocks.files.set("/workspace/templates/generic.md", "custom");
    await initializeDefaultTemplates(
      storage,
      "/workspace",
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.get("/workspace/templates/generic.md")).toBe("custom");
    expect(mocks.files.get("/workspace/templates/button.md")).toBe(
      "default button",
    );

    mocks.files.delete("/workspace/templates/button.md");
    await initializeDefaultTemplates(
      storage,
      "/workspace",
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.has("/workspace/templates/button.md")).toBe(false);
    await initializeDefaultTemplates(
      storage,
      "/other",
      "/extension/templates",
      "/other/templates",
    );
    expect(mocks.files.get("/other/templates/button.md")).toBe(
      "default button",
    );
  });

  it("restores missing templates or replaces existing templates when requested", async () => {
    mocks.directories.add("/workspace/templates");
    mocks.files.set("/workspace/templates/generic.md", "custom");
    expect(
      await getExistingDefaultTemplates(
        "/extension/templates",
        "/workspace/templates",
      ),
    ).toEqual(["generic.md"]);
    expect(
      await createDefaultTemplates(
        "/extension/templates",
        "/workspace/templates",
      ),
    ).toBe(1);
    expect(mocks.files.get("/workspace/templates/generic.md")).toBe("custom");
    expect(
      await createDefaultTemplates(
        "/extension/templates",
        "/workspace/templates",
        true,
      ),
    ).toBe(2);
    expect(mocks.files.get("/workspace/templates/generic.md")).toBe(
      "default generic",
    );
  });

  it("does not automatically retry after an initial copy fails", async () => {
    mocks.failCopy = true;
    await expect(
      initializeDefaultTemplates(
        storage,
        "/workspace",
        "/extension/templates",
        "/workspace/templates",
      ),
    ).rejects.toThrow("Copy failed");
    mocks.failCopy = false;
    await initializeDefaultTemplates(
      storage,
      "/workspace",
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.has("/workspace/templates/generic.md")).toBe(false);
    await createDefaultTemplates(
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.get("/workspace/templates/generic.md")).toBe(
      "default generic",
    );
  });

  it("does not copy templates over their own source", async () => {
    await expect(
      createDefaultTemplates(
        "/extension/templates",
        "/extension/templates",
        true,
      ),
    ).rejects.toThrow("default template source");
    expect(mocks.files.get("/extension/templates/generic.md")).toBe(
      "default generic",
    );
  });

  it("copies nested templates and migrates existing flat defaults without changing content", async () => {
    mocks.files.delete("/extension/templates/button.md");
    mocks.directories.add("/extension/templates/react-native");
    mocks.files.set(
      "/extension/templates/react-native/button.md",
      "default button",
    );
    mocks.directories.add("/workspace/templates");
    mocks.files.set("/workspace/templates/button.md", "custom button");
    values.set("defaultTemplatesInitialized:/workspace", true);

    await initializeDefaultTemplates(
      storage,
      "/workspace",
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.get("/workspace/templates/react-native/button.md")).toBe(
      "custom button",
    );
    expect(mocks.files.has("/workspace/templates/button.md")).toBe(false);
    expect(mocks.files.has("/workspace/templates/generic.md")).toBe(false);
    await createDefaultTemplates(
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.get("/workspace/templates/react-native/button.md")).toBe(
      "custom button",
    );
    expect(mocks.files.get("/workspace/templates/generic.md")).toBe(
      "default generic",
    );
  });

  it("organizes pre-existing flat templates during first initialization", async () => {
    mocks.files.delete("/extension/templates/button.md");
    mocks.directories.add("/extension/templates/react-native");
    mocks.files.set(
      "/extension/templates/react-native/button.md",
      "default button",
    );
    mocks.directories.add("/workspace/templates");
    mocks.files.set("/workspace/templates/button.md", "custom button");
    await initializeDefaultTemplates(
      storage,
      "/workspace",
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.get("/workspace/templates/react-native/button.md")).toBe(
      "custom button",
    );
    expect(mocks.files.has("/workspace/templates/button.md")).toBe(false);
  });

  it("rejects duplicate component names instead of overwriting either template", async () => {
    mocks.directories.add("/workspace/templates");
    mocks.directories.add("/workspace/templates/react-native");
    mocks.files.set("/workspace/templates/button.md", "flat");
    mocks.files.set("/workspace/templates/react-native/button.md", "nested");
    await expect(
      createDefaultTemplates("/extension/templates", "/workspace/templates"),
    ).rejects.toThrow('Duplicate template "button"');
    expect(mocks.files.get("/workspace/templates/button.md")).toBe("flat");
    expect(mocks.files.get("/workspace/templates/react-native/button.md")).toBe(
      "nested",
    );
  });

  it("installs shared fragments without treating similarly named components as duplicates", async () => {
    mocks.directories.add("/extension/templates/_fragments");
    mocks.files.set("/extension/templates/_fragments/button.md", "shared");
    await createDefaultTemplates(
      "/extension/templates",
      "/workspace/templates",
    );
    expect(mocks.files.get("/workspace/templates/button.md")).toBe(
      "default button",
    );
    expect(mocks.files.get("/workspace/templates/_fragments/button.md")).toBe(
      "shared",
    );
  });
});
