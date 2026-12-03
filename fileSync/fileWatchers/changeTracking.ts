import { createHash } from "node:crypto";
import type { BigIntStats } from "node:fs";
import { HASH_ALGORITHM } from "@Config";

export const hasSameSnapshot = (before: BigIntStats, after: BigIntStats) =>
  before.dev === after.dev &&
  before.ino === after.ino &&
  before.size === after.size &&
  before.mtimeNs === after.mtimeNs;

export function computeHash(content: Buffer): string {
  return createHash(HASH_ALGORITHM).update(content).digest("hex");
}
