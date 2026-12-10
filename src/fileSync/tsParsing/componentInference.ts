import fs from "node:fs/promises";
import path from "node:path";
import { ts } from "ts-morph";
import {
  FRAMEWORK_DEFINITIONS,
  ROOT_FRAMEWORKS,
  projectRoot,
  sourceRootNames,
} from "../../config";
import {
  detectFileFrameworks,
  detectRootFrameworks,
} from "../../config/frameworks";

/**
 * Infers a component type from a source file and its framework context.
 * @param targetPath The source file path.
 * @param allowed The allowed component kinds.
 * @returns The inferred allowed kind, or undefined if no kind matches.
 * @environment Needs review. Observed imports: `node:path`, `../../config`, `ts-morph`, `node:fs/promises`, `../../config/frameworks`.
 */
export async function inferComponentType(
  targetPath: string,
  allowed: Iterable<string>,
): Promise<string | undefined> {
  const available = new Set(allowed);
  const absolute = path.resolve(projectRoot, targetPath);
  const source = ts.createSourceFile(
    absolute,
    await fs.readFile(absolute, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  const detectFrameworks = async () => {
    const args = [
      absolute,
      projectRoot,
      sourceRootNames,
      ROOT_FRAMEWORKS,
      FRAMEWORK_DEFINITIONS,
    ] as const;
    const [rootFrameworks, fileFrameworks] = await Promise.all([
      detectRootFrameworks(...args),
      detectFileFrameworks(...args),
    ]);
    return new Set([...rootFrameworks, ...fileFrameworks]);
  };
  const root = sourceRootNames
    .map((name) => path.resolve(projectRoot, name))
    .filter((name) => {
      const relative = path.relative(name, absolute);
      return (
        relative !== ".." &&
        !relative.startsWith(`..${path.sep}`) &&
        !path.isAbsolute(relative)
      );
    })
    .sort((a, b) => b.length - a.length)[0];
  if (!root)
    throw new Error(
      `Source file is not inside a configured source root: ${targetPath}`,
    );
  const relative = path.relative(root, absolute).split(path.sep);
  const rootName = path.basename(root);
  if (rootName === "app" || rootName === "pages") relative.unshift(rootName);
  else if (
    relative[0] === "src" &&
    (relative[1] === "app" || relative[1] === "pages")
  )
    relative.shift();
  const file = path.basename(absolute).replace(/\.[^.]+$/, "");
  const app = relative[0] === "app" ? 0 : -1;
  const pages = relative[0] === "pages" ? 0 : -1;
  let nextType: string | undefined;
  if (app >= 0 && app < relative.length - 1) {
    const appTypes: Record<string, string> = {
      page: "nextPage",
      layout: "nextLayout",
      route: "nextRouteHandler",
      loading: "nextBoundary",
      error: "nextBoundary",
      "global-error": "nextBoundary",
      "not-found": "nextBoundary",
      template: "nextBoundary",
      robots: "nextMetadataRoute",
      sitemap: "nextMetadataRoute",
      manifest: "nextMetadataRoute",
    };
    nextType = appTypes[file];
  } else if (pages >= 0 && pages < relative.length - 1) {
    nextType =
      file === "_app"
        ? "nextApp"
        : file === "_document"
          ? "nextDocument"
          : relative[pages + 1] === "api"
            ? "nextRouteHandler"
            : file.startsWith("_")
              ? undefined
              : "nextPage";
  }
  if (nextType && available.has(nextType)) {
    const frameworks = await detectFrameworks();
    if (frameworks.has("nextjs")) return nextType;
  }

  const hooks = new Set<string>();
  const components = new Set<string>();
  const exported = (node: ts.Node) =>
    ts.canHaveModifiers(node) &&
    !!ts
      .getModifiers(node)
      ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
  const isJsx = (expression: ts.Expression | undefined): boolean => {
    while (expression && ts.isParenthesizedExpression(expression))
      expression = expression.expression;
    return (
      !!expression &&
      (ts.isJsxElement(expression) ||
        ts.isJsxSelfClosingElement(expression) ||
        ts.isJsxFragment(expression))
    );
  };
  const returnsJsx = (body: ts.ConciseBody | undefined): boolean =>
    !!body &&
    (ts.isBlock(body)
      ? body.statements.some(
          (statement) =>
            ts.isReturnStatement(statement) && isJsx(statement.expression),
        )
      : isJsx(body));
  for (const statement of source.statements) {
    if (
      ts.isFunctionDeclaration(statement) &&
      exported(statement) &&
      statement.name
    ) {
      if (/^use[A-Z0-9]/.test(statement.name.text))
        hooks.add(statement.name.text);
      else if (/^[A-Z]/.test(statement.name.text) && returnsJsx(statement.body))
        components.add(statement.name.text);
    } else if (ts.isVariableStatement(statement) && exported(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.initializer &&
          (ts.isArrowFunction(declaration.initializer) ||
            ts.isFunctionExpression(declaration.initializer))
        ) {
          if (/^use[A-Z0-9]/.test(declaration.name.text))
            hooks.add(declaration.name.text);
          else if (
            /^[A-Z]/.test(declaration.name.text) &&
            returnsJsx(declaration.initializer.body)
          )
            components.add(declaration.name.text);
        }
      }
    }
  }
  if (
    hooks.size + components.size !== 1 &&
    !(hooks.size === 0 && components.size > 1 && components.has(file))
  )
    return undefined;
  const frameworks = await detectFrameworks();
  if (
    !["react", "react-native", "nextjs"].some((framework) =>
      frameworks.has(framework),
    )
  )
    return undefined;
  if (hooks.size === 1 && available.has("hook")) return "hook";
  if (
    components.size > 0 &&
    available.has("reactComponent") &&
    !frameworks.has("react-native")
  )
    return "reactComponent";
  return undefined;
}
