import { useEffect, useId, useRef, useState } from "react";
import {
  advanceReviewDateInput,
  formatLocalReviewDate,
  parseReviewDate,
  startOfMonth,
  utcDate,
} from "./reviewDate";
import { ReviewCalendar } from "./ReviewCalendar";
export {
  advanceReviewDateInput,
  formatLocalReviewDate,
  parseReviewDate,
} from "./reviewDate";

/**
 * Renders a validated review date input with a calendar picker.
 * @param param1 The review date field properties.
 * @param param1.value The current date string.
 * @param param1.onChange Receives the edited or selected date.
 * @returns The review date field.
 * @environment Needs review. Observed imports: `react`, `./reviewDate`, `./ReviewCalendar`. Observed runtime references: `document`.
 */
export function ReviewDateField({
  value,
  onChange,
}: {
  value: string;
  onChange(value: string): void;
}) {
  const inputId = useId();
  const calendarId = useId();
  const errorId = useId();
  const field = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const suppressOpen = useRef(false);
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return startOfMonth(
      parseReviewDate(value) ?? utcDate(now.getFullYear(), now.getMonth(), 1),
    );
  });
  const selected = parseReviewDate(value);

  useEffect(() => {
    const date = parseReviewDate(value);
    input.current?.setCustomValidity(
      value && !date ? "Enter a valid date in YYYY-MM-DD format." : "",
    );
    if (date) setMonth(startOfMonth(date));
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !field.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  const closeCalendar = () => {
    setOpen(false);
    suppressOpen.current = true;
    input.current?.focus();
    suppressOpen.current = false;
  };
  const selectDate = (date: string) => {
    input.current?.setCustomValidity("");
    onChange(date);
    closeCalendar();
  };
  return (
    <div
      className="property-field"
      ref={field}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          closeCalendar();
        }
      }}
    >
      <label htmlFor={inputId}>lastReviewed</label>
      <div className="date-input">
        <div className="date-input-controls">
          <input
            ref={input}
            id={inputId}
            type="text"
            role="combobox"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? calendarId : undefined}
            aria-invalid={!selected}
            aria-describedby={!selected ? errorId : undefined}
            placeholder="YYYY-MM-DD"
            maxLength={10}
            required
            value={value}
            onFocus={() => {
              if (!suppressOpen.current) setOpen(true);
            }}
            onClick={() => setOpen(true)}
            onPaste={(event) => event.preventDefault()}
            onKeyDown={(event) => {
              const { selectionStart, selectionEnd, value } = event.currentTarget;
              if (
                event.key === "-" &&
                selectionStart !== null &&
                selectionEnd !== null &&
                selectionEnd > selectionStart &&
                (selectionStart === 5 || selectionStart === 8) &&
                value[selectionStart - 1] === "-"
              ) {
                event.preventDefault();
              }
            }}
            onChange={(event) => {
              const target = event.currentTarget;
              const native = event.nativeEvent;
              let next = target.value;
              if (
                native instanceof InputEvent &&
                !native.isComposing &&
                target.selectionStart !== null
              ) {
                const advanced = advanceReviewDateInput(
                  next,
                  target.selectionStart,
                  native.inputType,
                  native.data,
                );
                if (advanced.value !== next) target.value = advanced.value;
                if (
                  advanced.cursor !== target.selectionStart ||
                  advanced.selectionEnd !== target.selectionEnd
                ) {
                  target.setSelectionRange(
                    advanced.cursor,
                    advanced.selectionEnd,
                  );
                }
                next = advanced.value;
              }
              target.setCustomValidity(
                next && !parseReviewDate(next)
                  ? "Enter a valid date in YYYY-MM-DD format."
                  : "",
              );
              onChange(next);
            }}
          />
          <button
            type="button"
            className="date-input-button"
            aria-label="Set date to today"
            onClick={() => selectDate(formatLocalReviewDate(new Date()))}
          >
            Today
          </button>
        </div>
        {open && (
          <ReviewCalendar
            id={calendarId}
            month={month}
            selected={selected}
            onMonthChange={setMonth}
            onSelect={selectDate}
          />
        )}
      </div>
      {!selected && (
        <span id={errorId} className="date-input-error">
          Enter a valid date in YYYY-MM-DD format.
        </span>
      )}
    </div>
  );
}
