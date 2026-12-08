interface CheckboxFieldProps {
  checked: boolean;
  label?: string;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
  onChange(checked: boolean): void;
}

export function CheckboxField({
  checked,
  label,
  ariaLabel,
  className = "approve-field",
  disabled,
  onChange,
}: CheckboxFieldProps) {
  const input = (
    <input
      type="checkbox"
      checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onChange={(event) => onChange(event.currentTarget.checked)}
    />
  );

  if (!label) return input;

  return (
    <label className={className}>
      <span>{label}</span>
      {input}
    </label>
  );
}
