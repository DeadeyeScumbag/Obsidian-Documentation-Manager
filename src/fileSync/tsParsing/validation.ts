import { Symbol as TsSymbol } from "ts-morph";

/**
 * Checks whether a symbol has a declaration in a given file.
 * @param symbol The symbol to inspect.
 * @param filePath The source file path to match.
 * @returns Whether a declaration belongs to the file.
 * @environment node
 */
export function isDeclaredInFile(symbol: TsSymbol, filePath: string): boolean {
  return symbol
    .getDeclarations()
    .some((decl) => decl.getSourceFile().getFilePath() === filePath);
}
