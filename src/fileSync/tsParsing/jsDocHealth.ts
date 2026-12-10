import { SyntaxKind } from "ts-morph";
import type { JSDocParameterTag } from "ts-morph";
import type { ExtractedFunctionNode } from "../../types";
import {
  getFunctionJsDocs,
  getFunctionParameterNames,
  getJsDocParameterName,
} from "./functionDeclarations";

/**
 * Checks whether a JSDoc comment contains a nonempty description.
 * @param comment The comment text.
 * @returns Whether a description is present.
 */
function hasDescription(comment: string | undefined): boolean {
  return !!comment?.replace(/^\s*-\s*/, "").trim();
}

/**
 * Check descriptions for a function's parameters.
 * @param node The function to inspect.
 * @returns Parameter names, status, and any corresponding tag.
 * @environment Needs review. Observed imports: `./functionDeclarations`, `ts-morph`.
 */
export function getParameterDescriptionChecks(node: ExtractedFunctionNode) {
  const docs = getFunctionJsDocs(node);
  const tags = docs.flatMap((doc) =>
    doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag),
  );
  const described = new Set(
    tags
      .filter((tag) => {
        const name = getJsDocParameterName(tag);
        const suffix = name.startsWith(`${tag.getName()}[`)
          ? name.slice(tag.getName().length + 1)
          : "";
        let comment = tag.getCommentText();
        if (suffix && comment?.startsWith(suffix))
          comment = comment.slice(suffix.length);
        // Some optional defaults are parsed as part of the comment.
        const afterName = tag
          .getSourceFile()
          .getFullText()
          .slice(tag.getNameNode().getEnd());
        const defaultValue = afterName.match(/^=([^\]\r\n]*)\]/)?.[1];
        if (
          defaultValue !== undefined &&
          comment?.startsWith(`${defaultValue}]`)
        )
          comment = comment.slice(defaultValue.length + 1);
        return hasDescription(comment);
      })
      .map(getJsDocParameterName),
  );
  const tagsByName = new Map<string, JSDocParameterTag>();
  for (const tag of tags) tagsByName.set(getJsDocParameterName(tag), tag);
  return getFunctionParameterNames(node, docs).map((name) => ({
    name,
    passed: described.has(name),
    tag: tagsByName.get(name),
  }));
}

/**
 * Check whether a value-returning function has a return description.
 * @param node The function to inspect.
 * @returns Whether a description exists, or undefined if no value is returned.
 * @environment Needs review. Observed imports: `./functionDeclarations`.
 */
export function hasReturnDescription(
  node: ExtractedFunctionNode,
): boolean | undefined {
  const returnType = node.getReturnType();
  const valueType = returnType.getAwaitedType() ?? returnType;
  const types = valueType.isUnion() ? valueType.getUnionTypes() : [valueType];
  if (
    types.every((type) => type.isVoid() || type.isUndefined() || type.isNever())
  )
    return undefined;
  return getFunctionJsDocs(node).some((doc) =>
    doc
      .getTags()
      .some(
        (tag) =>
          ["return", "returns"].includes(tag.getTagName()) &&
          hasDescription(tag.getCommentText()),
      ),
  );
}
