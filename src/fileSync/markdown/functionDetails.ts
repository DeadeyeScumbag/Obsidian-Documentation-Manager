import type { FunctionDetails } from "../../types";

export const FUNC_DETAIL_KEYS = [
  "returnDetails",
  "sideEffects",
  "failureBehavior",
  "environment",
] as const satisfies readonly (keyof FunctionDetails)[];

export const FUNC_DETAIL_LABELS: Record<keyof FunctionDetails, string> = {
  returnDetails: "Return details",
  sideEffects: "Side effects",
  failureBehavior: "Failure behavior",
  environment: "Environment",
};

/**
 * Gets the HTML element ID for a function detail key.
 * @param key The function detail key.
 * @returns The HTML element ID for the specified function detail key.
 * @environment Needs review. Observed imports: none.
 */
export function funcDetailId(key: keyof FunctionDetails): string {
  return `function-${key}`;
}

/**
 * Determines if a function detail value is considered complete.
 * @param value The function detail value to check.
 * @returns True if the value is non-empty and does not start with "needs review".
 * @environment Needs review. Observed imports: none.
 */
export function isFuncDetailComplete(value: string | undefined): boolean {
  return !!value?.trim() && !/^needs review\b/i.test(value.trim());
}
