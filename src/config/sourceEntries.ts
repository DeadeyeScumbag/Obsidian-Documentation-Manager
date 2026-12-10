import { readFileSync, statSync } from "node:fs";
import path from "node:path";

/**
 * Checks whether a configured source root refers to a file.
 * @param root The source root path.
 * @returns Whether the path is a file.
 * @environment Needs review. Observed imports: `node:fs`.
 */
export function isSourceEntryRoot(root: string): boolean {
  try {
    return statSync(root).isFile();
  } catch (error) {
    if (
      ["ENOENT", "ENOTDIR"].includes(
        (error as NodeJS.ErrnoException).code ?? "",
      )
    )
      return false;
    throw error;
  }
}

/**
 * Finds workspace-root source files corresponding to package entry points.
 * @param projectRoot The directory containing the package manifest.
 * @param extensions The supported source extensions.
 * @returns The project-relative paths of existing source entry files.
 * @environment Needs review. Observed imports: `node:fs`, `node:path`.
 */
export function getPackageSourceEntries(
  projectRoot: string,
  extensions: string[],
): string[] {
  let manifest: unknown;
  try {
    manifest = JSON.parse(
      readFileSync(path.join(projectRoot, "package.json"), "utf8"),
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw new Error(`Could not read package entry points in ${projectRoot}.`, {
      cause: error,
    });
  }
  if (!manifest || typeof manifest !== "object")
    throw new Error(`Invalid package.json in ${projectRoot}.`);
  const entries = new Set<string>();
  const visit = (value: unknown) => {
    if (typeof value === "string") {
      if (value.includes("*")) return;
      const target = path.resolve(projectRoot, value);
      if (path.relative(projectRoot, target).startsWith("..")) return;
      const base = path.basename(value, path.extname(value));
      const candidates = [
        ...extensions.map((extension) =>
          path.join(projectRoot, `${base}${extension}`),
        ),
        target,
      ];
      for (const candidate of candidates) {
        if (
          path.dirname(candidate) !== projectRoot ||
          !extensions.includes(path.extname(candidate))
        )
          continue;
        try {
          if (statSync(candidate).isFile()) {
            entries.add(path.relative(projectRoot, candidate));
            break;
          }
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
        }
      }
    } else if (value && typeof value === "object") {
      for (const child of Object.values(value)) visit(child);
    }
  };
  for (const key of ["main", "module", "browser", "bin", "exports"] as const) {
    if (key in manifest) visit(Reflect.get(manifest, key));
  }
  return [...entries];
}
