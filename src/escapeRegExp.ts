/**
 * Escapes special characters in a string for use in a regular expression.
 * @param value The string to escape for use in a regular expression.
 * @returns The escaped string, safe for use in a regular expression.
 * @environment Needs review. Observed imports: none.
 */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
