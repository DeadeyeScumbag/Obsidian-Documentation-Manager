export interface MarkdownFence {
  character: string;
  length: number;
}

/**
 *
 * @param line
 * @returns
 * @environment
 */
export function getFenceMarker(line: string): RegExpExecArray | null {
  return /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
}

/**
 *
 * @param marker
 * @param fence
 * @returns
 * @environment
 */
export function updateFence(
  marker: RegExpExecArray,
  fence?: MarkdownFence,
): MarkdownFence | undefined {
  if (!fence) return { character: marker[1][0], length: marker[1].length };
  if (
    marker[1][0] === fence.character &&
    marker[1].length >= fence.length &&
    !marker[2].trim()
  )
    return undefined;
  return fence;
}
