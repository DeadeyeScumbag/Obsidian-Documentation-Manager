interface CheckboxFieldProps {
  checked: boolean;
  label?: string;
  ariaLabel?: string;
  className?: string;
  role?: "switch";
  disabled?: boolean;
  onChange(checked: boolean): void;
}

/**
 * Renders a controlled checkbox with an optional visible label.
 * @param param1 The checkbox properties.
 * @param param1.checked The current checked state.
 * @param param1.label The optional visible label.
 * @param param1.ariaLabel The optional accessible label.
 * @param param1.className The label's CSS class.
 * @param param1.role The optional switch role.
 * @param param1.disabled Whether the checkbox is disabled.
 * @param param1.onChange Receives the updated checked state.
 * @returns The checkbox or labeled checkbox.
 * @environment node
 */
export function CheckboxField({
  checked,
  label,
  ariaLabel,
  className = "approve-field",
  role,
  disabled,
  onChange,
}: CheckboxFieldProps) {
  const input = (
    <input
      type="checkbox"
      role={role}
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
