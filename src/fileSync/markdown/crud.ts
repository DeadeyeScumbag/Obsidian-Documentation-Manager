import fs from "node:fs/promises";
import path from "node:path";
import { getDocRelativePath, repExt, resInRoot } from "../paths";
import { PropsTable } from "../../types";
import {
  DOC_BODY_MARKER,
  FRONT_MATTER_REGEX,
  docRoot,
  projectRoot,
  templateRoot,
  sourceRootNames,
  ROOT_FRAMEWORKS,
  FRAMEWORK_DEFINITIONS,
} from "../../config";
import { detectFileFrameworks } from "../../config/frameworks";
import { getErrorMessage } from "../../errorMessage";
import * as vscode from "vscode";
import {
  createMDFile,
  resolveComponentTemplatePath,
  updateFile,
} from "../fileSystem";
import { markInternalWrite } from "../scheduling";
import { parseFile } from "../tsParsing";
import {
  buildInitialDocProps,
  buildSourceYamlProps,
  getDefaultComponentType,
  extractDocProps,
  resolveComponentKind,
  extractExistingPropDescriptions,
  mergePropDescriptions,
  addComponentTypeMarker,
  extractIdBlock,
  mdHeader,
  metaToPropTable,
  readComponentTypeMarker,
} from ".";
import {
  addTemplateBaseline,
  createTemplateBaseline,
  readTemplateBaseline,
} from "./templateSections";
import { mergeTemplateBody } from "./templateMerge";
import { chooseTemplateSections } from "./templateConflictPrompt";
import { DocumentationChangedError, guardDocumentation } from "./documentGuard";
import { prepareObsidianLinkUpdates } from "./obsidianLinkUpdates";
import { parseYamlHeader, YAML_HEADER_OPTIONS } from "./blocks/yamlHeader";
import { prepareFunctionSections } from "./blocks/propTables";
import { readComposedTemplate } from "./composedTemplate";

/**
 * Reads a component template with applicable framework fragments.
 * @param componentType The component kind.
 * @param targetPath The source path used for framework detection.
 * @param root The template root.
 * @returns The composed template content.
 */
async function readComponentTemplate(
  componentType: string,
  targetPath: string,
  root = templateRoot,
): Promise<string> {
  try {
    const templatePath = resolveComponentTemplatePath(componentType, root);
    const folder = path.relative(root, templatePath).split(path.sep)[0];
    const frameworks = await detectFileFrameworks(
      targetPath,
      projectRoot,
      sourceRootNames,
      ROOT_FRAMEWORKS,
      FRAMEWORK_DEFINITIONS,
      folder,
    );
    return await readComposedTemplate(templatePath, root, frameworks);
  } catch (error) {
    const reason = getErrorMessage(error);
    throw new Error(
      `Failed to read the "${componentType}" template in "${root}": ${reason}`,
    );
  }
}

/**
 * Prompts to regenerate a document from a different component template.
 * @param componentType The component kind to generate.
 * @param markdownPath The destination document path.
 * @param targetPath The corresponding source file path.
 * @param propTables Optional precomputed function tables.
 * @returns The generated Markdown and template verification callback, or undefined if cancelled.
 */
export async function updateComponentTemplate(
  componentType: string,
  markdownPath: string,
  targetPath: string,
  propTables?: PropsTable[],
): Promise<
  { markdown: string; verifyTemplate: () => Promise<void> } | undefined
> {
  const templatesRoot = templateRoot;
  const workspaceRoot = projectRoot;
  const choice = await vscode.window.showWarningMessage(
    `Changing the component type will regenerate ${markdownPath}. All user edits to this document will be lost.`,
    { modal: true },
    "Overwrite",
  );
  if (choice !== "Overwrite") return undefined;

  if (templatesRoot !== templateRoot || workspaceRoot !== projectRoot) {
    throw new DocumentationChangedError(
      `The workspace changed during regeneration: ${markdownPath}`,
    );
  }
  const template = await readComponentTemplate(
    componentType,
    targetPath,
    templatesRoot,
  );
  if (!propTables) {
    const metadata = parseFile(targetPath);
    if (!metadata)
      throw new Error(`Could not read the source file for ${markdownPath}.`);
    propTables = metadata.map(metaToPropTable);
  }
  const docProps = {
    ...(await buildInitialDocProps(targetPath)),
    componentType,
  };
  const tables = propTables.length === 1 ? propTables[0] : propTables;
  const header = addTemplateBaseline(
    addComponentTypeMarker(mdHeader(docProps, tables, ""), componentType),
    createTemplateBaseline(componentType, template),
  );
  const verifyTemplate = async () => {
    if (
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot ||
      (await readComponentTemplate(
        componentType,
        targetPath,
        templatesRoot,
      )) !== template ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot
    ) {
      throw new DocumentationChangedError(
        `The template changed during sync: ${componentType}`,
      );
    }
  };
  await verifyTemplate();
  return { markdown: `${header}${DOC_BODY_MARKER}${template}`, verifyTemplate };
}

/**
 * Creates a new document from source metadata and the selected component template.
 * @param targetPath The source file path.
 * @param propTables The generated function tables.
 * @returns Whether the document was created.
 */
export async function scaffoldNewDocumentation(
  targetPath: string,
  propTables: PropsTable[],
): Promise<boolean> {
  const root = docRoot;
  const templatesRoot = templateRoot;
  const workspaceRoot = projectRoot;
  const documentationPath = getDocRelativePath(targetPath);
  const docProps = await buildInitialDocProps(targetPath);
  const tables = propTables.length === 1 ? propTables[0] : propTables;
  const header = addComponentTypeMarker(
    mdHeader(docProps, tables, ""),
    docProps.componentType,
  );

  const template = await readComponentTemplate(
    docProps.componentType,
    targetPath,
    templatesRoot,
  );

  const markdownPath = await resInRoot(root, repExt(documentationPath, ".md"));
  const headerWithBaseline = addTemplateBaseline(
    header,
    createTemplateBaseline(docProps.componentType, template),
  );
  if (
    root !== docRoot ||
    templatesRoot !== templateRoot ||
    workspaceRoot !== projectRoot ||
    (await readComponentTemplate(
      docProps.componentType,
      targetPath,
      templatesRoot,
    )) !== template ||
    root !== docRoot ||
    templatesRoot !== templateRoot ||
    workspaceRoot !== projectRoot
  ) {
    throw new DocumentationChangedError(
      `The template or workspace changed during sync: ${markdownPath}`,
    );
  }
  markInternalWrite(markdownPath);
  const created = await createMDFile(
    root,
    documentationPath,
    `${headerWithBaseline}${DOC_BODY_MARKER}${template}`,
  );
  if (!created) {
    throw new DocumentationChangedError(
      `The Markdown document appeared during sync: ${markdownPath}`,
    );
  }
  return true;
}

/**
 * Creates or synchronizes a source file's documentation, preserving supported edits.
 * @param targetPath The source file path.
 * @param propTables The generated function tables.
 * @returns Whether synchronization completed, or false if an update was skipped.
 */
export async function updateDocumentation(
  targetPath: string,
  propTables: PropsTable[],
): Promise<boolean> {
  const root = docRoot;
  const templatesRoot = templateRoot;
  const workspaceRoot = projectRoot;
  const documentationPath = getDocRelativePath(targetPath);
  const markdownPath = await resInRoot(root, repExt(documentationPath, ".md"));

  let existingContent: string;

  try {
    existingContent = await fs.readFile(markdownPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot
    ) {
      throw new DocumentationChangedError(
        `The workspace changed during sync: ${markdownPath}`,
      );
    }
    return scaffoldNewDocumentation(targetPath, propTables);
  }

  const verifyDocument = guardDocumentation(markdownPath, existingContent);
  const markerIndex = existingContent.indexOf(DOC_BODY_MARKER);
  if (markerIndex === -1) {
    throw new Error(`Documentation body marker missing: ${markdownPath}`);
  }

  const originalHeader = existingContent.slice(0, markerIndex);
  const { header: headerWithoutBaseline, baseline } =
    readTemplateBaseline(originalHeader);
  const existingYamlText =
    FRONT_MATTER_REGEX.exec(headerWithoutBaseline)?.[1] ?? "";
  const yamlDocument = parseYamlHeader(existingYamlText);
  const existingYaml = extractDocProps(yamlDocument);
  const componentType =
    resolveComponentKind(existingYaml.componentType) ??
    getDefaultComponentType(targetPath);
  const previousType =
    baseline?.componentType ?? readComponentTypeMarker(headerWithoutBaseline);
  if (
    typeof existingYaml.componentType === "string" &&
    previousType &&
    resolveComponentKind(existingYaml.componentType) &&
    componentType !== previousType
  ) {
    const regenerated = await updateComponentTemplate(
      componentType,
      markdownPath,
      targetPath,
      propTables,
    );
    if (!regenerated) {
      yamlDocument.set("componentType", previousType);
      const lineEnding = existingContent.includes("\r\n") ? "\r\n" : "\n";
      const restored = existingContent.replace(
        FRONT_MATTER_REGEX,
        `---${lineEnding}${yamlDocument.toString(YAML_HEADER_OPTIONS).replace(/\r?\n/g, lineEnding)}---`,
      );
      const verifyBeforeRestore = async () => {
        await verifyDocument();
        if (
          root !== docRoot ||
          templatesRoot !== templateRoot ||
          workspaceRoot !== projectRoot
        ) {
          throw new DocumentationChangedError(
            `The workspace changed during sync: ${markdownPath}`,
          );
        }
      };
      await verifyBeforeRestore();
      markInternalWrite(markdownPath);
      await updateFile(
        root,
        documentationPath,
        ".md",
        restored,
        verifyBeforeRestore,
      );
      return false;
    }
    const linkUpdates = await prepareObsidianLinkUpdates(
      markdownPath,
      existingContent,
      regenerated.markdown,
      { promptForReplacements: false },
    );
    if (!linkUpdates) return false;
    const verifyBeforeWrite = async () => {
      if (
        root !== docRoot ||
        templatesRoot !== templateRoot ||
        workspaceRoot !== projectRoot
      ) {
        throw new DocumentationChangedError(
          `The workspace changed during sync: ${markdownPath}`,
        );
      }
      await regenerated.verifyTemplate();
      await verifyDocument();
      await linkUpdates.verify();
    };
    await verifyBeforeWrite();
    markInternalWrite(markdownPath);
    await updateFile(
      root,
      documentationPath,
      ".md",
      linkUpdates.markdown,
      verifyBeforeWrite,
    );
    await linkUpdates.writeLinks();
    return true;
  }
  const {
    header: existingHeader,
    sections,
    hidden,
  } = prepareFunctionSections(headerWithoutBaseline, propTables);
  const existingBody = existingContent.slice(
    markerIndex + DOC_BODY_MARKER.length,
  );

  const lineEnding = existingHeader.includes("\r\n") ? "\r\n" : "\n";
  const sourceYamlProps = await buildSourceYamlProps(targetPath);

  const mergedPropTables = mergePropDescriptions(
    propTables,
    extractExistingPropDescriptions(sections),
    sections,
  );
  const tables =
    mergedPropTables.length === 1 ? mergedPropTables[0] : mergedPropTables;

  const existingNotes = extractIdBlock(existingHeader, "notes") ?? "";
  let regeneratedHeader = mdHeader(
    sourceYamlProps,
    tables,
    existingNotes === "{{notes}}" ? "" : existingNotes,
    undefined,
    yamlDocument,
    lineEnding,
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

  const template = await readComponentTemplate(
    componentType,
    targetPath,
    templatesRoot,
  );
  const merged = await mergeTemplateBody(
    existingBody,
    template,
    componentType,
    baseline,
    (conflicts, additions) =>
      chooseTemplateSections(markdownPath, conflicts, additions),
  );
  if (!merged) return false;
  const generatedHeader = addComponentTypeMarker(
    regeneratedHeader + hidden,
    componentType,
  );
  const header = addTemplateBaseline(generatedHeader, merged.baseline);
  const bodyToWrite = merged.body;
  const updatedContent = `${header}${DOC_BODY_MARKER}${bodyToWrite}`;
  const linkUpdates = await prepareObsidianLinkUpdates(
    markdownPath,
    existingContent,
    updatedContent,
  );
  if (!linkUpdates) return false;

  const verifyBeforeWrite = async () => {
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot ||
      (await readComponentTemplate(
        componentType,
        targetPath,
        templatesRoot,
      )) !== template
    ) {
      throw new DocumentationChangedError(
        `The template or workspace changed during sync: ${markdownPath}`,
      );
    }
    await verifyDocument();
    await linkUpdates.verify();
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot
    ) {
      throw new DocumentationChangedError(
        `The workspace changed during sync: ${markdownPath}`,
      );
    }
  };
  await verifyBeforeWrite();
  if (existingContent === linkUpdates.markdown) return true;
  markInternalWrite(markdownPath);
  await updateFile(
    root,
    documentationPath,
    ".md",
    linkUpdates.markdown,
    verifyBeforeWrite,
  );
  await linkUpdates.writeLinks();
  return true;
}
