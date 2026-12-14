import path from "node:path";
import { Node, ParameterDeclaration, SyntaxKind, Type, ts } from "ts-morph";
import {
  ArgDefinition,
  ExtractedArgs,
  ExtractedFunctionNode,
  ExtractedProps,
  FunctionDetails,
} from "../../types";
import {
  isDeclaredInFile,
  extractExternalIntersection,
  formatResolvedType,
  extractParamJsDoc,
  extractPropDefinition,
} from ".";
import { getFuncJsDocs } from "./functionDeclarations";
import { getWrappedExpression } from "./wrappedExpression";

export { getExportedFuncs } from "./functionDeclarations";

/**
 * Extracts positional arguments and object properties from a function.
 * @param fn The function to inspect.
 * @returns The extracted argument definitions.
 * @environment Needs review. Observed imports: `ts-morph`.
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
 * @environment Needs review. Observed imports: `./functionDeclarations`.
 */
export function getFuncDescription(fn: ExtractedFunctionNode): string {
  return getFuncJsDocs(fn).at(-1)?.getDescription().trim() ?? "";
}

function inlineCode(value: string): string {
  let delimiter = "`";
  while (value.includes(delimiter)) delimiter += "`";
  const padding =
    value.startsWith("`") ||
    value.endsWith("`") ||
    (value.startsWith(" ") && value.endsWith(" ") && value.trim())
      ? " "
      : "";
  return `${delimiter}${padding}${value}${padding}${delimiter}`;
}

/**
 * Retrieves information about the function's return type, including whether it is asynchronous and whether it has a meaningful value.
 * @param fn The function to inspect.
 * @returns An object containing information about the function's return type, including whether it is asynchronous (`asyncResult`), whether it has a meaningful value (`hasValue`), and the resolved type of the return value (`valueType`).
 * @environment node
 */
export function getFuncReturnInfo(fn: ExtractedFunctionNode): {
  asyncResult: boolean;
  hasValue: boolean;
  valueType: Type;
} {
  const returnType = fn.getReturnType();
  const awaitedType = returnType.getAwaitedType();
  const then = returnType.getProperty("then");
  const asyncResult =
    fn.isAsync() || !!then?.getTypeAtLocation(fn).getCallSignatures().length;
  const valueType = asyncResult && awaitedType ? awaitedType : returnType;
  const types = valueType.isUnion() ? valueType.getUnionTypes() : [valueType];
  return {
    asyncResult,
    hasValue: !types.every(
      (type) => type.isVoid() || type.isUndefined() || type.isNever(),
    ),
    valueType,
  };
}

/**
 * Collects documented contract details and observations requiring review.
 * @param fn The function to inspect.
 * @returns The function's return, side effect, failure, and environment details.
 * @environment node
 */
export function getFuncDetails(fn: ExtractedFunctionNode): FunctionDetails {
  const tags = getFuncJsDocs(fn).flatMap((doc) => doc.getTags());
  const comments = (...names: string[]) =>
    tags
      .filter((tag) => names.includes(tag.getTagName().toLowerCase()))
      .map((tag) => tag.getCommentText()?.trim())
      .filter((comment): comment is string => !!comment)
      .join("\n\n");
  const calls = new Set<string>();
  const throws = new Set<string>();
  fn.getBody()?.forEachDescendant((node, traversal) => {
    if (
      Node.isFunctionDeclaration(node) ||
      Node.isFunctionExpression(node) ||
      Node.isArrowFunction(node) ||
      Node.isMethodDeclaration(node)
    ) {
      traversal.skip();
      return;
    }
    if (Node.isCallExpression(node)) {
      const expression = node.getExpression();
      if (
        Node.isIdentifier(expression) ||
        Node.isPropertyAccessExpression(expression)
      )
        calls.add(expression.getText());
    }
    if (Node.isThrowStatement(node)) {
      const expression = node.getExpression();
      if (Node.isNewExpression(expression)) {
        const argument = expression.getArguments()[0];
        if (argument && Node.isStringLiteral(argument))
          throws.add(argument.getLiteralValue());
      }
    }
  });
  const observedCalls = [...calls].map(inlineCode).join(", ");
  const observedThrows = [...throws].map(inlineCode).join(", ");
  return {
    returnDetails: comments("returns", "return") || "Needs review.",
    sideEffects:
      comments("sideeffects") ||
      `Needs review.${observedCalls ? ` Observed calls: ${observedCalls}.` : ""}`,
    failureBehavior:
      comments("throws", "exception") ||
      `Needs review.${observedThrows ? ` Observed throw messages: ${observedThrows}.` : ""}`,
    environment: comments("environment") || "Needs review.",
  };
}

/**
 * Collects descriptions from JSDoc blocks inside a function body.
 * @param fn The function to inspect.
 * @returns The normalized, nonempty notes.
 * @environment node
 */
export function getFuncNotes(fn: ExtractedFunctionNode): string[] {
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
 * @environment node
 */
export function getUsageExample(
  name: string,
  fn: ExtractedFunctionNode,
): string {
  const args = fn
    .getParameters()
    .filter((param) => param.getName() !== "this")
    .map((param, i) => {
      const nameNode = param.getNameNode();
      const name = Node.isIdentifier(nameNode)
        ? nameNode.getText()
        : `arg${i + 1}`;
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

function getReturnedJsx(fn: ExtractedFunctionNode): Node[] {
  const body = fn.getBody();
  if (!body) return [];
  const expressions: Node[] = [];
  if (Node.isBlock(body)) {
    body.forEachDescendant((node, traversal) => {
      if (
        Node.isFunctionDeclaration(node) ||
        Node.isFunctionExpression(node) ||
        Node.isArrowFunction(node) ||
        Node.isMethodDeclaration(node)
      ) {
        traversal.skip();
      } else if (Node.isReturnStatement(node)) {
        const expression = node.getExpression();
        if (expression) expressions.push(expression);
        traversal.skip();
      }
    });
  } else {
    expressions.push(body);
  }
  const jsxValues = (node: Node): Node[] => {
    if (
      Node.isJsxElement(node) ||
      Node.isJsxSelfClosingElement(node) ||
      Node.isJsxFragment(node)
    )
      return [node];
    const wrapped = getWrappedExpression(node);
    if (wrapped) return jsxValues(wrapped);
    if (Node.isConditionalExpression(node))
      return [
        ...jsxValues(node.getWhenTrue()),
        ...jsxValues(node.getWhenFalse()),
      ];
    if (
      Node.isBinaryExpression(node) &&
      [
        SyntaxKind.AmpersandAmpersandToken,
        SyntaxKind.BarBarToken,
        SyntaxKind.QuestionQuestionToken,
      ].includes(node.getOperatorToken().getKind())
    )
      return [...jsxValues(node.getLeft()), ...jsxValues(node.getRight())];
    return [];
  };
  return expressions.flatMap(jsxValues);
}

function getComponentStructure(expressions: Node[]): {
  hasJsx: boolean;
  lines: string[];
} {
  let hasJsx = false;
  const visit = (node: Node, depth: number): string[] => {
    if (Node.isJsxElement(node) || Node.isJsxSelfClosingElement(node)) {
      hasJsx = true;
      const tag = Node.isJsxElement(node)
        ? node.getOpeningElement().getTagNameNode().getText()
        : node.getTagNameNode().getText();
      const component = /^[A-Z_$]/.test(tag) || tag.includes(".");
      const children = Node.isJsxElement(node)
        ? node
            .getJsxChildren()
            .flatMap((child) => visit(child, depth + (component ? 1 : 0)))
        : [];
      if (!component) return children;
      const indent = "  ".repeat(depth);
      return children.length
        ? [`${indent}<${tag}>`, ...children, `${indent}</${tag}>`]
        : [`${indent}<${tag} />`];
    }
    if (Node.isJsxFragment(node)) {
      hasJsx = true;
      return node.getJsxChildren().flatMap((child) => visit(child, depth));
    }
    return node.getChildren().flatMap((child) => visit(child, depth));
  };
  const lines = expressions.flatMap((expression) => visit(expression, 0));
  return { hasJsx, lines };
}

function getComponentProps(parameter: ParameterDeclaration): string {
  const type = parameter.getType();
  const parts = type.isUnion() ? type.getUnionTypes() : [type];
  const objectProps = parts.every(
    (part) =>
      part.isObject() ||
      part.isIntersection() ||
      part.isTypeParameter() ||
      part.isUndefined() ||
      part.isNull(),
  );
  const names = (objectProps ? type.getProperties() : [])
    .map((prop) => prop.getName())
    .filter((name) => !name.startsWith("__@"));
  const binding = parameter.getNameNode();
  if (!names.length && Node.isObjectBindingPattern(binding)) {
    for (const element of binding.getElements()) {
      if (!Node.isBindingElement(element) || element.getDotDotDotToken())
        continue;
      let prop: Node = element.getPropertyNameNode() ?? element.getNameNode();
      if (Node.isComputedPropertyName(prop)) prop = prop.getExpression();
      if (Node.isIdentifier(prop)) names.push(prop.getText());
      else if (Node.isStringLiteral(prop) || Node.isNumericLiteral(prop))
        names.push(prop.getLiteralValue().toString());
    }
  }
  const placeholder = Node.isIdentifier(binding) ? binding.getText() : "arg1";
  const attributes = [...new Set(names)].map((name) => {
    const key = JSON.stringify(name);
    const token = ts
      .createScanner(
        ts.ScriptTarget.Latest,
        false,
        ts.LanguageVariant.Standard,
        name,
      )
      .scan();
    const value =
      /^[$_\p{ID_Start}][$\u200c\u200d_\p{ID_Continue}]*$/u.test(name) &&
      (token === ts.SyntaxKind.Identifier ||
        (token > ts.SyntaxKind.LastFutureReservedWord &&
          token !== ts.SyntaxKind.AwaitKeyword))
        ? name
        : `${placeholder}[${key}]`;
    return /^[$_\p{ID_Start}][-$\u200c\u200d_\p{ID_Continue}]*$/u.test(name)
      ? `${name}={${value}}`
      : `{...{ ${key}: ${value} }}`;
  });
  const unknownProps =
    type.getStringIndexType() ||
    type.getNumberIndexType() ||
    (Node.isObjectBindingPattern(binding) &&
      (type.isAny() || type.isUnknown()) &&
      binding
        .getElements()
        .some(
          (element) =>
            Node.isBindingElement(element) && element.getDotDotDotToken(),
        ));
  if (!attributes.length || unknownProps)
    attributes.unshift(`{...${placeholder}}`);
  return attributes.join(" ");
}

/**
 * Renders documented examples or an annotated call scaffold.
 * @param name The function name.
 * @param fn The function to inspect.
 * @returns Markdown containing the usage example.
 * @environment Needs review. Observed imports: `./functionDeclarations`, `ts-morph`, `.`.
 */
export function getDetailedUsageExample(
  name: string,
  fn: ExtractedFunctionNode,
): string {
  const examples = getFuncJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map((tag) => tag.getCommentText()?.trim())
    .filter((example): example is string => !!example)
    .map((example) => {
      const caption = /^<caption>([\s\S]*?)<\/caption>\s*/i.exec(example);
      const content = caption
        ? example.slice(caption[0].length).trim()
        : example;
      if (!content) return "";
      const code = /^ {0,3}(?:`{3,}|~{3,})/m.test(content)
        ? content
        : `\`\`\`ts\n${content}\n\`\`\``;
      return caption ? `${caption[1].trim()}\n\n${code}` : code;
    })
    .filter(Boolean);
  if (examples.length) {
    return `### Usage example\n\n${examples.join("\n\n")}`;
  }

  const params = fn
    .getParameters()
    .filter((param) => param.getName() !== "this");
  const member = Node.isMethodDeclaration(fn)
    ? fn
    : fn.getParentIfKind(SyntaxKind.PropertyDeclaration);
  const componentName =
    name === "anonymous" &&
    Node.isFunctionDeclaration(fn) &&
    fn.isDefaultExport()
      ? path
          .basename(fn.getSourceFile().getFilePath())
          .replace(/\.[^.]+$/, "")
          .replace(
            /(^|[^a-zA-Z0-9_$]+)([a-zA-Z0-9_$])/g,
            (_match, _separator, character: string) => character.toUpperCase(),
          )
      : name;
  const structure =
    !member &&
    /^[A-Z][\w$]*$/.test(componentName) &&
    params.length <= 1 &&
    !params.some((param) => param.isRestParameter()) &&
    /\.[jt]sx$/i.test(fn.getSourceFile().getFilePath())
      ? getComponentStructure(getReturnedJsx(fn))
      : undefined;
  const component = structure?.hasJsx === true;
  const lines: string[] = [];
  const { asyncResult, hasValue: hasResult, valueType } = getFuncReturnInfo(fn);
  if (asyncResult && !component) lines.push("// Run inside an async function.");
  if (params.length)
    lines.push(
      "// Replace argument placeholders with values from your application.",
    );
  if (component) {
    const parameter = params[0];
    const props = parameter && getComponentProps(parameter);
    lines.push(`<${componentName}${props ? ` ${props}` : ""} />;`);
    const tree = structure.lines.length
      ? `\n\nReturned component structure (schematic; props, HTML elements, and conditions omitted):\n\n\`\`\`text\n${structure.lines.join("\n")}\n\`\`\``
      : "";
    return `### Usage example\n\n\`\`\`tsx\n${lines.join("\n")}\n\`\`\`${tree}`;
  }
  const call = getUsageExample(name, fn).replace(/;$/, "");
  if (member && !member.isStatic())
    lines.push("// Replace `instance` with an existing class instance.");
  let resultName = "result";
  const names = new Set(params.map((param) => param.getName()));
  names.add(name.split(/[.\[]/)[0]);
  while (names.has(resultName)) resultName += "_";
  lines.push(
    `${hasResult ? `const ${resultName} = ` : ""}${asyncResult ? "await " : ""}${call};`,
  );
  if (hasResult)
    lines.push(
      `// ${resultName}: ${formatResolvedType(valueType, fn).replace(/\s+/g, " ")}`,
    );
  return `### Usage example\n\n\`\`\`ts\n${lines.join("\n")}\n\`\`\``;
}

/**
 * Extracts local properties and external intersections from an object parameter.
 * @param param The parameter declaration.
 * @param type The resolved parameter type.
 * @returns The extracted parameter properties and type information.
 * @environment Needs review. Observed imports: `.`.
 */
export function extractDestructuredParam(
  param: ParameterDeclaration,
  type: Type,
): ExtractedProps {
  const currentFilePath = param.getSourceFile().getFilePath();
  const localProps = type
    .getProperties()
    .filter((prop) => isDeclaredInFile(prop, currentFilePath));

  return {
    argumentType:
      param.getTypeNode()?.getText() ?? formatResolvedType(type, param),
    extends: extractExternalIntersection(type, param, currentFilePath),
    properties: localProps.map((prop) => extractPropDefinition(prop, param)),
  };
}

/**
 * Extracts a positional parameter's type, default, and description.
 * @param param The parameter declaration.
 * @param type The resolved parameter type.
 * @returns The argument definition.
 * @environment Needs review. Observed imports: `.`.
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
