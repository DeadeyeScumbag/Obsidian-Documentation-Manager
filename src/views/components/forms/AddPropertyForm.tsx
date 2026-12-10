import { useEffect, useRef, useState } from "react";
import type { DocPropertyDefinition } from "../../../config/docProperties";
import { isReservedDocPropertyName } from "../../../config/docProperties";
import { StatusMessage } from "../display/StatusMessage";
import { DocPropertyCreationForm } from "./DocPropsEditor";

/**
 * Renders an expandable form for adding a custom document property.
 * @param param1 The form properties.
 * @param param1.busy Whether a property operation is in progress.
 * @param param1.error An error from the add operation.
 * @param param1.existingNames Property names that cannot be reused.
 * @param param1.componentKinds The available component kinds.
 * @param param1.onAdd Receives the new property name and definition.
 * @returns The add-property control and form.
 * @environment Needs review. Observed imports: `react`, `../../../config/docProperties`, `./DocPropsEditor`, `../display/StatusMessage`.
 */
export function AddPropertyForm({
  busy,
  error,
  existingNames,
  componentKinds,
  onAdd,
}: {
  busy: boolean;
  error: string;
  existingNames: string[];
  componentKinds: string[];
  onAdd(name: string, field: DocPropertyDefinition): void;
}) {
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [formVersion, setFormVersion] = useState(0);
  const wasBusy = useRef(false);
  const resetForm = () => {
    setOpen(false);
    setDirty(false);
    setFormVersion((current) => current + 1);
  };
  useEffect(() => {
    if (wasBusy.current && !busy && !error) {
      setOpen(false);
      setDirty(false);
      setFormVersion((current) => current + 1);
    }
    wasBusy.current = busy;
  }, [busy, error]);
  const validateName = (name: string) => {
    if (!name) return "Enter a property name.";
    if (
      isReservedDocPropertyName(name) ||
      Object.hasOwn(Object.prototype, name)
    ) {
      return `"${name}" is a reserved property name.`;
    }
    if (
      existingNames.some(
        (existing) => existing.toLowerCase() === name.toLowerCase(),
      )
    ) {
      return `Property "${name}" is listed more than once.`;
    }
    return undefined;
  };
  return (
    <div className="add-property">
      <button
        type="button"
        className="setting-action-button"
        aria-label={
          open ? "Cancel adding custom property" : "Add custom property"
        }
        aria-expanded={open}
        disabled={busy}
        onClick={() => {
          if (open) resetForm();
          else setOpen(true);
        }}
      >
        <span className="setting-action-symbol" aria-hidden="true">
          {open ? "×" : "+"}
        </span>
      </button>
      <div
        className="add-property-reveal"
        data-expanded={open}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="add-property-reveal-inner">
          <DocPropertyCreationForm
            key={formVersion}
            componentKinds={componentKinds}
            busy={busy}
            dirty={dirty}
            onDirty={() => setDirty(true)}
            onValidateName={validateName}
            onSave={(name, field) => {
              onAdd(name, field);
              return undefined;
            }}
            onCancel={resetForm}
            submitLabel="Add property"
          />
          {error && <StatusMessage message={error} error />}
        </div>
      </div>
    </div>
  );
}
