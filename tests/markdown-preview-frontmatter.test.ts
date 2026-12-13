import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

const { JSDOM }: {
  JSDOM: new (html: string) => {
    window: Window & typeof globalThis & { close(): void };
  };
} = require("jsdom");

const script = readFileSync(join(__dirname, "../media/markdown-preview.js"), "utf8");
const styles = readFileSync(join(__dirname, "../media/markdown-preview.css"), "utf8");

function preview(value: string) {
  const dom = new JSDOM(
    `<table class="frontmatter"><tbody><tr><th>fileName</th><td></td></tr></tbody></table>`,
  );
  const { document } = dom.window;
  document.querySelector("td")!.textContent = value;
  runInNewContext(script, { document, window: dom.window });
  dom.window.dispatchEvent(new dom.window.Event("load"));
  return dom;
}

describe("Markdown preview frontmatter", () => {
  it("renders a source link without exposing its long URI", () => {
    const uri = "vscode://file/project%20name/src/example.ts";
    const dom = preview(`[example.ts](${uri})`);
    const link = dom.window.document.querySelector("td a")!;
    expect(link.textContent).toBe("example.ts");
    expect(link.getAttribute("href")).toBe(uri);
    expect(link.closest("table")?.classList.contains("odm-frontmatter")).toBe(true);
    dom.window.close();
  });

  it("constrains and wraps the frontmatter table", () => {
    const dom = preview("[example.ts](vscode://file/project/example.ts)");
    const { document, getComputedStyle } = dom.window;
    const style = document.createElement("style");
    style.textContent = styles;
    document.head.append(style);
    expect(getComputedStyle(document.querySelector("table")!).tableLayout).toBe("fixed");
    expect(getComputedStyle(document.querySelector("table")!).width).toBe("100%");
    expect(getComputedStyle(document.querySelector("td")!).overflowWrap).toBe("anywhere");
    dom.window.close();
  });

  it("updates links when preview content changes", () => {
    const dom = preview("[old.ts](vscode://file/project/old.ts)");
    const cell = dom.window.document.querySelector("td")!;
    cell.textContent = "[new.ts](vscode://file/project/new.ts)";
    dom.window.dispatchEvent(new dom.window.Event("vscode.markdown.updateContent"));
    expect(cell.querySelector("a")?.getAttribute("href")).toBe(
      "vscode://file/project/new.ts",
    );
    dom.window.close();
  });

  it("leaves other values and unsafe links unchanged", () => {
    for (const value of ["example.ts", "[example](javascript:alert(1))", "[example](https://example.com)"]) {
      const dom = preview(value);
      expect(dom.window.document.querySelector("td")?.textContent).toBe(value);
      expect(dom.window.document.querySelector("td a")).toBeNull();
      expect(dom.window.document.querySelector("table")?.classList.contains("odm-frontmatter")).toBe(false);
      dom.window.close();
    }
  });
});
