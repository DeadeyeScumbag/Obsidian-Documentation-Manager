import path from "node:path";
import { summarizeProjectHealth } from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationHealthFinding,
  DocumentationHealthReport,
  DocumentationLinkAudit,
  ProjectHealthReport,
} from "../fileSync/markdown/documentationHealth";
import type { CachedSourceHealth } from "./projectHealthSnapshot";
import { toPosixPath } from "../fileSync/paths/formatting";

export interface ChangedSourceHealth {
  path: string;
  previous: DocumentationHealthReport;
  current: DocumentationHealthReport;
}

/**
 *
 * @param previous
 * @param changes
 * @param scoreSum
 * @param sources
 * @param projectRoot
 * @returns
 * @environment Needs review. Observed imports: `node:path`, `../fileSync/paths/formatting`.
 */
export function updateProjectHealthReport(
  previous: ProjectHealthReport,
  changes: ChangedSourceHealth[],
  scoreSum: number,
  sources: ReadonlyMap<string, CachedSourceHealth>,
  projectRoot: string,
): { report: ProjectHealthReport; scoreSum: number } | undefined {
  const affected = new Map<
    string,
    {
      source: string;
      previous: DocumentationHealthFinding[];
      current: DocumentationHealthFinding[];
    }
  >();
  for (const change of changes) {
    if (
      !Number.isSafeInteger(change.previous.score) ||
      !Number.isSafeInteger(change.current.score)
    )
      return undefined;
    scoreSum += change.current.score - change.previous.score;
    for (const [kind, findings] of [
      ["previous", change.previous.findings],
      ["current", change.current.findings],
    ] as const) {
      for (const finding of findings) {
        if (finding.category === "link") continue;
        const filePath = path.resolve(finding.filePath);
        const entry = affected.get(filePath) ?? {
          source: change.path,
          previous: [],
          current: [],
        };
        if (entry.source !== change.path) return undefined;
        entry[kind].push(finding);
        affected.set(filePath, entry);
      }
    }
  }
  if (!Number.isSafeInteger(scoreSum)) return undefined;

  const firstLine = (findings: DocumentationHealthFinding[]) => {
    let line = Infinity;
    for (const finding of findings) line = Math.min(line, finding.line);
    return line;
  };
  const files: ProjectHealthReport["files"] = [];
  for (const file of previous.files) {
    const entry = affected.get(file.filePath);
    if (!entry) {
      files.push(file);
      continue;
    }
    if (
      entry.previous.length !== file.findings.length ||
      entry.previous.some((finding, index) => finding !== file.findings[index])
    )
      return undefined;
    if (entry.current.length) {
      files.push({
        ...file,
        line: firstLine(entry.current),
        issueCount: entry.current.length,
        findings: entry.current,
      });
    }
    affected.delete(file.filePath);
  }
  const sourcesByMarkdown = new Map<string, string | undefined>();
  if (affected.size) {
    for (const [sourcePath, source] of sources) {
      const markdownPath = path.resolve(source.markdownPath);
      if (!affected.has(markdownPath)) continue;
      if (sourcesByMarkdown.has(markdownPath))
        sourcesByMarkdown.set(markdownPath, undefined);
      else sourcesByMarkdown.set(markdownPath, sourcePath);
    }
  }
  let added = false;
  for (const [filePath, entry] of affected) {
    if (entry.previous.length) return undefined;
    if (!entry.current.length) continue;
    const sourceFilePath = sourcesByMarkdown.get(filePath);
    files.push({
      filePath,
      ...(sourceFilePath ? { sourceFilePath } : {}),
      label: toPosixPath(path.relative(projectRoot, filePath)),
      line: firstLine(entry.current),
      issueCount: entry.current.length,
      findings: entry.current,
    });
    added = true;
  }
  if (added) {
    files.sort((a, b) => a.label.localeCompare(b.label));
    for (let index = 1; index < files.length; index++) {
      if (files[index - 1].label.localeCompare(files[index].label) === 0)
        return undefined;
    }
  }
  return {
    report: {
      score: previous.sourceCount
        ? Math.round(scoreSum / previous.sourceCount)
        : undefined,
      sourceCount: previous.sourceCount,
      files,
    },
    scoreSum,
  };
}

/**
 *
 * @param reports
 * @param linkAudit
 * @param sources
 * @param projectRoot
 * @returns
 * @environment Needs review. Observed imports: `../fileSync/markdown/documentationHealth`, `node:path`.
 */
export function createProjectHealthReport(
  reports: DocumentationHealthReport[],
  linkAudit: DocumentationLinkAudit,
  sources: ReadonlyMap<string, CachedSourceHealth>,
  projectRoot: string,
): { report: ProjectHealthReport; scoreSum: number | undefined } {
  const report = summarizeProjectHealth(
    reports,
    [
      ...reports.flatMap((report) =>
        report.findings.filter((finding) => finding.category !== "link"),
      ),
      ...linkAudit.issues.map(
        (issue): DocumentationHealthFinding => ({
          ...issue,
          category: "link",
          message: `Broken internal link: ${issue.destination}`,
        }),
      ),
    ],
    projectRoot,
  );
  const sourcesByMarkdown = new Map<string, string | undefined>();
  for (const [sourcePath, source] of sources) {
    const markdownPath = path.resolve(source.markdownPath);
    if (sourcesByMarkdown.has(markdownPath))
      sourcesByMarkdown.set(markdownPath, undefined);
    else sourcesByMarkdown.set(markdownPath, sourcePath);
  }
  for (const file of report.files) {
    const sourceFilePath = sourcesByMarkdown.get(file.filePath);
    if (sourceFilePath) file.sourceFilePath = sourceFilePath;
  }
  const scoreSum = reports.reduce((sum, source) => sum + source.score, 0);
  return {
    report,
    scoreSum:
      Number.isSafeInteger(scoreSum) &&
      reports.every((source) => Number.isSafeInteger(source.score))
        ? scoreSum
        : undefined,
  };
}
