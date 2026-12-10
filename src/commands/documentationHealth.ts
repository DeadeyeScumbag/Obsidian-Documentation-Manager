import fs from "node:fs/promises";
import path from "node:path";
import { isSourceEntryRoot } from "../config/sourceEntries";
import { createHash } from "node:crypto";
import * as vscode from "vscode";
import { getWatcherConfig, INCLUDE_NON_EXPORTED_FUNCTIONS } from "../config";
import {
  calculateDocumentationHealthScore,
  DocumentationLinkCache,
  inspectDocumentationLinks,
  inspectFunctionSection,
  summarizeProjectHealth,
} from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationHealthCheck,
  DocumentationHealthFinding,
  DocumentationLinkAudit,
  DocumentationHealthReport,
  FunctionSectionHealth,
  MarkdownFileContent,
  ProjectHealthReport,
} from "../fileSync/markdown/documentationHealth";
import {
  FUNCTION_DETAIL_KEYS,
  FUNCTION_DETAIL_LABELS,
  isFunctionDetailComplete,
} from "../fileSync/markdown/functionDetails";
import { hasUsageExample } from "../fileSync/markdown/usageExample";
import {
  isInsideRoot,
  mapSourcePathToDocumentationPath,
} from "../fileSync/paths";
import { findVaultRoot } from "../fileSync/markdown/obsidianLinkUpdates";
import {
  getExportedFunctions,
  getFunctionDescription,
  getSourceFile,
} from "../fileSync/tsParsing";
import {
  getParameterDescriptionChecks,
  hasReturnDescription,
} from "../fileSync/tsParsing/jsDocHealth";

interface HealthFinding {
  filePath: string;
  line: number;
  message: string;
}

interface HealthQuickPickItem extends vscode.QuickPickItem {
  filePath: string;
  line: number;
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
        target: { kind: "markdown" as const, functionName: name, sourceOffset, field: key },
        message: `Missing or unreviewed ${FUNCTION_DETAIL_LABELS[key].toLowerCase()} for ${name}`,
      },
    ];
  });
}

/**
 * Maps a source path to its paired Markdown document.
 * @param sourcePath The source file path.
 * @param projectRoot The project root.
 * @param documentationRoot The documentation root.
 * @param sourceRoots The configured source roots.
 * @returns The paired Markdown path.
 */
function pairedMarkdownPath(
  sourcePath: string,
  projectRoot: string,
  documentationRoot: string,
  sourceRoots: string[],
): string {
  const relativePath = mapSourcePathToDocumentationPath(
    sourcePath,
    projectRoot,
    sourceRoots,
  );
  return path.join(
    documentationRoot,
    relativePath.slice(0, -path.extname(relativePath).length) + ".md",
  );
}

/**
 * Checks source file exclusions and supported extensions.
 * @param filePath The source file path.
 * @param root The project root.
 * @param config The watcher configuration.
 * @returns Whether the file should be excluded from the audit.
 */
function isIgnoredSource(
  filePath: string,
  root: string,
  config: ReturnType<typeof getWatcherConfig>,
): boolean {
  const relative = path.relative(root, filePath);
  const segments = relative.split(path.sep);
  const fileName = path.basename(filePath).toLowerCase();
  const lowerPath = filePath.toLowerCase();

  return (
    segments.some((segment) =>
      config.ignoredDirectories.some(
        (ignored) => ignored.toLowerCase() === segment.toLowerCase(),
      ),
    ) ||
    config.ignoredFiles.some((ignored) => ignored.toLowerCase() === fileName) ||
    config.ignoreFileExtensions.some((suffix) =>
      lowerPath.endsWith(suffix.toLowerCase()),
    ) ||
    !config.sourceFileExtensions.some((extension) =>
      lowerPath.endsWith(extension.toLowerCase()),
    )
  );
}

/**
 * Collects JSDoc and generated section findings for a source file.
 * @param sourcePath The source file path.
 * @param markdownPath The paired Markdown path.
 * @param markdown The Markdown content, if the document exists.
 * @returns The findings for the source and paired document.
 */
function getFindings(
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
    for (const parameter of getParameterDescriptionChecks(node)) {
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

    const section = inspectFunctionSection(markdown, name);
    findings.push(...getContractFindings(name, node.getStart(), markdownPath, section));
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
 * @param documentationRoot The root directory of the documentation.
 * @param documents The collection of markdown file contents.
 * @param availableFiles The list of available documentation files.
 * @param vaultRoot The root directory of the vault, defaults to the documentation root.
 * @param projectLinkAudit Optional project link audit information.
 * @param linkCache Optional cache for documentation links.
 * @returns The health report for the current documentation of the source file.
 * @environment Needs review. Observed imports: `../fileSync/tsParsing`, `../config`, `../fileSync/markdown/documentationHealth`, `../fileSync/tsParsing/jsDocHealth`, `../fileSync/markdown/functionDetails`, `../fileSync/markdown/usageExample`, `node:path`.
 */
export function auditCurrentDocument(
  sourcePath: string,
  markdownPath: string,
  markdown: string | undefined,
  documentationRoot: string,
  documents: MarkdownFileContent[],
  availableFiles: string[],
  vaultRoot = documentationRoot,
  projectLinkAudit?: DocumentationLinkAudit,
  linkCache?: DocumentationLinkCache,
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
  const findings: DocumentationHealthFinding[] = [];
  const documentedFunctions = functions.filter(
    ({ node }) => !!getFunctionDescription(node).trim(),
  );
  const describedFunctions =
    markdown === undefined
      ? []
      : documentedFunctions.filter(({ name, node }) => {
          const section = inspectFunctionSection(markdown, name);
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

    for (const parameter of getParameterDescriptionChecks(node)) {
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
    const section = inspectFunctionSection(markdown, name);
    const contractFindings = getContractFindings(name, node.getStart(), markdownPath, section);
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
        inspectDocumentationLinks(
          [
            ...documents.filter(
              (document) =>
                path.resolve(document.path) !== path.resolve(markdownPath),
            ),
            { path: markdownPath, content: markdown },
          ],
          documentationRoot,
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
    score: calculateDocumentationHealthScore(markdown !== undefined, checks),
    pairedDocument: markdown !== undefined,
    checks,
    findings,
  };
}

interface FileVersion {
  mtimeMs: number;
  ctimeMs: number;
  size: number;
}

interface CachedMarkdown {
  version: FileVersion;
  content: string;
  hash: string;
}

interface ProjectHealthIndex {
  vaultRoot: string;
  documents: MarkdownFileContent[];
  documentsByPath: Map<string, string>;
  hashesByPath: Map<string, string>;
  availableFiles: string[];
  linkAudit: DocumentationLinkAudit;
  fingerprint: string;
}

interface CachedSourceHealth {
  version?: FileVersion;
  hash: string;
  markdownPath: string;
  markdownHash: string | undefined;
  links: string;
  report: DocumentationHealthReport;
}

interface ProjectHealthSnapshot {
  key: string;
  sources: [string, Omit<CachedSourceHealth, "version">][];
  index: {
    fingerprint: string;
    issues: DocumentationLinkAudit["issues"];
    checkedByFile: [string, number][];
  };
}

const PROJECT_HEALTH_CACHE_REVISION = 5;

/**
 * Computes a SHA-256 hash for cached content.
 * @param content The content to hash.
 * @returns The hexadecimal hash.
 */
function hashContent(content: string | Buffer): string {
  return createHash("sha256").update(content).digest("hex");
}

/**
 * Checks whether a value is a non-array object.
 * @param value The value to inspect.
 * @returns Whether the value is a record.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Validates the shared location fields of a cached finding.
 * @param value The cached value to inspect.
 * @returns Whether the value is a valid link issue.
 */
function isFindingLocation(value: unknown): value is Record<string, unknown> {
  return (
    isRecord(value) &&
    typeof value.filePath === "string" &&
    typeof value.line === "number" &&
    Number.isInteger(value.line) &&
    value.line >= 0 &&
    typeof value.destination === "string"
  );
}

function isLinkTarget(value: unknown): boolean {
  return (
    isRecord(value) &&
    value.kind === "link" &&
    (value.format === "markdown" || value.format === "wiki") &&
    typeof value.occurrence === "number" &&
    Number.isInteger(value.occurrence) &&
    value.occurrence >= 0
  );
}

function isLinkIssue(
  value: unknown,
): value is DocumentationLinkAudit["issues"][number] {
  return isFindingLocation(value) && isLinkTarget(value.target);
}

function isFindingTarget(category: string, value: unknown): boolean {
  if (!isRecord(value)) return false;
  if (category === "link") return isLinkTarget(value);
  if (category === "document")
    return value.kind === "document" && typeof value.markdownPath === "string";
  if (
    typeof value.functionName !== "string" ||
    typeof value.sourceOffset !== "number" ||
    !Number.isInteger(value.sourceOffset) ||
    value.sourceOffset < 0
  )
    return false;
  if (category === "jsdoc")
    return value.kind === "jsdoc" &&
      (value.field === "description" ||
        value.field === "return" ||
        (value.field === "parameter" && typeof value.parameterName === "string"));
  if (value.kind !== "markdown") return false;
  if (category === "description") return value.field === "description";
  if (category === "example") return value.field === "example";
  return category === "contract" &&
    typeof value.field === "string" &&
    FUNCTION_DETAIL_KEYS.some((key) => key === value.field);
}

/**
 * Validates a cached documentation health report.
 * @param value The cached value to inspect.
 * @returns Whether the value is a valid health report.
 */
function isHealthReport(value: unknown): value is DocumentationHealthReport {
  if (
    !isRecord(value) ||
    typeof value.score !== "number" ||
    !Number.isFinite(value.score) ||
    value.score < 0 ||
    value.score > 100 ||
    typeof value.pairedDocument !== "boolean" ||
    !Array.isArray(value.checks) ||
    !Array.isArray(value.findings)
  )
    return false;
  return (
    value.checks.every(
      (check: unknown) =>
        isRecord(check) &&
        typeof check.key === "string" &&
        ["jsdoc", "description", "example", "link", "contract"].includes(
          check.key,
        ) &&
        typeof check.label === "string" &&
        typeof check.passed === "number" &&
        Number.isFinite(check.passed) &&
        typeof check.total === "number" &&
        Number.isFinite(check.total) &&
        typeof check.weight === "number" &&
        Number.isFinite(check.weight),
    ) &&
    value.findings.every(
      (finding: unknown) =>
        isFindingLocation(finding) &&
        "category" in finding &&
        typeof finding.category === "string" &&
        [
          "document",
          "jsdoc",
          "description",
          "example",
          "link",
          "contract",
        ].includes(finding.category) &&
        "message" in finding &&
        typeof finding.message === "string" &&
        isFindingTarget(finding.category, finding.target),
    )
  );
}

/**
 * Validates a persisted project health snapshot and its findings.
 * @param value The stored value to inspect.
 * @returns Whether the value is a valid project health snapshot.
 */
function isProjectHealthSnapshot(
  value: unknown,
): value is ProjectHealthSnapshot {
  if (
    !isRecord(value) ||
    typeof value.key !== "string" ||
    !Array.isArray(value.sources) ||
    !isRecord(value.index) ||
    typeof value.index.fingerprint !== "string" ||
    !Array.isArray(value.index.issues) ||
    !value.index.issues.every(isLinkIssue) ||
    !Array.isArray(value.index.checkedByFile)
  )
    return false;
  return (
    value.index.checkedByFile.every(
      (entry: unknown) =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        typeof entry[0] === "string" &&
        Number.isInteger(entry[1]) &&
        entry[1] >= 0,
    ) &&
    value.sources.every((entry: unknown) => {
      if (
        !Array.isArray(entry) ||
        entry.length !== 2 ||
        typeof entry[0] !== "string" ||
        !isRecord(entry[1]) ||
        typeof entry[1].hash !== "string" ||
        typeof entry[1].markdownPath !== "string" ||
        (entry[1].markdownHash !== undefined &&
          typeof entry[1].markdownHash !== "string") ||
        typeof entry[1].links !== "string" ||
        !isHealthReport(entry[1].report)
      )
        return false;
      return entry[1].report.findings.every(
        (finding) =>
          finding.filePath === entry[0] ||
          finding.filePath === entry[1].markdownPath,
      );
    })
  );
}

/**
 * Compares file metadata used to validate cached content.
 * @param first The first file version.
 * @param second The second file version.
 * @returns Whether the versions match.
 */
function sameVersion(first: FileVersion, second: FileVersion): boolean {
  return (
    first.mtimeMs === second.mtimeMs &&
    first.ctimeMs === second.ctimeMs &&
    first.size === second.size
  );
}

export class ProjectHealthCache {
  private key?: string;
  private revision = 0;
  private index?: ProjectHealthIndex;
  private markdown = new Map<string, CachedMarkdown>();
  private sources = new Map<string, CachedSourceHealth>();
  private persistedIndex?: ProjectHealthSnapshot["index"];
  private readonly linkCache = new DocumentationLinkCache();
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(
    private readonly storage?: vscode.Memento,
    private readonly extensionVersion = "",
  ) {}

  get vaultRoot(): string | undefined {
    return this.index?.vaultRoot;
  }

  /**
   * Clears the project health cache, including all stored sources, markdown files, and the index.
   * @environment
   */
  clear(): void {
    this.revision++;
    this.key = undefined;
    this.index = undefined;
    this.markdown.clear();
    this.sources.clear();
    this.persistedIndex = undefined;
    this.linkCache.clear();
  }

  /**
   * Invalidates the cached health information for a specific source file.
   * This will mark the source as needing to be re-audited.
   * @param target The path to the source file to invalidate.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateSource(target: string): void {
    this.revision++;
    for (const filePath of this.sources.keys()) {
      if (isInsideRoot(target, filePath)) {
        const cached = this.sources.get(filePath);
        if (cached)
          this.sources.set(filePath, { ...cached, version: undefined });
      }
    }
  }

  /**
   * Invalidates the cached documentation links for a specific target.
   * This will mark the relevant markdown files as needing to be re-checked.
   * @param target The path to the target whose links should be invalidated.
   * @environment Needs review. Observed imports: `../fileSync/paths`.
   */
  invalidateLinks(target: string): void {
    this.revision++;
    this.index = undefined;
    for (const filePath of this.markdown.keys()) {
      if (isInsideRoot(target, filePath)) this.markdown.delete(filePath);
    }
  }

  /**
   * Performs a full audit of the project's documentation health.
   * This will check all source files and their paired markdown documentation for completeness and correctness.
   * @param signal Optional abort signal to cancel the audit.
   * @returns The aggregated health report for the entire project.
   * @environment Needs review. Observed imports: `../config`, `node:path`, `vscode`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
   */
  async audit(signal?: AbortSignal): Promise<ProjectHealthReport> {
    const config = getWatcherConfig();
    const documentationRoot = path.resolve(config.projectRoot, config.docRoot);
    const sourceRoots = config.srcRoots.map((root) =>
      path.resolve(config.projectRoot, root),
    );
    const key = JSON.stringify([
      PROJECT_HEALTH_CACHE_REVISION,
      this.extensionVersion,
      config.projectRoot,
      documentationRoot,
      sourceRoots,
      INCLUDE_NON_EXPORTED_FUNCTIONS,
    ]);
    const storageKey = `projectHealth:${config.projectRoot}`;
    if (this.key !== key) {
      this.clear();
      const stored = this.storage?.get<unknown>(storageKey);
      if (stored !== undefined) {
        if (!isProjectHealthSnapshot(stored)) {
          console.warn("Ignoring an invalid project health cache.");
        } else if (stored.key === key) {
          this.sources = new Map(stored.sources);
          this.persistedIndex = stored.index;
        }
      }
      this.key = key;
    }
    const revision = this.revision;
    const sourceFiles = new Set<string>();
    for (const root of sourceRoots) {
      const files = await vscode.workspace.findFiles(
        new vscode.RelativePattern(
          vscode.Uri.file(isSourceEntryRoot(root) ? path.dirname(root) : root),
          isSourceEntryRoot(root) ? path.basename(root) : "**/*",
        ),
      );
      signal?.throwIfAborted();
      for (const file of files) {
        if (!isIgnoredSource(file.fsPath, root, config)) {
          sourceFiles.add(path.resolve(file.fsPath));
        }
      }
    }

    let index = this.index;
    let markdownCache = this.markdown;
    if (!index) {
      const documentationFiles = await vscode.workspace.findFiles(
        new vscode.RelativePattern(vscode.Uri.file(documentationRoot), "**/*"),
      );
      const vaultRoot =
        (await findVaultRoot(path.join(documentationRoot, "index.md"))) ??
        documentationRoot;
      const vaultFiles =
        vaultRoot === documentationRoot
          ? documentationFiles
          : await vscode.workspace.findFiles(
              new vscode.RelativePattern(vscode.Uri.file(vaultRoot), "**/*"),
            );
      signal?.throwIfAborted();
      const entries = await Promise.all(
        vaultFiles
          .filter((uri) => uri.fsPath.toLowerCase().endsWith(".md"))
          .map(async (uri) => {
            const filePath = path.resolve(uri.fsPath);
            const version = await fs.stat(filePath);
            const cached = this.markdown.get(filePath);
            if (cached && sameVersion(cached.version, version)) {
              return {
                path: filePath,
                content: cached.content,
                version,
                hash: cached.hash,
              };
            }
            const data = await fs.readFile(filePath);
            return {
              path: filePath,
              content: data.toString("utf8"),
              version,
              hash: hashContent(data),
            };
          }),
      );
      signal?.throwIfAborted();
      markdownCache = new Map(
        entries.map(({ path: filePath, content, version, hash }) => [
          filePath,
          { content, version, hash },
        ]),
      );
      const documents = entries.map(({ path: filePath, content }) => ({
        path: filePath,
        content,
      }));
      const availableFiles = vaultFiles.map((uri) => uri.fsPath);
      const selectedFiles = documentationFiles.map((uri) =>
        path.resolve(uri.fsPath),
      );
      const fingerprint = hashContent(
        JSON.stringify([
          documentationRoot,
          vaultRoot,
          entries
            .map(({ path: filePath, hash }): [string, string] => [
              filePath,
              hash,
            ])
            .sort(([first], [second]) => first.localeCompare(second)),
          availableFiles.map((filePath) => path.resolve(filePath)).sort(),
          [...selectedFiles].sort(),
        ]),
      );
      const selected = new Set(selectedFiles);
      const persisted = this.persistedIndex;
      const linkAudit =
        persisted?.fingerprint === fingerprint &&
        persisted.issues.every((issue) =>
          selected.has(path.resolve(issue.filePath)),
        ) &&
        persisted.checkedByFile.every(([filePath]) =>
          selected.has(path.resolve(filePath)),
        )
          ? {
              issues: persisted.issues,
              checkedByFile: new Map(persisted.checkedByFile),
            }
          : inspectDocumentationLinks(
              documents,
              documentationRoot,
              availableFiles,
              selectedFiles,
              vaultRoot,
              this.linkCache,
            );
      index = {
        vaultRoot,
        documents,
        documentsByPath: new Map(
          documents.map((document) => [document.path, document.content]),
        ),
        hashesByPath: new Map(
          entries.map(({ path: filePath, hash }) => [filePath, hash]),
        ),
        availableFiles,
        linkAudit,
        fingerprint,
      };
    }
    const issuesByFile = new Map<string, DocumentationLinkAudit["issues"]>();
    for (const issue of index.linkAudit.issues) {
      const filePath = path.resolve(issue.filePath);
      const issues = issuesByFile.get(filePath) ?? [];
      issues.push(issue);
      issuesByFile.set(filePath, issues);
    }
    const reports: DocumentationHealthReport[] = [];
    const sources = new Map<string, CachedSourceHealth>();
    for (const sourcePath of sourceFiles) {
      signal?.throwIfAborted();
      const version = await fs.stat(sourcePath);
      const markdownPath = pairedMarkdownPath(
        sourcePath,
        config.projectRoot,
        documentationRoot,
        sourceRoots,
      );
      const markdown = index.documentsByPath.get(markdownPath);
      const markdownHash = index.hashesByPath.get(markdownPath);
      const links = JSON.stringify([
        index.linkAudit.checkedByFile.get(markdownPath) ?? 0,
        issuesByFile.get(markdownPath) ?? [],
      ]);
      const cached = this.sources.get(sourcePath);
      const hash =
        cached?.version && sameVersion(cached.version, version)
          ? cached.hash
          : hashContent(await fs.readFile(sourcePath));
      signal?.throwIfAborted();
      const report =
        cached &&
        cached.hash === hash &&
        cached.markdownPath === markdownPath &&
        cached.markdownHash === markdownHash &&
        cached.links === links
          ? cached.report
          : auditCurrentDocument(
              sourcePath,
              markdownPath,
              markdown,
              documentationRoot,
              index.documents,
              index.availableFiles,
              index.vaultRoot,
              index.linkAudit,
            );
      reports.push(report);
      sources.set(sourcePath, {
        version,
        hash,
        markdownPath,
        markdownHash,
        links,
        report,
      });
      await new Promise<void>((resolve) => setImmediate(resolve));
    }
    signal?.throwIfAborted();
    if (revision !== this.revision) {
      throw new Error("Project health cache changed during the audit.");
    }
    const snapshot: ProjectHealthSnapshot = {
      key,
      sources: [...sources].map(
        ([filePath, { hash, markdownPath, markdownHash, links, report }]) => [
          filePath,
          { hash, markdownPath, markdownHash, links, report },
        ],
      ),
      index: {
        fingerprint: index.fingerprint,
        issues: index.linkAudit.issues,
        checkedByFile: [...index.linkAudit.checkedByFile],
      },
    };
    if (this.storage) {
      const storage = this.storage;
      const write = this.writeQueue.then(async () => {
        signal?.throwIfAborted();
        if (revision !== this.revision)
          throw new Error("Project health cache changed during the audit.");
        await storage.update(storageKey, snapshot);
      });
      this.writeQueue = write.then(
        () => undefined,
        () => undefined,
      );
      await write;
      signal?.throwIfAborted();
      if (revision !== this.revision)
        throw new Error("Project health cache changed during the audit.");
    }
    this.index = index;
    this.markdown = markdownCache;
    this.sources = sources;
    this.persistedIndex = snapshot.index;
    const report = summarizeProjectHealth(
      reports,
      [
        ...reports.flatMap((report) =>
          report.findings.filter((finding) => finding.category !== "link"),
        ),
        ...index.linkAudit.issues.map(
          (issue): DocumentationHealthFinding => ({
            ...issue,
            category: "link",
            message: `Broken internal link: ${issue.destination}`,
          }),
        ),
      ],
      config.projectRoot,
    );
    const sourcesByMarkdown = new Map<string, string | undefined>();
    for (const [sourcePath, source] of sources) {
      const markdownPath = path.resolve(source.markdownPath);
      if (sourcesByMarkdown.has(markdownPath))
        sourcesByMarkdown.set(markdownPath, undefined);
      else sourcesByMarkdown.set(markdownPath, sourcePath);
    }
    for (const file of report.files) {
      const sourceFilePath = sourcesByMarkdown.get(file.filePath);
      if (sourceFilePath) file.sourceFilePath = sourceFilePath;
    }
    return report;
  }
}

/**
 * Audits the documentation for all source files and their paired markdown documentation.
 * This will check for missing or incomplete JSDoc comments and broken internal links.
 * @returns A promise that resolves when the audit is complete.
 * @environment Needs review. Observed imports: `../config`, `vscode`, `node:path`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
 */
export async function auditDocumentation(): Promise<void> {
  const config = getWatcherConfig();
  if (!config.srcRoots.length) {
    void vscode.window.showWarningMessage(
      "Configure at least one source root before checking documentation health.",
    );
    return;
  }

  await vscode.window.withProgress(
    {
      location: vscode.ProgressLocation.Notification,
      title: "Checking documentation health",
    },
    async () => {
      const documentationRoot = path.resolve(
        config.projectRoot,
        config.docRoot,
      );
      const sourceRoots = config.srcRoots.map((root) =>
        path.resolve(config.projectRoot, root),
      );
      const sourceFiles = new Set<string>();
      for (const root of sourceRoots) {
        const rootUri = vscode.Uri.file(
          isSourceEntryRoot(root) ? path.dirname(root) : root,
        );
        const files = await vscode.workspace.findFiles(
          new vscode.RelativePattern(
            rootUri,
            isSourceEntryRoot(root) ? path.basename(root) : "**/*",
          ),
        );
        for (const file of files) {
          if (!isIgnoredSource(file.fsPath, root, config)) {
            sourceFiles.add(path.resolve(file.fsPath));
          }
        }
      }

      const documentationFiles = await vscode.workspace.findFiles(
        new vscode.RelativePattern(vscode.Uri.file(documentationRoot), "**/*"),
      );
      const vaultRoot =
        (await findVaultRoot(path.join(documentationRoot, "index.md"))) ??
        documentationRoot;
      const vaultFiles =
        vaultRoot === documentationRoot
          ? documentationFiles
          : await vscode.workspace.findFiles(
              new vscode.RelativePattern(vscode.Uri.file(vaultRoot), "**/*"),
            );
      const documents = await Promise.all(
        vaultFiles
          .filter((uri) => uri.fsPath.toLowerCase().endsWith(".md"))
          .map(async (uri) => ({
            path: path.resolve(uri.fsPath),
            content: await fs.readFile(uri.fsPath, "utf8"),
          })),
      );
      const documentsByPath = new Map(
        documents.map(({ path: filePath, content }) => [filePath, content]),
      );
      const findings: HealthFinding[] = [];

      for (const sourcePath of sourceFiles) {
        const markdownPath = pairedMarkdownPath(
          sourcePath,
          config.projectRoot,
          documentationRoot,
          sourceRoots,
        );
        findings.push(
          ...getFindings(
            sourcePath,
            markdownPath,
            documentsByPath.get(markdownPath),
          ),
        );
      }

      findings.push(
        ...inspectDocumentationLinks(
          documents,
          documentationRoot,
          vaultFiles.map((uri) => uri.fsPath),
          documentationFiles.map((uri) => uri.fsPath),
          vaultRoot,
        ).issues.map(({ filePath, line, destination }) => ({
          filePath,
          line,
          message: `Broken internal link: ${destination}`,
        })),
      );
      findings.sort(
        (a, b) =>
          a.filePath.localeCompare(b.filePath) ||
          a.line - b.line ||
          a.message.localeCompare(b.message),
      );

      if (!findings.length) {
        void vscode.window.showInformationMessage(
          "Documentation health check found no issues.",
        );
        return;
      }

      const items: HealthQuickPickItem[] = findings.map((finding) => ({
        label: finding.message,
        description: `${path.relative(config.projectRoot, finding.filePath)}:${finding.line + 1}`,
        filePath: finding.filePath,
        line: finding.line,
      }));
      const selected = await vscode.window.showQuickPick(items, {
        placeHolder: `${findings.length} documentation issue(s) found. Select one to open it.`,
        matchOnDescription: true,
      });
      if (!selected) return;

      const document = await vscode.workspace.openTextDocument(
        vscode.Uri.file(selected.filePath),
      );
      const position = new vscode.Position(selected.line, 0);
      await vscode.window.showTextDocument(document, {
        selection: new vscode.Range(position, position),
      });
    },
  );
}
