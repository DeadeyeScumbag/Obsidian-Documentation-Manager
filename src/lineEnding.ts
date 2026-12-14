/**
 * Determines the line ending used in the given content.
 * @param content The content to check.
 * @returns The line ending ("\r\n" or "\n").
 * @environment vscode
 */
export function getLineEnding(content: string): "\r\n" | "\n" {
  return content.includes("\r\n") ? "\r\n" : "\n";
}
