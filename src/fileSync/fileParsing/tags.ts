import {
  DEFAULT_DOC_PROPS,
  directImportsByFile,
  docRoot,
  FRONT_MATTER_REGEX,
  INCLUDE_WHERE_USED,
  getSourceProjects,
  projectRoot,
  ROOT_PLATFORMS,
  getWatcherConfig,
} from "../../config";
import { sourceFileFilter } from "../../config/config";
import path from "node:path";
import YAML from "yaml";
import { markInternalWrite } from "../scheduling";
import { getDocumentName, getDirectDependencies } from ".";
import { DocProps } from "../../types";
import {
  getRelPath,
  getDocRelativePath,
  repExt,
  toPosixPath,
  getAbsPath,
  resInRoot,
} from "../paths";
import { readFile, updateFile } from "../fileSystem";
import { mdLink, normalizePlatform } from "../markdown";
import { isPathInSubtree } from "../indexing";
import { YAML_HEADER_OPTIONS } from "../markdown/blocks/yamlHeader";

/**
 * Refreshes the where-used property of an existing source document when enabled.
 * @param targetPath The source file path.
 * @returns A promise that resolves after any necessary update.
 */
export async function refreshWhereUsedField(targetPath: string): Promise<void> {
  if (!INCLUDE_WHERE_USED) return;

  const documentationPath = getDocRelativePath(targetPath);
  const markdownPath = await resInRoot(
    docRoot,
    repExt(documentationPath, ".md"),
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
  await updateFile(docRoot, documentationPath, ".md", updatedContent);
}

/**
 * Updates dependency tracking and refreshes where-used entries for changed dependencies.
 * @param targetPath The source file path.
 * @returns A promise that resolves after dependent documents are refreshed.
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
 */
export function getWhereUsed(targetPath: string): string[] {
  const targetAbsolutePath = getAbsPath(projectRoot, targetPath);
  const isIncludedSourceFile = sourceFileFilter(getWatcherConfig());
  const sourceFiles = getSourceProjects().flatMap((project) =>
    project
      .getSourceFiles()
      .filter((sourceFile) => {
        const filePath = sourceFile.getFilePath();
        const segments = path.relative(projectRoot, filePath).split(path.sep);
        return (
          isIncludedSourceFile(filePath) &&
          !segments.slice(0, -1).some((segment) =>
            ["test", "tests", "__tests__"].includes(segment.toLowerCase()),
          ) &&
          !/\.(?:test|spec)\.[cm]?[jt]sx?$/i.test(path.basename(filePath))
        );
      }),
  );
  const reExportChain = new Set([targetAbsolutePath]);

  // Walk backwards through barrels that re-export the target.
  let addedReExport = true;
  while (addedReExport) {
    addedReExport = false;

    for (const sourceFile of sourceFiles) {
      if (reExportChain.has(sourceFile.getFilePath())) continue;

      const reExportsTarget = sourceFile
        .getExportDeclarations()
        .some((declaration) =>
          reExportChain.has(
            declaration.getModuleSpecifierSourceFile()?.getFilePath() ?? "",
          ),
        );

      if (reExportsTarget) {
        reExportChain.add(sourceFile.getFilePath());
        addedReExport = true;
      }
    }
  }

  const linksByPath = new Map<string, string>();

  for (const sourceFile of sourceFiles) {
    const sourcePath = sourceFile.getFilePath();

    // The target and its barrel files aren't consumer documents.
    if (reExportChain.has(sourcePath)) continue;

    const importsTargetOrBarrel = sourceFile
      .getImportDeclarations()
      .some((declaration) =>
        reExportChain.has(
          declaration.getModuleSpecifierSourceFile()?.getFilePath() ?? "",
        ),
      );

    if (!importsTargetOrBarrel) continue;

    const sourceRelativePath = getRelPath(projectRoot, sourcePath);
    const relativeMarkdownPath = toPosixPath(
      repExt(getDocRelativePath(sourceRelativePath), ".md"),
    );
    const markdownPath = getAbsPath(docRoot, relativeMarkdownPath);

    linksByPath.set(
      relativeMarkdownPath,
      mdLink(getDocumentName(markdownPath), relativeMarkdownPath),
    );
  }

  return [...linksByPath.values()];
}

/**
 * Finds the most specific configured platform for a source path.
 * @param targetPath The project-relative source path.
 * @returns The matching platform or the default platform.
 */
export function getDefaultPlatformForPath(
  targetPath: string,
): DocProps["Platforms"] {
  const normalizedPath = toPosixPath(targetPath).replace(/^\/+/, "");

  // Sort longest prefix first so more specific subpaths win (e.g., "mobile/ios" over "mobile").
  const sortedRoots = [...ROOT_PLATFORMS.entries()].sort(
    ([a], [b]) => b.length - a.length,
  );

  for (const [rootPrefix, platform] of sortedRoots) {
    if (
      normalizedPath === rootPrefix ||
      normalizedPath.startsWith(`${rootPrefix}/`)
    ) {
      return normalizePlatform(platform) ?? platform;
    }
  }

  return DEFAULT_DOC_PROPS.Platforms;
}
