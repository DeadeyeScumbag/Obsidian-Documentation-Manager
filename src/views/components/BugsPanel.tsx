import type { PanelState } from "../documentationPanel";
import { BugSummary } from "./display/BugSummary";
import type { BugLinkTarget } from "./display/BugSummary";
import { PanelCard } from "./layout/PanelCard";
import { PanelTabPanel } from "./layout/PanelTabPanel";

/**
 * Renders the bugs panel within the documentation panel, displaying the bug summary and providing refresh and open actions.
 * @param param1 The props object.
 * @param param1.state The current state of the documentation panel.
 * @param param1.hidden Whether the bugs panel is hidden.
 * @param param1.onRefresh Callback to refresh the bugs.
 * @param param1.onOpen Callback to open a specific bug.
 * @returns The rendered bugs panel component.
 * @environment Needs review. Observed imports: `./layout/PanelTabPanel`, `./layout/PanelCard`, `./display/BugSummary`.
 */
export function BugsPanel({
  state,
  hidden,
  onRefresh,
  onOpen,
}: {
  state: PanelState;
  hidden: boolean;
  onRefresh(): void;
  onOpen(index: number, location: number, target: BugLinkTarget): void;
}) {
  return (
    <PanelTabPanel
      id="bugs-panel"
      className="bugs-panel"
      labelledBy="bugs-tab"
      hidden={hidden}
    >
      <PanelCard className="content-card" aria-labelledby="bugs-title">
        <div className="section-heading bugs-heading">
          <h2 id="bugs-title">Bugs</h2>
          <button
            type="button"
            aria-label="Refresh bugs"
            disabled={!!state.bugsLoading}
            onClick={onRefresh}
          >
            Refresh
          </button>
        </div>
        {state.bugs?.repository && (
          <p className="muted completion-caption">{state.bugs.repository}</p>
        )}
        <BugSummary
          report={state.bugs}
          loading={state.bugsLoading}
          onOpen={onOpen}
        />
      </PanelCard>
    </PanelTabPanel>
  );
}
