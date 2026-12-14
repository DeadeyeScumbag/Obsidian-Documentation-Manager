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
 * @environment node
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
  let visibleTasks = tasks;
  if (pending.checked) {
    const todoTasks = visibleTasks.filter((task) =>
      task.headings.some((heading) => /^to\s*do$/i.test(heading.label)),
    );
    if (todoTasks.length && todoTasks.every((task) => task.checked)) {
      visibleTasks = visibleTasks.filter((task) => !todoTasks.includes(task));
    }
  }
  const checked = visibleTasks.filter((task) => task.checked).length;
  return {
    ...state,
    completionTasks: visibleTasks,
    completionStats: {
      checked,
      total: visibleTasks.length,
      percent: visibleTasks.length
        ? Math.round((checked / visibleTasks.length) * 100)
        : 0,
    },
  };
}
