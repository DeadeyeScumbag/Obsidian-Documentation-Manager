import * as vscode from "vscode";
import {
  BUILT_IN_DOC_PROPERTY_TYPES,
  isReservedDocPropertyName,
  validateDocProperties,
} from "./docProperties";

type Scope = "globalValue" | "workspaceValue";
type RecordValue = Record<string, unknown>;

/**
 * Validates a legacy configuration value as an object.
 * @param value The configuration value.
 * @param key The setting name used in errors.
 * @returns The record, or an empty record when unset.
 */
function readRecord(value: unknown, key: string): RecordValue {
  if (value === undefined) return {};
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`Cannot migrate ${key}: expected an object.`);
  }
  return value as RecordValue;
}

/**
 * Reads a legacy record whose values must be strings.
 * @param value The configuration value.
 * @param key The setting name used in errors.
 * @returns The validated string record.
 */
function readStrings(value: unknown, key: string): Record<string, string> {
  const record = readRecord(value, key);
  if (Object.values(record).some((entry) => typeof entry !== "string")) {
    throw new Error(`Cannot migrate ${key}: its values must be strings.`);
  }
  return record as Record<string, string>;
}

/**
 * Reads and normalizes a legacy list of string options.
 * @param value The configuration value.
 * @param key The setting name used in errors.
 * @returns The normalized options, or undefined when unset.
 */
function readOptions(value: unknown, key: string): string[] | undefined {
  if (value === undefined) return undefined;
  if (
    !Array.isArray(value) ||
    value.some((entry) => typeof entry !== "string")
  ) {
    throw new Error(`Cannot migrate ${key}: expected a list of strings.`);
  }
  return value.map((entry) => entry.trim()).filter(Boolean);
}

/**
 * Merges property definitions and their per-root defaults.
 * @param base The inherited definitions.
 * @param overlay The definitions to apply.
 * @returns The merged definitions.
 */
function mergeFields(base: RecordValue, overlay: RecordValue): RecordValue {
  const merged = { ...base };
  for (const [name, value] of Object.entries(overlay)) {
    const inherited = readRecord(merged[name], "docProps");
    const current = readRecord(value, "docProps");
    merged[name] = {
      ...inherited,
      ...current,
      ...(inherited.rootDefaults !== undefined &&
      current.rootDefaults !== undefined
        ? {
            rootDefaults: {
              ...readRecord(inherited.rootDefaults, "rootDefaults"),
              ...readRecord(current.rootDefaults, "rootDefaults"),
            },
          }
        : {}),
    };
  }
  return merged;
}

/**
 * Migrates legacy document property settings into the typed property configuration.
 * @returns A promise that resolves after applicable settings are migrated.
 */
export async function migrateDocPropsSettings(): Promise<void> {
  const settings = vscode.workspace.getConfiguration("source-doc-watcher");
  const defaults = settings.inspect<unknown>("defaultDocProps");
  const custom = settings.inspect<unknown>("customDocProps");
  const combined = settings.inspect<unknown>("docProps");
  const oldOptions = settings.inspect<unknown>("customDocPropOptions");
  const statuses = settings.inspect<unknown>("docStatuses");
  const platforms = settings.inspect<unknown>("platforms");
  const componentType = settings.inspect<unknown>("defaultComponentType");
  const readComponentType = (value: unknown): string | undefined => {
    if (value === undefined) return undefined;
    if (typeof value !== "string")
      throw new Error(
        "Cannot migrate defaultComponentType: expected a string.",
      );
    const trimmed = value.trim() || "generic";
    return trimmed.toLowerCase() === "generic" ? "" : trimmed;
  };
  const globalComponentType = readComponentType(componentType?.globalValue);
  const workspaceComponentType = readComponentType(
    componentType?.workspaceValue,
  );
  const globalCustom = readStrings(custom?.globalValue, "customDocProps");
  const scopes: { scope: Scope; target: vscode.ConfigurationTarget }[] = [
    { scope: "globalValue", target: vscode.ConfigurationTarget.Global },
    { scope: "workspaceValue", target: vscode.ConfigurationTarget.Workspace },
  ];
  let inherited = readRecord(combined?.defaultValue, "docProps");
  let originalInherited = inherited;
  const migrations = scopes.map(({ scope, target }) => {
    const oldDefaults = readStrings(defaults?.[scope], "defaultDocProps");
    const oldCustom = readStrings(custom?.[scope], "customDocProps");
    const current = readRecord(combined?.[scope], "docProps");
    const options = readRecord(oldOptions?.[scope], "customDocPropOptions");
    const statusOptions = readOptions(statuses?.[scope], "docStatuses");
    const platformOptions = readOptions(platforms?.[scope], "platforms");
    for (const name of Object.keys(oldCustom)) {
      if (isReservedDocPropertyName(name)) {
        throw new Error(
          `Cannot migrate customDocProps: "${name}" is a built-in property.`,
        );
      }
    }

    const oldEntries = Object.entries(oldDefaults).filter(
      ([name]) =>
        scope !== "workspaceValue" || !Object.hasOwn(globalCustom, name),
    );
    const legacy = {
      ...Object.fromEntries(oldEntries),
      ...oldCustom,
      ...current,
    };
    const fields: RecordValue = {};
    for (const [name, value] of Object.entries(legacy)) {
      if (typeof value === "string") {
        const type = Object.hasOwn(BUILT_IN_DOC_PROPERTY_TYPES, name)
          ? BUILT_IN_DOC_PROPERTY_TYPES[
              name as keyof typeof BUILT_IN_DOC_PROPERTY_TYPES
            ]
          : "text";
        fields[name] = { type, default: value };
      } else {
        fields[name] = readRecord(value, "docProps");
      }
    }
    const addOptions = (name: string, values: string[]) => {
      const currentField = readRecord(fields[name], "docProps");
      if (Object.hasOwn(currentField, "validValues")) return;
      const inheritedField = readRecord(inherited[name], "docProps");
      fields[name] = {
        ...(!Object.keys(inheritedField).length &&
        !Object.keys(currentField).length
          ? { type: "text", default: values[0] ?? "" }
          : {}),
        ...currentField,
        validValues: values,
      };
    };
    if (statusOptions) addOptions("Status", statusOptions);
    if (platformOptions) addOptions("Platforms", platformOptions);
    for (const [name, value] of Object.entries(options)) {
      if (isReservedDocPropertyName(name)) {
        throw new Error(
          `Cannot migrate customDocPropOptions: "${name}" is a built-in property.`,
        );
      }
      addOptions(name, readOptions(value, "customDocPropOptions") ?? []);
    }
    for (const [name, value] of Object.entries(fields)) {
      const currentField = readRecord(value, "docProps");
      if (
        !Object.hasOwn(inherited, name) &&
        !Object.hasOwn(currentField, "validValues")
      ) {
        fields[name] = { ...currentField, validValues: [] };
      }
    }
    originalInherited = mergeFields(originalInherited, fields);
    const originalComponent = readRecord(
      originalInherited.componentType,
      "docProps",
    );
    const legacyComponent =
      scope === "workspaceValue"
        ? (workspaceComponentType ?? globalComponentType)
        : globalComponentType;
    const nextComponent = readRecord(
      mergeFields(inherited, fields).componentType,
      "docProps",
    );
    if (
      legacyComponent !== undefined &&
      originalComponent.default === "" &&
      nextComponent.default !== legacyComponent
    ) {
      fields.componentType = {
        ...readRecord(fields.componentType, "docProps"),
        default: legacyComponent,
      };
    }
    inherited = mergeFields(inherited, fields);
    const validationError = validateDocProperties(inherited, "migration");
    if (validationError) throw new Error(validationError);
    const changed =
      defaults?.[scope] !== undefined ||
      custom?.[scope] !== undefined ||
      oldOptions?.[scope] !== undefined ||
      statuses?.[scope] !== undefined ||
      platforms?.[scope] !== undefined ||
      componentType?.[scope] !== undefined ||
      (legacyComponent !== undefined &&
        originalComponent.default === "" &&
        nextComponent.default !== legacyComponent) ||
      Object.values(current).some((value) => typeof value === "string");
    return { scope, target, fields, changed };
  });

  if (!migrations.some((migration) => migration.changed)) return;
  for (const migration of [...migrations].reverse()) {
    if (migration.changed)
      await settings.update("docProps", migration.fields, migration.target);
  }
  for (const key of [
    "defaultDocProps",
    "customDocProps",
    "customDocPropOptions",
    "docStatuses",
    "platforms",
    "defaultComponentType",
  ] as const) {
    const inspection = {
      defaultDocProps: defaults,
      customDocProps: custom,
      customDocPropOptions: oldOptions,
      docStatuses: statuses,
      platforms,
      defaultComponentType: componentType,
    }[key];
    for (const { scope, target } of migrations) {
      if (inspection?.[scope] !== undefined)
        await settings.update(key, undefined, target);
    }
  }
}
