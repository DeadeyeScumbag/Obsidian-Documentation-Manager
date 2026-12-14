import { Node } from "ts-morph";

/**
 * Retrieves the inner expression of a wrapped TypeScript expression node, if applicable.
 * @param node The TypeScript expression node to inspect.
 * @returns The inner expression node if the input node is a wrapped expression, otherwise undefined.
 * @environment Node, ts-morph
 */
export function getWrappedExpression(node: Node): Node | undefined {
  if (
    Node.isParenthesizedExpression(node) ||
    Node.isAsExpression(node) ||
    Node.isTypeAssertion(node) ||
    Node.isNonNullExpression(node) ||
    Node.isSatisfiesExpression(node)
  )
    return node.getExpression();
  return undefined;
}
