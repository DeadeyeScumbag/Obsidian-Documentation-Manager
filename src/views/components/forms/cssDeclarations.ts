import { generate, lexer, parse, tokenize, tokenTypes } from "css-tree";

/**
 * Validates CSS declarations and reports the first syntax or value error.
 * @param source The CSS declaration text.
 * @returns An error message, or an empty string when valid.
 * @environment Needs review. Observed imports: `css-tree`.
 */
export function lintCssDeclarations(source: string): string {
  let error = "";
  const brackets: number[] = [];
  tokenize(source, (type, start, end) => {
    if (error) return;
    const token = source.slice(start, end);
    const line = source.slice(0, start).split(/\r\n|\r|\n/).length;
    const report = (message: string) => {
      error = `${message} (line ${line}).`;
    };
    if (type === tokenTypes.BadString || type === tokenTypes.BadUrl) {
      report("Invalid CSS string or URL");
    } else if (type === tokenTypes.Comment && !token.endsWith("*/")) {
      report("Unclosed CSS comment");
    } else if (type === tokenTypes.String) {
      let backslashes = 0;
      for (
        let index = token.length - 2;
        index >= 0 && token[index] === "\\";
        index--
      )
        backslashes++;
      if (
        token.length < 2 ||
        token.at(-1) !== token[0] ||
        backslashes % 2 !== 0
      )
        report("Unclosed CSS string");
    } else if (type === tokenTypes.Url && !token.endsWith(")")) {
      report("Unclosed CSS URL");
    } else if (
      type === tokenTypes.Function ||
      type === tokenTypes.LeftParenthesis
    ) {
      brackets.push(tokenTypes.RightParenthesis);
    } else if (type === tokenTypes.LeftSquareBracket) {
      brackets.push(tokenTypes.RightSquareBracket);
    } else if (type === tokenTypes.LeftCurlyBracket) {
      brackets.push(tokenTypes.RightCurlyBracket);
    } else if (
      [
        tokenTypes.RightParenthesis,
        tokenTypes.RightSquareBracket,
        tokenTypes.RightCurlyBracket,
      ].includes(type)
    ) {
      if (brackets.pop() !== type) report("Unexpected CSS closing bracket");
    }
  });
  if (error) return error;
  if (brackets.length) return "Unclosed CSS bracket.";

  const ast = parse(source, {
    context: "declarationList",
    positions: true,
    onParseError: (issue) => {
      if (!error)
        error = `${issue.message} (line ${issue.line}, column ${issue.column}).`;
    },
  });
  if (error) return error;
  if (ast.type !== "DeclarationList") return "Enter CSS declarations.";

  ast.children.forEach((node) => {
    if (error) return;
    if (node.type !== "Declaration") {
      error = "Only CSS declarations are allowed.";
      return;
    }
    const line = node.loc?.start.line ?? 1;
    if (node.property.startsWith("--")) return;
    if (typeof node.important === "string") {
      error = `Invalid CSS priority for "${node.property}" (line ${line}).`;
      return;
    }
    const unknown = lexer.checkPropertyName(node.property);
    if (unknown && !node.property.startsWith("-")) {
      error = `Unknown CSS property "${node.property}" (line ${line}).`;
      return;
    }
    if (
      !unknown &&
      lexer.matchDeclaration(node).error?.name === "SyntaxMatchError" &&
      !(
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports(node.property, generate(node.value))
      )
    ) {
      error = `Invalid value for "${node.property}" (line ${line}).`;
    }
  });
  return error;
}
