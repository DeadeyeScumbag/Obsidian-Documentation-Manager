import type * as vscode from "vscode";
import fs from "node:fs/promises";
import YAML from "yaml";
import {
  COMPONENT_KINDS,
  CUSTOM_DOC_PROPS,
  DOC_PROP_DEFINITIONS,
  FRONT_MATTER_REGEX,
  docRoot,
  projectRoot,
  srcRoots,
} from "../config";
import { workspaceRuntime } from "../config/workspaceRuntime";
import { getFrameworkManifestPaths } from "../config/frameworks";
import {
  getDocPropOptions,
  HIDDEN_DOC_PROPS,
  isDocPropValue,
  isReservedDocPropName,
  isUntypedDocPropValue,
  validateDocPropDefinition,
} from "../config/docProperties";
import type {
  DocPropDefinition,
  DocPropScalar,
  DocPropValue,
} from "../config/docProperties";
import {
  countCompletionStats,
  getCompletionTasks,
  getDocRootForSourceFile,
} from "../editorFeatures";
import { getErrorMessage } from "../errorMessage";
import { isMissingFileError } from "../fileSync/errorHandling";
import { updateFile } from "../fileSync/fileSystem";
import {
  getCustomDocDefaults,
  getDefaultComponentType,
  updateComponentTemplate,
} from "../fileSync/markdown";
import { YAML_HEADER_OPTIONS } from "../fileSync/markdown/blocks/yamlHeader";
import { getDocBackup } from "../fileSync/markdown/documentBackups";
import { guardDoc } from "../fileSync/markdown/documentGuard";
import {
  prepareObsidianLinkUpdates,
  type ObsidianLinkUpdate,
} from "../fileSync/markdown/obsidianLinkUpdates";
import type { DocumentationHealthReport } from "../fileSync/markdown/documentationHealth";
import {
  getBaseName,
  getExt,
  getRelPath,
  isInsideRoot,
} from "../fileSync/paths";
import { markInternalWrite } from "../fileSync/scheduling";
import { inferComponentType } from "../fileSync/tsParsing/componentInference";
import { isRecord } from "../isRecord";
import {
  getActiveDocIdentity,
  getActiveDocPair,
  getDashboardDocPair,
} from "./documentActions";
import { matchesDocPair } from "./documentPair";
import type { PanelState } from "./documentationPanel";
import {
  readDocPropDefinitions,
  removeDocPropDefinition,
  writeDocPropDefinition,
} from "./documentPropertyMetadata";

const READ_ONLY_PROPS = new Set(["Author"]);

const getProjectRoot = () =>
  workspaceRuntime.isReady ? workspaceRuntime.projectRoot : projectRoot;
const getDocRoot = () =>
  workspaceRuntime.isReady ? workspaceRuntime.docRoot : docRoot;
const getSrcRoots = () =>
  workspaceRuntime.isReady ? workspaceRuntime.srcRoots : srcRoots;
const getDocPropDefinitions = () =>
  workspaceRuntime.isReady
    ? workspaceRuntime.docPropDefinitions
    : DOC_PROP_DEFINITIONS;
const getCustomDocProps = () =>
  workspaceRuntime.isReady ? workspaceRuntime.customDocProps : CUSTOM_DOC_PROPS;
const getComponentKinds = () =>
  workspaceRuntime.isReady
    ? new Set(workspaceRuntime.componentKinds)
    : COMPONENT_KINDS;

type GetDocumentHealth = (
  sourcePath: string,
  mdPath: string,
  md: string | undefined,
) => Promise<DocumentationHealthReport>;

/**
 * Computes a fingerprint for the document properties based on the current state, file versions, and health revision.
 * @param state The current panel state containing the properties file and properties.
 * @param storage The VS Code memento storage for persisting state.
 * @param getHealthRevision A function that returns the current health revision.
 * @returns A promise that resolves to a string representing the fingerprint, or undefined if the properties file is not available.
 * @environment Needs review. Observed imports: `./documentActions`, `../fileSync/paths`, `../fileSync/markdown`, `../config/frameworks`, `node:fs/promises`, `../fileSync/errorHandling`.
 */
export async function getPropertiesFingerprint(
  state: Pick<PanelState, "propertiesFile" | "properties">,
  storage: vscode.Memento | undefined,
  getHealthRevision: () => number,
): Promise<string | undefined> {
  if (!state.propertiesFile) return undefined;
  const pair = await getDashboardDocPair();
  if (!pair) return undefined;
  const { sourcePath, markdownPath: mdPath } = pair;
  const component = state.properties?.find(
    (prop) => prop.key === "componentType",
  )?.value;
  const sourceRoot = [...getSrcRoots()]
    .filter((root) => isInsideRoot(root, sourcePath))
    .sort((first, second) => second.length - first.length)[0];
  const manifests =
    storage &&
    sourceRoot &&
    typeof component === "string" &&
    (component === "generic" ||
      component === "general" ||
      component === getDefaultComponentType(sourcePath))
      ? getFrameworkManifestPaths(getProjectRoot(), [sourceRoot])
      : [];
  const files = [...new Set([sourcePath, mdPath, ...manifests])];
  const versions = await Promise.all(
    files.map(async (filePath) => {
      try {
        const stat = await fs.stat(filePath);
        return [filePath, stat.mtimeMs, stat.ctimeMs, stat.size];
      } catch (error) {
        if (isMissingFileError(error)) return [filePath, null];
        throw error;
      }
    }),
  );
  return JSON.stringify([
    sourcePath,
    getProjectRoot(),
    getDocRoot(),
    getSrcRoots(),
    [...getComponentKinds()].sort(),
    getHealthRevision(),
    versions,
  ]);
}

/**
 * Reads dashboard properties, completion, and health for the active document pair.
 * @param getAccountName Retrieves the signed-in account name.
 * @param storage Optional workspace storage for document state.
 * @param getDocHealth Optional callback for auditing document health.
 * @returns The active document's dashboard state.
 * @environment Needs review. Observed imports: `./documentActions`, `../errorMessage`, `../fileSync/paths`, `../editorFeatures`, `node:fs/promises`, `../fileSync/errorHandling`, `../fileSync/markdown/documentBackups`, `../config`, `yaml`, `../isRecord`, `./documentPropertyMetadata`, `../fileSync/markdown`, `../fileSync/tsParsing/componentInference`, `../config/docProperties`.
 */
export async function getActivePropertiesState(
  getAccountName: () => Promise<string>,
  storage?: vscode.Memento,
  getDocHealth?: GetDocumentHealth,
): Promise<
  Pick<
    PanelState,
    | "propertiesFile"
    | "properties"
    | "propertiesError"
    | "completionStats"
    | "completionTasks"
    | "documentName"
    | "documentationRoot"
    | "documentationRootName"
    | "hasSyncedMarkdown"
    | "hasDocumentBackup"
    | "currentUser"
    | "componentSuggestion"
    | "documentHealth"
    | "documentHealthError"
  >
> {
  const state: Pick<
    PanelState,
    | "propertiesFile"
    | "properties"
    | "propertiesError"
    | "completionStats"
    | "completionTasks"
    | "documentName"
    | "documentationRoot"
    | "documentationRootName"
    | "hasSyncedMarkdown"
    | "hasDocumentBackup"
    | "currentUser"
    | "componentSuggestion"
    | "documentHealth"
    | "documentHealthError"
  > = {};
  let pair;
  try {
    pair = await getDashboardDocPair();
  } catch (error) {
    state.propertiesError = getErrorMessage(error);
    return state;
  }
  if (!pair) {
    state.propertiesError =
      "Open a watched source file or its paired Markdown document to view its properties.";
    return state;
  }
  const { sourcePath, markdownPath: mdPath } = pair;
  state.propertiesFile = mdPath;
  state.documentName = getBaseName(sourcePath, getExt(sourcePath));
  const documentationRoot = getDocRootForSourceFile(sourcePath);
  if (documentationRoot) {
    state.documentationRoot = getRelPath(getProjectRoot(), documentationRoot);
    state.documentationRootName = getBaseName(documentationRoot);
  }
  try {
    const mdPromise = fs
      .readFile(mdPath, "utf8")
      .catch((error: unknown) => {
        if (isMissingFileError(error)) return undefined;
        throw error;
      });
    const [currentUser, md] = await Promise.all([
      getAccountName(),
      mdPromise,
    ]);
    state.currentUser = currentUser;
    try {
      state.documentHealth = await getDocHealth?.(
        sourcePath,
        mdPath,
        md,
      );
    } catch (error) {
      console.error("Failed to audit documentation health:", error);
      state.documentHealthError = getErrorMessage(error);
    }
    if (md === undefined) {
      state.propertiesError = "The paired Markdown document does not exist.";
      return state;
    }
    state.completionStats = countCompletionStats(md);
    state.completionTasks = getCompletionTasks(md);
    state.hasSyncedMarkdown = true;
    state.hasDocumentBackup =
      !!storage && getDocBackup(storage, mdPath) !== undefined;
    const match = FRONT_MATTER_REGEX.exec(md);
    if (!match) {
      state.propertiesError =
        "The paired Markdown file has no YAML frontmatter.";
      return state;
    }

    const parsed: unknown = YAML.parse(match[1]);
    if (!isRecord(parsed)) {
      state.propertiesError = "The YAML frontmatter must contain an object.";
      return state;
    }

    const docDefinitions = readDocPropDefinitions(
      md.slice(match[0].length),
    );
    for (const key of Object.keys(docDefinitions)) {
      if (
        hasCaseInsensitiveName(
          key,
          getDocPropDefinitions(),
          getCustomDocProps(),
        )
      ) {
        throw new Error(
          `The custom-property definition for "${key}" conflicts with DocProps settings.`,
        );
      }
    }
    const customDefaults = getCustomDocDefaults(sourcePath);
    const values: Record<string, unknown> = {
      ...customDefaults,
      ...Object.fromEntries(
        Object.entries(docDefinitions).map(([key, field]) => [
          key,
          field.default,
        ]),
      ),
      ...(parsed as Record<string, unknown>),
    };
    const component = values.componentType;
    if (
      storage &&
      typeof component === "string" &&
      (component === "generic" ||
        component === "general" ||
        component === getDefaultComponentType(sourcePath))
    ) {
      const options = getPropOptions("componentType").filter(
        (option): option is string => typeof option === "string",
      );
      const suggestion = await inferComponentType(sourcePath, options);
      if (
        suggestion &&
        suggestion !== component &&
        storage.get<string>(`componentSuggestion:${sourcePath}`) !== suggestion
      ) {
        state.componentSuggestion = suggestion;
      }
    }
    const authorValue = values.Author;
    if (
      typeof authorValue !== "string" &&
      !(
        Array.isArray(authorValue) &&
        authorValue.every((author) => typeof author === "string")
      )
    ) {
      values.Author = [];
    }
    state.properties = [];
    const entries = Object.entries(values);
    const orderedEntries = [
      ...entries.filter(
        ([key]) =>
          !Object.hasOwn(customDefaults, key) &&
          !Object.hasOwn(docDefinitions, key),
      ),
      ...entries.filter(
        ([key]) =>
          Object.hasOwn(customDefaults, key) ||
          Object.hasOwn(docDefinitions, key),
      ),
    ];
    for (const [key, value] of orderedEntries) {
      if (HIDDEN_DOC_PROPS.has(key)) continue;
      const field =
        docDefinitions[key] ??
        (Object.hasOwn(getDocPropDefinitions(), key)
          ? getDocPropDefinitions()[key]
          : undefined);
      const isConfiguredCustom =
        Object.hasOwn(customDefaults, key) ||
        Object.hasOwn(docDefinitions, key);
      const invalidCustomValue =
        isConfiguredCustom &&
        field &&
        !isDocPropValue(field.type, value, field.validValues);
      if (isUntypedDocPropValue(value) && !invalidCustomValue) {
        state.properties.push({
          key,
          value,
          options: getPropOptions(key, docDefinitions),
          type: field?.type,
          ...(Object.hasOwn(docDefinitions, key)
            ? { documentOnly: true }
            : {}),
        });
      } else if (isConfiguredCustom) {
        state.properties.push({
          key,
          value: field?.default ?? customDefaults[key],
          options: getPropOptions(key, docDefinitions),
          type: field?.type,
          invalidValue: true,
          ...(Object.hasOwn(docDefinitions, key)
            ? { documentOnly: true }
            : {}),
        });
      } else {
        state.properties.push({
          key,
          value: YAML.stringify(value).trimEnd(),
          options: [],
          readOnly: true,
        });
      }
    }
  } catch (error) {
    state.propertiesError = getErrorMessage(error);
  }

  return state;
}

/**
 * Gets allowed values for a document property.
 * @param key The property name.
 * @param documentDefinitions Per-document property definitions.
 * @returns The document-specific or configured allowed values.
 */
function getPropOptions(
  key: string,
  documentDefinitions: Record<string, DocPropDefinition> = {},
): DocPropScalar[] {
  return (
    documentDefinitions[key]?.validValues ??
    getDocPropOptions(key, getDocPropDefinitions(), getComponentKinds())
  );
}

/**
 * Checks records for a property name without regard to case.
 * @param name The property name to find.
 * @param records The records to search.
 * @returns Whether any record contains the name.
 */
function hasCaseInsensitiveName(
  name: string,
  ...records: Record<string, unknown>[]
): boolean {
  const normalized = name.toLowerCase();
  return records.some((record) =>
    Object.keys(record).some(
      (existing) => existing.toLowerCase() === normalized,
    ),
  );
}

/**
 * Validates and saves properties in the active document pair.
 * @param targetPath The paired Markdown path.
 * @param values The property values to save.
 * @param newProp An optional custom property definition to add.
 * @param newProp.name The new property name.
 * @param newProp.field The new property definition.
 * @param removedProp An optional custom property name to remove.
 * @returns The previous component type if a component change is cancelled, otherwise undefined.
 * @environment Needs review. Observed imports: `./documentActions`, `../fileSync/paths`, `node:fs/promises`, `../fileSync/markdown/documentGuard`, `../config`, `yaml`, `../isRecord`, `./documentPropertyMetadata`, `../config/docProperties`, `../fileSync/markdown/blocks/yamlHeader`, `../fileSync/markdown`, `../fileSync/markdown/obsidianLinkUpdates`, `./documentPair`, `../fileSync/scheduling`, `../fileSync/fileSystem`.
 */
export async function saveProperties(
  targetPath: string,
  values: Record<string, DocPropValue>,
  newProp?: { name: string; field: DocPropDefinition },
  removedProp?: string,
): Promise<string | undefined> {
  const pair = await getActiveDocPair();
  if (!pair || pair.markdownPath !== targetPath) {
    throw new Error("The active file changed. Reload the properties.");
  }

  const root = getDocRoot();
  const relativePath = getRelPath(root, targetPath);
  if (!isInsideRoot(root, targetPath) || !relativePath) {
    throw new Error(
      "The paired Markdown file is outside the documentation root.",
    );
  }

  const md = await fs.readFile(targetPath, "utf8");
  const verifyDoc = guardDoc(targetPath, md);
  const match = FRONT_MATTER_REGEX.exec(md);
  if (!match) throw new Error("The Markdown file has no YAML frontmatter.");

  const current: unknown = YAML.parse(match[1]);
  if (!isRecord(current)) {
    throw new Error("The YAML frontmatter must contain an object.");
  }

  const currentProps = current;
  const documentDefinitions = readDocPropDefinitions(
    md.slice(match[0].length),
  );
  for (const key of Object.keys(documentDefinitions)) {
    if (
      hasCaseInsensitiveName(
        key,
        getDocPropDefinitions(),
        getCustomDocProps(),
      )
    ) {
      throw new Error(
        `The custom-property definition for "${key}" conflicts with DocProps settings.`,
      );
    }
  }
  for (const [key, value] of Object.entries(values)) {
    if (key === newProp?.name) {
      if (
        !key.trim() ||
        key !== key.trim() ||
        isReservedDocPropName(key) ||
        Object.hasOwn(Object.prototype, key) ||
        hasCaseInsensitiveName(
          key,
          currentProps,
          getDocPropDefinitions(),
          getCustomDocProps(),
          documentDefinitions,
        ) ||
        validateDocPropDefinition(key, newProp.field) ||
        !isDocPropValue(
          newProp.field.type,
          value,
          newProp.field.validValues,
        )
      ) {
        throw new Error(
          `Cannot add documentation property "${key}": the name is invalid or already in use.`,
        );
      }
      continue;
    }
    if (READ_ONLY_PROPS.has(key)) {
      throw new Error(`Documentation property "${key}" is display-only.`);
    }
    if (
      HIDDEN_DOC_PROPS.has(key) ||
      !(
        Object.hasOwn(currentProps, key) ||
        Object.hasOwn(getCustomDocProps(), key)
      )
    ) {
      throw new Error(`Unknown documentation property "${key}".`);
    }
    const field =
      documentDefinitions[key] ??
      (Object.hasOwn(getDocPropDefinitions(), key)
        ? getDocPropDefinitions()[key]
        : undefined);
    if (
      field &&
      !isDocPropValue(
        field.type,
        value,
        getPropOptions(key, documentDefinitions),
      )
    ) {
      throw new Error(`Invalid value for documentation property "${key}".`);
    }
    if (
      key === "componentType" &&
      (typeof value !== "string" || !getPropOptions(key).includes(value))
    ) {
      throw new Error("The selected component type has no matching template.");
    }
  }

  const updatedProps = { ...currentProps, ...values };
  if (removedProp !== undefined) {
    if (!Object.hasOwn(documentDefinitions, removedProp)) {
      throw new Error(
        `Cannot remove documentation property "${removedProp}": it is not a document-only property.`,
      );
    }
    delete updatedProps[removedProp];
  }
  let updatedMD =
    `---\n${YAML.stringify(updatedProps, YAML_HEADER_OPTIONS)}---` +
    md.slice(match[0].length);
  let verifyTemplate: (() => Promise<void>) | undefined;
  let recordDependencies: ((md: string) => void) | undefined;
  let linkUpdates: ObsidianLinkUpdate | undefined;
  if (
    typeof values.componentType === "string" &&
    values.componentType !== currentProps.componentType
  ) {
    const updatedTemplate = await updateComponentTemplate(
      values.componentType,
      targetPath,
      pair.sourcePath,
    );
    if (updatedTemplate === undefined) {
      return typeof currentProps.componentType === "string"
        ? currentProps.componentType
        : getDefaultComponentType(pair.sourcePath);
    }
    linkUpdates = await prepareObsidianLinkUpdates(
      targetPath,
      md,
      updatedTemplate.markdown,
      { promptForReplacements: false },
    );
    if (!linkUpdates)
      throw new Error("Link update cancelled; no changes were saved.");
    updatedMD = linkUpdates.markdown;
    verifyTemplate = updatedTemplate.verifyTemplate;
    recordDependencies = updatedTemplate.recordDependencies;
  }
  if (newProp) {
    const updatedMatch = FRONT_MATTER_REGEX.exec(updatedMD);
    if (!updatedMatch)
      throw new Error("The updated Markdown file has no YAML frontmatter.");
    const frontMatterEnd = updatedMatch.index + updatedMatch[0].length;
    const updatedBody = updatedMD.slice(frontMatterEnd);
    updatedMD =
      updatedMD.slice(0, frontMatterEnd) +
      writeDocPropDefinition(
        updatedBody,
        newProp.name,
        newProp.field,
      );
  }
  if (removedProp !== undefined) {
    const updatedMatch = FRONT_MATTER_REGEX.exec(updatedMD);
    if (!updatedMatch)
      throw new Error("The updated Markdown file has no YAML frontmatter.");
    const frontMatterEnd = updatedMatch.index + updatedMatch[0].length;
    updatedMD =
      updatedMD.slice(0, frontMatterEnd) +
      removeDocPropDefinition(
        updatedMD.slice(frontMatterEnd),
        removedProp,
      );
  }

  const verifyBeforeWrite = async () => {
    const currentPair = await getActiveDocPair();
    const activeDoc = getActiveDocIdentity();
    if (
      root !== getDocRoot() ||
      !matchesDocPair(currentPair, pair.sourcePath, targetPath)
    ) {
      throw new Error("The active file changed. Reload the properties.");
    }
    await verifyTemplate?.();
    await verifyDoc();
    await linkUpdates?.verify();
    if (
      root !== getDocRoot() ||
      getActiveDocIdentity() !== activeDoc
    ) {
      throw new Error("The active file changed. Reload the properties.");
    }
  };
  await verifyBeforeWrite();
  markInternalWrite(targetPath);
  await updateFile(
    root,
    relativePath,
    ".md",
    updatedMD,
    verifyBeforeWrite,
  );
  await linkUpdates?.writeLinks();
  recordDependencies?.(updatedMD);
}
