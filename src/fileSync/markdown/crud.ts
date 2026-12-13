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
  INCLUDE_NON_EXPORTED_FUNCTIONS,
  MAX_READ_ATTEMPTS,
  srcRoots,
} from "../../config";
import { detectFileFrameworks } from "../../config/frameworks";
import { getErrorMessage } from "../../errorMessage";
import { getLineEnding } from "../../lineEnding";
import * as vscode from "vscode";
import {
  createMDFile,
  resolveComponentTemplatePath,
  updateFile,
} from "../fileSystem";
import { markInternalWrite } from "../scheduling";
import { getSourceFile, parseFile } from "../tsParsing";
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
  parseMarkedSections,
  parseTemplateSections,
  readTemplateBaseline,
} from "./templateSections";
import { mergeTemplateBody, normalizeConflictResolution } from "./templateMerge";
import { chooseTemplateSections } from "./templateConflictPrompt";
import { DocumentationChangedError, guardDocumentation } from "./documentGuard";
import { findVaultRoot, prepareObsidianLinkUpdates } from "./obsidianLinkUpdates";
import { parseYamlHeader, YAML_HEADER_OPTIONS } from "./blocks/yamlHeader";
import { prepareFunctionSections } from "./blocks/propTables";
import { readComposedTemplate } from "./composedTemplate";
import { hasUsageExample } from "./usageExample";
import {
  addGeneratedBaseline,
  mergeGeneratedSections,
  readGeneratedBaseline,
} from "./generatedCollisions";
import { saveDocumentBackup } from "./documentBackups";
import { ensureFileBugSection, extractJsDocBugs, removeEmptyFileBugSection, updateJsDocBugs } from "./jsDocBugs";
import { getExportedFunctions } from "../tsParsing/functionDeclarations";
import { analyzeFunctionBugs } from "../tsParsing/functionBugs";
import { getFunctionSections } from "./blocks/propTables";
import { stripFunctionBugBlocks, updateFunctionBugSections } from "./functionBugSections";
import type { FunctionBugEntry } from "./functionBugSections";
import { setFunctionBugDependencies, setFunctionBugState } from "../fileParsing/functionBugDependencies";
import { isWatchedFile, shouldIgnorePath } from "../fileWatchers/validation";
import { SourceChangedError } from "../fileSystem/errors";
import { isGitHubBugVisible, trackGitHubBugIssues, getGitHubBugIssueState } from "./githubBugIssues";

const MAX_CONCURRENT_SNAPSHOT_READS = 8;

async function readSnapshots(paths: readonly string[]): Promise<Map<string, string>> {
  const snapshots = new Map<string, string>();
  for (let index = 0; index < paths.length; index += MAX_CONCURRENT_SNAPSHOT_READS) {
    const batch = paths.slice(index, index + MAX_CONCURRENT_SNAPSHOT_READS);
    const contents = await Promise.all(batch.map((file) => fs.readFile(file, "utf8")));
    for (const [offset, file] of batch.entries()) snapshots.set(file, contents[offset]);
  }
  return snapshots;
}

async function readSourceBugs(targetPath: string, root: string) {
  const sourcePath = path.resolve(root, targetPath);
  const content = await fs.readFile(sourcePath, "utf8");
  const source = getSourceFile(targetPath);
  if (!source || source.getFullText() !== content)
    throw new SourceChangedError(sourcePath);
  const included = (file: string) =>
    srcRoots.some((sourceRoot) => {
      const relative = path.relative(sourceRoot, file);
      return relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
    }) && isWatchedFile(file) && !shouldIgnorePath(file);
  const dependencySnapshots = new Map<string, string>();
  const refreshAttempts = new Map<string, number>();
  let graph = analyzeFunctionBugs(source, { shouldTraverseSource: included });
  while (true) {
    dependencySnapshots.clear();
    let refreshed = false;
    const snapshots = await readSnapshots(graph.dependencySourcePaths);
    for (const dependency of graph.dependencySourcePaths) {
      const dependencySource = source.getProject().getSourceFile(dependency);
      if (!dependencySource) throw new Error(`Cannot read called source: ${dependency}`);
      const snapshot = snapshots.get(dependency);
      if (snapshot === undefined) throw new Error(`Missing source snapshot: ${dependency}`);
      if (dependencySource.getFullText() !== snapshot) {
        const attempts = (refreshAttempts.get(dependency) ?? 0) + 1;
        if (attempts > MAX_READ_ATTEMPTS) throw new SourceChangedError(dependency);
        refreshAttempts.set(dependency, attempts);
        dependencySource.refreshFromFileSystemSync();
        refreshed = true;
      } else {
        dependencySnapshots.set(dependency, snapshot);
      }
    }
    if (!refreshed) break;
    graph = analyzeFunctionBugs(source, { shouldTraverseSource: included });
  }
  const selected = new Set(getExportedFunctions(source, INCLUDE_NON_EXPORTED_FUNCTIONS).map(({ name }) => name));
  const fileBugs = extractJsDocBugs(content, path.basename(sourcePath), true);
  trackGitHubBugIssues(targetPath, [
    ...fileBugs,
    ...graph.functions.filter((fn) => selected.has(fn.functionName)).flatMap((fn) => [
      ...fn.ownBugs, ...fn.calledBugs.map((bug) => bug.description),
    ]),
  ]);
  const available = new Map<string, Set<string>>();
  const docs = new Map<string, string>();
  const destinationPaths = new Map<string, string>();
  const currentDoc = await resInRoot(docRoot, repExt(getDocRelativePath(targetPath), ".md"));
  const bugOrigins = new Set(
    graph.functions.filter((fn) => selected.has(fn.functionName))
      .flatMap((fn) => fn.calledBugs.filter((bug) => isGitHubBugVisible(bug.description)).map((bug) => bug.origin.sourcePath))
      .filter((origin) => origin !== sourcePath),
  );
  const vaultRoot = bugOrigins.size
    ? (await findVaultRoot(currentDoc)) ?? docRoot
    : docRoot;
  for (const dependency of bugOrigins) {
    const dependencySource = source.getProject().getSourceFile(dependency);
    if (!dependencySource) throw new Error(`Cannot read called source: ${dependency}`);
    const relative = path.relative(root, dependency);
    const markdownPath = await resInRoot(docRoot, repExt(getDocRelativePath(relative), ".md"));
    try {
      const markdown = await fs.readFile(markdownPath, "utf8");
      docs.set(markdownPath, markdown);
      const sections = getFunctionSections(markdown);
      available.set(dependency, new Set(
        getExportedFunctions(dependencySource, INCLUDE_NON_EXPORTED_FUNCTIONS)
          .map(({ name }) => name).filter((name) => sections.filter((section) => section.name === name).length === 1),
      ));
      const vaultRelative = path.relative(vaultRoot, markdownPath);
      if (vaultRelative !== ".." && !vaultRelative.startsWith(`..${path.sep}`) && !path.isAbsolute(vaultRelative))
        destinationPaths.set(dependency, vaultRelative.split(path.sep).join("/"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  const functionBugs = new Map<string, FunctionBugEntry[]>();
  for (const fn of graph.functions) {
    if (!selected.has(fn.functionName)) continue;
    const entries: FunctionBugEntry[] = fn.ownBugs.filter(isGitHubBugVisible).map((description) => ({ description }));
    for (const bug of fn.calledBugs) {
      if (!isGitHubBugVisible(bug.description)) continue;
      const { sourcePath: originPath, functionName } = bug.origin;
      if (/[#[\]|\r\n]/.test(functionName)) continue;
      if (originPath === sourcePath) {
        if (selected.has(functionName))
          entries.push({ description: bug.description, sourceLink: `[[#${functionName}]]` });
      } else if (available.get(originPath)?.has(functionName)) {
        const docPath = destinationPaths.get(originPath);
        if (!docPath) continue;
        if (/[#[\]|\r\n]/.test(docPath)) continue;
        entries.push({ description: bug.description, sourceLink: `[[${docPath}#${functionName}]]` });
      }
    }
    functionBugs.set(fn.functionName, entries);
  }
  const dependencies = graph.dependencySourcePaths.map((file) => path.relative(root, file));
  const bugState = graph.functions.map((fn) => [
    fn.functionName, fn.ownBugs.map((description) => [description, getGitHubBugIssueState(description)]), fn.directCalls,
  ]);
  return {
    bugs: fileBugs.filter(isGitHubBugVisible),
    functionBugs,
    recordDependencies: (markdown: string) => {
      const relative = path.relative(root, sourcePath);
      setFunctionBugDependencies(relative, dependencies);
      setFunctionBugState(relative, JSON.stringify([
        bugState, getFunctionSections(markdown).map(({ name }) => name),
      ]));
    },
    verify: async () => {
      const sourceSnapshots = await readSnapshots([sourcePath, ...dependencySnapshots.keys()]);
      if (sourceSnapshots.get(sourcePath) !== content) throw new SourceChangedError(sourcePath);
      for (const [dependency, snapshot] of dependencySnapshots) {
        if (sourceSnapshots.get(dependency) !== snapshot)
          throw new SourceChangedError(dependency);
      }
      const docSnapshots = await readSnapshots([...docs.keys()]);
      for (const [docPath, snapshot] of docs) {
        if (docSnapshots.get(docPath) !== snapshot)
          throw new DocumentationChangedError(`The called documentation changed during sync: ${docPath}`);
      }
    },
  };
}

const EXAMPLE_PLACEHOLDER = `## Example

---

[Add a representative usage example.]`;

const TEXT_INPUT_EXAMPLE = `## Example

---

\`\`\`tsx
<TextInput accessibilityLabel="Name" value={name} onChangeText={setName} />
\`\`\``;

function sharedSections(body: string, title: string) {
  const sections = parseTemplateSections(body);
  return sections.filter(
    (section) =>
      section.path.length === 1 &&
      section.path[0].level === 2 &&
      section.path[0].title === title,
  );
}

function removeSharedContracts(body: string): string {
  const sections = parseTemplateSections(body);
  const ranges = sections.flatMap((section, index) => {
    if (
      section.path.length !== 1 ||
      section.path[0].level !== 2 ||
      section.path[0].title !== "Behavior contract"
    )
      return [];
    const next = sections.slice(index + 1).find((item) => item.path.length === 1);
    return [{ start: section.start, end: next?.start ?? body.length }];
  });
  if (!ranges.length) return body;

  const preservedMarkers = parseMarkedSections(body).flatMap((section) => {
    const openingRange = ranges.findIndex(
      ({ start, end }) => section.start >= start && section.start < end,
    );
    const closingRange = ranges.findIndex(
      ({ start, end }) => section.contentEnd >= start && section.contentEnd < end,
    );
    if (openingRange === closingRange) return [];
    return [
      ...(openingRange < 0
        ? []
        : [{ start: section.start, end: section.contentStart }]),
      ...(closingRange < 0
        ? []
        : [{ start: section.contentEnd, end: section.end }]),
    ];
  });
  let result = body;
  const lineEnding = getLineEnding(body);
  for (const range of ranges.reverse()) {
    const markers = preservedMarkers
      .filter((marker) => marker.start >= range.start && marker.start < range.end)
      .sort((a, b) => a.start - b.start)
      .map((marker) => body.slice(marker.start, marker.end))
      .join(lineEnding);
    result =
      result.slice(0, range.start) +
      (markers ? `${markers}${lineEnding}` : "") +
      result.slice(range.end);
  }
  return result;
}

function prepareSharedTemplate(
  template: string,
  tables: PropsTable[],
  existingBody?: string,
  hidden = "",
): { template: string; body: string | undefined } {
  template = removeSharedContracts(template);
  if (existingBody !== undefined) existingBody = removeSharedContracts(existingBody);
  const exampleSections =
    existingBody === undefined ? [] : sharedSections(existingBody, "Example");
  const normalize = (content: string) => content.replace(/\r\n/g, "\n").trim();
  const hasChildren = (body: string, start: number, title: string) =>
    parseTemplateSections(body).some(
      (section) =>
        section.path.length > 1 &&
        section.path[0].title === title &&
        section.start > start,
    );
  const remove = (body: string, section: { start: number; end: number }) =>
    body.slice(0, section.start) + body.slice(section.end);
  const placeholders = [EXAMPLE_PLACEHOLDER, TEXT_INPUT_EXAMPLE];
  let effectiveTemplate = template;
  const candidates = sharedSections(template, "Example").sort(
    (a, b) => b.start - a.start,
  );
  for (const section of candidates) {
    if (
      !section.ambiguous &&
      placeholders.includes(normalize(section.content)) &&
      !hasChildren(template, section.start, section.path[0].title)
    )
      effectiveTemplate = remove(effectiveTemplate, section);
  }
  const example = exampleSections[0];
  const canRemoveExample =
    !hidden &&
    tables.length > 0 &&
    tables.every((table) => hasUsageExample(table.example)) &&
    existingBody !== undefined &&
    exampleSections.length === 1 &&
    !example.ambiguous &&
    normalize(example.content) === EXAMPLE_PLACEHOLDER &&
    !hasChildren(existingBody, example.start, "Example") &&
    sharedSections(effectiveTemplate, "Example").length === 0;
  let body = existingBody;
  if (body !== undefined && canRemoveExample) body = remove(body, example);
  return {
    template: effectiveTemplate,
    body,
  };
}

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
 * @returns The generated Markdown and verification/persistence callbacks, or undefined if cancelled.
 * @environment Needs review. Observed imports: `../../config`, `vscode`, `./documentGuard`, `../tsParsing`, `.`, `./templateSections`.
 */
export async function updateComponentTemplate(
  componentType: string,
  markdownPath: string,
  targetPath: string,
  propTables?: PropsTable[],
): Promise<
  { markdown: string; verifyTemplate: () => Promise<void>; recordDependencies: (markdown: string) => void } | undefined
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
  const sourceBugs = await readSourceBugs(targetPath, workspaceRoot);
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
  const effectiveTemplate = prepareSharedTemplate(
    template,
    propTables,
  ).template;
  const header = addTemplateBaseline(
    addGeneratedBaseline(addComponentTypeMarker(updateJsDocBugs(mdHeader(docProps, tables, ""), sourceBugs.bugs), componentType)),
    createTemplateBaseline(componentType, effectiveTemplate),
  );
  const headerWithBugs = removeEmptyFileBugSection(updateFunctionBugSections(header, sourceBugs.functionBugs));
  const verifyTemplate = async () => {
    await sourceBugs.verify();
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
  return {
    markdown: `${headerWithBugs}${DOC_BODY_MARKER}${effectiveTemplate}`,
    verifyTemplate,
    recordDependencies: sourceBugs.recordDependencies,
  };
}

/**
 * Creates a new document from source metadata and the selected component template.
 * @param targetPath The source file path.
 * @param propTables The generated function tables.
 * @param beforeCreate An optional check immediately before creating the file.
 * @returns Whether the document was created.
 * @environment Needs review. Observed imports: `../../config`, `../paths`, `.`, `./templateSections`, `./documentGuard`, `../scheduling`, `../fileSystem`.
 */
export async function scaffoldNewDocumentation(
  targetPath: string,
  propTables: PropsTable[],
  beforeCreate?: () => Promise<void>,
): Promise<boolean> {
  const root = docRoot;
  const templatesRoot = templateRoot;
  const workspaceRoot = projectRoot;
  const documentationPath = getDocRelativePath(targetPath);
  const docProps = await buildInitialDocProps(targetPath);
  const sourceBugs = await readSourceBugs(targetPath, workspaceRoot);
  const tables = propTables.length === 1 ? propTables[0] : propTables;
  const header = addComponentTypeMarker(
    updateJsDocBugs(mdHeader(docProps, tables, ""), sourceBugs.bugs),
    docProps.componentType,
  );

  const template = await readComponentTemplate(
    docProps.componentType,
    targetPath,
    templatesRoot,
  );
  const effectiveTemplate = prepareSharedTemplate(
    template,
    propTables,
  ).template;

  const markdownPath = await resInRoot(root, repExt(documentationPath, ".md"));
  const headerWithBaseline = addTemplateBaseline(
    addGeneratedBaseline(header),
    createTemplateBaseline(docProps.componentType, effectiveTemplate),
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
  const markdown = `${removeEmptyFileBugSection(updateFunctionBugSections(headerWithBaseline, sourceBugs.functionBugs))}${DOC_BODY_MARKER}${effectiveTemplate}`;
  const created = await createMDFile(
    root,
    documentationPath,
    markdown,
    async () => {
      await beforeCreate?.();
      await sourceBugs.verify();
      if (root !== docRoot || templatesRoot !== templateRoot || workspaceRoot !== projectRoot)
        throw new DocumentationChangedError(`The workspace changed during sync: ${markdownPath}`);
      markInternalWrite(markdownPath);
    },
  );
  if (!created) {
    throw new DocumentationChangedError(
      `The Markdown document appeared during sync: ${markdownPath}`,
    );
  }
  sourceBugs.recordDependencies(markdown);
  return true;
}

/**
 * Creates or synchronizes a source file's documentation, preserving supported edits.
 * @param targetPath The source file path.
 * @param propTables The generated function tables.
 * @param verifySource Rechecks the source snapshot after an interactive collision.
 * @returns Whether synchronization completed, or false if an update was skipped.
 * @environment Needs review. Observed imports: `../../config`, `../paths`, `node:fs/promises`, `./documentGuard`, `./templateSections`, `./blocks/yamlHeader`, `.`, `../scheduling`, `../fileSystem`, `./obsidianLinkUpdates`, `./blocks/propTables`, `./templateMerge`, `./templateConflictPrompt`.
 */
export async function updateDocumentation(
  targetPath: string,
  propTables: PropsTable[],
  verifySource?: () => Promise<void>,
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
    return scaffoldNewDocumentation(targetPath, propTables, verifySource);
  }

  const verifyDocument = guardDocumentation(markdownPath, existingContent);
  const markerIndex = existingContent.indexOf(DOC_BODY_MARKER);
  if (markerIndex === -1) {
    throw new Error(`Documentation body marker missing: ${markdownPath}`);
  }

  const originalHeader = existingContent.slice(0, markerIndex);
  const { header: headerWithoutTemplateBaseline, baseline } =
    readTemplateBaseline(originalHeader);
  const { header: headerWithoutBaseline, baseline: generatedBaseline } =
    readGeneratedBaseline(headerWithoutTemplateBaseline);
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
      const lineEnding = getLineEnding(existingContent);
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
      await verifySource?.();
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
    if (existingContent !== linkUpdates.markdown)
      await saveDocumentBackup(markdownPath, existingContent);
    markInternalWrite(markdownPath);
    await updateFile(
      root,
      documentationPath,
      ".md",
      linkUpdates.markdown,
      verifyBeforeWrite,
    );
    await linkUpdates.writeLinks();
    regenerated.recordDependencies(linkUpdates.markdown);
    return true;
  }
  const {
    header: existingHeader,
    sections,
    hidden,
  } = prepareFunctionSections(stripFunctionBugBlocks(ensureFileBugSection(headerWithoutBaseline)), propTables);
  const existingBody = existingContent.slice(
    markerIndex + DOC_BODY_MARKER.length,
  );

  const lineEnding = getLineEnding(existingHeader);
  const sourceYamlProps = await buildSourceYamlProps(targetPath);
  const sourceBugs = await readSourceBugs(targetPath, workspaceRoot);

  const tables = propTables.length === 1 ? propTables[0] : propTables;

  const existingNotes = extractIdBlock(existingHeader, "notes") ?? "";
  let regeneratedHeader = mdHeader(
    sourceYamlProps,
    tables,
    existingNotes === "{{notes}}" ? "" : existingNotes,
    undefined,
    yamlDocument,
    lineEnding,
  );

  const bugsHeading = /(?:^|\r?\n)## Bugs\r?\n(?:[ \t]*\r?\n)*---(?=\r?\n|$)/;
  const existingBugsIndex = existingHeader.search(bugsHeading);
  const bugsHeadingIndex = regeneratedHeader.search(bugsHeading);
  if (existingBugsIndex !== -1 && bugsHeadingIndex !== -1) {
    const existingBugsSection = existingHeader
      .slice(existingBugsIndex)
      .replace(/(?:\r?\n<!-- component-type:[^\s>]* -->[ \t\r\n]*)+$/, "");

    regeneratedHeader =
      regeneratedHeader.slice(0, bugsHeadingIndex) + existingBugsSection;
  }
  regeneratedHeader = updateJsDocBugs(regeneratedHeader, sourceBugs.bugs);

  const collisionSetting = () => vscode.workspace.getConfiguration(
    "source-doc-watcher",
    vscode.Uri.file(path.resolve(workspaceRoot, targetPath)),
  ).get<boolean>("markdownCollisionRemediation", true);
  const promptForCollisions = collisionSetting();
  const generated = await mergeGeneratedSections(
    sections,
    regeneratedHeader,
    generatedBaseline,
    promptForCollisions,
    async (conflicts) => {
      await verifySource?.();
      const selected = await chooseTemplateSections(markdownPath, conflicts, [], true);
      return selected;
    },
  );
  if (!generated) return false;
  const presentFunctions = new Set(getFunctionSections(generated.header).map(({ name }) => name));
  const functionBugs = new Map([...sourceBugs.functionBugs].map(([name, bugs]) => [
    name,
    bugs.filter((bug) => !bug.sourceLink?.startsWith("[[#") ||
      presentFunctions.has(bug.sourceLink.slice(3, -2))),
  ]));
  regeneratedHeader = updateFunctionBugSections(generated.header, functionBugs);
  const mergedPropTables = mergePropDescriptions(
    propTables,
    extractExistingPropDescriptions(regeneratedHeader),
    regeneratedHeader,
  );

  const template = await readComponentTemplate(
    componentType,
    targetPath,
    templatesRoot,
  );
  const effective = prepareSharedTemplate(
    template,
    mergedPropTables,
    existingBody,
    hidden,
  );
  const merged = await mergeTemplateBody(
    effective.body ?? existingBody,
    effective.template,
    componentType,
    baseline,
    async (conflicts, additions) => {
      const preservedTitles = ["Example"].filter(
        (title) => sharedSections(effective.template, title).length === 0,
      );
      const retained = conflicts.filter(
        (conflict) =>
          conflict.reason === "removed" &&
          conflict.path[0]?.level === 2 &&
          preservedTitles.includes(conflict.path[0].title),
      );
      const remaining = conflicts.filter(
        (conflict) => !retained.includes(conflict),
      );
      const selected = remaining.length
        ? await chooseTemplateSections(markdownPath, remaining, additions)
        : new Set<string>();
      if (!selected) return undefined;
      const resolution = normalizeConflictResolution(selected);
      return {
        ...resolution,
        keepExisting: new Set([...resolution.keepExisting, ...retained.map(({ key }) => key)]),
      };
    },
  );
  if (!merged) return false;
  const generatedHeader = addComponentTypeMarker(
    regeneratedHeader + hidden,
    componentType,
  );
  const header = addTemplateBaseline(addGeneratedBaseline(generatedHeader, generated.baseline), merged.baseline);
  const bodyToWrite = merged.body;
  const updatedContent = `${removeEmptyFileBugSection(header)}${DOC_BODY_MARKER}${bodyToWrite}`;
  const linkUpdates = await prepareObsidianLinkUpdates(
    markdownPath,
    existingContent,
    updatedContent,
  );
  if (!linkUpdates) return false;

  const verifyBeforeWrite = async () => {
    await verifySource?.();
    await sourceBugs.verify();
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot ||
      collisionSetting() !== promptForCollisions ||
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
  if (existingContent === linkUpdates.markdown) {
    sourceBugs.recordDependencies(linkUpdates.markdown);
    return true;
  }
  await saveDocumentBackup(markdownPath, existingContent);
  markInternalWrite(markdownPath);
  await updateFile(
    root,
    documentationPath,
    ".md",
    linkUpdates.markdown,
    verifyBeforeWrite,
  );
  await linkUpdates.writeLinks();
  sourceBugs.recordDependencies(linkUpdates.markdown);
  return true;
}
