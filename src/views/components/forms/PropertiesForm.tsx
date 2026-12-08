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
  onChange(key: string, value: DocPropertyValue): void;
  onTextFocus(): void;
  onTextBlur(nextTextInput: boolean): void;
  onSubmit(event: FormEvent<HTMLFormElement>): void;
}

export function PropertiesForm({
  properties,
  documentKey,
  currentUser,
  values,
  formRef,
  onChange,
  onTextFocus,
  onTextBlur,
  onSubmit,
}: PropertiesFormProps) {
  const lastReviewed = properties.some((property) => property.key === "componentType")
    ? properties.find((property) => property.key === "lastReviewed")
    : undefined;
  const renderProperty = (property: PanelProperty) => {
    const value = values[property.key] ?? property.value;
    return (
      <Fragment key={property.key}>
        <PropertyEditor
          property={property}
          documentKey={documentKey}
          currentUser={currentUser}
          value={value}
          onChange={(next) => onChange(property.key, next)}
        />
        {property.invalidValue && <>
          <StatusMessage error message={`Existing value for "${property.key}" is invalid. Edit the field to replace it.`} />
          <button type="button" aria-label={`Use displayed value for ${property.key}`}
            onClick={() => onChange(property.key, value)}>
            Use displayed value
          </button>
        </>}
      </Fragment>
    );
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocusCapture={(event) => {
      if (isTextInput(event.target)) onTextFocus();
    }} onBlurCapture={(event) => {
      if (isTextInput(event.target)) {
        onTextBlur(event.currentTarget.contains(event.relatedTarget) && isTextInput(event.relatedTarget));
      }
    }}>
      <div className="property-grid">
        {properties.map((property) => {
          if (lastReviewed) {
            if (property.key === "lastReviewed") return null;
            if (property.key === "componentType") {
              return (
                <div className="property-row" key={property.key}>
                  {renderProperty(property)}
                  {renderProperty(lastReviewed)}
                </div>
              );
            }
          }
          return renderProperty(property);
        })}
      </div>
    </form>
  );
}
