import type { FormEvent, RefObject } from "react";
import type { PanelState } from "../documentationPanel";
import type { BugLinkTarget } from "./display/BugSummary";
import { StatusMessage } from "./display/StatusMessage";
import { AddPropForm } from "./forms/AddPropertyForm";
import { PropertiesForm } from "./forms/PropertiesForm";
import { PanelCard } from "./layout/PanelCard";
import { PanelTabPanel } from "./layout/PanelTabPanel";
import { loadingProps } from "../dashboardLoading";
import type {
  DocPropDefinition,
  DocPropValue,
} from "../../config/docProperties";
import { useActivityPanelAnimation } from "./useActivityPanelAnimation";

interface ActivityPanelProps {
  state: PanelState;
  hidden: boolean;
  draftProperties: Record<string, DocPropValue>;
  propertiesForm: RefObject<HTMLFormElement | null>;
  actionStatus: string;
  actionError: boolean;
  addPropStatus: string;
  addingProp: boolean;
  removingProp?: boolean;
  removePropDisabled?: boolean;
  restoreBusy?: boolean;
  suggestionBusy?: boolean;
  onPropChange(key: string, value: DocPropValue): void;
  onAddProp(name: string, field: DocPropDefinition): void;
  onRemoveProp?(name: string): void;
  onPropTextFocus(): void;
  onPropTextBlur(nextTextInput: boolean): void;
  onRefreshBugs?(): void;
  onOpenBug?(i: number, location: number, target: BugLinkTarget): void;
  onComponentSuggestion?(accept: boolean): void;
  onSubmit(event: FormEvent<HTMLFormElement>): void;
}

/**
 * Renders the property editors.
 * @param param1 The activity panel properties.
 * @param param1.state The dashboard state to display.
 * @param param1.hidden Whether the panel is hidden.
 * @param param1.draftProperties The current draft property values.
 * @param param1.propertiesForm A reference to the properties form.
 * @param param1.actionStatus The current document action status.
 * @param param1.actionError Whether the document action status is an error.
 * @param param1.addPropStatus The add-property error or status.
 * @param param1.addingProp Whether a property is being added.
 * @param param1.removingProp Whether a property is being removed.
 * @param param1.removePropDisabled Whether property removal is disabled.
 * @param param1.restoreBusy Whether document restoration is in progress.
 * @param param1.suggestionBusy Whether a component suggestion action is in progress.
 * @param param1.onPropChange Updates a draft property.
 * @param param1.onAddProp Adds a custom document property.
 * @param param1.onRemoveProp Removes a custom document property.
 * @param param1.onPropTextFocus Reports focus entering a property text field.
 * @param param1.onPropTextBlur Reports focus leaving a property text field.
 * @param param1.onComponentSuggestion Accepts or dismisses a component suggestion.
 * @param param1.onSubmit Handles property form submission.
 * @returns The Props tab panel.
 * @environment Needs review.
 */
export function ActivityPanel({
  state,
  hidden,
  draftProperties,
  propertiesForm,
  actionStatus,
  actionError,
  addPropStatus,
  addingProp,
  removingProp,
  removePropDisabled,
  restoreBusy,
  suggestionBusy,
  onPropChange,
  onAddProp,
  onRemoveProp,
  onPropTextFocus,
  onPropTextBlur,
  onComponentSuggestion,
  onSubmit,
}: ActivityPanelProps) {
  const panel = useActivityPanelAnimation(state.propertiesFile, hidden);
  const previewNotice =
    state.readOnlyNotice ??
    "Preview file cannot be verified. Showing the last document, if available; document actions are disabled.";

  return (
    <PanelTabPanel
      panelRef={panel}
      id="dashboard-panel"
      className="dashboard-panel"
      labelledBy="dashboard-tab"
      hidden={hidden}
    >
      {state.propertiesLoading ? (
        <PanelCard
          className="content-card"
          aria-labelledby="properties-title"
          aria-busy="true"
          dangerouslySetInnerHTML={{ __html: loadingProps }}
        />
      ) : (
        <PanelCard className="content-card" aria-labelledby="properties-title">
          <div className="section-heading properties-heading">
            <h2 id="properties-title">Current document properties</h2>
          </div>
          {state.previewReadOnly && (
            <p className="muted" role="status">
              {previewNotice}
            </p>
          )}
          <fieldset
            className="document-properties-fields"
            disabled={state.previewReadOnly || restoreBusy}
          >
            {state.propertiesError ? (
              <p className="error">{state.propertiesError}</p>
            ) : state.properties?.length ? (
              <PropertiesForm
                properties={state.properties}
                documentKey={state.propertiesFile}
                currentUser={state.currentUser}
                values={draftProperties}
                formRef={propertiesForm}
                componentSuggestion={state.componentSuggestion}
                suggestionBusy={suggestionBusy}
                removeBusy={removingProp}
                removeDisabled={removePropDisabled}
                onRemoveProp={onRemoveProp}
                onComponentSuggestion={onComponentSuggestion}
                onChange={onPropChange}
                onTextFocus={onPropTextFocus}
                onTextBlur={onPropTextBlur}
                onSubmit={onSubmit}
              />
            ) : (
              <p className="muted empty-message">
                {state.propertiesError || "No paired documentation is active."}
              </p>
            )}
            {state.propertiesFile &&
              !state.propertiesError &&
              state.hasSyncedMarkdown && (
                <AddPropForm
                  key={state.propertiesFile}
                  busy={addingProp || !!removingProp}
                  error={addPropStatus}
                  existingNames={
                    state.properties?.map((prop) => prop.key) ?? []
                  }
                  componentKinds={state.componentKinds}
                  onAdd={onAddProp}
                />
              )}
          </fieldset>
          {actionStatus && (
            <StatusMessage message={actionStatus} error={actionError} />
          )}
        </PanelCard>
      )}
    </PanelTabPanel>
  );
}
