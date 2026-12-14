import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
}

/**
 * Wraps a form control in a labeled property field.
 * @param param1 The field properties.
 * @param param1.label The visible field label.
 * @param param1.children The field control and supporting content.
 * @returns The labeled field.
 * @environment node
 */
export function FormField({ label, children }: FormFieldProps) {
  return (
    <label className="property-field">
      <span>{label}</span>
      {children}
    </label>
  );
}
