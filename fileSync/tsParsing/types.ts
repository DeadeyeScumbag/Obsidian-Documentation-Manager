import { Node, ParameterDeclaration, Type } from "ts-morph";
import { TYPE_FORMAT_FLAGS } from "@TsParsing";

export function formatResolvedType(type: Type, node: Node): string {
  return type.getText(node, TYPE_FORMAT_FLAGS);
}

export function extractExternalIntersection(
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

export function normalizeTypeText(text: string): string {
  return text.replace(/\s*\|\s*/g, " | ").trim();
}
