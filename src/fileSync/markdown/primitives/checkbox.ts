import { mdCheckboxString } from "../../../config";

/**
 * Formats a checkbox using the configured prefix.
 * @param label The checkbox label.
 * @returns The formatted checkbox.
 * @environment Needs review. Observed imports: `../../../config`.
 */
export function mdCheckbox(label: string): string {
  return `${mdCheckboxString} ${label}`;
}
