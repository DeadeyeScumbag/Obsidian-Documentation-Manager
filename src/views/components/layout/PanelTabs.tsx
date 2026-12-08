export type PanelTab = "dashboard" | "settings";

interface PanelTabsProps {
  activeTab: PanelTab;
  saveStatus: string;
  saveError: boolean;
  onChange(tab: PanelTab): void;
}

export function PanelTabs({ activeTab, saveStatus, saveError, onChange }: PanelTabsProps) {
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
