import { useEffect, useState } from "react";
import type { TableCell } from "../../../types";
import { StatusMessage } from "../display/StatusMessage";
import { lintCssDeclarations } from "./cssDeclarations";
import { TableHeaderCellEditor } from "./TableHeaderCellEditor";

interface PropsTableHeaderContentProps {
  value: unknown;
  busy: boolean;
  onChange(cells: TableCell[]): void;
  onDirty(): void;
}

function isTableCell(value: unknown): value is TableCell {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return "id" in value && typeof value.id === "string" &&
    "value" in value && typeof value.value === "string" &&
    (!("style" in value) || value.style === undefined || typeof value.style === "string");
}

function ContentEditor({ value, busy, onChange, onDirty }: Omit<PropsTableHeaderContentProps, "value"> & { value: TableCell[] }) {
  const [cells, setCells] = useState(value);
  const [editingId, setEditingId] = useState<number>();
  const [newColumn, setNewColumn] = useState<number>();
  const [contentEdited, setContentEdited] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const signature = JSON.stringify(value);
  useEffect(() => {
    if (!dirty) setCells(value);
  }, [signature, dirty]);

  const update = (next: TableCell[]) => {
    setCells(next);
    setDirty(true);
    setError("");
    onDirty();
  };
  const save = (next = cells) => {
    const ids = new Set<string>();
    for (const cell of next) {
      if (!cell.id.trim() || cell.id !== cell.id.trim() || /[\r\n]|-->/.test(cell.id)) {
        setError("Enter a valid column ID.");
        return false;
      }
      if (ids.has(cell.id)) {
        setError(`Column ID "${cell.id}" is listed more than once.`);
        return false;
      }
      ids.add(cell.id);
      if (lintCssDeclarations(cell.style ?? "")) {
        setError(`Fix the CSS style for "${cell.id}" before saving.`);
        return false;
      }
    }
    setError("");
    setDirty(false);
    onChange(next);
    return true;
  };

  return (
    <div className="setting-list">
      {cells.map((cell, index) => (
        <TableHeaderCellEditor key={index} cell={cell} index={index} editing={editingId === index} busy={busy}
          onEdit={() => setEditingId(index)}
          onChange={(next) => {
            if (newColumn === index) {
              if (next.value !== cell.value) setContentEdited(true);
              else if (!contentEdited && next.id !== cell.id) {
                next = { ...next, value: next.id.charAt(0).toUpperCase() + next.id.slice(1) };
              }
            }
            update(cells.map((item, itemIndex) => itemIndex === index ? next : item));
          }}
          onFinishId={() => {
            if (dirty && !save()) return;
            if (newColumn === index) setNewColumn(undefined);
            setEditingId(undefined);
          }}
          onBlur={() => { if (dirty) save(); }}
          onRemove={() => {
            const next = cells.filter((_, itemIndex) => itemIndex !== index);
            setEditingId(undefined);
            setNewColumn((current) => current === undefined || current === index ? undefined : current > index ? current - 1 : current);
            update(next);
            save(next);
          }} />
      ))}
      <button type="button" className="setting-action-button" aria-label="Add column" disabled={busy || editingId !== undefined}
        onClick={() => {
          update([...cells, { id: "", value: "", style: "" }]);
          setNewColumn(cells.length);
          setContentEdited(false);
          setEditingId(cells.length);
        }}><span className="setting-action-symbol" aria-hidden="true">+</span></button>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}

export function PropsTableHeaderContent({ value, ...props }: PropsTableHeaderContentProps) {
  if (!Array.isArray(value) || !value.every(isTableCell)) {
    return <StatusMessage message="Invalid table header content." error />;
  }
  return <ContentEditor value={value} {...props} />;
}
