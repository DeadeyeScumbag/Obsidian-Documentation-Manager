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
 * Updates the project health report based on the changes in source health.
 * @param previous The previous project health report.
 * @param changes The list of changes in source health.
 * @param scoreSum The current sum of scores for the project.
 * @param sources The map of source file paths to their cached health information.
 * @param projectRoot The root directory of the project.
 * @returns The updated project health report and the new score sum, or `undefined` if the update could not be performed.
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
      entry.previous.some((finding, i) => finding !== file.findings[i])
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
  const sourcesByMD = new Map<string, string | undefined>();
  if (affected.size) {
    for (const [sourcePath, source] of sources) {
      const mdPath = path.resolve(source.markdownPath);
      if (!affected.has(mdPath)) continue;
      if (sourcesByMD.has(mdPath))
        sourcesByMD.set(mdPath, undefined);
      else sourcesByMD.set(mdPath, sourcePath);
    }
  }
  let added = false;
  for (const [filePath, entry] of affected) {
    if (entry.previous.length) return undefined;
    if (!entry.current.length) continue;
    const sourceFilePath = sourcesByMD.get(filePath);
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
    for (let i = 1; i < files.length; i++) {
      if (files[i - 1].label.localeCompare(files[i].label) === 0)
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
 * Creates a project health report by summarizing the individual documentation health reports and link audit results.
 * @param reports The list of individual documentation health reports.
 * @param linkAudit The results of the documentation link audit.
 * @param sources The map of source file paths to their cached health information.
 * @param projectRoot The root directory of the project.
 * @returns The aggregated project health report and the total score sum.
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
  const sourcesByMD = new Map<string, string | undefined>();
  for (const [sourcePath, source] of sources) {
    const mdPath = path.resolve(source.markdownPath);
    if (sourcesByMD.has(mdPath))
      sourcesByMD.set(mdPath, undefined);
    else sourcesByMD.set(mdPath, sourcePath);
  }
  for (const file of report.files) {
    const sourceFilePath = sourcesByMD.get(file.filePath);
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
