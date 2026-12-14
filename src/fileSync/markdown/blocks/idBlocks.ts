import { escapeRegExp } from "../../../escapeRegExp";

/**
 * Extracts content enclosed by matching ID markers.
 * @param md The Markdown to search.
 * @param id The marker identifier.
 * @returns The enclosed content, or undefined if the block is absent.
 * @environment node
 */
export function extractIdBlock(
  md: string,
  id: string,
): string | undefined {
  const escapedId = escapeRegExp(id);
  const pattern = new RegExp(
    `<!-- id:${escapedId} -->\\r?\\n([\\s\\S]*?)\\r?\\n<!-- \\/id:${escapedId} -->`,
  );
  return pattern.exec(md)?.[1];
}
