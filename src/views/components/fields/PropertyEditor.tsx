import type { PanelProp } from "../../documentationPanel";
import type { DocPropValue } from "../../../config/docProperties";
import { AuthorChips } from "../display/AuthorChips";
import { CheckboxField } from "./CheckboxField";
import { ChoiceChips } from "./ChoiceChips";
import { FormField } from "./FormField";
import { PropOptionsField } from "./PropertyOptionsField";
import { ReviewDateField } from "./ReviewDateField";
import { ListDefaultEditor } from "../forms/ListDefaultEditor";

interface PropEditorProps {
  prop: PanelProp;
  currentUser?: string;
  value: DocPropValue;
  documentKey?: string;
  onChange(value: DocPropValue): void;
}

/**
 * Chooses an editor for a document property and its configured type.
 * @param param1 The property editor properties.
 * @param param1.prop The property metadata and options.
 * @param param1.currentUser The current user used for document approval.
 * @param param1.value The current property value.
 * @param param1.documentKey The document identity used to reset list editors.
 * @param param1.onChange Receives the edited value.
 * @returns The appropriate property editor.
 * @environment Needs review. Observed imports: `./FormField`, `../display/AuthorChips`, `./CheckboxField`, `../forms/ListDefaultEditor`, `./ChoiceChips`, `./PropertyOptionsField`, `./ReviewDateField`.
 */
export function PropEditor({
  prop,
  currentUser,
  value,
  documentKey,
  onChange,
}: PropEditorProps) {
  if (prop.readOnly) {
    return (
      <FormField label={prop.key}>
        <textarea readOnly value={String(value)} />
        <span className="muted">
          This value cannot be edited in the dashboard.
        </span>
      </FormField>
    );
  }
  const isNumber =
    prop.type === "number" ||
    (!prop.type && typeof prop.value === "number");
  if (prop.key === "Author") {
    const authors =
      typeof value === "string"
        ? value
        : Array.isArray(value)
          ? value.filter((item): item is string => typeof item === "string")
          : "";
    return <AuthorChips authors={authors} />;
  }

  if (prop.key === "reviewedBy") {
    return (
      <CheckboxField
        label="Approve document"
        checked={Boolean(value)}
        onChange={(checked) => onChange(checked ? currentUser || "" : "")}
      />
    );
  }

  if (
    prop.type === "list" ||
    prop.type === "tags" ||
    (!prop.type && Array.isArray(value))
  ) {
    if (!Array.isArray(value)) {
      return (
        <span className="error">Invalid list value for "{prop.key}".</span>
      );
    }
    return (
      <ListDefaultEditor
        key={`${documentKey ?? ""}:${prop.type ?? "list"}`}
        label={prop.key}
        values={value}
        options={prop.options.filter(
          (option): option is string | number =>
            typeof option === "string" || typeof option === "number",
        )}
        constrained={prop.options.length > 0}
        tags={prop.type === "tags"}
        disabled={false}
        onChange={onChange}
      />
    );
  }

  if (
    ["Status", "Platforms"].includes(prop.key) &&
    prop.options.length &&
    prop.options.every((option) => typeof option === "string") &&
    typeof value === "string"
  ) {
    return (
      <ChoiceChips
        label={prop.key}
        name={prop.key}
        options={prop.options.filter(
          (option): option is string => typeof option === "string",
        )}
        value={value}
        onChange={onChange}
      />
    );
  }

  if (
    prop.type === "checkbox" ||
    (!prop.type && typeof prop.value === "boolean")
  ) {
    return (
      <CheckboxField
        label={prop.key}
        checked={value === true}
        disabled={
          prop.options.length > 0 &&
          !prop.options.includes(value !== true)
        }
        onChange={onChange}
      />
    );
  }

  if (prop.options.length) {
    return (
      <PropOptionsField
        prop={prop}
        value={value}
        onChange={onChange}
      />
    );
  }

  if (prop.key === "lastReviewed" && typeof value === "string") {
    return <ReviewDateField value={value} onChange={onChange} />;
  }

  return (
    <FormField label={prop.key}>
      <input
        type={
          isNumber
            ? "number"
            : prop.type === "date"
              ? "date"
              : prop.type === "datetime"
                ? "datetime-local"
                : "text"
        }
        step={isNumber ? "any" : prop.type === "datetime" ? 1 : undefined}
        required={
          isNumber ||
          prop.type === "date" ||
          prop.type === "datetime" ||
          undefined
        }
        disabled={prop.key === "componentType"}
        value={String(value)}
        onChange={(event) => {
          const next = event.currentTarget.value;
          onChange(isNumber && next !== "" ? Number(next) : next);
        }}
      />
    </FormField>
  );
}
