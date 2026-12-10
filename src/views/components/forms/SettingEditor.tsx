import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, RefObject } from "react";
import type { PanelSettingField } from "../../documentationPanel";
import { StatusMessage } from "../display/StatusMessage";
import { CheckboxField } from "../fields/CheckboxField";
import { validateDocPropertyDefinition } from "../../../config/docProperties";
import type { DocPropertyDefinition } from "../../../config/docProperties";
import { DocPropsEditor } from "./DocPropsEditor";
import { EditIcon } from "../display/EditIcon";
import { TextListEditor } from "./TextListEditor";
import { lintCssDeclarations } from "./cssDeclarations";
import { CssStyleEditor } from "./CssStyleEditor";
import { PropsTableHeaderContent } from "./PropsTableHeaderContent";
import { DirectorySettingEditor } from "./DirectorySettingEditor";
import { NumberSettingEditor } from "./NumberSettingEditor";
import { RootFrameworksEditor } from "./RootFrameworksEditor";
import { isTextInput } from "../fields/inputEvents";

export interface SettingStatus {
  text: string;
  error: boolean;
}

interface SettingEditorProps {
  setting: PanelSettingField;
  componentKinds: string[];
  frameworks?: string[];
  sourceRoots?: string[];
  detectedRootFrameworks?: Record<
    string,
    { frameworks?: string[]; error?: string }
  >;
  busy: boolean;
  status?: SettingStatus;
  onSave(key: string, value: unknown): void;
  onBrowse(key: string, index?: number, expectedRoot?: string): void;
  onDirty(key: string): void;
  onClean?(key: string): void;
}

/**
 * Selects and renders an editor for a dashboard setting.
 * @param param1 The setting editor properties.
 * @param param1.setting The setting metadata and current value.
 * @param param1.componentKinds The available component kinds.
 * @param param1.frameworks The available framework names.
 * @param param1.sourceRoots The configured source roots.
 * @param param1.busy Whether a setting operation is in progress.
 * @param param1.status The current save status.
 * @param param1.onSave Saves a setting value.
 * @param param1.onBrowse Opens a directory picker.
 * @param param1.onDirty Reports unsaved edits.
 * @param param1.onClean Reports cancelled edits.
 * @returns The setting editor.
 * @environment Needs review. Observed imports: `react`, `./cssDeclarations`, `../fields/inputEvents`, `../fields/CheckboxField`, `./NumberSettingEditor`, `./TextListEditor`, `./DirectorySettingEditor`, `../../../config/docProperties`, `./DocPropsEditor`, `../display/StatusMessage`, `./RootFrameworksEditor`, `../display/EditIcon`, `./PropsTableHeaderContent`, `./CssStyleEditor`. Observed runtime references: `document`.
 * @param param1.detectedRootFrameworks
 */
export function SettingEditor({
  setting,
  componentKinds,
  frameworks = [],
  sourceRoots = [],
  detectedRootFrameworks,
  busy,
  status,
  onSave,
  onBrowse,
  onDirty,
  onClean,
}: SettingEditorProps) {
  const errorId = useId();
  const signature = JSON.stringify(setting.value);
  const [value, setValue] = useState<unknown>(setting.value);
  const [objectDraft, setObjectDraft] = useState<Record<string, string>>({});
  const [newObject, setNewObject] = useState<
    { name: string; value: string } | undefined
  >();
  const [editingProperty, setEditingProperty] = useState<string>();
  const [localError, setLocalError] = useState("");
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const pendingDocProps = useRef<
    Record<string, DocPropertyDefinition> | undefined
  >(undefined);
  const submittedDocProps = useRef<
    Record<string, DocPropertyDefinition> | undefined
  >(undefined);
  const pendingHeader = useRef<Record<string, unknown> | undefined>(undefined);
  const submittedHeader = useRef<Record<string, unknown> | undefined>(
    undefined,
  );
  const draftChanged = useRef(false);
  const entryRef = useRef<HTMLElement>(null);
  const busyRef = useRef(busy);
  busyRef.current = busy;
  const saveErrorRef = useRef(Boolean(status?.error));
  saveErrorRef.current = Boolean(status?.error);

  useEffect(() => {
    if (!pendingDocProps.current && !pendingHeader.current)
      setValue(setting.value);
    draftChanged.current = false;
    setObjectDraft({});
    setNewObject(undefined);
    setEditingProperty(undefined);
    setLocalError("");
  }, [signature]);

  useEffect(() => {
    if (!status?.error) return;
    if (
      setting.key === "docProps" &&
      (pendingDocProps.current || submittedDocProps.current)
    ) {
      pendingDocProps.current =
        pendingDocProps.current || submittedDocProps.current;
      setValue(pendingDocProps.current);
    } else if (
      setting.key === "propsTableHeader" &&
      (pendingHeader.current || submittedHeader.current)
    ) {
      pendingHeader.current = pendingHeader.current || submittedHeader.current;
      setValue(pendingHeader.current);
    } else {
      setValue(setting.value);
    }
  }, [status?.error, signature]);

  useEffect(
    () => () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    },
    [],
  );

  const integer = setting.type === "integer" || setting.type === "number";
  const isIndexModeSwitch =
    setting.key === "indexMode" &&
    (value === "per-root" || value === "project");
  const isToggle = setting.type === "boolean" || isIndexModeSwitch;
  const isInlineSetting = [
    "docRoot",
    "templateRoot",
    "sourceLanguage",
    "hashAlgorithm",
  ].includes(setting.key);
  const isCellStyle = [
    "cellStyleLeft",
    "cellStyleCenter",
    "cellStyleRight",
  ].includes(setting.key);
  const cssError = isCellStyle ? lintCssDeclarations(String(value ?? "")) : "";
  const isStringList =
    setting.type === "array" && setting.itemType === "string";

  const updateDraft = (next: string) => {
    setValue(next);
    setLocalError("");
    onDirty(setting.key);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    draftChanged.current = true;
  };

  const commit = (next: unknown) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    draftChanged.current = false;
    setLocalError("");
    onSave(setting.key, next);
  };
  const saveDraft = (next: string) => {
    if (!draftChanged.current) return;
    if (integer) {
      const number = Number(next);
      if (
        next === "" ||
        !Number.isFinite(number) ||
        (setting.type === "integer" && !Number.isInteger(number)) ||
        (setting.minimum !== undefined && number < setting.minimum) ||
        (setting.maximum !== undefined && number > setting.maximum)
      ) {
        setLocalError("Enter a valid number.");
        return;
      }
      commit(number);
      return;
    }
    if (isCellStyle && lintCssDeclarations(next)) return;
    if (setting.minLength !== undefined && next.length < setting.minLength) {
      setLocalError(`Enter at least ${setting.minLength} characters.`);
      return;
    }
    commit(next);
  };
  const flushPending = <T,>(
    pending: RefObject<T | undefined>,
    submitted: RefObject<T | undefined>,
  ) => {
    if (busyRef.current || saveErrorRef.current || !pending.current) return;
    if (
      entryRef.current?.contains(document.activeElement) &&
      isTextInput(document.activeElement)
    )
      return;
    const next = pending.current;
    pending.current = undefined;
    submitted.current = next;
    setValue(next);
    commit(next);
  };
  const flushDocProps = () => flushPending(pendingDocProps, submittedDocProps);
  const flushDocPropsRef = useRef(flushDocProps);
  flushDocPropsRef.current = flushDocProps;
  const flushHeader = () => flushPending(pendingHeader, submittedHeader);
  const flushHeaderRef = useRef(flushHeader);
  flushHeaderRef.current = flushHeader;
  const queueHeader = (next: Record<string, unknown>) => {
    const header = { ...next, header: true };
    pendingHeader.current = header;
    setValue(header);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => flushHeaderRef.current(), 0);
  };
  useEffect(() => {
    if (!busy && !status?.error && pendingDocProps.current) {
      saveTimer.current = setTimeout(() => flushDocPropsRef.current(), 0);
    }
    if (!busy && !status?.error && pendingHeader.current) {
      saveTimer.current = setTimeout(() => flushHeaderRef.current(), 0);
    }
  }, [busy, status?.error]);

  const isDirectoryList = isStringList && setting.isDirectory;
  const items = Array.isArray(value) ? value.map(String) : [];
  const objectValue =
    value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};
  const isPropsTableHeader =
    setting.key === "propsTableHeader" && setting.type === "object";
  const objectEntries = Object.entries(objectValue).filter(
    ([name]) =>
      !isPropsTableHeader || (name !== "header" && name !== "content"),
  );
  const disabled = busy;
  const formatObjectValue = (item: unknown) =>
    setting.valueType === "string"
      ? String(item ?? "")
      : (JSON.stringify(item) ?? "");
  const saveObject = () => {
    const entries: [string, unknown][] = [];
    const names = new Set<string>();
    const addEntry = (name: string, rawValue: string, isNew = false) => {
      if (!name) {
        setLocalError("Enter a property name.");
        return false;
      }
      if (isPropsTableHeader && (name === "header" || name === "content")) {
        setLocalError(
          `Property "${name}" is managed by the table header editor.`,
        );
        return false;
      }
      if (names.has(name)) {
        setLocalError(`Property "${name}" is listed more than once.`);
        return false;
      }
      names.add(name);
      let nextValue: unknown = rawValue;
      if (setting.valueType !== "string") {
        try {
          nextValue =
            !rawValue && (isNew || setting.valueType === "array")
              ? setting.valueType === "array"
                ? []
                : {}
              : JSON.parse(rawValue);
        } catch {
          setLocalError("Enter a valid JSON value for each property.");
          return false;
        }
      }
      entries.push([name, nextValue]);
      return true;
    };
    for (const [index, [name, itemValue]] of objectEntries.entries()) {
      const draftKey = `${index}:${name}`;
      const nextName = (objectDraft[`${draftKey}:name`] ?? name).trim();
      const rawValue =
        objectDraft[`${draftKey}:value`] ?? formatObjectValue(itemValue);
      if (!addEntry(nextName, rawValue)) return;
    }
    if (newObject && !addEntry(newObject.name.trim(), newObject.value, true))
      return;
    setNewObject(undefined);
    setObjectDraft({});
    setEditingProperty(undefined);
    const next = isPropsTableHeader
      ? {
          ...Object.fromEntries(entries),
          content: objectValue.content,
          header: true,
        }
      : Object.fromEntries(entries);
    setValue(next);
    if (isPropsTableHeader) queueHeader(next);
    else commit(next);
  };
  const saveObjectOnBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof HTMLInputElement &&
      event.currentTarget.contains(event.relatedTarget)
    )
      return;
    if (
      event.relatedTarget instanceof HTMLElement &&
      event.relatedTarget.dataset.cancelProperty !== undefined
    )
      return;
    saveObject();
  };
  const saveObjectOnEnter = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      !(event.target instanceof HTMLInputElement) ||
      event.key !== "Enter" ||
      event.nativeEvent.isComposing
    )
      return;
    event.preventDefault();
    saveObject();
  };

  let control;
  if (isIndexModeSwitch) {
    control = (
      <CheckboxField
        checked={value === "project"}
        label="Project-wide index"
        className="setting-checkbox"
        role="switch"
        disabled={disabled}
        onChange={(checked) => commit(checked ? "project" : "per-root")}
      />
    );
  } else if (setting.type === "boolean") {
    control = (
      <CheckboxField
        checked={value === true}
        label={setting.label}
        className="setting-checkbox"
        role={setting.key === "markdownCollisionRemediation" ? "switch" : undefined}
        disabled={disabled}
        onChange={(checked) => {
          if (setting.key === "markdownCollisionRemediation") setValue(checked);
          commit(checked);
        }}
      />
    );
  } else if (setting.enum?.length) {
    const options = setting.enum.map(String);
    const currentAvailable = options.includes(String(value ?? ""));
    control = (
      <select
        aria-label={isInlineSetting ? setting.label : undefined}
        value={currentAvailable ? String(value ?? "") : ""}
        disabled={disabled}
        onChange={(event) => commit(event.currentTarget.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else if (integer) {
    control = (
      <NumberSettingEditor
        setting={setting}
        value={value}
        disabled={disabled}
        onChange={updateDraft}
        onSaveDraft={saveDraft}
        onCommit={commit}
      />
    );
  } else if (isStringList && !isDirectoryList) {
    control = (
      <TextListEditor
        key={signature}
        label={setting.label}
        items={items}
        disabled={disabled}
        onChange={(next) => {
          const values = next.map(String);
          setValue(values);
          commit(values);
          return undefined;
        }}
        onDirty={() => onDirty(setting.key)}
        onCancel={() => onClean?.(setting.key)}
      />
    );
  } else if (isDirectoryList) {
    control = (
      <DirectorySettingEditor
        setting={setting}
        value={value}
        items={items}
        disabled={disabled}
        onBrowse={onBrowse}
        onCommit={commit}
      />
    );
  } else if (setting.key === "docProps" && setting.type === "object") {
    const fields =
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.entries(value).every(
        ([name, field]) => !validateDocPropertyDefinition(name, field),
      )
        ? (value as Record<string, DocPropertyDefinition>)
        : undefined;
    control = fields ? (
      <DocPropsEditor
        fields={fields}
        componentKinds={componentKinds}
        sourceRoots={sourceRoots}
        busy={disabled}
        onSave={(next, automatic) => {
          setValue(next);
          if (automatic || busyRef.current) {
            pendingDocProps.current = next;
            if (saveTimer.current) clearTimeout(saveTimer.current);
            saveTimer.current = setTimeout(() => flushDocPropsRef.current(), 0);
          } else {
            pendingDocProps.current = undefined;
            submittedDocProps.current = next;
            commit(next);
          }
        }}
        onDirty={() => onDirty(setting.key)}
        onClean={() => onClean?.(setting.key)}
      />
    ) : (
      <StatusMessage message="Invalid document property definitions." error />
    );
  } else if (setting.key === "rootFrameworks" && setting.type === "object") {
    control = (
      <RootFrameworksEditor
        sourceRoots={sourceRoots}
        detectedRootFrameworks={detectedRootFrameworks}
        frameworks={frameworks}
        value={objectValue}
        disabled={disabled}
        onChange={commit}
      />
    );
  } else if (setting.type === "object") {
    control = (
      <div className="setting-list">
        {objectEntries.map(([name, itemValue], index) => {
          const valueText = formatObjectValue(itemValue);
          const draftKey = `${index}:${name}`;
          const draftName = objectDraft[`${draftKey}:name`] ?? name;
          const draftValueText = objectDraft[`${draftKey}:value`] ?? valueText;
          return (
            <div
              className="setting-list-item object-list-item"
              key={draftKey}
              onBlur={
                editingProperty === draftKey ? saveObjectOnBlur : undefined
              }
              onKeyDown={
                editingProperty === draftKey ? saveObjectOnEnter : undefined
              }
            >
              {editingProperty === draftKey ? (
                <>
                  <input
                    aria-label="Property name"
                    placeholder="Property name"
                    value={draftName}
                    disabled={disabled}
                    readOnly={isPropsTableHeader}
                    autoFocus
                    onChange={(event) => {
                      const nextName = event.currentTarget.value;
                      setLocalError("");
                      onDirty(setting.key);
                      setObjectDraft((current) => ({
                        ...current,
                        [`${draftKey}:name`]: nextName,
                      }));
                    }}
                  />
                  <input
                    aria-label="Default value"
                    placeholder={
                      setting.valueType === "array"
                        ? 'JSON, e.g. ["option"]'
                        : "Default value"
                    }
                    value={draftValueText}
                    disabled={disabled}
                    onChange={(event) => {
                      const nextValue = event.currentTarget.value;
                      setLocalError("");
                      onDirty(setting.key);
                      setObjectDraft((current) => ({
                        ...current,
                        [`${draftKey}:value`]: nextValue,
                      }));
                    }}
                  />
                </>
              ) : (
                <>
                  <span className="setting-property-value" title={name}>
                    {name}
                  </span>
                  <span className="setting-property-value" title={valueText}>
                    {valueText}
                  </span>
                  <button
                    className="setting-action-button"
                    type="button"
                    disabled={
                      disabled || Boolean(editingProperty) || Boolean(newObject)
                    }
                    aria-label={`Edit ${name}`}
                    title="Edit property"
                    onClick={() => setEditingProperty(draftKey)}
                  >
                    <EditIcon />
                  </button>
                </>
              )}
              {(!isPropsTableHeader || name !== "id") && (
                <button
                  className="setting-action-button setting-remove-button"
                  type="button"
                  disabled={
                    disabled || Boolean(editingProperty) || Boolean(newObject)
                  }
                  aria-label={`Remove ${name}`}
                  title={`Remove ${name}`}
                  onClick={() => {
                    const next = { ...objectValue };
                    delete next[name];
                    if (isPropsTableHeader) queueHeader(next);
                    else commit(next);
                  }}
                >
                  <span className="setting-action-symbol" aria-hidden="true">
                    ×
                  </span>
                </button>
              )}
            </div>
          );
        })}
        {!isPropsTableHeader && (
          <button
            type="button"
            className="setting-action-button"
            disabled={
              disabled || Boolean(editingProperty) || Boolean(newObject)
            }
            aria-label="Add property"
            title="Add property"
            onClick={() => {
              setNewObject({
                name: "",
                value:
                  setting.valueType === "string"
                    ? ""
                    : setting.valueType === "array"
                      ? "[]"
                      : "{}",
              });
            }}
          >
            <span className="setting-action-symbol" aria-hidden="true">
              +
            </span>
          </button>
        )}
        {newObject && (
          <div
            className="setting-list-item object-list-item"
            onBlur={saveObjectOnBlur}
            onKeyDown={saveObjectOnEnter}
          >
            <input
              aria-label="Property name"
              placeholder="Property name"
              value={newObject.name}
              disabled={disabled}
              autoFocus
              onChange={(event) => {
                setLocalError("");
                onDirty(setting.key);
                setNewObject({ ...newObject, name: event.currentTarget.value });
              }}
            />
            <input
              aria-label="Default value"
              placeholder="Default value"
              value={newObject.value}
              disabled={disabled}
              onChange={(event) => {
                setLocalError("");
                onDirty(setting.key);
                setNewObject({
                  ...newObject,
                  value: event.currentTarget.value,
                });
              }}
            />
            <button
              type="button"
              data-cancel-property
              disabled={disabled}
              onClick={() => {
                setNewObject(undefined);
                setLocalError("");
              }}
            >
              Cancel
            </button>
          </div>
        )}
        {isPropsTableHeader && (
          <>
            <span>Content</span>
            <PropsTableHeaderContent
              value={objectValue.content}
              busy={disabled}
              onChange={(content) => queueHeader({ ...objectValue, content })}
              onDirty={() => onDirty(setting.key)}
            />
          </>
        )}
      </div>
    );
  } else if (isCellStyle && setting.type === "string") {
    control = (
      <CssStyleEditor
        label={setting.label}
        errorId={cssError ? errorId : undefined}
        value={String(value ?? "")}
        disabled={disabled}
        onChange={updateDraft}
        onBlur={saveDraft}
      />
    );
  } else if (setting.type === "array") {
    const text = Array.isArray(value) ? value.join("\n") : String(value ?? "");
    control = (
      <textarea
        rows={3}
        value={text}
        disabled={disabled}
        onChange={(event) => {
          setValue(event.currentTarget.value);
          setLocalError("");
          onDirty(setting.key);
        }}
        onBlur={() => {
          try {
            commit(JSON.parse(String(value || "[]")));
          } catch {
            setLocalError("Enter a valid JSON array.");
          }
        }}
      />
    );
  } else if (setting.isDirectory && setting.type === "string") {
    control = (
      <DirectorySettingEditor
        setting={setting}
        value={value}
        items={items}
        disabled={disabled}
        onBrowse={onBrowse}
        onCommit={commit}
      />
    );
  } else {
    control = (
      <input
        type="text"
        value={String(value ?? "")}
        minLength={setting.minLength}
        disabled={disabled}
        onChange={(event) => updateDraft(event.currentTarget.value)}
        onBlur={(event) => saveDraft(event.currentTarget.value)}
      />
    );
  }

  return (
    <article
      className="setting-entry"
      ref={entryRef}
      onBlur={(event) => {
        if (
          !["docProps", "propsTableHeader"].includes(setting.key) ||
          !isTextInput(event.target)
        )
          return;
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => {
          flushDocPropsRef.current();
          flushHeaderRef.current();
        }, 0);
      }}
    >
      <div className="setting-heading">
        {isToggle ? (
          control
        ) : isInlineSetting ? (
          <div className="setting-inline-row">
            <strong>{setting.label}</strong>
            <div className="setting-inline-control">{control}</div>
          </div>
        ) : (
          <strong>{setting.label}</strong>
        )}
        <p className="muted">
          {setting.key === "markdownCollisionRemediation"
            ? value === true
              ? "On: Prompt for selection when manual edits collide with generated Markdown."
              : "Off: Preserve manual edits in generated Markdown."
            : setting.description}
        </p>
      </div>
      {((!isToggle && !isInlineSetting) ||
        localError ||
        cssError ||
        status?.text) && (
        <div className="setting-control">
          {!isToggle && !isInlineSetting && control}
          {(localError || cssError || status?.text) && (
            <StatusMessage
              id={cssError ? errorId : undefined}
              className="setting-status"
              message={localError || cssError || status?.text || ""}
              error={Boolean(localError || cssError || status?.error)}
            />
          )}
          {setting.key === "docProps" &&
            status?.error &&
            (pendingDocProps.current || submittedDocProps.current) && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  const next =
                    pendingDocProps.current || submittedDocProps.current;
                  if (!next) return;
                  pendingDocProps.current = undefined;
                  submittedDocProps.current = next;
                  commit(next);
                }}
              >
                Retry
              </button>
            )}
          {isPropsTableHeader &&
            status?.error &&
            (pendingHeader.current || submittedHeader.current) && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  const next = pendingHeader.current || submittedHeader.current;
                  if (!next) return;
                  pendingHeader.current = undefined;
                  submittedHeader.current = next;
                  commit(next);
                }}
              >
                Retry
              </button>
            )}
        </div>
      )}
    </article>
  );
}
