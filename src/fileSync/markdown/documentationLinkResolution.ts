import path from "node:path";

type LinkPathIndex = Map<string, string[]>;

export interface LinkResolutionIndex {
  pathsByName: LinkPathIndex;
  wikiPathsByName: LinkPathIndex;
  pathsByLocation: LinkPathIndex;
}

/**
 *
 * @param index
 * @param docRoot
 * @param vaultRoot
 * @param overlay
 * @returns
 * @environment Needs review. Observed imports: `node:path`.
 */
export function createDocLinkResolver(
  index: LinkResolutionIndex,
  docRoot: string,
  vaultRoot: string,
  overlay?: {
    path: string;
    name: string;
    file: { aliases?: Set<string> };
    available: boolean;
  },
) {
  const resolveFiles = (target: string): string[] => {
    const absolute = path.resolve(target);
    const candidates = path.extname(absolute)
      ? [absolute]
      : [
          absolute,
          `${absolute}.md`,
          `${absolute}.markdown`,
          path.join(absolute, "index.md"),
        ];
    return candidates.flatMap((candidate) => {
      const key = candidate.toLowerCase();
      const matches = index.pathsByLocation.get(key) ?? [];
      return overlay && !overlay.available && overlay.path.toLowerCase() === key
        ? [...matches, overlay.path]
        : matches;
    });
  };

  const resolveName = (
    index: LinkPathIndex,
    name: string,
    wiki: boolean,
  ): Iterable<string> => {
    const matches = index.get(name) ?? [];
    if (!overlay) return matches;
    return (function* () {
      for (const filePath of matches) {
        if (filePath !== overlay.path) yield filePath;
      }
      if (overlay.name === name || (wiki && overlay.file.aliases?.has(name)))
        yield overlay.path;
    })();
  };

  const resolveWikiTarget = (
    destination: string,
    currentFile: string,
  ): Iterable<string> => {
    if (!destination) return [currentFile];
    if (destination.includes("/")) {
      const vaultRelative = resolveFiles(path.resolve(vaultRoot, destination));
      return vaultRelative.length
        ? vaultRelative
        : resolveFiles(path.resolve(docRoot, destination));
    }
    const name = destination.replace(/\.(?:md|markdown)$/i, "").toLowerCase();
    return resolveName(index.wikiPathsByName, name, true);
  };

  const resolveMarkdownTarget = (
    destination: string,
    currentFile: string,
  ): Iterable<string> => {
    const relative = resolveFiles(
      path.resolve(path.dirname(currentFile), destination),
    );
    if (
      relative.length ||
      destination.startsWith("./") ||
      destination.startsWith("../")
    ) {
      return relative;
    }
    const vaultRelative = resolveFiles(path.resolve(vaultRoot, destination));
    if (vaultRelative.length) return vaultRelative;
    const docsRelative = resolveFiles(path.resolve(docRoot, destination));
    if (docsRelative.length || destination.includes("/")) return docsRelative;
    const name = destination.replace(/\.(?:md|markdown)$/i, "").toLowerCase();
    return resolveName(index.pathsByName, name, false);
  };

  return { resolveWikiTarget, resolveMarkdownTarget };
}
