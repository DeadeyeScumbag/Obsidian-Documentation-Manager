export function mdCode(content: string, newLine = false): string {
  return `${newLine ? "\n" : ""}<code>${content}</code>`;
}
