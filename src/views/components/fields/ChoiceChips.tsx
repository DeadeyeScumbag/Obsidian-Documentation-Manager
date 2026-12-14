interface ChoiceChipsProps {
  label: string;
  name: string;
  options: string[];
  value: string | string[];
  onChange(value: string): void;
}

/**
 * Renders a radio group as selectable chips.
 * @param param1 The choice properties.
 * @param param1.label The group label.
 * @param param1.name The radio group name.
 * @param param1.options The available choices.
 * @param param1.value The current value.
 * @param param1.onChange Receives the selected option.
 * @returns The choice fieldset.
 * @environment node
 */
export function ChoiceChips({
  label,
  name,
  options,
  value,
  onChange,
}: ChoiceChipsProps) {
  return (
    <fieldset className="property-field">
      <legend>{label}</legend>
      <div className="chip-bar">
        {options.map((option) => (
          <label className="chip-option" key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              required
              checked={!Array.isArray(value) && value === option}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
