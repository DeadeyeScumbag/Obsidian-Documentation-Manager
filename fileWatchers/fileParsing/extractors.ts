import { TagList } from "../watcher.types";

export function extractTagBlock(source: string): string | null {
  return source.match(/^(?:\uFEFF)?[ \t]*\/\*[\s\S]*?\*\//)?.[0] ?? null;
}

export function extractTags(commentBlock: string): TagList {
  const results: TagList = new Map();

  for (const line of commentBlock.split(/\r?\n/).slice(1, -1)) {
    const cleanedLine = line.replace(/^\s*\*\s?@?/, "");
    const separatorIndex = cleanedLine.indexOf(":");
    if (separatorIndex === -1) continue;

    results.set(
      cleanedLine.slice(0, separatorIndex).trim(),
      cleanedLine.slice(separatorIndex + 1).trim(),
    );
  }

  return results;
}
