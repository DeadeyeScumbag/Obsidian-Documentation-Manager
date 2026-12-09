// @vitest-environment jsdom
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { DocumentationHealthReport } from "../src/fileSync/markdown/documentationHealth";
import {
  HealthSummary,
  ProjectHealthSummary,
} from "../src/views/components/display/HealthSummary";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("document health summary", () => {
  it("shows audit errors instead of prompting for a source file", () => {
    render(
      createElement(HealthSummary, {
        error: "Audit unavailable",
        onOpenFinding: vi.fn(),
      }),
    );

    expect(
      screen.getByText("Health audit failed: Audit unavailable"),
    ).toBeTruthy();
  });

  describe("project health summary", () => {
    it("limits the affected files list height and allows scrolling", () => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        join(__dirname, "../src/views/documentationPanel.css"),
        "utf8",
      );
      document.head.append(style);
      try {
        render(
          createElement(ProjectHealthSummary, {
            report: {
              score: 60,
              sourceCount: 1,
              files: [
                {
                  filePath: "/workspace/src/file.ts",
                  label: "src/file.ts",
                  line: 0,
                  issueCount: 1,
                  findings: [],
                },
              ],
            },
            onOpenFile: vi.fn(),
          }),
        );

        fireEvent.click(screen.getByText("View affected files"));
        const list = screen
          .getByRole("button", { name: /src\/file.ts/ })
          .closest(".health-audit-content");
        expect(list).not.toBeNull();
        expect(getComputedStyle(list!).maxHeight).toBe("160px");
        expect(getComputedStyle(list!).overflowY).toBe("auto");
      } finally {
        style.remove();
      }
    });

    it("shows one link per affected file and opens the chosen file", () => {
      vi.useFakeTimers();
      const onOpenFile = vi.fn();
      render(
        createElement(ProjectHealthSummary, {
          report: {
            score: 60,
            sourceCount: 3,
            files: [
              {
                filePath: "/workspace/src/missing.ts",
                label: "src/missing.ts",
                line: 0,
                issueCount: 2,
                findings: [
                  { category: "jsdoc", filePath: "/workspace/src/missing.ts", line: 2, destination: "", message: "Missing JSDoc for run." },
                  { category: "description", filePath: "/workspace/src/missing.ts", line: 5, destination: "", message: "Missing parameter description." },
                ],
              },
              {
                filePath: "/workspace/docs/guide.md",
                label: "docs/guide.md",
                line: 3,
                issueCount: 1,
                findings: [],
              },
            ],
          },
          onOpenFile,
        }),
      );

      expect(
        (
          screen.getByRole("progressbar", {
            name: "Project health",
          }) as HTMLProgressElement
        ).value,
      ).toBe(60);
      fireEvent.click(screen.getByText("View affected files"));
      expect(screen.getAllByRole("button")).toHaveLength(2);
      const sourceFile = screen.getByRole("button", { name: /src\/missing.ts/ });
      fireEvent.mouseEnter(sourceFile);
      act(() => vi.advanceTimersByTime(999));
      expect(screen.queryByRole("tooltip")).toBeNull();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByRole("tooltip").textContent).toContain("Missing JSDoc for run.");
      expect(screen.getByRole("tooltip").textContent).toContain("Missing parameter description.");
      expect(screen.getByRole("tooltip").textContent).toContain("line 3");
      fireEvent.mouseLeave(sourceFile, { relatedTarget: screen.getByRole("tooltip") });
      expect(screen.getByRole("tooltip")).toBeTruthy();
      fireEvent.mouseLeave(screen.getByRole("tooltip"));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.focus(sourceFile);
      act(() => vi.advanceTimersByTime(999));
      expect(screen.queryByRole("tooltip")).toBeNull();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByRole("tooltip")).toBeTruthy();
      fireEvent.keyDown(sourceFile, { key: "Escape" });
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: /docs\/guide.md/ }));
      expect(onOpenFile).toHaveBeenCalledWith(1);
    });

    it("cancels the delayed popup when the pointer leaves, the list scrolls, or Escape is pressed", () => {
      vi.useFakeTimers();
      const { unmount } = render(createElement(ProjectHealthSummary, {
        report: {
          score: 60,
          sourceCount: 1,
          files: [{
            filePath: "/workspace/src/file.ts",
            label: "src/file.ts",
            line: 0,
            issueCount: 1,
            findings: [{ category: "jsdoc", filePath: "/workspace/src/file.ts", line: 0, destination: "", message: "Missing JSDoc" }],
          }],
        },
        onOpenFile: vi.fn(),
      }));
      fireEvent.click(screen.getByText("View affected files"));
      const file = screen.getByRole("button", { name: /src\/file.ts/ });
      fireEvent.mouseEnter(file);
      fireEvent.mouseLeave(file);
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.mouseEnter(file);
      fireEvent.scroll(file.closest(".health-affected-files")!);
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.focus(file);
      fireEvent.keyDown(file, { key: "Escape" });
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.mouseEnter(file);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("keeps the affected list expanded across audits and removes resolved files", async () => {
      const report = {
        score: 60,
        sourceCount: 2,
        files: [
          {
            filePath: "/workspace/src/first.ts",
            label: "src/first.ts",
            line: 0,
            issueCount: 1,
            findings: [{ category: "jsdoc" as const, filePath: "/workspace/src/first.ts", line: 0, destination: "", message: "Missing JSDoc" }],
          },
          {
            filePath: "/workspace/src/second.ts",
            label: "src/second.ts",
            line: 0,
            issueCount: 1,
            findings: [{ category: "jsdoc" as const, filePath: "/workspace/src/second.ts", line: 0, destination: "", message: "Missing JSDoc" }],
          },
        ],
      };
      const onOpenFile = vi.fn();
      const { rerender } = render(createElement(ProjectHealthSummary, { report, onOpenFile }));
      fireEvent.click(screen.getByText("View affected files"));
      await act(async () => {});
      expect(screen.getByText("View affected files").closest("details")?.open).toBe(true);

      rerender(createElement(ProjectHealthSummary, { report, loading: true, onOpenFile }));
      expect((screen.getByRole("progressbar", { name: "Project health" }) as HTMLProgressElement).value).toBe(60);
      expect(screen.getByText("60%")).toBeTruthy();
      expect(screen.getByText("2 files with documentation issues.")).toBeTruthy();
      expect(screen.getByText("View affected files").closest("details")?.open).toBe(true);
      rerender(createElement(ProjectHealthSummary, {
        report: { ...report, files: [report.files[1]] },
        onOpenFile,
      }));
      expect(screen.getByText("View affected files").closest("details")?.open).toBe(true);
      expect(screen.queryByText("src/first.ts")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: /src\/second.ts/ }));
      expect(onOpenFile).toHaveBeenCalledWith(0);
    });

    it("retains the last report and displays audit errors", () => {
      render(createElement(ProjectHealthSummary, {
        report: { score: 100, sourceCount: 1, files: [] },
        error: "Scan failed",
        onOpenFile: vi.fn(),
      }));
      expect(screen.getByText("100%")).toBeTruthy();
      expect(screen.getByText("No documentation issues found.")).toBeTruthy();
      expect(screen.getByText("Health audit failed: Scan failed")).toBeTruthy();
    });

    it("does not cancel the popup when an unchanged report is published again", () => {
      vi.useFakeTimers();
      const report = {
        score: 60,
        sourceCount: 1,
        files: [{
          filePath: "/workspace/src/file.ts",
          label: "src/file.ts",
          line: 0,
          issueCount: 1,
          findings: [{ category: "jsdoc" as const, filePath: "/workspace/src/file.ts", line: 0, destination: "", message: "Missing JSDoc" }],
        }],
      };
      const onOpenFile = vi.fn();
      const { rerender } = render(createElement(ProjectHealthSummary, { report, onOpenFile }));
      fireEvent.click(screen.getByText("View affected files"));
      fireEvent.mouseEnter(screen.getByRole("button", { name: /src\/file.ts/ }));
      act(() => vi.advanceTimersByTime(600));
      rerender(createElement(ProjectHealthSummary, {
        report: structuredClone(report),
        onOpenFile,
      }));
      act(() => vi.advanceTimersByTime(400));
      expect(screen.getByRole("tooltip").textContent).toContain("Missing JSDoc");
    });

    it("shows an empty state without file links", () => {
      render(
        createElement(ProjectHealthSummary, {
          report: { score: 100, sourceCount: 1, files: [] },
          onOpenFile: vi.fn(),
        }),
      );
      expect(screen.getByText("No documentation issues found.")).toBeTruthy();
      expect(screen.queryByText("View affected files")).toBeNull();
    });
  });

  it("shows the score and opens the selected finding", () => {
    const report: DocumentationHealthReport = {
      score: 80,
      pairedDocument: true,
      checks: [
        {
          key: "link",
          label: "Internal links",
          passed: 1,
          total: 2,
          weight: 10,
        },
      ],
      findings: [
        {
          category: "link",
          filePath: "/workspace/docs/guide.md",
          line: 4,
          destination: "./missing.md",
          message: "Broken internal link: ./missing.md",
        },
      ],
    };
    const onOpenFinding = vi.fn();
    render(createElement(HealthSummary, { report, onOpenFinding }));

    expect(
      (
        screen.getByRole("progressbar", {
          name: "Document health",
        }) as HTMLProgressElement
      ).value,
    ).toBe(80);
    fireEvent.click(screen.getByText("View audit"));
    fireEvent.click(
      screen.getByRole("button", {
        name: /Broken internal link: \.\/missing\.md/,
      }),
    );

    expect(onOpenFinding).toHaveBeenCalledWith(0);
    expect(
      screen.getByRole("button").textContent?.replace(/\s/g, ""),
    ).toContain("docs/guide.md:5");
  });
});
