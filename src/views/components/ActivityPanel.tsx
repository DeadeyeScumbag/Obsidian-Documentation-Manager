import type { FormEvent, RefObject } from "react";
import type { PanelState } from "../documentationPanel";
import { CompletionSummary } from "./display/CompletionSummary";
import { ExpandableCompletionCard } from "./display/ExpandableCompletionCard";
import { HealthSummary, ProjectHealthSummary } from "./display/HealthSummary";
import { StatusMessage } from "./display/StatusMessage";
import { AddPropertyForm } from "./forms/AddPropertyForm";
import { PropertiesForm } from "./forms/PropertiesForm";
import { PanelCard } from "./layout/PanelCard";
import { PanelTabPanel } from "./layout/PanelTabPanel";
import { loadingCompletion, loadingProperties } from "../dashboardLoading";
import type { CompletionTask } from "../../editorFeatures/helpers";
import type {
  DocPropertyDefinition,
  DocPropertyValue,
} from "../../config/docProperties";
import { useActivityPanelAnimation } from "./useActivityPanelAnimation";

/**
 * Renders a synchronization action button.
 * @param param1 The button properties.
 * @param param1.label The accessible action label.
 * @param param1.disabled Whether the action is disabled.
 * @param param1.onClick Starts synchronization.
 * @returns The sync action.
 */
function SyncButton({
  label,
  disabled,
  onClick,
}: {
  label: string;
  disabled: boolean;
  onClick(): void;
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
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M5.5 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.5-3" />
      </svg>
    </button>
  );
}

function RestoreIcon() {
  return (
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
  );
}

/**
 * Renders the external-link icon for opening a document in Obsidian.
 * @returns The external-link icon.
 */
function OpenInObsidianIcon() {
  return (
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
  );
}

interface ActivityPanelProps {
  state: PanelState;
  hidden: boolean;
  draftProperties: Record<string, DocPropertyValue>;
  propertiesForm: RefObject<HTMLFormElement | null>;
  actionStatus: string;
  actionError: boolean;
  addPropertyStatus: string;
  addingProperty: boolean;
  removingProperty?: boolean;
  removePropertyDisabled?: boolean;
  syncBusy: boolean;
  restoreBusy?: boolean;
  restoreDisabled?: boolean;
  syncAllBusy: boolean;
  syncAllStatus: string;
  syncAllError: boolean;
  suggestionBusy?: boolean;
  taskError?: string;
  onToggleTask?(task: CompletionTask, checked: boolean): void;
  onPropertyChange(key: string, value: DocPropertyValue): void;
  onAddProperty(name: string, field: DocPropertyDefinition): void;
  onRemoveProperty?(name: string): void;
  onPropertyTextFocus(): void;
  onPropertyTextBlur(nextTextInput: boolean): void;
  onOpenInObsidian(): void;
  onSyncDocument(): void;
  onRestoreDocument?(): void;
  onSyncAll(): void;
  onOpenHealthFinding?(index: number): void;
  onOpenProjectHealthFile?(index: number): void;
  onComponentSuggestion?(accept: boolean): void;
  onSubmit(event: FormEvent<HTMLFormElement>): void;
}

/**
 * Renders documentation health, completion, sync actions, and property editors.
 * @param param1 The activity panel properties.
 * @param param1.state The dashboard state to display.
 * @param param1.hidden Whether the panel is hidden.
 * @param param1.draftProperties The current draft property values.
 * @param param1.propertiesForm A reference to the properties form.
 * @param param1.actionStatus The current document action status.
 * @param param1.actionError Whether the document action status is an error.
 * @param param1.addPropertyStatus The add-property error or status.
 * @param param1.addingProperty Whether a property is being added.
 * @param param1.removingProperty Whether a property is being removed.
 * @param param1.removePropertyDisabled Whether property removal is disabled.
 * @param param1.syncBusy Whether document synchronization is in progress.
 * @param param1.restoreBusy Whether document restoration is in progress.
 * @param param1.restoreDisabled Whether restoration is unavailable.
 * @param param1.syncAllBusy Whether project synchronization is in progress.
 * @param param1.syncAllStatus The project synchronization status.
 * @param param1.syncAllError Whether the project synchronization status is an error.
 * @param param1.suggestionBusy Whether a component suggestion action is in progress.
 * @param param1.taskError An error from updating a task.
 * @param param1.onToggleTask Updates a task's checked state.
 * @param param1.onPropertyChange Updates a draft property.
 * @param param1.onAddProperty Adds a custom document property.
 * @param param1.onRemoveProperty Removes a custom document property.
 * @param param1.onPropertyTextFocus Reports focus entering a property text field.
 * @param param1.onPropertyTextBlur Reports focus leaving a property text field.
 * @param param1.onOpenInObsidian Opens the paired document in Obsidian.
 * @param param1.onSyncDocument Synchronizes the current document.
 * @param param1.onRestoreDocument Restores the previous document.
 * @param param1.onSyncAll Synchronizes the project.
 * @param param1.onOpenHealthFinding Opens a document health finding.
 * @param param1.onOpenProjectHealthFile Opens a file with project health issues.
 * @param param1.onComponentSuggestion Accepts or dismisses a component suggestion.
 * @param param1.onSubmit Handles property form submission.
 * @returns The activity tab panel.
 * @environment Needs review. Observed imports: `./useActivityPanelAnimation`, `./layout/PanelTabPanel`, `../dashboardLoading`, `./display/ExpandableCompletionCard`, `./display/StatusMessage`, `./display/CompletionSummary`, `./display/HealthSummary`, `./layout/PanelCard`, `./forms/PropertiesForm`, `./forms/AddPropertyForm`.
 */
export function ActivityPanel({
  state,
  hidden,
  draftProperties,
  propertiesForm,
  actionStatus,
  actionError,
  addPropertyStatus,
  addingProperty,
  removingProperty,
  removePropertyDisabled,
  syncBusy,
  restoreBusy,
  restoreDisabled,
  syncAllBusy,
  syncAllStatus,
  syncAllError,
  suggestionBusy,
  taskError,
  onToggleTask,
  onPropertyChange,
  onAddProperty,
  onRemoveProperty,
  onPropertyTextFocus,
  onPropertyTextBlur,
  onOpenInObsidian,
  onSyncDocument,
  onRestoreDocument,
  onSyncAll,
  onOpenHealthFinding,
  onOpenProjectHealthFile,
  onComponentSuggestion,
  onSubmit,
}: ActivityPanelProps) {
  const rootName = state.documentationRootName || "Root";
  const panel = useActivityPanelAnimation(state.propertiesFile, hidden);
  const previewNotice =
    state.readOnlyNotice ??
    "Preview file cannot be verified. Showing the last document, if available; document actions are disabled.";

  return (
    <PanelTabPanel
      panelRef={panel}
      id="dashboard-panel"
      className="dashboard-panel"
      labelledBy="dashboard-tab"
      hidden={hidden}
    >
      {state.propertiesLoading ? (
        <div
          className="completion-loading"
          aria-busy="true"
          dangerouslySetInnerHTML={{ __html: loadingCompletion }}
        />
      ) : (
        <>
          <ExpandableCompletionCard
            title="Project"
            subtitle={state.documentationRootName}
            summary={(expanded) => (
              <>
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
                <ProjectHealthSummary
                  report={state.projectHealth}
                  error={state.projectHealthError}
                  loading={state.projectHealthLoading}
                  compact={!expanded}
                  onOpenFile={(index) => onOpenProjectHealthFile?.(index)}
                />
                {syncAllStatus && (
                  <StatusMessage message={syncAllStatus} error={syncAllError} />
                )}
              </>
            )}
            actions={
              <SyncButton
                label="Sync all documentation"
                disabled={syncAllBusy || !!restoreBusy}
                onClick={onSyncAll}
              />
            }
          />
          <ExpandableCompletionCard
            title="Document"
            subtitle={state.documentName}
            summary={(expanded) => (
              <>
                <CompletionSummary
                  completion={state.completionStats}
                  compact={!expanded}
                  readOnly={state.previewReadOnly || restoreBusy}
                  tasks={state.completionTasks}
                  error={taskError}
                  onToggleTask={onToggleTask}
                  label={
                    state.documentName
                      ? `${state.documentName} completion:`
                      : undefined
                  }
                />
                <HealthSummary
                  report={state.documentHealth}
                  error={state.documentHealthError}
                  compact={!expanded}
                  readOnly={state.previewReadOnly || restoreBusy}
                  onOpenFinding={(index) => onOpenHealthFinding?.(index)}
                />
                {state.previewReadOnly && expanded && (
                  <p className="muted" role="status">
                    {previewNotice}
                  </p>
                )}
              </>
            )}
            actions={
              state.propertiesFile && (
                <>
                  <button
                    type="button"
                    className="quiet-button"
                    aria-label="Restore previous document"
                    title="Restore previous document"
                    disabled={restoreDisabled || restoreBusy || syncBusy || !!state.previewReadOnly || !state.hasDocumentBackup}
                    onClick={onRestoreDocument}
                  >
                    <RestoreIcon />
                  </button>
                  <SyncButton
                    label="Sync document"
                    disabled={syncBusy || !!restoreBusy || !!state.previewReadOnly}
                    onClick={onSyncDocument}
                  />
                  {state.hasSyncedMarkdown && (
                    <button
                      type="button"
                      className="quiet-button"
                      aria-label="Open in Obsidian"
                      title="Open in Obsidian"
                      disabled={state.previewReadOnly || restoreBusy}
                      onClick={onOpenInObsidian}
                    >
                      <OpenInObsidianIcon />
                    </button>
                  )}
                </>
              )
            }
          />
        </>
      )}

      {state.propertiesLoading ? (
        <PanelCard
          className="content-card"
          aria-labelledby="properties-title"
          aria-busy="true"
          dangerouslySetInnerHTML={{ __html: loadingProperties }}
        />
      ) : (
        <PanelCard className="content-card" aria-labelledby="properties-title">
          <div className="section-heading properties-heading">
            <h2 id="properties-title">Current document properties</h2>
          </div>
          {state.previewReadOnly && (
            <p className="muted" role="status">
              {previewNotice}
            </p>
          )}
          <fieldset
            className="document-properties-fields"
            disabled={state.previewReadOnly || restoreBusy}
          >
            {state.propertiesError ? (
              <p className="error">{state.propertiesError}</p>
            ) : state.properties?.length ? (
              <PropertiesForm
                properties={state.properties}
                documentKey={state.propertiesFile}
                currentUser={state.currentUser}
                values={draftProperties}
                formRef={propertiesForm}
                componentSuggestion={state.componentSuggestion}
                suggestionBusy={suggestionBusy}
                removeBusy={removingProperty}
                removeDisabled={removePropertyDisabled}
                onRemoveProperty={onRemoveProperty}
                onComponentSuggestion={onComponentSuggestion}
                onChange={onPropertyChange}
                onTextFocus={onPropertyTextFocus}
                onTextBlur={onPropertyTextBlur}
                onSubmit={onSubmit}
              />
            ) : (
              <p className="muted empty-message">
                {state.propertiesError || "No paired documentation is active."}
              </p>
            )}
            {state.propertiesFile &&
              !state.propertiesError &&
              state.hasSyncedMarkdown && (
                <AddPropertyForm
                  key={state.propertiesFile}
                  busy={addingProperty || !!removingProperty}
                  error={addPropertyStatus}
                  existingNames={
                    state.properties?.map((property) => property.key) ?? []
                  }
                  componentKinds={state.componentKinds}
                  onAdd={onAddProperty}
                />
              )}
          </fieldset>
          {actionStatus && (
            <StatusMessage message={actionStatus} error={actionError} />
          )}
        </PanelCard>
      )}
    </PanelTabPanel>
  );
}
