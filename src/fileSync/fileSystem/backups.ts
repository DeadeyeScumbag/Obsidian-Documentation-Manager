import fs from "fs/promises";
import { isMissingPathError } from "../errorHandling";
import { getDirName } from "../paths";
import { createSiblingTempPath } from "../paths";

/**
 * Restores staged source and destination files after a failed replacement.
 * @param originalError The error that caused the rollback.
 * @param fromPath The original source path.
 * @param toPath The original destination path.
 * @param stagedPath The staged source path, if the source was moved.
 * @param backupPath The backup destination path, if one was created.
 * @returns A promise that always rejects with the original error or an aggregate rollback error.
 * @environment Needs review. Observed imports: `fs/promises`.
 */
export async function rollbackStagedRename(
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

/**
 * Removes a backup after replacement, logging any cleanup failure.
 * @param backupPath The backup file path.
 * @returns A promise that resolves after cleanup is attempted.
 * @environment Needs review. Observed imports: `fs/promises`.
 */
export async function cleanupBackupFile(backupPath: string): Promise<void> {
  try {
    await fs.rm(backupPath);
  } catch (error) {
    console.error(
      `Replacement succeeded, but backup cleanup failed: ${backupPath}`,
      error,
    );
  }
}

/**
 * Replaces a destination using a staged rename and rolls back on failure.
 * @param fromPath The source file to move.
 * @param toPath The destination file to replace.
 * @returns A promise that resolves after replacement and backup cleanup.
 * @environment Needs review. Observed imports: `../paths`, `fs/promises`, `../errorHandling`.
 */
export async function replaceFileWithStagedRename(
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
