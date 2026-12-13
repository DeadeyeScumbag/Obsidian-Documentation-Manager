/**
 *
 * @param content
 * @returns
 * @environment
 */
export function getLineEnding(content: string): "\r\n" | "\n" {
  return content.includes("\r\n") ? "\r\n" : "\n";
}
