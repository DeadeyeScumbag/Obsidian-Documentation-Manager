import fs from "node:fs/promises";
import path from "node:path";
import * as vscode from "vscode";
import {
  DEFAULT_DASHBOARD_MD_CACHE_MIB,
  getDashboardMDCacheBytes,
} from "../../config/dashboardCache";
import { hashContent } from "../../hashContent";
import { isMissingFileError } from "../errorHandling/checks";
import { isInsideRoot } from "../paths";
import { mapVaultFiles, VAULT_READ_BATCH_SIZE } from "./vaultReads";

export { mapVaultFiles, VAULT_READ_BATCH_SIZE } from "./vaultReads";

const VAULT_INDEX_CHUNK_SIZE = 256;

interface VaultEntry {
  path: string;
  hash: string;
  version: { mtimeMs: number; ctimeMs: number; size: number };
}

interface CachedVaultEntry extends VaultEntry {
  content: string;
}

interface VaultIndex {
  root: string;
  entries: VaultEntry[];
  entrySequence: VaultEntries;
  entryPaths: Map<string, number | number[]>;
  paths: string[];
}

class VaultEntries implements Iterable<VaultEntry> {
  constructor(
    private readonly chunks: VaultEntry[][],
    readonly positions: Map<string, number | number[]>,
  ) {}

  static from(entries: VaultEntry[]): VaultEntries {
    const chunks: VaultEntry[][] = [];
    const positions = new Map<string, number | number[]>();
    for (const [i, entry] of entries.entries()) {
      if (i % VAULT_INDEX_CHUNK_SIZE === 0) chunks.push([]);
      chunks[chunks.length - 1].push(entry);
      const previous = positions.get(entry.path);
      if (previous === undefined) positions.set(entry.path, i);
      else if (typeof previous === "number")
        positions.set(entry.path, [previous, i]);
      else previous.push(i);
    }
    return new VaultEntries(chunks, positions);
  }

  update(entries: Iterable<VaultEntry>): VaultEntries {
    // Older audits retain their original chunks while changed chunks are copied.
    const chunks = this.chunks.slice();
    const copied = new Set<number>();
    for (const entry of entries) {
      const positions = this.positions.get(entry.path);
      if (positions === undefined)
        throw new Error(`Missing vault entry: ${entry.path}`);
      for (const position of typeof positions === "number"
        ? [positions]
        : positions) {
        const chunk = Math.floor(position / VAULT_INDEX_CHUNK_SIZE);
        if (!copied.has(chunk)) {
          chunks[chunk] = chunks[chunk].slice();
          copied.add(chunk);
        }
        chunks[chunk][position % VAULT_INDEX_CHUNK_SIZE] = entry;
      }
    }
    return new VaultEntries(chunks, this.positions);
  }

  *[Symbol.iterator](): Iterator<VaultEntry> {
    for (const chunk of this.chunks) yield* chunk;
  }
}

function createVaultIndex(
  root: string,
  entrySequence: VaultEntries,
  paths: string[],
): VaultIndex {
  let entries: VaultEntry[] | undefined;
  return {
    root,
    entrySequence,
    entryPaths: entrySequence.positions,
    paths,
    get entries() {
      return (entries ??= [...entrySequence]);
    },
  };
}

export class DocVaultCache {
  private cached = new Map<string, CachedVaultEntry>();
  private cachedBytes = 0;
  private index?: VaultIndex;
  private readonly changed = new Set<string>();
  private pending?: {
    root: string;
    revision: number;
    result: Promise<VaultIndex>;
  };
  private currentRevision = 0;
  private activeReads = 0;
  private readonly waitingReads: (() => void)[] = [];

  constructor(
    private readonly getCacheLimit = () =>
      getDashboardMDCacheBytes(DEFAULT_DASHBOARD_MD_CACHE_MIB),
  ) {}

  get revision(): number {
    return this.currentRevision;
  }

  /**
   * Invalidates the specified target file or the entire cache if no target is provided.
   * @param target The target file to invalidate, or undefined to invalidate the entire cache.
   * @environment Needs review. Observed imports: `../paths`.
   */
  invalidate(target?: string): void {
    this.currentRevision++;
    if (!target) {
      this.index = undefined;
      this.changed.clear();
      this.cached.clear();
      this.cachedBytes = 0;
      return;
    }
    const resolved = path.resolve(target);
    if (this.index?.entryPaths.has(resolved)) {
      this.changed.add(resolved);
      return;
    }
    this.index = undefined;
    for (const filePath of this.changed) this.deleteCached(filePath);
    this.changed.clear();
    for (const filePath of this.cached.keys()) {
      if (isInsideRoot(target, filePath)) this.deleteCached(filePath);
    }
  }

  /**
   * Rechecks the vault, invalidating any changed files.
   * @environment Node.js
   */
  recheck(): void {
    this.currentRevision++;
    this.index = undefined;
    for (const filePath of this.changed) this.deleteCached(filePath);
    this.changed.clear();
  }

  /**
   * Loads the vault index for the specified root directory.
   * @param root The root directory of the vault to load.
   * @returns A promise that resolves to the loaded vault index.
   * @environment Node.js
   */
  load(root: string): Promise<VaultIndex> {
    this.trimCache(this.cacheLimit());
    if (this.index?.root === root && !this.changed.size)
      return Promise.resolve(this.index);
    const revision = this.revision;
    if (this.pending?.root === root && this.pending.revision === revision)
      return this.pending.result;
    const result =
      this.index?.root === root
        ? this.refresh(root, revision, this.index, [...this.changed])
        : this.read(root, revision);
    this.pending = { root, revision, result };
    void result.then(
      () => {
        if (this.pending?.result === result) this.pending = undefined;
      },
      () => {
        if (this.pending?.result === result) this.pending = undefined;
      },
    );
    return result;
  }

  /**
   * Reads the content of a Markdown file and verifies its hash against the expected value.
   * @param filePath The path to the Markdown file to read.
   * @param expectedHash The expected hash of the file content.
   * @returns A promise that resolves to the content of the Markdown file if the hash matches.
   * @environment Needs review. Observed imports: `node:path`, `node:fs/promises`, `../../hashContent`.
   */
  async readContent(filePath: string, expectedHash: string): Promise<string> {
    const resolved = path.resolve(filePath);
    this.trimCache(this.cacheLimit());
    const cached = this.changed.has(resolved)
      ? undefined
      : this.cached.get(resolved);
    if (cached?.hash === expectedHash) {
      this.cached.delete(resolved);
      this.cached.set(resolved, cached);
      return cached.content;
    }
    const data = await this.withReadSlot(() => fs.readFile(resolved));
    if (hashContent(data) !== expectedHash)
      throw new Error(`Markdown changed during the health audit: ${resolved}`);
    return data.toString("utf8");
  }

  private deleteCached(filePath: string): void {
    const entry = this.cached.get(filePath);
    if (!entry) return;
    this.cachedBytes -= entry.content.length * 2;
    this.cached.delete(filePath);
  }

  private cacheLimit(): number {
    const limit = this.getCacheLimit();
    if (!Number.isSafeInteger(limit) || limit < 0)
      throw new Error(
        "Markdown cache limit must be a non-negative whole number of bytes.",
      );
    return limit;
  }

  private trimCache(limit: number): void {
    for (const filePath of this.cached.keys()) {
      if (this.cachedBytes <= limit) break;
      this.deleteCached(filePath);
    }
  }

  private retain(
    index: VaultIndex,
    staged: Map<string, CachedVaultEntry>,
  ): void {
    const limit = this.cacheLimit();
    const previous = this.cached;
    this.cached = new Map();
    this.cachedBytes = 0;
    for (const entry of index.entrySequence) {
      const cached = staged.get(entry.path) ?? previous.get(entry.path);
      if (!cached || cached.hash !== entry.hash) continue;
      const size = cached.content.length * 2;
      if (size > limit) continue;
      this.cached.set(entry.path, { ...entry, content: cached.content });
      this.cachedBytes += size;
      this.trimCache(limit);
    }
    this.index = index;
    this.changed.clear();
  }

  private retainChanged(
    index: VaultIndex,
    staged: Map<string, CachedVaultEntry>,
    changed: string[],
  ): void {
    const limit = this.cacheLimit();
    for (const filePath of changed) {
      this.deleteCached(filePath);
      const cached = staged.get(filePath);
      if (!cached) continue;
      this.cached.set(filePath, cached);
      this.cachedBytes += cached.content.length * 2;
    }
    this.trimCache(limit);
    this.index = index;
    this.changed.clear();
  }

  private staging(): {
    entries: Map<string, CachedVaultEntry>;
    add: (entry: CachedVaultEntry) => VaultEntry;
  } {
    const limit = this.cacheLimit();
    const entries = new Map<string, CachedVaultEntry>();
    let bytes = 0;
    return {
      entries,
      add: ({ content, ...entry }) => {
        const size = content.length * 2;
        const previous = entries.get(entry.path);
        if (previous) {
          bytes -= previous.content.length * 2;
          entries.delete(entry.path);
        }
        if (size <= limit) {
          while (bytes + size > limit) {
            const oldest = entries.keys().next().value;
            if (oldest === undefined) break;
            bytes -= entries.get(oldest)!.content.length * 2;
            entries.delete(oldest);
          }
          entries.set(entry.path, { ...entry, content });
          bytes += size;
        }
        return entry;
      },
    };
  }

  private async withReadSlot<T>(read: () => Promise<T>): Promise<T> {
    if (this.activeReads >= VAULT_READ_BATCH_SIZE)
      await new Promise<void>((resolve) => this.waitingReads.push(resolve));
    else this.activeReads++;
    try {
      return await read();
    } finally {
      const next = this.waitingReads.shift();
      if (next) next();
      else this.activeReads--;
    }
  }

  private async refresh(
    root: string,
    revision: number,
    index: VaultIndex,
    changed: string[],
  ): Promise<VaultIndex> {
    const staged = this.staging();
    const updated = await mapVaultFiles(changed, async (filePath) => {
      let stat;
      try {
        stat = await fs.stat(filePath);
      } catch (error) {
        if (!isMissingFileError(error)) throw error;
        return undefined;
      }
      if (!stat.isFile()) return undefined;
      const data = await this.withReadSlot(() => fs.readFile(filePath));
      return staged.add({
        path: filePath,
        content: data.toString("utf8"),
        hash: hashContent(data),
        version: {
          mtimeMs: stat.mtimeMs,
          ctimeMs: stat.ctimeMs,
          size: stat.size,
        },
      });
    });
    const replacements = new Map<string, VaultEntry>();
    for (const entry of updated) {
      if (!entry) return this.read(root, revision);
      replacements.set(entry.path, entry);
    }
    const refreshed = createVaultIndex(
      index.root,
      index.entrySequence.update(replacements.values()),
      index.paths,
    );
    if (revision === this.revision) {
      this.retainChanged(refreshed, staged.entries, changed);
    }
    return refreshed;
  }

  private async read(root: string, revision: number): Promise<VaultIndex> {
    const staged = this.staging();
    const files = await vscode.workspace.findFiles(
      new vscode.RelativePattern(vscode.Uri.file(root), "**/*"),
    );
    const entries = await mapVaultFiles(
      files.filter((file) => file.fsPath.toLowerCase().endsWith(".md")),
      (file) =>
        this.withReadSlot(async () => {
          const filePath = path.resolve(file.fsPath);
          const stat = await fs.stat(filePath);
          const version = {
            mtimeMs: stat.mtimeMs,
            ctimeMs: stat.ctimeMs,
            size: stat.size,
          };
          const cached = this.changed.has(filePath)
            ? undefined
            : this.cached.get(filePath);
          if (
            cached &&
            cached.version.mtimeMs === version.mtimeMs &&
            cached.version.ctimeMs === version.ctimeMs &&
            cached.version.size === version.size
          )
            return {
              path: cached.path,
              hash: cached.hash,
              version: cached.version,
            };
          const data = await fs.readFile(filePath);
          return staged.add({
            path: filePath,
            content: data.toString("utf8"),
            hash: hashContent(data),
            version,
          });
        }),
    );
    const index = createVaultIndex(
      root,
      VaultEntries.from(entries),
      files.map((file) => file.fsPath),
    );
    if (revision === this.revision) {
      this.retain(index, staged.entries);
    }
    return index;
  }
}
