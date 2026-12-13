import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { ProgressSummaryLayout } from "./ProgressSummaryLayout";
import type {
  DocumentationHealthFinding,
  DocumentationHealthReport,
  ProjectHealthReport,
} from "../../../fileSync/markdown/documentationHealth";

export type HealthSeverity = "error" | "warning" | "info";

const findingSeverities: Record<
  DocumentationHealthFinding["category"],
  HealthSeverity
> = {
  document: "error",
  link: "error",
  jsdoc: "warning",
  description: "warning",
  contract: "warning",
  example: "info",
};

function completionTone(completion: number | undefined) {
  if (completion === undefined) return undefined;
  if (completion <= 50) return "error";
  if (completion <= 75) return "warning";
  if (completion < 100) return "info";
  return "success";
}

function fileSeverity(findings: DocumentationHealthFinding[]) {
  const severities = findings.map(
    (finding) => findingSeverities[finding.category],
  );
  return (["error", "warning", "info"] as const).find((severity) =>
    severities.includes(severity),
  );
}

/**
 * Summarizes the health issues of a documentation file, providing the count and severity of findings.
 * @param document The documentation health report for the file.
 * @returns An object containing the count of findings and the highest severity among them.
 * @environment Needs review. Observed imports: `../../../fileSync/markdown/documentationHealth`.
 */
export function summarizeDocumentHealthIssues(
  document?: DocumentationHealthReport,
): { count: number; severity?: HealthSeverity } {
  const findings = document?.findings ?? [];
  return { count: findings.length, severity: fileSeverity(findings) };
}

interface HealthSummaryProps {
  report?: DocumentationHealthReport;
  error?: string;
  compact?: boolean;
  readOnly?: boolean;
  onOpenFinding(index: number): void;
}

/**
 * Shortens a finding path to its last two components.
 * @param filePath The finding's file path.
 * @returns The shortened display path.
 */
function displayPath(filePath: string): string {
  return filePath.replace(/\\/g, "/").split("/").slice(-2).join("/");
}

function findingMessage(finding: DocumentationHealthFinding): string {
  const target = finding.target;
  if (target.kind !== "jsdoc" && target.kind !== "markdown") {
    return finding.message;
  }
  const suffix = `${target.kind === "jsdoc" && target.field === "parameter" ? " in " : " for "}${target.functionName}`;
  return finding.message.endsWith(suffix)
    ? finding.message.slice(0, -suffix.length)
    : finding.message;
}

function HealthSummaryShell({
  label,
  score,
  compact,
  loading,
  children,
}: {
  label: "Document health" | "Project health";
  score?: number;
  compact: boolean;
  loading?: boolean;
  children: ReactNode;
}) {
  return (
    <ProgressSummaryLayout
      label={
        <>
          {label}{" "}
          <span className="health-heading-detail">(documentation checks):</span>
        </>
      }
      progressLabel={label}
      valueLabel={score === undefined ? "—" : `${score}%`}
      value={score}
      compact={compact}
      busy={loading}
      tone={completionTone(score)}
      health
    >
      {children}
    </ProgressSummaryLayout>
  );
}

/**
 * Displays document health checks and navigable findings.
 * @param param1 The health summary properties.
 * @param param1.report The document health report, if available.
 * @param param1.error An audit error to display.
 * @param param1.compact Whether to hide the details.
 * @param param1.readOnly Whether finding navigation is disabled.
 * @param param1.onOpenFinding Opens a finding by its report index.
 * @returns The document health summary.
 * @environment
 */
export function HealthSummary({
  report,
  error,
  compact = false,
  readOnly = false,
  onOpenFinding,
}: HealthSummaryProps) {
  const issues = report?.findings.length ?? 0;

  return (
    <HealthSummaryShell
      label="Document health"
      score={report?.score}
      compact={compact}
    >
      <span className="muted completion-caption">
        {error
          ? `Health audit failed: ${error}`
          : !report
            ? "Open a watched source file to check documentation health."
            : !report.pairedDocument
              ? "Paired documentation is missing."
              : issues
                ? `${issues} issue${issues === 1 ? "" : "s"} found. Test results are not included.`
                : "No documentation issues found. Test results are not included."}
      </span>
      {report && (
        <details className="health-audit">
          <summary className="muted completion-caption completion-toggle">
            View audit
          </summary>
          <ul className="health-checks">
            {report.checks.map((check) => (
              <li
                key={check.key}
                data-health-tone={completionTone(
                  check.total ? (check.passed / check.total) * 100 : undefined,
                )}
              >
                <span>{check.label}</span>
                <span>
                  {check.total ? `${check.passed}/${check.total}` : "N/A"}
                </span>
              </li>
            ))}
          </ul>
          <div className="health-audit-content native-scrollbar">
            {report.findings.length ? (
              <ul className="health-findings">
                {report.findings.map((finding, index) => (
                  <li
                    key={`${finding.category}-${finding.filePath}-${finding.line}-${index}`}
                  >
                    <button
                      type="button"
                      className="health-finding-link"
                      data-health-tone={findingSeverities[finding.category]}
                      title={`Severity: ${findingSeverities[finding.category]}`}
                      disabled={readOnly}
                      onClick={() => onOpenFinding(index)}
                    >
                      <span>{findingMessage(finding)}</span>
                      <span className="health-finding-location muted">
                        <span>
                          {displayPath(finding.filePath)}:{finding.line + 1}
                        </span>
                        {(finding.target.kind === "jsdoc" ||
                          finding.target.kind === "markdown") && (
                          <span>{finding.target.functionName}</span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted health-audit-empty">
                All applicable documentation checks passed.
              </p>
            )}
          </div>
        </details>
      )}
    </HealthSummaryShell>
  );
}

/**
 * Displays project health and an expandable list of affected files.
 * @param param1 The project health summary properties.
 * @param param1.report The latest available project health report.
 * @param param1.error An audit error to display.
 * @param param1.loading Whether an audit is in progress.
 * @param param1.compact Whether to hide the details.
 * @param param1.onOpenFile Opens an affected file by its report index.
 * @returns The project health summary.
 * @environment Needs review. Observed imports: `react`, `react-dom`. Observed runtime references: `document`, `window`.
 */
export function ProjectHealthSummary({
  report,
  error,
  loading,
  compact = false,
  onOpenFile,
}: {
  report?: ProjectHealthReport;
  error?: string;
  loading?: boolean;
  compact?: boolean;
  onOpenFile(index: number): void;
}) {
  const tooltipId = useId();
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState<{ index: number; top: number }>();
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const cancelPopup = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = undefined;
    setHovered(undefined);
  };
  const schedulePopup = (index: number, element: HTMLElement) => {
    clearTimeout(hoverTimer.current);
    setHovered(undefined);
    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = undefined;
      setHovered({ index, top: element.getBoundingClientRect().bottom });
    }, 1000);
  };
  const filesSignature = JSON.stringify(report?.files);
  useEffect(() => {
    cancelPopup();
    return () => clearTimeout(hoverTimer.current);
  }, [compact, filesSignature]);
  const hoveredFile =
    hovered === undefined ? undefined : report?.files[hovered.index];
  return (
    <HealthSummaryShell
      label="Project health"
      score={report?.score}
      compact={compact}
      loading={loading}
    >
      <span className="muted completion-caption">
        {error && !report
          ? `Health audit failed: ${error}`
          : !report
            ? "Checking project documentation health…"
            : !report.sourceCount
              ? "No watched source files to score."
              : report.files.length
                ? `${report.files.length} file${report.files.length === 1 ? "" : "s"} with documentation issues.`
                : "No documentation issues found."}
      </span>
      {error && report && (
        <span className="error completion-caption" role="status">
          Health audit failed: {error}
        </span>
      )}
      {!!report?.files.length && (
        <details
          className="health-audit"
          open={expanded}
          onToggle={(event) => {
            const open = event.currentTarget.open;
            setExpanded(open);
            if (!open) cancelPopup();
          }}
        >
          <summary className="muted completion-caption completion-toggle">
            View affected files
          </summary>
          <div
            className="health-audit-content health-affected-files native-scrollbar"
            onScroll={cancelPopup}
          >
            <ul className="health-findings">
              {report.files.map((file, index) => (
                <li key={file.filePath}>
                  <button
                    type="button"
                    className="health-finding-link"
                    data-health-tone={fileSeverity(file.findings)}
                    onClick={() => onOpenFile(index)}
                    aria-describedby={
                      hovered?.index === index && file.findings?.length
                        ? tooltipId
                        : undefined
                    }
                    onMouseEnter={(event) =>
                      schedulePopup(index, event.currentTarget)
                    }
                    onFocus={(event) =>
                      schedulePopup(index, event.currentTarget)
                    }
                    onBlur={cancelPopup}
                    onMouseLeave={cancelPopup}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") cancelPopup();
                    }}
                  >
                    <span className="health-file-path">
                      {file.label.split("/").map((part, partIndex, parts) => (
                        <Fragment key={partIndex}>
                          {part}
                          {partIndex < parts.length - 1 && (
                            <>
                              {"/"}
                              <wbr />
                            </>
                          )}
                        </Fragment>
                      ))}
                    </span>
                    <span className="muted">
                      {file.issueCount} issue
                      {file.issueCount === 1 ? "" : "s"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </details>
      )}
      {!compact &&
        !!hoveredFile?.findings?.length &&
        hovered &&
        createPortal(
          <div
            id={tooltipId}
            role="tooltip"
            className="health-issues-popup native-scrollbar"
            style={{
              top: `${Math.min(hovered.top, window.innerHeight / 2)}px`,
            }}
          >
            <strong>{hoveredFile.label}</strong>
            <ul>
              {hoveredFile.findings.map((finding, index) => (
                <li
                  key={index}
                  data-health-tone={findingSeverities[finding.category]}
                >
                  {finding.message}{" "}
                  <span className="muted">(line {finding.line + 1})</span>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </HealthSummaryShell>
  );
}
