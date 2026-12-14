import type { PanelState } from "../documentationPanel";
import { SettingEditor } from "./forms/SettingEditor";
import type { SettingStatus } from "./forms/SettingEditor";
import { BUILT_IN_FRAMEWORKS } from "../../config/frameworkRegistry";
import { isRecord } from "../../isRecord";

interface SettingsPanelProps {
  state: PanelState;
  hidden: boolean;
  onBack(): void;
  loading?: boolean;
  pendingSettings: Set<string>;
  pendingBrowses: Set<string>;
  settingStatuses: Record<string, SettingStatus>;
  onSaveSetting(key: string, value: unknown): void;
  onBrowseDirectory(key: string, i?: number, expectedRoot?: string): void;
  onSettingDirty(key: string): void;
  onSettingClean?(key: string): void;
  analyzingScheduler?: boolean;
  schedulerAnalysisError?: string;
  onAnalyzeScheduler?(): void;
}

/**
 * Renders grouped dashboard settings and scheduler analysis controls.
 * @param param1 The settings panel properties.
 * @param param1.state The dashboard state containing settings.
 * @param param1.hidden Whether the panel is hidden.
 * @param param1.onBack Returns to the dashboard.
 * @param param1.loading Whether settings are loading.
 * @param param1.pendingSettings The keys of settings being saved.
 * @param param1.pendingBrowses The keys with directory dialogs in progress.
 * @param param1.settingStatuses Status messages keyed by setting.
 * @param param1.onSaveSetting Saves a setting value.
 * @param param1.onBrowseDirectory Opens a directory picker for a setting.
 * @param param1.onSettingDirty Marks a setting as edited.
 * @param param1.onSettingClean Marks a setting as clean.
 * @param param1.analyzingScheduler Whether scheduler analysis is in progress.
 * @param param1.schedulerAnalysisError An error from scheduler analysis.
 * @param param1.onAnalyzeScheduler Starts scheduler analysis.
 * @returns The settings panel.
 * @environment
 * @Bug The scheduler analysis button may not reflect the correct state if `analyzingScheduler` changes rapidly.
 */
export function SettingsPanel({
  state,
  hidden,
  onBack,
  loading,
  pendingSettings,
  pendingBrowses,
  settingStatuses,
  onSaveSetting,
  onBrowseDirectory,
  onSettingDirty,
  onSettingClean,
  analyzingScheduler,
  schedulerAnalysisError,
  onAnalyzeScheduler,
}: SettingsPanelProps) {
  const settings = state.settingGroups.flatMap((group) => group.settings);
  const roots = settings.find(
    (setting) => setting.key === "sourceRoots",
  )?.value;
  const sourceRoots = Array.isArray(roots)
    ? roots.filter((root): root is string => typeof root === "string")
    : [];
  const definitions = settings.find(
    (setting) => setting.key === "frameworkDefinitions",
  )?.value;
  const frameworks = [
    ...new Set([
      ...Object.keys(BUILT_IN_FRAMEWORKS),
      ...(isRecord(definitions) ? Object.keys(definitions) : []),
    ]),
  ];
  return (
    <section
      id="settings-panel"
      className="settings-panel"
      aria-labelledby="settings-title"
      hidden={hidden}
    >
      <header className="settings-intro">
        <span className="eyebrow">PREFERENCES</span>
        <div className="settings-title">
          <button
            id="settings-back"
            type="button"
            className="quiet-button"
            aria-label="Back to dashboard"
            title="Back to dashboard"
            onClick={onBack}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h2 id="settings-title">Settings</h2>
        </div>
        <p className="muted">
          Configure watched folders, document defaults, and sync behavior.
        </p>
      </header>
      {loading ? (
        <p className="muted">Loading settings…</p>
      ) : (
        state.settingGroups.map((group) => (
          <details className="settings-group" key={group.title}>
            <summary>
              <span>{group.title}</span>
              {group.title === "Scheduler Settings" && (
                <button
                  type="button"
                  className="quiet-button scheduler-analysis-button"
                  disabled={analyzingScheduler}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onAnalyzeScheduler?.();
                  }}
                >
                  {analyzingScheduler ? "Analyzing…" : "Re-analyze"}
                </button>
              )}
            </summary>
            <div className="settings-list">
              {group.title === "Scheduler Settings" &&
                schedulerAnalysisError && (
                  <p className="error" role="alert">
                    {schedulerAnalysisError}
                  </p>
                )}
              {group.settings.map((setting) => (
                <SettingEditor
                  key={setting.key}
                  setting={setting}
                  componentKinds={state.componentKinds}
                  frameworks={frameworks}
                  sourceRoots={sourceRoots}
                  detectedRootFrameworks={state.detectedRootFrameworks}
                  busy={
                    pendingSettings.has(setting.key) ||
                    pendingBrowses.has(setting.key)
                  }
                  status={settingStatuses[setting.key]}
                  onSave={onSaveSetting}
                  onBrowse={onBrowseDirectory}
                  onDirty={onSettingDirty}
                  onClean={onSettingClean}
                />
              ))}
            </div>
          </details>
        ))
      )}
    </section>
  );
}
