import { useEffect, useId, useRef, useState } from "react";
import {
  BUILT_IN_DOC_PROPERTIES,
  DOC_PROPERTY_TYPES,
  isDocPropertyValue,
  isReservedDocPropertyName,
  resolveDefaultComponentType,
  validateDocPropertyDefinition,
} from "../../../config/docProperties";
import type {
  DocPropertyDefinition,
  DocPropertyScalar,
  DocPropertyType,
} from "../../../config/docProperties";
import { EditIcon } from "../display/EditIcon";
import { TextListEditor } from "./TextListEditor";
import { ListDefaultEditor } from "./ListDefaultEditor";
import { isTextInput } from "../fields/inputEvents";

interface DocPropsEditorProps {
  fields: Record<string, DocPropertyDefinition>;
  componentKinds: string[];
  sourceRoots: string[];
  busy: boolean;
  onSave(
    fields: Record<string, DocPropertyDefinition>,
    automatic?: boolean,
  ): void;
  onDirty(): void;
  onClean(): void;
}

interface FieldGroupProps {
  name: string;
  field: DocPropertyDefinition;
  isNew?: boolean;
  submitLabel?: string;
  componentKinds: string[];
  sourceRoots: string[];
  root?: string;
  onSelectRoot(root: string | undefined): void;
  busy: boolean;
  dirty: boolean;
  onValidateName(name: string): string | undefined;
  onSave(
    name: string,
    field: DocPropertyDefinition,
    automatic?: boolean,
  ): string | undefined;
  onRemove(): void;
  onCancel(): void;
  onDirty(): void;
}

/**
 * Edits a single document property definition and its root defaults.
 * @param param1 The property editor fields and callbacks.
 * @param param1.name The property name.
 * @param param1.field The property definition.
 * @param param1.isNew Whether the property is being created.
 * @param param1.submitLabel The optional submit label.
 * @param param1.componentKinds The available component kinds.
 * @param param1.sourceRoots The available source roots.
 * @param param1.root The selected root for overrides.
 * @param param1.onSelectRoot Changes the selected source root.
 * @param param1.busy Whether an operation is in progress.
 * @param param1.dirty Whether the definition has unsaved edits.
 * @param param1.onValidateName Validates the property name.
 * @param param1.onSave Saves the definition and may return an error.
 * @param param1.onRemove Removes the property.
 * @param param1.onCancel Cancels editing.
 * @param param1.onDirty Reports an edit.
 * @returns The property definition field group.
 */
function FieldGroup({
  name,
  field,
  isNew,
  submitLabel,
  componentKinds,
  sourceRoots,
  root,
  onSelectRoot,
  busy,
  dirty: hasChanges,
  onValidateName,
  onSave,
  onRemove,
  onCancel,
  onDirty,
}: FieldGroupProps) {
  const scopeName = useId();
  const titleId = `${scopeName}-title`;
  const [draftName, setDraftName] = useState(name);
  const [displayName, setDisplayName] = useState(name);
  const [editingName, setEditingName] = useState(Boolean(isNew));
  const dirtyBeforeNameEdit = useRef(false);
  const [type, setType] = useState(field.type);
  const initialDefault =
    root === undefined
      ? field.default
      : (field.rootDefaults?.[root] ?? field.default);
  const [defaultText, setDefaultText] = useState(
    Array.isArray(initialDefault)
      ? JSON.stringify(initialDefault)
      : String(initialDefault),
  );
  const [options, setOptions] = useState(field.validValues);
  const [editingOptions, setEditingOptions] = useState(false);
  const [listDraftPending, setListDraftPending] = useState(false);
  const [focused, setFocused] = useState(false);
  const [textFocused, setTextFocused] = useState(false);
  const dirtyBeforeOptionEdit = useRef(false);
  const [constrained, setConstrained] = useState(field.validValues.length > 0);
  const [error, setError] = useState("");
  const fixed =
    !isNew && BUILT_IN_DOC_PROPERTIES.some((property) => property === name);
  const effectiveDefault =
    name === "componentType"
      ? defaultText || resolveDefaultComponentType(componentKinds)
      : defaultText;
  const isList = type === "list" || type === "tags";
  const validOptions =
    name === "componentType"
      ? componentKinds.filter(
          (kind) =>
            !field.validValues.length || field.validValues.includes(kind),
        )
      : constrained
        ? options
        : [];
  const uniqueOptions = validOptions.filter(
    (option, index) => validOptions.indexOf(option) === index,
  );
  let listDefault: unknown;
  if (isList) {
    try {
      listDefault = JSON.parse(defaultText);
    } catch {
      listDefault = undefined;
    }
  }
  const componentUnavailable =
    name === "componentType" && !uniqueOptions.includes(effectiveDefault);
  const singleOption =
    uniqueOptions.length === 1 && !componentUnavailable
      ? uniqueOptions[0]
      : undefined;
  const singleDefault =
    singleOption === undefined
      ? undefined
      : isList
        ? [singleOption]
        : singleOption;
  const singleNeedsSave =
    singleDefault !== undefined &&
    (isList
      ? JSON.stringify(listDefault) !== JSON.stringify(singleDefault)
      : effectiveDefault !== String(singleDefault));
  const dirty = () => {
    setError("");
    onDirty();
  };
  const save = (
    nextOptions = options,
    inline = false,
    automatic = false,
  ): string | undefined => {
    const validValues: DocPropertyScalar[] =
      name === "componentType"
        ? field.validValues
        : constrained
          ? nextOptions
          : [];
    const distinctValues = validValues.filter(
      (option, index) => validValues.indexOf(option) === index,
    );
    let defaultValue: unknown = effectiveDefault;
    if (name !== "componentType" && distinctValues.length === 1) {
      defaultValue = isList ? [distinctValues[0]] : distinctValues[0];
    } else if (type === "number")
      defaultValue = defaultText.trim() ? Number(defaultText) : NaN;
    else if (type === "checkbox") defaultValue = defaultText === "true";
    else if (isList) {
      try {
        defaultValue = JSON.parse(defaultText);
      } catch {
        const message = "Enter a valid JSON list.";
        if (!inline) setError(message);
        return message;
      }
    }
    const next =
      root === undefined
        ? { ...field, type, default: defaultValue, validValues }
        : {
            ...field,
            rootDefaults: { ...field.rootDefaults, [root]: defaultValue },
          };
    const nextName = draftName.trim();
    const nameError = onValidateName(nextName);
    if (nameError) {
      if (!inline) setError(nameError);
      return nameError;
    }
    const validation = validateDocPropertyDefinition(nextName, next);
    if (validation) {
      if (!inline) setError(validation);
      return validation;
    }
    const saveError = onSave(
      nextName,
      next as DocPropertyDefinition,
      automatic,
    );
    if (saveError && !inline) setError(saveError);
    if (!saveError) setError("");
    return saveError;
  };
  const saveRef = useRef(save);
  saveRef.current = save;
  useEffect(() => {
    if (submitLabel) return;
    if (
      !hasChanges ||
      busy ||
      editingOptions ||
      editingName ||
      textFocused ||
      listDraftPending ||
      (isNew && !draftName.trim()) ||
      (root === undefined &&
        constrained &&
        options.length === 0 &&
        name !== "componentType") ||
      (focused && (isNew || draftName.trim() !== name))
    )
      return;
    const timer = setTimeout(
      () => saveRef.current(undefined, false, true),
      500,
    );
    return () => clearTimeout(timer);
  }, [
    hasChanges,
    busy,
    editingOptions,
    editingName,
    textFocused,
    listDraftPending,
    isNew,
    focused,
    name,
    draftName,
    type,
    defaultText,
    options,
    constrained,
    root,
  ]);
  useEffect(() => {
    if (hasChanges) return;
    const value =
      root === undefined
        ? field.default
        : (field.rootDefaults?.[root] ?? field.default);
    setDraftName(name);
    setDisplayName(name);
    setType(field.type);
    setDefaultText(
      Array.isArray(value) ? JSON.stringify(value) : String(value),
    );
    setOptions(field.validValues);
    setConstrained(field.validValues.length > 0);
    setError("");
  }, [field, hasChanges, name, root]);
  const updateType = (next: DocPropertyType) => {
    setType(next);
    setDefaultText(
      next === "list" || next === "tags"
        ? "[]"
        : next === "checkbox"
          ? "false"
          : next === "number"
            ? "0"
            : "",
    );
    setOptions([]);
    dirty();
  };
  const finishName = () => {
    const nextName = draftName.trim();
    const validation = onValidateName(nextName);
    if (validation) {
      setError(validation);
      return;
    }
    setDraftName(nextName);
    setDisplayName(nextName);
    setEditingName(false);
    setError("");
  };

  return (
    <fieldset
      className="doc-property-group"
      aria-labelledby={titleId}
      onFocus={(event) => {
        setFocused(true);
        setTextFocused(isTextInput(event.target));
      }}
      onBlur={(event) => {
        setTextFocused(
          event.currentTarget.contains(event.relatedTarget) &&
            isTextInput(event.relatedTarget),
        );
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <legend
        className={
          !fixed && root === undefined ? "doc-property-legend" : undefined
        }
      >
        <span
          className={
            !fixed && root === undefined
              ? "doc-property-legend-content"
              : undefined
          }
        >
          <span id={titleId} className="doc-property-title">
            {displayName || "New property"}
          </span>
          {!fixed && root === undefined && (
            <>
              {!editingName && (
                <button
                  type="button"
                  className="setting-action-button doc-property-edit"
                  aria-label={`Edit ${displayName} name`}
                  title="Edit name"
                  disabled={busy}
                  onClick={() => {
                    dirtyBeforeNameEdit.current = hasChanges;
                    setEditingName(true);
                  }}
                >
                  <EditIcon />
                </button>
              )}
              <span className="doc-property-legend-line" aria-hidden="true" />
              <button
                type="button"
                className="setting-action-button setting-remove-button doc-property-remove"
                aria-label={
                  isNew ? "Cancel new property" : `Remove ${displayName}`
                }
                disabled={busy}
                onClick={onRemove}
              >
                <span className="setting-action-symbol" aria-hidden="true">
                  ×
                </span>
              </button>
            </>
          )}
        </span>
      </legend>
      {!fixed && root === undefined && editingName && (
        <label>
          <span>Name</span>
          <input
            value={draftName}
            disabled={busy}
            autoFocus={!isNew || Boolean(displayName)}
            onChange={(event) => {
              setDraftName(event.currentTarget.value);
              dirty();
            }}
            onBlur={finishName}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                event.currentTarget.blur();
              } else if (event.key === "Escape" && displayName) {
                event.preventDefault();
                setTextFocused(false);
                if (!dirtyBeforeNameEdit.current && !isNew) onCancel();
                else {
                  setDraftName(displayName);
                  setEditingName(false);
                  setError("");
                }
              }
            }}
          />
        </label>
      )}
      {!fixed && (
        <label>
          <span>Type</span>
          <select
            value={type}
            disabled={busy || root !== undefined || listDraftPending}
            onChange={(event) =>
              updateType(event.currentTarget.value as DocPropertyType)
            }
          >
            {DOC_PROPERTY_TYPES.map((option) => (
              <option key={option} value={option}>
                {option === "datetime"
                  ? "Date & time"
                  : option === "link"
                    ? "Markdown link"
                    : option}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="property-row">
        {!isNew && (
          <fieldset className="property-field">
            <legend>Defaults scope</legend>
            <div className="chip-bar">
              {[undefined, ...sourceRoots].map((option) => (
                <label className="chip-option" key={option ?? ""}>
                  <input
                    type="radio"
                    name={scopeName}
                    checked={root === option}
                    disabled={busy || hasChanges}
                    onChange={() => onSelectRoot(option)}
                  />
                  <span>{option ?? "Global"}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <div className="property-field doc-property-default">
          {isList && singleDefault === undefined ? (
            Array.isArray(listDefault) && isDocPropertyValue(type, listDefault) ? (
              <ListDefaultEditor
                values={listDefault}
                options={uniqueOptions.filter(
                  (option): option is string | number =>
                    typeof option === "string" || typeof option === "number",
                )}
                constrained={constrained}
                tags={type === "tags"}
                disabled={busy}
                onChange={(next) => {
                  setDefaultText(JSON.stringify(next));
                  dirty();
                }}
                onDraftChange={setListDraftPending}
                onDirty={dirty}
              />
            ) : (
              <span className="error">Invalid default list.</span>
            )
          ) : (
            <label>
              <span>Default value</span>
              {singleDefault !== undefined ? (
                <output>
                  {singleNeedsSave ? defaultText : String(singleOption)}
                </output>
              ) : name === "componentType" ? (
                <select
                  value={effectiveDefault}
                  disabled={busy || !componentKinds.length}
                  onChange={(event) => {
                    setDefaultText(event.currentTarget.value);
                    dirty();
                  }}
                >
                  {componentUnavailable && (
                    <option value={effectiveDefault} disabled>
                      Unavailable: {effectiveDefault}
                    </option>
                  )}
                  {uniqueOptions.map((kind) => (
                    <option key={String(kind)} value={String(kind)}>
                      {String(kind)}
                    </option>
                  ))}
                </select>
              ) : uniqueOptions.length > 1 ? (
                <select
                  value={defaultText}
                  disabled={busy}
                  onChange={(event) => {
                    setDefaultText(event.currentTarget.value);
                    dirty();
                  }}
                >
                  {!uniqueOptions.some(
                    (option) => String(option) === defaultText,
                  ) && (
                    <option value={defaultText} disabled>
                      Unavailable: {defaultText}
                    </option>
                  )}
                  {uniqueOptions.map((option) => (
                    <option key={String(option)} value={String(option)}>
                      {String(option)}
                    </option>
                  ))}
                </select>
              ) : type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={defaultText === "true"}
                  disabled={busy}
                  onChange={(event) => {
                    setDefaultText(String(event.currentTarget.checked));
                    dirty();
                  }}
                />
              ) : (
                <input
                  type={
                    type === "number"
                      ? "number"
                      : !fixed && type === "date"
                        ? "date"
                        : !fixed && type === "datetime"
                          ? "datetime-local"
                          : "text"
                  }
                  step={
                    type === "number" ? "any" : type === "datetime" ? 1 : undefined
                  }
                  value={defaultText}
                  disabled={busy}
                  onChange={(event) => {
                    setDefaultText(event.currentTarget.value);
                    dirty();
                  }}
                />
              )}
            </label>
          )}
        </div>
      </div>
      {singleNeedsSave && (
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setDefaultText(
              isList ? JSON.stringify(singleDefault) : String(singleDefault),
            );
            dirty();
          }}
        >
          Use only valid value
        </button>
      )}
      {isList &&
        uniqueOptions.length > 1 &&
        (!Array.isArray(listDefault) ||
          listDefault.some((item) => !uniqueOptions.includes(item))) && (
          <span className="error">Select valid default values.</span>
        )}
      {root !== undefined && (
        <span className="muted">
          {field.rootDefaults?.[root] == null
            ? "Using global default"
            : "Source root override"}
        </span>
      )}
      {name !== "componentType" && root === undefined && (
        <div className="doc-property-options">
          <label className="setting-checkbox">
            <span>Constrain values</span>
            <input
              type="checkbox"
              checked={constrained}
              disabled={busy || listDraftPending}
              onChange={(event) => {
                setConstrained(event.currentTarget.checked);
                dirty();
              }}
            />
          </label>
          {constrained && (
            <>
              <span>Valid values</span>
              {options.length === 0 && (
                <span className="muted">
                  Add a valid value or turn off the constraint.
                </span>
              )}
              <TextListEditor
                label="Valid values"
                items={options}
                disabled={busy || listDraftPending}
                valueType={
                  type === "list"
                    ? "mixed"
                    : type === "number"
                      ? "number"
                      : type === "checkbox"
                        ? "boolean"
                        : "text"
                }
                onEditingChange={(editing) => {
                  if (editing) dirtyBeforeOptionEdit.current = hasChanges;
                  else setTextFocused(false);
                  setEditingOptions(editing);
                }}
                onDirty={dirty}
                onCancel={() => {
                  if (!dirtyBeforeOptionEdit.current && !isNew) onCancel();
                }}
                onChange={(next) => {
                  const saveError = save(next, true);
                  if (!saveError) setOptions(next);
                  return saveError;
                }}
              />
            </>
          )}
        </div>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {submitLabel && (
        <div className="list-actions">
          <button
            type="button"
            disabled={busy || listDraftPending}
            onClick={() => save(options)}
          >
            {submitLabel}
          </button>
        </div>
      )}
      {((!isNew && hasChanges) ||
        (root !== undefined && field.rootDefaults?.[root] != null)) && (
        <div className="list-actions">
          {!isNew && hasChanges && (
            <button
              type="button"
              disabled={busy || editingOptions}
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
          {root !== undefined && field.rootDefaults?.[root] != null && (
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                const error = onSave(name, {
                  ...field,
                  rootDefaults: { ...field.rootDefaults, [root]: null },
                });
                if (error) setError(error);
              }}
            >
              Use global default
            </button>
          )}
        </div>
      )}
    </fieldset>
  );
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
export function DocPropertyCreationForm({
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
    field: DocPropertyDefinition,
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
    if (isReservedDocPropertyName(name) && name !== oldName)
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
    field: DocPropertyDefinition,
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
        <DocPropertyCreationForm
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
