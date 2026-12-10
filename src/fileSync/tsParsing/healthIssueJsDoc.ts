import { Node, SyntaxKind } from "ts-morph";
import type { JSDoc, JSDocTag, SourceFile } from "ts-morph";
import type { DocumentationFindingTarget } from "../markdown/documentationHealth";
import {
  getExportedFunctions,
  getFunctionJsDocs,
  getJsDocParameterName,
} from "./functionDeclarations";
import {
  getParameterDescriptionChecks,
  hasReturnDescription,
} from "./jsDocHealth";

type JsDocFindingTarget = Extract<
  DocumentationFindingTarget,
  { kind: "jsdoc" }
>;

export interface JsDocFindingEdit {
  start: number;
  end: number;
  initialContent: string;
  formatReplacement: (content: string) => string;
}

/**
 * Resolves a missing JSDoc field to a safe insertion in the audited source.
 * @param sourceFile
 * @param content
 * @param target
 * @returns
 * @environment Needs review. Observed imports: `./functionDeclarations`, `./jsDocHealth`, `ts-morph`.
 */
export function resolveJsDocFindingEdit(
  sourceFile: SourceFile,
  content: string,
  target: JsDocFindingTarget,
): JsDocFindingEdit {
  if (sourceFile.getFullText() !== content)
    throw new Error("The source changed. Refresh the health report.");
  const matches = getExportedFunctions(sourceFile, true).filter(
    ({ name, node }) =>
      name === target.functionName && node.getStart() === target.sourceOffset,
  );
  if (matches.length !== 1)
    throw new Error("The function changed. Refresh the health report.");
  const node = matches[0].node;
  const docs = getFunctionJsDocs(node);
  let tag: JSDocTag | undefined;
  if (target.field === "description") {
    if (docs.at(-1)?.getDescription().trim())
      throw new Error(
        "The JSDoc description changed. Refresh the health report.",
      );
  } else if (target.field === "parameter") {
    const check = getParameterDescriptionChecks(node).find(
      (item) => item.name === target.parameterName,
    );
    if (!check || check.passed)
      throw new Error(
        "The JSDoc parameter changed. Refresh the health report.",
      );
    const tags = docs
      .flatMap((doc) => doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag))
      .filter((item) => getJsDocParameterName(item) === target.parameterName);
    if (tags.length > 1)
      throw new Error("The JSDoc parameter tags are ambiguous.");
    tag = tags[0];
  } else {
    if (hasReturnDescription(node) !== false)
      throw new Error("The JSDoc return changed. Refresh the health report.");
    const tags = docs.flatMap((doc) =>
      doc
        .getTags()
        .filter((item) => ["return", "returns"].includes(item.getTagName())),
    );
    if (tags.length > 1)
      throw new Error("The JSDoc return tags are ambiguous.");
    tag = tags[0];
  }

  const lineEnding = content.includes("\r\n") ? "\r\n" : "\n";
  const doc = tag?.getFirstAncestorByKind(SyntaxKind.JSDoc) ?? docs.at(-1);
  const indentationAt = (offset: number) =>
    content
      .slice(content.lastIndexOf("\n", offset - 1) + 1, offset)
      .match(/^[ \t]*/)?.[0] ?? "";
  const indent = indentationAt(doc?.getStart() ?? node.getStart());
  const format = (value: string) => {
    if (!value.trim())
      throw new Error("Enter a JSDoc description before saving.");
    if (
      value.includes("*/") ||
      value.split(/\r\n|[\r\n\u2028\u2029]/).some((line) => /^\s*@/.test(line))
    )
      throw new Error(
        "The description contains syntax that cannot be safely placed in JSDoc.",
      );
    return value.replace(
      /\r\n|[\r\n\u2028\u2029]/g,
      lineEnding + indent + " * ",
    );
  };
  const tagName =
    target.field === "parameter"
      ? `@param ${target.parameterName}`
      : "@returns";

  if (tag) {
    const text = content.slice(tag.getStart(), tag.getEnd());
    const trimmed = text
      .replace(/(?:[ \t]*\r?\n[ \t]*\*?[ \t]*)+$/, "")
      .replace(/[ \t]+$/, "");
    const start = tag.getStart() + trimmed.length;
    return {
      start,
      end: start,
      initialContent: "",
      formatReplacement: (value) => ` ${format(value)}`,
    };
  }

  if (doc && target.field === "description") {
    const start = doc.getStart() + 3;
    const firstTag = doc.getTags()[0];
    const inlineTag =
      firstTag && !content.slice(start, firstTag.getStart()).includes("\n");
    const tagSpacing = firstTag && firstTag.getStart() === start ? " " : "";
    return {
      start,
      end: start,
      initialContent: "",
      formatReplacement: (value) =>
        ` ${format(value)}${inlineTag ? `${lineEnding}${indent} *${tagSpacing}` : ""}`,
    };
  }

  if (doc) return insertTag(doc, content, tagName, lineEnding, indent, format);

  const variable = node.getParentIfKind(SyntaxKind.VariableDeclaration);
  const statement = variable?.getVariableStatement();
  const declaration =
    Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)
      ? node
      : (node.getParentIfKind(SyntaxKind.PropertyDeclaration) ??
        (statement?.getDeclarations().length === 1 ? statement : variable));
  if (!declaration)
    throw new Error("The function cannot be safely documented.");
  const start = declaration.getStart();
  const declarationIndent = indentationAt(start);
  return {
    start,
    end: start,
    initialContent: "",
    formatReplacement: (value) =>
      `/**${lineEnding}${declarationIndent} * ${target.field === "description" ? "" : `${tagName} `}${format(value)}${lineEnding}${declarationIndent} */${lineEnding}${declarationIndent}`,
  };
}

function insertTag(
  doc: JSDoc,
  content: string,
  tagName: string,
  lineEnding: string,
  indent: string,
  format: (value: string) => string,
): JsDocFindingEdit {
  const close = doc.getEnd() - 2;
  const lineStart = content.lastIndexOf("\n", close - 1) + 1;
  const ownLine = /^[ \t]*$/.test(content.slice(lineStart, close));
  const start = ownLine ? lineStart : close;
  return {
    start,
    end: start,
    initialContent: "",
    formatReplacement: (value) =>
      `${ownLine ? "" : lineEnding}${indent} * ${tagName} ${format(value)}${lineEnding}${ownLine ? "" : `${indent} `}`,
  };
}
