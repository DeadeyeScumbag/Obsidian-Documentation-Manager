import MDIt from "markdown-it";
import { describe, expect, it, vi } from "vitest";
import {
  calcDocHealthScore,
  DocLinkIndexCache,
  DocLinkCache,
  inspectDocLinks,
  inspectDocLinksStreamed,
  inspectFuncSection,
  inspectFuncSections,
} from "../src/fileSync/markdown/documentationHealth";
import { hashContent } from "../src/hashContent";
import * as codeFence from "../src/fileSync/markdown/primitives/codeFence";
import * as templateSections from "../src/fileSync/markdown/templateSections";

describe("documentation health helpers", () => {
  it("skips wiki parsing when no wiki-link opener exists", () => {
    const cache = new DocLinkCache();
    const mask = vi.spyOn(templateSections, "maskMDExamples");
    try {
      expect(cache.hasLinks("/vault/plain.md", "# Plain\nNo links.")).toBe(
        false,
      );
      expect(cache.hasLinks("/vault/markdown.md", "[Link](./other.md)")).toBe(
        true,
      );
      expect(mask).not.toHaveBeenCalled();

      expect(
        cache.hasLinks("/vault/example.md", "```md\n[[Example]]\n```"),
      ).toBe(false);
      expect(cache.hasLinks("/vault/wiki.md", "[[Target]]")).toBe(true);
      expect(mask).toHaveBeenCalledTimes(2);
    } finally {
      mask.mockRestore();
    }
  });

  it("detects local links without treating examples or external links as local", async () => {
    const root = "/vault/docs";
    const file = `${root}/source.md`;
    const cache = new DocLinkCache();
    const noLinks = "[external](https://example.com)\n```md\n[[Example]]\n```";
    expect(cache.hasLinks(file, noLinks)).toBe(false);
    expect(cache["files"].size).toBe(0);

    const content = "[missing](./missing.md)\n[[Other#Heading]]";
    expect(cache.hasLinks(file, content)).toBe(true);
    const parse = vi.spyOn(MDIt.prototype, "parse");
    try {
      const read = vi.fn(async () => content);
      const actual = await inspectDocLinksStreamed(
        [{ path: file, hash: hashContent(content) }],
        root,
        [file],
        [file],
        root,
        read,
        cache,
      );
      expect(parse).not.toHaveBeenCalled();
      expect(actual).toEqual(inspectDocLinks([{ path: file, content }], root));
      expect(actual.issues.map((issue) => issue.destination)).toEqual([
        "./missing.md",
        "Other#Heading",
      ]);
    } finally {
      parse.mockRestore();
    }
  });

  it("distinguishes repeated Markdown and wiki links in the same file", () => {
    const filePath = "/workspace/docs/source.md";
    const content = [
      "[valid](./exists.md) [one](./missing.md) [two](./missing.md)",
      "[[Missing|first]] [[Missing|second]]",
      "[reference][ref]",
      "",
      "[ref]: ./missing.md",
    ].join("\n");
    const issues = inspectDocLinks(
      [
        { path: filePath, content },
        { path: "/workspace/docs/exists.md", content: "" },
      ],
      "/workspace/docs",
    ).issues;
    expect(
      issues.map(({ destination, target }) => ({ destination, target })),
    ).toEqual([
      {
        destination: "./missing.md",
        target: { kind: "link", format: "markdown", occurrence: 1 },
      },
      {
        destination: "./missing.md",
        target: { kind: "link", format: "markdown", occurrence: 2 },
      },
      {
        destination: "./missing.md",
        target: { kind: "link", format: "markdown", occurrence: 3 },
      },
      {
        destination: "Missing",
        target: { kind: "link", format: "wiki", occurrence: 0 },
      },
      {
        destination: "Missing",
        target: { kind: "link", format: "wiki", occurrence: 1 },
      },
    ]);
  });

  it("reports lines for many broken links across CRLF documents", () => {
    const root = "/workspace/docs";
    const wikiLines = Array.from(
      { length: 1000 },
      (_, i) => `[[Missing${i}]] [[Missing${i}|again]]`,
    );
    const content = [
      "---",
      "title: Test",
      "---",
      "```md",
      "[[Ignored]]",
      "```",
      "[[https://example.com]]",
      "[first](missing.md) [second](missing.md)",
      "[reference][ref]",
      "",
      "[ref]: missing.md",
      ...wikiLines,
    ].join("\r\n");
    const issues = inspectDocLinks(
      [{ path: `${root}/source.md`, content }],
      root,
    ).issues;
    expect(issues.slice(0, 3).map((issue) => issue.line)).toEqual([7, 7, 7]);
    expect(issues.slice(3).map((issue) => issue.line)).toEqual(
      wikiLines.flatMap((_, i) => [i + 11, i + 11]),
    );
  });

  it("masks closed frontmatter without splitting the entire document", () => {
    const root = "/vault/docs";
    const file = `${root}/source.md`;
    const content =
      "---\r\nnote: [[Hidden]]\r\n...\r\n" +
      "Text\r\n".repeat(5_000) +
      "[[Missing]]";
    const split = vi.spyOn(String.prototype, "split");
    let issues;
    let documentSplits;
    try {
      issues = inspectDocLinks([{ path: file, content }], root).issues;
      documentSplits = split.mock.calls.filter(
        ([separator], i) =>
          String(split.mock.contexts[i]) === content &&
          separator instanceof RegExp &&
          separator.source === "\\r?\\n",
      ).length;
    } finally {
      split.mockRestore();
    }
    expect(
      issues.map(({ line, destination }) => ({ line, destination })),
    ).toEqual([{ line: 5_003, destination: "Missing" }]);
    expect(documentSplits).toBe(0);

    const unclosed = "---\n[[Visible]]";
    expect(
      inspectDocLinks([{ path: file, content: unclosed }], root).issues.map(
        (issue) => issue.destination,
      ),
    ).toEqual(["Visible"]);
  });

  it("reuses unchanged link parsing while rechecking changed and removed targets", () => {
    const root = "/workspace/docs";
    const source = `${root}/source.md`;
    const target = `${root}/target.md`;
    const sourceContent = "[link](./target.md#Old)\n[[Alias#Old]]";
    const files = [
      { path: source, content: sourceContent },
      { path: target, content: "---\naliases: [Alias]\n---\n# Old" },
    ];
    const cache = new DocLinkCache();
    const parse = vi.spyOn(MDIt.prototype, "parse");
    try {
      expect(
        inspectDocLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([]);
      expect(cache.get(source, sourceContent)).not.toHaveProperty("content");
      files[1].content = "---\naliases: [Alias]\n---\n# New";
      expect(
        inspectDocLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([
        {
          filePath: source,
          line: 0,
          destination: "./target.md#Old",
          target: { kind: "link", format: "markdown", occurrence: 0 },
        },
        {
          filePath: source,
          line: 1,
          destination: "Alias#Old",
          target: { kind: "link", format: "wiki", occurrence: 0 },
        },
      ]);
      files[1].content = "---\naliases: [Other]\n---\n# Old";
      expect(
        inspectDocLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([
        {
          filePath: source,
          line: 1,
          destination: "Alias#Old",
          target: { kind: "link", format: "wiki", occurrence: 0 },
        },
      ]);
      files[1].path = `${root}/renamed.md`;
      files[1].content = "---\naliases: [Alias]\n---\n# Old";
      expect(
        inspectDocLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([
        {
          filePath: source,
          line: 0,
          destination: "./target.md#Old",
          target: { kind: "link", format: "markdown", occurrence: 0 },
        },
      ]);
      expect(
        inspectDocLinks([files[0]], root, [source], [source], root, cache)
          .issues,
      ).toHaveLength(2);
      expect(
        parse.mock.calls.filter(([content]) => content === sourceContent),
      ).toHaveLength(1);
      files[0].content = "[link](./renamed.md#Old)";
      expect(
        inspectDocLinks(
          files,
          root,
          files.map((file) => file.path),
          [source],
          root,
          cache,
        ).issues,
      ).toEqual([]);
      expect(
        parse.mock.calls.filter(([content]) => content === files[0].content),
      ).toHaveLength(1);
    } finally {
      parse.mockRestore();
    }
  });

  it("streams link audits with matching results and reuses parsed files", async () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const target = "/vault/target.md";
    const files = [
      {
        path: source,
        content:
          "[[Alias#Heading]]\r\n[bad](./missing.md)\r\n[ref][id]\r\n\r\n[id]: ./missing.md",
      },
      { path: target, content: "---\naliases: [Alias]\n---\n# Heading" },
      { path: "/vault/unused.md", content: "# Unused" },
    ];
    const read = vi.fn(async (filePath: string, hash: string) => {
      const file = files.find((candidate) => candidate.path === filePath);
      if (!file || hashContent(file.content) !== hash)
        throw new Error("Changed");
      return file.content;
    });
    const cache = new DocLinkCache();
    const run = () =>
      inspectDocLinksStreamed(
        files.map((file) => ({
          path: file.path,
          hash: hashContent(file.content),
        })),
        root,
        files.map((file) => file.path),
        [source],
        "/vault",
        read,
        cache,
      );
    const expected = () =>
      inspectDocLinks(
        files,
        root,
        files.map((file) => file.path),
        [source],
        "/vault",
      );
    expect(await run()).toEqual(expected());
    read.mockClear();
    expect(await run()).toEqual(expected());
    expect(read).not.toHaveBeenCalled();

    files[1].content = "---\naliases: [Alias]\n---\n# Changed";
    expect(await run()).toEqual(expected());
    expect(read.mock.calls.map(([file]) => file)).toEqual([target, target]);
  });

  it("reads project audit inputs in bounded batches without changing results", async () => {
    const root = "/vault/docs";
    const files = Array.from({ length: 10 }, (_, i) => ({
      path: `${root}/${i}.md`,
      content: "---\naliases: [Shared]\n---\n# Heading",
    }));
    files.push({
      path: `${root}/source.md`,
      content: "[[Shared#Heading]]\n[[Missing]]",
    });
    const contents = new Map(files.map((file) => [file.path, file.content]));
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = vi.fn(async (filePath: string, hash: string) => {
      if (filePath === files[0].path) await gate;
      const content = contents.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    });
    const cache = new DocLinkCache();
    const run = () =>
      inspectDocLinksStreamed(
        files.map((file) => ({
          path: file.path,
          hash: hashContent(file.content),
        })),
        root,
        files.map((file) => file.path),
        undefined,
        root,
        read,
        cache,
      );
    const audit = run();
    await new Promise<void>((resolve) => setImmediate(resolve));
    const firstBatch = read.mock.calls.length;
    release();
    const expected = inspectDocLinks(files, root);
    expect(await audit).toEqual(expected);
    expect(firstBatch).toBe(8);
    read.mockClear();
    expect(await run()).toEqual(expected);
    expect(read).not.toHaveBeenCalled();
  });

  it("waits for a failed project audit batch before retrying", async () => {
    const root = "/vault/docs";
    const files = [
      { path: `${root}/first.md`, content: "[[Missing]]" },
      { path: `${root}/second.md`, content: "# Other" },
    ];
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = vi.fn(async (filePath: string) => {
      if (filePath === files[0].path) throw new Error("Cannot read document");
      await gate;
      return files[1].content;
    });
    const cache = new DocLinkCache();
    const run = () =>
      inspectDocLinksStreamed(
        files.map((file) => ({
          path: file.path,
          hash: hashContent(file.content),
        })),
        root,
        files.map((file) => file.path),
        undefined,
        root,
        read,
        cache,
      );
    let settled = false;
    const audit = run().finally(() => {
      settled = true;
    });
    void audit.catch(() => undefined);
    await new Promise<void>((resolve) => setImmediate(resolve));
    const settledBeforeRelease = settled;
    release();
    await expect(audit).rejects.toThrow("Cannot read document");
    expect(settledBeforeRelease).toBe(false);
    read.mockImplementation(
      async (filePath: string) =>
        files.find((file) => file.path === filePath)!.content,
    );
    expect(await run()).toEqual(inspectDocLinks(files, root));
  });

  it("reuses vault indexes across selected documents without leaking their content", async () => {
    const root = "/vault/docs";
    const first = `${root}/first.md`;
    const second = `${root}/second.md`;
    const fresh = `${root}/fresh.md`;
    const disk = new Map([
      [first, "---\naliases: [Old]\n---\n# Old"],
      [second, "[[Old#Old]]\n[[New#New]]\n[picture](../image.png)"],
      [`${root}/one/note.md`, "# One"],
      [`${root}/two/note.md`, "# Two"],
    ]);
    const originalEntries = [...disk].map(([filePath, content]) => ({
      path: filePath,
      hash: hashContent(content),
    }));
    const originalPaths = [...disk.keys(), "/vault/image.png"];
    let entryScans = 0;
    let pathScans = 0;
    const entries = new Proxy(originalEntries, {
      get(target, key, receiver) {
        if (key === Symbol.iterator) entryScans++;
        return Reflect.get(target, key, receiver);
      },
    });
    const paths = new Proxy(originalPaths, {
      get(target, key, receiver) {
        if (key === Symbol.iterator) pathScans++;
        return Reflect.get(target, key, receiver);
      },
    });
    const vault = { entries, paths };
    const read = vi.fn(async (filePath: string, hash: string) => {
      const content = disk.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    });
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const audit = async (filePath: string, content: string) => {
      const actual = await index.inspect(
        vault,
        filePath,
        content,
        hashContent(content),
        root,
        "/vault",
        read,
        cache,
      );
      const files = [...disk]
        .filter(([candidate]) => candidate !== filePath)
        .map(([candidate, text]) => ({ path: candidate, content: text }));
      files.push({ path: filePath, content });
      const available = originalPaths.includes(filePath)
        ? originalPaths
        : [...originalPaths, filePath];
      expect(actual).toEqual(
        inspectDocLinks(files, root, available, [filePath], "/vault"),
      );
      return actual;
    };

    const overlay =
      "---\naliases: [New]\n---\n# New\n[[New#New]]\n[[Old#Old]]\n[[note#Two]]";
    expect(
      (await audit(first, overlay)).issues.map((issue) => issue.destination),
    ).toEqual(["Old#Old"]);
    expect(entryScans).toBe(1);
    expect(pathScans).toBe(1);
    const secondReport = await audit(second, disk.get(second)!);
    expect(secondReport.issues.map((issue) => issue.destination)).toEqual([
      "New#New",
    ]);
    expect(
      read.mock.calls.filter(([filePath]) => filePath === first),
    ).toHaveLength(2);
    await audit(
      fresh,
      "---\naliases: [Fresh]\n---\n# Self\n[[Fresh#Self]]\n[[Old#Old]]",
    );
    expect(cache["files"].has(fresh)).toBe(false);
    expect(entryScans).toBe(1);
    expect(pathScans).toBe(1);
  });

  it("rebuilds the document link index when the vault changes", async () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const target = `${root}/target.md`;
    const sourceContent = "[[Alias#Heading]]";
    const disk = new Map([
      [source, sourceContent],
      [target, "---\naliases: [Alias]\n---\n# Heading"],
    ]);
    const vault = () => ({
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    });
    const read = async (filePath: string, hash: string) => {
      const content = disk.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    };
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const run = (current: ReturnType<typeof vault>) =>
      index.inspect(
        current,
        source,
        sourceContent,
        hashContent(sourceContent),
        root,
        "/vault",
        read,
        cache,
      );
    expect((await run(vault())).issues).toEqual([]);
    disk.set(target, "---\naliases: [Other]\n---\n# Heading");
    expect(
      (await run(vault())).issues.map((issue) => issue.destination),
    ).toEqual(["Alias#Heading"]);
  });

  it("reads aliases in bounded batches while preserving vault order", async () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const targets = Array.from(
      { length: 10 },
      (_, i) => `${root}/${i}.md`,
    );
    const disk = new Map(
      targets.map((file) => [file, "---\naliases: [Shared]\n---"]),
    );
    disk.set(source, "[[Shared]]");
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = vi.fn(async (filePath: string) => {
      if (filePath === targets[0]) await gate;
      return disk.get(filePath)!;
    });
    const index = new DocLinkIndexCache();
    const audit = index.inspect(
      vault,
      source,
      disk.get(source)!,
      hashContent(disk.get(source)!),
      root,
      "/vault",
      read,
      new DocLinkCache(),
    );
    await new Promise<void>((resolve) => setImmediate(resolve));
    const firstBatch = read.mock.calls.length;
    release();

    expect((await audit).issues).toEqual([]);
    expect(firstBatch).toBe(8);
    const prepared = await index["current"]!.index;
    expect(prepared.wikiPathsByName.get("shared")).toEqual(targets);
  });

  it("shares deferred alias reads across concurrent document audits", async () => {
    const root = "/vault/docs";
    const first = `${root}/first.md`;
    const second = `${root}/second.md`;
    const third = `${root}/third.md`;
    const disk = new Map([
      [first, "---\naliases: [Old]\n---\n# Heading"],
      [second, "[[Old]]"],
      [third, "[[Old]]"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = vi.fn(async (filePath: string, hash: string) => {
      if (filePath === first) await gate;
      const content = disk.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    });
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const run = (filePath: string, content: string) =>
      index.inspect(
        vault,
        filePath,
        content,
        hashContent(content),
        root,
        "/vault",
        read,
        cache,
      );
    await run(first, "---\naliases: [New]\n---\n[[New]]");
    const next = run(second, disk.get(second)!);
    const other = run(third, disk.get(third)!);
    await vi.waitFor(() =>
      expect(
        read.mock.calls.filter(([filePath]) => filePath === first),
      ).toHaveLength(1),
    );
    release();
    expect((await next).issues).toEqual([]);
    expect((await other).issues).toEqual([]);
    expect(
      read.mock.calls.filter(([filePath]) => filePath === first),
    ).toHaveLength(1);
  });

  it("does not read deferred aliases for Markdown-only links", async () => {
    const root = "/vault/docs";
    const first = `${root}/first.md`;
    const second = `${root}/second.md`;
    const disk = new Map([
      [first, "---\naliases: [Old]\n---\n# Heading"],
      [second, "[first](./first.md)"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    const read = vi.fn(async (filePath: string, hash: string) => {
      const content = disk.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    });
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    await index.inspect(
      vault,
      first,
      "[[New]]",
      hashContent("[[New]]"),
      root,
      "/vault",
      read,
      cache,
    );
    read.mockClear();
    expect(
      (
        await index.inspect(
          vault,
          second,
          disk.get(second)!,
          hashContent(disk.get(second)!),
          root,
          "/vault",
          read,
          cache,
        )
      ).issues,
    ).toEqual([]);
    expect(read).not.toHaveBeenCalled();
    expect(
      (
        await index.inspect(
          vault,
          second,
          "[[Old]]",
          hashContent("[[Old]]"),
          root,
          "/vault",
          read,
          cache,
        )
      ).issues,
    ).toEqual([]);
    expect(read.mock.calls.map(([filePath]) => filePath)).toEqual([first]);
  });

  it("reuses selected aliases when the supplied content matches the vault", async () => {
    const root = "/vault/docs";
    const first = `${root}/first.md`;
    const second = `${root}/second.md`;
    const disk = new Map([
      [first, "---\naliases: [Alias]\n---\n[[Alias]]"],
      [second, "[[Alias]]"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    const read = vi.fn(async (filePath: string) => disk.get(filePath)!);
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    for (const filePath of [first, second]) {
      const content = disk.get(filePath)!;
      expect(
        (
          await index.inspect(
            vault,
            filePath,
            content,
            hashContent(content),
            root,
            "/vault",
            read,
            cache,
          )
        ).issues,
      ).toEqual([]);
    }
    expect(read.mock.calls.filter(([filePath]) => filePath === first)).toEqual(
      [],
    );
  });

  it("stops searching duplicate aliases after the first matching target", async () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const disk = new Map(
      Array.from({ length: 500 }, (_, i) => [
        `${root}/${i}.md`,
        "---\naliases: [Shared]\n---",
      ]),
    );
    disk.set(source, "[[Shared]]");
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const content = disk.get(source)!;
    const read = async (filePath: string) => disk.get(filePath)!;
    await index.inspect(
      vault,
      source,
      content,
      hashContent(content),
      root,
      "/vault",
      read,
      cache,
    );
    const prepared = await index["current"]!.index;
    const matches = prepared.wikiPathsByName.get("shared")!;
    let visited = 0;
    prepared.wikiPathsByName.set(
      "shared",
      new Proxy(matches, {
        get(target, key, receiver) {
          if (typeof key === "string" && /^\d+$/.test(key)) visited++;
          return Reflect.get(target, key, receiver);
        },
      }),
    );

    expect(
      (
        await index.inspect(
          vault,
          source,
          content,
          hashContent(content),
          root,
          "/vault",
          read,
          cache,
        )
      ).issues,
    ).toEqual([]);
    expect(visited).toBeLessThan(3);
  });

  it("retries a failed vault index build", async () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const target = `${root}/target.md`;
    const disk = new Map([
      [source, "[[Alias]]"],
      [target, "---\naliases: [Alias]\n---"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    const read = vi
      .fn()
      .mockRejectedValueOnce(new Error("Cannot read vault"))
      .mockImplementation(async (filePath: string) => disk.get(filePath)!);
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const run = () =>
      index.inspect(
        vault,
        source,
        disk.get(source)!,
        hashContent(disk.get(source)!),
        root,
        "/vault",
        read,
        cache,
      );
    await expect(run()).rejects.toThrow("Cannot read vault");
    expect((await run()).issues).toEqual([]);
  });

  it("settles concurrent alias reads before retrying a failed index build", async () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const first = `${root}/first.md`;
    const second = `${root}/second.md`;
    const disk = new Map([
      [source, "[[Shared]]"],
      [first, "---\naliases: [Shared]\n---"],
      [second, "---\naliases: [Other]\n---"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = vi.fn(async (filePath: string) => {
      if (filePath === first) throw new Error("Cannot read aliases");
      await gate;
      return disk.get(filePath)!;
    });
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const run = () =>
      index.inspect(
        vault,
        source,
        disk.get(source)!,
        hashContent(disk.get(source)!),
        root,
        "/vault",
        read,
        cache,
      );
    let settled = false;
    const audit = run().finally(() => {
      settled = true;
    });
    void audit.catch(() => undefined);
    await new Promise<void>((resolve) => setImmediate(resolve));
    const settledBeforeRelease = settled;
    release();
    await expect(audit).rejects.toThrow("Cannot read aliases");
    expect(settledBeforeRelease).toBe(false);
    read.mockImplementation(async (filePath: string) => disk.get(filePath)!);
    expect((await run()).issues).toEqual([]);
  });

  it("retries deferred alias reads after a failure", async () => {
    const root = "/vault/docs";
    const first = `${root}/first.md`;
    const second = `${root}/second.md`;
    const disk = new Map([
      [first, "---\naliases: [Old]\n---\n# Heading"],
      [second, "[[Old]]"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    let failed = false;
    const read = async (filePath: string, hash: string) => {
      if (filePath === first && !failed) {
        failed = true;
        throw new Error("Cannot read aliases");
      }
      const content = disk.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    };
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    const run = (filePath: string, content: string) =>
      index.inspect(
        vault,
        filePath,
        content,
        hashContent(content),
        root,
        "/vault",
        read,
        cache,
      );
    await run(first, "[[New]]");
    await expect(run(second, disk.get(second)!)).rejects.toThrow(
      "Cannot read aliases",
    );
    expect((await run(second, disk.get(second)!)).issues).toEqual([]);
  });

  it("preserves vault order when deferred aliases have multiple targets", async () => {
    const root = "/vault/docs";
    const first = `${root}/first.md`;
    const other = `${root}/other.md`;
    const consumer = `${root}/consumer.md`;
    const disk = new Map([
      [first, "---\naliases: [Shared]\n---\n# Heading"],
      [other, "---\naliases: [Shared]\n---\n# Heading"],
      [consumer, "[[Shared#Heading]]"],
    ]);
    const vault = {
      entries: [...disk].map(([filePath, content]) => ({
        path: filePath,
        hash: hashContent(content),
      })),
      paths: [...disk.keys()],
    };
    let firstReads = 0;
    const read = async (filePath: string, hash: string) => {
      if (filePath === first && ++firstReads === 2)
        throw new Error("Target changed");
      const content = disk.get(filePath);
      if (content === undefined || hashContent(content) !== hash)
        throw new Error("Changed");
      return content;
    };
    const index = new DocLinkIndexCache();
    const cache = new DocLinkCache();
    await index.inspect(
      vault,
      first,
      "[[New]]",
      hashContent("[[New]]"),
      root,
      "/vault",
      read,
      cache,
    );
    await expect(
      index.inspect(
        vault,
        consumer,
        disk.get(consumer)!,
        hashContent(disk.get(consumer)!),
        root,
        "/vault",
        read,
        cache,
      ),
    ).rejects.toThrow("Target changed");
  });

  it("finds empty descriptions and missing examples within a function section", () => {
    const section = [
      "# save",
      "---",
      "<!-- id:functionDescription -->",
      "",
      "<!-- /id:functionDescription -->",
      "## Props",
      "---",
      "<!-- id:example -->",
      "",
      "<!-- /id:example -->",
      "```md",
      "# Not another function",
      "```",
      "# next",
      "---",
    ].join("\n");

    expect(inspectFuncSection(section, "save")).toMatchObject({
      line: 0,
      description: "",
      descriptionLine: 2,
      example: "",
    });
  });

  it("indexes function sections without changing individual lookup results", () => {
    const md = [
      "# first",
      "<!-- id:functionDescription -->",
      "First.",
      "<!-- /id:functionDescription -->",
      "<!-- id:function-sideEffects -->",
      "Updates state.",
      "<!-- /id:function-sideEffects -->",
      "```md",
      "# hidden",
      "```",
      "# second",
      "<!-- id:functionDescription -->",
      "Second.",
      "<!-- /id:functionDescription -->",
      "# first",
      "Duplicate.",
      "# incomplete",
      "<!-- id:function-environment -->",
      "No closing marker.",
      "# last",
    ].join("\r\n");
    const names = [
      "first",
      "second",
      "hidden",
      "incomplete",
      "last",
      "missing",
    ];
    const sections = inspectFuncSections(md, names);
    for (const name of names)
      expect(sections.get(name)).toEqual(
        inspectFuncSection(md, name),
      );
  });

  it("preserves individual lookups for headings and fences inside detail blocks", () => {
    const md = [
      "# outer",
      "<!-- id:function-sideEffects -->",
      "# inner",
      "```md",
      "# fenced",
      "```",
      "<!-- /id:function-sideEffects -->",
      "# after",
    ].join("\n");
    const names = ["outer", "inner", "fenced", "after"];
    const sections = inspectFuncSections(md, names);
    for (const name of names)
      expect(sections.get(name)).toEqual(
        inspectFuncSection(md, name),
      );
  });

  it("indexes headings inside details as independent lookup targets", () => {
    const md = [
      "# outer",
      "<!-- id:function-sideEffects -->",
      "# inner",
      "Nested detail.",
      "<!-- /id:function-sideEffects -->",
      "# after",
    ].join("\n");
    const names = ["outer", "inner", "after"];
    const sections = inspectFuncSections(md, names);
    for (const name of names)
      expect(sections.get(name)).toEqual(
        inspectFuncSection(md, name),
      );
  });

  it("matches individual lookups with mixed and incomplete markers", () => {
    const lines = [
      "# alpha",
      "# beta",
      "# other",
      "text",
      "```",
      "~~~",
      "<!-- id:function-sideEffects -->",
      "<!-- /id:function-sideEffects -->",
      "<!-- id:function-environment -->",
      "<!-- /id:function-environment -->",
      "<!-- id:functionDescription -->",
      "<!-- /id:functionDescription -->",
    ];
    let seed = 42;
    for (let sample = 0; sample < 200; sample++) {
      const md = Array.from({ length: 24 }, () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return lines[seed % lines.length];
      }).join(sample % 2 ? "\r\n" : "\n");
      const names = ["alpha", "beta", "other", "missing"];
      const sections = inspectFuncSections(md, names);
      for (const name of names)
        expect(sections.get(name)).toEqual(
          inspectFuncSection(md, name),
        );
    }
  });

  it("indexes many function sections with a linear number of fence checks", () => {
    const count = 128;
    const lines = Array.from({ length: count }, (_, i) => [
      `# function${i}`,
      "<!-- id:functionDescription -->",
      `Description ${i}.`,
      "<!-- /id:functionDescription -->",
      "<!-- id:function-sideEffects -->",
      "# Nested detail",
      "<!-- /id:function-sideEffects -->",
    ]).flat();
    const fenceChecks = vi.spyOn(codeFence, "getFenceMarker");
    try {
      const sections = inspectFuncSections(
        lines.join("\n"),
        Array.from({ length: count }, (_, i) => `function${i}`),
      );
      expect(sections.size).toBe(count);
      expect(sections.get("function127")?.description).toBe("Description 127.");
      expect(fenceChecks.mock.calls.length).toBeGreaterThan(lines.length);
      expect(fenceChecks.mock.calls.length).toBeLessThanOrEqual(
        lines.length * 3,
      );
    } finally {
      fenceChecks.mockRestore();
    }
  });

  it("resolves Obsidian and generated links from the vault or documentation root", () => {
    const root = "/vault/docs";
    const current = `${root}/src/views/components/display/CompletionSummary.md`;
    const files = [
      {
        path: current,
        content: [
          "---",
          "whereUsed:",
          '  - "[ActivityPanel](src/views/components/ActivityPanel.md)"',
          "---",
          "[vault](shared/guide.md#Overview)",
          "[short](guide.md)",
          "[[shared/guide#Overview]]",
          "[explicit missing](./guide.md)",
          "[missing](shared/missing.md)",
          "[missing anchor](shared/guide.md#Missing)",
        ].join("\n"),
      },
      {
        path: `${root}/src/views/components/ActivityPanel.md`,
        content: "# ActivityPanel",
      },
      { path: "/vault/shared/guide.md", content: "# Overview" },
    ];

    expect(
      inspectDocLinks(
        files,
        root,
        files.map(({ path }) => path),
        [current],
        "/vault",
      ).issues,
    ).toEqual([
      {
        filePath: current,
        line: 7,
        destination: "./guide.md",
        target: { kind: "link", format: "markdown", occurrence: 3 },
      },
      {
        filePath: current,
        line: 8,
        destination: "shared/missing.md",
        target: { kind: "link", format: "markdown", occurrence: 4 },
      },
      {
        filePath: current,
        line: 9,
        destination: "shared/guide.md#Missing",
        target: { kind: "link", format: "markdown", occurrence: 5 },
      },
    ]);
  });

  it("uses a relative Markdown target before a same-named vault target", () => {
    const files = [
      {
        path: "/vault/docs/nested/source.md",
        content: "[link](target.md#Vault)",
      },
      { path: "/vault/docs/nested/target.md", content: "# Local" },
      { path: "/vault/target.md", content: "# Vault" },
    ];

    expect(
      inspectDocLinks(
        files,
        "/vault/docs",
        files.map(({ path }) => path),
        undefined,
        "/vault",
      ).issues,
    ).toEqual([
      {
        filePath: files[0].path,
        line: 0,
        destination: "target.md#Vault",
        target: { kind: "link", format: "markdown", occurrence: 0 },
      },
    ]);
  });

  it("resolves case-insensitive paths and duplicate names or aliases with anchors", () => {
    const root = "/vault/docs";
    const source = `${root}/source.md`;
    const files = [
      {
        path: source,
        content: "[[shared#Right]]\n[[alias#Right]]\n[link](./NOTE#Right)",
      },
      {
        path: `${root}/a/shared.md`,
        content: "---\naliases: [Alias]\n---\n# Wrong",
      },
      {
        path: `${root}/b/shared.md`,
        content: "---\naliases: [alias]\n---\n# Right",
      },
      { path: `${root}/note`, content: "# Wrong" },
      { path: `${root}/note.md`, content: "# Right" },
    ];

    expect(inspectDocLinks(files, root).issues).toEqual([]);
  });

  it("reports broken relative and Obsidian links but ignores valid and external links", () => {
    const root = "/workspace/docs";
    const files = [
      {
        path: `${root}/guide.md`,
        content: [
          "---",
          "title: Guide",
          "---",
          "[valid](./reference.md)",
          "[missing](./absent.md)",
          "[external](https://example.com)",
          "[[Reference]]",
          "[[Missing note]]",
          "[bad anchor](./reference.md#missing)",
          "[valid anchor](./reference.md#Reference)",
          "[[Ref]]",
          "```md",
          "[code](./not-a-real-link.md)",
          "```",
        ].join("\n"),
      },
      {
        path: `${root}/reference.md`,
        content: "---\naliases: [Ref]\n---\n# Reference",
      },
      { path: `${root}/nested/Reference.md`, content: "# Duplicate title" },
      { path: `${root}/asset.pdf`, content: "" },
    ];
    files[0].content += "\n[asset](./asset.pdf)";

    expect(inspectDocLinks(files, root).issues).toEqual([
      {
        filePath: `${root}/guide.md`,
        line: 4,
        destination: "./absent.md",
        target: { kind: "link", format: "markdown", occurrence: 1 },
      },
      {
        filePath: `${root}/guide.md`,
        line: 8,
        destination: "./reference.md#missing",
        target: { kind: "link", format: "markdown", occurrence: 2 },
      },
      {
        filePath: `${root}/guide.md`,
        line: 7,
        destination: "Missing note",
        target: { kind: "link", format: "wiki", occurrence: 1 },
      },
    ]);
  });

  it("scores a missing paired document as zero", () => {
    expect(
      calcDocHealthScore(false, [
        {
          key: "jsdoc",
          label: "JSDoc",
          passed: 1,
          total: 1,
          weight: 20,
        },
      ]),
    ).toBe(0);
  });

  it("normalizes the weighted score across documentation checks", () => {
    expect(
      calcDocHealthScore(true, [
        {
          key: "jsdoc",
          label: "JSDoc",
          passed: 0,
          total: 1,
          weight: 20,
        },
        {
          key: "description",
          label: "Generated descriptions",
          passed: 1,
          total: 1,
          weight: 10,
        },
        {
          key: "example",
          label: "Usage examples",
          passed: 1,
          total: 1,
          weight: 10,
        },
        {
          key: "link",
          label: "Internal links",
          passed: 0,
          total: 0,
          weight: 10,
        },
      ]),
    ).toBe(60);
  });
});
