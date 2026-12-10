import { createElement, createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PropertyEditor } from "../src/views/components/fields/PropertyEditor";
import { PropertiesForm } from "../src/views/components/forms/PropertiesForm";
import {
  advanceReviewDateInput,
  formatLocalReviewDate,
  parseReviewDate,
} from "../src/views/components/fields/ReviewDateField";

describe("review date field", () => {
  const props = {
    property: { key: "lastReviewed", value: "2026-12-06", options: [] },
    value: "2026-12-06",
    onChange: vi.fn(),
  };

  it("renders an editable date field with an accessible today button", () => {
    const html = renderToStaticMarkup(createElement(PropertyEditor, props));
    expect(html).toContain('type="text"');
    expect(html).toContain('value="2026-12-06"');
    expect(html).toContain('placeholder="YYYY-MM-DD"');
    expect(html).toContain('aria-label="Set date to today"');
    expect(html).toContain(">Today</button>");
    expect(html).toContain('class="date-input-controls"');
    expect(html).not.toContain("<svg");
  });

  it("formats today using the local calendar date", () => {
    expect(formatLocalReviewDate(new Date(2026, 0, 1, 0, 30))).toBe(
      "2026-01-01",
    );
    expect(formatLocalReviewDate(new Date(2026, 11, 31, 23, 30))).toBe(
      "2026-12-31",
    );
  });

  it("keeps ordinary properties as text inputs", () => {
    const field = PropertyEditor({
      ...props,
      property: { key: "description", value: "", options: [] },
      value: "",
    });

    expect(field.props.children.props.type).toBe("text");
    expect(field.props.children.props.required).toBeUndefined();
  });

  it("omits the component type placeholder while retaining other select placeholders", () => {
    const property = {
      key: "componentType",
      value: "view",
      options: ["view", "screen"],
    };
    const render = (key: string, value: string) =>
      renderToStaticMarkup(
        createElement(PropertyEditor, {
          property: { ...property, key },
          value,
          onChange: vi.fn(),
        }),
      );

    expect(render("componentType", "view")).not.toContain("Select a value");
    expect(render("componentType", "view")).toContain(
      '<option value="&quot;view&quot;" selected="">',
    );
    expect(render("componentType", "")).toContain(
      '<option value="" hidden="" selected="">',
    );
    expect(render("componentType", "unknown")).toContain(
      '<option value="" hidden="" selected="">',
    );
    expect(render("other", "")).toContain("Select a value");
  });

  it("accepts real ISO dates, including leap days and early years", () => {
    expect(parseReviewDate("2028-02-29")?.toISOString()).toBe(
      "2028-02-29T00:00:00.000Z",
    );
    expect(parseReviewDate("0001-01-01")?.toISOString()).toBe(
      "0001-01-01T00:00:00.000Z",
    );
    for (const date of [
      "2027-02-29",
      "2026-04-31",
      "2026-13-01",
      "0000-01-01",
      "2026-1-01",
    ]) {
      expect(parseReviewDate(date)).toBeUndefined();
    }
  });

  it("shows a validation message for an invalid typed date", () => {
    const html = renderToStaticMarkup(
      createElement(PropertyEditor, { ...props, value: "2027-02-29" }),
    );

    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain("Enter a valid date in YYYY-MM-DD format.");
  });

  it("advances across year and month separators while typing digits", () => {
    expect(advanceReviewDateInput("2026", 4, "insertText", "6")).toEqual({
      value: "2026-",
      cursor: 5,
      selectionEnd: 5,
    });
    expect(advanceReviewDateInput("2026-12", 7, "insertText", "2")).toEqual({
      value: "2026-12-",
      cursor: 8,
      selectionEnd: 8,
    });
    expect(advanceReviewDateInput("2026-12-06", 4, "insertText", "6")).toEqual({
      value: "2026-12-06",
      cursor: 5,
      selectionEnd: 7,
    });
    expect(advanceReviewDateInput("2026-12-06", 7, "insertText", "2")).toEqual({
      value: "2026-12-06",
      cursor: 8,
      selectionEnd: 10,
    });
    expect(advanceReviewDateInput("202612-06", 4, "insertText", "6")).toEqual({
      value: "2026-12-06",
      cursor: 5,
      selectionEnd: 7,
    });
  });

  it("preserves deletions and tolerates manually typed separators", () => {
    expect(
      advanceReviewDateInput("2026", 4, "deleteContentBackward", null),
    ).toEqual({ value: "2026", cursor: 4, selectionEnd: 4 });
    expect(advanceReviewDateInput("2026--", 6, "insertText", "-")).toEqual({
      value: "2026-",
      cursor: 5,
      selectionEnd: 5,
    });
    expect(advanceReviewDateInput("2026123456", 4, "insertText", "6")).toEqual({
      value: "2026123456",
      cursor: 4,
      selectionEnd: 4,
    });
  });

  it("groups component type and review date even when other properties separate them", () => {
    const html = renderToStaticMarkup(
      createElement(PropertiesForm, {
        properties: [
          { key: "lastReviewed", value: "2026-12-06", options: [] },
          { key: "other", value: "unchanged", options: [] },
          { key: "componentType", value: "view", options: ["view"] },
        ],
        values: {},
        formRef: createRef<HTMLFormElement>(),
        onChange: vi.fn(),
        onTextFocus: vi.fn(),
        onTextBlur: vi.fn(),
        onSubmit: vi.fn(),
      }),
    );
    const row = html.split('<div class="property-row">')[1];

    expect(row).toContain(
      '<label class="property-field"><span>componentType</span><select',
    );
    expect(row).toContain(">lastReviewed</label>");
    expect(row).not.toContain("inline-field");
    expect(html.match(/>lastReviewed<\/label>/g)).toHaveLength(1);
    expect(html).toContain('value="unchanged"');
  });

  it("renders a single field normally when its paired property is absent", () => {
    const html = renderToStaticMarkup(
      createElement(PropertiesForm, {
        properties: [{ key: "lastReviewed", value: "2026-12-06", options: [] }],
        values: {},
        formRef: createRef<HTMLFormElement>(),
        onChange: vi.fn(),
        onTextFocus: vi.fn(),
        onTextBlur: vi.fn(),
        onSubmit: vi.fn(),
      }),
    );

    expect(html).not.toContain('class="property-row"');
    expect(html).toContain('value="2026-12-06"');
  });
});
