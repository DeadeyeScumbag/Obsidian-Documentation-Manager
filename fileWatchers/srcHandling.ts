import path from "node:path";
import {
  SyntaxKind,
  type Node,
  type ParameterDeclaration,
  type PropertySignature,
  type SourceFile,
  type Symbol as TsSymbol,
  type Type,
} from "ts-morph";
import {
  ArgDefinition,
  ExtractedArgs,
  ExtractedFunctionNode,
  ExtractedProps,
  FunctionMetaData,
  PropDefinition,
  PropsTable,
  TableRow,
  TagList,
} from "./watcher.types";
import { propToTableRow } from "./stringHandling";
import {
  getSourceProjects,
  projectRoot,
  srcRoots,
  TYPE_FORMAT_FLAGS,
} from "./constants";

function formatResolvedType(type: Type, node: Node): string {
  return type.getText(node, TYPE_FORMAT_FLAGS);
}

function normalizeTypeText(text: string): string {
  return text.replace(/\s*\|\s*/g, " | ").trim();
}

function getSourceFile(targetPath: string): SourceFile | undefined {
  const absolutePath = path.resolve(projectRoot, targetPath);
  const rootIndex = srcRoots.findIndex((root) => {
    const relativePath = path.relative(root, absolutePath);

    return (
      relativePath === "" ||
      (!relativePath.startsWith(`..${path.sep}`) &&
        relativePath !== ".." &&
        !path.isAbsolute(relativePath))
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

function getExportedFunctions(
  sourceFile: SourceFile,
): Array<{ name: string; node: ExtractedFunctionNode }> {
  const namedFunctions = sourceFile
    .getFunctions()
    .filter((fn) => fn.isExported())
    .map((fn) => ({ name: fn.getName() ?? "anonymous", node: fn }));

  const variableFunctions = sourceFile
    .getVariableDeclarations()
    .filter((decl) => decl.getVariableStatement()?.isExported())
    .flatMap((decl) => {
      const initializer = decl.getInitializer();
      const fnNode =
        initializer?.asKind(SyntaxKind.ArrowFunction) ??
        initializer?.asKind(SyntaxKind.FunctionExpression);

      return fnNode ? [{ name: decl.getName(), node: fnNode }] : [];
    });

  return [...namedFunctions, ...variableFunctions];
}

function isDeclaredInFile(symbol: TsSymbol, filePath: string): boolean {
  return symbol
    .getDeclarations()
    .some((decl) => decl.getSourceFile().getFilePath() === filePath);
}

function extractExternalIntersection(
  type: Type,
  param: ParameterDeclaration,
  currentFilePath: string,
): string | undefined {
  if (!type.isIntersection()) return undefined;

  const externalTypes = type
    .getIntersectionTypes()
    .filter((part) => {
      const declarations =
        part.getAliasSymbol()?.getDeclarations() ??
        part.getSymbol()?.getDeclarations() ??
        [];

      return (
        declarations.length > 0 &&
        declarations.every(
          (decl) => decl.getSourceFile().getFilePath() !== currentFilePath,
        )
      );
    })
    .map((part) => formatResolvedType(part, param));

  return externalTypes.length ? externalTypes.join(" & ") : undefined;
}

function extractJsDocDescription(signature?: PropertySignature): string {
  return (
    signature
      ?.getJsDocs()
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join(" ") ?? ""
  );
}

function extractPropDefinition(
  property: TsSymbol,
  fallbackNode: Node,
): PropDefinition {
  const declaration = property.getValueDeclaration();
  const contextNode = declaration ?? fallbackNode;
  const propertyType = property.getTypeAtLocation(contextNode);
  const signature = declaration?.asKind(SyntaxKind.PropertySignature);
  const explicitType = normalizeTypeText(
    signature?.getTypeNode()?.getText() ?? "",
  );

  return {
    propName: property.getName(),
    propType: explicitType || formatResolvedType(propertyType, contextNode),
    required: !property.isOptional(),
    default: "-",
    description: extractJsDocDescription(signature),
  };
}

function extractDestructuredParam(
  param: ParameterDeclaration,
  type: Type,
): ExtractedProps {
  const currentFilePath = param.getSourceFile().getFilePath();
  const localProperties = type
    .getProperties()
    .filter((property) => isDeclaredInFile(property, currentFilePath));

  return {
    argumentType:
      param.getTypeNode()?.getText() ?? formatResolvedType(type, param),
    extends: extractExternalIntersection(type, param, currentFilePath),
    properties: localProperties.map((property) =>
      extractPropDefinition(property, param),
    ),
  };
}

function extractParamJsDoc(param: ParameterDeclaration): string {
  return (param.getSymbol()?.getJsDocTags() ?? [])
    .filter((tag) => tag.getName() === "param")
    .map((tag) => tag.getText())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractPositionalParam(
  param: ParameterDeclaration,
  type: Type,
): ArgDefinition {
  return {
    name: param.getName(),
    type: formatResolvedType(type, param),
    required: !param.isOptional() && !param.isRestParameter(),
    default: param.getInitializer()?.getText() ?? "-",
    description: extractParamJsDoc(param),
  };
}

function getArguments(fn: ExtractedFunctionNode): ExtractedArgs[] {
  return fn.getParameters().map((param) => {
    const type = param.getType();

    return param.getNameNode().getKind() === SyntaxKind.ObjectBindingPattern
      ? extractDestructuredParam(param, type)
      : extractPositionalParam(param, type);
  });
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

export function metaToPropTable(meta: FunctionMetaData): PropsTable {
  const rows = meta.arguments.flatMap((arg): TableRow[] =>
    "properties" in arg
      ? arg.properties.map(propToTableRow)
      : [
          propToTableRow({
            propName: arg.name,
            propType: arg.type,
            required: arg.required,
            default: arg.default,
            description: arg.description,
          }),
        ],
  );
  const singleArg = meta.arguments.length === 1 ? meta.arguments[0] : undefined;

  return {
    table: { id: "propsTable", content: rows },
    extends:
      singleArg && "extends" in singleArg ? singleArg.extends : undefined,
    returns: meta.return,
  };
}

export function extractTagBlock(source: string): string | null {
  return source.match(/^(?:\uFEFF)?[ \t]*\/\*[\s\S]*?\*\//)?.[0] ?? null;
}

export function extractTags(commentBlock: string): TagList {
  const results: TagList = new Map();

  for (const line of commentBlock.split(/\r?\n/).slice(1, -1)) {
    const cleanedLine = line.replace(/^\s*\*\s?@?/, "");
    const separatorIndex = cleanedLine.indexOf(":");
    if (separatorIndex === -1) continue;

    results.set(
      cleanedLine.slice(0, separatorIndex).trim(),
      cleanedLine.slice(separatorIndex + 1).trim(),
    );
  }

  return results;
}
