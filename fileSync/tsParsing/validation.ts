import { Symbol as TsSymbol } from "ts-morph";

export function isDeclaredInFile(symbol: TsSymbol, filePath: string): boolean {
  return symbol
    .getDeclarations()
    .some((decl) => decl.getSourceFile().getFilePath() === filePath);
}
