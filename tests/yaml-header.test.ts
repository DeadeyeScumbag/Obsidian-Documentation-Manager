import { describe, expect, it } from "vitest";
import YAML from "yaml";
import {
  parseYamlHeader,
  updateYamlHeader,
} from "../src/fileSync/markdown/blocks/yamlHeader";

describe("updateYamlHeader", () => {
  it.each(["alpha", "beta", "in-review", "production", "deprecated", "released", "active"])(
    "preserves the manually assigned %s status",
    (status) => {
      const updated = updateYamlHeader(
        { fileName: "current.md" },
        parseYamlHeader(`fileName: current.md\nStatus: ${status}\n`),
        "\n",
      );
      expect(YAML.parse(updated).Status).toBe(status);
    },
  );

  it("surfaces invalid YAML while parsing", () => {
    expect(() => parseYamlHeader("fileName: [")).toThrow();
  });

  it("updates changed properties while preserving the other YAML values and formatting", () => {
    const existingYaml = [
      "# User-managed metadata",
      'fileName: "[old.ts](vscode:/old.ts)"',
      "Platforms: Both # selected in the properties editor",
      "customCount: 2",
      "whereUsed:",
      "  - src/old.ts",
      "",
    ].join("\n");

    expect(
      updateYamlHeader(
        { fileName: "[new.ts](vscode:/new.ts)" },
        parseYamlHeader(existingYaml),
        "\n",
      ),
    ).toBe(
      [
        "# User-managed metadata",
        'fileName: "[new.ts](vscode:/new.ts)"',
        "Platforms: Both # selected in the properties editor",
        "customCount: 2",
        "",
      ].join("\n"),
    );
  });

  it("updates whereUsed without changing other properties", () => {
    const existingYaml =
      'fileName: "[current.ts](vscode:/current.ts)"\nPlatforms: Both\nwhereUsed:\n  - src/old.ts\n';

    expect(
      updateYamlHeader(
        {
          fileName: "[current.ts](vscode:/current.ts)",
          whereUsed: ["src/new.ts"],
        },
        parseYamlHeader(existingYaml),
        "\n",
      ),
    ).toBe(
      'fileName: "[current.ts](vscode:/current.ts)"\nPlatforms: Both\nwhereUsed:\n  - src/new.ts\n',
    );
  });

  it("keeps long links on one line and repairs previously wrapped links", () => {
    const link = "[TableHeaderCellEditor](src/views/components/forms/TableHeaderCellEditor.md)";
    const existingYaml = [
      'fileName: "[current.ts](vscode:/current.ts)"',
      "whereUsed:",
      '  - "[TableHeaderCellEditor](src/views/components/forms/TableHeaderCellEditor.m\\',
      '    d)"',
      "",
    ].join("\n");
    const result = updateYamlHeader(
      { fileName: "[current.ts](vscode:/current.ts)", whereUsed: [link] },
      parseYamlHeader(existingYaml),
      "\n",
    );

    expect(result).toContain(`  - "${link}"\n`);
    expect(YAML.parse(result).whereUsed).toEqual([link]);
  });

  it("adds the current author while preserving existing authors", () => {
    const existingYaml = "Author:\n  - previous\n";

    expect(
      updateYamlHeader(
        { fileName: "[current.ts](vscode:/current.ts)", Author: ["current"] },
        parseYamlHeader(existingYaml),
        "\n",
      ),
    ).toBe(
      'Author:\n  - previous\n  - current\nfileName: "[current.ts](vscode:/current.ts)"\n',
    );
  });

  it("does not add the same author more than once", () => {
    const existingYaml = "Author:\n  - current\n";

    expect(
      updateYamlHeader(
        { fileName: "[current.ts](vscode:/current.ts)", Author: ["current"] },
        parseYamlHeader(existingYaml),
        "\n",
      ),
    ).toBe(
      'Author:\n  - current\nfileName: "[current.ts](vscode:/current.ts)"\n',
    );
  });

  it("removes generated Author when no author is provided", () => {
    const existingYaml = "Author:\n  - previous\nfileName: current.md\n";

    expect(
      updateYamlHeader(
        { fileName: "[current.ts](vscode:/current.ts)" },
        parseYamlHeader(existingYaml),
        "\n",
      ),
    ).toBe('fileName: "[current.ts](vscode:/current.ts)"\n');
  });

  it("removes whereUsed while preserving other YAML properties", () => {
    const existingYaml =
      'fileName: "[current.ts](vscode:/current.ts)"\nPlatforms: Both\nwhereUsed:\n  - src/current.ts\ncustomCount: 2\n';

    expect(
      updateYamlHeader(
        { fileName: "[current.ts](vscode:/current.ts)" },
        parseYamlHeader(existingYaml),
        "\n",
      ),
    ).toBe(
      'fileName: "[current.ts](vscode:/current.ts)"\nPlatforms: Both\ncustomCount: 2\n',
    );
  });

  it("preserves CRLF line endings", () => {
    const existingYaml = "fileName: old.md\r\nPlatforms: Both";

    expect(
      updateYamlHeader(
        { fileName: "[new.ts](vscode:/new.ts)" },
        parseYamlHeader(existingYaml),
        "\r\n",
      ),
    ).toBe('fileName: "[new.ts](vscode:/new.ts)"\r\nPlatforms: Both\r\n');
  });
});
