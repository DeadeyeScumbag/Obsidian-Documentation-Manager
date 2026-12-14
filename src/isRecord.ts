/**
 * Checks if a value is a plain object (record).
 * @param value The value to check.
 * @returns True if the value is a record, false otherwise.
 * @environment vscode
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
