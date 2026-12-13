import type * as vscode from "vscode";
import fs from "node:fs/promises";
import YAML from "yaml";
import {
  COMPONENT_KINDS,
  CUSTOM_DOC_PROPS,
  DOC_PROPERTY_DEFINITIONS,
  FRONT_MATTER_REGEX,
  docRoot,
  projectRoot,
  srcRoots,
} from "../config";
import { workspaceRuntime } from "../config/workspaceRuntime";
import { getFrameworkManifestPaths } from "../config/frameworks";
import {
  getDocPropertyOptions,
  HIDDEN_DOC_PROPERTIES,
  isDocPropertyValue,
  isReservedDocPropertyName,
  isUntypedDocPropertyValue,
  validateDocPropertyDefinition,
} from "../config/docProperties";
import type {
  DocPropertyDefinition,
  DocPropertyScalar,
  DocPropertyValue,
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
  readDocPropertyDefinitions,
  removeDocPropertyDefinition,
  writeDocPropertyDefinition,
} from "./documentPropertyMetadata";

const READ_ONLY_PROPERTIES = new Set(["Author"]);

const getProjectRoot = () =>
  workspaceRuntime.isReady ? workspaceRuntime.projectRoot : projectRoot;
const getDocRoot = () =>
  workspaceRuntime.isReady ? workspaceRuntime.docRoot : docRoot;
const getSrcRoots = () =>
  workspaceRuntime.isReady ? workspaceRuntime.srcRoots : srcRoots;
const getDocPropertyDefinitions = () =>
  workspaceRuntime.isReady
    ? workspaceRuntime.docPropertyDefinitions
    : DOC_PROPERTY_DEFINITIONS;
const getCustomDocProps = () =>
  workspaceRuntime.isReady ? workspaceRuntime.customDocProps : CUSTOM_DOC_PROPS;
const getComponentKinds = () =>
  workspaceRuntime.isReady
    ? new Set(workspaceRuntime.componentKinds)
    : COMPONENT_KINDS;

type GetDocumentHealth = (
  sourcePath: string,
  markdownPath: string,
  markdown: string | undefined,
) => Promise<DocumentationHealthReport>;

/**
 *
 * @param state
 * @param storage
 * @param getHealthRevision
 * @returns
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
  const { sourcePath, markdownPath } = pair;
  const component = state.properties?.find(
    (property) => property.key === "componentType",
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
  const files = [...new Set([sourcePath, markdownPath, ...manifests])];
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
  const { sourcePath, markdownPath } = pair;
  state.propertiesFile = markdownPath;
  state.documentName = getBaseName(sourcePath, getExt(sourcePath));
  const documentationRoot = getDocRootForSourceFile(sourcePath);
  if (documentationRoot) {
    state.documentationRoot = getRelPath(getProjectRoot(), documentationRoot);
    state.documentationRootName = getBaseName(documentationRoot);
  }
  try {
    const markdownPromise = fs
      .readFile(markdownPath, "utf8")
      .catch((error: unknown) => {
        if (isMissingFileError(error)) return undefined;
        throw error;
      });
    const [currentUser, markdown] = await Promise.all([
      getAccountName(),
      markdownPromise,
    ]);
    state.currentUser = currentUser;
    try {
      state.documentHealth = await getDocHealth?.(
        sourcePath,
        markdownPath,
        markdown,
      );
    } catch (error) {
      console.error("Failed to audit documentation health:", error);
      state.documentHealthError = getErrorMessage(error);
    }
    if (markdown === undefined) {
      state.propertiesError = "The paired Markdown document does not exist.";
      return state;
    }
    state.completionStats = countCompletionStats(markdown);
    state.completionTasks = getCompletionTasks(markdown);
    state.hasSyncedMarkdown = true;
    state.hasDocumentBackup =
      !!storage && getDocBackup(storage, markdownPath) !== undefined;
    const match = FRONT_MATTER_REGEX.exec(markdown);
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

    const docDefinitions = readDocPropertyDefinitions(
      markdown.slice(match[0].length),
    );
    for (const key of Object.keys(docDefinitions)) {
      if (
        hasCaseInsensitiveName(
          key,
          getDocPropertyDefinitions(),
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
      const options = getPropertyOptions("componentType").filter(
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
      if (HIDDEN_DOC_PROPERTIES.has(key)) continue;
      const field =
        docDefinitions[key] ??
        (Object.hasOwn(getDocPropertyDefinitions(), key)
          ? getDocPropertyDefinitions()[key]
          : undefined);
      const isConfiguredCustom =
        Object.hasOwn(customDefaults, key) ||
        Object.hasOwn(docDefinitions, key);
      const invalidCustomValue =
        isConfiguredCustom &&
        field &&
        !isDocPropertyValue(field.type, value, field.validValues);
      if (isUntypedDocPropertyValue(value) && !invalidCustomValue) {
        state.properties.push({
          key,
          value,
          options: getPropertyOptions(key, docDefinitions),
          type: field?.type,
          ...(Object.hasOwn(docDefinitions, key)
            ? { documentOnly: true }
            : {}),
        });
      } else if (isConfiguredCustom) {
        state.properties.push({
          key,
          value: field?.default ?? customDefaults[key],
          options: getPropertyOptions(key, docDefinitions),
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
function getPropertyOptions(
  key: string,
  documentDefinitions: Record<string, DocPropertyDefinition> = {},
): DocPropertyScalar[] {
  return (
    documentDefinitions[key]?.validValues ??
    getDocPropertyOptions(key, getDocPropertyDefinitions(), getComponentKinds())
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
 * @param newProperty An optional custom property definition to add.
 * @param newProperty.name The new property name.
 * @param newProperty.field The new property definition.
 * @param removedProperty An optional custom property name to remove.
 * @returns The previous component type if a component change is cancelled, otherwise undefined.
 * @environment Needs review. Observed imports: `./documentActions`, `../fileSync/paths`, `node:fs/promises`, `../fileSync/markdown/documentGuard`, `../config`, `yaml`, `../isRecord`, `./documentPropertyMetadata`, `../config/docProperties`, `../fileSync/markdown/blocks/yamlHeader`, `../fileSync/markdown`, `../fileSync/markdown/obsidianLinkUpdates`, `./documentPair`, `../fileSync/scheduling`, `../fileSync/fileSystem`.
 */
export async function saveProperties(
  targetPath: string,
  values: Record<string, DocPropertyValue>,
  newProperty?: { name: string; field: DocPropertyDefinition },
  removedProperty?: string,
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

  const markdown = await fs.readFile(targetPath, "utf8");
  const verifyDoc = guardDoc(targetPath, markdown);
  const match = FRONT_MATTER_REGEX.exec(markdown);
  if (!match) throw new Error("The Markdown file has no YAML frontmatter.");

  const current: unknown = YAML.parse(match[1]);
  if (!isRecord(current)) {
    throw new Error("The YAML frontmatter must contain an object.");
  }

  const currentProps = current;
  const documentDefinitions = readDocPropertyDefinitions(
    markdown.slice(match[0].length),
  );
  for (const key of Object.keys(documentDefinitions)) {
    if (
      hasCaseInsensitiveName(
        key,
        getDocPropertyDefinitions(),
        getCustomDocProps(),
      )
    ) {
      throw new Error(
        `The custom-property definition for "${key}" conflicts with DocProps settings.`,
      );
    }
  }
  for (const [key, value] of Object.entries(values)) {
    if (key === newProperty?.name) {
      if (
        !key.trim() ||
        key !== key.trim() ||
        isReservedDocPropertyName(key) ||
        Object.hasOwn(Object.prototype, key) ||
        hasCaseInsensitiveName(
          key,
          currentProps,
          getDocPropertyDefinitions(),
          getCustomDocProps(),
          documentDefinitions,
        ) ||
        validateDocPropertyDefinition(key, newProperty.field) ||
        !isDocPropertyValue(
          newProperty.field.type,
          value,
          newProperty.field.validValues,
        )
      ) {
        throw new Error(
          `Cannot add documentation property "${key}": the name is invalid or already in use.`,
        );
      }
      continue;
    }
    if (READ_ONLY_PROPERTIES.has(key)) {
      throw new Error(`Documentation property "${key}" is display-only.`);
    }
    if (
      HIDDEN_DOC_PROPERTIES.has(key) ||
      !(
        Object.hasOwn(currentProps, key) ||
        Object.hasOwn(getCustomDocProps(), key)
      )
    ) {
      throw new Error(`Unknown documentation property "${key}".`);
    }
    const field =
      documentDefinitions[key] ??
      (Object.hasOwn(getDocPropertyDefinitions(), key)
        ? getDocPropertyDefinitions()[key]
        : undefined);
    if (
      field &&
      !isDocPropertyValue(
        field.type,
        value,
        getPropertyOptions(key, documentDefinitions),
      )
    ) {
      throw new Error(`Invalid value for documentation property "${key}".`);
    }
    if (
      key === "componentType" &&
      (typeof value !== "string" || !getPropertyOptions(key).includes(value))
    ) {
      throw new Error("The selected component type has no matching template.");
    }
  }

  const updatedProperties = { ...currentProps, ...values };
  if (removedProperty !== undefined) {
    if (!Object.hasOwn(documentDefinitions, removedProperty)) {
      throw new Error(
        `Cannot remove documentation property "${removedProperty}": it is not a document-only property.`,
      );
    }
    delete updatedProperties[removedProperty];
  }
  let updatedMarkdown =
    `---\n${YAML.stringify(updatedProperties, YAML_HEADER_OPTIONS)}---` +
    markdown.slice(match[0].length);
  let verifyTemplate: (() => Promise<void>) | undefined;
  let recordDependencies: ((markdown: string) => void) | undefined;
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
      markdown,
      updatedTemplate.markdown,
      { promptForReplacements: false },
    );
    if (!linkUpdates)
      throw new Error("Link update cancelled; no changes were saved.");
    updatedMarkdown = linkUpdates.markdown;
    verifyTemplate = updatedTemplate.verifyTemplate;
    recordDependencies = updatedTemplate.recordDependencies;
  }
  if (newProperty) {
    const updatedMatch = FRONT_MATTER_REGEX.exec(updatedMarkdown);
    if (!updatedMatch)
      throw new Error("The updated Markdown file has no YAML frontmatter.");
    const frontMatterEnd = updatedMatch.index + updatedMatch[0].length;
    const updatedBody = updatedMarkdown.slice(frontMatterEnd);
    updatedMarkdown =
      updatedMarkdown.slice(0, frontMatterEnd) +
      writeDocPropertyDefinition(
        updatedBody,
        newProperty.name,
        newProperty.field,
      );
  }
  if (removedProperty !== undefined) {
    const updatedMatch = FRONT_MATTER_REGEX.exec(updatedMarkdown);
    if (!updatedMatch)
      throw new Error("The updated Markdown file has no YAML frontmatter.");
    const frontMatterEnd = updatedMatch.index + updatedMatch[0].length;
    updatedMarkdown =
      updatedMarkdown.slice(0, frontMatterEnd) +
      removeDocPropertyDefinition(
        updatedMarkdown.slice(frontMatterEnd),
        removedProperty,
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
    updatedMarkdown,
    verifyBeforeWrite,
  );
  await linkUpdates?.writeLinks();
  recordDependencies?.(updatedMarkdown);
}
