import { ParameterDeclaration, SourceFile, SyntaxKind, Type } from "ts-morph";
import {
  ArgDefinition,
  ExtractedArgs,
  ExtractedFunctionNode,
  ExtractedProps,
} from "@Types";
import {
  isDeclaredInFile,
  extractExternalIntersection,
  formatResolvedType,
  extractParamJsDoc,
  extractPropDefinition,
} from "@TsParsing";

export function getExportedFunctions(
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

export function getArguments(fn: ExtractedFunctionNode): ExtractedArgs[] {
  return fn.getParameters().map((param) => {
    const type = param.getType();

    return param.getNameNode().getKind() === SyntaxKind.ObjectBindingPattern
      ? extractDestructuredParam(param, type)
      : extractPositionalParam(param, type);
  });
}

export function extractDestructuredParam(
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

export function extractPositionalParam(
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
