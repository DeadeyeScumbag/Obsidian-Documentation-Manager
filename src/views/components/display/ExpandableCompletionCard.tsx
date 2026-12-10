import { useId, useState } from "react";
import type { ReactNode } from "react";
import { PanelCard } from "../layout/PanelCard";

interface ExpandableCompletionCardProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  summary(expanded: boolean): ReactNode;
  children?: ReactNode;
}

/**
 * Displays a completion card with an expandable details area.
 * @param param1 The card properties.
 * @param param1.title The card title.
 * @param param1.subtitle An optional subtitle.
 * @param param1.actions Optional actions shown beside the title.
 * @param param1.summary Renders the summary for the current expansion state.
 * @param param1.children The expandable detail content.
 * @returns The expandable completion card.
 * @environment Needs review. Observed imports: `react`, `../layout/PanelCard`.
 */
export function ExpandableCompletionCard({
  title,
  subtitle,
  actions,
  summary,
  children,
}: ExpandableCompletionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const cardTitle = subtitle ? `${title}: ${subtitle}` : title;

  return (
    <PanelCard
      className="status-card"
      onClick={(event) => {
        const target = event.target;
        if (
          target instanceof Element &&
          target.closest(
            "button, a, input, select, textarea, label, summary, [contenteditable], [role='button'], [role='link']",
          )
        )
          return;
        setExpanded((current) => !current);
      }}
    >
      <div className="section-heading completion-card-heading">
        <h2>
          <button
            type="button"
            className="completion-card-toggle"
            aria-label={`${expanded ? "Collapse" : "Expand"} ${cardTitle} details`}
            aria-expanded={expanded}
            aria-controls={detailsId}
            title={cardTitle}
            onClick={() => setExpanded((current) => !current)}
          >
            <svg
              className="completion-card-chevron"
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path
                d="M4 2l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <span className="completion-card-title">
              <span>
                {title}
                {subtitle && ":"}
              </span>
              {subtitle && (
                <span className="muted completion-card-subtitle">
                  {subtitle}
                </span>
              )}
            </span>
          </button>
        </h2>
        {actions && <div className="completion-card-actions">{actions}</div>}
      </div>
      {summary(expanded)}
      <div
        id={detailsId}
        className="completion-card-details"
        data-expanded={expanded}
        aria-hidden={!expanded}
        inert={!expanded}
        hidden={children == null}
      >
        <div className="completion-card-details-content">
          <div className="completion-card-details-inner">{children}</div>
        </div>
      </div>
    </PanelCard>
  );
}
