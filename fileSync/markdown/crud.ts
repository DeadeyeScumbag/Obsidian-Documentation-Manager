import fs from "node:fs/promises";
import { joinPath, repExt, resInRoot } from "@Paths";
import { DocProps, PropsTable } from "@Types";
import {
  DEFAULT_COMPONENT_TYPE,
  DOC_BODY_MARKER,
  docRoot,
} from "@Config";
import { createMDFile, readFile, updateFile } from "@FileSystem";
import { markInternalWrite } from "@Scheduling";
import {
  buildInitialDocProps,
  extractDocProps,
  resolveComponentKind,
  extractExistingPropDescriptions,
  mergePropDescriptions,
  addComponentTypeMarker,
  readComponentTypeMarker,
  extractIdBlock,
  mdHeader,
} from "@Markdown";

function isDocPropValue(value: unknown): value is string | string[] {
  return (
    typeof value === "string" ||
    (Array.isArray(value) &&
      value.every((item: unknown) => typeof item === "string"))
  );
}

export async function scaffoldNewDocumentation(
  targetPath: string,
  propTables: PropsTable[],
): Promise<void> {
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

  const markdownPath = await resInRoot(docRoot, repExt(targetPath, ".md"));
  markInternalWrite(markdownPath);
  await createMDFile(
    docRoot,
    targetPath,
    `${header}${DOC_BODY_MARKER}${template}`,
  );
}

export async function updateDocumentation(
  targetPath: string,
  propTables: PropsTable[],
): Promise<void> {
  const initialProps = await buildInitialDocProps(targetPath);
  const markdownPath = await resInRoot(docRoot, repExt(targetPath, ".md"));

  const readTemplate = (type: string) =>
    readFile(joinPath(docRoot, "templates", `${type}.md`), "utf8");

  let existingContent: string;

  try {
    existingContent = await fs.readFile(markdownPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;

    await scaffoldNewDocumentation(targetPath, propTables);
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
  const docProps: DocProps = { ...initialProps };
  for (const [key, value] of Object.entries(existingYaml)) {
    if (isDocPropValue(value)) docProps[key] = value;
  }
  docProps.fileName = initialProps.fileName;
  if (initialProps.whereUsed === undefined) {
    delete docProps.whereUsed;
  } else {
    docProps.whereUsed = initialProps.whereUsed;
  }
  docProps.componentType =
    resolveComponentKind(docProps.componentType) ?? DEFAULT_COMPONENT_TYPE;

  const mergedPropTables = mergePropDescriptions(
    propTables,
    extractExistingPropDescriptions(existingHeader),
  );
  const tables =
    mergedPropTables.length === 1 ? mergedPropTables[0] : mergedPropTables;

  const existingNotes = extractIdBlock(existingHeader, "notes") ?? "";
  const existingDescription =
    extractIdBlock(existingHeader, "description") ?? "";
  let regeneratedHeader = mdHeader(
    docProps,
    tables,
    existingDescription === "{{description}}" ? "" : existingDescription,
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
