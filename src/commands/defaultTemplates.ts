import { constants } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import type { Memento } from "vscode";
import { scanTemplateFilesAsync } from "../fileSync/templateFiles";

/**
 * Scans the bundled default templates and requires at least one result.
 * @param source The default template directory.
 * @returns Template paths keyed by name.
 */
async function getDefaultTemplates(
  source: string,
): Promise<Map<string, string>> {
  const files = await scanTemplateFilesAsync(source, true);
  if (!files.size) throw new Error("No default templates were found.");
  return files;
}

/**
 * Scans existing workspace templates.
 * @param destination The workspace template directory.
 * @returns Template paths keyed by name, or an empty map if the directory is absent.
 */
async function getWorkspaceTemplates(
  destination: string,
): Promise<Map<string, string>> {
  try {
    await fs.stat(destination);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return new Map();
    throw error;
  }
  return scanTemplateFilesAsync(destination, true);
}

/**
 * Retrieves the list of default templates that already exist in the workspace.
 * @param source The source directory containing the default templates.
 * @param destination The destination directory in the workspace.
 * @returns A promise that resolves to an array of existing default template filenames.
 */
export async function getExistingDefaultTemplates(
  source: string,
  destination: string,
): Promise<string[]> {
  const defaults = await getDefaultTemplates(source);
  const existing = await getWorkspaceTemplates(destination);
  return [...defaults.keys()]
    .filter((name) => existing.has(name))
    .map((name) => `${name}.md`);
}

/**
 * Creates default templates in the workspace, optionally replacing existing ones.
 * @param source The source directory containing the default templates.
 * @param destination The destination directory in the workspace.
 * @param replaceExisting Whether to replace existing templates with the same name.
 * @returns A promise that resolves to the number of templates copied.
 */
export async function createDefaultTemplates(
  source: string,
  destination: string,
  replaceExisting = false,
): Promise<number> {
  const defaults = await getDefaultTemplates(source);
  await fs.mkdir(destination, { recursive: true });
  if ((await fs.realpath(source)) === (await fs.realpath(destination))) {
    throw new Error("The template directory is the default template source.");
  }
  const existing = await getWorkspaceTemplates(destination);
  let copied = 0;
  for (const [name, sourceFile] of defaults) {
    const destinationFile =
      existing.get(name) ??
      path.join(destination, path.relative(source, sourceFile));
    if (existing.has(name) && !replaceExisting) continue;
    await fs.mkdir(path.dirname(destinationFile), { recursive: true });
    try {
      await fs.copyFile(
        sourceFile,
        destinationFile,
        replaceExisting ? 0 : constants.COPYFILE_EXCL,
      );
      copied++;
    } catch (error) {
      if (
        !replaceExisting &&
        (error as NodeJS.ErrnoException).code === "EEXIST"
      )
        continue;
      throw error;
    }
  }
  return copied;
}

/**
 * Initializes the default templates in the workspace if they haven't been initialized already.
 * @param storage The VS Code Memento storage to track initialization state.
 * @param root The root directory of the workspace.
 * @param source The source directory containing the default templates.
 * @param destination The destination directory in the workspace.
 * @returns A promise that resolves when the initialization is complete.
 */
export async function initializeDefaultTemplates(
  storage: Memento,
  root: string,
  source: string,
  destination: string,
): Promise<void> {
  const key = `defaultTemplatesInitialized:${root}`;
  if (!storage.get<boolean>(key)) {
    // Record the attempt first so reopening never restores deleted templates.
    await storage.update(key, true);
    await createDefaultTemplates(source, destination);
  }
  const defaults = await getDefaultTemplates(source);
  const existing = await getWorkspaceTemplates(destination);
  for (const [name, sourceFile] of defaults) {
    const current = existing.get(name);
    if (!current || path.dirname(current) !== destination) continue;
    const target = path.join(destination, path.relative(source, sourceFile));
    if (current === target) continue;
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(current, target, constants.COPYFILE_EXCL);
    await fs.unlink(current);
  }
}
