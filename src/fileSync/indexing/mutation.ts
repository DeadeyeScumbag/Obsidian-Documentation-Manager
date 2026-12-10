import { clearPendingTimersForSubtree } from "../scheduling";
import { BidirectionalIndex, ReversePathIndex } from "../../types";
import {
  fileHashIndex,
  fileIdIndex,
  knownFiles,
  knownHashes,
  isPathInSubtree,
} from ".";

/**
 * Adds a path to a reverse index entry.
 * @param reverse The reverse index.
 * @param key The identifier or hash.
 * @param filePath The path to add.
 */
function addReverseEntry(
  reverse: ReversePathIndex,
  key: string,
  filePath: string,
): void {
  const paths = reverse.get(key) ?? new Set<string>();
  paths.add(filePath);
  reverse.set(key, paths);
}

/**
 * Removes a path from a reverse index entry.
 * @param reverse The reverse index.
 * @param key The identifier or hash.
 * @param filePath The path to remove.
 */
function removeReverseEntry(
  reverse: ReversePathIndex,
  key: string,
  filePath: string,
): void {
  const paths = reverse.get(key);
  if (!paths) return;

  paths.delete(filePath);
  if (!paths.size) reverse.delete(key);
}

/**
 * Updates both directions of an index for a file.
 * @param param1 The bidirectional index.
 * @param param1.forward The path-to-value index.
 * @param param1.reverse The value-to-paths index.
 * @param filePath The path to update.
 * @param value The identifier or hash to record.
 */
function setEntry(
  { forward, reverse }: BidirectionalIndex,
  filePath: string,
  value: string,
): void {
  const previous = forward.get(filePath);
  if (previous === value) return;

  if (previous !== undefined) {
    removeReverseEntry(reverse, previous, filePath);
  }

  forward.set(filePath, value);
  addReverseEntry(reverse, value, filePath);
}

/**
 * Removes a file from both directions of an index.
 * @param param1 The bidirectional index.
 * @param param1.forward The path-to-value index.
 * @param param1.reverse The value-to-paths index.
 * @param filePath The path to remove.
 */
function deleteEntry(
  { forward, reverse }: BidirectionalIndex,
  filePath: string,
): void {
  const value = forward.get(filePath);
  if (value === undefined) return;

  removeReverseEntry(reverse, value, filePath);
  forward.delete(filePath);
}

/**
 * Finds a path associated with an index key, excluding a given path.
 * @param param1 The bidirectional index.
 * @param param1.reverse The value-to-paths index.
 * @param key The identifier or hash to look up.
 * @param excludedPath The path to exclude.
 * @returns Another matching path, or undefined if none exists.
 */
function findOtherEntry(
  { reverse }: BidirectionalIndex,
  key: string,
  excludedPath: string,
): string | undefined {
  return [...(reverse.get(key) ?? [])].find(
    (filePath) => filePath !== excludedPath,
  );
}

/**
 * Records a file's identifier in the forward and reverse indexes.
 * @param filePath The indexed file path.
 * @param id The file identifier.
 * @environment Needs review. Observed imports: `.`.
 */
export const setKnownFile = (filePath: string, id: string) =>
  setEntry(fileIdIndex, filePath, id);

/**
 * Removes a file's identifier from the indexes.
 * @param filePath The indexed file path.
 * @environment Needs review. Observed imports: `.`.
 */
export const deleteKnownFile = (filePath: string) =>
  deleteEntry(fileIdIndex, filePath);

/**
 * Finds all indexed paths associated with a file identifier.
 * @param id The file identifier to look up.
 * @returns The matching paths.
 * @environment Needs review. Observed imports: `.`.
 */
export const findPathsById = (id: string) => [
  ...(fileIdIndex.reverse.get(id) ?? []),
];

/**
 * Records a file's hash in the forward and reverse indexes.
 * @param filePath The indexed file path.
 * @param hash The file content hash.
 * @environment Needs review. Observed imports: `.`.
 */
export const setKnownHash = (filePath: string, hash: string) =>
  setEntry(fileHashIndex, filePath, hash);

/**
 * Removes a file's hash from the indexes.
 * @param filePath The indexed file path.
 * @environment Needs review. Observed imports: `.`.
 */
export const deleteKnownHash = (filePath: string) =>
  deleteEntry(fileHashIndex, filePath);

/**
 * Clears all recorded file hashes and their reverse index.
 * @environment Needs review. Observed imports: `.`.
 */
export function clearKnownHashes(): void {
  knownHashes.clear();
  fileHashIndex.reverse.clear();
}

/**
 * Finds another indexed file with the same hash.
 * @param hash The hash to look up.
 * @param currentPath The path to exclude from the result.
 * @returns Another matching path, or undefined if none exists.
 * @environment Needs review. Observed imports: `.`.
 */
export const findOtherPathByHash = (hash: string, currentPath: string) =>
  findOtherEntry(fileHashIndex, hash, currentPath);

/**
 * Remaps indexed files and hashes after a directory rename.
 * @param oldDir The previous directory path.
 * @param newDir The new directory path.
 * @environment Needs review. Observed imports: `../scheduling`, `.`.
 */
export function remapKnownSubtree(oldDir: string, newDir: string): void {
  clearPendingTimersForSubtree(oldDir);

  for (const [oldPath, id] of [...knownFiles]) {
    if (!isPathInSubtree(oldPath, oldDir)) continue;

    const newPath = newDir + oldPath.slice(oldDir.length);
    const hash = knownHashes.get(oldPath);

    deleteKnownFile(oldPath);
    setKnownFile(newPath, id);

    if (hash !== undefined) {
      deleteKnownHash(oldPath);
      setKnownHash(newPath, hash);
    }
  }
}

/**
 * Removes indexed files and hashes beneath a directory.
 * @param dir The subtree root to clear.
 * @environment Needs review. Observed imports: `../scheduling`, `.`.
 */
export function clearKnownSubtree(dir: string): void {
  clearPendingTimersForSubtree(dir);

  for (const filePath of [...knownFiles.keys()]) {
    if (!isPathInSubtree(filePath, dir)) continue;

    deleteKnownFile(filePath);
    deleteKnownHash(filePath);
  }
}
