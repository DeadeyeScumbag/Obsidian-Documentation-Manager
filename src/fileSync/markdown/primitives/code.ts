/**
 * Wraps content in an HTML code element.
 * @param content The code content.
 * @param newLine Whether to prepend a newline.
 * @returns The formatted code element.
 * @environment node
 */
export function mdCode(content: string, newLine = false): string {
  return `${newLine ? "\n" : ""}<code>${content}</code>`;
}
