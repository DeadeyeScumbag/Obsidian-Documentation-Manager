import { useRef, useState } from "react";
import { isReservedDocPropName } from "../../../config/docProperties";
import type { DocPropDefinition } from "../../../config/docProperties";
import { FieldGroup } from "./DocPropertyFieldGroup";

interface DocPropsEditorProps {
  fields: Record<string, DocPropDefinition>;
  componentKinds: string[];
  sourceRoots: string[];
  busy: boolean;
  onSave(
    fields: Record<string, DocPropDefinition>,
    automatic?: boolean,
  ): void;
  onDirty(): void;
  onClean(): void;
}

/**
 * Renders a form for creating a document property definition.
 * @param param1 The creation form properties.
 * @param param1.componentKinds The available component kinds.
 * @param param1.busy Whether an operation is in progress.
 * @param param1.dirty Whether the form has unsaved edits.
 * @param param1.onDirty Reports an edit.
 * @param param1.onValidateName Validates the new property name.
 * @param param1.onSave Saves the new definition and may return an error.
 * @param param1.onCancel Cancels creation.
 * @param param1.submitLabel The optional submit button label.
 * @returns The property creation form.
 * @environment
 */
export function DocPropCreationForm({
  componentKinds,
  busy,
  dirty,
  onDirty,
  onValidateName,
  onSave,
  onCancel,
  submitLabel,
}: {
  componentKinds: string[];
  busy: boolean;
  dirty: boolean;
  onDirty(): void;
  onValidateName(name: string): string | undefined;
  onSave(
    name: string,
    field: DocPropDefinition,
    automatic?: boolean,
  ): string | undefined;
  onCancel(): void;
  submitLabel?: string;
}) {
  return (
    <FieldGroup
      name=""
      field={{ type: "text", default: "", validValues: [] }}
      isNew
      submitLabel={submitLabel}
      componentKinds={componentKinds}
      sourceRoots={[]}
      onSelectRoot={() => {}}
      busy={busy}
      dirty={dirty}
      onDirty={onDirty}
      onValidateName={onValidateName}
      onSave={onSave}
      onCancel={onCancel}
      onRemove={onCancel}
    />
  );
}

/**
 * Renders editors for configured document property definitions.
 * @param param1 The document property editor options.
 * @param param1.fields The property definitions to edit.
 * @param param1.componentKinds The available component kinds.
 * @param param1.sourceRoots The source roots available for defaults.
 * @param param1.busy Whether saving is in progress.
 * @param param1.onSave Saves updated definitions.
 * @param param1.onDirty Reports unsaved changes.
 * @param param1.onClean Reports that pending edits were cancelled.
 * @returns The document property definitions editor.
 * @environment Needs review. Observed imports: `react`, `../../../config/docProperties`.
 */
export function DocPropsEditor({
  fields,
  componentKinds,
  sourceRoots,
  busy,
  onSave,
  onDirty,
  onClean,
}: DocPropsEditorProps) {
  const [adding, setAdding] = useState(false);
  const [selectedRoots, setSelectedRoots] = useState<
    Record<string, string | undefined>
  >({});
  const [dirtyFields, setDirtyFields] = useState<Set<string>>(new Set());
  const [resetVersions, setResetVersions] = useState<Record<string, number>>(
    {},
  );
  const fieldsRef = useRef(fields);
  fieldsRef.current = fields;
  const markDirty = (name: string) => {
    setDirtyFields((current) => new Set(current).add(name));
    onDirty();
  };
  const clearDirty = (name: string, cancelled = false) => {
    if (cancelled && dirtyFields.has(name) && dirtyFields.size === 1) onClean();
    setDirtyFields((current) => {
      const next = new Set(current);
      next.delete(name);
      return next;
    });
  };
  const validateName = (oldName: string | undefined, name: string) => {
    if (!name) return "Enter a property name.";
    if (isReservedDocPropName(name) && name !== oldName)
      return `"${name}" is a reserved property name.`;
    if (
      Object.keys(fieldsRef.current).some(
        (key) => key !== oldName && key.toLowerCase() === name.toLowerCase(),
      )
    ) {
      return `Property "${name}" is listed more than once.`;
    }
    return undefined;
  };
  const saveField = (
    oldName: string | undefined,
    name: string,
    field: DocPropDefinition,
    automatic = false,
  ) => {
    const nameError = validateName(oldName, name);
    if (nameError) return nameError;
    if (
      name === "componentType" &&
      field.validValues.some(
        (value) => typeof value !== "string" || !componentKinds.includes(value),
      )
    ) {
      return "Component type values must have matching templates.";
    }
    if (
      name === "componentType" &&
      field.default !== "" &&
      (typeof field.default !== "string" ||
        !componentKinds.includes(field.default))
    ) {
      return "The default component type must have a matching template.";
    }
    const next = { ...fieldsRef.current };
    if (oldName !== undefined && oldName !== name) {
      delete next[oldName];
      setSelectedRoots((current) => {
        const nextRoots = { ...current };
        delete nextRoots[oldName];
        return nextRoots;
      });
    }
    next[name] = field;
    fieldsRef.current = next;
    onSave(next, automatic);
    clearDirty(oldName ?? "");
    if (oldName === undefined) setAdding(false);
    return undefined;
  };

  return (
    <div className="setting-list">
      {Object.entries(fields).map(([name, field]) => {
        const selectedRoot = selectedRoots[name];
        const root =
          selectedRoot && sourceRoots.includes(selectedRoot)
            ? selectedRoot
            : undefined;
        return (
          <FieldGroup
            key={`${root ?? ""}:${name}:${resetVersions[name] ?? 0}`}
            name={name}
            field={field}
            componentKinds={componentKinds}
            sourceRoots={sourceRoots}
            root={root}
            onSelectRoot={(nextRoot) =>
              setSelectedRoots((current) => ({ ...current, [name]: nextRoot }))
            }
            busy={busy}
            dirty={dirtyFields.has(name)}
            onDirty={() => markDirty(name)}
            onValidateName={(nextName) => validateName(name, nextName)}
            onSave={(nextName, nextField, automatic) =>
              saveField(name, nextName, nextField, automatic)
            }
            onCancel={() => {
              setResetVersions((current) => ({
                ...current,
                [name]: (current[name] ?? 0) + 1,
              }));
              clearDirty(name, true);
            }}
            onRemove={() => {
              const next = { ...fieldsRef.current };
              delete next[name];
              fieldsRef.current = next;
              onSave(next);
              clearDirty(name);
              setSelectedRoots((current) => {
                const nextRoots = { ...current };
                delete nextRoots[name];
                return nextRoots;
              });
            }}
          />
        );
      })}
      {adding ? (
        <DocPropCreationForm
          componentKinds={componentKinds}
          busy={busy}
          dirty={dirtyFields.has("")}
          onDirty={() => markDirty("")}
          onValidateName={(name) => validateName(undefined, name)}
          onSave={(name, field, automatic) =>
            saveField(undefined, name, field, automatic)
          }
          onCancel={() => {
            setAdding(false);
            clearDirty("", true);
          }}
        />
      ) : (
        <button
          type="button"
          className="setting-action-button"
          aria-label="Add property"
          disabled={busy}
          onClick={() => {
            setAdding(true);
            markDirty("");
          }}
        >
          <span className="setting-action-symbol" aria-hidden="true">
            +
          </span>
        </button>
      )}
    </div>
  );
}
