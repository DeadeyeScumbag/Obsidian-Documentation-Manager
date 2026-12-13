import type { PanelState } from "../documentationPanel";
import type { CompletionTask } from "../../editorFeatures/helpers";
import { CompletionSummary } from "./display/CompletionSummary";
import { ExpandableCompletionCard } from "./display/ExpandableCompletionCard";
import { HealthSummary, ProjectHealthSummary } from "./display/HealthSummary";
import { StatusMessage } from "./display/StatusMessage";
import { PanelTabPanel } from "./layout/PanelTabPanel";

function SyncButton({
  label,
  disabled,
  onClick,
  icon = "sync",
}: {
  label: string;
  disabled: boolean;
  onClick(): void;
  icon?: "sync" | "medical";
}) {
  return (
    <button
      type="button"
      className="quiet-button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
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
        {icon === "medical" ? (
          <path
            d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"
            fill="currentColor"
            stroke="none"
          />
        ) : (
          <>
            <path d="M20 7v5h-5M4 17v-5h5" />
            <path d="M5.5 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.5-3" />
          </>
        )}
      </svg>
    </button>
  );
}

/**
 * Renders the documentation health panel, displaying project and file health summaries, completion status, and sync actions.
 * @param param1 The props object.
 * @param param1.state The current panel state containing documentation and health information.
 * @param param1.hidden Whether the panel is hidden.
 * @param param1.readOnly Whether the panel is in read-only mode.
 * @param param1.actionStatus The status of the current action.
 * @param param1.actionError Whether there was an error with the current action.
 * @param param1.documentActionStatus The status of the document-specific action.
 * @param param1.documentActionError Whether there was an error with the document-specific action.
 * @param param1.syncBusy Whether a sync operation is in progress.
 * @param param1.restoreBusy Whether a restore operation is in progress.
 * @param param1.restoreDisabled Whether the restore action is disabled.
 * @param param1.syncAllBusy Whether a sync-all operation is in progress.
 * @param param1.syncAllStatus The status of the sync-all operation.
 * @param param1.syncAllError Whether there was an error with the sync-all operation.
 * @param param1.taskError The error message for the current task, if any.
 * @param param1.onToggleTask Callback to toggle a task's completion state.
 * @param param1.onOpenInObsidian Callback to open the documentation in Obsidian.
 * @param param1.onSyncDocument Callback to sync the current document.
 * @param param1.onRestoreDocument Callback to restore the current document.
 * @param param1.onSyncAll Callback to sync all documents.
 * @param param1.onRefreshProjectHealth Callback to refresh project health.
 * @param param1.onOpenFinding Callback to open a specific finding.
 * @param param1.onOpenFile Callback to open a specific file.
 * @returns The rendered documentation health panel component.
 * @environment Needs review. Observed imports: `./layout/PanelTabPanel`, `./display/ExpandableCompletionCard`, `./display/HealthSummary`, `./display/StatusMessage`, `./display/CompletionSummary`.
 */
export function DocHealthPanel({
  state,
  hidden,
  readOnly,
  actionStatus,
  actionError,
  documentActionStatus,
  documentActionError,
  syncBusy,
  restoreBusy,
  restoreDisabled,
  syncAllBusy,
  syncAllStatus,
  syncAllError,
  taskError,
  onToggleTask,
  onOpenInObsidian,
  onSyncDocument,
  onRestoreDocument,
  onSyncAll,
  onRefreshProjectHealth,
  onOpenFinding,
  onOpenFile,
}: {
  state: PanelState;
  hidden: boolean;
  readOnly: boolean;
  actionStatus: string;
  actionError: boolean;
  documentActionStatus?: string;
  documentActionError?: boolean;
  syncBusy?: boolean;
  restoreBusy?: boolean;
  restoreDisabled?: boolean;
  syncAllBusy?: boolean;
  syncAllStatus?: string;
  syncAllError?: boolean;
  taskError?: string;
  onToggleTask?(task: CompletionTask, checked: boolean): void;
  onOpenInObsidian?(): void;
  onSyncDocument?(): void;
  onRestoreDocument?(): void;
  onSyncAll?(): void;
  onRefreshProjectHealth?(): void;
  onOpenFinding(index: number): void;
  onOpenFile(index: number): void;
}) {
  const rootName = state.documentationRootName || "Root";
  return (
    <PanelTabPanel
      id="doc-health-panel"
      className="doc-health-panel"
      labelledBy="doc-health-tab"
      hidden={hidden}
    >
      <ExpandableCompletionCard
        title="Project"
        subtitle={state.documentationRootName}
        collapsible={false}
        summary={(expanded) => (
          <>
            <ProjectHealthSummary
              report={state.projectHealth}
              error={state.projectHealthError}
              loading={state.projectHealthLoading}
              compact={!expanded}
              onOpenFile={onOpenFile}
            />
            {state.rootCompletionError ? (
              <StatusMessage message={state.rootCompletionError} error />
            ) : (
              <CompletionSummary
                completion={state.rootCompletionStats}
                label={`${rootName[0].toUpperCase()}${rootName.slice(1)} completion:`}
                loading={state.rootCompletionLoading}
                compact={!expanded}
              />
            )}
            {syncAllStatus && (
              <StatusMessage message={syncAllStatus} error={!!syncAllError} />
            )}
          </>
        )}
        actions={
          <>
            {onRefreshProjectHealth && (
              <SyncButton
                label="Refresh project health"
                disabled={!!state.projectHealthLoading}
                onClick={onRefreshProjectHealth}
                icon="medical"
              />
            )}
            {onSyncAll && (
              <SyncButton
                label="Sync all documentation"
                disabled={!!syncAllBusy || !!restoreBusy}
                onClick={onSyncAll}
              />
            )}
          </>
        }
      />
      <ExpandableCompletionCard
        title="Document"
        subtitle={state.documentName}
        collapsible={false}
        summary={(expanded) => (
          <>
            <HealthSummary
              report={state.documentHealth}
              error={state.documentHealthError}
              compact={!expanded}
              readOnly={readOnly}
              onOpenFinding={onOpenFinding}
            />
            <CompletionSummary
              completion={state.completionStats}
              compact={!expanded}
              readOnly={readOnly}
              tasks={state.completionTasks}
              error={taskError}
              onToggleTask={onToggleTask}
              label={
                state.documentName
                  ? `${state.documentName} completion:`
                  : undefined
              }
            />
            {state.previewReadOnly && expanded && (
              <p className="muted" role="status">
                {state.readOnlyNotice ??
                  "Preview file cannot be verified. Showing the last document, if available; document actions are disabled."}
              </p>
            )}
          </>
        )}
        actions={
          state.propertiesFile && (
            <>
              {onRestoreDocument && (
                <button
                  type="button"
                  className="quiet-button"
                  aria-label="Restore previous document"
                  title="Restore previous document"
                  disabled={
                    restoreDisabled ||
                    restoreBusy ||
                    syncBusy ||
                    !!state.previewReadOnly ||
                    !state.hasDocumentBackup
                  }
                  onClick={onRestoreDocument}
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
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5M12 7v5l3 2" />
                  </svg>
                </button>
              )}
              {onSyncDocument && (
                <SyncButton
                  label="Sync document"
                  disabled={
                    !!syncBusy || !!restoreBusy || !!state.previewReadOnly
                  }
                  onClick={onSyncDocument}
                />
              )}
              {state.hasSyncedMarkdown && onOpenInObsidian && (
                <button
                  type="button"
                  className="quiet-button"
                  aria-label="Open in Obsidian"
                  title="Open in Obsidian"
                  disabled={state.previewReadOnly || restoreBusy}
                  onClick={onOpenInObsidian}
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
                    <path d="M13 5H5v14h14v-8" />
                    <path d="M14 5h5v5M19 5l-9 9" />
                  </svg>
                </button>
              )}
            </>
          )
        }
      />
      {documentActionStatus && (
        <StatusMessage
          message={documentActionStatus}
          error={!!documentActionError}
        />
      )}
      {actionStatus && (
        <StatusMessage message={actionStatus} error={actionError} />
      )}
    </PanelTabPanel>
  );
}
