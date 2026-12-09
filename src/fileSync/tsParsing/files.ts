import { SourceFile } from "ts-morph";
import { isAbsolute } from "node:path";
import {
  getSourceProjects,
  INCLUDE_NON_EXPORTED_FUNCTIONS,
  projectRoot,
  srcRoots,
} from "../../config";
import { getAbsPath, getRelPath, pathSep } from "../paths";
import { FunctionMetaData } from "../../types";
import {
  getArguments,
  getExportedFunctions,
  getFunctionDescription,
  getFunctionNotes,
  getUsageExample,
  formatResolvedType,
} from ".";

/**
 * Loads and refreshes a source file from its configured source project.
 * @param targetPath The absolute or project-relative source path.
 * @returns The source file, or undefined if it is unavailable.
 */
export function getSourceFile(targetPath: string): SourceFile | undefined {
  const absolutePath = getAbsPath(projectRoot, targetPath);
  const rootIndex = srcRoots.findIndex((root) => {
    const relativePath = getRelPath(root, absolutePath);

    return (
      relativePath === "" ||
      (!relativePath.startsWith(`..${pathSep}`) &&
        relativePath !== ".." &&
        !isAbsolute(relativePath))
    );
  });

  const projects = getSourceProjects();
  const project = rootIndex === -1 ? undefined : projects[rootIndex];

  if (!project) return undefined;

  const sourceFile =
    project.getSourceFile(absolutePath) ??
    project.addSourceFileAtPathIfExists(absolutePath);

  sourceFile?.refreshFromFileSystemSync();
  return sourceFile;
}

/**
 * Extracts function metadata from a source file.
 * @param targetPath The source file path.
 * @returns The function metadata, or undefined if the file is unavailable.
 */
export function parseFile(targetPath: string): FunctionMetaData[] | undefined {
  const sourceFile = getSourceFile(targetPath);

  return sourceFile
    ? getExportedFunctions(sourceFile, INCLUDE_NON_EXPORTED_FUNCTIONS).map(
        ({ name, node }) => ({
          name,
          arguments: getArguments(node),
          return: formatResolvedType(node.getReturnType(), node),
          description: getFunctionDescription(node),
          example: getUsageExample(name, node),
          notes: getFunctionNotes(node),
        }),
      )
    : undefined;
}
