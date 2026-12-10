import fs from "fs/promises";
import { getAbsPath, joinPath } from "../paths";
import { projectRoot, templateRoot } from "../../config";
import { existsSync } from "fs";
import { targType } from ".";
import { findPathsById, deleteTimers } from "../indexing";
import { isMissingPathError } from "../errorHandling";
import { scanTemplateFiles } from "../templateFiles";

let templatePaths = new Map<string, string>();

/**
 * Resolves a path to its filesystem real path.
 * @param path The path to resolve.
 * @returns The resolved real path.
 * @environment Needs review. Observed imports: `fs/promises`.
 */
export async function getRealPath(path: string): Promise<string> {
  return await fs.realpath(path);
}

/**
 * Finds a TypeScript configuration in a source root or the project root.
 * @param root The source root to check first.
 * @returns The configuration path, or undefined if neither exists.
 * @environment Needs review. Observed imports: `../paths`, `fs`, `../../config`.
 */
export function resolveTsConfigPath(root: string): string | undefined {
  const rootTsConfig = joinPath(root, "tsconfig.json");
  if (existsSync(rootTsConfig)) return rootTsConfig;

  const workspaceTsConfig = joinPath(projectRoot, "tsconfig.json");
  if (existsSync(workspaceTsConfig)) return workspaceTsConfig;

  return undefined;
}

/**
 * Rescans templates and refreshes the available component kinds.
 * @returns The component kinds found in the template directory.
 * @environment Needs review. Observed imports: `../templateFiles`, `../../config`, `../errorHandling`.
 */
export function refreshComponentKinds(): Set<string> {
  templatePaths = new Map();
  try {
    templatePaths = scanTemplateFiles(templateRoot);
    return new Set(templatePaths.keys());
  } catch (error) {
    if (isMissingPathError(error)) {
      console.warn(`Template directory not found: ${templateRoot}`);
      return new Set();
    }
    throw error;
  }
}

/**
 * Resolves a component kind to its cached template path.
 * @param componentType The component kind to look up.
 * @param root The expected template root.
 * @returns The template file path.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function resolveComponentTemplatePath(
  componentType: string,
  root: string,
): string {
  if (root !== templateRoot)
    throw new Error("The template directory changed during sync.");
  const file = templatePaths.get(componentType);
  if (!file) throw new Error(`Template not found: ${componentType}`);
  return file;
}

/**
 * Finds a previous path for a file using its inode and pending deletions.
 * @param targetPath The file's new path.
 * @param inodeId The file's inode identifier.
 * @returns The previous path, or undefined if it cannot be identified.
 * @environment Needs review. Observed imports: `../indexing`, `.`, `../paths`, `../../config`.
 */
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
