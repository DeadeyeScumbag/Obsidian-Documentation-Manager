import type { HealthSeverity } from "../display/HealthSummary";

export type PanelTab = "todo" | "dashboard" | "doc-health" | "bugs";

interface PanelTabsProps {
  activeTab: PanelTab;
  bugCount?: number;
  healthCount: number;
  healthSeverity?: HealthSeverity;
  saveStatus: string;
  saveError: boolean;
  onChange(tab: PanelTab): void;
}

/**
 * Renders dashboard tabs and the current save status.
 * @param param1 The tab properties.
 * @param param1.activeTab The selected tab.
 * @param param1.bugCount The number of active bugs, when known.
 * @param param1.healthCount The number of current document health issues.
 * @param param1.healthSeverity The highest current document health severity.
 * @param param1.saveStatus The save status message.
 * @param param1.saveError Whether the save status represents an error.
 * @param param1.onChange Receives the newly selected tab.
 * @returns The tab navigation.
 * @environment node
 */
export function PanelTabs({
  activeTab,
  bugCount,
  healthCount,
  healthSeverity,
  saveStatus,
  saveError,
  onChange,
}: PanelTabsProps) {
  const unsaved = saveStatus === "Unsaved changes" && !saveError;
  return (
    <nav className="panel-tabs" role="tablist" aria-label="ODM panel">
      <button
        id="todo-tab"
        type="button"
        role="tab"
        aria-selected={activeTab === "todo"}
        aria-controls="todo-panel"
        onClick={() => onChange("todo")}
      >
        To Do
      </button>
      <button
        id="dashboard-tab"
        type="button"
        role="tab"
        aria-label={unsaved ? `Props, ${saveStatus}` : undefined}
        aria-selected={activeTab === "dashboard"}
        aria-controls="dashboard-panel"
        onClick={() => onChange("dashboard")}
      >
        <span>Props</span>
        {unsaved ? (
          <span className="tab-count-badge tab-unsaved-badge" role="status" title={saveStatus}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true" focusable="false">
              <path d="M12 5v9M12 19h.01" />
            </svg>
            <span className="visually-hidden">{saveStatus}</span>
          </span>
        ) : (
          <span
            className={`tab-save-status ${saveError ? "error" : "muted"}`}
            role="status"
            title={saveStatus}
          >
            {saveStatus}
          </span>
        )}
      </button>
      <button
        id="doc-health-tab"
        type="button"
        role="tab"
        aria-label={healthCount ? `Health, ${healthCount} ${healthCount === 1 ? "issue" : "issues"}, ${healthSeverity} severity` : undefined}
        aria-selected={activeTab === "doc-health"}
        aria-controls="doc-health-panel"
        onClick={() => onChange("doc-health")}
      >
        <span>Health</span>
        {healthCount > 0 && (
          <span className="tab-count-badge health-count-badge" data-health-tone={healthSeverity} aria-hidden="true">
            {healthCount}
          </span>
        )}
      </button>
      <button
        id="bugs-tab"
        type="button"
        role="tab"
        aria-label={bugCount === undefined ? undefined : `Bugs, ${bugCount} active ${bugCount === 1 ? "bug" : "bugs"}`}
        aria-selected={activeTab === "bugs"}
        aria-controls="bugs-panel"
        onClick={() => onChange("bugs")}
      >
        <span>Bugs</span>
        {bugCount !== undefined && bugCount > 0 && (
          <span className="tab-count-badge" aria-hidden="true">
            {bugCount}
          </span>
        )}
      </button>
    </nav>
  );
}
