import { useLayoutEffect, useRef } from "react";

/**
 * Reads a display value from an element for change animation.
 * @param element The element to inspect.
 * @returns The element's current value or text.
 */
function getElementValue(element: HTMLElement): string {
  if (element instanceof HTMLInputElement) {
    return element.type === "checkbox" || element.type === "radio"
      ? String(element.checked)
      : element.value;
  }
  if (
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement
  ) {
    return element.value;
  }
  if (element instanceof HTMLProgressElement) {
    return `${element.value}:${element.hasAttribute("value")}`;
  }
  return element.textContent ?? "";
}

/**
 * Animates changed activity panel values when switching documents.
 * @param propertiesFile The current document path, if any.
 * @param hidden Whether the activity panel is hidden.
 * @returns A reference to attach to the activity panel.
 * @environment Needs review. Observed imports: `react`. Observed runtime references: `window`.
 */
export function useActivityPanelAnimation(
  propertiesFile: string | undefined,
  hidden: boolean,
) {
  const panel = useRef<HTMLElement>(null);
  const previousValues = useRef<Map<HTMLElement, string> | undefined>(
    undefined,
  );
  const previousFile = useRef<string | undefined>(undefined);
  const hasDisplayedFile = useRef(false);

  useLayoutEffect(() => {
    if (!panel.current) return;
    const animateChanges =
      hasDisplayedFile.current &&
      previousFile.current !== propertiesFile &&
      !hidden &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = panel.current.querySelectorAll<HTMLElement>(
      [
        ".completion-heading > span",
        ".completion-heading > strong",
        ".completion progress",
        ".completion-caption",
        ".status-card > p",
        ".content-card > p",
        ".properties-heading button",
        ".property-grid input",
        ".property-grid select",
        ".property-grid textarea",
        ".property-field > span",
        ".property-field > label",
        ".property-field legend",
        ".approve-field > span",
        ".authors-field [role='listitem']",
        ".authors-field .muted",
      ].join(", "),
    );
    const next = new Map<HTMLElement, string>();
    for (const element of elements) {
      const value = getElementValue(element);
      next.set(element, value);
      if (
        animateChanges &&
        previousValues.current &&
        previousValues.current.get(element) !== value
      ) {
        const target =
          element instanceof HTMLInputElement && element.type === "radio"
            ? element.nextElementSibling
            : element;
        target?.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 500,
          easing: "ease",
        });
      }
    }
    previousValues.current = next;
    previousFile.current = propertiesFile;
    hasDisplayedFile.current ||= propertiesFile !== undefined;
  });

  return panel;
}
