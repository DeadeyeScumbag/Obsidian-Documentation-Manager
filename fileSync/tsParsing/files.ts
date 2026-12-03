import { SourceFile } from "ts-morph";
import { isAbsolute } from "node:path";
import { getSourceProjects, projectRoot, srcRoots } from "@Config";
import { getAbsPath, getRelPath, pathSep } from "@Paths";
import { FunctionMetaData } from "@Types";
import { getArguments, getExportedFunctions, formatResolvedType } from "@TsParsing";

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

export function parseFile(targetPath: string): FunctionMetaData[] | undefined {
  const sourceFile = getSourceFile(targetPath);

  return sourceFile
    ? getExportedFunctions(sourceFile).map(({ name, node }) => ({
        name,
        arguments: getArguments(node),
        return: formatResolvedType(node.getReturnType(), node),
      }))
    : undefined;
}
