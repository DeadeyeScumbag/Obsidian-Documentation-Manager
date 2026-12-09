import { Node, ParameterDeclaration, SyntaxKind, Type } from "ts-morph";
import {
  ArgDefinition,
  ExtractedArgs,
  ExtractedFunctionNode,
  ExtractedProps,
} from "../../types";
import {
  isDeclaredInFile,
  extractExternalIntersection,
  formatResolvedType,
  extractParamJsDoc,
  extractPropDefinition,
} from ".";
import { getFunctionJsDocs } from "./functionDeclarations";

export { getExportedFunctions } from "./functionDeclarations";

/**
 * Extracts positional arguments and object properties from a function.
 * @param fn The function to inspect.
 * @returns The extracted argument definitions.
 */
export function getArguments(fn: ExtractedFunctionNode): ExtractedArgs[] {
  return fn.getParameters().map((param) => {
    const type = param.getType();

    if (param.getNameNode().getKind() === SyntaxKind.ObjectBindingPattern) {
      return extractDestructuredParam(param, type);
    }

    if (type.isObject() || type.isIntersection() || type.isUnion()) {
      const props = extractDestructuredParam(param, type);
      if (props.properties.length) return props;
    }

    return extractPositionalParam(param, type);
  });
}

/**
 * Gets the description from the last JSDoc block attached to a function.
 * @param fn The function to inspect.
 * @returns The description, or an empty string if none exists.
 */
export function getFunctionDescription(fn: ExtractedFunctionNode): string {
  return getFunctionJsDocs(fn).at(-1)?.getDescription().trim() ?? "";
}

/**
 * Collects descriptions from JSDoc blocks inside a function body.
 * @param fn The function to inspect.
 * @returns The normalized, nonempty notes.
 */
export function getFunctionNotes(fn: ExtractedFunctionNode): string[] {
  return (
    fn
      .getBody()
      ?.getDescendantsOfKind(SyntaxKind.JSDoc)
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter(Boolean) ?? []
  );
}

/**
 * Constructs a call example from a function's parameters and enclosing class.
 * @param name The function name to use for non-method calls.
 * @param fn The function to inspect.
 * @returns A call expression with placeholder argument names.
 */
export function getUsageExample(
  name: string,
  fn: ExtractedFunctionNode,
): string {
  const args = fn
    .getParameters()
    .filter((param) => param.getName() !== "this")
    .map((param, index) => {
      const nameNode = param.getNameNode();
      const name = Node.isIdentifier(nameNode)
        ? nameNode.getText()
        : `arg${index + 1}`;
      return `${param.isRestParameter() ? "..." : ""}${name}`;
    });

  const member = Node.isMethodDeclaration(fn)
    ? fn
    : fn.getParentIfKind(SyntaxKind.PropertyDeclaration);
  const classNode = member?.getParent();
  if (member && classNode && Node.isClassDeclaration(classNode)) {
    const receiver = member.isStatic()
      ? (classNode.getName() ?? "anonymous")
      : "instance";
    const memberName = member.getName();
    return `${receiver}${memberName.startsWith("[") ? "" : "."}${memberName}(${args.join(", ")});`;
  }
  return `${name}(${args.join(", ")});`;
}

/**
 * Extracts local properties and external intersections from an object parameter.
 * @param param The parameter declaration.
 * @param type The resolved parameter type.
 * @returns The extracted parameter properties and type information.
 */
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

/**
 * Extracts a positional parameter's type, default, and description.
 * @param param The parameter declaration.
 * @param type The resolved parameter type.
 * @returns The argument definition.
 */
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
