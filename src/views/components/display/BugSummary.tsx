import type { BugDashboardReport } from "../../bugDashboard";

export type BugLinkTarget = "source" | "documentation" | "github";

/**
 * Renders a summary of bugs from the bug dashboard report, including local and GitHub issues, with options to open the relevant source, documentation, or GitHub page.
 * @param param1 The props object.
 * @param param1.report The bug dashboard report containing local and GitHub bugs.
 * @param param1.loading Whether the bug summary is currently loading.
 * @param param1.compact Whether to render the summary in a compact mode.
 * @param param1.onOpen Callback to open a specific bug location.
 * @returns The rendered bug summary component.
 * @environment Needs review. Observed imports: `../../bugDashboard`.
 */
export function BugSummary({
  report,
  loading = false,
  compact = false,
  onOpen,
}: {
  report?: BugDashboardReport;
  loading?: boolean;
  compact?: boolean;
  onOpen(index: number, location: number, target: BugLinkTarget): void;
}) {
  return (
    <div aria-busy={loading}>
      <p className="muted completion-caption" role="status">
        {loading
          ? "Refreshing bugs…"
          : report
            ? `${report.bugs.length} active bug${report.bugs.length === 1 ? "" : "s"}.`
            : "Refresh to discover JSDoc and GitHub bugs."}
        {report?.stale &&
          (report.checkedAt
            ? " Cached results may be stale."
            : " Results may be incomplete.")}
      </p>
      {report?.error && (
        <p className="error" role="alert">
          {report.error}
        </p>
      )}
      {report?.localError && (
        <p className="error" role="alert">
          {report.localError}
        </p>
      )}
      {!compact && report && (
        <>
          <p className="muted completion-caption">
            GitHub label: {report.label}
            {report.checkedAt &&
              ` · Last checked ${new Date(report.checkedAt).toLocaleString()}`}
          </p>
          <ul className="health-findings health-audit-content native-scrollbar">
            {report.bugs.map((bug, index) => (
              <li key={bug.key} className="bug-entry">
                <strong>{bug.title}</strong>
                <span className="muted">
                  {" "}
                  ·{" "}
                  {bug.status === "local"
                    ? "JSDoc"
                    : bug.status === "open"
                      ? "GitHub: open"
                      : "GitHub: unverified"}
                </span>
                {bug.descriptions
                  .filter((description) => description !== bug.title)
                  .map((description) => (
                    <p key={description}>{description}</p>
                  ))}
                <div className="bug-locations">
                  {bug.issueUrl && (
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => onOpen(index, 0, "github")}
                    >
                      GitHub{bug.issueNumber ? ` #${bug.issueNumber}` : ""}
                    </button>
                  )}
                  {bug.locations.map((location, locationIndex) => (
                    <div
                      className="bug-locations"
                      key={`${location.sourcePath}:${location.functionName ?? ""}`}
                    >
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => onOpen(index, locationIndex, "source")}
                      >
                        {location.functionName ?? "File"} ·{" "}
                        {location.sourcePath
                          .replace(/\\/g, "/")
                          .split("/")
                          .slice(-2)
                          .join("/")}
                      </button>
                      {location.documentationPath && (
                        <button
                          type="button"
                          disabled={loading}
                          aria-label={`Open documentation for ${location.functionName ?? location.sourcePath}`}
                          onClick={() =>
                            onOpen(index, locationIndex, "documentation")
                          }
                        >
                          Documentation
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
