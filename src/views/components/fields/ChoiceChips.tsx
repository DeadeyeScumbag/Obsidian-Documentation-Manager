interface ChoiceChipsProps {
  label: string;
  name: string;
  options: string[];
  value: string | string[];
  onChange(value: string): void;
}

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
