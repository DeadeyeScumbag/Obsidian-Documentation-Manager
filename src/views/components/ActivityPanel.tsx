import type { FormEvent, RefObject } from "react";
import type { PanelState } from "../documentationPanel";
import { CompletionSummary } from "./display/CompletionSummary";
import { StatusMessage } from "./display/StatusMessage";
import { AddPropertyForm } from "./forms/AddPropertyForm";
import { PropertiesForm } from "./forms/PropertiesForm";
import { PanelCard } from "./layout/PanelCard";
import { PanelTabPanel } from "./layout/PanelTabPanel";
import { loadingCompletion, loadingProperties } from "../dashboardLoading";
import type { CompletionTask } from "../../editorFeatures/helpers";
import type { DocPropertyValue } from "../../config/docProperties";
import { useActivityPanelAnimation } from "./useActivityPanelAnimation";

interface ActivityPanelProps {
  state: PanelState;
  hidden: boolean;
  draftProperties: Record<string, DocPropertyValue>;
  propertiesForm: RefObject<HTMLFormElement | null>;
  actionStatus: string;
  actionError: boolean;
  addPropertyStatus: string;
  addingProperty: boolean;
  syncBusy: boolean;
  syncAllBusy: boolean;
  syncAllStatus: string;
  syncAllError: boolean;
  suggestionBusy?: boolean;
  taskError?: string;
  onToggleTask?(task: CompletionTask, checked: boolean): void;
  onPropertyChange(key: string, value: DocPropertyValue): void;
  onAddProperty(name: string, value: DocPropertyValue): void;
  onPropertyTextFocus(): void;
  onPropertyTextBlur(nextTextInput: boolean): void;
  onOpenInObsidian(): void;
  onSyncDocument(): void;
  onSyncAll(): void;
  onComponentSuggestion?(accept: boolean): void;
  onSubmit(event: FormEvent<HTMLFormElement>): void;
}

export function ActivityPanel({
  state,
  hidden,
  draftProperties,
  propertiesForm,
  actionStatus,
  actionError,
  addPropertyStatus,
  addingProperty,
  syncBusy,
  syncAllBusy,
  syncAllStatus,
  syncAllError,
  suggestionBusy,
  taskError,
  onToggleTask,
  onPropertyChange,
  onAddProperty,
  onPropertyTextFocus,
  onPropertyTextBlur,
  onOpenInObsidian,
  onSyncDocument,
  onSyncAll,
  onComponentSuggestion,
  onSubmit,
}: ActivityPanelProps) {
  const rootName = state.documentationRootName || "Root";
  const panel = useActivityPanelAnimation(state.propertiesFile, hidden);

  return (
    <PanelTabPanel
      panelRef={panel}
      id="dashboard-panel"
      className="dashboard-panel"
      labelledBy="dashboard-tab"
      hidden={hidden}
    >
      {state.propertiesLoading ? (
        <PanelCard
          className="status-card"
          aria-busy="true"
          dangerouslySetInnerHTML={{ __html: loadingCompletion }}
        />
      ) : (
        <PanelCard className="status-card">
          <div className="root-completion-heading">
            <span className="eyebrow">Project Root:</span>
            {state.documentationRootName && (
              <span className="muted root-completion-path">
                {state.documentationRootName}
              </span>
            )}
          </div>
          {state.rootCompletionError ? (
            <StatusMessage message={state.rootCompletionError} error />
          ) : state.documentationRoot ? (
            <CompletionSummary
              completion={state.rootCompletionStats}
              label={`${rootName[0].toUpperCase()}${rootName.slice(1)} completion:`}
              loading={state.rootCompletionLoading}
            />
          ) : (
            <p className="muted empty-message">
              Open a watched source file to view root completion.
            </p>
          )}
          <button type="button" disabled={syncAllBusy} onClick={onSyncAll}>
            Sync all documentation
          </button>
          {syncAllStatus && <StatusMessage message={syncAllStatus} error={syncAllError} />}
          <CompletionSummary
            key={state.propertiesFile}
            completion={state.completionStats}
            tasks={state.completionTasks}
            error={taskError}
            onToggleTask={onToggleTask}
            label={
              state.documentName
                ? `${state.documentName} completion:`
                : undefined
            }
          />
        </PanelCard>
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
            {state.propertiesFile && (
              <div className="properties-actions">
                <button
                  type="button"
                  className="quiet-button"
                  aria-label="Sync document"
                  title="Sync document"
                  disabled={syncBusy}
                  onClick={onSyncDocument}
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
                {state.hasSyncedMarkdown && (
                  <button
                    type="button"
                    className="quiet-button"
                    aria-label="Open in Obsidian"
                    title="Open in Obsidian"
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
              </div>
            )}
          </div>
          {state.propertiesError ? (
            <p className="error">{state.propertiesError}</p>
          ) : state.properties?.length ? (
            <PropertiesForm
              properties={state.properties}
              documentKey={state.propertiesFile}
              currentUser={state.currentUser}
              values={draftProperties}
              formRef={propertiesForm}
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
          {state.componentSuggestion && !state.propertiesError && (
            <div className="setting-list">
              <p>Suggested component type: <strong>{state.componentSuggestion}</strong></p>
              <div>
                <button type="button" disabled={suggestionBusy} onClick={() => onComponentSuggestion?.(true)}>Accept</button>
                <button type="button" disabled={suggestionBusy} onClick={() => onComponentSuggestion?.(false)}>Reject</button>
              </div>
            </div>
          )}
          {state.propertiesFile && !state.propertiesError && state.hasSyncedMarkdown && (
            <AddPropertyForm
              key={state.propertiesFile}
              busy={addingProperty}
              error={addPropertyStatus}
              onAdd={onAddProperty}
            />
          )}
          {actionStatus && <StatusMessage message={actionStatus} error={actionError} />}
        </PanelCard>
      )}
    </PanelTabPanel>
  );
}

