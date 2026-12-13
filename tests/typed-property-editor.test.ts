// @vitest-environment jsdom
import { createElement, createRef, useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PropertyEditor } from "../src/views/components/fields/PropertyEditor";
import { PropertiesForm } from "../src/views/components/forms/PropertiesForm";
import type { DocPropertyValue } from "../src/config/docProperties";

afterEach(cleanup);

describe("typed property editor", () => {
  it.each([
    ["text", "note", "hello", "text"],
    ["link", "link", "[name](target)", "text"],
    ["number", "count", 2, "number"],
    ["date", "released", "2028-02-29", "date"],
    ["datetime", "updated", "2028-02-29T12:30:45", "datetime-local"],
  ] as const)("uses a %s input for %s", (type, key, value, inputType) => {
    const onChange = vi.fn();
    render(
      createElement(PropertyEditor, {
        property: { key, type, value, options: [] },
        value,
        onChange,
      }),
    );
    const input = screen.getByLabelText(key) as HTMLInputElement;
    expect(input.type).toBe(inputType);
    if (type === "datetime") expect(input.step).toBe("1");
    if (type === "number") {
      fireEvent.change(input, { target: { value: "2.5" } });
      expect(onChange).toHaveBeenCalledWith(2.5);
    }
  });

  it("uses a checkbox for constrained boolean values", () => {
    const onChange = vi.fn();
    const property = {
      key: "enabled",
      type: "checkbox" as const,
      value: true,
      options: [true, false],
    };
    const { rerender } = render(
      createElement(PropertyEditor, { property, value: true, onChange }),
    );
    const input = screen.getByRole("checkbox", {
      name: "enabled",
    }) as HTMLInputElement;
    fireEvent.click(input);
    expect(onChange).toHaveBeenCalledWith(false);
    rerender(
      createElement(PropertyEditor, {
        property: { ...property, options: [true] },
        value: true,
        onChange,
      }),
    );
    expect(input.disabled).toBe(true);
  });

  it("allows an invalid stored value to be repaired using a constrained displayed default", () => {
    const onChange = vi.fn();
    render(
      createElement(PropertiesForm, {
        properties: [
          {
            key: "enabled",
            type: "checkbox",
            value: true,
            options: [true],
            invalidValue: true,
          },
        ],
        values: {},
        formRef: createRef<HTMLFormElement>(),
        onChange,
        onTextFocus: vi.fn(),
        onTextBlur: vi.fn(),
        onSubmit: vi.fn(),
      }),
    );
    expect(
      (screen.getByRole("checkbox", { name: "enabled" }) as HTMLInputElement)
        .disabled,
    ).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Use displayed value for enabled" }),
    );
    expect(onChange).toHaveBeenCalledWith("enabled", true);
  });

  it("uses the configured scalar editor for an existing value of the wrong type", () => {
    render(
      createElement(PropertyEditor, {
        property: { key: "note", type: "text", value: false, options: [] },
        value: false,
        onChange: vi.fn(),
      }),
    );
    expect(
      (screen.getByRole("textbox", { name: "note" }) as HTMLInputElement).type,
    ).toBe("text");
  });

  it("keeps inferred numbers numeric while editing an unconfigured property", () => {
    const onChange = vi.fn();
    const property = { key: "count", value: 2, options: [] };
    const { rerender } = render(
      createElement(PropertyEditor, { property, value: 2, onChange }),
    );
    const input = screen.getByRole("spinbutton", {
      name: "count",
    }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "2.5" } });
    expect(onChange).toHaveBeenLastCalledWith(2.5);
    rerender(createElement(PropertyEditor, { property, value: "", onChange }));
    expect(input.type).toBe("number");
    expect(input.checkValidity()).toBe(false);
  });

  it("edits list chips with allowed typed suggestions and blocks invalid drafts", () => {
    const onChange = vi.fn();
    function Editor() {
      const [value, setValue] = useState<DocPropertyValue>([2]);
      return createElement(
        "form",
        { "aria-label": "properties" },
        createElement(PropertyEditor, {
          property: {
            key: "sizes",
            type: "list",
            value,
            options: [2, "large"],
          },
          value,
          onChange: (next) => {
            setValue(next);
            onChange(next);
          },
        }),
      );
    }
    render(createElement(Editor));
    const form = screen.getByRole("form", {
      name: "properties",
    }) as HTMLFormElement;
    const input = screen.getByRole("combobox", {
      name: "sizes",
    }) as HTMLInputElement;
    fireEvent.focus(input);
    expect(screen.getByRole("listbox").classList.contains("native-scrollbar")).toBe(true);
    fireEvent.change(input, { target: { value: "invalid" } });
    fireEvent.blur(input);
    expect(screen.getByRole("alert").textContent).toBe(
      "Choose an allowed value.",
    );
    expect(form.checkValidity()).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "large" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenLastCalledWith([2, "large"]);
    expect(form.checkValidity()).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Remove sizes value 2 (1)" }),
    );
    expect(onChange).toHaveBeenLastCalledWith(["large"]);
  });

  it("preserves numeric list values, text tags, and empty values", () => {
    const onChange = vi.fn();
    const property = {
      key: "tags",
      type: "tags" as const,
      value: [],
      options: [],
    };
    const { rerender } = render(
      createElement(PropertyEditor, { property, value: [], onChange }),
    );
    const input = screen.getByRole("textbox", { name: "tags" });
    fireEvent.change(input, { target: { value: "42" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(["42"]);
    rerender(
      createElement(PropertyEditor, {
        property: { key: "sizes", type: "list", value: [], options: [] },
        value: [],
        onChange,
      }),
    );
    const listInput = screen.getByRole("textbox", { name: "sizes" });
    fireEvent.change(listInput, { target: { value: "2.5" } });
    fireEvent.keyDown(listInput, { key: "Enter" });
    expect(onChange).toHaveBeenLastCalledWith([2.5]);
    fireEvent.click(screen.getByRole("button", { name: "Add empty value" }));
    expect(onChange).toHaveBeenLastCalledWith([""]);
  });

  it("discards an unfinished list draft when the document changes", () => {
    const property = {
      key: "sizes",
      type: "list" as const,
      value: [2],
      options: [],
    };
    const props = { property, value: [2], onChange: vi.fn() };
    const { rerender } = render(
      createElement(PropertyEditor, { ...props, documentKey: "a" }),
    );
    fireEvent.change(screen.getByRole("textbox", { name: "sizes" }), {
      target: { value: "unfinished" },
    });
    rerender(createElement(PropertyEditor, { ...props, documentKey: "b" }));
    expect(
      (screen.getByRole("textbox", { name: "sizes" }) as HTMLInputElement)
        .value,
    ).toBe("");
  });
});
