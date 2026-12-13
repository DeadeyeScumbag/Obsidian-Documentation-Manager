import type { ReactNode } from "react";

/**
 * Renders a progress summary layout with a label, progress bar, value, and optional children and footer.
 * @param param1 The props object.
 * @param param1.label The main label for the progress summary.
 * @param param1.progressLabel The label for the progress bar.
 * @param param1.valueLabel The label for the value display.
 * @param param1.value The numeric value of the progress.
 * @param param1.compact Whether to render the layout in compact mode.
 * @param param1.busy Whether the layout is in a busy/loading state.
 * @param param1.tone The tone of the value display (e.g., "error", "warning", "info").
 * @param param1.health Whether the layout represents health status.
 * @param param1.children The content to display within the layout.
 * @param param1.footer The footer content for the layout.
 * @returns The rendered progress summary layout component.
 * @environment Needs review. Observed imports: `react`.
 */
export function ProgressSummaryLayout({
  label,
  progressLabel,
  valueLabel,
  value,
  compact,
  busy,
  tone,
  health,
  children,
  footer,
}: {
  label: ReactNode;
  progressLabel: string;
  valueLabel: string;
  value?: number;
  compact: boolean;
  busy?: boolean;
  tone?: string;
  health?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div
      className={`completion completion-summary${health ? " health-summary" : ""}`}
      aria-busy={busy}
    >
      <div
        className="completion-reveal"
        data-expanded={!compact}
        aria-hidden={compact}
        inert={compact}
      >
        <div className="completion-heading">
          <span>{label}</span>
          <strong data-health-tone={tone}>{valueLabel}</strong>
        </div>
      </div>
      <progress
        className={health ? "health-progress" : undefined}
        aria-label={progressLabel}
        max={100}
        value={value}
      />
      <div
        className="completion-reveal"
        data-expanded={!compact}
        aria-hidden={compact}
        inert={compact}
      >
        <div className="completion-caption-content">{children}</div>
      </div>
      {footer}
    </div>
  );
}
