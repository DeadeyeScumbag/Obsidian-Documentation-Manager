import type {
  CompletionHeading,
  CompletionTask,
} from "../../../editorFeatures/helpers";

type TaskEntry =
  | {
      type: "section";
      heading: CompletionHeading;
      children: TaskEntry[];
      checkedTasks: CompletionTask[];
    }
  | { type: "task"; task: CompletionTask };

/**
 * Groups tasks into their nested heading sections.
 * @param tasks The tasks to group.
 * @returns The nested section and task entries.
 */
function buildTaskEntries(tasks: CompletionTask[]): TaskEntry[] {
  const entries: TaskEntry[] = [];
  const sections: Extract<TaskEntry, { type: "section" }>[] = [];
  for (const task of tasks) {
    const headings = task.headings.filter(
      (heading) => !/^to\s*do$/i.test(heading.label),
    );
    let shared = 0;
    while (
      shared < sections.length &&
      shared < headings.length &&
      sections[shared].heading.line === headings[shared].line
    )
      shared++;
    sections.length = shared;
    for (const heading of headings.slice(shared)) {
      const section: Extract<TaskEntry, { type: "section" }> = {
        type: "section",
        heading,
        children: [],
        checkedTasks: [],
      };
      (sections.at(-1)?.children ?? entries).push(section);
      sections.push(section);
    }
    (sections.at(-1)?.children ?? entries).push({ type: "task", task });
    if (task.checked) {
      for (const section of sections) section.checkedTasks.push(task);
    }
  }
  return entries;
}

/**
 * Displays document tasks grouped by heading with controls to toggle or clear them.
 * @param param1 The task list properties.
 * @param param1.id The list element identifier.
 * @param param1.tasks The tasks to display.
 * @param param1.readOnly Whether task changes are disabled.
 * @param param1.onToggleTask Called when a task's checked state changes.
 * @returns The grouped task list.
 * @environment node
 */
export function CompletionTaskList({
  id,
  tasks,
  readOnly = false,
  onToggleTask,
}: {
  id: string;
  tasks: CompletionTask[];
  readOnly?: boolean;
  onToggleTask(task: CompletionTask, checked: boolean): void;
}) {
  const renderEntries = (items: TaskEntry[]) =>
    items.map((item) =>
      item.type === "section" ? (
        <details
          className="completion-task-section"
          key={`heading-${item.heading.line}`}
        >
          <summary>
            <svg
              className="completion-task-chevron"
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path
                d="M4 2l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <span role="heading" aria-level={item.heading.level}>
              {item.heading.label}
            </span>
            <button
              type="button"
              className="completion-task-clear"
              aria-label={`Clear tasks in ${item.heading.label}`}
              disabled={readOnly || !item.checkedTasks.length}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                for (const task of item.checkedTasks) onToggleTask(task, false);
              }}
            >
              Clear
            </button>
          </summary>
          <div className="completion-tasks">{renderEntries(item.children)}</div>
        </details>
      ) : (
        <label
          className="completion-task"
          key={`task-${item.task.line}`}
          style={{
            paddingInlineStart: `${item.task.source.match(/^[ \t]*/)?.[0].length ?? 0}ch`,
          }}
        >
          <input
            type="checkbox"
            checked={item.task.checked}
            disabled={readOnly}
            onChange={(event) =>
              onToggleTask(item.task, event.currentTarget.checked)
            }
          />
          <span>{item.task.label || "Untitled task"}</span>
        </label>
      ),
    );
  return (
    <div id={id} className="completion-tasks" aria-label="Document tasks">
      {renderEntries(buildTaskEntries(tasks))}
    </div>
  );
}
