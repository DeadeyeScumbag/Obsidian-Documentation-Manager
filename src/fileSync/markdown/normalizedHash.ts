import { hashContent } from "../../hashContent";

/**
 * Hashes the normalized markdown content by replacing CRLF with LF and then hashing.
 * @param value The markdown content to normalize and hash.
 * @returns The hash of the normalized markdown content.
 * @environment Needs review. Observed imports: `../../hashContent`.
 */
export function hashNormalizedMD(value: string): string {
  return hashContent(value.replace(/\r\n/g, "\n"));
}
