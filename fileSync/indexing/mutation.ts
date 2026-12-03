import { clearPendingTimersForSubtree } from "@Scheduling";
import { BidirectionalIndex, ReversePathIndex } from "@Types";
import {
  fileHashIndex,
  fileIdIndex,
  knownFiles,
  knownHashes,
  isPathInSubtree,
} from "@Indexing";

function addReverseEntry(
  reverse: ReversePathIndex,
  key: string,
  filePath: string,
): void {
  const paths = reverse.get(key) ?? new Set<string>();
  paths.add(filePath);
  reverse.set(key, paths);
}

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

function deleteEntry(
  { forward, reverse }: BidirectionalIndex,
  filePath: string,
): void {
  const value = forward.get(filePath);
  if (value === undefined) return;

  removeReverseEntry(reverse, value, filePath);
  forward.delete(filePath);
}

function findOtherEntry(
  { reverse }: BidirectionalIndex,
  key: string,
  excludedPath: string,
): string | undefined {
  return [...(reverse.get(key) ?? [])].find(
    (filePath) => filePath !== excludedPath,
  );
}

export const setKnownFile = (filePath: string, id: string) =>
  setEntry(fileIdIndex, filePath, id);

export const deleteKnownFile = (filePath: string) =>
  deleteEntry(fileIdIndex, filePath);

export const findPathsById = (id: string) => [
  ...(fileIdIndex.reverse.get(id) ?? []),
];

export const setKnownHash = (filePath: string, hash: string) =>
  setEntry(fileHashIndex, filePath, hash);

export const deleteKnownHash = (filePath: string) =>
  deleteEntry(fileHashIndex, filePath);

export const findOtherPathByHash = (hash: string, currentPath: string) =>
  findOtherEntry(fileHashIndex, hash, currentPath);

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

export function clearKnownSubtree(dir: string): void {
  clearPendingTimersForSubtree(dir);

  for (const filePath of [...knownFiles.keys()]) {
    if (!isPathInSubtree(filePath, dir)) continue;

    deleteKnownFile(filePath);
    deleteKnownHash(filePath);
  }
}
