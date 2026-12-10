import fs from "node:fs/promises";
import path from "node:path";
import { isSourceEntryRoot } from "./sourceEntries";
import { ts } from "ts-morph";
import { BUILT_IN_FRAMEWORKS } from "./frameworkRegistry";
import type { FrameworkDefinition } from "./frameworkRegistry";

/**
 * Validates custom framework definitions and combines them with built-in definitions.
 * @param value The configured framework definitions.
 * @returns The combined definitions keyed by framework name.
 * @environment Needs review. Observed imports: `./frameworkRegistry`.
 */
export function getFrameworkDefinitions(
  value: unknown,
): Record<string, FrameworkDefinition> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Framework definitions must be an object.");
  }
  const definitions = new Map(Object.entries(BUILT_IN_FRAMEWORKS));
  for (const [name, definition] of Object.entries(value)) {
    if (
      !/^[A-Za-z0-9_-]+$/.test(name) ||
      name === "universal" ||
      !definition ||
      typeof definition !== "object" ||
      Array.isArray(definition)
    ) {
      throw new Error(`Invalid framework definition "${name}".`);
    }
    const fields = definition as Record<string, unknown>;
    if (
      !Array.isArray(fields.dependencies) ||
      !Array.isArray(fields.imports) ||
      ![...fields.dependencies, ...fields.imports].every(
        (item) =>
          typeof item === "string" && item.trim() === item && item.length > 0,
      ) ||
      Object.keys(fields).some(
        (key) => key !== "dependencies" && key !== "imports",
      )
    ) {
      throw new Error(
        `Invalid dependencies or imports for framework "${name}".`,
      );
    }
    definitions.set(name, {
      dependencies: fields.dependencies,
      imports: fields.imports,
    });
  }
  return Object.fromEntries(definitions);
}

/**
 * Validates framework overrides for source roots.
 * @param value The configured root overrides.
 * @param definitions The available framework definitions.
 * @returns The validated framework names keyed by source root.
 * @environment
 */
export function getRootFrameworks(
  value: unknown,
  definitions: Record<string, FrameworkDefinition>,
): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Source root frameworks must be an object.");
  }
  const overrides: [string, string][] = [];
  for (const [root, framework] of Object.entries(value)) {
    if (
      !root ||
      root.trim() !== root ||
      typeof framework !== "string" ||
      !Object.hasOwn(definitions, framework)
    ) {
      throw new Error(`Invalid framework for source root "${root}".`);
    }
    overrides.push([root, framework]);
  }
  return Object.fromEntries(overrides);
}

/**
 * Checks whether a path is equal to or inside a root.
 * @param root The root directory.
 * @param target The target path.
 * @returns Whether the target is inside the root.
 */
function isInside(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return (
    relative === "" ||
    (!relative.startsWith(`..${path.sep}`) &&
      relative !== ".." &&
      !path.isAbsolute(relative))
  );
}

/**
 * Collects package manifest paths between each source root and the project root.
 * @param projectRoot The project root directory.
 * @param sourceRoots The configured source root paths.
 * @returns The unique package manifest paths to monitor.
 * @environment Needs review. Observed imports: `node:path`, `./sourceEntries`.
 */
export function getFrameworkManifestPaths(
  projectRoot: string,
  sourceRoots: string[],
): string[] {
  const manifests = new Set<string>();
  const project = path.resolve(projectRoot);
  for (const sourceRoot of sourceRoots) {
    let directory = path.resolve(project, sourceRoot);
    if (isSourceEntryRoot(directory)) directory = path.dirname(directory);
    if (!isInside(project, directory)) continue;
    while (true) {
      manifests.add(path.join(directory, "package.json"));
      if (directory === project) break;
      directory = path.dirname(directory);
    }
  }
  return [...manifests];
}

/**
 * Collects static and dynamic module specifiers from source code.
 * @param filePath The source path used to select parsing behavior.
 * @param content The source code.
 * @returns The unique module specifiers.
 */
function getImports(filePath: string, content: string): string[] {
  const source = ts.createSourceFile(
    filePath,
    content,
    ts.ScriptTarget.Latest,
    true,
  );
  const imports = new Set<string>();
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      imports.add(node.moduleSpecifier.text);
    } else if (
      ts.isImportEqualsDeclaration(node) &&
      ts.isExternalModuleReference(node.moduleReference) &&
      node.moduleReference.expression &&
      ts.isStringLiteral(node.moduleReference.expression)
    ) {
      imports.add(node.moduleReference.expression.text);
    } else if (
      ts.isCallExpression(node) &&
      node.arguments.length === 1 &&
      ts.isStringLiteral(node.arguments[0]) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) &&
          node.expression.text === "require"))
    ) {
      imports.add(node.arguments[0].text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return [...imports];
}

/**
 * Checks whether an import names a module or one of its subpaths.
 * @param specifier The import specifier.
 * @param module The module name to match.
 * @returns Whether the specifier matches the module.
 */
function matchesModule(specifier: string, module: string): boolean {
  return specifier === module || specifier.startsWith(`${module}/`);
}

interface ManifestVersion {
  mtimeMs: number;
  ctimeMs: number;
  size: number;
  ino: number;
  dev: number;
}

const manifestCache = new Map<
  string,
  { version: ManifestVersion; dependencies: Set<string> }
>();
let manifestRevision = 0;

/**
 * Invalidates a cached package manifest after it changes.
 * @param filePath The manifest path.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function invalidateFrameworkManifest(filePath: string): void {
  manifestRevision++;
  manifestCache.delete(path.resolve(filePath));
}

/**
 * Compares filesystem metadata used to validate a manifest cache entry.
 * @param first The first manifest version.
 * @param second The second manifest version.
 * @returns Whether the versions match.
 */
function sameManifestVersion(
  first: ManifestVersion,
  second: ManifestVersion,
): boolean {
  return (
    first.mtimeMs === second.mtimeMs &&
    first.ctimeMs === second.ctimeMs &&
    first.size === second.size &&
    first.ino === second.ino &&
    first.dev === second.dev
  );
}

/**
 * Reads dependencies from the nearest package manifest within the project.
 * @param root The source root or entry file.
 * @param project The project root.
 * @returns The manifest's dependency names.
 */
async function getManifestDependencies(
  root: string,
  project: string,
): Promise<Set<string>> {
  let directory = isSourceEntryRoot(root) ? path.dirname(root) : root;
  while (isInside(project, directory)) {
    const file = path.join(directory, "package.json");
    let content: string;
    let before: ManifestVersion;
    let after: ManifestVersion;
    const revision = manifestRevision;
    try {
      before = await fs.stat(file);
      const cached = manifestCache.get(file);
      if (cached && sameManifestVersion(cached.version, before))
        return cached.dependencies;
      manifestCache.delete(file);
      content = await fs.readFile(file, "utf8");
      after = await fs.stat(file);
    } catch (error) {
      if (
        !["ENOENT", "ENOTDIR"].includes(
          (error as NodeJS.ErrnoException).code ?? "",
        )
      )
        throw error;
      manifestCache.delete(file);
      if (directory === project) break;
      directory = path.dirname(directory);
      continue;
    }
    const manifest: unknown = JSON.parse(content);
    if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
      throw new Error(`Invalid package manifest: ${file}`);
    }
    const fields = manifest as Record<string, unknown>;
    const dependencies = new Set<string>();
    for (const key of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
      "optionalDependencies",
    ]) {
      const group = fields[key];
      if (group === undefined) continue;
      if (!group || typeof group !== "object" || Array.isArray(group)) {
        throw new Error(`Invalid ${key} in ${file}.`);
      }
      for (const name of Object.keys(group)) dependencies.add(name);
    }
    if (revision === manifestRevision && sameManifestVersion(before, after)) {
      manifestCache.set(file, { version: after, dependencies });
    }
    return dependencies;
  }
  return new Set();
}

/**
 * Finds the most specific configured source root containing a target.
 * @param targetPath The source path.
 * @param projectRoot The project root.
 * @param sourceRoots The configured source roots.
 * @returns The resolved project, target, and matching root.
 */
function getFrameworkRoot(
  targetPath: string,
  projectRoot: string,
  sourceRoots: string[],
) {
  const project = path.resolve(projectRoot);
  const target = path.resolve(project, targetPath);
  const root = sourceRoots
    .map((name) => ({ name, root: path.resolve(project, name) }))
    .filter(({ root }) => isInside(root, target))
    .sort((a, b) => b.root.length - a.root.length)[0];
  if (!root)
    throw new Error(
      `Source file is not inside a configured source root: ${targetPath}`,
    );
  return { project, target, root };
}

/**
 * Resolves and validates a framework override for a source root.
 * @param root The source root name.
 * @param overrides The configured overrides.
 * @param definitions The available framework definitions.
 * @returns The override, or undefined if none is configured.
 */
function getFrameworkOverride(
  root: string,
  overrides: Record<string, string>,
  definitions: Record<string, FrameworkDefinition>,
): string | undefined {
  const override = Object.hasOwn(overrides, root) ? overrides[root] : undefined;
  if (override && !Object.hasOwn(definitions, override))
    throw new Error(
      `Unknown framework "${override}" for source root "${root}".`,
    );
  return override;
}

/**
 * Detects frameworks for a source file from imports, overrides, and package dependencies.
 * @param targetPath The source file path.
 * @param projectRoot The project root directory.
 * @param sourceRoots The configured source roots.
 * @param overrides Framework overrides keyed by source root.
 * @param definitions The available framework definitions.
 * @param templateFramework An optional framework required by the active template.
 * @returns The detected framework names.
 * @environment Needs review. Observed imports: `node:fs/promises`.
 */
export async function detectFileFrameworks(
  targetPath: string,
  projectRoot: string,
  sourceRoots: string[],
  overrides: Record<string, string>,
  definitions: Record<string, FrameworkDefinition>,
  templateFramework?: string,
): Promise<string[]> {
  const { project, target, root } = getFrameworkRoot(
    targetPath,
    projectRoot,
    sourceRoots,
  );
  const imports = getImports(target, await fs.readFile(target, "utf8"));
  const matches = Object.entries(definitions)
    .filter(([, definition]) =>
      definition.imports.some((module) =>
        imports.some((item) => matchesModule(item, module)),
      ),
    )
    .map(([name]) => name);
  if (
    templateFramework &&
    Object.hasOwn(definitions, templateFramework) &&
    !matches.includes(templateFramework)
  ) {
    matches.push(templateFramework);
  }
  if (matches.length) return matches;
  const override = getFrameworkOverride(root.name, overrides, definitions);
  if (override) return [override];
  const dependencies = await getManifestDependencies(root.root, project);
  const detected = Object.entries(definitions)
    .filter(([, definition]) =>
      definition.dependencies.some((dependency) =>
        dependencies.has(dependency),
      ),
    )
    .map(([name]) => name);
  const specific = detected.filter((name) => name !== "react");
  if (specific.length === 1) return specific;
  if (!specific.length && detected.length === 1) return detected;
  return [];
}

/**
 * Detects frameworks for a source root from its override or package dependencies.
 * @param targetPath A source path used to select the root.
 * @param projectRoot The project root directory.
 * @param sourceRoots The configured source roots.
 * @param overrides Framework overrides keyed by source root.
 * @param definitions The available framework definitions.
 * @returns The matching framework names.
 * @environment
 */
export async function detectRootFrameworks(
  targetPath: string,
  projectRoot: string,
  sourceRoots: string[],
  overrides: Record<string, string>,
  definitions: Record<string, FrameworkDefinition>,
): Promise<string[]> {
  const { project, root } = getFrameworkRoot(
    targetPath,
    projectRoot,
    sourceRoots,
  );
  const override = getFrameworkOverride(root.name, overrides, definitions);
  if (override) return [override];
  const dependencies = await getManifestDependencies(root.root, project);
  return Object.entries(definitions)
    .filter(([, definition]) =>
      definition.dependencies.some((dependency) =>
        dependencies.has(dependency),
      ),
    )
    .map(([name]) => name);
}
