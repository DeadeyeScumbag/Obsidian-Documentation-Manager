import { createReadStream } from "node:fs";
import { createHash } from "node:crypto";
import type { BigIntStats } from "node:fs";
import { HASH_ALGORITHM } from "../../config";

/**
 * Compares file identity, size, and modification time between snapshots.
 * @param before The earlier file statistics.
 * @param after The later file statistics.
 * @returns Whether the snapshots match.
 * @environment
 */
export const hasSameSnapshot = (before: BigIntStats, after: BigIntStats) =>
  before.dev === after.dev &&
  before.ino === after.ino &&
  before.size === after.size &&
  before.mtimeNs === after.mtimeNs;

/**
 * Streams and hashes a file using the configured algorithm.
 * @param filePath The file to hash.
 * @param chunkSize The stream's read buffer size in bytes.
 * @returns The hexadecimal hash.
 * @environment Needs review. Observed imports: `node:crypto`, `../../config`, `node:fs`.
 */
export async function computeFileHash(
  filePath: string,
  chunkSize: number,
): Promise<string> {
  const hash = createHash(HASH_ALGORITHM);
  const stream = createReadStream(filePath, { highWaterMark: chunkSize });

  for await (const chunk of stream) {
    hash.update(chunk);
  }

  return hash.digest("hex");
}
