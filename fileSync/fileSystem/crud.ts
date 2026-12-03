import fs from "fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { type Stats, Dirent, ObjectEncodingOptions, OpenMode } from "node:fs";
import {
  ensurePathDoesNotExist,
  ensureRegFileDest,
  getAbsPath,
  getDirName,
  isInsideRoot,
  repExt,
  resInRoot,
  createSiblingTempPath,
  resPath,
} from "@Paths";
import {
  containsMatchingFile,
  safeLstat,
  targType,
  replaceFileWithStagedRename,
  FileKeptChangingError,
  isUnderRecentlyRenamedDir,
  findRenameSource,
} from "@FileSystem";
import { SupportedExtension, TargetType } from "@Types";
import { errorCode, isMissingPathError } from "@ErrorHandling";
import {
  docRoot,
  MAX_READ_ATTEMPTS,
  projectRoot,
  RETRY_DELAY_MS,
} from "@Config";
import { clearPendingDelete, markRenamedDir } from "@Scheduling";
import { computeHash, hasSameSnapshot } from "@FileWatchers";
import { parseFile } from "@TsParsing";
import {
  syncDependentWhereUsed,
  extractTagBlock,
  extractTags,
} from "@FileParsing";
import {
  deleteKnownFile,
  deleteKnownHash,
  findOtherPathByHash,
  remapKnownSubtree,
  setKnownFile,
  setKnownHash,
  knownHashes,
} from "@Indexing";
import {
  metaToPropTable,
  scaffoldNewDocumentation,
  updateDocumentation,
} from "@Markdown";

export async function createDir(
  root: string,
  relDir: string = ".",
): Promise<string | undefined> {
  const fullPath = await resInRoot(root, relDir);
  if (!(await containsMatchingFile(fullPath))) return undefined;

  await fs.mkdir(fullPath, { recursive: true });
  return fullPath;
}

export async function readDir(
  target: string,
  options: {
    encoding?: BufferEncoding | null;
    withFileTypes: true;
    recursive?: boolean;
  } = { withFileTypes: true },
): Promise<Dirent<string>[]> {
  return fs
    .readdir(target, { ...options, encoding: options.encoding ?? "utf8" })
    .catch(() => []);
}
export async function updateFile(
  root: string,
  relFile: string,
  extension: SupportedExtension,
  contents = "",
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

export async function createMDFile(
  root: string,
  relFile: string,
  contents = "",
): Promise<string> {
  const fullPath = await resInRoot(root, repExt(relFile, ".md"));

  await createDir(root, getDirName(fullPath));

  try {
    await fs.writeFile(fullPath, contents, { flag: "wx" });
  } catch (error) {
    if (errorCode(error) !== "EEXIST") throw error;
  }

  return fullPath;
}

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

export async function readStableFile(filePath: string): Promise<Buffer> {
  for (let attempt = 0; attempt < MAX_READ_ATTEMPTS; attempt++) {
    const before = await fs.stat(filePath, { bigint: true });
    const contents = await fs.readFile(filePath).catch((error) => {
      throw new Error(error);
    });
    const after = await fs.stat(filePath, { bigint: true });

    if (hasSameSnapshot(before, after)) return contents;
    await delay(RETRY_DELAY_MS);
  }

  throw new FileKeptChangingError(filePath);
}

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

  return fs.readFile(filePath, normalizedOptions).catch(() => "");
}

export async function fsStat(target: string): Promise<Stats | undefined> {
  return fs.stat(target).catch(() => undefined);
}

export async function tryHandleRename(
  targetPath: string,
  stats: Stats,
  inodeId: string,
): Promise<boolean> {
  const oldPath = await findRenameSource(targetPath, inodeId);
  if (!oldPath) return false;

  clearPendingDelete(oldPath);

  const kind = stats.isDirectory() ? "directory" : "file";
  const wasRenamed = await rename(docRoot, oldPath, targetPath, kind);

  if (wasRenamed !== false) {
    remapKnownSubtree(oldPath, targetPath);
    if (stats.isDirectory()) markRenamedDir(targetPath);
    return true;
  }

  deleteKnownFile(oldPath);
  deleteKnownHash(oldPath);
  console.log("Old doc entry missing; creating new entry:", targetPath);
  return false;
}

export async function handleFile(
  targetPath: string,
  inodeId: string,
  detectCopies: boolean,
): Promise<void> {
  setKnownFile(targetPath, inodeId);

  const absolutePath = getAbsPath(projectRoot, targetPath);
  const fileBuffer = await readStableFile(absolutePath);
  const contentHash = computeHash(fileBuffer);
  const copiedFrom = findOtherPathByHash(contentHash, targetPath);

  if (detectCopies && copiedFrom && !isUnderRecentlyRenamedDir(targetPath)) {
    console.log("Copied file detected:", copiedFrom, "→", targetPath);
  }

  const sourceText = fileBuffer.toString("utf-8");

  if (knownHashes.get(targetPath) === contentHash) {
    setKnownHash(targetPath, contentHash);
    return;
  }

  const metadata = parseFile(targetPath);
  if (!metadata) return;

  await syncDependentWhereUsed(targetPath);

  const tagBlock = extractTagBlock(sourceText);
  const propTables = metadata.map(metaToPropTable);

  if (!tagBlock) {
    await scaffoldNewDocumentation(targetPath, sourceText, propTables);
  } else {
    await updateDocumentation(targetPath, extractTags(tagBlock), propTables);
  }

  // Record hashes only after documentation processing succeeds.
  setKnownHash(targetPath, contentHash);
  knownHashes.set(targetPath, contentHash);
}
