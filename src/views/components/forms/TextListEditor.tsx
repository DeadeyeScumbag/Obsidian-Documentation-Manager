import { useState } from "react";
import type { DocPropertyScalar } from "../../../config/docProperties";
import { EditIcon } from "../display/EditIcon";

type ValueType = "text" | "number" | "boolean" | "mixed";

interface TextListEditorProps {
  label: string;
  items: DocPropertyScalar[];
  valueType?: ValueType;
  disabled: boolean;
  onChange(items: DocPropertyScalar[]): string | undefined;
  onDirty(): void;
  onCancel?(): void;
  onEditingChange?(editing: boolean): void;
}

/**
 * Renders an editable list of typed scalar values.
 * @param param1 The list editor properties.
 * @param param1.label The list label used by controls.
 * @param param1.items The current list values.
 * @param param1.valueType The type accepted for list entries.
 * @param param1.disabled Whether editing is disabled.
 * @param param1.onChange Saves the updated list and may return an error message.
 * @param param1.onDirty Reports unsaved edits.
 * @param param1.onCancel Cancels an edit.
 * @param param1.onEditingChange Reports whether an item is being edited.
 * @returns The editable list.
 * @environment Needs review. Observed imports: `react`, `../display/EditIcon`.
 */
export function TextListEditor({
  label,
  items,
  valueType = "text",
  disabled,
  onChange,
  onDirty,
  onCancel,
  onEditingChange,
}: TextListEditorProps) {
  const [editing, setEditing] = useState<{
    index: number;
    draft: string;
    numeric: boolean;
    isNew: boolean;
  }>();
  const [error, setError] = useState("");

  const stopEditing = () => {
    setEditing(undefined);
    setError("");
    onEditingChange?.(false);
  };
  const startEditing = (
    index: number,
    item: DocPropertyScalar,
    isNew: boolean,
  ) => {
    setEditing({
      index,
      draft: String(item),
      numeric: typeof item === "number",
      isNew,
    });
    onEditingChange?.(true);
  };
  const saveItem = () => {
    if (!editing) return;
    const text = editing.draft.trim();
    let value: DocPropertyScalar = text;
    if (
      text &&
      (valueType === "number" || (valueType === "mixed" && editing.numeric))
    ) {
      value = Number(text);
      if (!Number.isFinite(value)) {
        setError("Enter a valid number.");
        return;
      }
    } else if (text && valueType === "boolean") {
      if (text !== "true" && text !== "false") {
        setError("Enter true or false.");
        return;
      }
      value = text === "true";
    }
    const next = items.slice();
    if (text) {
      if (editing.isNew) next.push(value);
      else next[editing.index] = value;
    } else if (!editing.isNew) {
      next.splice(editing.index, 1);
    }
    const saveError = onChange(next);
    if (saveError) {
      setError(saveError);
      return;
    }
    stopEditing();
  };
  const removeItem = (index: number) => {
    const saveError = onChange(
      items.filter((_, itemIndex) => itemIndex !== index),
    );
    setError(saveError ?? "");
  };

  return (
    <div className="setting-list">
      {(editing?.isNew ? [...items, ""] : items).map((item, index) => (
        <div
          className="setting-list-item"
          key={`${index}-${item}`}
          onBlur={(event) => {
            if (
              editing?.index === index &&
              !event.currentTarget.contains(event.relatedTarget)
            )
              saveItem();
          }}
        >
          {editing?.index === index ? (
            <>
              {valueType === "mixed" && (
                <select
                  aria-label={`${label} item ${index + 1} type`}
                  value={editing.numeric ? "number" : "text"}
                  disabled={disabled}
                  onChange={(event) => {
                    setEditing({
                      ...editing,
                      numeric: event.currentTarget.value === "number",
                    });
                    setError("");
                    onDirty();
                  }}
                >
                  <option value="text">Text</option>
                  <option value="number">Number</option>
                </select>
              )}
              <input
                aria-label={`${label} item ${index + 1}`}
                value={editing.draft}
                disabled={disabled}
                autoFocus
                onChange={(event) => {
                  setEditing({ ...editing, draft: event.currentTarget.value });
                  setError("");
                  onDirty();
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.preventDefault();
                    stopEditing();
                    onCancel?.();
                  } else if (
                    event.key === "Enter" &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    saveItem();
                  }
                }}
              />
            </>
          ) : (
            <span className="directory-value" title={String(item)}>
              {String(item)}
            </span>
          )}
          <div className="list-actions">
            {editing?.index !== index && (
              <button
                className="setting-action-button"
                type="button"
                disabled={disabled || Boolean(editing)}
                aria-label={`Edit ${label} item ${index + 1}`}
                title="Edit item"
                onClick={() => startEditing(index, item, false)}
              >
                <EditIcon />
              </button>
            )}
            <button
              className="setting-action-button setting-remove-button"
              type="button"
              disabled={disabled || Boolean(editing)}
              aria-label={`Remove ${label} item`}
              title={`Remove ${label} item`}
              onClick={() => removeItem(index)}
            >
              <span className="setting-action-symbol" aria-hidden="true">
                ×
              </span>
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="setting-action-button"
        disabled={disabled || Boolean(editing)}
        aria-label="Add item"
        title="Add item"
        onClick={() => startEditing(items.length, "", true)}
      >
        <span className="setting-action-symbol" aria-hidden="true">
          +
        </span>
      </button>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
