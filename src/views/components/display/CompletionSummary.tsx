import { useEffect, useId, useState } from "react";
import type { PanelState } from "../../documentationPanel";
import type { CompletionTask } from "../../../editorFeatures/helpers";
import { CompletionTaskList } from "./CompletionTaskList";
import { ProgressSummaryLayout } from "./ProgressSummaryLayout";
export { CompletionTaskList } from "./CompletionTaskList";

type CompletionSummaryProps = {
  /** Completion statistics for the displayed document. */
  completion: PanelState["completionStats"];
  /** Label shown beside the completion percentage and on the progress bar. */
  label?: string;
  /** Whether completion data is currently being loaded. */
  loading?: boolean;
  /** Whether to show only the progress bar and errors. */
  compact?: boolean;
  /** Whether task changes are disabled. */
  readOnly?: boolean;
  /** Tasks that can be shown and toggled in the expandable list. */
  tasks?: CompletionTask[];
  /** Error message to display beneath the completion details. */
  error?: string;
  /** Called when a task's checked state changes. */
  onToggleTask?(task: CompletionTask, checked: boolean): void;
};

/**
 * Retrieves the label and caption text for the completion summary based on the current loading state and completion statistics.
 * @param completion Completion statistics used to calculate the displayed text.
 * @param loading Whether to display the loading state.
 * @returns The percentage label and supporting caption.
 */
function getCompletionText(
  completion: PanelState["completionStats"],
  loading: boolean,
) {
  if (loading) return { label: "—", caption: "Loading…" };
  if (!completion?.total) {
    return { label: completion ? "No tasks" : "—", caption: "\u00a0" };
  }
  return {
    label: `${completion.percent}%`,
    caption: `${completion.checked} of ${completion.total} tasks completed`,
  };
}

/**
 * Displays document completion and, when available, an expandable task list.
 * @param completion The completion summary properties.
 * @param completion.completion Completion statistics for the document.
 * @param completion.label Label shown beside the completion percentage.
 * @param completion.loading Whether completion data is currently being loaded.
 * @param completion.compact Whether to hide the completion text and task list.
 * @param completion.readOnly Whether task changes are disabled.
 * @param completion.tasks Tasks available in the expandable list.
 * @param completion.error Error message to display.
 * @param completion.onToggleTask Called when a task's checked state changes.
 * @returns The completion summary and optional task list.
 * @environment node, react
 */
export function CompletionSummary({
  completion,
  label = "Document completion:",
  loading = false,
  compact = false,
  readOnly = false,
  tasks,
  error,
  onToggleTask,
}: CompletionSummaryProps) {
  const [expanded, setExpanded] = useState(false);
  const [displayedPercent, setDisplayedPercent] = useState(0);
  const listId = useId();
  const { label: completionLabel, caption } = getCompletionText(
    completion,
    loading,
  );
  useEffect(() => {
    if (loading) return;
    const frame = requestAnimationFrame(() => {
      setDisplayedPercent(completion?.percent ?? 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [completion?.percent, loading]);
  return (
    <ProgressSummaryLayout
      label={label}
      progressLabel={label}
      valueLabel={completionLabel}
      value={loading ? undefined : displayedPercent}
      compact={compact}
      busy={loading}
      footer={error && <span className="error" role="alert">{error}</span>}
    >
      {!!tasks?.length && onToggleTask ? (
        <button
          type="button"
          className="muted completion-caption completion-toggle"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((current) => !current)}
        >
          {caption}
        </button>
      ) : (
        <span
          className="muted completion-caption"
          aria-hidden={!loading && !completion?.total}
        >
          {caption}
        </span>
      )}
      {tasks && onToggleTask && (
        <div
          className="completion-reveal"
          data-expanded={expanded}
          aria-hidden={!expanded}
          inert={!expanded}
        >
          <CompletionTaskList
            id={listId}
            tasks={tasks}
            readOnly={readOnly}
            onToggleTask={onToggleTask}
          />
        </div>
      )}
    </ProgressSummaryLayout>
  );
}
