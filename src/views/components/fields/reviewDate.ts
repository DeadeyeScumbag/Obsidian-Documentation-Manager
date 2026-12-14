/**
 * Constructs a UTC date from calendar components.
 * @param year The full year.
 * @param month The zero-based month.
 * @param day The day of the month.
 * @returns The UTC date.
 * @environment node
 */
export function utcDate(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month, day);
  return date;
}

/**
 * Parses a valid review date in year-month-day format.
 * @param value The date string.
 * @returns The UTC date, or undefined if the value is invalid.
 * @environment node
 */
export function parseReviewDate(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (year < 1) return undefined;
  const date = utcDate(year, month, day);
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month &&
    date.getUTCDate() === day
    ? date
    : undefined;
}

/**
 * Inserts date separators and advances selection while editing a review date.
 * @param value The current input value.
 * @param cursor The current cursor position.
 * @param inputType The input event type.
 * @param data The inserted text, if available.
 * @returns The updated value and selection positions.
 * @environment node
 */
export function advanceReviewDateInput(
  value: string,
  cursor: number,
  inputType: string,
  data: string | null,
): { value: string; cursor: number; selectionEnd: number } {
  if (inputType !== "insertText" || !data || data.length !== 1) {
    return { value, cursor, selectionEnd: cursor };
  }
  if (data === "-" && value[cursor - 2] === "-") {
    return {
      value: value.slice(0, cursor - 1) + value.slice(cursor),
      cursor: cursor - 1,
      selectionEnd: cursor - 1,
    };
  }
  if (
    !/^\d$/.test(data) ||
    !(
      (cursor === 4 && /^\d{4}/.test(value)) ||
      (cursor === 7 && /^\d{4}-\d{2}/.test(value))
    )
  ) {
    return { value, cursor, selectionEnd: cursor };
  }
  if (value[cursor] !== "-" && value.length >= 10) {
    return { value, cursor, selectionEnd: cursor };
  }
  const formatted =
    value[cursor] === "-"
      ? value
      : `${value.slice(0, cursor)}-${value.slice(cursor)}`;
  const nextCursor = cursor + 1;
  return {
    value: formatted,
    cursor: nextCursor,
    selectionEnd: /^\d{2}(?:-|$)/.test(formatted.slice(nextCursor))
      ? nextCursor + 2
      : nextCursor,
  };
}

/**
 * Formats the UTC calendar date as year-month-day.
 * @param date The date to format.
 * @returns The formatted date string.
 * @environment node
 */
export function formatDate(date: Date): string {
  return [
    String(date.getUTCFullYear()).padStart(4, "0"),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

/**
 * Formats a date's local calendar components as a review date.
 * @param date The local date to format.
 * @returns The formatted date string.
 * @environment node
 */
export function formatLocalReviewDate(date: Date): string {
  return formatDate(
    utcDate(date.getFullYear(), date.getMonth(), date.getDate()),
  );
}

/**
 * Gets the start of the date's UTC month.
 * @param date The date whose month to use.
 * @returns The first day of that month in UTC.
 * @environment node
 */
export function startOfMonth(date: Date): Date {
  return utcDate(date.getUTCFullYear(), date.getUTCMonth(), 1);
}
