import {
  DEFAULT_DOC_PROPS,
  directImportsByFile,
  docRoot,
  FRONT_MATTER_REGEX,
  INCLUDE_WHERE_USED,
  getSourceProjects,
  projectRoot,
  ROOT_PLATFORMS,
} from "@Config";
import YAML from "yaml";
import { markInternalWrite } from "@Scheduling";
import { getDocumentName, getDirectDependencies } from "@FileParsing";
import { DocProps } from "@Types";
import { getRelPath, repExt, toPosixPath, getAbsPath, resInRoot } from "@Paths";
import { readFile, updateFile } from "@FileSystem";
import { mdLink, normalizePlatform } from "@Markdown";

export async function refreshWhereUsedField(targetPath: string): Promise<void> {
  if (!INCLUDE_WHERE_USED) return;

  const markdownPath = await resInRoot(docRoot, repExt(targetPath, ".md"));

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
  const updatedFrontMatter = `---\n${YAML.stringify(docProps)}---`;
  const updatedContent =
    updatedFrontMatter + existingContent.slice(frontMatterMatch[0].length);

  markInternalWrite(markdownPath);
  await updateFile(docRoot, targetPath, ".md", updatedContent);
}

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

export function getWhereUsed(targetPath: string): string[] {
  const targetAbsolutePath = getAbsPath(projectRoot, targetPath);
  const sourceFiles = getSourceProjects().flatMap((project) =>
    project.getSourceFiles(),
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

    const markdownPath = repExt(sourcePath, ".md");
    const relativeMarkdownPath = toPosixPath(getRelPath(docRoot, markdownPath));

    linksByPath.set(
      relativeMarkdownPath,
      mdLink(getDocumentName(markdownPath), relativeMarkdownPath),
    );
  }

  return [...linksByPath.values()];
}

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
