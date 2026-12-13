/**
 * Escapes special HTML characters in a string to prevent HTML injection.
 * @param value The string to escape.
 * @returns The escaped string with special HTML characters replaced by their corresponding HTML entities.
 * @environment Needs review. Observed imports: none.
 */
export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]!,
  );
}
