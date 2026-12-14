/**
 * Creates an Obsidian URI that opens a Markdown file by path.
 * @param mdPath The Markdown file path to open.
 * @returns The encoded Obsidian open URI.
 * @environment vscode
 */
export function getObsidianUri(mdPath: string): string {
  return `obsidian://open?path=${encodeURIComponent(mdPath)}`;
}
