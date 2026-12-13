import { useEffect, useId, useRef, useState } from "react";
import { isDocPropertyValue } from "../../../config/docProperties";

type ListValue = string | number;

interface ListDefaultEditorProps {
  values: ListValue[];
  options: ListValue[];
  constrained: boolean;
  tags: boolean;
  disabled: boolean;
  label?: string;
  onChange(values: ListValue[]): void;
  onDraftChange?(pending: boolean): void;
  onDirty?(): void;
}

/**
 * Edits a list or tags value with optional allowed-value suggestions.
 * @param param1 The list editor properties.
 * @param param1.values The current list values.
 * @param param1.options The available suggested or allowed values.
 * @param param1.constrained Whether entries must come from the options.
 * @param param1.tags Whether values are restricted to text tags.
 * @param param1.disabled Whether editing is disabled.
 * @param param1.label The field label.
 * @param param1.onChange Receives the updated list.
 * @param param1.onDraftChange Reports whether an unfinished value is pending.
 * @param param1.onDirty Reports that editing has begun.
 * @returns The list editor.
 * @environment Needs review. Observed imports: `react`, `../../../config/docProperties`.
 */
export function ListDefaultEditor({
  values,
  options,
  constrained,
  tags,
  disabled,
  label = "Default value",
  onChange,
  onDraftChange,
  onDirty,
}: ListDefaultEditorProps) {
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState("");
  const validValues = isDocPropertyValue(
    tags ? "tags" : "list",
    values,
    constrained ? options : [],
  );
  useEffect(() => {
    input.current?.setCustomValidity(
      error ||
        (draft
          ? "Finish adding the value."
          : validValues
            ? ""
            : "Choose allowed values."),
    );
  }, [draft, error, validValues]);
  const suggestions = options.filter(
    (option) =>
      String(option).toLowerCase().includes(draft.toLowerCase()) &&
      !values.includes(option),
  );
  const showSuggestions = focused && suggestions.length > 0;
  const displayOption = (option: ListValue) =>
    option === ""
      ? "(empty)"
      : options.some(
            (other) => other !== option && String(other) === String(option),
          )
        ? `${String(option)} (${typeof option === "number" ? "number" : "text"})`
        : String(option);

  const add = (selected?: ListValue) => {
    const text = draft;
    if (selected === undefined && !text) {
      setDraft("");
      onDraftChange?.(false);
      setError("");
      return;
    }
    let value = selected;
    if (value === undefined && constrained) {
      const matching = options.filter((option) => String(option) === text);
      const matches = matching.filter((option) => !values.includes(option));
      value =
        matches.find((option) => typeof option === "number") ?? matches[0];
      if (value === undefined) {
        setError(
          matching.length
            ? "This value is already in the list."
            : "Choose an allowed value.",
        );
        return;
      }
    } else if (value === undefined) {
      const numeric =
        !tags && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text);
      value = numeric ? Number(text) : text;
      if (typeof value === "number" && !Number.isFinite(value)) {
        setError("Enter a finite number.");
        return;
      }
    }
    if (constrained && values.includes(value)) {
      setError("This value is already in the list.");
      return;
    }
    onChange([...values, value]);
    setDraft("");
    setActive(-1);
    setError("");
    onDraftChange?.(false);
  };

  return (
    <div
      className="doc-property-options"
      role={label === "Default value" ? undefined : "group"}
      aria-label={label === "Default value" ? undefined : label}
    >
      <span>{label}</span>
      <div
        className="author-chips"
        role="list"
        aria-label={
          label === "Default value" ? "Default values" : `${label} values`
        }
      >
        {values.map((value, index) => (
          <span
            className="author-chip default-list-chip"
            role="listitem"
            key={index}
          >
            {displayOption(value)}
            <button
              type="button"
              className="setting-action-button setting-remove-button"
              aria-label={`Remove ${label === "Default value" ? "default" : label} value ${value === "" ? "(empty)" : String(value)} (${index + 1})`}
              disabled={disabled}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setActive(-1);
                onChange(values.filter((_, itemIndex) => itemIndex !== index));
              }}
            >
              <span className="setting-action-symbol" aria-hidden="true">
                ×
              </span>
            </button>
          </span>
        ))}
      </div>
      {(!constrained || options.includes("")) && (
        <button
          type="button"
          disabled={
            disabled || Boolean(draft) || (constrained && values.includes(""))
          }
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => add("")}
        >
          Add empty value
        </button>
      )}
      <div className="default-list-input">
        <input
          ref={input}
          aria-label={label}
          role={options.length ? "combobox" : undefined}
          aria-autocomplete={options.length ? "list" : undefined}
          aria-expanded={options.length ? showSuggestions : undefined}
          aria-controls={showSuggestions ? listId : undefined}
          aria-activedescendant={
            showSuggestions && active >= 0 ? `${listId}-${active}` : undefined
          }
          value={draft}
          disabled={disabled}
          placeholder="Add a value"
          onFocus={() => setFocused(true)}
          onChange={(event) => {
            const next = event.currentTarget.value;
            setDraft(next);
            setFocused(true);
            setActive(-1);
            setError("");
            onDraftChange?.(Boolean(next));
            onDirty?.();
          }}
          onBlur={() => {
            setFocused(false);
            setActive(-1);
            add();
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "ArrowDown" && suggestions.length) {
              event.preventDefault();
              setFocused(true);
              setActive((current) =>
                Math.min(current + 1, suggestions.length - 1),
              );
            } else if (event.key === "ArrowUp" && showSuggestions) {
              event.preventDefault();
              setActive((current) => Math.max(current - 1, 0));
            } else if (event.key === "Enter") {
              event.preventDefault();
              add(
                active >= 0 && showSuggestions
                  ? suggestions[active]
                  : undefined,
              );
            } else if (event.key === "Escape" && showSuggestions) {
              event.preventDefault();
              setFocused(false);
              setActive(-1);
            }
          }}
        />
        {showSuggestions && (
          <div
            className="default-list-suggestions native-scrollbar"
            id={listId}
            role="listbox"
            aria-label={
              label === "Default value"
                ? "Suggested default values"
                : `Suggested ${label} values`
            }
          >
            {suggestions.map((option, index) => (
              <button
                type="button"
                role="option"
                id={`${listId}-${index}`}
                key={`${typeof option}:${String(option)}`}
                aria-selected={active === index}
                tabIndex={-1}
                disabled={disabled}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => add(option)}
              >
                {displayOption(option)}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && (
        <span className="error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
