import fs from "fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { type Stats, Dirent, ObjectEncodingOptions, OpenMode } from "node:fs";
import {
  ensurePathDoesNotExist,
  ensureRegFileDest,
  getAbsPath,
  getDocRelativePath,
  getDirName,
  isInsideRoot,
  repExt,
  resInRoot,
  createSiblingTempPath,
  resPath,
} from "../paths";
import {
  safeLstat,
  targType,
  replaceFileWithStagedRename,
  FileKeptChangingError,
  isUnderRecentlyRenamedDir,
  findRenameSource,
} from ".";
import { SupportedExtension, TargetType } from "../../types";
import { errorCode, isMissingPathError } from "../errorHandling";
import {
  docRoot,
  HASH_STREAM_CHUNK_SIZE,
  MAX_READ_ATTEMPTS,
  projectRoot,
  RETRY_DELAY_MS,
} from "../../config";
import {
  clearPendingDelete,
  forcePendingFileEvent,
  markRenamedDir,
} from "../scheduling";
import { computeFileHash, hasSameSnapshot } from "../fileWatchers";
import { parseFile, refreshSourceAcrossProjects } from "../tsParsing";
import {
  refreshWhereUsedField,
  remapDirectImportsSubtree,
  syncDependentWhereUsed,
} from "../fileParsing";
import {
  deleteKnownFile,
  deleteKnownHash,
  findOtherPathByHash,
  isPathInSubtree,
  knownFiles,
  remapKnownSubtree,
  setKnownHash,
  knownHashes,
} from "../indexing";
import { metaToPropTable, updateDoc } from "../markdown";
import {
  getFuncBugDependents,
  getFuncBugState,
  setFuncBugState,
  removeFuncBugDependencies,
} from "../fileParsing/functionBugDependencies";
import { SourceChangedError } from "./errors";

/**
 * Creates a directory inside a managed root.
 * @param root The managed root directory.
 * @param relDir The relative directory to create.
 * @returns The absolute directory path.
 * @environment Needs review. Observed imports: `../paths`, `fs/promises`.
 */
export async function createDir(
  root: string,
  relDir: string = ".",
): Promise<string> {
  const rootPath = getAbsPath(root);
  await fs.mkdir(rootPath, { recursive: true });

  const fullPath = await resInRoot(rootPath, relDir);

  await fs.mkdir(fullPath, { recursive: true });
  return fullPath;
}

/**
 * Reads directory entries, treating a missing directory as empty.
 * @param target The directory to read.
 * @param options The directory reading options.
 * @returns The directory entries.
 * @environment Needs review. Observed imports: `fs/promises`, `../errorHandling`.
 */
export async function readDir(
  target: string,
  options: {
    encoding?: BufferEncoding | null;
    withFileTypes: true;
    recursive?: boolean;
  } = { withFileTypes: true },
): Promise<Dirent<string>[]> {
  try {
    return await fs.readdir(target, {
      ...options,
      encoding: options.encoding ?? "utf8",
    });
  } catch (error) {
    if (isMissingPathError(error)) return [];
    throw error;
  }
}
/**
 * Replaces an existing regular file using a staged write.
 * @param root The managed root directory.
 * @param relFile The file path relative to the root.
 * @param extension The destination extension.
 * @param contents The new file contents.
 * @param beforeReplace An optional check to run before replacing the file.
 * @returns The absolute destination path.
 * @environment Needs review. Observed imports: `../paths`, `fs/promises`, `.`, `../errorHandling`.
 */
export async function updateFile(
  root: string,
  relFile: string,
  extension: SupportedExtension,
  contents = "",
  beforeReplace?: () => Promise<void>,
): Promise<string> {
  const fullPath = await resInRoot(root, repExt(relFile, extension));
  const stats = await fs.lstat(fullPath);

  if (!stats.isFile() || stats.isSymbolicLink()) {
    throw new Error(
      `File does not exist or is not a regular file: ${fullPath}`,
    );
  }

  const tempPath = createSiblingTempPath(fullPath, "tmp");

  try {
    await fs.writeFile(tempPath, contents, { flag: "wx" });
    await beforeReplace?.();
    await replaceFileWithStagedRename(tempPath, fullPath);
    return fullPath;
  } catch (error) {
    try {
      await fs.rm(tempPath);
    } catch (cleanupError) {
      if (!isMissingPathError(cleanupError)) {
        console.error(
          `Temporary-file cleanup failed: ${tempPath}`,
          cleanupError,
        );
      }
    }

    throw error;
  }
}

/**
 * Creates a Markdown file inside a managed root if it does not already exist.
 * @param root The managed root directory.
 * @param relFile The relative source or Markdown file path.
 * @param contents The initial file contents.
 * @param beforeCreate An optional check immediately before creating the file.
 * @returns The absolute path of the new file, or undefined if it already exists.
 * @environment Needs review. Observed imports: `../paths`, `fs/promises`, `../errorHandling`.
 */
export async function createMDFile(
  root: string,
  relFile: string,
  contents = "",
  beforeCreate?: () => Promise<void>,
): Promise<string | undefined> {
  await createDir(root, ".");
  const fullPath = await resInRoot(root, repExt(relFile, ".md"));

  await createDir(root, getDirName(relFile));

  await beforeCreate?.();
  try {
    await fs.writeFile(fullPath, contents, { flag: "wx" });
  } catch (error) {
    if (errorCode(error) !== "EEXIST") throw error;
    return undefined;
  }

  return fullPath;
}

/**
 * Removes a managed file or directory when it matches the expected type.
 * @param root The managed root directory.
 * @param relPath The relative target path.
 * @param kind The expected target type.
 * @returns Whether a matching target was removed.
 * @environment Needs review. Observed imports: `../paths`, `.`, `fs/promises`.
 */
export async function remove(
  root: string,
  relPath: string,
  kind: TargetType,
): Promise<boolean> {
  const outputPath = await resPath(root, relPath, kind);
  if ((await targType(outputPath)) !== kind) return false;

  await fs.rm(outputPath, { recursive: kind === "directory" });
  return true;
}

/**
 * Renames a managed file or directory, replacing existing regular files.
 * @param root The managed root directory.
 * @param fromRelativePath The source path relative to the root.
 * @param toRelativePath The destination path relative to the root.
 * @param kind The target type.
 * @returns The destination path, or false if the source does not exist.
 * @environment Needs review. Observed imports: `../paths`, `.`, `fs/promises`.
 */
export async function rename(
  root: string,
  fromRelativePath: string,
  toRelativePath: string,
  kind: TargetType,
): Promise<string | false> {
  const rootPath = getAbsPath(root);
  const fromPath = await resPath(root, fromRelativePath, kind);
  const toPath = await resPath(root, toRelativePath, kind);

  if (!isInsideRoot(rootPath, fromPath) || !isInsideRoot(rootPath, toPath)) {
    throw new Error("Path must stay inside root");
  }

  if (!(await safeLstat(fromPath))) {
    console.log("Source file does not exist:", fromPath);
    return false;
  }

  if (kind === "file") {
    await ensureRegFileDest(toPath);
    await replaceFileWithStagedRename(fromPath, toPath);
    return toPath;
  }

  if (fromPath === toPath) return toPath;

  await fs.mkdir(getDirName(toPath), { recursive: true });
  await ensurePathDoesNotExist(toPath);
  await fs.rename(fromPath, toPath);

  return toPath;
}

/**
 * Hashes a file after verifying that its metadata did not change during the read.
 * @param filePath The file to hash.
 * @returns The hash of the stable file snapshot.
 * @environment Needs review. Observed imports: `../../config`, `fs/promises`, `../fileWatchers`, `node:timers/promises`, `.`.
 */
export async function readStableHash(filePath: string): Promise<string> {
  for (let attempt = 0; attempt < MAX_READ_ATTEMPTS; attempt++) {
    const before = await fs.stat(filePath, { bigint: true });
    const hash = await computeFileHash(filePath, HASH_STREAM_CHUNK_SIZE);
    const after = await fs.stat(filePath, { bigint: true });

    if (hasSameSnapshot(before, after)) return hash;
    await delay(RETRY_DELAY_MS);
  }

  throw new FileKeptChangingError(filePath);
}

/**
 * Reads a file as text.
 * @param filePath The path to read.
 * @param options The encoding or file reading options.
 * @returns The file contents.
 * @environment Needs review. Observed imports: `fs/promises`.
 */
export async function readFile(
  filePath: string,
  options:
    | (ObjectEncodingOptions & { flag?: OpenMode })
    | BufferEncoding = "utf8",
): Promise<string> {
  const normalizedOptions =
    typeof options === "string"
      ? options
      : { ...options, encoding: options.encoding ?? ("utf8" as const) };

  return fs.readFile(filePath, normalizedOptions);
}

/**
 * Reads file statistics, treating a missing path as unavailable.
 * @param target The path to inspect.
 * @returns The file statistics, or undefined if the path is missing.
 * @environment Needs review. Observed imports: `fs/promises`, `../errorHandling`.
 */
export async function fsStat(target: string): Promise<Stats | undefined> {
  try {
    return await fs.stat(target);
  } catch (error) {
    if (isMissingPathError(error)) return undefined;
    throw error;
  }
}

/**
 * Handles a detected source rename and remaps its documentation and indexes.
 * @param targetPath The new source path.
 * @param stats The new path's file statistics.
 * @param inodeId The identifier used to find the previous path.
 * @returns Whether an existing documentation entry was renamed.
 * @environment Needs review. Observed imports: `.`, `../scheduling`, `../../config`, `../paths`, `../indexing`, `../fileParsing`.
 */
export async function tryHandleRename(
  targetPath: string,
  stats: Stats,
  inodeId: string,
): Promise<boolean> {
  const oldPath = await findRenameSource(targetPath, inodeId);
  if (!oldPath) return false;
  const oldPaths = stats.isDirectory()
    ? [...knownFiles.keys()].filter((filePath) =>
        isPathInSubtree(filePath, oldPath),
      )
    : [oldPath];
  const affectedCallers = getFuncBugDependents(oldPaths);

  clearPendingDelete(oldPath);

  const kind = stats.isDirectory() ? "directory" : "file";
  const wasRenamed = await rename(
    docRoot,
    getDocRelativePath(oldPath),
    getDocRelativePath(targetPath),
    kind,
  );

  if (wasRenamed !== false) {
    removeFuncBugDependencies(oldPaths);
    remapKnownSubtree(oldPath, targetPath);
    const affectedDependencies = remapDirectImportsSubtree(oldPath, targetPath);
    if (stats.isDirectory()) markRenamedDir(targetPath);

    const renamedPaths = stats.isDirectory()
      ? [...knownFiles.keys()].filter((filePath) =>
          isPathInSubtree(filePath, targetPath),
        )
      : [targetPath];

    for (const filePath of renamedPaths) {
      const fileStats = stats.isDirectory()
        ? await safeLstat(getAbsPath(projectRoot, filePath))
        : stats;
      if (!fileStats?.isFile()) continue;

      deleteKnownHash(filePath);
      await handleFile(filePath, false);
    }

    for (const dependencyPath of affectedDependencies) {
      await refreshWhereUsedField(dependencyPath);
    }

    if (affectedCallers.length)
      for (const oldSource of oldPaths) refreshSourceAcrossProjects(oldSource);
    await refreshFuncBugCallers(
      affectedCallers.map((caller) =>
        isPathInSubtree(caller, oldPath)
          ? targetPath + caller.slice(oldPath.length)
          : caller,
      ),
    );
    return true;
  }

  deleteKnownFile(oldPath);
  deleteKnownHash(oldPath);
  removeFuncBugDependencies([oldPath]);
  if (affectedCallers.length) refreshSourceAcrossProjects(oldPath);
  await refreshFuncBugCallers(affectedCallers);
  console.log("Old doc entry missing; creating new entry:", targetPath);
  return false;
}

/**
 * Synchronizes a changed source file and its dependent documentation.
 * @param targetPath The source path relative to the project root.
 * @param detectCopies Whether to check for another file with the same hash.
 * @param force Whether to force handling the file even if its content hash matches the known hash.
 * @param refreshCallers Whether to refresh the callers of the file after handling it.
 * @returns A promise that resolves after processing the file.
 * @environment Needs review. Observed imports: `../paths`, `../../config`, `../indexing`, `.`, `../tsParsing`, `../fileParsing`, `../markdown`.
 */
export async function handleFile(
  targetPath: string,
  detectCopies: boolean,
  force = false,
  refreshCallers = true,
): Promise<void> {
  const absolutePath = getAbsPath(projectRoot, targetPath);
  const contentHash = await readStableHash(absolutePath);
  const copiedFrom = detectCopies
    ? findOtherPathByHash(contentHash, targetPath)
    : undefined;

  if (copiedFrom && !isUnderRecentlyRenamedDir(targetPath)) {
    console.log("Copied file detected:", copiedFrom, "→", targetPath);
  }

  if (!force && knownHashes.get(targetPath) === contentHash) {
    return;
  }

  const metadata = parseFile(targetPath);
  if (!metadata) return;

  await syncDependentWhereUsed(targetPath);

  const propTables = metadata.map(metaToPropTable);
  const previousBugState = getFuncBugState(targetPath);

  if (
    !(await updateDoc(targetPath, propTables, async () => {
      if ((await readStableHash(absolutePath)) !== contentHash)
        throw new SourceChangedError(absolutePath);
    }))
  ) {
    deleteKnownHash(targetPath);
    return;
  }

  if (
    refreshCallers &&
    (previousBugState === undefined ||
      previousBugState !== getFuncBugState(targetPath))
  ) {
    try {
      await refreshFuncBugCallers(getFuncBugDependents([targetPath]));
    } catch (error) {
      setFuncBugState(targetPath, previousBugState);
      throw error;
    }
  }
  // Record hashes only after documentation processing succeeds.
  setKnownHash(targetPath, contentHash);
}

/**
 * Resynchronizes callers after a dependency changes without recursively scheduling callers.
 * @param callers The project-relative caller paths.
 * @returns A promise that resolves when the callers are synchronized.
 * @environment Needs review. Observed imports: `../scheduling`, `../paths`, `../../config`.
 */
export async function refreshFuncBugCallers(
  callers: Iterable<string>,
): Promise<void> {
  for (const caller of callers) {
    if (forcePendingFileEvent(caller)) continue;
    const stats = await fsStat(getAbsPath(projectRoot, caller));
    if (stats?.isFile()) await handleFile(caller, false, true, false);
  }
}
