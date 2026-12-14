/**
 * Checks whether an event target accepts text input.
 * @param element The event target to inspect.
 * @returns Whether the target is a textarea or text-like input.
 * @environment node
 */
export function isTextInput(element: EventTarget | null): boolean {
  return (
    element instanceof HTMLTextAreaElement ||
    (element instanceof HTMLInputElement &&
      ![
        "checkbox",
        "radio",
        "button",
        "submit",
        "reset",
        "hidden",
        "range",
        "color",
        "file",
      ].includes(element.type))
  );
}
