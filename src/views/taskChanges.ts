import type { CompletionTask } from "../editorFeatures/helpers";
import type { PanelState } from "./documentationPanel";

export interface PendingTask {
  filePath: string;
  task: CompletionTask;
  checked: boolean;
}

/**
 * Applies a pending task toggle to the displayed task list and completion statistics.
 * @param state The current panel state.
 * @param pending The task update to apply.
 * @returns The updated state, or the original state if no matching task exists.
 * @environment
 */
export function applyPendingTask<
  T extends Pick<
    PanelState,
    "propertiesFile" | "completionTasks" | "completionStats"
  >,
>(state: T, pending: PendingTask): T {
  if (state.propertiesFile !== pending.filePath || !state.completionTasks)
    return state;
  let changed = false;
  const tasks = state.completionTasks.map((task) => {
    if (task.line !== pending.task.line || task.source !== pending.task.source)
      return task;
    changed = true;
    const marker = task.source.indexOf("[");
    return {
      ...task,
      checked: pending.checked,
      source:
        task.source.slice(0, marker + 1) +
        (pending.checked ? "x" : " ") +
        task.source.slice(marker + 2),
    };
  });
  if (!changed) return state;
  const checked = tasks.filter((task) => task.checked).length;
  return {
    ...state,
    completionTasks: tasks,
    completionStats: {
      checked,
      total: tasks.length,
      percent: tasks.length ? Math.round((checked / tasks.length) * 100) : 0,
    },
  };
}
