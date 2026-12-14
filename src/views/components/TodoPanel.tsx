import type { CompletionTask } from "../../editorFeatures/helpers";
import type { PanelState } from "../documentationPanel";
import { CompletionTaskList } from "./display/CompletionTaskList";
import { CompletionSummary } from "./display/CompletionSummary";
import { ExpandableCompletionCard } from "./display/ExpandableCompletionCard";
import { StatusMessage } from "./display/StatusMessage";
import { PanelCard } from "./layout/PanelCard";
import { PanelTabPanel } from "./layout/PanelTabPanel";

/**
 * Renders the To Do panel for the documentation view, displaying project and document completion status along with tasks.
 * @param param1 The props object containing the panel state and callbacks.
 * @param param1.state The current state of the panel.
 * @param param1.hidden Whether the panel is hidden.
 * @param param1.readOnly Whether the panel is in read-only mode.
 * @param param1.taskError An optional error message related to tasks.
 * @param param1.onToggleTask Callback function invoked when a task is toggled.
 * @returns The rendered To Do panel component.
 * @environment Needs review. Observed imports: `./layout/PanelTabPanel`, `./display/ExpandableCompletionCard`, `./display/StatusMessage`, `./display/CompletionSummary`, `./layout/PanelCard`, `./display/CompletionTaskList`.
 */
export function TodoPanel({
  state,
  hidden,
  readOnly,
  taskError,
  onToggleTask,
}: {
  state: PanelState;
  hidden: boolean;
  readOnly: boolean;
  taskError?: string;
  onToggleTask(task: CompletionTask, checked: boolean): void;
}) {
  const rootName = state.documentationRootName || "Root";
  return (
    <PanelTabPanel
      id="todo-panel"
      className="todo-panel"
      labelledBy="todo-tab"
      hidden={hidden}
    >
      <ExpandableCompletionCard
        title="Project"
        subtitle={state.documentationRootName}
        collapsible={false}
        summary={() =>
          state.rootCompletionError ? (
            <StatusMessage message={state.rootCompletionError} error />
          ) : (
            <CompletionSummary
              completion={state.rootCompletionStats}
              label={`${rootName[0].toUpperCase()}${rootName.slice(1)} completion:`}
              loading={state.rootCompletionLoading}
            />
          )
        }
      />
      <PanelCard>
        <div className="section-heading">
          <h2>
            {state.documentName ? `To Do: ${state.documentName}` : "To Do"}
          </h2>
        </div>
        <CompletionSummary
          completion={state.completionStats}
          label={
            state.documentName ? `${state.documentName} completion:` : undefined
          }
          loading={state.propertiesLoading}
        />
        {state.previewReadOnly && (
          <p className="muted" role="status">
            {state.readOnlyNotice ??
              "Preview file cannot be verified. Showing the last document, if available; document actions are disabled."}
          </p>
        )}
        {state.propertiesLoading ? (
          <p className="muted">Loading…</p>
        ) : state.completionTasks?.length ? (
          <CompletionTaskList
            id="todo-tasks"
            tasks={state.completionTasks}
            readOnly={readOnly}
            onToggleTask={onToggleTask}
          />
        ) : state.propertiesError || !state.completionStats ? (
          <p className="muted">{state.propertiesError || "No tasks"}</p>
        ) : null}
        {taskError && (
          <p className="error" role="alert">
            {taskError}
          </p>
        )}
      </PanelCard>
    </PanelTabPanel>
  );
}
