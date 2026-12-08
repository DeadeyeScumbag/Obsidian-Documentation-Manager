import type { DocPropertyValue } from "../../../config/docProperties";
import type { PanelProperty } from "../../documentationPanel";
import { FormField } from "./FormField";

export function PropertyOptionsField({ property, value, onChange }: {
  property: PanelProperty;
  value: DocPropertyValue;
  onChange(value: DocPropertyValue): void;
}) {
  const selected = JSON.stringify(value);
  const available = property.options.some((option) => JSON.stringify(option) === selected);
  return (
    <FormField label={property.key}>
      <select required value={available ? selected : ""} onChange={(event) => {
        const option = property.options.find((item) => JSON.stringify(item) === event.currentTarget.value);
        if (option !== undefined) onChange(option);
      }}>
        {!available && (property.key === "componentType"
          ? <option value="" hidden />
          : <option value="" disabled>Select a value</option>)}
        {property.options.map((option) => (
          <option value={JSON.stringify(option)} key={JSON.stringify(option)}>{String(option)}</option>
        ))}
      </select>
    </FormField>
  );
}
