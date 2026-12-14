import { hashContent } from "../../hashContent";
import { parseDocLinks } from "./documentationLinkParsing";
import type { ParsedDocumentationLink } from "./documentationLinkParsing";
import { obsidianAliases } from "./obsidianLinks";
import type { ObsidianTarget } from "./obsidianLinks";

export interface CachedLinkFile {
  hash: string;
  aliases?: Set<string>;
  targets?: ObsidianTarget[];
  links?: ParsedDocumentationLink[];
}

/**
 * Populates the selected links and aliases for a cached link file based on its content.
 * @param file The cached link file to populate.
 * @param content The content of the file used to extract links and aliases.
 * @environment Needs review. Observed imports: `./obsidianLinks`, `./documentationLinkParsing`.
 */
export function populateSelectedLinks(
  file: CachedLinkFile,
  content: string,
): void {
  file.aliases ??= new Set(
    obsidianAliases(content).map((alias) => alias.toLowerCase()),
  );
  file.links ??= parseDocLinks(content);
  let lines: string[] | undefined;
  for (const link of file.links) {
    if (link.line === undefined)
      link.line = findDestinationLine(
        (lines ??= content.split(/\r?\n/)),
        link.rawTarget,
        link.range ?? null,
      );
  }
}

/**
 * Determines if a cached link file needs its link content populated.
 * @param file The cached link file to check.
 * @param selected Whether the file is selected for detailed link parsing.
 * @returns `true` if the link content needs to be populated, `false` otherwise.
 * @environment Needs review. Observed imports: `./obsidianLinks`, `./documentationLinkParsing`.
 */
export function needsLinkContent(
  file: CachedLinkFile,
  selected: boolean,
): boolean {
  return (
    !file.aliases ||
    (selected &&
      (!file.links || file.links.some((link) => link.line === undefined)))
  );
}

/**
 * Populates the link content for a cached link file based on its selection status.
 * @param file The cached link file to populate.
 * @param content The content of the file used to extract links and aliases.
 * @param selected Whether the file is selected for detailed link parsing.
 * @environment Needs review. Observed imports: `./obsidianLinks`.
 */
export function populateLinkContent(
  file: CachedLinkFile,
  content: string,
  selected: boolean,
): void {
  if (selected) populateSelectedLinks(file, content);
  else
    file.aliases ??= new Set(
      obsidianAliases(content).map((alias) => alias.toLowerCase()),
    );
}

export class DocLinkCache {
  private files = new Map<string, CachedLinkFile>();

  /**
   * Clears all cached link information.
   * @environment Needs review. Observed imports: none.
   */
  clear(): void {
    this.files.clear();
  }

  /**
   * Removes cached entries not present in the supplied paths.
   * @param paths The file paths to retain.
   * @environment Needs review. Observed imports: none.
   */
  retain(paths: Iterable<string>): void {
    const current = new Set(paths);
    for (const filePath of this.files.keys()) {
      if (!current.has(filePath)) this.files.delete(filePath);
    }
  }

  /**
   * Gets or replaces the cached entry for a file and its current content.
   * @param filePath The file path used as the cache key.
   * @param content The current Markdown content.
   * @returns The cached or newly created entry.
   * @environment Needs review. Observed imports: `../../hashContent`.
   * @param contentHash The optional hash of the content.
   */
  get(filePath: string, content: string, contentHash?: string): CachedLinkFile {
    const hash = contentHash ?? hashContent(content);
    return this.getByHash(filePath, hash);
  }

  /**
   * Checks for local links, retaining parsed links for a subsequent audit.
   * @param filePath The Markdown file path.
   * @param lines The Markdown content split into lines.
   * @param contentHash The optional hash of the content.
   * @param content The current Markdown content.
   * @returns Whether the document has local links.
   * @environment Needs review. Observed imports: `../../hashContent`.
   */
  hasLinks(filePath: string, content: string, contentHash?: string): boolean {
    const hash = contentHash ?? hashContent(content);
    const cached = this.files.get(filePath);
    if (cached?.hash === hash && cached.links) return cached.links.length > 0;
    const links = parseDocLinks(content);
    if (links.length || cached?.hash === hash)
      this.getByHash(filePath, hash).links = links;
    else if (cached) this.files.delete(filePath);
    return links.length > 0;
  }

  /**
   * Gets or creates a cached entry by its content hash.
   * @param filePath The file path used as the cache key.
   * @param hash The hash of the content.
   * @returns The cached or newly created entry.
   * @environment Needs review. Observed imports: `../../hashContent`.
   */
  getByHash(filePath: string, hash: string): CachedLinkFile {
    const cached = this.files.get(filePath);
    if (cached?.hash === hash) return cached;
    const entry: CachedLinkFile = { hash };
    this.files.set(filePath, entry);
    return entry;
  }

  /**
   * Forgets a cached entry if it matches the provided file.
   * @param filePath The file path used as the cache key.
   * @param file The cached file to forget.
   * @environment Needs review. Observed imports: `../../hashContent`.
   */
  forget(filePath: string, file: CachedLinkFile): void {
    if (this.files.get(filePath) === file) this.files.delete(filePath);
  }
}

/**
 * Finds the line containing a link destination within a parsed token range.
 * @param content The Markdown content.
 * @param destination The link destination text.
 * @param range The optional token line range.
 * @returns The zero-based line containing the destination, or the range start.
 */
function findDestinationLine(
  lines: string[],
  destination: string,
  range: [number, number] | null,
): number {
  const start = range?.[0] ?? 0;
  const end = range?.[1] ?? lines.length;
  for (let line = start; line < end; line++) {
    if (lines[line].includes(destination)) return line;
  }
  return start;
}
