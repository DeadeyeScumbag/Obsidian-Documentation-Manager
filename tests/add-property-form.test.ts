// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { AddPropertyForm } from "../src/views/components/forms/AddPropertyForm";

afterEach(cleanup);

it("reveals the DocProps creation form and collapses to the added property after success", () => {
  const onAdd = vi.fn();
  const props = {
    busy: false,
    error: "",
    existingNames: [],
    componentKinds: ["generic"],
    onAdd,
  };
  const { container, rerender } = render(createElement(AddPropertyForm, props));
  const toggle = screen.getByRole("button", { name: "Add custom property" });
  const reveal = container.querySelector(".add-property-reveal");

  expect(reveal?.getAttribute("data-expanded")).toBe("false");
  fireEvent.click(toggle);
  expect(reveal?.getAttribute("data-expanded")).toBe("true");

  fireEvent.change(screen.getByLabelText("Name"), {
    target: { value: "priority" },
  });
  fireEvent.change(screen.getByLabelText("Type"), {
    target: { value: "number" },
  });
  fireEvent.change(screen.getByLabelText("Default value"), {
    target: { value: "3" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add property" }));

  expect(onAdd).toHaveBeenCalledWith("priority", {
    type: "number",
    default: 3,
    validValues: [],
  });

  rerender(createElement(AddPropertyForm, { ...props, busy: true }));
  rerender(createElement(AddPropertyForm, props));
  expect(reveal?.getAttribute("data-expanded")).toBe("false");
  fireEvent.click(screen.getByRole("button", { name: "Add custom property" }));
  expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
  expect(
    screen.getByRole("button", { name: "Cancel adding custom property" }),
  ).toBeTruthy();
});
