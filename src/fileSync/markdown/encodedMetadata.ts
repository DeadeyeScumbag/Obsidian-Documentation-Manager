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
  if (!encoded.length) throw new Error(invalidMessage);
  for (let index = 0; index < encoded.length; index++) {
    const code = encoded.charCodeAt(index);
    if (
      !(code >= 48 && code <= 57) &&
      !(code >= 65 && code <= 90) &&
      !(code >= 97 && code <= 122) &&
      code !== 45 &&
      code !== 95
    )
      throw new Error(invalidMessage);
  }
  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error(invalidMessage);
    throw error;
  }
}

/**
 *
 * @param value
 * @returns
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function encodeMetadata(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined)
    throw new Error("Metadata value cannot be encoded.");
  return Buffer.from(json).toString("base64url");
}
