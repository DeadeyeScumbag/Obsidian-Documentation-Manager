import { Node, Project, SyntaxKind } from "ts-morph";
import type { Symbol } from "ts-morph";
import type { ExtractedFunctionNode } from "../types";
import {
  getExportedFunctions,
  getFunctionParameterNames,
  getJsDocParameterName,
} from "../fileSync/tsParsing/functionDeclarations";

const project = new Project({
  useInMemoryFileSystem: true,
  compilerOptions: { allowJs: true },
});

export interface JsDocInsertion {
  position: number;
  text: string;
}

function getEnvironmentHint(
  node: ExtractedFunctionNode,
  imports: Map<string, { symbol: Symbol; module: string }>,
): string {
  const modules = new Set<string>();
  const globals = new Set<string>();
  const runtimeGlobals = new Set([
    "window",
    "document",
    "navigator",
    "localStorage",
    "process",
    "Buffer",
    "fetch",
  ]);
  node.getBody()?.forEachDescendant((child) => {
    if (Node.isCallExpression(child)) {
      const expression = child.getExpression();
      const isRequire =
        Node.isIdentifier(expression) &&
        expression.getText() === "require" &&
        !expression
          .getSymbol()
          ?.getDeclarations()
          .some(
            (declaration) =>
              declaration.getSourceFile() === node.getSourceFile(),
          );
      const argument = child.getArguments()[0];
      if (
        (isRequire || expression.getKind() === SyntaxKind.ImportKeyword) &&
        argument &&
        Node.isStringLiteral(argument) &&
        isSafeModuleName(argument.getLiteralValue())
      ) {
        modules.add(argument.getLiteralValue());
      }
    }
    if (!Node.isIdentifier(child)) return;
    const name = child.getText();
    const binding = imports.get(name);
    if (binding && child.getSymbol() === binding.symbol)
      modules.add(binding.module);

    const parent = child.getParent();
    const isRuntimeUse =
      (Node.isPropertyAccessExpression(parent) &&
        parent.getExpression() === child) ||
      (Node.isElementAccessExpression(parent) &&
        parent.getExpression() === child) ||
      (Node.isCallExpression(parent) && parent.getExpression() === child);
    if (
      isRuntimeUse &&
      runtimeGlobals.has(name) &&
      !child
        .getSymbol()
        ?.getDeclarations()
        .some(
          (declaration) => declaration.getSourceFile() === node.getSourceFile(),
        )
    ) {
      globals.add(name);
    }
  });
  const observations = [
    modules.size &&
      `Observed imports: ${[...modules].map((name) => `\`${name}\``).join(", ")}.`,
    globals.size &&
      `Observed runtime references: ${[...globals].map((name) => `\`${name}\``).join(", ")}.`,
  ].filter(Boolean);
  return observations.length ? ` Needs review. ${observations.join(" ")}` : "";
}

function isSafeModuleName(module: string): boolean {
  return /^(?:node:)?(?:@[\w.-]+\/)?[\w.-]+(?:\/[\w./-]+)*$/.test(module);
}

/**
 * Generates the necessary JSDoc insertions for a given TypeScript source file.
 * @param sourceText The source code of the TypeScript file.
 * @param filePath The file path of the TypeScript source file.
 * @param includeNonExported Whether to include non-exported functions. t
 * @returns An array of JSDoc insertions needed for the source file.
 * @environment Needs review. Observed imports: `../fileSync/tsParsing/functionDeclarations`, `ts-morph`.
 */
export function getMissingJsDocInsertions(
  sourceText: string,
  filePath = "source.ts",
  includeNonExported = true,
): JsDocInsertion[] {
  const sourceFile = project.createSourceFile(filePath, sourceText);
  try {
    const lineEnding = sourceText.includes("\r\n") ? "\r\n" : "\n";

    const imports = new Map<string, { symbol: Symbol; module: string }>();
    for (const declaration of sourceFile.getImportDeclarations()) {
      const module = declaration.getModuleSpecifierValue();
      if (declaration.isTypeOnly() || !isSafeModuleName(module)) continue;
      const bindings = [
        declaration.getDefaultImport(),
        declaration.getNamespaceImport(),
        ...declaration
          .getNamedImports()
          .filter((entry) => !entry.isTypeOnly())
          .map((entry) => entry.getAliasNode() ?? entry.getNameNode()),
      ];
      for (const binding of bindings) {
        const symbol = binding?.getSymbol();
        if (binding && symbol)
          imports.set(binding.getText(), { symbol, module });
      }
    }

    const functions = getExportedFunctions(
      sourceFile,
      includeNonExported,
    ).flatMap<ExtractedFunctionNode>(({ node }) =>
      Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)
        ? [...node.getOverloads(), node]
        : [node],
    );
    return functions.flatMap((node) => {
      const variable = node.getParentIfKind(SyntaxKind.VariableDeclaration);
      const statement = variable?.getVariableStatement();
      const declaration =
        Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)
          ? node
          : (node.getParentIfKind(SyntaxKind.PropertyDeclaration) ??
            (statement?.getDeclarations().length === 1 ? statement : variable));
      if (!declaration) return [];
      const docs = declaration.getChildrenOfKind(SyntaxKind.JSDoc);
      if (
        variable &&
        statement?.getDeclarations()[0] === variable &&
        declaration === variable
      ) {
        docs.unshift(...statement.getJsDocs());
      }

      const start = declaration.getStart();
      const lineStart = sourceText.lastIndexOf("\n", start - 1) + 1;
      const prefix = sourceText.slice(lineStart, start);
      const indent = /^\s*$/.test(prefix) ? prefix : "";
      const documented = new Set(
        docs
          .flatMap((doc) =>
            doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag),
          )
          .map(getJsDocParameterName),
      );
      const parameterTags = getFunctionParameterNames(node, docs)
        .filter((name) => !documented.has(name))
        .map((name) => ` * @param ${name}`);
      if (
        !docs.some((doc) =>
          doc
            .getTags()
            .some((tag) => ["return", "returns"].includes(tag.getTagName())),
        )
      ) {
        const returnType = node.getReturnType();
        if (!returnType.isVoid() && !returnType.isNever()) {
          parameterTags.push(" * @returns");
        }
      }
      if (
        !docs.some((doc) =>
          doc
            .getTags()
            .some((tag) => tag.getTagName().toLowerCase() === "environment"),
        )
      ) {
        parameterTags.push(
          ` * @environment${getEnvironmentHint(node, imports)}`,
        );
      }

      const existing = docs.at(-1);
      if (existing) {
        if (!parameterTags.length) return [];
        const end = existing.getEnd() - 2;
        const closingLine = sourceText.lastIndexOf("\n", end - 1) + 1;
        const closingPrefix = sourceText.slice(closingLine, end);
        const ownLine = /^[ \t]*$/.test(closingPrefix);
        const docIndent = sourceText.slice(
          sourceText.lastIndexOf("\n", existing.getStart() - 1) + 1,
          existing.getStart(),
        );
        const indentation = /^[ \t]*$/.test(docIndent) ? docIndent : "";
        return [
          {
            position: ownLine ? closingLine : end,
            text: `${ownLine ? "" : lineEnding}${parameterTags.map((tag) => `${indentation}${tag}`).join(lineEnding)}${lineEnding}${ownLine ? "" : `${indentation} `}`,
          },
        ];
      }

      const comment = [
        `${indent}/**`,
        `${indent} *`,
        ...parameterTags.map((tag) => `${indent}${tag}`),
        `${indent} */`,
      ].join(lineEnding);
      const needsLeadingLineBreak = prefix.trim().length > 0;

      return [
        {
          position: needsLeadingLineBreak ? start : lineStart,
          text: `${needsLeadingLineBreak ? lineEnding : ""}${comment}${lineEnding}`,
        },
      ];
    });
  } finally {
    project.removeSourceFile(sourceFile);
  }
}
