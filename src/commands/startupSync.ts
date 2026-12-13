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
import { knownHashes } from "../fileSync/indexing";
import { scanTemplateFilesAsync } from "../fileSync/templateFiles";
import { getFrameworkManifestPaths } from "../config/frameworks";
import { getFunctionBugDependencySnapshot } from "../fileSync/fileParsing/functionBugDependencies";

// Bump when existing documents require a sync despite unchanged settings and templates.
const SYNC_BEHAVIOR_REVISION = 6;
const FINGERPRINT_HASH_CONCURRENCY = 8;

export interface SyncSnapshot {
  fingerprint: string;
  hashes: [string, string][];
  dependencies: [string, string[]][];
  functionBugDependencies?: [string, string[]][];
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
    let index = 0;
    index < files.length;
    index += FINGERPRINT_HASH_CONCURRENCY
  ) {
    const batch = files.slice(index, index + FINGERPRINT_HASH_CONCURRENCY);
    hashes.push(
      ...(await Promise.all(
        batch.map(async (file): Promise<[string, string]> => {
          try {
            return [file, await readStableHash(file)];
          } catch (error) {
            if (
              !manifests.has(file) ||
              !["ENOENT", "ENOTDIR"].includes(
                (error as NodeJS.ErrnoException).code ?? "",
              )
            )
              throw error;
            return [file, "missing"];
          }
        }),
      )),
    );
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
 * This will read the stored sync snapshot from the provided VS Code Memento storage and validate it.
 * @param storage The VS Code Memento storage to use for retrieving the sync snapshot.
 * @param root The root directory for which to take the sync snapshot.
 * @returns A promise that resolves to the sync snapshot if it exists and is valid, or undefined otherwise.
 * @environment
 */
export async function takeSyncSnapshot(
  /** The VS Code Memento storage to use for saving the sync snapshot. */
  storage: vscode.Memento,
  /** The root directory for which to take the sync snapshot. */
  root: string,
): Promise<SyncSnapshot | undefined> {
  const key = `syncSnapshot:${root}`;
  const stored = storage.get<unknown>(key);
  if (stored === undefined) return undefined;
  await storage.update(key, undefined);
  /** Clears the stored sync snapshot for the given root before validating it. */
  if (!isSyncSnapshot(stored)) {
    console.warn("Ignoring an invalid source sync snapshot.");
    return undefined;
  }
  return stored;
}

/**
 * Saves the current sync snapshot to the provided storage.
 * @param storage The VS Code Memento storage to use for saving the sync snapshot.
 * @param root The root directory for which to save the sync snapshot.
 * @param fingerprint The fingerprint representing the current sync state.
 * @returns A promise that resolves when the sync snapshot has been saved.
 * @environment Needs review. Observed imports: `../fileSync/indexing`, `../config`.
 */
export async function saveSyncSnapshot(
  storage: vscode.Memento,
  root: string,
  fingerprint: string,
): Promise<void> {
  const snapshot: SyncSnapshot = {
    fingerprint,
    hashes: [...knownHashes],
    dependencies: [...directImportsByFile].map(([file, dependencies]) => [
      file,
      [...dependencies],
    ]),
    functionBugDependencies: getFunctionBugDependencySnapshot(),
  };
  await storage.update(`syncSnapshot:${root}`, snapshot);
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
  if ("functionBugDependencies" in value && (!Array.isArray(value.functionBugDependencies) ||
    !value.functionBugDependencies.every((entry: unknown) =>
      Array.isArray(entry) && entry.length === 2 && typeof entry[0] === "string" &&
      Array.isArray(entry[1]) && entry[1].every((item: unknown) => typeof item === "string"))))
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
