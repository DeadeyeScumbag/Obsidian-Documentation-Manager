import { Node, SyntaxKind } from "ts-morph";
import type {
  BindingName,
  JSDoc,
  JSDocParameterTag,
  SourceFile,
} from "ts-morph";
import type { ExtractedFunctionNode } from "../../types";

/**
 * Gets the declaration node that contains the JSDoc for a function.
 * @param node The function node to inspect.
 * @returns The declaration node that contains the JSDoc for the function.
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getFuncJsDocDeclaration(node: ExtractedFunctionNode) {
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
export function getFuncJsDocs(node: ExtractedFunctionNode) {
  if (Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)) {
    return node.getJsDocs();
  }
  const prop = node.getParentIfKind(SyntaxKind.PropertyDeclaration);
  if (prop) return prop.getJsDocs();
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
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getJsDocParamName(tag: JSDocParameterTag): string {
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
export function getFuncParamNames(
  node: ExtractedFunctionNode,
  docs: JSDoc[],
): string[] {
  const documented = docs
    .flatMap((doc) => doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag))
    .map(getJsDocParamName);
  const params = node
    .getParameters()
    .filter((parameter) => parameter.getName() !== "this");
  const reservedNames = new Set(
    params
      .filter((parameter) => Node.isIdentifier(parameter.getNameNode()))
      .map((parameter) => parameter.getName()),
  );
  const names: string[] = [];

  const visit = (binding: BindingName, name: string) => {
    names.push(name);
    if (Node.isIdentifier(binding)) return;
    for (const [i, element] of binding.getElements().entries()) {
      if (!Node.isBindingElement(element)) continue;
      if (Node.isObjectBindingPattern(binding) && element.getDotDotDotToken())
        continue;
      let prop = element.getPropertyNameNode() ?? element.getNameNode();
      if (Node.isComputedPropertyName(prop)) {
        const expression = prop.getExpression();
        if (
          !Node.isStringLiteral(expression) &&
          !Node.isNumericLiteral(expression)
        )
          continue;
        prop = expression;
      }
      const key =
        Node.isStringLiteral(prop) || Node.isNumericLiteral(prop)
          ? prop.getLiteralValue().toString()
          : prop.getText();
      const childName = Node.isArrayBindingPattern(binding)
        ? `${name}[${i}]`
        : /^[A-Za-z_$][\w$]*$/.test(key)
          ? `${name}.${key}`
          : `${name}[${JSON.stringify(key)}]`;
      visit(element.getNameNode(), childName);
    }
  };

  const roots = documented.flatMap(
    (name) => name.match(/^[\p{ID_Start}_$][\p{ID_Continue}$]*/u)?.[0] ?? [],
  );
  for (const [i, parameter] of params.entries()) {
    const binding = parameter.getNameNode();
    let name = parameter.getName();
    if (!Node.isIdentifier(binding)) {
      const existing = roots.find((root) => !reservedNames.has(root));
      name = existing ?? `param${i + 1}`;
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
export function getExportedFuncs(
  sourceFile: SourceFile,
  includeNonExported = false,
): Array<{ name: string; node: ExtractedFunctionNode }> {
  const funcs: Array<{ name: string; node: ExtractedFunctionNode }> = [];
  for (const fn of sourceFile.getFunctions()) {
    if (includeNonExported || fn.isExported())
      funcs.push({ name: fn.getName() ?? "anonymous", node: fn });
  }
  for (const decl of sourceFile.getVariableDeclarations()) {
    if (!includeNonExported && !decl.isExported()) continue;
    const initializer = decl.getInitializer();
    const fnNode =
      initializer?.asKind(SyntaxKind.ArrowFunction) ??
      initializer?.asKind(SyntaxKind.FunctionExpression);
    if (fnNode) funcs.push({ name: decl.getName(), node: fnNode });
  }
  for (const classNode of sourceFile.getClasses()) {
    if (!includeNonExported && !classNode.isExported()) continue;
    const className = classNode.getName() ?? "anonymous";
    for (const member of [...classNode.getMethods(), ...classNode.getProperties()]) {
      if (
        !includeNonExported &&
        (member.getScope() !== "public" || member.getName().startsWith("#"))
      )
        continue;
      const node = Node.isMethodDeclaration(member)
        ? member
        : (member.getInitializerIfKind(SyntaxKind.ArrowFunction) ??
          member.getInitializerIfKind(SyntaxKind.FunctionExpression));
      if (node) funcs.push({ name: `${className}.${member.getName()}`, node });
    }
  }
  return funcs;
}

/**
 * Gets the function node at the specified offset within the source file.
 * @param sourceFile The source file to inspect.
 * @param funcName The name of the function to locate.
 * @param sourceOffset The offset within the source file to locate the function at.
 * @returns The function node at the specified offset, or undefined if not found.
 * @environment Needs review. Observed imports: `ts-morph`.
 */
export function getFuncAtOffset(
  sourceFile: SourceFile,
  funcName: string,
  sourceOffset: number,
): ExtractedFunctionNode | undefined {
  const matches = getExportedFuncs(sourceFile, true).filter(
    ({ name, node }) =>
      name === funcName && node.getStart() === sourceOffset,
  );
  return matches.length === 1 ? matches[0].node : undefined;
}
