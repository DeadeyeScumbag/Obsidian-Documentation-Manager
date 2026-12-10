import { Fragment } from "react";
import type { FormEvent, RefObject } from "react";
import type { PanelProperty } from "../../documentationPanel";
import { PropertyEditor } from "../fields/PropertyEditor";
import { StatusMessage } from "../display/StatusMessage";
import type { DocPropertyValue } from "../../../config/docProperties";
import { isTextInput } from "../fields/inputEvents";

interface PropertiesFormProps {
  properties: PanelProperty[];
  documentKey?: string;
  currentUser?: string;
  values: Record<string, DocPropertyValue>;
  formRef: RefObject<HTMLFormElement | null>;
  componentSuggestion?: string;
  suggestionBusy?: boolean;
  removeBusy?: boolean;
  removeDisabled?: boolean;
  onRemoveProperty?(key: string): void;
  onComponentSuggestion?(accept: boolean): void;
  onChange(key: string, value: DocPropertyValue): void;
  onTextFocus(): void;
  onTextBlur(nextTextInput: boolean): void;
  onSubmit(event: FormEvent<HTMLFormElement>): void;
}

/**
 * Renders editable document properties and component suggestions.
 * @param param1 The properties form options.
 * @param param1.properties The property metadata to display.
 * @param param1.documentKey The identity of the current document.
 * @param param1.currentUser The user available for review approval.
 * @param param1.values The current draft property values.
 * @param param1.formRef A reference to the form element.
 * @param param1.componentSuggestion An optional suggested component kind.
 * @param param1.suggestionBusy Whether a suggestion action is in progress.
 * @param param1.removeBusy Whether a property removal is in progress.
 * @param param1.removeDisabled Whether property removal is disabled.
 * @param param1.onRemoveProperty Removes a document-only property.
 * @param param1.onComponentSuggestion Accepts or dismisses the component suggestion.
 * @param param1.onChange Receives property value changes.
 * @param param1.onTextFocus Reports focus entering a text input.
 * @param param1.onTextBlur Reports focus leaving a text input.
 * @param param1.onSubmit Handles form submission.
 * @returns The document properties form.
 * @environment Needs review. Observed imports: `../fields/PropertyEditor`, `react`, `../display/StatusMessage`, `../fields/inputEvents`.
 */
export function PropertiesForm({
  properties,
  documentKey,
  currentUser,
  values,
  formRef,
  componentSuggestion,
  suggestionBusy,
  removeBusy,
  removeDisabled,
  onRemoveProperty,
  onComponentSuggestion,
  onChange,
  onTextFocus,
  onTextBlur,
  onSubmit,
}: PropertiesFormProps) {
  const lastReviewed = properties.some(
    (property) => property.key === "componentType",
  )
    ? properties.find((property) => property.key === "lastReviewed")
    : undefined;
  const renderProperty = (property: PanelProperty) => {
    const value = values[property.key] ?? property.value;
    const editor = (
      <PropertyEditor
        property={property}
        documentKey={documentKey}
        currentUser={currentUser}
        value={value}
        onChange={(next) => onChange(property.key, next)}
      />
    );
    return (
      <Fragment key={property.key}>
        {property.documentOnly && onRemoveProperty ? (
          <div className="document-property-row">
            {editor}
            <button
              type="button"
              className="setting-action-button setting-remove-button"
              aria-label={`Remove ${property.key}`}
              title={`Remove ${property.key}`}
              disabled={removeDisabled || removeBusy}
              onClick={() => onRemoveProperty(property.key)}
            >
              <span className="setting-action-symbol" aria-hidden="true">
                ×
              </span>
            </button>
          </div>
        ) : (
          editor
        )}
        {property.invalidValue && (
          <>
            <StatusMessage
              error
              message={`Existing value for "${property.key}" is invalid. Edit the field to replace it.`}
            />
            <button
              type="button"
              aria-label={`Use displayed value for ${property.key}`}
              onClick={() => onChange(property.key, value)}
            >
              Use displayed value
            </button>
          </>
        )}
      </Fragment>
    );
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      inert={removeBusy}
      onFocusCapture={(event) => {
        if (isTextInput(event.target)) onTextFocus();
      }}
      onBlurCapture={(event) => {
        if (isTextInput(event.target)) {
          onTextBlur(
            event.currentTarget.contains(event.relatedTarget) &&
              isTextInput(event.relatedTarget),
          );
        }
      }}
    >
      <div className="property-grid">
        {properties.map((property) => {
          if (lastReviewed && property.key === "lastReviewed") return null;
          if (property.key === "componentType") {
            return (
              <Fragment key={property.key}>
                {componentSuggestion && (
                  <div className="component-suggestion">
                    <span>
                      Suggested component type:{" "}
                      <strong>{componentSuggestion}</strong>
                    </span>
                    <div className="list-actions">
                      <button
                        type="button"
                        className="setting-action-button component-suggestion-accept"
                        aria-label="Accept"
                        title="Accept suggestion"
                        disabled={suggestionBusy}
                        onClick={() => onComponentSuggestion?.(true)}
                      >
                        <span
                          className="setting-action-symbol"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      </button>
                      <button
                        type="button"
                        className="setting-action-button setting-remove-button"
                        aria-label="Reject"
                        title="Reject suggestion"
                        disabled={suggestionBusy}
                        onClick={() => onComponentSuggestion?.(false)}
                      >
                        <span
                          className="setting-action-symbol"
                          aria-hidden="true"
                        >
                          ×
                        </span>
                      </button>
                    </div>
                  </div>
                )}
                {lastReviewed ? (
                  <div className="property-row">
                    {renderProperty(property)}
                    {renderProperty(lastReviewed)}
                  </div>
                ) : (
                  renderProperty(property)
                )}
              </Fragment>
            );
          }
          return renderProperty(property);
        })}
      </div>
    </form>
  );
}
