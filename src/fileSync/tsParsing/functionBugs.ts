import { Node } from "ts-morph";
import type { CallExpression, SourceFile } from "ts-morph";
import type { ExtractedFunctionNode } from "../../types";
import {
  getExportedFunctions,
  getFunctionJsDocs,
} from "./functionDeclarations";
import { getWrappedExpression } from "./wrappedExpression";

export interface FunctionBugTarget {
  sourcePath: string;
  functionName: string;
}

export interface CalledFunctionBug {
  description: string;
  origin: FunctionBugTarget;
}

export interface FunctionBugAnalysis extends FunctionBugTarget {
  ownBugs: string[];
  /** Resolved direct calls, regardless of linkability. */
  directCalls: FunctionBugTarget[];
  /** Transitive bugs, deduplicated by originating declaration and description. */
  calledBugs: CalledFunctionBug[];
  /** Other source files visited, including targets without bugs or links. */
  dependencySourcePaths: string[];
}

export interface FunctionBugGraph {
  functions: FunctionBugAnalysis[];
  dependencySourcePaths: string[];
}

export interface FunctionBugOptions {
  /** Excludes source files outside the tracked project from traversal. */
  shouldTraverseSource?: (sourcePath: string) => boolean;
  /** Filters bug origins, not traversal: excluded sections can call linkable ones. */
  isLinkable?: (
    target: FunctionBugTarget,
    node: ExtractedFunctionNode,
  ) => boolean;
}

interface FunctionEntry {
  node: ExtractedFunctionNode;
  target: FunctionBugTarget;
  bugs: string[];
}

/**
 * Retrieves the bug descriptions from the JSDoc comments of the given function node.
 * @param node The function node to extract bug descriptions from.
 * @returns An array of bug descriptions found in the JSDoc comments.
 * @environment Needs review. Observed imports: `./functionDeclarations`.
 */
export function getFunctionBugDescriptions(
  node: ExtractedFunctionNode,
): string[] {
  return [
    ...new Set(
      getFunctionJsDocs(node)
        .flatMap((doc) => doc.getTags())
        .filter((tag) => tag.getTagName().toLowerCase() === "bug")
        .map(
          (tag) =>
            tag
              .getCommentText()
              ?.replace(
                /\{@link\s+(https:\/\/github\.com\/[^\s}]+)\s*\}/g,
                "$1",
              )
              .replace(/\s+/g, " ")
              .trim() || "Needs description.",
        ),
    ),
  ];
}

/**
 * Analyze sections selected by getExportedFunctions(sourceFile, true).
 * Uses the supplied project's TypeScript resolution without editing source files.
 * Only statically resolved calls to selected declarations are followed.
 * @param sourceFile The source file to analyze for function bugs.
 * @param options The options to configure the function bug analysis.
 * @returns The graph of function bugs found in the source file.
 * @environment Needs review. Observed imports: `ts-morph`, `./functionDeclarations`.
 */
export function analyzeFunctionBugs(
  sourceFile: SourceFile,
  options: FunctionBugOptions = {},
): FunctionBugGraph {
  const checker = sourceFile.getProject().getTypeChecker();
  const files = new Map<SourceFile, FunctionEntry[]>();
  const entries = new Map<Node, FunctionEntry>();
  const edges = new Map<FunctionEntry, FunctionEntry[]>();
  const linkable = new Map<FunctionEntry, boolean>();

  const indexFile = (file: SourceFile): FunctionEntry[] => {
    const existing = files.get(file);
    if (existing) return existing;
    const selected = (
      file === sourceFile ||
      options.shouldTraverseSource?.(file.getFilePath()) !== false
        ? getExportedFunctions(file, true)
        : []
    ).map(({ name, node }) => {
      const bugs = getFunctionBugDescriptions(node);
      const entry: FunctionEntry = {
        node,
        target: { sourcePath: file.getFilePath(), functionName: name },
        bugs,
      };
      entries.set(node, entry);
      return entry;
    });
    files.set(file, selected);
    return selected;
  };

  const resolveNode = (
    node: Node,
    visited: Set<Node>,
  ): FunctionEntry | undefined => {
    if (visited.has(node)) return undefined;
    visited.add(node);
    indexFile(node.getSourceFile());
    const selected = entries.get(node);
    if (selected) return selected;
    if (Node.isFunctionDeclaration(node) || Node.isMethodDeclaration(node)) {
      const implementation = node.getImplementation();
      if (implementation) return resolveNode(implementation, visited);
    }
    if (Node.isVariableDeclaration(node) || Node.isPropertyDeclaration(node)) {
      const initializer = node.getInitializer();
      if (initializer) return resolveNode(initializer, visited);
    }
    const wrapped = getWrappedExpression(node);
    if (wrapped) return resolveNode(wrapped, visited);
    const symbol = node.getSymbol();
    if (!symbol) return undefined;
    const declarations = [
      ...(symbol.getAliasedSymbol()?.getDeclarations() ?? []),
      ...symbol.getDeclarations(),
    ];
    for (const declaration of declarations) {
      const resolved = resolveNode(declaration, visited);
      if (resolved) return resolved;
    }
    return undefined;
  };

  const resolveCall = (call: CallExpression): FunctionEntry | undefined => {
    const visited = new Set<Node>();
    const declaration = checker.getResolvedSignature(call)?.getDeclaration();
    if (declaration) {
      const resolved = resolveNode(declaration, visited);
      if (resolved) return resolved;
    }
    const expression = call.getExpression();
    const resolved = resolveNode(expression, visited);
    if (resolved) return resolved;
    if (Node.isPropertyAccessExpression(expression))
      return resolveNode(expression.getNameNode(), visited);
    if (Node.isElementAccessExpression(expression)) {
      const argument = expression.getArgumentExpression();
      if (argument && Node.isStringLiteral(argument)) {
        const property = expression
          .getExpression()
          .getType()
          .getProperty(argument.getLiteralValue());
        for (const declaration of property?.getDeclarations() ?? []) {
          const target = resolveNode(declaration, visited);
          if (target) return target;
        }
      }
    }
    return undefined;
  };

  const getCalls = (entry: FunctionEntry): FunctionEntry[] => {
    const existing = edges.get(entry);
    if (existing) return existing;
    const calls = new Set<FunctionEntry>();
    const visit = (node: Node): void => {
      if (
        Node.isFunctionDeclaration(node) ||
        Node.isFunctionExpression(node) ||
        Node.isArrowFunction(node) ||
        Node.isMethodDeclaration(node) ||
        Node.isGetAccessorDeclaration(node) ||
        Node.isSetAccessorDeclaration(node) ||
        Node.isConstructorDeclaration(node) ||
        Node.isClassDeclaration(node) ||
        Node.isClassExpression(node)
      )
        return;
      if (Node.isCallExpression(node)) {
        const target = resolveCall(node);
        if (target) calls.add(target);
      }
      node.forEachChild(visit);
    };
    for (const parameter of entry.node.getParameters()) {
      const initializer = parameter.getInitializer();
      if (initializer) visit(initializer);
    }
    const body = entry.node.getBody();
    if (body) visit(body);
    const targets = [...calls];
    edges.set(entry, targets);
    return targets;
  };

  const isLinkable = (entry: FunctionEntry): boolean => {
    if (!linkable.has(entry))
      linkable.set(
        entry,
        options.isLinkable?.(entry.target, entry.node) ?? true,
      );
    return linkable.get(entry)!;
  };

  const dependencies = new Set<string>();
  const functions = indexFile(sourceFile).map((entry): FunctionBugAnalysis => {
    const visited = new Set<FunctionEntry>([entry]);
    const pending = [...getCalls(entry)];
    const calledBugs: CalledFunctionBug[] = [];
    const paths = new Set<string>();
    for (let index = 0; index < pending.length; index++) {
      const target = pending[index];
      if (visited.has(target)) continue;
      visited.add(target);
      if (target.target.sourcePath !== sourceFile.getFilePath()) {
        paths.add(target.target.sourcePath);
        dependencies.add(target.target.sourcePath);
      }
      if (isLinkable(target))
        for (const description of target.bugs)
          calledBugs.push({ description, origin: { ...target.target } });
      pending.push(...getCalls(target));
    }
    return {
      ...entry.target,
      ownBugs: [...entry.bugs],
      directCalls: getCalls(entry).map((target) => ({ ...target.target })),
      calledBugs,
      dependencySourcePaths: [...paths].sort(),
    };
  });
  return { functions, dependencySourcePaths: [...dependencies].sort() };
}
