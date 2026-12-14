import fs from "node:fs/promises";
import path from "node:path";
import { getDocRelativePath, repExt, resInRoot, toPosixPath } from "../paths";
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
  INCLUDE_NON_EXPORTED_FUNCS,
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
  readTemplateBaseline,
} from "./templateSections";
import {
  mergeTemplateBody,
  normalizeConflictResolution,
} from "./templateMerge";
import { chooseTemplateSections } from "./templateConflictPrompt";
import { DocChangedError, guardDoc } from "./documentGuard";
import {
  findVaultRoot,
  prepareObsidianLinkUpdates,
} from "./obsidianLinkUpdates";
import { parseYamlHeader, YAML_HEADER_OPTIONS } from "./blocks/yamlHeader";
import {
  getFuncSections,
  getUniqueFuncSections,
  prepareFuncSections,
} from "./blocks/propTables";
import { readComposedTemplate } from "./composedTemplate";
import { prepareSharedTemplate, sharedSections } from "./sharedTemplate";
import {
  addGeneratedBaseline,
  mergeGeneratedSections,
  readGeneratedBaseline,
} from "./generatedCollisions";
import { saveDocBackup } from "./documentBackups";
import {
  ensureFileBugSection,
  extractJsDocBugs,
  removeEmptyFileBugSection,
  updateJsDocBugs,
} from "./jsDocBugs";
import { getExportedFuncs } from "../tsParsing/functionDeclarations";
import { analyzeFuncBugs } from "../tsParsing/functionBugs";
import {
  stripFuncBugBlocks,
  updateFuncBugSections,
} from "./functionBugSections";
import type { FunctionBugEntry } from "./functionBugSections";
import {
  setFuncBugDependencies,
  setFuncBugState,
} from "../fileParsing/functionBugDependencies";
import { isWatchedFile, shouldIgnorePath } from "../fileWatchers/validation";
import { SourceChangedError } from "../fileSystem/errors";
import {
  isGitHubBugVisible,
  trackGitHubBugIssues,
  getGitHubBugIssueState,
} from "./githubBugIssues";
import { mapVaultFiles } from "./vaultReads";

const MAX_CONCURRENT_SNAPSHOT_READS = 8;

async function readSnapshots(
  paths: readonly string[],
): Promise<Map<string, string>> {
  const snapshots = new Map<string, string>();
  for (let i = 0; i < paths.length; i += MAX_CONCURRENT_SNAPSHOT_READS) {
    const batch = paths.slice(i, i + MAX_CONCURRENT_SNAPSHOT_READS);
    const contents = await Promise.all(
      batch.map((file) => fs.readFile(file, "utf8")),
    );
    for (const [offset, file] of batch.entries())
      snapshots.set(file, contents[offset]);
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
      return (
        relative === "" ||
        (!relative.startsWith(`..${path.sep}`) &&
          relative !== ".." &&
          !path.isAbsolute(relative))
      );
    }) &&
    isWatchedFile(file) &&
    !shouldIgnorePath(file);
  const dependencySnapshots = new Map<string, string>();
  const refreshAttempts = new Map<string, number>();
  let graph = analyzeFuncBugs(source, { shouldTraverseSource: included });
  while (true) {
    dependencySnapshots.clear();
    let refreshed = false;
    const snapshots = await readSnapshots(graph.dependencySourcePaths);
    for (const dependency of graph.dependencySourcePaths) {
      const dependencySource = source.getProject().getSourceFile(dependency);
      if (!dependencySource)
        throw new Error(`Cannot read called source: ${dependency}`);
      const snapshot = snapshots.get(dependency);
      if (snapshot === undefined)
        throw new Error(`Missing source snapshot: ${dependency}`);
      if (dependencySource.getFullText() !== snapshot) {
        const attempts = (refreshAttempts.get(dependency) ?? 0) + 1;
        if (attempts > MAX_READ_ATTEMPTS)
          throw new SourceChangedError(dependency);
        refreshAttempts.set(dependency, attempts);
        dependencySource.refreshFromFileSystemSync();
        refreshed = true;
      } else {
        dependencySnapshots.set(dependency, snapshot);
      }
    }
    if (!refreshed) break;
    graph = analyzeFuncBugs(source, { shouldTraverseSource: included });
  }
  const selected = new Set(
    getExportedFuncs(source, INCLUDE_NON_EXPORTED_FUNCS).map(
      ({ name }) => name,
    ),
  );
  const fileBugs = extractJsDocBugs(content, path.basename(sourcePath), true);
  trackGitHubBugIssues(targetPath, [
    ...fileBugs,
    ...graph.functions
      .filter((fn) => selected.has(fn.functionName))
      .flatMap((fn) => [
        ...fn.ownBugs,
        ...fn.calledBugs.map((bug) => bug.description),
      ]),
  ]);
  const available = new Map<string, Set<string>>();
  const docs = new Map<string, string>();
  const destinationPaths = new Map<string, string>();
  const currentDoc = await resInRoot(
    docRoot,
    repExt(getDocRelativePath(targetPath), ".md"),
  );
  const bugOrigins = new Set(
    graph.functions
      .filter((fn) => selected.has(fn.functionName))
      .flatMap((fn) =>
        fn.calledBugs
          .filter((bug) => isGitHubBugVisible(bug.description))
          .map((bug) => bug.origin.sourcePath),
      )
      .filter((origin) => origin !== sourcePath),
  );
  const vaultRoot = bugOrigins.size
    ? ((await findVaultRoot(currentDoc)) ?? docRoot)
    : docRoot;
  const originDocs = await mapVaultFiles(bugOrigins, async (dependency) => {
    const dependencySource = source.getProject().getSourceFile(dependency);
    if (!dependencySource)
      throw new Error(`Cannot read called source: ${dependency}`);
    const relative = path.relative(root, dependency);
    const mdPath = await resInRoot(
      docRoot,
      repExt(getDocRelativePath(relative), ".md"),
    );
    try {
      const md = await fs.readFile(mdPath, "utf8");
      return { dependency, dependencySource, mdPath, md };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      return undefined;
    }
  });
  for (const originDoc of originDocs) {
    if (!originDoc) continue;
    const { dependency, dependencySource, mdPath, md } = originDoc;
    try {
      docs.set(mdPath, md);
      const sections = getUniqueFuncSections(md);
      available.set(
        dependency,
        new Set(
          getExportedFuncs(dependencySource, INCLUDE_NON_EXPORTED_FUNCS)
            .map(({ name }) => name)
            .filter((name) => sections.get(name) !== undefined),
        ),
      );
      const vaultRelative = path.relative(vaultRoot, mdPath);
      if (
        vaultRelative !== ".." &&
        !vaultRelative.startsWith(`..${path.sep}`) &&
        !path.isAbsolute(vaultRelative)
      )
        destinationPaths.set(dependency, toPosixPath(vaultRelative));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  const funcBugs = new Map<string, FunctionBugEntry[]>();
  for (const fn of graph.functions) {
    if (!selected.has(fn.functionName)) continue;
    const entries: FunctionBugEntry[] = fn.ownBugs
      .filter(isGitHubBugVisible)
      .map((description) => ({ description }));
    for (const bug of fn.calledBugs) {
      if (!isGitHubBugVisible(bug.description)) continue;
      const { sourcePath: originPath, functionName: funcName } = bug.origin;
      if (/[#[\]|\r\n]/.test(funcName)) continue;
      if (originPath === sourcePath) {
        if (selected.has(funcName))
          entries.push({
            description: bug.description,
            sourceLink: `[[#${funcName}]]`,
          });
      } else if (available.get(originPath)?.has(funcName)) {
        const docPath = destinationPaths.get(originPath);
        if (!docPath) continue;
        if (/[#[\]|\r\n]/.test(docPath)) continue;
        entries.push({
          description: bug.description,
          sourceLink: `[[${docPath}#${funcName}]]`,
        });
      }
    }
    funcBugs.set(fn.functionName, entries);
  }
  const dependencies = graph.dependencySourcePaths.map((file) =>
    path.relative(root, file),
  );
  const bugState = graph.functions.map((fn) => [
    fn.functionName,
    fn.ownBugs.map((description) => [
      description,
      getGitHubBugIssueState(description),
    ]),
    fn.directCalls,
  ]);
  return {
    bugs: fileBugs.filter(isGitHubBugVisible),
    functionBugs: funcBugs,
    recordDependencies: (md: string) => {
      const relative = path.relative(root, sourcePath);
      setFuncBugDependencies(relative, dependencies);
      setFuncBugState(
        relative,
        JSON.stringify([bugState, getFuncSections(md).map(({ name }) => name)]),
      );
    },
    verify: async () => {
      const sourceSnapshots = await readSnapshots([
        sourcePath,
        ...dependencySnapshots.keys(),
      ]);
      if (sourceSnapshots.get(sourcePath) !== content)
        throw new SourceChangedError(sourcePath);
      for (const [dependency, snapshot] of dependencySnapshots) {
        if (sourceSnapshots.get(dependency) !== snapshot)
          throw new SourceChangedError(dependency);
      }
      const docSnapshots = await readSnapshots([...docs.keys()]);
      for (const [docPath, snapshot] of docs) {
        if (docSnapshots.get(docPath) !== snapshot)
          throw new DocChangedError(
            `The called documentation changed during sync: ${docPath}`,
          );
      }
    },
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
 * @param mdPath The destination document path.
 * @param targetPath The corresponding source file path.
 * @param propTables Optional precomputed function tables.
 * @returns The generated Markdown and verification/persistence callbacks, or undefined if cancelled.
 * @environment
 */
export async function updateComponentTemplate(
  componentType: string,
  mdPath: string,
  targetPath: string,
  propTables?: PropsTable[],
): Promise<
  | {
      markdown: string;
      verifyTemplate: () => Promise<void>;
      recordDependencies: (md: string) => void;
    }
  | undefined
> {
  const templatesRoot = templateRoot;
  const workspaceRoot = projectRoot;
  const choice = await vscode.window.showWarningMessage(
    `Changing the component type will regenerate ${mdPath}. All user edits to this document will be lost.`,
    { modal: true },
    "Overwrite",
  );
  if (choice !== "Overwrite") return undefined;

  if (templatesRoot !== templateRoot || workspaceRoot !== projectRoot) {
    throw new DocChangedError(
      `The workspace changed during regeneration: ${mdPath}`,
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
      throw new Error(`Could not read the source file for ${mdPath}.`);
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
    addGeneratedBaseline(
      addComponentTypeMarker(
        updateJsDocBugs(mdHeader(docProps, tables, ""), sourceBugs.bugs),
        componentType,
      ),
    ),
    createTemplateBaseline(componentType, effectiveTemplate),
  );
  const headerWithBugs = removeEmptyFileBugSection(
    updateFuncBugSections(header, sourceBugs.functionBugs),
  );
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
      throw new DocChangedError(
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
 * @environment
 */
export async function scaffoldNewDoc(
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

  const mdPath = await resInRoot(root, repExt(documentationPath, ".md"));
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
    throw new DocChangedError(
      `The template or workspace changed during sync: ${mdPath}`,
    );
  }
  const md = `${removeEmptyFileBugSection(updateFuncBugSections(headerWithBaseline, sourceBugs.functionBugs))}${DOC_BODY_MARKER}${effectiveTemplate}`;
  const created = await createMDFile(root, documentationPath, md, async () => {
    await beforeCreate?.();
    await sourceBugs.verify();
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot
    )
      throw new DocChangedError(`The workspace changed during sync: ${mdPath}`);
    markInternalWrite(mdPath);
  });
  if (!created) {
    throw new DocChangedError(
      `The Markdown document appeared during sync: ${mdPath}`,
    );
  }
  sourceBugs.recordDependencies(md);
  return true;
}

/**
 * Creates or synchronizes a source file's documentation, preserving supported edits.
 * @param targetPath The source file path.
 * @param propTables The generated function tables.
 * @param verifySource Rechecks the source snapshot after an interactive collision.
 * @returns Whether synchronization completed, or false if an update was skipped.
 * @environment
 */
export async function updateDoc(
  targetPath: string,
  propTables: PropsTable[],
  verifySource?: () => Promise<void>,
): Promise<boolean> {
  const root = docRoot;
  const templatesRoot = templateRoot;
  const workspaceRoot = projectRoot;
  const documentationPath = getDocRelativePath(targetPath);
  const mdPath = await resInRoot(root, repExt(documentationPath, ".md"));

  let existingContent: string;

  try {
    existingContent = await fs.readFile(mdPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot
    ) {
      throw new DocChangedError(`The workspace changed during sync: ${mdPath}`);
    }
    return scaffoldNewDoc(targetPath, propTables, verifySource);
  }

  const verifyDoc = guardDoc(mdPath, existingContent);
  const markerIndex = existingContent.indexOf(DOC_BODY_MARKER);
  if (markerIndex === -1) {
    throw new Error(`Documentation body marker missing: ${mdPath}`);
  }

  const originalHeader = existingContent.slice(0, markerIndex);
  const { header: headerWithoutTemplateBaseline, baseline } =
    readTemplateBaseline(originalHeader);
  const { header: headerWithoutBaseline, baseline: generatedBaseline } =
    readGeneratedBaseline(headerWithoutTemplateBaseline);
  const existingYamlText =
    FRONT_MATTER_REGEX.exec(headerWithoutBaseline)?.[1] ?? "";
  const yamlDoc = parseYamlHeader(existingYamlText);
  const existingYaml = extractDocProps(yamlDoc);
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
      mdPath,
      targetPath,
      propTables,
    );
    if (!regenerated) {
      yamlDoc.set("componentType", previousType);
      const lineEnding = getLineEnding(existingContent);
      const restored = existingContent.replace(
        FRONT_MATTER_REGEX,
        `---${lineEnding}${yamlDoc.toString(YAML_HEADER_OPTIONS).replace(/\r?\n/g, lineEnding)}---`,
      );
      const verifyBeforeRestore = async () => {
        await verifyDoc();
        if (
          root !== docRoot ||
          templatesRoot !== templateRoot ||
          workspaceRoot !== projectRoot
        ) {
          throw new DocChangedError(
            `The workspace changed during sync: ${mdPath}`,
          );
        }
      };
      await verifyBeforeRestore();
      markInternalWrite(mdPath);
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
      mdPath,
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
        throw new DocChangedError(
          `The workspace changed during sync: ${mdPath}`,
        );
      }
      await regenerated.verifyTemplate();
      await verifyDoc();
      await linkUpdates.verify();
    };
    await verifyBeforeWrite();
    if (existingContent !== linkUpdates.markdown)
      await saveDocBackup(mdPath, existingContent);
    markInternalWrite(mdPath);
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
  } = prepareFuncSections(
    stripFuncBugBlocks(ensureFileBugSection(headerWithoutBaseline)),
    propTables,
  );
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
    yamlDoc,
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

  const collisionSetting = () =>
    vscode.workspace
      .getConfiguration(
        "source-doc-watcher",
        vscode.Uri.file(path.resolve(workspaceRoot, targetPath)),
      )
      .get<boolean>("markdownCollisionRemediation", true);
  const promptForCollisions = collisionSetting();
  const generated = await mergeGeneratedSections(
    sections,
    stripFuncBugBlocks(regeneratedHeader),
    generatedBaseline,
    promptForCollisions,
    async (conflicts) => {
      await verifySource?.();
      const selected = await chooseTemplateSections(
        mdPath,
        conflicts,
        [],
        true,
      );
      return selected;
    },
  );
  if (!generated) return false;
  const presentFuncs = new Set(
    getFuncSections(generated.header).map(({ name }) => name),
  );
  const funcBugs = new Map(
    [...sourceBugs.functionBugs].map(([name, bugs]) => [
      name,
      bugs.filter(
        (bug) =>
          !bug.sourceLink?.startsWith("[[#") ||
          presentFuncs.has(bug.sourceLink.slice(3, -2)),
      ),
    ]),
  );
  regeneratedHeader = updateFuncBugSections(generated.header, funcBugs);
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
        ? await chooseTemplateSections(mdPath, remaining, additions)
        : new Set<string>();
      if (!selected) return undefined;
      const resolution = normalizeConflictResolution(selected);
      return {
        ...resolution,
        keepExisting: new Set([
          ...resolution.keepExisting,
          ...retained.map(({ key }) => key),
        ]),
      };
    },
  );
  if (!merged) return false;
  const generatedHeader = addComponentTypeMarker(
    regeneratedHeader + hidden,
    componentType,
  );
  const header = addTemplateBaseline(
    addGeneratedBaseline(generatedHeader, generated.baseline),
    merged.baseline,
  );
  const bodyToWrite = merged.body;
  const updatedContent = `${removeEmptyFileBugSection(header)}${DOC_BODY_MARKER}${bodyToWrite}`;
  const linkUpdates = await prepareObsidianLinkUpdates(
    mdPath,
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
      throw new DocChangedError(
        `The template or workspace changed during sync: ${mdPath}`,
      );
    }
    await verifyDoc();
    await linkUpdates.verify();
    if (
      root !== docRoot ||
      templatesRoot !== templateRoot ||
      workspaceRoot !== projectRoot
    ) {
      throw new DocChangedError(`The workspace changed during sync: ${mdPath}`);
    }
  };
  await verifyBeforeWrite();
  if (existingContent === linkUpdates.markdown) {
    sourceBugs.recordDependencies(linkUpdates.markdown);
    return true;
  }
  await saveDocBackup(mdPath, existingContent);
  markInternalWrite(mdPath);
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
