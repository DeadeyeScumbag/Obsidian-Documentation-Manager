import { createHash } from "node:crypto";

/**
 * Hashes the given content using SHA-256 and returns the hexadecimal digest.
 * @param content The content to hash.
 * @returns The SHA-256 hash of the content as a hexadecimal string.
 * @environment node
 */
export function hashContent(content: string | Buffer): string {
  return createHash("sha256").update(content).digest("hex");
}
