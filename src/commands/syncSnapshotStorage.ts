import { randomUUID } from "node:crypto";
import * as vscode from "vscode";
import { hashContent } from "../hashContent";
import { isRecord } from "../isRecord";
import { mapVaultFiles } from "../fileSync/markdown/documentationVaultCache";
import type { SyncSnapshot } from "./startupSync";

type OrderedHash = [number, string, string];
type OrderedDependencies = [number, string, string[]];

interface SnapshotBucket {
  hashes: OrderedHash[];
  dependencies: OrderedDependencies[];
  functionBugDependencies: OrderedDependencies[];
}

interface SnapshotIndex {
  version: 1;
  fingerprint: string;
  counts: [number, number, number];
  buckets: [string, string][];
}

class InvalidSnapshotError extends Error {}

export class SyncSnapshotStorage {
  private readonly directory: vscode.Uri;
  private bucketHashes = new Map<string, string>();
  private operation: Promise<void> = Promise.resolve();

  constructor(storageUri: vscode.Uri, root: string) {
    this.directory = vscode.Uri.joinPath(
      storageUri,
      "sync-snapshots",
      hashContent(root),
    );
  }

  /**
   * Invalidates the current sync snapshot in storage.
   * @returns A promise that resolves when the invalidation is complete.
   * @environment Needs review. Observed imports: `vscode`.
   */
  invalidate(): Promise<void> {
    return this.enqueue(() => this.invalidateIndex());
  }

  /**
   * Takes the current sync snapshot from storage.
   * @returns An object indicating whether a snapshot is present and the snapshot itself if available.
   * @environment Needs review. Observed imports: `vscode`.
   */
  take(): Promise<{ present: boolean; snapshot?: SyncSnapshot }> {
    return this.enqueue(() => this.takeIndex());
  }

  /**
   * Saves the given sync snapshot to storage.
   * @param snapshot The sync snapshot to save.
   * @returns A promise that resolves when the save operation is complete.
   * @environment Needs review. Observed imports: `vscode`.
   */
  save(snapshot: SyncSnapshot): Promise<void> {
    return this.enqueue(() => this.saveIndex(snapshot));
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const result = this.operation.then(task);
    this.operation = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  private async invalidateIndex(): Promise<void> {
    try {
      await vscode.workspace.fs.delete(
        vscode.Uri.joinPath(this.directory, "index.json"),
      );
    } catch (error) {
      if (!isMissingStorageFile(error)) throw error;
    }
  }

  private async takeIndex(): Promise<{
    present: boolean;
    snapshot?: SyncSnapshot;
  }> {
    let data: Uint8Array;
    try {
      data = await vscode.workspace.fs.readFile(
        vscode.Uri.joinPath(this.directory, "index.json"),
      );
    } catch (error) {
      if (isMissingStorageFile(error)) return { present: false };
      throw error;
    }
    await this.invalidateIndex();
    try {
      const index = parseIndex(data);
      const hashes = new Map<number, [string, string]>();
      const dependencies = new Map<number, [string, string[]]>();
      const bugs = new Map<number, [string, string[]]>();
      const loaded = await mapVaultFiles(
        index.buckets,
        async ([bucket, expectedHash]): Promise<[string, string]> => {
          let content: Uint8Array;
          try {
            content = await vscode.workspace.fs.readFile(
              vscode.Uri.joinPath(this.directory, `${bucket}.json`),
            );
          } catch (error) {
            if (isMissingStorageFile(error)) throw new InvalidSnapshotError();
            throw error;
          }
          if (hashContent(Buffer.from(content)) !== expectedHash)
            throw new InvalidSnapshotError();
          const value = parseJson(content);
          if (!isRecord(value)) throw new InvalidSnapshotError();
          readEntries(value.hashes, index.counts[0], bucket, hashes, false);
          readEntries(
            value.dependencies,
            index.counts[1],
            bucket,
            dependencies,
            true,
          );
          readEntries(
            value.functionBugDependencies,
            index.counts[2],
            bucket,
            bugs,
            true,
          );
          return [bucket, expectedHash];
        },
      );
      const snapshot: SyncSnapshot = {
        fingerprint: index.fingerprint,
        hashes: orderedEntries(hashes, index.counts[0]),
        dependencies: orderedEntries(dependencies, index.counts[1]),
        functionBugDependencies: orderedEntries(bugs, index.counts[2]),
      };
      this.bucketHashes = new Map(loaded);
      return { present: true, snapshot };
    } catch (error) {
      this.bucketHashes.clear();
      if (!(error instanceof InvalidSnapshotError)) throw error;
      console.warn("Ignoring an invalid source sync snapshot.");
      return { present: true };
    }
  }

  private async saveIndex(snapshot: SyncSnapshot): Promise<void> {
    await this.invalidateIndex();
    const buckets = new Map<string, SnapshotBucket>();
    const bucketFor = (file: string): SnapshotBucket => {
      const name = hashContent(file).slice(0, 2);
      let bucket = buckets.get(name);
      if (!bucket) {
        bucket = { hashes: [], dependencies: [], functionBugDependencies: [] };
        buckets.set(name, bucket);
      }
      return bucket;
    };
    snapshot.hashes.forEach(([file, hash], i) =>
      bucketFor(file).hashes.push([i, file, hash]),
    );
    snapshot.dependencies.forEach(([file, dependencies], i) =>
      bucketFor(file).dependencies.push([i, file, dependencies]),
    );
    const bugs = snapshot.functionBugDependencies ?? [];
    bugs.forEach(([file, dependencies], i) =>
      bucketFor(file).functionBugDependencies.push([i, file, dependencies]),
    );

    try {
      await vscode.workspace.fs.createDirectory(this.directory);
      const written = await mapVaultFiles(
        [...buckets],
        async ([name, bucket]): Promise<[string, string]> => {
          const content = JSON.stringify(bucket);
          const hash = hashContent(content);
          if (this.bucketHashes.get(name) !== hash)
            await this.write(`${name}.json`, content);
          return [name, hash];
        },
      );
      const hashes = new Map(written);
      const index: SnapshotIndex = {
        version: 1,
        fingerprint: snapshot.fingerprint,
        counts: [
          snapshot.hashes.length,
          snapshot.dependencies.length,
          bugs.length,
        ],
        buckets: [...hashes],
      };
      await this.write("index.json", JSON.stringify(index));
      this.bucketHashes = hashes;
    } catch (error) {
      this.bucketHashes.clear();
      throw error;
    }
  }

  private async write(name: string, content: string): Promise<void> {
    const temporary = vscode.Uri.joinPath(
      this.directory,
      `.${name}.${randomUUID()}.tmp`,
    );
    try {
      await vscode.workspace.fs.writeFile(temporary, Buffer.from(content));
      await vscode.workspace.fs.rename(
        temporary,
        vscode.Uri.joinPath(this.directory, name),
        { overwrite: true },
      );
    } catch (error) {
      try {
        await vscode.workspace.fs.delete(temporary);
      } catch (cleanupError) {
        if (!isMissingStorageFile(cleanupError))
          console.error(
            "Failed to remove a temporary source sync snapshot:",
            cleanupError,
          );
      }
      throw error;
    }
  }
}

function isMissingStorageFile(error: unknown): boolean {
  return (
    error instanceof vscode.FileSystemError && error.code === "FileNotFound"
  );
}

function parseJson(data: Uint8Array): unknown {
  try {
    return JSON.parse(Buffer.from(data).toString("utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) throw new InvalidSnapshotError();
    throw error;
  }
}

function parseIndex(data: Uint8Array): SnapshotIndex {
  const value = parseJson(data);
  if (
    !isRecord(value) ||
    value.version !== 1 ||
    typeof value.fingerprint !== "string" ||
    !Array.isArray(value.counts) ||
    value.counts.length !== 3 ||
    !value.counts.every(
      (count: unknown) => Number.isSafeInteger(count) && Number(count) >= 0,
    ) ||
    !Array.isArray(value.buckets) ||
    value.buckets.length > 256
  )
    throw new InvalidSnapshotError();
  const buckets: [string, string][] = [];
  const names = new Set<string>();
  for (const entry of value.buckets) {
    if (
      !Array.isArray(entry) ||
      entry.length !== 2 ||
      typeof entry[0] !== "string" ||
      !/^[0-9a-f]{2}$/.test(entry[0]) ||
      typeof entry[1] !== "string" ||
      !/^[0-9a-f]{64}$/.test(entry[1]) ||
      names.has(entry[0])
    )
      throw new InvalidSnapshotError();
    names.add(entry[0]);
    buckets.push([entry[0], entry[1]]);
  }
  return {
    version: 1,
    fingerprint: value.fingerprint,
    counts: [value.counts[0], value.counts[1], value.counts[2]],
    buckets,
  };
}

function readEntries(
  value: unknown,
  count: number,
  bucket: string,
  output: Map<number, [string, string]>,
  dependencies: false,
): void;
function readEntries(
  value: unknown,
  count: number,
  bucket: string,
  output: Map<number, [string, string[]]>,
  dependencies: true,
): void;
function readEntries(
  value: unknown,
  count: number,
  bucket: string,
  output: Map<number, [string, string | string[]]>,
  dependencies: boolean,
): void {
  if (!Array.isArray(value)) throw new InvalidSnapshotError();
  const files = new Set<string>();
  const bucketCache = new Map<string, string>();
  for (const entry of value) {
    let entryBucket: string | undefined;
    if (typeof entry?.[1] === "string") {
      entryBucket = bucketCache.get(entry[1]);
      if (entryBucket === undefined) {
        entryBucket = hashContent(entry[1]).slice(0, 2);
        bucketCache.set(entry[1], entryBucket);
      }
    }
    if (
      !Array.isArray(entry) ||
      entry.length !== 3 ||
      !Number.isSafeInteger(entry[0]) ||
      entry[0] < 0 ||
      entry[0] >= count ||
      typeof entry[1] !== "string" ||
      entryBucket !== bucket ||
      (dependencies
        ? !Array.isArray(entry[2]) ||
          !entry[2].every((item: unknown) => typeof item === "string")
        : typeof entry[2] !== "string") ||
      output.has(entry[0]) ||
      files.has(entry[1])
    )
      throw new InvalidSnapshotError();
    files.add(entry[1]);
    output.set(entry[0], [entry[1], entry[2]]);
  }
}

function orderedEntries<T>(entries: Map<number, T>, count: number): T[] {
  if (entries.size !== count) throw new InvalidSnapshotError();
  const ordered = Array.from({ length: count }, (_, i) => {
    const entry = entries.get(i);
    if (entry === undefined) throw new InvalidSnapshotError();
    return entry;
  });
  entries.clear();
  return ordered;
}
