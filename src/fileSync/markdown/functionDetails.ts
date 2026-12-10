import type { FunctionDetails } from "../../types";

export const FUNCTION_DETAIL_KEYS = [
  "returnDetails",
  "sideEffects",
  "failureBehavior",
  "environment",
] as const satisfies readonly (keyof FunctionDetails)[];

export const FUNCTION_DETAIL_LABELS: Record<keyof FunctionDetails, string> = {
  returnDetails: "Return details",
  sideEffects: "Side effects",
  failureBehavior: "Failure behavior",
  environment: "Environment",
};

/**
 *
 * @param key
 * @returns
 * @environment
 */
export function functionDetailId(key: keyof FunctionDetails): string {
  return `function-${key}`;
}

/**
 *
 * @param value
 * @returns
 * @environment
 */
export function isFunctionDetailComplete(value: string | undefined): boolean {
  return !!value?.trim() && !/^needs review\b/i.test(value.trim());
}
