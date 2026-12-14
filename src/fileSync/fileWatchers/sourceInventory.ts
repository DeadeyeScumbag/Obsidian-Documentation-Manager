import fs from "node:fs/promises";
import path from "node:path";
import { isMissingFileError } from "../errorHandling/checks";
import { isInsideRoot } from "../paths";
import { mapVaultFiles } from "../markdown/vaultReads";

interface SourceInventory {
  key: string;
  roots: string[];
  files: string[];
  known: Set<string>;
  changed: Set<string>;
  checkedAt: number;
}

export class SourceInventoryCache {
  private revision = 0;
  private current?: SourceInventory;

  /**
   * Invalidates the source inventory cache for the specified target file or directory.
   * If no target is provided, the entire cache is invalidated.
   * @param target The target file or directory to invalidate in the cache. If omitted, the entire cache is invalidated.
   * @environment Needs review. Observed imports: `../paths`, `node:path`.
   */
  invalidate(target?: string): void {
    const current = this.current;
    if (
      target &&
      current &&
      !current.roots.some(
        (root) => isInsideRoot(root, target) || isInsideRoot(target, root),
      )
    )
      return;
    this.revision++;
    if (target && current?.known.has(path.resolve(target))) {
      current.changed.add(path.resolve(target));
    } else {
      this.current = undefined;
    }
  }

  /**
   * Loads the source inventory for the specified roots and key, refreshing it if necessary based on the provided interval.
   * @param roots The root directories to include in the source inventory.
   * @param key The key identifying the current source inventory state.
   * @param intervalMs The interval in milliseconds to determine if a refresh is needed.
   * @param scan A function that scans and returns the list of files for the source inventory.
   * @param force Whether to force a refresh of the source inventory, ignoring the interval.
   * @param signal An optional AbortSignal to cancel the operation.
   * @returns A promise that resolves to the list of files in the source inventory.
   * @environment Needs review. Observed imports: `node:fs/promises`, `../errorHandling/checks`, `node:path`.
   */
  async load(
    roots: string[],
    key: string,
    intervalMs: number,
    scan: () => Promise<string[]>,
    force = false,
    signal?: AbortSignal,
  ): Promise<string[]> {
    signal?.throwIfAborted();
    const revision = this.revision;
    const current = this.current;
    const now = Date.now();
    if (
      !force &&
      current?.key === key &&
      now >= current.checkedAt &&
      now - current.checkedAt < intervalMs
    ) {
      const statuses = await mapVaultFiles(
        current.changed,
        async (file) => {
          try {
            return (await fs.stat(file)).isFile();
          } catch (error) {
            if (!isMissingFileError(error)) throw error;
            return false;
          }
        },
      );
      let rescan = false;
      for (const status of statuses) {
        if (!status) rescan = true;
        signal?.throwIfAborted();
        if (rescan) break;
      }
      if (!rescan && revision === this.revision) {
        current.changed.clear();
        return current.files;
      }
    }
    const files = await scan();
    signal?.throwIfAborted();
    if (revision === this.revision) {
      const known = new Set<string>();
      for (const file of files) known.add(path.resolve(file));
      this.current = {
        key,
        roots: roots.map((root) => path.resolve(root)),
        files,
        known,
        changed: new Set(),
        checkedAt: Date.now(),
      };
    }
    return files;
  }
}
