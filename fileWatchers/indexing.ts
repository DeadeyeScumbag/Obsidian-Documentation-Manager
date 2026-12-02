import { deleteTimers, knownFiles, knownHashes } from "./constants";
import {
  deleteKnownFile,
  deleteKnownHash,
  setKnownFile,
  setKnownHash,
} from "./indexers";
import { pathSep } from "./paths";

const isPathInSubtree = (targetPath: string, rootDir: string) =>
  targetPath === rootDir || targetPath.startsWith(rootDir + pathSep);

function clearDeleteTimer(filePath: string): void {
  const timer = deleteTimers.get(filePath);
  if (!timer) return;

  clearTimeout(timer);
  deleteTimers.delete(filePath);
}

function clearPendingTimersForSubtree(dir: string): void {
  for (const filePath of [...deleteTimers.keys()]) {
    if (isPathInSubtree(filePath, dir)) clearDeleteTimer(filePath);
  }
}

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
