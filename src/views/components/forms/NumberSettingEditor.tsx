import type { PanelSettingField } from "../../documentationPanel";

/**
 * Renders a numeric setting editor with a slider or increment controls.
 * @param param1 The numeric editor properties.
 * @param param1.setting The setting metadata and bounds.
 * @param param1.value The current draft value.
 * @param param1.disabled Whether editing is disabled.
 * @param param1.onChange Receives draft text changes.
 * @param param1.onSaveDraft Saves a draft after interaction.
 * @param param1.onCommit Saves a numeric value from an increment control.
 * @returns The numeric setting editor.
 * @environment node
 */
export function NumberSettingEditor({
  setting,
  value,
  disabled,
  onChange,
  onSaveDraft,
  onCommit,
}: {
  setting: PanelSettingField;
  value: unknown;
  disabled: boolean;
  onChange(value: string): void;
  onSaveDraft(value: string): void;
  onCommit(value: number): void;
}) {
  if (setting.sliderMaximum !== undefined) {
    const min = setting.minimum ?? 0;
    const current = Number(value);
    const sliderValue =
      value !== "" && Number.isFinite(current)
        ? current
        : Number(setting.value);
    const max = Math.min(
      setting.maximum ?? Infinity,
      Math.max(setting.sliderMaximum, Number(setting.value), min + 1),
    );
    return (
      <div className="scheduler-number-control">
        <input
          type="range"
          aria-label={`${setting.label} slider`}
          min={min}
          max={max}
          step={setting.type === "integer" ? 1 : "any"}
          value={sliderValue}
          disabled={disabled}
          onChange={(event) => onChange(event.currentTarget.value)}
          onPointerUp={(event) => onSaveDraft(event.currentTarget.value)}
          onKeyUp={(event) => onSaveDraft(event.currentTarget.value)}
          onBlur={(event) => onSaveDraft(event.currentTarget.value)}
        />
        <input
          type="number"
          aria-label={setting.label}
          required
          step={setting.type === "integer" ? 1 : "any"}
          min={setting.minimum}
          max={setting.maximum}
          value={String(value ?? "")}
          disabled={disabled}
          onChange={(event) => onChange(event.currentTarget.value)}
          onBlur={(event) => onSaveDraft(event.currentTarget.value)}
        />
      </div>
    );
  }

  const updateNumber = (delta: number) => {
    const current = Number(value || 0);
    const minimum = setting.minimum ?? -Infinity;
    const maximum = setting.maximum ?? Infinity;
    const next = Math.min(maximum, Math.max(minimum, current + delta));
    const decimals =
      setting.type === "integer"
        ? 0
        : String(value ?? "").split(".")[1]?.length || 0;
    onCommit(Number(next.toFixed(decimals)));
  };
  return (
    <div className="number-control">
      <button
        type="button"
        aria-label="Decrease value"
        disabled={
          disabled ||
          (setting.minimum !== undefined && Number(value) <= setting.minimum)
        }
        onClick={() => updateNumber(-1)}
      >
        −
      </button>
      <input
        type="number"
        required
        step={setting.type === "integer" ? 1 : "any"}
        min={setting.minimum}
        max={setting.maximum}
        value={String(value ?? "")}
        disabled={disabled}
        onChange={(event) => onChange(event.currentTarget.value)}
        onBlur={(event) => {
          if (
            event.relatedTarget instanceof HTMLButtonElement &&
            event.currentTarget.parentElement?.contains(event.relatedTarget)
          )
            return;
          onSaveDraft(event.currentTarget.value);
        }}
      />
      <button
        type="button"
        aria-label="Increase value"
        disabled={
          disabled ||
          (setting.maximum !== undefined && Number(value) >= setting.maximum)
        }
        onClick={() => updateNumber(1)}
      >
        +
      </button>
    </div>
  );
}
