export type PanelTab = "dashboard" | "settings";

interface PanelTabsProps {
  activeTab: PanelTab;
  saveStatus: string;
  saveError: boolean;
  onChange(tab: PanelTab): void;
}

/**
 * Renders dashboard tabs and the current save status.
 * @param param1 The tab properties.
 * @param param1.activeTab The selected tab.
 * @param param1.saveStatus The save status message.
 * @param param1.saveError Whether the save status represents an error.
 * @param param1.onChange Receives the newly selected tab.
 * @returns The tab navigation.
 * @environment
 */
export function PanelTabs({
  activeTab,
  saveStatus,
  saveError,
  onChange,
}: PanelTabsProps) {
  return (
    <nav className="panel-tabs" role="tablist" aria-label="ODM panel">
      <button
        id="dashboard-tab"
        type="button"
        role="tab"
        aria-selected={activeTab === "dashboard"}
        aria-controls="dashboard-panel"
        onClick={() => onChange("dashboard")}
      >
        <span>Activity</span>
        <span
          className={`tab-save-status ${saveError ? "error" : "muted"}`}
          role="status"
          title={saveStatus}
        >
          {saveStatus}
        </span>
      </button>
      <button
        id="settings-tab"
        type="button"
        role="tab"
        aria-selected={activeTab === "settings"}
        aria-controls="settings-panel"
        onClick={() => onChange("settings")}
      >
        Settings
      </button>
    </nav>
  );
}
