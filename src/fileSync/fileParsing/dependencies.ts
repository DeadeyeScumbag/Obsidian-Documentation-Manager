import { getSourceProjects, projectRoot } from "../../config";
import { getRelPath, getAbsPath, isAbsolute } from "../paths";

/**
 * Finds resolved imports and re-exports within the project.
 * @param targetPath The source file path.
 * @returns The project-relative dependency paths.
 * @environment Needs review. Observed imports: `../paths`, `../../config`.
 */
export function getDirectDependencies(targetPath: string): Set<string> {
  const absolutePath = getAbsPath(projectRoot, targetPath);
  const sourceFile = getSourceProjects()
    .map((project) => project.getSourceFile(absolutePath))
    .find(Boolean);

  if (!sourceFile) return new Set();

  const dependencies = new Set<string>();
  const declarations = [
    ...sourceFile.getImportDeclarations(),
    ...sourceFile.getExportDeclarations(),
  ];

  for (const declaration of declarations) {
    const resolvedFile = declaration.getModuleSpecifierSourceFile();
    if (!resolvedFile) continue;

    const depAbsolutePath = resolvedFile.getFilePath();
    const depRelativePath = getRelPath(projectRoot, depAbsolutePath);

    if (
      depRelativePath &&
      !depRelativePath.startsWith("..") &&
      !isAbsolute(depRelativePath)
    ) {
      dependencies.add(depRelativePath);
    }
  }

  return dependencies;
}
