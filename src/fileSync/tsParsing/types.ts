import { Node, ParameterDeclaration, Type } from "ts-morph";
import { TYPE_FORMAT_FLAGS } from ".";

/**
 * Formats a resolved TypeScript type in the context of a node.
 * @param type The type to format.
 * @param node The context for resolving type names.
 * @returns The formatted type text.
 */
export function formatResolvedType(type: Type, node: Node): string {
  return type.getText(node, TYPE_FORMAT_FLAGS);
}

/**
 * Extracts intersection members declared outside the current file.
 * @param type The type to inspect.
 * @param param The parameter used as the formatting context.
 * @param currentFilePath The current source file path.
 * @returns The external members joined as an intersection, or undefined if none exist.
 */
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

/**
 * Normalizes spacing around union separators.
 * @param text The type text to normalize.
 * @returns The trimmed type text with consistent union spacing.
 */
export function normalizeTypeText(text: string): string {
  return text.replace(/\s*\|\s*/g, " | ").trim();
}
