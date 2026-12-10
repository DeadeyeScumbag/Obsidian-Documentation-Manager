import {
  Symbol as TsSymbol,
  Node,
  ParameterDeclaration,
  PropertySignature,
  SyntaxKind,
  ts,
} from "ts-morph";
import { PropDefinition } from "../../types";
import { formatResolvedType, normalizeTypeText } from ".";

/**
 * Extracts and normalizes JSDoc descriptions from a property signature.
 * @param signature The property signature, if available.
 * @returns The combined description, or an empty string.
 * @environment
 */
export function extractJsDocDescription(signature?: PropertySignature): string {
  return (
    signature
      ?.getJsDocs()
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join(" ") ?? ""
  );
}

/**
 * Extracts the documentation associated with a parameter symbol.
 * @param param The parameter declaration.
 * @returns The normalized description, or an empty string.
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function extractParamJsDoc(param: ParameterDeclaration): string {
  const symbol = param.getSymbol();
  if (!symbol) return "";

  return ts
    .displayPartsToString(
      symbol.compilerSymbol.getDocumentationComment(
        param.getProject().getTypeChecker().compilerObject,
      ),
    )
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Builds a property definition from a TypeScript symbol.
 * @param property The property symbol to inspect.
 * @param fallbackNode The context to use when the symbol has no value declaration.
 * @returns The property definition with its type, requiredness, and description.
 * @environment Needs review. Observed imports: `ts-morph`, `.`.
 */
export function extractPropDefinition(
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
