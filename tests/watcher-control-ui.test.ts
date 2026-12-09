// @vitest-environment jsdom
import { createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WatcherStatus } from "../src/views/components/display/WatcherStatus";

afterEach(cleanup);

describe("source watcher control", () => {
  it("offers pause and resume actions and disables them while busy", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      createElement(WatcherStatus, {
        watcher: { status: "watching" },
        target: "source",
        busy: false,
        controlError: "",
        onToggle,
      }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Pause source watcher" }),
    );
    expect(onToggle).toHaveBeenCalledOnce();
    rerender(
      createElement(WatcherStatus, {
        watcher: { status: "paused" },
        target: "source",
        busy: true,
        controlError: "",
        onToggle,
      }),
    );
    const resume = screen.getByRole("button", {
      name: "Resume source watcher",
    });
    expect((resume as HTMLButtonElement).disabled).toBe(true);
    rerender(
      createElement(WatcherStatus, {
        watcher: { status: "paused" },
        target: "source",
        busy: false,
        controlError: "Resume failed",
        onToggle,
      }),
    );
    fireEvent.click(resume);
    expect(onToggle).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("status").textContent).toBe("Resume failed");
  });
});
