import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PendingSyncs } from "../src/views/components/display/PendingSyncs";

describe("PendingSyncs", () => {
  it("shows the current file and total remaining without showing queued files", () => {
    const html = renderToStaticMarkup(
      createElement(PendingSyncs, {
        currentFile: "src/current.ts",
        files: ["src/next.ts", "src/later.ts"],
      }),
    );

    expect(html).toContain("Pending syncs (3)");
    expect(html).toContain('title="src/current.ts"');
    expect(html).toContain('<bdi dir="ltr">src/current.ts</bdi>');
    expect(html).not.toContain("src/next.ts");
    expect(html).not.toContain("src/later.ts");
    expect(html).not.toContain("<ul");
  });

  it("shows the queued count without claiming a file is syncing", () => {
    const html = renderToStaticMarkup(
      createElement(PendingSyncs, { files: ["src/next.ts"] }),
    );

    expect(html).toContain("Pending syncs (1)");
    expect(html).not.toContain("src/next.ts");
  });

  it("shows zero when no files remain", () => {
    const html = renderToStaticMarkup(
      createElement(PendingSyncs, { files: [] }),
    );

    expect(html).toContain("Pending syncs (0)");
  });
});
