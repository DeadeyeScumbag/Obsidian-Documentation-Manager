import { readdirSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";

export const TEMPLATE_FRAGMENTS_DIRECTORY = "_fragments";

/**
 * Adds a template path to an index, rejecting duplicate names.
 * @param files The template index to update.
 * @param file The template file path.
 * @param root The template root.
 */
function addTemplate(
  files: Map<string, string>,
  file: string,
  root: string,
): void {
  const relative = path.relative(root, file);
  const name = relative.startsWith(`${TEMPLATE_FRAGMENTS_DIRECTORY}${path.sep}`)
    ? relative.slice(0, -3).split(path.sep).join("/")
    : path.basename(file, ".md");
  const existing = files.get(name);
  if (existing) {
    throw new Error(
      `Duplicate template "${name}": "${existing}" and "${file}".`,
    );
  }
  files.set(name, file);
}

/**
 * Scans a template directory for component template files.
 * @param root The template root directory.
 * @returns Template paths keyed by component name.
 * @environment Needs review. Observed imports: `node:fs`, `node:path`.
 */
export function scanTemplateFiles(root: string): Map<string, string> {
  const files = new Map<string, string>();
  const scan = (directory: string) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (
        entry.isDirectory() &&
        !(directory === root && entry.name === TEMPLATE_FRAGMENTS_DIRECTORY)
      )
        scan(file);
      else if (entry.isFile() && entry.name.endsWith(".md"))
        addTemplate(files, file, root);
    }
  };
  scan(root);
  return files;
}

/**
 * Asynchronously scans a template directory for template files.
 * @param root The template root directory.
 * @param includeFragments Whether to include shared fragment templates.
 * @returns Template paths keyed by name.
 * @environment Needs review. Observed imports: `node:fs/promises`, `node:path`.
 */
export async function scanTemplateFilesAsync(
  root: string,
  includeFragments = false,
): Promise<Map<string, string>> {
  const files = new Map<string, string>();
  const scan = async (directory: string): Promise<void> => {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (
        entry.isDirectory() &&
        (includeFragments ||
          directory !== root ||
          entry.name !== TEMPLATE_FRAGMENTS_DIRECTORY)
      )
        await scan(file);
      else if (entry.isFile() && entry.name.endsWith(".md"))
        addTemplate(files, file, root);
    }
  };
  await scan(root);
  return files;
}
