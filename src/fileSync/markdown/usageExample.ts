/**
 * Checks whether a usage example contains a nonempty fenced code block.
 * @param example The Markdown example.
 * @returns Whether the example contains code.
 * @environment
 */
export function hasUsageExample(example: string | undefined): boolean {
  if (!example) return false;
  let fence: { character: string; length: number } | undefined;
  let content = false;
  for (const line of example.split(/\r?\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (!fence) {
      if (marker) {
        fence = { character: marker[1][0], length: marker[1].length };
        content = false;
      }
    } else if (
      marker &&
      marker[1][0] === fence.character &&
      marker[1].length >= fence.length &&
      !marker[2].trim()
    ) {
      if (content) return true;
      fence = undefined;
    } else if (line.trim()) {
      content = true;
    }
  }
  return false;
}
