import type { PanelSettingField } from "../../documentationPanel";

/**
 * Renders the directory browse icon.
 * @returns The folder icon.
 */
function FolderIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 19V5h6l2 2h10v12H3Z" />
    </svg>
  );
}

/**
 * Renders a directory setting with browse and list controls.
 * @param param1 The directory editor properties.
 * @param param1.setting The setting metadata.
 * @param param1.value The current single-directory value.
 * @param param1.items The current directory list.
 * @param param1.disabled Whether the controls are disabled.
 * @param param1.onBrowse Opens the directory picker for the setting or list entry.
 * @param param1.onCommit Saves an updated directory list.
 * @returns The directory setting editor.
 * @environment
 */
export function DirectorySettingEditor({
  setting,
  value,
  items,
  disabled,
  onBrowse,
  onCommit,
}: {
  setting: PanelSettingField;
  value: unknown;
  items: string[];
  disabled: boolean;
  onBrowse(key: string, index?: number, expectedRoot?: string): void;
  onCommit(value: unknown): void;
}) {
  if (setting.type === "string") {
    return (
      <div className="setting-input-row">
        <span className="directory-value" title={String(value ?? "")}>
          {String(value ?? "")}
        </span>
        <button
          className="setting-action-button"
          type="button"
          disabled={disabled}
          aria-label="Browse for directory"
          title="Browse for directory"
          onClick={() => onBrowse(setting.key)}
        >
          <FolderIcon />
        </button>
      </div>
    );
  }

  return (
    <div className="setting-list">
      {items.map((item, index) => (
        <div className="setting-list-item" key={`${index}-${item}`}>
          <span className="directory-value" title={item}>
            {item}
          </span>
          <div className="list-actions">
            <button
              className="setting-action-button"
              type="button"
              disabled={disabled}
              aria-label="Change directory"
              title="Change directory"
              onClick={() => onBrowse(setting.key, index, item)}
            >
              <FolderIcon />
            </button>
            <button
              className="setting-action-button setting-remove-button"
              type="button"
              disabled={disabled}
              aria-label={`Remove ${setting.label} item`}
              title="Remove directory"
              onClick={() =>
                onCommit(items.filter((_, itemIndex) => itemIndex !== index))
              }
            >
              <span className="setting-action-symbol" aria-hidden="true">
                ×
              </span>
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="setting-action-button"
        disabled={disabled}
        aria-label="Add directory"
        title="Add directory"
        onClick={() => onBrowse(setting.key)}
      >
        <span className="setting-action-symbol" aria-hidden="true">
          +
        </span>
      </button>
    </div>
  );
}
