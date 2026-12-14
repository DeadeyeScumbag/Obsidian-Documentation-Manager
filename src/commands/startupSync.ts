import { createHash } from "node:crypto";
import * as vscode from "vscode";
import { isStringPair } from "../isStringPair";
import {
  directImportsByFile,
  getWatcherConfig,
  projectRoot,
  srcRoots,
  templateRoot,
} from "../config";
import { readStableHash, resolveTsConfigPath } from "../fileSync/fileSystem";
import { isMissingFileError } from "../fileSync/errorHandling/checks";
import { knownHashes } from "../fileSync/indexing";
import { scanTemplateFilesAsync } from "../fileSync/templateFiles";
import { getFrameworkManifestPaths } from "../config/frameworks";
import { getFuncBugDependencySnapshot } from "../fileSync/fileParsing/functionBugDependencies";
import { SyncSnapshotStorage } from "./syncSnapshotStorage";

// Bump when existing documents require a sync despite unchanged settings and templates.
const SYNC_BEHAVIOR_REVISION = 8;
const FINGERPRINT_HASH_CONCURRENCY = 8;

export interface SyncSnapshot {
  fingerprint: string;
  hashes: [string, string][];
  dependencies: [string, string[]][];
  functionBugDependencies?: [string, string[]][];
}

const snapshotStores = new WeakMap<
  vscode.Memento,
  Map<string, SyncSnapshotStorage>
>();

function getSnapshotStore(
  storage: vscode.Memento,
  root: string,
  storageUri: vscode.Uri,
): SyncSnapshotStorage {
  let stores = snapshotStores.get(storage);
  if (!stores) {
    stores = new Map();
    snapshotStores.set(storage, stores);
  }
  const key = JSON.stringify([root, storageUri.toString()]);
  let store = stores.get(key);
  if (!store) {
    store = new SyncSnapshotStorage(storageUri, root);
    stores.set(key, store);
  }
  return store;
}
/** Returns a unique fingerprint for the current sync state based on the provided version, watcher config, and relevant files.
 * @param version The version string to include in the fingerprint.
 * @returns A promise that resolves to a unique fingerprint string representing the current sync state.
 * @environment Needs review. Observed imports: `../config`, `vscode`, `../fileSync/templateFiles`, `../fileSync/fileSystem`, `../config/frameworks`, `node:crypto`.
 */
export async function getSyncFingerprint(
  /** The version string to include in the fingerprint. */
  version: string,
): Promise<string> {
  const config = getWatcherConfig(vscode.Uri.file(projectRoot));
  const templates = [
    ...(await scanTemplateFilesAsync(templateRoot, true)).values(),
  ];
  const tsconfigs = srcRoots
    .map((root) => resolveTsConfigPath(root))
    .filter((file): file is string => file !== undefined);
  const manifests = new Set(getFrameworkManifestPaths(projectRoot, srcRoots));
  const files = [...new Set([...templates, ...tsconfigs, ...manifests])].sort();
  const hashes: [string, string][] = [];
  for (
    let i = 0;
    i < files.length;
    i += FINGERPRINT_HASH_CONCURRENCY
  ) {
    const batchSize = Math.min(
      FINGERPRINT_HASH_CONCURRENCY,
      files.length - i,
    );
    const batch: Array<Promise<[string, string]>> = [];
    for (let offset = 0; offset < batchSize; offset++) {
      const file = files[i + offset];
      batch.push(
        (async (): Promise<[string, string]> => {
          try {
            return [file, await readStableHash(file)];
          } catch (error) {
            if (!manifests.has(file) || !isMissingFileError(error)) throw error;
            return [file, "missing"];
          }
        })(),
      );
    }
    for (const result of await Promise.all(batch)) hashes.push(result);
  }

  return createHash("sha256")
    .update(
      JSON.stringify({
        version,
        syncBehaviorRevision: SYNC_BEHAVIOR_REVISION,
        config,
        hashes,
      }),
    )
    .digest("hex");
}

/**
 * Takes a snapshot of the current sync state for the given root directory.
 * Consumes and validates the stored checkpoint.
 * @param storage The VS Code Memento storage to use for retrieving the sync snapshot.
 * @param root The root directory for which to take the sync snapshot.
 * @param storageUri The workspace storage directory, if available.
 * @returns A promise that resolves to the sync snapshot if it exists and is valid, or undefined otherwise.
 * @environment vscode
 */
export async function takeSyncSnapshot(
  /** The VS Code Memento storage to use for saving the sync snapshot. */
  storage: vscode.Memento,
  /** The root directory for which to take the sync snapshot. */
  root: string,
  storageUri?: vscode.Uri,
): Promise<SyncSnapshot | undefined> {
  const key = `syncSnapshot:${root}`;
  const stored = storage.get<unknown>(key);
  if (stored !== undefined) await storage.update(key, undefined);
  if (storageUri) {
    const result = await getSnapshotStore(storage, root, storageUri).take();
    if (result.present) return result.snapshot;
  }
  if (stored === undefined) return undefined;
  if (!isSyncSnapshot(stored)) {
    console.warn("Ignoring an invalid source sync snapshot.");
    return undefined;
  }
  return stored;
}

/**
 * Invalidates a checkpoint before filesystem work begins.
 * @param storage The workspace state containing legacy snapshots.
 * @param root The workspace root.
 * @param storageUri The workspace storage directory, if available.
 * @returns A promise that resolves when the sync snapshot has been invalidated.
 * @environment vscode
 */
export async function invalidateSyncSnapshot(
  storage: vscode.Memento,
  root: string,
  storageUri?: vscode.Uri,
): Promise<void> {
  const key = `syncSnapshot:${root}`;
  if (storage.get(key) !== undefined) await storage.update(key, undefined);
  if (storageUri)
    await getSnapshotStore(storage, root, storageUri).invalidate();
}

/**
 * Saves the current sync snapshot to the provided storage.
 * @param storage The VS Code Memento storage to use for saving the sync snapshot.
 * @param root The root directory for which to save the sync snapshot.
 * @param fingerprint The fingerprint representing the current sync state.
 * @param storageUri The workspace storage directory, if available.
 * @returns A promise that resolves when the sync snapshot has been saved.
 * @environment Needs review. Observed imports: `../fileSync/indexing`, `../config`.
 */
export async function saveSyncSnapshot(
  storage: vscode.Memento,
  root: string,
  fingerprint: string,
  storageUri?: vscode.Uri,
): Promise<void> {
  const dependencies: [string, string[]][] = [];
  for (const [file, imports] of directImportsByFile)
    dependencies.push([file, [...imports]]);
  const snapshot: SyncSnapshot = {
    fingerprint,
    hashes: [...knownHashes],
    dependencies,
    functionBugDependencies: getFuncBugDependencySnapshot(),
  };
  if (!storageUri) {
    await storage.update(`syncSnapshot:${root}`, snapshot);
    return;
  }
  const key = `syncSnapshot:${root}`;
  if (storage.get(key) !== undefined) await storage.update(key, undefined);
  await getSnapshotStore(storage, root, storageUri).save(snapshot);
}

/**
 * Validates a stored source synchronization snapshot.
 * @param value The stored value to inspect.
 * @returns Whether the value is a valid sync snapshot.
 */
function isSyncSnapshot(value: unknown): value is SyncSnapshot {
  if (!value || typeof value !== "object") return false;
  if (!("fingerprint" in value) || typeof value.fingerprint !== "string") {
    return false;
  }
  if (!("hashes" in value) || !Array.isArray(value.hashes)) return false;
  if (!("dependencies" in value) || !Array.isArray(value.dependencies)) {
    return false;
  }
  if (
    "functionBugDependencies" in value &&
    (!Array.isArray(value.functionBugDependencies) ||
      !value.functionBugDependencies.every(
        (entry: unknown) =>
          Array.isArray(entry) &&
          entry.length === 2 &&
          typeof entry[0] === "string" &&
          Array.isArray(entry[1]) &&
          entry[1].every((item: unknown) => typeof item === "string"),
      ))
  )
    return false;
  return (
    value.hashes.every(isStringPair) &&
    value.dependencies.every(
      (entry: unknown) =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        typeof entry[0] === "string" &&
        Array.isArray(entry[1]) &&
        entry[1].every((dependency: unknown) => typeof dependency === "string"),
    )
  );
}
