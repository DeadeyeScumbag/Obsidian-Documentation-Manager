/**
 * Checks if a value is a tuple of two strings.
 * @param value The value to check.
 * @returns True if the value is a [string, string] tuple, false otherwise.
 * @environment vscode
 */
export function isStringPair(value: unknown): value is [string, string] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === "string" &&
    typeof value[1] === "string"
  );
}
