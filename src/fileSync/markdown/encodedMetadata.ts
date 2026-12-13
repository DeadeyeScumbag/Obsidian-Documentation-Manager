/**
 *
 * @param encoded
 * @param invalidMessage
 * @returns
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function decodeMetadata(
  encoded: string,
  invalidMessage: string,
): unknown {
  if (!/^[A-Za-z0-9_-]+$/.test(encoded)) throw new Error(invalidMessage);
  return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
}

/**
 *
 * @param value
 * @returns
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function encodeMetadata(value: unknown): string {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}
