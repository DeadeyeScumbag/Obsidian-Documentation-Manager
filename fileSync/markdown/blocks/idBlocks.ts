export function extractIdBlock(
  markdown: string,
  id: string,
): string | undefined {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<!-- id:${escapedId} -->\\r?\\n([\\s\\S]*?)\\r?\\n<!-- \\/id:${escapedId} -->`,
  );
  return pattern.exec(markdown)?.[1];
}
