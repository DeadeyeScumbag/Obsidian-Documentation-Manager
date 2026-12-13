import { Node } from "ts-morph";

/**
 *
 * @param node
 * @returns
 * @environment Needs review. Observed imports: `ts-morph`.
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
