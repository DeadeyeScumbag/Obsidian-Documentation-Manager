import fs from "fs/promises";
import { getAbsPath, getBaseName, joinPath } from "@Paths";
import { projectRoot, templateRoot } from "@Config";
import { existsSync, readdirSync } from "fs";
import { targType } from "@FileSystem";
import { findPathsById, deleteTimers } from "@Indexing";

export async function getRealPath(path: string): Promise<string> {
  return await fs.realpath(path);
}

export function resolveTsConfigPath(root: string): string | undefined {
  const rootTsConfig = joinPath(root, "tsconfig.json");
  if (existsSync(rootTsConfig)) return rootTsConfig;

  const workspaceTsConfig = joinPath(projectRoot, "tsconfig.json");
  if (existsSync(workspaceTsConfig)) return workspaceTsConfig;

  return undefined;
}

export function refreshComponentKinds(): Set<string> {
  let res: Set<string>;
  try {
    res = new Set(
      readdirSync(templateRoot, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
        .map(({ name }) => getBaseName(name, ".md")),
    );
  } catch {
    res = new Set();
  }
  return res;
}

export async function findRenameSource(
  targetPath: string,
  inodeId: string,
): Promise<string | undefined> {
  const candidates = findPathsById(inodeId).filter(
    (filePath) => filePath !== targetPath,
  );
  const pendingDelete = candidates.find((filePath) =>
    deleteTimers.has(filePath),
  );

  if (pendingDelete) return pendingDelete;
  if (candidates.length !== 1) return undefined;

  // Handle cases where the unlink event was not observed.
  const [candidate] = candidates;
  return (await targType(getAbsPath(projectRoot, candidate)))
    ? undefined
    : candidate;
}
