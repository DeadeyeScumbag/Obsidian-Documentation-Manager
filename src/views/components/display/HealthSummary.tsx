import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type {
  DocumentationHealthReport,
  ProjectHealthReport,
} from "../../../fileSync/markdown/documentationHealth";

interface HealthSummaryProps {
  report?: DocumentationHealthReport;
  error?: string;
  compact?: boolean;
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

/**
 * Displays document health checks and navigable findings.
 * @param param1 The health summary properties.
 * @param param1.report The document health report, if available.
 * @param param1.error An audit error to display.
 * @param param1.compact Whether to hide the details.
 * @param param1.onOpenFinding Opens a finding by its report index.
 * @returns The document health summary.
 */
export function HealthSummary({
  report,
  error,
  compact = false,
  onOpenFinding,
}: HealthSummaryProps) {
  const issues = report?.findings.length ?? 0;

  return (
    <div className="completion completion-summary health-summary">
      <div
        className="completion-reveal"
        data-expanded={!compact}
        aria-hidden={compact}
        inert={compact}
      >
        <div className="completion-heading">
          <span>Document health (documentation checks):</span>
          <strong>{report ? `${report.score}%` : "—"}</strong>
        </div>
      </div>
      <progress
        className="health-progress"
        aria-label="Document health"
        max={100}
        value={report?.score}
      />
      <div
        className="completion-reveal"
        data-expanded={!compact}
        aria-hidden={compact}
        inert={compact}
      >
        <div className="completion-caption-content">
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
              <div className="health-audit-content">
                <ul className="health-checks">
                  {report.checks.map((check) => (
                    <li key={check.key}>
                      <span>{check.label}</span>
                      <span className="muted">
                        {check.total ? `${check.passed}/${check.total}` : "N/A"}
                      </span>
                    </li>
                  ))}
                </ul>
                {report.findings.length ? (
                  <ul className="health-findings">
                    {report.findings.map((finding, index) => (
                      <li
                        key={`${finding.category}-${finding.filePath}-${finding.line}-${index}`}
                      >
                        <button
                          type="button"
                          className="health-finding-link"
                          onClick={() => onOpenFinding(index)}
                        >
                          <span>{finding.message}</span>
                          <span className="muted">
                            {displayPath(finding.filePath)}:{finding.line + 1}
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
        </div>
      </div>
    </div>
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
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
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
  const hoveredFile = hovered === undefined ? undefined : report?.files[hovered.index];
  return (
    <div
      className="completion completion-summary health-summary"
      aria-busy={loading}
    >
      <div
        className="completion-reveal"
        data-expanded={!compact}
        aria-hidden={compact}
        inert={compact}
      >
        <div className="completion-heading">
          <span>Project health (documentation checks):</span>
          <strong>
            {report?.score === undefined ? "—" : `${report.score}%`}
          </strong>
        </div>
      </div>
      <progress
        className="health-progress"
        aria-label="Project health"
        max={100}
        value={report?.score}
      />
      <div
        className="completion-reveal"
        data-expanded={!compact}
        aria-hidden={compact}
        inert={compact}
      >
        <div className="completion-caption-content">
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
            <details className="health-audit" open={expanded} onToggle={(event) => {
              const open = event.currentTarget.open;
              setExpanded(open);
              if (!open) cancelPopup();
            }}>
              <summary className="muted completion-caption completion-toggle">
                View affected files
              </summary>
              <div className="health-audit-content health-affected-files" onScroll={cancelPopup}>
                <ul className="health-findings">
                  {report.files.map((file, index) => (
                    <li key={file.filePath}>
                      <button
                        type="button"
                        className="health-finding-link"
                        onClick={() => onOpenFile(index)}
                        aria-describedby={hovered?.index === index && file.findings?.length ? tooltipId : undefined}
                        onMouseEnter={(event) => schedulePopup(index, event.currentTarget)}
                        onFocus={(event) => schedulePopup(index, event.currentTarget)}
                        onBlur={cancelPopup}
                        onMouseLeave={(event) => {
                          if (!(event.relatedTarget instanceof Node) || !document.getElementById(tooltipId)?.contains(event.relatedTarget)) cancelPopup();
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Escape") cancelPopup();
                        }}
                      >
                        <span>{file.label}</span>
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
          {!compact && !!hoveredFile?.findings?.length && hovered && createPortal(
            <div
              id={tooltipId}
              role="tooltip"
              className="health-issues-popup"
              style={{ top: `${Math.min(hovered.top, window.innerHeight / 2)}px` }}
              onMouseLeave={cancelPopup}
              onClick={(event) => event.stopPropagation()}
            >
              <strong>{hoveredFile.label}</strong>
              <ul>
                {hoveredFile.findings.map((finding, index) => (
                  <li key={index}>{finding.message} <span className="muted">(line {finding.line + 1})</span></li>
                ))}
              </ul>
            </div>,
            document.body,
          )}
        </div>
      </div>
    </div>
  );
}
