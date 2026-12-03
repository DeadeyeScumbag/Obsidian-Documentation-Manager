import {
  Symbol as TsSymbol,
  Node,
  ParameterDeclaration,
  PropertySignature,
  SyntaxKind,
} from "ts-morph";
import { PropDefinition } from "@Types";
import { formatResolvedType, normalizeTypeText } from "@TsParsing";

export function extractJsDocDescription(signature?: PropertySignature): string {
  return (
    signature
      ?.getJsDocs()
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join(" ") ?? ""
  );
}

export function extractParamJsDoc(param: ParameterDeclaration): string {
  return (param.getSymbol()?.getJsDocTags() ?? [])
    .filter((tag) => tag.getName() === "param")
    .map((tag) => tag.getText())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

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
