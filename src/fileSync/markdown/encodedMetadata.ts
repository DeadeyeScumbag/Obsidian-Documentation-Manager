export function decodeMetadata(encoded: string, invalidMessage: string): unknown {
  if (!/^[A-Za-z0-9_-]+$/.test(encoded)) throw new Error(invalidMessage);
  return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
}

export function encodeMetadata(value: unknown): string {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}
