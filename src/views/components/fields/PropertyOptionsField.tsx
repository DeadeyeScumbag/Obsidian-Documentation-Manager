import type { DocPropValue } from "../../../config/docProperties";
import type { PanelProp } from "../../documentationPanel";
import { FormField } from "./FormField";

/**
 * Renders a select field for a property's configured options.
 * @param param1 The field properties.
 * @param param1.prop The property metadata and options.
 * @param param1.value The current property value.
 * @param param1.onChange Receives the selected value.
 * @returns The property option selector.
 * @environment Needs review. Observed imports: `./FormField`.
 */
export function PropOptionsField({
  prop,
  value,
  onChange,
}: {
  prop: PanelProp;
  value: DocPropValue;
  onChange(value: DocPropValue): void;
}) {
  const selected = JSON.stringify(value);
  const available = prop.options.some(
    (option) => JSON.stringify(option) === selected,
  );
  return (
    <FormField label={prop.key}>
      <select
        required
        value={available ? selected : ""}
        onChange={(event) => {
          const option = prop.options.find(
            (item) => JSON.stringify(item) === event.currentTarget.value,
          );
          if (option !== undefined) onChange(option);
        }}
      >
        {!available &&
          (prop.key === "componentType" ? (
            <option value="" hidden />
          ) : (
            <option value="" disabled>
              Select a value
            </option>
          ))}
        {prop.options.map((option) => (
          <option value={JSON.stringify(option)} key={JSON.stringify(option)}>
            {String(option)}
          </option>
        ))}
      </select>
    </FormField>
  );
}
