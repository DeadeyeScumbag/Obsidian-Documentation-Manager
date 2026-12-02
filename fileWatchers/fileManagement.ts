import { randomUUID } from "node:crypto";
import type { Dirent } from "node:fs";
import fs from "node:fs/promises";
import type { SupportedExtension, TargetType } from "./watcher.types";
import {
  getDirName,
  getExt,
  getBaseName,
  repExt,
  getAbsPath,
  joinPath,
  resolveInsideRoot,
  resolvePath,
  ensurePathDoesNotExist,
  ensureRegularFileDestination,
  isInsideRoot,
  isSupportedExtension,
} from "./paths";
import { errorCode, isMissingPathError } from "./errorHandling/checks";
import { safeLstat } from "./fileSystem/validation";

function createSiblingTempPath(targetPath: string, suffix: string): string {
  return joinPath(
    getDirName(targetPath),
    `.${getBaseName(targetPath)}.${randomUUID()}.${suffix}`,
  );
}

async function rollbackStagedRename(
  originalError: unknown,
  fromPath: string,
  toPath: string,
  stagedPath?: string,
  backupPath?: string,
): Promise<never> {
  const recoveryErrors: unknown[] = [];

  for (const [recoveryPath, destination] of [
    [stagedPath, fromPath],
    [backupPath, toPath],
  ] as const) {
    if (!recoveryPath) continue;

    try {
      await fs.rename(recoveryPath, destination);
    } catch (error) {
      recoveryErrors.push(error);
    }
  }

  if (recoveryErrors.length) {
    throw new AggregateError(
      [originalError, ...recoveryErrors],
      `Replacement failed and rollback was incomplete. Source: ${fromPath}; destination: ${toPath}`,
    );
  }

  throw originalError;
}

async function cleanupBackupFile(backupPath: string): Promise<void> {
  try {
    await fs.rm(backupPath);
  } catch (error) {
    console.error(
      `Replacement succeeded, but backup cleanup failed: ${backupPath}`,
      error,
    );
  }
}

async function replaceFileWithStagedRename(
  fromPath: string,
  toPath: string,
): Promise<void> {
  const stagedPath = createSiblingTempPath(toPath, "tmp");
  const backupPath = createSiblingTempPath(toPath, "bak");

  await fs.mkdir(getDirName(toPath), { recursive: true });

  let sourceStaged = false;
  let destinationBackedUp = false;

  try {
    await fs.rename(fromPath, stagedPath);
    sourceStaged = true;

    try {
      await fs.rename(toPath, backupPath);
      destinationBackedUp = true;
    } catch (error) {
      if (!isMissingPathError(error)) throw error;
    }

    await fs.rename(stagedPath, toPath);
    sourceStaged = false;
  } catch (error) {
    await rollbackStagedRename(
      error,
      fromPath,
      toPath,
      sourceStaged ? stagedPath : undefined,
      destinationBackedUp ? backupPath : undefined,
    );
  }

  if (destinationBackedUp) await cleanupBackupFile(backupPath);
}

async function containsMatchingFile(dirPath: string): Promise<boolean> {
  let entries: Dirent<string>[];

  try {
    entries = await fs.readdir(dirPath, {
      withFileTypes: true,
      encoding: "utf8",
    });
  } catch (error) {
    if (isMissingPathError(error)) return false;
    throw error;
  }

  for (const entry of entries) {
    const fullPath = joinPath(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (await containsMatchingFile(fullPath)) return true;
    } else if (
      entry.isFile() &&
      isSupportedExtension(getExt(entry.name))
    ) {
      return true;
    }
  }

  return false;
}

export async function createDir(
  root: string,
  relDir: string,
): Promise<string | undefined> {
  const fullPath = await resolveInsideRoot(root, relDir);
  if (!(await containsMatchingFile(fullPath))) return undefined;

  await fs.mkdir(fullPath, { recursive: true });
  return fullPath;
}

export async function update(
  root: string,
  relFile: string,
  extension: SupportedExtension,
  contents = "",
): Promise<string> {
  const fullPath = await resolveInsideRoot(
    root,
    repExt(relFile, extension),
  );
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
  const fullPath = await resolveInsideRoot(
    root,
    repExt(relFile, ".md"),
  );

  await fs.mkdir(getDirName(fullPath), { recursive: true });

  try {
    await fs.writeFile(fullPath, contents, { flag: "wx" });
  } catch (error) {
    if (errorCode(error) !== "EEXIST") throw error;
  }

  return fullPath;
}

export async function rename(
  root: string,
  fromRelativePath: string,
  toRelativePath: string,
  kind: TargetType,
): Promise<string | false> {
  const rootPath = getAbsPath(root);
  const fromPath = await resolvePath(root, fromRelativePath, kind);
  const toPath = await resolvePath(root, toRelativePath, kind);

  if (!isInsideRoot(rootPath, fromPath) || !isInsideRoot(rootPath, toPath)) {
    throw new Error("Path must stay inside root");
  }

  if (!(await safeLstat(fromPath))) {
    console.log("Source file does not exist:", fromPath);
    return false;
  }

  if (kind === "file") {
    await ensureRegularFileDestination(toPath);
    await replaceFileWithStagedRename(fromPath, toPath);
    return toPath;
  }

  if (fromPath === toPath) return toPath;

  await fs.mkdir(getDirName(toPath), { recursive: true });
  await ensurePathDoesNotExist(toPath);
  await fs.rename(fromPath, toPath);

  return toPath;
}

export async function targType(
  targetPath: string,
): Promise<TargetType | undefined> {
  const stats = await safeLstat(targetPath);
  if (stats?.isDirectory()) return "directory";
  if (stats?.isFile()) return "file";
  return undefined;
}

export async function remove(
  root: string,
  relPath: string,
  kind: TargetType,
): Promise<boolean> {
  const outputPath = await resolvePath(root, relPath, kind);
  if ((await targType(outputPath)) !== kind) return false;

  await fs.rm(outputPath, { recursive: kind === "directory" });
  return true;
}
