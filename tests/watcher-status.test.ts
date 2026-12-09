import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { WatcherStatus } from "../src/views/components/display/WatcherStatus";

describe("WatcherStatus", () => {
  it.each([
    ["stopped", "off"],
    ["starting", "starting"],
    ["watching", "watching"],
    ["error", "error"],
  ] as const)("shows %s as %s without a status dot", (status, label) => {
    const html = renderToStaticMarkup(
      createElement(WatcherStatus, {
        watcher: { status },
        target: "source",
        busy: false,
        controlError: "",
        onToggle: () => undefined,
      }),
    );

    expect(html).toContain('aria-label="Source watcher"');
    expect(html).toContain("SOURCE WATCHER");
    expect(html).toContain(
      `<span class="watcher-pill status-${label}">${label}</span>`,
    );
  });

  it("shows watcher errors with the status", () => {
    const html = renderToStaticMarkup(
      createElement(WatcherStatus, {
        watcher: { status: "error", error: "Watcher failed" },
        target: "source",
        busy: false,
        controlError: "",
        onToggle: () => undefined,
      }),
    );

    expect(html).toContain(
      '<span class="eyebrow">SOURCE WATCHER</span><span class="watcher-error error" role="status">Watcher failed</span>',
    );
  });
});
