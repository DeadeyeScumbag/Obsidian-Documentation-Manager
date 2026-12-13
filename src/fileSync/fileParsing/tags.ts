import {
  directImportsByFile,
  docRoot,
  FRONT_MATTER_REGEX,
  INCLUDE_WHERE_USED,
  getSourceProjects,
  projectRoot,
  getWatcherConfig,
} from "../../config";
import { sourceFileFilter } from "../../config/config";
import path from "node:path";
import YAML from "yaml";
import { markInternalWrite } from "../scheduling";
import { getDocName, getDirectDependencies } from ".";
import {
  getRelPath,
  getDocRelativePath,
  repExt,
  toPosixPath,
  getAbsPath,
  resInRoot,
} from "../paths";
import { readFile, updateFile } from "../fileSystem";
import { mdLink } from "../markdown";
import { isPathInSubtree } from "../indexing";
import { YAML_HEADER_OPTIONS } from "../markdown/blocks/yamlHeader";

interface WhereUsedIndex {
  programs: WeakRef<object>[];
  filter: string;
  sourceOrder: Map<string, number>;
  reExports: Map<string, Set<string>>;
  imports: Map<string, Set<string>>;
}

let whereUsedIndex: WhereUsedIndex | undefined;

/**
 * Refreshes the where-used property of an existing source document when enabled.
 * @param targetPath The source file path.
 * @returns A promise that resolves after any necessary update.
 * @environment Needs review. Observed imports: `../../config`, `../paths`, `../fileSystem`, `yaml`, `../markdown/blocks/yamlHeader`, `../scheduling`.
 */
export async function refreshWhereUsedField(targetPath: string): Promise<void> {
  if (!INCLUDE_WHERE_USED) return;

  const docPath = getDocRelativePath(targetPath);
  const markdownPath = await resInRoot(
    docRoot,
    repExt(docPath, ".md"),
  );

  let existingContent: string;
  try {
    existingContent = await readFile(markdownPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return;
    throw error;
  }

  const frontMatterMatch = FRONT_MATTER_REGEX.exec(existingContent);
  if (!frontMatterMatch?.[1]) return;

  const parsed: unknown = YAML.parse(frontMatterMatch[1]);
  if (!parsed || typeof parsed !== "object") return;

  const docProps = parsed as Record<string, unknown>;
  const updatedWhereUsed = getWhereUsed(targetPath);

  if (JSON.stringify(docProps.whereUsed) === JSON.stringify(updatedWhereUsed)) {
    return;
  }

  docProps.whereUsed = updatedWhereUsed;
  const updatedFrontMatter = `---\n${YAML.stringify(docProps, YAML_HEADER_OPTIONS)}---`;
  const updatedContent =
    updatedFrontMatter + existingContent.slice(frontMatterMatch[0].length);

  markInternalWrite(markdownPath);
  await updateFile(docRoot, docPath, ".md", updatedContent);
}

/**
 * Updates dependency tracking and refreshes where-used entries for changed dependencies.
 * @param targetPath The source file path.
 * @returns A promise that resolves after dependent documents are refreshed.
 * @environment Needs review. Observed imports: `../../config`, `.`.
 */
export async function syncDependentWhereUsed(
  targetPath: string,
): Promise<void> {
  const previousDeps = directImportsByFile.get(targetPath) ?? new Set<string>();
  const currentDeps = getDirectDependencies(targetPath);
  directImportsByFile.set(targetPath, currentDeps);

  const changedDeps = new Set<string>();
  for (const dep of previousDeps) {
    if (!currentDeps.has(dep)) changedDeps.add(dep);
  }
  for (const dep of currentDeps) {
    if (!previousDeps.has(dep)) changedDeps.add(dep);
  }

  for (const depPath of changedDeps) {
    await refreshWhereUsedField(depPath);
  }
}

/**
 * Remaps tracked imports after a source path or subtree is renamed.
 * @param oldPath The previous source path.
 * @param newPath The new source path.
 * @returns The dependency paths whose where-used entries may have changed.
 * @environment Needs review. Observed imports: `../indexing`, `../../config`.
 */
export function remapDirectImportsSubtree(
  oldPath: string,
  newPath: string,
): Set<string> {
  const remapPath = (filePath: string): string =>
    isPathInSubtree(filePath, oldPath)
      ? newPath + filePath.slice(oldPath.length)
      : filePath;
  const remappedEntries = new Map<string, Set<string>>();

  for (const [sourcePath, dependencies] of directImportsByFile) {
    const remappedSource = remapPath(sourcePath);
    const remappedDependencies =
      remappedEntries.get(remappedSource) ?? new Set<string>();

    for (const dependency of dependencies) {
      remappedDependencies.add(remapPath(dependency));
    }

    remappedEntries.set(remappedSource, remappedDependencies);
  }

  const affectedDependencies = collectAffectedDependencies(
    directImportsByFile,
    remapPath,
  );

  directImportsByFile.clear();
  for (const [sourcePath, dependencies] of remappedEntries) {
    directImportsByFile.set(sourcePath, dependencies);
  }

  return affectedDependencies;
}

/**
 * Finds dependencies affected by remapping source or dependency paths.
 * @param previousEntries The tracked imports before remapping.
 * @param remapPath Maps an old path to its new path.
 * @returns The remapped dependency paths requiring refresh.
 */
function collectAffectedDependencies(
  previousEntries: Map<string, Set<string>>,
  remapPath: (filePath: string) => string,
): Set<string> {
  const affectedDependencies = new Set<string>();

  for (const [sourcePath, dependencies] of previousEntries) {
    const remappedSource = remapPath(sourcePath);

    for (const dependency of dependencies) {
      const remappedDependency = remapPath(dependency);

      if (remappedSource !== sourcePath || remappedDependency !== dependency) {
        affectedDependencies.add(remappedDependency);
      }
    }
  }

  return affectedDependencies;
}

/**
 * Finds documentation links for consumers of a source file and its re-export chain.
 * @param targetPath The source file path.
 * @returns Links to included consumer documents, excluding test files.
 * @environment Needs review. Observed imports: `../paths`, `../../config`, `../markdown`, `.`.
 */
export function getWhereUsed(targetPath: string): string[] {
  const targetAbsolutePath = getAbsPath(projectRoot, targetPath);
  const config = getWatcherConfig();
  const projects = getSourceProjects();
  const programs = projects.map(
    (project) => project.getProgram().compilerObject,
  );
  const filter = JSON.stringify([
    projectRoot,
    config.projectRoot,
    config.ignoredDirectories,
    config.ignoredFiles,
    config.ignoreFileExtensions,
    config.ignoreFileExtensionsConfigured,
  ]);
  if (
    !whereUsedIndex ||
    whereUsedIndex.filter !== filter ||
    whereUsedIndex.programs.length !== programs.length ||
    programs.some(
      (program, index) => program !== whereUsedIndex?.programs[index].deref(),
    )
  ) {
    whereUsedIndex = buildWhereUsedIndex(projects, programs, filter);
  }
  const { sourceOrder, reExports, imports } = whereUsedIndex;
  const reExportChain = new Set([targetAbsolutePath]);
  const pending = [targetAbsolutePath];
  for (let index = 0; index < pending.length; index++) {
    for (const exporter of reExports.get(pending[index]) ?? []) {
      if (reExportChain.has(exporter)) continue;
      reExportChain.add(exporter);
      pending.push(exporter);
    }
  }

  const consumers = new Set<string>();
  for (const dependency of reExportChain) {
    for (const importer of imports.get(dependency) ?? []) {
      if (!reExportChain.has(importer)) consumers.add(importer);
    }
  }

  const linksByPath = new Map<string, string>();
  const orderedConsumers = [...consumers];
  orderedConsumers.sort(
    (a, b) => (sourceOrder.get(a) ?? 0) - (sourceOrder.get(b) ?? 0),
  );
  for (const sourcePath of orderedConsumers) {
    const sourceRelativePath = getRelPath(projectRoot, sourcePath);
    const relativeMarkdownPath = toPosixPath(
      repExt(getDocRelativePath(sourceRelativePath), ".md"),
    );
    const markdownPath = getAbsPath(docRoot, relativeMarkdownPath);

    linksByPath.set(
      relativeMarkdownPath,
      mdLink(getDocName(markdownPath), relativeMarkdownPath),
    );
  }

  return [...linksByPath.values()];
}

function buildWhereUsedIndex(
  projects: ReturnType<typeof getSourceProjects>,
  programs: object[],
  filter: string,
): WhereUsedIndex {
  const isIncludedSourceFile = sourceFileFilter(getWatcherConfig());
  const reExports = new Map<string, Set<string>>();
  const imports = new Map<string, Set<string>>();
  const sourceOrder = new Map<string, number>();
  const seenProjects = new Set<object>();
  for (const project of projects) {
    if (seenProjects.has(project)) continue;
    seenProjects.add(project);
    for (const sourceFile of project.getSourceFiles()) {
      const sourcePath = sourceFile.getFilePath();
      const segments = path.relative(projectRoot, sourcePath).split(path.sep);
      if (
        !isIncludedSourceFile(sourcePath) ||
        segments
          .slice(0, -1)
          .some((segment) =>
            ["test", "tests", "__tests__"].includes(segment.toLowerCase()),
          ) ||
        /\.(?:test|spec)\.[cm]?[jt]sx?$/i.test(path.basename(sourcePath))
      ) continue;
      if (!sourceOrder.has(sourcePath))
        sourceOrder.set(sourcePath, sourceOrder.size);
      for (const [declarations, reverse] of [
        [sourceFile.getExportDeclarations(), reExports],
        [sourceFile.getImportDeclarations(), imports],
      ] as const) {
        for (const declaration of declarations) {
          const dependency = declaration
            .getModuleSpecifierSourceFile()
            ?.getFilePath();
          if (!dependency) continue;
          const dependents = reverse.get(dependency) ?? new Set<string>();
          dependents.add(sourcePath);
          reverse.set(dependency, dependents);
        }
      }
    }
  }

  return {
    programs: programs.map((program) => new WeakRef(program)),
    filter,
    sourceOrder,
    reExports,
    imports,
  };
}
