import { useId } from "react";
import type { TableCell } from "../../../types";
import { StatusMessage } from "../display/StatusMessage";
import { CssStyleEditor } from "./CssStyleEditor";
import { lintCssDeclarations } from "./cssDeclarations";
import { EditIcon } from "../display/EditIcon";

/**
 * Edits one property table header cell and its style.
 * @param param1 The cell editor properties.
 * @param param1.cell The current cell definition.
 * @param param1.index The cell's position in the header.
 * @param param1.editing Whether the cell identifier is being edited.
 * @param param1.busy Whether editing is disabled by an ongoing operation.
 * @param param1.onEdit Starts editing the identifier.
 * @param param1.onChange Receives an updated cell definition.
 * @param param1.onFinishId Finishes editing the identifier.
 * @param param1.onBlur Saves changes after content or style editing.
 * @param param1.onRemove Removes the cell.
 * @returns The cell editor.
 * @environment Needs review. Observed imports: `react`, `./cssDeclarations`, `../display/EditIcon`, `./CssStyleEditor`, `../display/StatusMessage`.
 */
export function TableHeaderCellEditor({
  cell,
  index,
  editing,
  busy,
  onEdit,
  onChange,
  onFinishId,
  onBlur,
  onRemove,
}: {
  cell: TableCell;
  index: number;
  editing: boolean;
  busy: boolean;
  onEdit(): void;
  onChange(cell: TableCell): void;
  onFinishId(): void;
  onBlur(): void;
  onRemove(): void;
}) {
  const errorId = useId();
  const titleId = `${errorId}-title`;
  const cssError = lintCssDeclarations(cell.style ?? "");
  const title = cell.id || "New column";
  return (
    <fieldset className="doc-property-group" aria-labelledby={titleId}>
      <legend className="doc-property-legend">
        <span className="doc-property-legend-content">
          <span id={titleId} className="doc-property-title">
            {title}
          </span>
          {!editing && (
            <button
              type="button"
              className="setting-action-button doc-property-edit"
              aria-label={`Edit ${title} ID`}
              title="Edit ID"
              disabled={busy}
              onClick={onEdit}
            >
              <EditIcon />
            </button>
          )}
          <span className="doc-property-legend-line" aria-hidden="true" />
          <button
            type="button"
            className="setting-action-button setting-remove-button doc-property-remove"
            aria-label={`Remove ${title}`}
            disabled={busy}
            onClick={onRemove}
          >
            <span className="setting-action-symbol" aria-hidden="true">
              ×
            </span>
          </button>
        </span>
      </legend>
      {editing && (
        <label>
          <span>ID</span>
          <input
            value={cell.id}
            disabled={busy}
            autoFocus
            onChange={(event) =>
              onChange({ ...cell, id: event.currentTarget.value })
            }
            onBlur={onFinishId}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                event.currentTarget.blur();
              }
            }}
          />
        </label>
      )}
      <label className="setting-input-row">
        <span>Content</span>
        <input
          value={cell.value}
          disabled={busy}
          onChange={(event) =>
            onChange({ ...cell, value: event.currentTarget.value })
          }
          onBlur={onBlur}
        />
      </label>
      <div className="property-field">
        <span>Style</span>
        <CssStyleEditor
          label={`Style for column ${index + 1}`}
          value={cell.style ?? ""}
          disabled={busy}
          errorId={cssError ? errorId : undefined}
          onChange={(style) => onChange({ ...cell, style })}
          onBlur={onBlur}
        />
        {cssError && <StatusMessage id={errorId} message={cssError} error />}
      </div>
    </fieldset>
  );
}
