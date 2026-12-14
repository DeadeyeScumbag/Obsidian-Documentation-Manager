import { IntRange } from "../../../types";

/**
 * Formats a Markdown heading followed by a horizontal rule.
 * @param content The heading text.
 * @param level The heading level.
 * @returns The formatted heading and rule.
 * @environment node
 */
export function mdHeading(content: string, level: IntRange<1, 6>): string {
  return `\n${"#".repeat(level)} ${content}\n---`;
}
