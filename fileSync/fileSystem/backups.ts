import fs from "fs/promises";
import { isMissingPathError } from "@ErrorHandling";
import { getDirName } from "@Paths";
import { createSiblingTempPath } from "@Paths";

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
