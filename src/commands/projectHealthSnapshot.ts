import { isRecord } from "../isRecord";
import type {
  DocumentationHealthReport,
  DocumentationLinkAudit,
} from "../fileSync/markdown/documentationHealth";
import { FUNC_DETAIL_KEYS } from "../fileSync/markdown/functionDetails";

export interface FileVersion {
  mtimeMs: number;
  ctimeMs: number;
  size: number;
}

export interface CachedSourceHealth {
  version?: FileVersion;
  hash: string;
  markdownPath: string;
  markdownHash: string | undefined;
  links: string;
  report: DocumentationHealthReport;
}

export interface ProjectHealthSnapshot {
  key: string;
  sources: [string, Omit<CachedSourceHealth, "version">][];
  index: {
    fingerprint: string;
    issues: DocumentationLinkAudit["issues"];
    checkedByFile: [string, number][];
  };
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
    return (
      value.kind === "jsdoc" &&
      (value.field === "description" ||
        value.field === "return" ||
        (value.field === "parameter" &&
          typeof value.parameterName === "string"))
    );
  if (value.kind !== "markdown") return false;
  if (category === "description") return value.field === "description";
  if (category === "example") return value.field === "example";
  return (
    category === "contract" &&
    typeof value.field === "string" &&
    FUNC_DETAIL_KEYS.some((key) => key === value.field)
  );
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
 * @environment Needs review. Observed imports: `../isRecord`.
 */
export function isProjectHealthSnapshot(
  value: unknown,
): value is ProjectHealthSnapshot {
  if (
    !isRecord(value) ||
    typeof value.key !== "string" ||
    !isProjectHealthSources(value.sources) ||
    !isProjectHealthIndex(value.index)
  )
    return false;
  return true;
}

/**
 * Validates a persisted project health index.
 * @param value The value to validate as a project health index.
 * @returns Whether the value is a valid project health index.
 * @environment Needs review. Observed imports: `../isRecord`.
 */
export function isProjectHealthIndex(
  value: unknown,
): value is ProjectHealthSnapshot["index"] {
  return (
    isRecord(value) &&
    typeof value.fingerprint === "string" &&
    Array.isArray(value.issues) &&
    value.issues.every(isLinkIssue) &&
    Array.isArray(value.checkedByFile) &&
    value.checkedByFile.every(
      (entry: unknown) =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        typeof entry[0] === "string" &&
        Number.isInteger(entry[1]) &&
        entry[1] >= 0,
    )
  );
}

/**
 * Validates a persisted project health sources array.
 * @param value The value to validate as project health sources.
 * @returns Whether the value is a valid project health sources array.
 * @environment Needs review. Observed imports: `../isRecord`.
 */
export function isProjectHealthSources(
  value: unknown,
): value is ProjectHealthSnapshot["sources"] {
  return (
    Array.isArray(value) &&
    value.every((entry: unknown) => {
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
