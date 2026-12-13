/**
 * Decodes a base64url-encoded JSON metadata string.
 * @param encoded The base64url-encoded JSON metadata string to decode.
 * @param invalidMessage The error message to throw if the encoded string is invalid.
 * @returns The decoded metadata as a JavaScript object.
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function decodeMetadata(
  encoded: string,
  invalidMessage: string,
): unknown {
  if (!encoded.length) throw new Error(invalidMessage);
  for (let i = 0; i < encoded.length; i++) {
    const code = encoded.charCodeAt(i);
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
 * Encodes a JavaScript object as a base64url-encoded JSON metadata string.
 * @param value The metadata value to encode as a base64url string.
 * @returns The encoded base64url string representing the metadata.
 * @environment Needs review. Observed runtime references: `Buffer`.
 */
export function encodeMetadata(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined)
    throw new Error("Metadata value cannot be encoded.");
  return Buffer.from(json).toString("base64url");
}
