import { useEffect, useRef, useState } from "react";
import type { DocPropertyValue } from "../../../config/docProperties";
import { StatusMessage } from "../display/StatusMessage";
import { FormField } from "../fields/FormField";

export function AddPropertyForm({ busy, error, onAdd }: {
  busy: boolean;
  error: string;
  onAdd(name: string, value: DocPropertyValue): void;
}) {
  const [name, setName] = useState("");
  const [type, setType] = useState("text");
  const wasBusy = useRef(false);
  useEffect(() => {
    if (wasBusy.current && !busy && !error) setName("");
    wasBusy.current = busy;
  }, [busy, error]);
  return (
    <form className="add-property-form" onSubmit={(event) => {
      event.preventDefault();
      const values: Record<string, DocPropertyValue> = { text: "", number: 0, checkbox: false, list: [] };
      onAdd(name.trim(), values[type]);
    }}>
      <FormField label="New property name">
        <input required value={name} onChange={(event) => setName(event.currentTarget.value)} />
      </FormField>
      <FormField label="New property type">
        <select value={type} onChange={(event) => setType(event.currentTarget.value)}>
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="checkbox">Checkbox</option>
          <option value="list">List</option>
        </select>
      </FormField>
      <button type="submit" disabled={busy || !name.trim()}>Add property</button>
      {error && <StatusMessage message={error} error />}
    </form>
  );
}
