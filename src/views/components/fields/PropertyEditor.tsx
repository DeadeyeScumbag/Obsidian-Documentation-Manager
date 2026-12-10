import type { PanelProperty } from "../../documentationPanel";
import type { DocPropertyValue } from "../../../config/docProperties";
import { AuthorChips } from "../display/AuthorChips";
import { CheckboxField } from "./CheckboxField";
import { ChoiceChips } from "./ChoiceChips";
import { FormField } from "./FormField";
import { PropertyOptionsField } from "./PropertyOptionsField";
import { ReviewDateField } from "./ReviewDateField";
import { ListDefaultEditor } from "../forms/ListDefaultEditor";

interface PropertyEditorProps {
  property: PanelProperty;
  currentUser?: string;
  value: DocPropertyValue;
  documentKey?: string;
  onChange(value: DocPropertyValue): void;
}

/**
 * Chooses an editor for a document property and its configured type.
 * @param param1 The property editor properties.
 * @param param1.property The property metadata and options.
 * @param param1.currentUser The current user used for document approval.
 * @param param1.value The current property value.
 * @param param1.documentKey The document identity used to reset list editors.
 * @param param1.onChange Receives the edited value.
 * @returns The appropriate property editor.
 * @environment Needs review. Observed imports: `./FormField`, `../display/AuthorChips`, `./CheckboxField`, `../forms/ListDefaultEditor`, `./ChoiceChips`, `./PropertyOptionsField`, `./ReviewDateField`.
 */
export function PropertyEditor({
  property,
  currentUser,
  value,
  documentKey,
  onChange,
}: PropertyEditorProps) {
  if (property.readOnly) {
    return (
      <FormField label={property.key}>
        <textarea readOnly value={String(value)} />
        <span className="muted">
          This value cannot be edited in the dashboard.
        </span>
      </FormField>
    );
  }
  const isNumber =
    property.type === "number" ||
    (!property.type && typeof property.value === "number");
  if (property.key === "Author") {
    const authors =
      typeof value === "string"
        ? value
        : Array.isArray(value)
          ? value.filter((item): item is string => typeof item === "string")
          : "";
    return <AuthorChips authors={authors} />;
  }

  if (property.key === "reviewedBy") {
    return (
      <CheckboxField
        label="Approve document"
        checked={Boolean(value)}
        onChange={(checked) => onChange(checked ? currentUser || "" : "")}
      />
    );
  }

  if (
    property.type === "list" ||
    property.type === "tags" ||
    (!property.type && Array.isArray(value))
  ) {
    if (!Array.isArray(value)) {
      return (
        <span className="error">Invalid list value for "{property.key}".</span>
      );
    }
    return (
      <ListDefaultEditor
        key={`${documentKey ?? ""}:${property.type ?? "list"}`}
        label={property.key}
        values={value}
        options={property.options.filter(
          (option): option is string | number =>
            typeof option === "string" || typeof option === "number",
        )}
        constrained={property.options.length > 0}
        tags={property.type === "tags"}
        disabled={false}
        onChange={onChange}
      />
    );
  }

  if (
    ["Status", "Platforms"].includes(property.key) &&
    property.options.length &&
    property.options.every((option) => typeof option === "string") &&
    typeof value === "string"
  ) {
    return (
      <ChoiceChips
        label={property.key}
        name={property.key}
        options={property.options.filter(
          (option): option is string => typeof option === "string",
        )}
        value={value}
        onChange={onChange}
      />
    );
  }

  if (
    property.type === "checkbox" ||
    (!property.type && typeof property.value === "boolean")
  ) {
    return (
      <CheckboxField
        label={property.key}
        checked={value === true}
        disabled={
          property.options.length > 0 &&
          !property.options.includes(value !== true)
        }
        onChange={onChange}
      />
    );
  }

  if (property.options.length) {
    return (
      <PropertyOptionsField
        property={property}
        value={value}
        onChange={onChange}
      />
    );
  }

  if (property.key === "lastReviewed" && typeof value === "string") {
    return <ReviewDateField value={value} onChange={onChange} />;
  }

  return (
    <FormField label={property.key}>
      <input
        type={
          isNumber
            ? "number"
            : property.type === "date"
              ? "date"
              : property.type === "datetime"
                ? "datetime-local"
                : "text"
        }
        step={isNumber ? "any" : property.type === "datetime" ? 1 : undefined}
        required={
          isNumber ||
          property.type === "date" ||
          property.type === "datetime" ||
          undefined
        }
        disabled={property.key === "componentType"}
        value={String(value)}
        onChange={(event) => {
          const next = event.currentTarget.value;
          onChange(isNumber && next !== "" ? Number(next) : next);
        }}
      />
    </FormField>
  );
}
