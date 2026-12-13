import { escapeRegExp } from "../../../escapeRegExp";

/**
 * Extracts content enclosed by matching ID markers.
 * @param markdown The Markdown to search.
 * @param id The marker identifier.
 * @returns The enclosed content, or undefined if the block is absent.
 * @environment
 */
export function extractIdBlock(
  markdown: string,
  id: string,
): string | undefined {
  const escapedId = escapeRegExp(id);
  const pattern = new RegExp(
    `<!-- id:${escapedId} -->\\r?\\n([\\s\\S]*?)\\r?\\n<!-- \\/id:${escapedId} -->`,
  );
  return pattern.exec(markdown)?.[1];
}
