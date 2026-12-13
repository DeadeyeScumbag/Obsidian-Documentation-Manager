import { getFenceMarker, updateFence } from "./primitives/codeFence";
import type { MarkdownFence } from "./primitives/codeFence";

/**
 * Checks whether a usage example contains a nonempty fenced code block.
 * @param example The Markdown example.
 * @returns Whether the example contains code.
 * @environment
 */
export function hasUsageExample(example: string | undefined): boolean {
  if (!example) return false;
  let fence: MarkdownFence | undefined;
  let content = false;
  for (const line of example.split(/\r?\n/)) {
    const marker = getFenceMarker(line);
    if (!fence) {
      if (marker) {
        fence = updateFence(marker, fence);
        content = false;
      }
    } else if (marker && !updateFence(marker, fence)) {
      if (content) return true;
      fence = undefined;
    } else if (line.trim()) {
      content = true;
    }
  }
  return false;
}
