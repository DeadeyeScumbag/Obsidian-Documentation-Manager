import { hashContent } from "../../hashContent";

/**
 *
 * @param value
 * @returns
 * @environment Needs review. Observed imports: `../../hashContent`.
 */
export function hashNormalizedMarkdown(value: string): string {
  return hashContent(value.replace(/\r\n/g, "\n"));
}
