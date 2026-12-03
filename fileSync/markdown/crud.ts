import { extractExt, getAbsPath, joinPath, repExt, resInRoot } from "@Paths";
import { DocProps, PropsTable } from "@Types";
import {
  DEFAULT_COMPONENT_TYPE,
  DOC_BODY_MARKER,
  docRoot,
  projectRoot,
} from "@Config";
import { createMDFile, readFile, updateFile } from "@FileSystem";
import { markInternalWrite } from "@Scheduling";
import {
  buildInitialDocProps,
  extractDocProps,
  normalizeDocStatus,
  normalizePlatform,
  resolveComponentKind,
  extractExistingPropDescriptions,
  mergePropDescriptions,
  addComponentTypeMarker,
  readComponentTypeMarker,
  extractIdBlock,
  mdHeader,
} from "@Markdown";
import { prependSourceTagBlock } from "@Source";

export async function scaffoldNewDocumentation(
  targetPath: string,
  sourceText: string,
  propTables: PropsTable[],
): Promise<void> {
  const updatedSource = prependSourceTagBlock(sourceText, targetPath);
  const docProps = await buildInitialDocProps(targetPath);
  const tables = propTables.length === 1 ? propTables[0] : propTables;
  const header = addComponentTypeMarker(
    mdHeader(docProps, tables, "", ""),
    docProps.componentType,
  );

  const templatePath = joinPath(
    docRoot,
    "templates",
    `${docProps.componentType}.md`,
  );
  const template = await readFile(templatePath, "utf8");

  markInternalWrite(getAbsPath(projectRoot, targetPath));
  await updateFile(
    projectRoot,
    targetPath,
    extractExt(targetPath),
    updatedSource,
  );
  markInternalWrite(getAbsPath(docRoot, repExt(targetPath, ".md")));
  await createMDFile(
    docRoot,
    targetPath,
    `${header}${DOC_BODY_MARKER}${template}`,
  );
}

export async function updateDocumentation(
  targetPath: string,
  tags: Map<string, string>,
  propTables: PropsTable[],
): Promise<void> {
  const initialProps = await buildInitialDocProps(targetPath);
  const resolvedComponentType =
    resolveComponentKind(tags.get("Component Type")) ?? DEFAULT_COMPONENT_TYPE;
  const markdownPath = await resInRoot(docRoot, repExt(targetPath, ".md"));

  const buildDocProps = (existingReviewedBy = ""): DocProps => ({
    ...initialProps,
    componentType: resolvedComponentType,
    Author: tags.get("Author") || initialProps.Author,
    Status: normalizeDocStatus(tags.get("Status")) ?? initialProps.Status,
    Platforms:
      normalizePlatform(tags.get("Platform")) ?? initialProps.Platforms,
    lastReviewed: tags.get("Last Reviewed") || initialProps.lastReviewed,
    reviewedBy: tags.get("Reviewed By") || existingReviewedBy,
  });

  const readTemplate = (type: string) =>
    readFile(joinPath(docRoot, "templates", `${type}.md`), "utf8");

  let existingContent: string;

  try {
    existingContent = await readFile(markdownPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;

    const docProps = buildDocProps();
    const tables = propTables.length === 1 ? propTables[0] : propTables;
    const header = addComponentTypeMarker(
      mdHeader(docProps, tables, tags.get("Description") ?? "", ""),
      docProps.componentType,
    );
    const template = await readTemplate(docProps.componentType);

    await createMDFile(
      docRoot,
      targetPath,
      `${header}${DOC_BODY_MARKER}${template}`,
    );
    return;
  }

  const markerIndex = existingContent.indexOf(DOC_BODY_MARKER);
  if (markerIndex === -1) {
    throw new Error(`Documentation body marker missing: ${markdownPath}`);
  }

  const existingHeader = existingContent.slice(0, markerIndex);
  const existingBody = existingContent.slice(
    markerIndex + DOC_BODY_MARKER.length,
  );

  const existingYaml = extractDocProps(existingHeader);
  const preservedReviewer =
    typeof existingYaml.reviewedBy === "string" &&
    existingYaml.reviewedBy !== "{{reviewer}}"
      ? existingYaml.reviewedBy
      : "";

  const docProps = buildDocProps(preservedReviewer);

  const mergedPropTables = mergePropDescriptions(
    propTables,
    extractExistingPropDescriptions(existingHeader),
  );
  const tables =
    mergedPropTables.length === 1 ? mergedPropTables[0] : mergedPropTables;

  const existingNotes = extractIdBlock(existingHeader, "notes") ?? "";
  let regeneratedHeader = mdHeader(
    docProps,
    tables,
    tags.get("Description") ?? "",
    existingNotes === "{{notes}}" ? "" : existingNotes,
  );

  const existingBugsIndex = existingHeader.indexOf("\n## Bugs\n---");
  const bugsHeadingIndex = regeneratedHeader.indexOf("\n## Bugs\n---");
  if (existingBugsIndex !== -1 && bugsHeadingIndex !== -1) {
    const existingBugsSection = existingHeader
      .slice(existingBugsIndex)
      .replace(/\n<!-- component-type:[^\s>]* -->\n?$/, "");

    regeneratedHeader =
      regeneratedHeader.slice(0, bugsHeadingIndex) + existingBugsSection;
  }

  const header = addComponentTypeMarker(
    regeneratedHeader,
    docProps.componentType,
  );

  const oldComponentType = readComponentTypeMarker(existingHeader);
  const [oldTemplate, newTemplate] = await Promise.all([
    oldComponentType ? readTemplate(oldComponentType) : Promise.resolve(""),
    readTemplate(docProps.componentType),
  ]);

  // Refresh if the body is empty or still matches its previous template.
  const bodyWasUntouched =
    existingBody.trim() === "" || existingBody === oldTemplate;
  const bodyToWrite = bodyWasUntouched ? newTemplate : existingBody;

  if (existingHeader === header && existingBody === bodyToWrite) return;

  markInternalWrite(markdownPath);
  await updateFile(
    docRoot,
    targetPath,
    ".md",
    `${header}${DOC_BODY_MARKER}${bodyToWrite}`,
  );
}
