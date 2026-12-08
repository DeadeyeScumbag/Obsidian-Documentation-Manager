import { useEffect, useId, useState } from "react";
import type { PanelState } from "../../documentationPanel";
import type { CompletionTask } from "../../../editorFeatures/helpers";
import { CompletionTaskList } from "./CompletionTaskList";
export { CompletionTaskList } from "./CompletionTaskList";

type CompletionSummaryProps = {
  completion: PanelState["completionStats"];
  label?: string;
  loading?: boolean;
  tasks?: CompletionTask[];
  error?: string;
  onToggleTask?(task: CompletionTask, checked: boolean): void;
};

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

export function CompletionSummary({
  completion,
  label = "Document completion:",
  loading = false,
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
    <div className="completion" aria-busy={loading}>
      <div className="completion-heading">
        <span>{label}</span>
        <strong>{completionLabel}</strong>
      </div>
      <progress
        aria-label={label}
        max={100}
        value={loading ? undefined : displayedPercent}
      />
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
      {tasks && onToggleTask && expanded && (
        <CompletionTaskList
          id={listId}
          tasks={tasks}
          onToggleTask={onToggleTask}
        />
      )}
      {error && (
        <span className="error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
