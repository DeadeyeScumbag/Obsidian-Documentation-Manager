import type { DefaultDocProps, SourceLanguage, TableRow } from "../types";
import * as vscode from "vscode";
import { getWatcherConfig } from ".";
import { getAbsPath } from "../fileSync/paths";
import {
  refreshComponentKinds,
  resolveTsConfigPath,
} from "../fileSync/fileSystem";
import { Project } from "ts-morph";
import { BUILT_IN_DOC_PROPERTIES } from "./docProperties";
import type { DocPropertyDefinition, DocPropertyValue } from "./docProperties";
import type { FrameworkDefinition } from "./frameworkRegistry";

export let projectRoot!: string;
export let docRoot!: string;
export let srcRoots!: string[];
export let sourceRootNames!: string[];

export let SOURCE_LANGUAGE!: SourceLanguage | "mixed";
export let SOURCE_LANGUAGES!: Set<SourceLanguage>;
export let INCLUDE_NON_EXPORTED_FUNCTIONS!: boolean;
export let SOURCE_FILE_EXTENSIONS!: Set<string>;
export let IGNORE_FILE_EXTENSIONS!: Set<string>;
export let IGNORED_FILES!: Set<string>;
export let IGNORED_DIRECTORIES!: Set<string>;
export let templateRoot!: string;
export let mdCheckboxString!: string;

export let COMPONENT_KINDS!: Set<string>;

export let HASH_ALGORITHM!: string;
export let HASH_STREAM_CHUNK_SIZE!: number;
export let MAX_READ_ATTEMPTS!: number;
export let RETRY_DELAY_MS!: number;
export let RENAME_MARK_DURATION_MS!: number;

export let CELL_STYLE_LEFT!: string;
export let CELL_STYLE_CENTER!: string;
export let PROPS_TABLE_HEADER!: TableRow;
export let DEFAULT_DOC_PROPS!: DefaultDocProps;
export let INCLUDE_AUTHOR!: boolean;
export let INCLUDE_WHERE_USED!: boolean;
export let CUSTOM_DOC_PROPS!: Record<string, DocPropertyValue>;
export let CUSTOM_DOC_PROP_OPTIONS!: Record<string, string[]>;
export let DOC_PROPERTY_DEFINITIONS!: Record<string, DocPropertyDefinition>;

export const TASK_CHECKBOX_REGEX = /^\s*[-*+]\s+\[([ x])\](?:\s|$)/i;
export const MISSING_PATH_CODES = new Set(["ENOENT", "ENOTDIR"]);
export const codeLensChangeEmitter = new vscode.EventEmitter<void>();
export let WRITE_STABILITY_MS!: number;
export let WRITE_POLL_INTERVAL_MS!: number;
export let DOC_STATUSES!: Set<string>;
export let PLATFORMS!: Set<string>;
export let ROOT_FRAMEWORKS!: Record<string, string>;
export let FRAMEWORK_DEFINITIONS!: Record<string, FrameworkDefinition>;

/**
 * Escapes characters with special meaning in a regular expression.
 * @param value The literal text to escape.
 * @returns The escaped text.
 */
const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export let WATCHED_FILE_PATTERN!: RegExp;

export const recentlyRenamedDirs = new Set<string>();
export const directImportsByFile = new Map<string, Set<string>>();
export const FRONT_MATTER_REGEX = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---/;

export let DOC_BODY_MARKER!: string;
export let DOCUMENTATION_INDEX_MODE!: ReturnType<typeof getWatcherConfig>["indexMode"];
export let MAX_RETRIES!: number;
export let BASE_RETRY_DELAY_MS!: number;
export let CLEANUP_DEBOUNCE_MS!: number;

export let sourceProjects!: Project[];

let initialized = false;

/**
 * Refreshes the set of available component kinds.
 * @environment Needs review. Observed imports: `../fileSync/fileSystem`.
 */
export function reloadComponentKinds(): void {
  COMPONENT_KINDS = refreshComponentKinds();
}

/**
 * Updates scheduler constants from the watcher configuration.
 * @param config The watcher configuration to apply.
 */
function setSchedulerConstants(
  config: ReturnType<typeof getWatcherConfig>,
): void {
  HASH_STREAM_CHUNK_SIZE = config.hashStreamChunkSize;
  MAX_READ_ATTEMPTS = config.maxReadAttempts;
  RETRY_DELAY_MS = config.retryDelayMs;
  RENAME_MARK_DURATION_MS = config.renameMarkDurationMs;
  WRITE_STABILITY_MS = config.writeStabilityMs;
  WRITE_POLL_INTERVAL_MS = config.writePollIntervalMs;
  MAX_RETRIES = config.maxRetries;
  BASE_RETRY_DELAY_MS = config.baseRetryDelayMs;
  CLEANUP_DEBOUNCE_MS = config.cleanupDebounceMs;
}

/**
 * Reloads the scheduler constants by fetching the latest watcher configuration for the given resource.
 * @param resource The resource URI for which to reload the scheduler constants.
 * @environment Needs review. Observed imports: `.`.
 */
export function reloadSchedulerConstants(resource?: vscode.Uri): void {
  setSchedulerConstants(getWatcherConfig(resource));
}

/**
 * Updates document property constants from the watcher configuration.
 * @param config The watcher configuration to apply.
 */
function setDocumentPropertyConstants(
  config: ReturnType<typeof getWatcherConfig>,
): void {
  DOC_STATUSES = new Set(
    config.docProps.Status.validValues.filter(
      (value): value is string => typeof value === "string",
    ),
  );
  PLATFORMS = new Set(
    config.docProps.Platforms.validValues.filter(
      (value): value is string => typeof value === "string",
    ),
  );
  DOC_PROPERTY_DEFINITIONS = config.docProps;
  DEFAULT_DOC_PROPS = Object.fromEntries(
    BUILT_IN_DOC_PROPERTIES.map((key) => [key, config.docProps[key].default]),
  ) as DefaultDocProps;
  INCLUDE_AUTHOR = config.includeAuthor;
  INCLUDE_WHERE_USED = config.includeWhereUsed;
  CUSTOM_DOC_PROPS = Object.fromEntries(
    Object.entries(config.docProps)
      .filter(([key]) => !BUILT_IN_DOC_PROPERTIES.some((name) => name === key))
      .map(([key, field]) => [key, field.default]),
  );
  CUSTOM_DOC_PROP_OPTIONS = Object.fromEntries(
    Object.entries(config.docProps).map(([key, field]) => [
      key,
      field.validValues.filter(
        (value): value is string => typeof value === "string",
      ),
    ]),
  );
}

/**
 * Reloads the document property constants by fetching the latest watcher configuration for the given resource.
 * @param resource The resource URI for which to reload the document property constants.
 * @environment Needs review. Observed imports: `.`.
 */
export function reloadDocumentPropertyConstants(resource?: vscode.Uri): void {
  setDocumentPropertyConstants(getWatcherConfig(resource));
}

/**
 * Reloads all relevant constants by fetching the latest watcher configuration for the given resource.
 * @param resource The resource URI for which to reload the constants.
 * @environment Needs review. Observed imports: `.`, `../fileSync/paths`.
 */
export function reloadConstants(resource?: vscode.Uri): void {
  const config = getWatcherConfig(resource);

  projectRoot = getAbsPath(config.projectRoot);
  docRoot = getAbsPath(projectRoot, config.docRoot);
  srcRoots = config.srcRoots.map((root) => getAbsPath(projectRoot, root));
  sourceRootNames = config.srcRoots;
  ROOT_FRAMEWORKS = config.rootFrameworks;
  FRAMEWORK_DEFINITIONS = config.frameworkDefinitions;

  SOURCE_LANGUAGE = config.sourceLanguage;
  SOURCE_LANGUAGES = new Set([config.sourceLanguage]);
  INCLUDE_NON_EXPORTED_FUNCTIONS = config.includeNonExportedFunctions;
  setSourceFileExtensions(config.sourceFileExtensions);
  IGNORE_FILE_EXTENSIONS = new Set(config.ignoreFileExtensions);
  IGNORED_FILES = new Set(config.ignoredFiles);
  IGNORED_DIRECTORIES = new Set(config.ignoredDirectories);
  templateRoot = getAbsPath(projectRoot, config.templateRoot);
  mdCheckboxString = config.mdCheckboxString;

  reloadComponentKinds();

  setDocumentPropertyConstants(config);

  HASH_ALGORITHM = config.hashAlgorithm;
  setSchedulerConstants(config);

  CELL_STYLE_LEFT = config.cellStyleLeft;
  CELL_STYLE_CENTER = config.cellStyleCenter;
  PROPS_TABLE_HEADER = config.propsTableHeader;
  DOC_BODY_MARKER = config.docBodyMarker;
  DOCUMENTATION_INDEX_MODE = config.indexMode;
}

/**
 * Updates the source file extensions and the pattern used to match watched files.
 * @param extensions The source file extensions to match.
 * @environment
 */
export function setSourceFileExtensions(extensions: string[]): void {
  SOURCE_FILE_EXTENSIONS = new Set(extensions);
  const watchedExtensions = extensions.map(escapeRegExp);
  WATCHED_FILE_PATTERN = watchedExtensions.length
    ? new RegExp(`(?:${watchedExtensions.join("|")})$`, "i")
    : /(?!)/;
}

/**
 * Sets the detected source configuration for the constants.
 * @param languages The detected source languages.
 * @param sourceFileExtensions The detected source file extensions.
 * @param ignoreFileExtensions The detected ignore file extensions.
 * @environment
 */
export function setDetectedSourceConfiguration(
  languages: SourceLanguage[],
  sourceFileExtensions: string[],
  ignoreFileExtensions: string[],
): void {
  SOURCE_LANGUAGE = languages.length === 1 ? languages[0] : "mixed";
  SOURCE_LANGUAGES = new Set(languages);
  setSourceFileExtensions(sourceFileExtensions);
  IGNORE_FILE_EXTENSIONS = new Set(ignoreFileExtensions);
}

/**
 * Initializes the constants for the given resource if they have not been initialized yet.
 * @param resource The resource URI for which to initialize the constants.
 * @environment
 */
export function initConstants(resource?: vscode.Uri): void {
  if (initialized) return;

  reloadConstants(resource);

  initialized = true;
}

let cachedSourceProjects: Project[] | undefined;

/**
 * Retrieves cached source projects or creates them for the current source roots.
 * @returns The project instances corresponding to the source roots, shared when roots use the same TypeScript configuration.
 * @environment Needs review. Observed imports: `ts-morph`, `../fileSync/fileSystem`.
 */
export function getSourceProjects(): Project[] {
  if (cachedSourceProjects) return cachedSourceProjects;

  const projectsByConfig = new Map<string, Project>();

  cachedSourceProjects = srcRoots.map((root) => {
    const tsConfigFilePath = resolveTsConfigPath(root);

    if (!tsConfigFilePath) {
      return new Project({ useInMemoryFileSystem: false });
    }

    // Share a single Project instance if multiple srcRoots resolve to the same tsconfig.json.
    let project = projectsByConfig.get(tsConfigFilePath);
    if (!project) {
      project = new Project({ tsConfigFilePath });
      projectsByConfig.set(tsConfigFilePath, project);
    }

    return project;
  });

  return cachedSourceProjects;
}

/**
 * Resets the cached source projects, forcing a re-evaluation on the next call to getSourceProjects.
 * @environment
 */
export function resetSourceProjects(): void {
  cachedSourceProjects = undefined;
}
