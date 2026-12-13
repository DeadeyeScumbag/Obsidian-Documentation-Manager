export interface MDFence {
  character: string;
  length: number;
}

/**
 * Gets the fence marker from a line of markdown.
 * @param line The line of markdown to inspect.
 * @returns The result of the regular expression match, or null if no fence marker is found.
 * @environment Needs review. Observed imports: none.
 */
export function getFenceMarker(line: string): RegExpExecArray | null {
  return /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
}

/**
 * Updates the fence information based on a new marker.
 * @param marker The regular expression match for the fence marker.
 * @param fence The existing fence information, if any.
 * @returns The updated fence information, or undefined if no update is needed.
 * @environment Needs review. Observed imports: none.
 */
export function updateFence(
  marker: RegExpExecArray,
  fence?: MDFence,
): MDFence | undefined {
  if (!fence) return { character: marker[1][0], length: marker[1].length };
  if (
    marker[1][0] === fence.character &&
    marker[1].length >= fence.length &&
    !marker[2].trim()
  )
    return undefined;
  return fence;
}
