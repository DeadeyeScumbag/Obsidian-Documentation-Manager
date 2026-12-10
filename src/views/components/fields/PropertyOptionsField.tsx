import type { DocPropertyValue } from "../../../config/docProperties";
import type { PanelProperty } from "../../documentationPanel";
import { FormField } from "./FormField";

/**
 * Renders a select field for a property's configured options.
 * @param param1 The field properties.
 * @param param1.property The property metadata and options.
 * @param param1.value The current property value.
 * @param param1.onChange Receives the selected value.
 * @returns The property option selector.
 * @environment Needs review. Observed imports: `./FormField`.
 */
export function PropertyOptionsField({
  property,
  value,
  onChange,
}: {
  property: PanelProperty;
  value: DocPropertyValue;
  onChange(value: DocPropertyValue): void;
}) {
  const selected = JSON.stringify(value);
  const available = property.options.some(
    (option) => JSON.stringify(option) === selected,
  );
  return (
    <FormField label={property.key}>
      <select
        required
        value={available ? selected : ""}
        onChange={(event) => {
          const option = property.options.find(
            (item) => JSON.stringify(item) === event.currentTarget.value,
          );
          if (option !== undefined) onChange(option);
        }}
      >
        {!available &&
          (property.key === "componentType" ? (
            <option value="" hidden />
          ) : (
            <option value="" disabled>
              Select a value
            </option>
          ))}
        {property.options.map((option) => (
          <option value={JSON.stringify(option)} key={JSON.stringify(option)}>
            {String(option)}
          </option>
        ))}
      </select>
    </FormField>
  );
}
