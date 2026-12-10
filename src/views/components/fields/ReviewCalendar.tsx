import { formatDate, utcDate } from "./reviewDate";

/**
 * Checks whether a locale exposes week-start information.
 * @param locale The locale to inspect.
 * @returns Whether the locale provides getWeekInfo.
 */
function hasWeekInfo(
  locale: Intl.Locale,
): locale is Intl.Locale & { getWeekInfo(): { firstDay: number } } {
  return "getWeekInfo" in locale && typeof locale.getWeekInfo === "function";
}

/**
 * Renders a localized calendar for selecting a review date.
 * @param param1 The calendar properties.
 * @param param1.id The calendar element identifier.
 * @param param1.month The UTC month to display.
 * @param param1.selected The selected UTC date, if any.
 * @param param1.onMonthChange Receives a newly selected month.
 * @param param1.onSelect Receives the selected date string.
 * @returns The review date calendar.
 * @environment Needs review. Observed imports: `./reviewDate`.
 */
export function ReviewCalendar({
  id,
  month,
  selected,
  onMonthChange,
  onSelect,
}: {
  id: string;
  month: Date;
  selected: Date | undefined;
  onMonthChange(month: Date): void;
  onSelect(date: string): void;
}) {
  const year = month.getUTCFullYear();
  const monthIndex = month.getUTCMonth();
  const locale = new Intl.Locale(
    new Intl.DateTimeFormat().resolvedOptions().locale,
  );
  const weekStart = hasWeekInfo(locale) ? locale.getWeekInfo().firstDay % 7 : 0;
  const firstDay = (month.getUTCDay() - weekStart + 7) % 7;
  const daysInMonth = utcDate(year, monthIndex + 1, 0).getUTCDate();
  const monthLabel = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(month);
  const weekdayFormat = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    timeZone: "UTC",
  });
  const dateFormat = new Intl.DateTimeFormat(undefined, {
    dateStyle: "full",
    timeZone: "UTC",
  });

  return (
    <div
      id={id}
      className="date-calendar"
      role="dialog"
      aria-label="Choose review date"
    >
      <div className="date-calendar-heading">
        <button
          type="button"
          aria-label="Previous month"
          disabled={year === 1 && monthIndex === 0}
          onClick={() => onMonthChange(utcDate(year, monthIndex - 1, 1))}
        >
          &#8249;
        </button>
        <span aria-live="polite">{monthLabel}</span>
        <button
          type="button"
          aria-label="Next month"
          disabled={year === 9999 && monthIndex === 11}
          onClick={() => onMonthChange(utcDate(year, monthIndex + 1, 1))}
        >
          &#8250;
        </button>
      </div>
      <div className="date-calendar-grid">
        {Array.from({ length: 7 }, (_, index) => (
          <span key={`weekday-${index}`} aria-hidden="true">
            {weekdayFormat.format(
              utcDate(year, monthIndex, 1 - firstDay + index),
            )}
          </span>
        ))}
        {Array.from({ length: firstDay }, (_, index) => (
          <span key={`empty-${index}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const date = utcDate(year, monthIndex, index + 1);
          return (
            <button
              type="button"
              key={index}
              aria-label={dateFormat.format(date)}
              aria-pressed={selected?.getTime() === date.getTime()}
              onClick={() => onSelect(formatDate(date))}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
