interface SettingSchema {
  type: string;
  default?: unknown;
  description?: string;
  enum?: unknown[];
  items?: SettingSchema;
  properties?: Record<string, SettingSchema>;
  additionalProperties?: SettingSchema | boolean;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  minItems?: number;
}

interface ConfigurationSetting {
  key: string;
  label: string;
  schema: SettingSchema;
}

export interface ConfigurationGroup {
  title: string;
  settings: ConfigurationSetting[];
}

/**
 * Extracts dashboard setting groups from contributed configuration metadata.
 * @param value The configuration contribution or list of contributions.
 * @returns The recognized setting groups.
 */
export function parseConfigurationGroups(value: unknown): ConfigurationGroup[] {
  const groups = Array.isArray(value) ? value : [value];

  return groups.flatMap((group) => {
    if (
      !isRecord(group) ||
      typeof group.title !== "string" ||
      !isRecord(group.properties)
    ) {
      return [];
    }

    const settings = Object.entries(group.properties).flatMap(
      ([qualifiedKey, schema]) => {
        const prefix = "source-doc-watcher.";
        if (!qualifiedKey.startsWith(prefix) || !isSettingSchema(schema)) {
          return [];
        }

        const key = qualifiedKey.slice(prefix.length);
        if (
          [
            "defaultDocProps",
            "customDocProps",
            "customDocPropOptions",
            "docStatuses",
            "platforms",
            "rootPlatforms",
            "defaultComponentType",
          ].includes(key)
        )
          return [];
        const label = key
          .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
          .replace(/^./, (character) => character.toUpperCase());
        return [{ key, label, schema }];
      },
    );

    return [{ title: group.title, settings }];
  });
}

/**
 * Checks whether a value is a non-array object.
 * @param value The value to check.
 * @returns Whether the value is a record.
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

/**
 * Checks whether a value has a supported nested setting schema shape.
 * @param value The schema candidate.
 * @returns Whether the value is a setting schema.
 */
export function isSettingSchema(value: unknown): value is SettingSchema {
  if (!isRecord(value) || typeof value.type !== "string") return false;
  if (value.items !== undefined && !isSettingSchema(value.items)) {
    return false;
  }
  if (
    value.properties !== undefined &&
    (!isRecord(value.properties) ||
      !Object.values(value.properties).every(isSettingSchema))
  ) {
    return false;
  }
  if (
    value.additionalProperties !== undefined &&
    typeof value.additionalProperties !== "boolean" &&
    !isSettingSchema(value.additionalProperties)
  ) {
    return false;
  }
  return true;
}

/**
 * Validates a setting value against its schema and nested constraints.
 * @param schema The setting schema.
 * @param value The value to validate.
 * @returns Whether the value satisfies the schema.
 */
export function isValidSettingValue(
  schema: SettingSchema,
  value: unknown,
): boolean {
  if (schema.enum && !schema.enum.includes(value)) return false;

  switch (schema.type) {
    case "string":
      return (
        typeof value === "string" &&
        (schema.minLength === undefined || value.length >= schema.minLength)
      );
    case "boolean":
      return typeof value === "boolean";
    case "integer":
    case "number":
      return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        (schema.type !== "integer" || Number.isInteger(value)) &&
        (schema.minimum === undefined || value >= schema.minimum) &&
        (schema.maximum === undefined || value <= schema.maximum)
      );
    case "array": {
      if (
        !Array.isArray(value) ||
        (schema.minItems !== undefined && value.length < schema.minItems)
      ) {
        return false;
      }
      const itemSchema = schema.items;
      return (
        !itemSchema ||
        value.every((item) => isValidSettingValue(itemSchema, item))
      );
    }
    case "object":
      if (!isRecord(value)) return false;
      return Object.entries(value).every(([key, item]) => {
        const propertySchema = schema.properties?.[key];
        if (propertySchema) return isValidSettingValue(propertySchema, item);
        if (schema.additionalProperties === false) return false;
        return (
          !isSettingSchema(schema.additionalProperties) ||
          isValidSettingValue(schema.additionalProperties, item)
        );
      });
    default:
      return false;
  }
}
