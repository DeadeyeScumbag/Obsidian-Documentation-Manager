import path from "node:path";

type LinkPathIndex = Map<string, string[]>;

export interface LinkResolutionIndex {
  pathsByName: LinkPathIndex;
  wikiPathsByName: LinkPathIndex;
  pathsByLocation: LinkPathIndex;
}

/**
 * Creates a resolver for documentation links, capable of resolving both wiki-style and markdown-style links based on the provided index and overlay information.
 * @param index The link resolution index containing mappings of paths and wiki paths by name and location.
 * @param docRoot The root directory of the documentation files.
 * @param vaultRoot The root directory of the vault.
 * @param overlay Optional overlay information for the current file, including its path, name, aliases, and availability.
 * @returns An object containing functions to resolve wiki-style and markdown-style link targets.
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

  const resolveMDTarget = (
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

  return { resolveWikiTarget, resolveMDTarget };
}
