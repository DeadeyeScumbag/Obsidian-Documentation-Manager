/**
 * Renders framework override selectors for source roots.
 * @param param1 The editor properties.
 * @param param1.sourceRoots The source roots to display.
 * @param param1.frameworks The available framework names.
 * @param param1.value The current overrides keyed by source root.
 * @param param1.disabled Whether editing is disabled.
 * @param param1.onChange Receives the updated overrides.
 * @returns The framework override editor.
 */
export function RootFrameworksEditor({
  sourceRoots,
  frameworks,
  value,
  disabled,
  onChange,
}: {
  sourceRoots: string[];
  frameworks: string[];
  value: Record<string, unknown>;
  disabled: boolean;
  onChange(value: Record<string, unknown>): void;
}) {
  return (
    <div className="setting-list">
      {sourceRoots.map((root) => (
        <div className="setting-list-item object-list-item" key={root}>
          <span className="setting-property-value" title={root}>
            {root}
          </span>
          <select
            aria-label={`Framework for ${root}`}
            value={
              Object.hasOwn(value, root) && typeof value[root] === "string"
                ? value[root]
                : ""
            }
            disabled={disabled}
            onChange={(event) => {
              const next = event.currentTarget.value
                ? { ...value, [root]: event.currentTarget.value }
                : { ...value };
              if (!event.currentTarget.value) delete next[root];
              onChange(next);
            }}
          >
            <option value="">Automatic</option>
            {frameworks.map((framework) => (
              <option key={framework} value={framework}>
                {framework}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
