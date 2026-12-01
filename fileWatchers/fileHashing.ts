import { createHash } from "node:crypto";
import type { BigIntStats } from "node:fs";
import fs from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { HASH_ALGORITHM, MAX_READ_ATTEMPTS, RETRY_DELAY_MS } from "./constants";

const hasSameSnapshot = (before: BigIntStats, after: BigIntStats) =>
  before.dev === after.dev &&
  before.ino === after.ino &&
  before.size === after.size &&
  before.mtimeNs === after.mtimeNs;

export class FileKeptChangingError extends Error {
  constructor(filePath: string) {
    super(`File kept changing while being read: ${filePath}`);
    this.name = "FileKeptChangingError";
  }
}

export async function readStableFile(filePath: string): Promise<Buffer> {
  for (let attempt = 0; attempt < MAX_READ_ATTEMPTS; attempt++) {
    const before = await fs.stat(filePath, { bigint: true });
    const contents = await fs.readFile(filePath);
    const after = await fs.stat(filePath, { bigint: true });

    if (hasSameSnapshot(before, after)) return contents;
    await delay(RETRY_DELAY_MS);
  }

  throw new FileKeptChangingError(filePath);
}

export function computeHash(content: Buffer): string {
  return createHash(HASH_ALGORITHM).update(content).digest("hex");
}
