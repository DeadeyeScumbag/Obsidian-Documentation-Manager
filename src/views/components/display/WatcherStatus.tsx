import type { PanelState } from "../../documentationPanel";

/**
 * Displays watcher status and a pause or resume control.
 * @param param1 The watcher status properties.
 * @param param1.watcher The current watcher state.
 * @param param1.target The watcher being displayed.
 * @param param1.busy Whether a watcher action is in progress.
 * @param param1.controlError An error from a watcher control action.
 * @param param1.onToggle Called to pause or resume the watcher.
 * @returns The watcher status section.
 * @environment
 */
export function WatcherStatus({
  watcher,
  target,
  busy,
  controlError,
  onToggle,
}: {
  watcher: PanelState["watcher"];
  target: "source" | "documentation";
  busy: boolean;
  controlError: string;
  onToggle: () => void;
}) {
  const status = watcher.status === "stopped" ? "off" : watcher.status;
  const isPaused = watcher.status === "paused";
  const action = `${isPaused ? "Resume" : "Pause"} ${target} watcher`;
  const label =
    target === "source" ? "Source watcher" : "Documentation watcher";

  return (
    <section aria-label={label}>
      <div className="section-heading watcher-heading">
        <div className="watcher-label">
          <span className="eyebrow">{label.toUpperCase()}</span>
          {(controlError || watcher.error) && (
            <span className="watcher-error error" role="status">
              {controlError || watcher.error}
            </span>
          )}
        </div>
        <div className="watcher-controls">
          <span className={`watcher-pill status-${status}`}>{status}</span>
          <button
            type="button"
            className="quiet-button"
            aria-label={action}
            title={action}
            disabled={busy || (watcher.status !== "watching" && !isPaused)}
            onClick={onToggle}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              {isPaused ? (
                <path d="M8 5v14l11-7z" />
              ) : (
                <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
