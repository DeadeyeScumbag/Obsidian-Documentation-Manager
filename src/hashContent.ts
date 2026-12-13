import { createHash } from "node:crypto";

/**
 *
 * @param content
 * @returns
 * @environment Needs review. Observed imports: `node:crypto`.
 */
export function hashContent(content: string | Buffer): string {
  return createHash("sha256").update(content).digest("hex");
}
