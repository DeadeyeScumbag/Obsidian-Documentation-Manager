/**
 * Renders framework override selectors for source roots.
 * @param param1 The editor properties.
 * @param param1.sourceRoots The source roots to display.
 * @param param1.detectedRootFrameworks Detected frameworks or errors for each root.
 * @param param1.frameworks The available framework names.
 * @param param1.value The current overrides keyed by source root.
 * @param param1.disabled Whether editing is disabled.
 * @param param1.onChange Receives the updated overrides.
 * @returns The framework override editor.
 * @environment node
 */
export function RootFrameworksEditor({
  sourceRoots,
  detectedRootFrameworks,
  frameworks,
  value,
  disabled,
  onChange,
}: {
  sourceRoots: string[];
  detectedRootFrameworks?: Record<string, { frameworks?: string[]; error?: string }>;
  frameworks: string[];
  value: Record<string, unknown>;
  disabled: boolean;
  onChange(value: Record<string, unknown>): void;
}) {
  return (
    <div className="setting-list">
      {sourceRoots.map((root) => {
        const detection = detectedRootFrameworks?.[root];
        const error = detection?.error ?? detectedRootFrameworks?.[""]?.error;
        const names = detection?.frameworks;
        return (
          <div className="setting-list-item root-framework-item" key={root}>
            <div className="root-framework-heading">
              <span className="setting-property-value" title={root}>
                {root}
              </span>
              <span className={error ? "error" : "muted"}>
                {error
                  ? `Detection failed: ${error}`
                  : names
                    ? names.length ? `Detected: ${names.join(", ")}` : "None detected"
                    : "Detecting..."}
              </span>
            </div>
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
        );
      })}
    </div>
  );
}
