/**
 * Creates an Obsidian URI that opens a Markdown file by path.
 * @param markdownPath The Markdown file path to open.
 * @returns The encoded Obsidian open URI.
 */
export function getObsidianUri(markdownPath: string): string {
  return `obsidian://open?path=${encodeURIComponent(markdownPath)}`;
}
