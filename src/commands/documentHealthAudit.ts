import path from "node:path";
import { INCLUDE_NON_EXPORTED_FUNCTIONS } from "../config";
import {
  calculateDocHealthScore,
  inspectDocLinks,
  inspectFunctionSections,
} from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationHealthCheck,
  DocumentationHealthFinding,
  DocumentationHealthReport,
  DocumentationLinkAudit,
  DocLinkCache,
  FunctionSectionHealth,
  MarkdownFileContent,
} from "../fileSync/markdown/documentationHealth";
import {
  FUNCTION_DETAIL_KEYS,
  FUNCTION_DETAIL_LABELS,
  isFunctionDetailComplete,
} from "../fileSync/markdown/functionDetails";
import { hasUsageExample } from "../fileSync/markdown/usageExample";
import {
  getExportedFunctions,
  getFunctionDescription,
  getSourceFile,
} from "../fileSync/tsParsing";
import {
  getParamDescriptionChecks,
  hasReturnDescription,
} from "../fileSync/tsParsing/jsDocHealth";

export interface HealthFinding {
  filePath: string;
  line: number;
  message: string;
}

/**
 * Collects missing or unreviewed function contract details.
 * @param name The function name.
 * @param sourceOffset The function's start offset in the source.
 * @param markdownPath The paired Markdown path.
 * @param section The function section, if present.
 * @returns The contract findings for the function.
 */
function getContractFindings(
  name: string,
  sourceOffset: number,
  markdownPath: string,
  section: FunctionSectionHealth | undefined,
): DocumentationHealthFinding[] {
  return FUNCTION_DETAIL_KEYS.flatMap((key) => {
    const detail = section?.details.find((item) => item.key === key);
    if (isFunctionDetailComplete(detail?.value)) return [];
    return [
      {
        category: "contract" as const,
        filePath: markdownPath,
        line: detail?.line ?? section?.line ?? 0,
        destination: "",
        target: {
          kind: "markdown" as const,
          functionName: name,
          sourceOffset,
          field: key,
        },
        message: `Missing or unreviewed ${FUNCTION_DETAIL_LABELS[key].toLowerCase()} for ${name}`,
      },
    ];
  });
}

/**
 * Collects JSDoc and generated section findings for a source file.
 * @param sourcePath The source file path.
 * @param markdownPath The paired Markdown path.
 * @param markdown The Markdown content, if the document exists.
 * @returns The findings for the source and paired document.
 * @environment Needs review. Observed imports: `../fileSync/tsParsing`, `../config`, `../fileSync/markdown/documentationHealth`, `node:path`, `../fileSync/tsParsing/jsDocHealth`, `../fileSync/markdown/usageExample`.
 */
export function getFindings(
  sourcePath: string,
  markdownPath: string,
  markdown: string | undefined,
): HealthFinding[] {
  const sourceFile = getSourceFile(sourcePath);
  if (!sourceFile) return [];

  const functions = getExportedFunctions(
    sourceFile,
    INCLUDE_NON_EXPORTED_FUNCTIONS,
  );
  const sections =
    markdown === undefined
      ? undefined
      : inspectFunctionSections(
          markdown,
          functions.map(({ name }) => name),
        );
  const findings: HealthFinding[] = [];
  if (markdown === undefined) {
    findings.push({
      filePath: sourcePath,
      line: 0,
      message: `Missing paired documentation: ${path.basename(markdownPath)}`,
    });
  }

  for (const { name, node } of functions) {
    const sourceDescription = getFunctionDescription(node).trim();
    if (!sourceDescription) {
      findings.push({
        filePath: sourcePath,
        line: Math.max(0, node.getStartLineNumber() - 1),
        message: `Missing JSDoc description for ${name}`,
      });
    }
    for (const parameter of getParamDescriptionChecks(node)) {
      if (!parameter.passed) {
        findings.push({
          filePath: sourcePath,
          line: Math.max(0, node.getStartLineNumber() - 1),
          message: `Missing JSDoc description for parameter ${parameter.name} in ${name}`,
        });
      }
    }
    if (hasReturnDescription(node) === false) {
      findings.push({
        filePath: sourcePath,
        line: Math.max(0, node.getStartLineNumber() - 1),
        message: `Missing JSDoc return description for ${name}`,
      });
    }
    if (markdown === undefined) continue;

    const section = sections?.get(name);
    findings.push(
      ...getContractFindings(name, node.getStart(), markdownPath, section),
    );
    if (!section) continue;
    if (sourceDescription && !section.description?.trim()) {
      findings.push({
        filePath: markdownPath,
        line: section.descriptionLine ?? section.line,
        message: `Empty generated description for ${name}`,
      });
    }
    if (!hasUsageExample(section.example)) {
      findings.push({
        filePath: markdownPath,
        line: section.line,
        message: `Missing or empty usage example for ${name}`,
      });
    }
  }

  return findings;
}

/**
 * Audits the current documentation for a source file, checking for missing or incomplete JSDoc comments and paired markdown documentation.
 * @param sourcePath The path to the source file being audited.
 * @param markdownPath The path to the paired markdown documentation file.
 * @param markdown The content of the paired markdown documentation file, if available.
 * @param docRoot The root directory of the documentation.
 * @param docs The collection of markdown file contents.
 * @param availableFiles The list of available documentation files.
 * @param vaultRoot The root directory of the vault, defaults to the documentation root.
 * @param projectLinkAudit Optional project link audit information.
 * @param linkCache Optional cache for documentation links.
 * @returns The health report for the current documentation of the source file.
 * @environment Needs review. Observed imports: `../fileSync/tsParsing`, `../config`, `../fileSync/markdown/documentationHealth`, `../fileSync/tsParsing/jsDocHealth`, `../fileSync/markdown/functionDetails`, `../fileSync/markdown/usageExample`, `node:path`.
 */
export function auditCurrentDoc(
  sourcePath: string,
  markdownPath: string,
  markdown: string | undefined,
  docRoot: string,
  docs: MarkdownFileContent[],
  availableFiles: string[],
  vaultRoot = docRoot,
  projectLinkAudit?: DocumentationLinkAudit,
  linkCache?: DocLinkCache,
): DocumentationHealthReport {
  const sourceFile = getSourceFile(sourcePath);
  if (!sourceFile) {
    throw new Error(
      `Could not load source file for health audit: ${sourcePath}`,
    );
  }
  const functions = getExportedFunctions(
    sourceFile,
    INCLUDE_NON_EXPORTED_FUNCTIONS,
  );
  const sections =
    markdown === undefined
      ? undefined
      : inspectFunctionSections(
          markdown,
          functions.map(({ name }) => name),
        );
  const findings: DocumentationHealthFinding[] = [];
  const documentedFunctions = functions.filter(
    ({ node }) => !!getFunctionDescription(node).trim(),
  );
  const describedFunctions =
    markdown === undefined
      ? []
      : documentedFunctions.filter(({ name, node }) => {
          const section = sections?.get(name);
          if (section?.description?.trim()) return true;
          findings.push({
            category: "description",
            filePath: markdownPath,
            line: section?.descriptionLine ?? section?.line ?? 0,
            destination: "",
            target: {
              kind: "markdown",
              functionName: name,
              sourceOffset: node.getStart(),
              field: "description",
            },
            message: section
              ? `Empty generated description for ${name}`
              : `Missing generated description for ${name}`,
          });
          return false;
        });
  let documentedJsDoc = 0;
  let jsDocTotal = functions.length;
  let exampleCount = 0;
  let contractPassed = 0;

  for (const { name, node } of functions) {
    const sourceDescription = getFunctionDescription(node).trim();
    if (sourceDescription) {
      documentedJsDoc++;
    } else {
      findings.push({
        category: "jsdoc",
        filePath: sourcePath,
        line: Math.max(0, node.getStartLineNumber() - 1),
        destination: "",
        target: {
          kind: "jsdoc",
          functionName: name,
          sourceOffset: node.getStart(),
          field: "description",
        },
        message: `Missing JSDoc description for ${name}`,
      });
    }

    for (const parameter of getParamDescriptionChecks(node)) {
      jsDocTotal++;
      if (parameter.passed) {
        documentedJsDoc++;
      } else {
        findings.push({
          category: "jsdoc",
          filePath: sourcePath,
          line: Math.max(0, node.getStartLineNumber() - 1),
          destination: "",
          target: {
            kind: "jsdoc",
            functionName: name,
            sourceOffset: node.getStart(),
            field: "parameter",
            parameterName: parameter.name,
          },
          message: `Missing JSDoc description for parameter ${parameter.name} in ${name}`,
        });
      }
    }

    const returnDocumented = hasReturnDescription(node);
    if (returnDocumented !== undefined) {
      jsDocTotal++;
      if (!returnDocumented) {
        findings.push({
          category: "jsdoc",
          filePath: sourcePath,
          line: Math.max(0, node.getStartLineNumber() - 1),
          destination: "",
          target: {
            kind: "jsdoc",
            functionName: name,
            sourceOffset: node.getStart(),
            field: "return",
          },
          message: `Missing JSDoc return description for ${name}`,
        });
      } else {
        documentedJsDoc++;
      }
    }

    if (markdown === undefined) continue;
    const section = sections?.get(name);
    const contractFindings = getContractFindings(
      name,
      node.getStart(),
      markdownPath,
      section,
    );
    contractPassed += FUNCTION_DETAIL_KEYS.length - contractFindings.length;
    findings.push(...contractFindings);
    if (hasUsageExample(section?.example)) {
      exampleCount++;
    } else {
      findings.push({
        category: "example",
        filePath: markdownPath,
        line: section?.line ?? 0,
        destination: "",
        target: {
          kind: "markdown",
          functionName: name,
          sourceOffset: node.getStart(),
          field: "example",
        },
        message: `Missing or empty usage example for ${name}`,
      });
    }
  }

  if (markdown === undefined) {
    findings.unshift({
      category: "document",
      filePath: sourcePath,
      line: 0,
      destination: "",
      target: { kind: "document", markdownPath },
      message: `Missing paired documentation: ${path.basename(markdownPath)}`,
    });
  }

  const linkAudit =
    markdown === undefined
      ? { issues: [], checkedByFile: new Map<string, number>() }
      : (projectLinkAudit ??
        inspectDocLinks(
          [
            ...docs.filter(
              (doc) => path.resolve(doc.path) !== path.resolve(markdownPath),
            ),
            { path: markdownPath, content: markdown },
          ],
          docRoot,
          availableFiles.includes(markdownPath)
            ? availableFiles
            : [...availableFiles, markdownPath],
          [markdownPath],
          vaultRoot,
          linkCache,
        ));
  const brokenLinks = linkAudit.issues.filter(
    (issue) => path.resolve(issue.filePath) === path.resolve(markdownPath),
  );
  const linkCount =
    linkAudit.checkedByFile.get(path.resolve(markdownPath)) ?? 0;
  for (const issue of brokenLinks) {
    findings.push({
      ...issue,
      category: "link",
      message: `Broken internal link: ${issue.destination}`,
    });
  }

  const checks: DocumentationHealthCheck[] = [
    {
      key: "jsdoc",
      label: "JSDoc",
      passed: documentedJsDoc,
      total: jsDocTotal,
      weight: 20,
    },
    {
      key: "description",
      label: "Generated descriptions",
      passed: describedFunctions.length,
      total: markdown === undefined ? 0 : documentedFunctions.length,
      weight: 10,
    },
    {
      key: "example",
      label: "Usage examples",
      passed: exampleCount,
      total: markdown === undefined ? 0 : functions.length,
      weight: 10,
    },
    {
      key: "link",
      label: "Internal links",
      passed: linkCount - brokenLinks.length,
      total: linkCount,
      weight: 10,
    },
    {
      key: "contract",
      label: "Function contract details",
      passed: contractPassed,
      total:
        markdown === undefined
          ? 0
          : functions.length * FUNCTION_DETAIL_KEYS.length,
      weight: markdown !== undefined && functions.length ? 10 : 0,
    },
  ];

  return {
    score: calculateDocHealthScore(markdown !== undefined, checks),
    pairedDocument: markdown !== undefined,
    checks,
    findings,
  };
}
