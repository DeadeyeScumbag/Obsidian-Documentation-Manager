import type { ReactNode } from "react";

/**
 *
 * @param param1
 * @param param1.label
 * @param param1.progressLabel
 * @param param1.valueLabel
 * @param param1.value
 * @param param1.compact
 * @param param1.busy
 * @param param1.tone
 * @param param1.health
 * @param param1.children
 * @param param1.footer
 * @returns
 * @environment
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
