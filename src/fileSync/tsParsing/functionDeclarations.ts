import { Node, SyntaxKind } from "ts-morph";
import type {
  BindingName,
  JSDoc,
  JSDocParameterTag,
  SourceFile,
} from "ts-morph";
import type { ExtractedFunctionNode } from "../../types";

/**
 *
 * @param node
 * @returns
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getFunctionJsDocDeclaration(node: ExtractedFunctionNode) {
  const variable = node.getParentIfKind(SyntaxKind.VariableDeclaration);
  const statement = variable?.getVariableStatement();
  return Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)
    ? node
    : (node.getParentIfKind(SyntaxKind.PropertyDeclaration) ??
        (statement?.getDeclarations().length === 1 ? statement : variable));
}

/**
 * Get the JSDoc blocks attached to a function.
 * @param node The function to inspect.
 * @returns The attached JSDoc blocks.
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getFunctionJsDocs(node: ExtractedFunctionNode) {
  if (Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)) {
    return node.getJsDocs();
  }
  const property = node.getParentIfKind(SyntaxKind.PropertyDeclaration);
  if (property) return property.getJsDocs();
  const variable = node.getParentIfKind(SyntaxKind.VariableDeclaration);
  const statement = variable?.getVariableStatement();
  if (!variable || !statement) return [];
  if (statement.getDeclarations().length === 1) return statement.getJsDocs();
  const docs = variable.getChildrenOfKind(SyntaxKind.JSDoc);
  return statement.getDeclarations()[0] === variable
    ? [...statement.getJsDocs(), ...docs]
    : docs;
}

/**
 * Get a parameter tag's full name, including bracketed property paths.
 * @param tag The JSDoc parameter tag.
 * @returns The parameter name.
 * @environment
 */
export function getJsDocParameterName(tag: JSDocParameterTag): string {
  // TypeScript's JSDoc parser truncates bracketed property paths.
  const text = tag
    .getSourceFile()
    .getFullText()
    .slice(tag.getNameNode().getStart());
  return (
    text.match(
      /^[\p{ID_Start}_$][\p{ID_Continue}$]*(?:(?:\.[\p{ID_Start}_$][\p{ID_Continue}$]*)|(?:\[(?:\d+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\]))*/u,
    )?.[0] ?? tag.getName()
  );
}

/**
 * Get the JSDoc parameter names for a function, including destructured paths.
 * @param node The function to inspect.
 * @param docs Existing JSDoc blocks used to resolve destructured names.
 * @returns The expected parameter names.
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getFunctionParameterNames(
  node: ExtractedFunctionNode,
  docs: JSDoc[],
): string[] {
  const documented = docs
    .flatMap((doc) => doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag))
    .map(getJsDocParameterName);
  const parameters = node
    .getParameters()
    .filter((parameter) => parameter.getName() !== "this");
  const reservedNames = new Set(
    parameters
      .filter((parameter) => Node.isIdentifier(parameter.getNameNode()))
      .map((parameter) => parameter.getName()),
  );
  const names: string[] = [];

  const visit = (binding: BindingName, name: string) => {
    names.push(name);
    if (Node.isIdentifier(binding)) return;
    for (const [index, element] of binding.getElements().entries()) {
      if (!Node.isBindingElement(element)) continue;
      if (Node.isObjectBindingPattern(binding) && element.getDotDotDotToken())
        continue;
      let property = element.getPropertyNameNode() ?? element.getNameNode();
      if (Node.isComputedPropertyName(property)) {
        const expression = property.getExpression();
        if (
          !Node.isStringLiteral(expression) &&
          !Node.isNumericLiteral(expression)
        )
          continue;
        property = expression;
      }
      const key =
        Node.isStringLiteral(property) || Node.isNumericLiteral(property)
          ? property.getLiteralValue().toString()
          : property.getText();
      const childName = Node.isArrayBindingPattern(binding)
        ? `${name}[${index}]`
        : /^[A-Za-z_$][\w$]*$/.test(key)
          ? `${name}.${key}`
          : `${name}[${JSON.stringify(key)}]`;
      visit(element.getNameNode(), childName);
    }
  };

  const roots = documented.flatMap(
    (name) => name.match(/^[\p{ID_Start}_$][\p{ID_Continue}$]*/u)?.[0] ?? [],
  );
  for (const [index, parameter] of parameters.entries()) {
    const binding = parameter.getNameNode();
    let name = parameter.getName();
    if (!Node.isIdentifier(binding)) {
      const existing = roots.find((root) => !reservedNames.has(root));
      name = existing ?? `param${index + 1}`;
      while (reservedNames.has(name)) name += "_";
      reservedNames.add(name);
    }
    visit(binding, name);
  }
  return names;
}

/**
 * Collects function declarations, function-valued variables, and class members.
 * @param sourceFile The source file to inspect.
 * @param includeNonExported Whether to include non-exported functions and members.
 * @returns The names and nodes of the selected functions.
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getExportedFunctions(
  sourceFile: SourceFile,
  includeNonExported = false,
): Array<{ name: string; node: ExtractedFunctionNode }> {
  const namedFunctions = sourceFile
    .getFunctions()
    .filter((fn) => includeNonExported || fn.isExported())
    .map((fn) => ({ name: fn.getName() ?? "anonymous", node: fn }));

  const variableFunctions = sourceFile
    .getVariableDeclarations()
    .filter((decl) => includeNonExported || decl.isExported())
    .flatMap((decl) => {
      const initializer = decl.getInitializer();
      const fnNode =
        initializer?.asKind(SyntaxKind.ArrowFunction) ??
        initializer?.asKind(SyntaxKind.FunctionExpression);

      return fnNode ? [{ name: decl.getName(), node: fnNode }] : [];
    });

  const methods = sourceFile.getClasses().flatMap((classNode) => {
    if (!includeNonExported && !classNode.isExported()) return [];
    const className = classNode.getName() ?? "anonymous";
    return [...classNode.getMethods(), ...classNode.getProperties()].flatMap(
      (member) => {
        if (
          !includeNonExported &&
          (member.getScope() !== "public" || member.getName().startsWith("#"))
        )
          return [];
        const node = Node.isMethodDeclaration(member)
          ? member
          : (member.getInitializerIfKind(SyntaxKind.ArrowFunction) ??
            member.getInitializerIfKind(SyntaxKind.FunctionExpression));
        return node ? [{ name: `${className}.${member.getName()}`, node }] : [];
      },
    );
  });

  return [...namedFunctions, ...variableFunctions, ...methods];
}

/**
 *
 * @param sourceFile
 * @param functionName
 * @param sourceOffset
 * @returns
 * @environment
 */
export function getFunctionAtOffset(
  sourceFile: SourceFile,
  functionName: string,
  sourceOffset: number,
): ExtractedFunctionNode | undefined {
  const matches = getExportedFunctions(sourceFile, true).filter(
    ({ name, node }) =>
      name === functionName && node.getStart() === sourceOffset,
  );
  return matches.length === 1 ? matches[0].node : undefined;
}
