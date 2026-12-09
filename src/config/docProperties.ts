export const BUILT_IN_DOC_PROPERTIES = [
  "fileName",
  "componentType",
  "Status",
  "Platforms",
  "lastReviewed",
  "reviewedBy",
] as const;

export const HIDDEN_DOC_PROPERTIES = new Set(["fileName", "whereUsed"]);

/**
 * Checks whether a document property name is reserved.
 * @param name The property name to check.
 * @returns Whether the trimmed name matches a reserved name, ignoring case.
 */
export function isReservedDocPropertyName(name: string): boolean {
  const normalized = name.trim().toLowerCase();
  return [...BUILT_IN_DOC_PROPERTIES, "Author", "whereUsed"].some(
    (property) => property.toLowerCase() === normalized,
  );
}

/**
 * Selects the generic or general component kind when available.
 * @param componentKinds The available component kinds.
 * @returns The selected kind, or generic if neither is available.
 */
export function resolveDefaultComponentType(
  componentKinds: Iterable<string>,
): string {
  const kinds = [...componentKinds];
  return (
    kinds.find((kind) => kind === "generic") ??
    kinds.find((kind) => kind.toLowerCase() === "generic") ??
    kinds.find((kind) => kind === "general") ??
    kinds.find((kind) => kind.toLowerCase() === "general") ??
    "generic"
  );
}

/**
 * Resolves the allowed values for a document property.
 * @param name The property name.
 * @param definitions The configured property definitions.
 * @param componentKinds The available component kinds.
 * @returns The allowed values, filtered to available kinds for componentType.
 */
export function getDocPropertyOptions(
  name: string,
  definitions: Record<string, DocPropertyDefinition>,
  componentKinds: Iterable<string>,
): DocPropertyScalar[] {
  const configured = definitions[name]?.validValues ?? [];
  return name === "componentType"
    ? [...componentKinds].filter(
        (kind) => !configured.length || configured.includes(kind),
      )
    : configured;
}

export type DocPropertyType =
  | "text"
  | "link"
  | "list"
  | "number"
  | "checkbox"
  | "date"
  | "datetime"
  | "tags";
export type DocPropertyScalar = string | number | boolean;
export type DocPropertyValue = DocPropertyScalar | (string | number)[];

/**
 * Checks whether a value has a supported document property shape.
 * @param value The value to check.
 * @returns Whether the value is a supported scalar or list.
 */
export function isUntypedDocPropertyValue(
  value: unknown,
): value is DocPropertyValue {
  return (
    typeof value === "string" ||
    typeof value === "boolean" ||
    (typeof value === "number" && Number.isFinite(value)) ||
    (Array.isArray(value) &&
      value.every(
        (entry) =>
          typeof entry === "string" ||
          (typeof entry === "number" && Number.isFinite(entry)),
      ))
  );
}

export interface DocPropertyDefinition {
  type: DocPropertyType;
  default: DocPropertyValue;
  validValues: DocPropertyScalar[];
  rootDefaults?: Record<string, DocPropertyValue | null>;
}

/**
 * Copies per-root property defaults to renamed source root keys.
 * @param fields The document property definitions.
 * @param oldRoots The original source roots.
 * @param newRoots The corresponding renamed source roots.
 * @returns Updated definitions, or undefined if no defaults changed.
 */
export function copyRenamedRootDefaults(
  fields: Record<string, DocPropertyDefinition>,
  oldRoots: string[],
  newRoots: string[],
): Record<string, DocPropertyDefinition> | undefined {
  if (oldRoots.length !== newRoots.length)
    throw new Error("Cannot remap source root defaults: root counts differ.");
  let changed = false;
  const updated = { ...fields };
  for (const [name, field] of Object.entries(fields)) {
    if (!field.rootDefaults) continue;
    const rootDefaults = { ...field.rootDefaults };
    let fieldChanged = false;
    for (let index = 0; index < oldRoots.length; index++) {
      const oldRoot = oldRoots[index];
      const newRoot = newRoots[index];
      if (oldRoot === newRoot || !Object.hasOwn(field.rootDefaults, oldRoot))
        continue;
      const value = field.rootDefaults[oldRoot];
      if (
        Object.hasOwn(rootDefaults, newRoot) &&
        JSON.stringify(rootDefaults[newRoot]) !== JSON.stringify(value)
      ) {
        throw new Error(
          `Cannot move the "${name}" default to source root "${newRoot}": an override already exists.`,
        );
      }
      rootDefaults[newRoot] = value;
      changed = true;
      fieldChanged = true;
    }
    if (fieldChanged) updated[name] = { ...field, rootDefaults };
  }
  return changed ? updated : undefined;
}

export const DOC_PROPERTY_TYPES: DocPropertyType[] = [
  "text",
  "link",
  "list",
  "number",
  "checkbox",
  "date",
  "datetime",
  "tags",
];

export const BUILT_IN_DOC_PROPERTY_TYPES: Record<
  (typeof BUILT_IN_DOC_PROPERTIES)[number],
  DocPropertyType
> = {
  fileName: "link",
  componentType: "text",
  Status: "text",
  Platforms: "text",
  lastReviewed: "date",
  reviewedBy: "text",
};

export const DEFAULT_DOC_PROPERTY_DEFINITIONS: Record<
  string,
  DocPropertyDefinition
> = {
  fileName: {
    type: "link",
    default: "[{{fileName}}](vscode:{{sourcePath}})",
    validValues: [],
  },
  componentType: { type: "text", default: "", validValues: [] },
  Status: {
    type: "text",
    default: "alpha",
    validValues: ["alpha", "beta", "in-review", "active", "deprecated"],
  },
  Platforms: {
    type: "text",
    default: "Both",
    validValues: ["iOS", "Android", "Both", "Web"],
  },
  lastReviewed: { type: "date", default: "{{date}}", validValues: [] },
  reviewedBy: { type: "text", default: "{{reviewer}}", validValues: [] },
};

/**
 * Validates a calendar date in year-month-day format.
 * @param value The date string.
 * @returns Whether the string represents a valid date.
 */
function isDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-"))
    return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

/**
 * Checks a property value against its type and optional allowed values.
 * @param type The document property type.
 * @param value The value to validate.
 * @param validValues The allowed scalar values, or an empty list for unrestricted values.
 * @returns Whether the value is valid for the property.
 */
export function isDocPropertyValue(
  type: DocPropertyType,
  value: unknown,
  validValues: DocPropertyScalar[] = [],
): value is DocPropertyValue {
  let valid = false;
  switch (type) {
    case "text":
    case "link":
      valid = typeof value === "string";
      break;
    case "number":
      valid = typeof value === "number" && Number.isFinite(value);
      break;
    case "checkbox":
      valid = typeof value === "boolean";
      break;
    case "date":
      valid = typeof value === "string" && isDate(value);
      break;
    case "datetime":
      valid =
        typeof value === "string" &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(value) &&
        isDate(value.slice(0, 10)) &&
        Number(value.slice(11, 13)) < 24 &&
        Number(value.slice(14, 16)) < 60 &&
        (value.length < 19 || Number(value.slice(17, 19)) < 60);
      break;
    case "list":
      valid =
        Array.isArray(value) &&
        value.every(
          (item) =>
            typeof item === "string" ||
            (typeof item === "number" && Number.isFinite(item)),
        );
      break;
    case "tags":
      valid =
        Array.isArray(value) && value.every((item) => typeof item === "string");
      break;
  }
  if (!valid || !validValues.length) return valid;
  return Array.isArray(value)
    ? value.every((item) => validValues.includes(item))
    : validValues.includes(value as DocPropertyScalar);
}

/**
 * Validates a document property definition, including defaults and allowed values.
 * @param name The property name.
 * @param value The definition to validate.
 * @returns A validation error message, or undefined when valid.
 */
export function validateDocPropertyDefinition(
  name: string,
  value: unknown,
): string | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return `Invalid field "${name}".`;
  const field = value as Partial<DocPropertyDefinition>;
  if (!field.type || !DOC_PROPERTY_TYPES.includes(field.type))
    return `Invalid type for "${name}".`;
  if (name === "tags" ? field.type !== "tags" : field.type === "tags") {
    return 'The tags type is only available for the "tags" property.';
  }
  const builtInType = Object.hasOwn(BUILT_IN_DOC_PROPERTY_TYPES, name)
    ? BUILT_IN_DOC_PROPERTY_TYPES[
        name as keyof typeof BUILT_IN_DOC_PROPERTY_TYPES
      ]
    : undefined;
  if (builtInType && field.type !== builtInType)
    return `The type of "${name}" cannot be changed.`;
  if (!Array.isArray(field.validValues))
    return `Invalid allowed values for "${name}".`;
  const optionType =
    field.type === "list" || field.type === "tags" ? "text" : field.type;
  if (
    field.validValues.some((option) =>
      field.type === "list"
        ? !(
            typeof option === "string" ||
            (typeof option === "number" && Number.isFinite(option))
          )
        : !isDocPropertyValue(optionType, option),
    )
  )
    return `Invalid allowed values for "${name}".`;
  const { type, validValues } = field;
  const validDefault = (entry: unknown) =>
    (name === "lastReviewed" && entry === "{{date}}") ||
    (name === "reviewedBy" && entry === "{{reviewer}}") ||
    (name === "fileName" &&
      typeof entry === "string" &&
      entry.includes("{{")) ||
    (name === "componentType" && entry === "") ||
    isDocPropertyValue(type, entry, validValues);
  if (!validDefault(field.default))
    return `Invalid default value for "${name}".`;
  if (field.rootDefaults !== undefined) {
    if (
      !field.rootDefaults ||
      typeof field.rootDefaults !== "object" ||
      Array.isArray(field.rootDefaults)
    ) {
      return `Invalid source root defaults for "${name}".`;
    }
    for (const [root, entry] of Object.entries(field.rootDefaults)) {
      if (
        !root ||
        root !== root.trim() ||
        (entry !== null && !validDefault(entry))
      ) {
        return `Invalid default value for "${name}" in source root "${root}".`;
      }
    }
  }
  return undefined;
}

/**
 * Validates document property names and definitions for a configuration context.
 * @param fields The property definitions to validate.
 * @param context The context used to select validation messages.
 * @returns A validation error message, or undefined when valid.
 */
export function validateDocProperties(
  fields: Record<string, unknown>,
  context: "config" | "dashboard" | "migration" = "config",
): string | undefined {
  for (const name of BUILT_IN_DOC_PROPERTIES) {
    if (
      !(context === "dashboard" ? name in fields : Object.hasOwn(fields, name))
    ) {
      if (context === "dashboard")
        return "Built-in document properties cannot be removed.";
      return context === "migration"
        ? `Cannot migrate docProps: missing "${name}".`
        : `Missing built-in document property "${name}".`;
    }
  }

  const names = new Set<string>();
  for (const [name, field] of Object.entries(fields)) {
    const normalized = name.trim().toLowerCase();
    const invalidName =
      !normalized || name !== name.trim() || names.has(normalized);
    names.add(normalized);
    const reservedName =
      isReservedDocPropertyName(name) &&
      !BUILT_IN_DOC_PROPERTIES.some((property) => property === name);
    if (invalidName || reservedName) {
      if (context === "migration") {
        return `Cannot migrate docProps: "${name}" is a reserved or duplicate property name.`;
      }
      return reservedName
        ? `Document property "${name}" uses a reserved name.`
        : `Invalid or duplicate document property name "${name}".`;
    }

    const error = validateDocPropertyDefinition(name, field);
    if (error)
      return context === "migration"
        ? `Cannot migrate docProps: ${error}`
        : error;
  }
  return undefined;
}
