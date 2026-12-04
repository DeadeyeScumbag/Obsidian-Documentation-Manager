import type { DefaultDocProps, TableRow } from "@Types";
import * as vscode from "vscode";
import { getWatcherConfig } from "@Config";
import { getAbsPath } from "@Paths";
import { refreshComponentKinds, resolveTsConfigPath } from "@FileSystem";
import { Project } from "ts-morph";

export let projectRoot!: string;
export let docVault!: string;
export let docRoot!: string;
export let srcRoots!: string[];

export let SOURCE_LANGUAGE!: string;
export let SOURCE_FILE_EXTENSIONS!: Set<string>;
export let IGNORE_FILE_EXTENSIONS!: Set<string>;
export let IGNORED_FILES!: Set<string>;
export let IGNORED_DIRECTORIES!: Set<string>;
export let templateRoot!: string;
export let mdCheckboxString!: string;

export let COMPONENT_KINDS!: Set<string>;

export let HASH_ALGORITHM!: string;
export let MAX_READ_ATTEMPTS!: number;
export let RETRY_DELAY_MS!: number;
export let RENAME_MARK_DURATION_MS!: number;

export let CELL_STYLE_LEFT!: string;
export let CELL_STYLE_CENTER!: string;
export let PROPS_TABLE_HEADER!: TableRow;
export let DEFAULT_DOC_PROPS!: DefaultDocProps;
export let INCLUDE_WHERE_USED!: boolean;
export let CUSTOM_DOC_PROPS!: Record<string, string>;
export let CUSTOM_DOC_PROP_OPTIONS!: Record<string, string[]>;

export const TASK_CHECKBOX_REGEX = /^\s*[-*+]\s+\[([ x])\](?:\s|$)/i;
export const MISSING_PATH_CODES = new Set(["ENOENT", "ENOTDIR"]);
export const codeLensChangeEmitter = new vscode.EventEmitter<void>();
export let WRITE_STABILITY_MS!: number;
export let WRITE_POLL_INTERVAL_MS!: number;
export let DOC_STATUSES!: Set<string>;
export let PLATFORMS!: Set<string>;
export let DEFAULT_COMPONENT_TYPE!: string;
export let ROOT_PLATFORMS!: Map<string, string>;

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export let WATCHED_FILE_PATTERN!: RegExp;

export const recentlyRenamedDirs = new Set<string>();
export const directImportsByFile = new Map<string, Set<string>>();
export const FRONT_MATTER_REGEX = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---/;

export let DOC_BODY_MARKER!: string;
export let MAX_RETRIES!: number;
export let BASE_RETRY_DELAY_MS!: number;
export let CLEANUP_DEBOUNCE_MS!: number;

export let sourceProjects!: Project[];

let initialized = false;

export function reloadConstants(): void {
  const config = getWatcherConfig();

  projectRoot = getAbsPath(config.projectRoot);
  docVault = config.docRoot;
  docRoot = getAbsPath(projectRoot, config.docRoot);
  srcRoots = config.srcRoots.map((root) => getAbsPath(projectRoot, root));

  SOURCE_LANGUAGE = config.sourceLanguage;
  SOURCE_FILE_EXTENSIONS = new Set(config.sourceFileExtensions);
  IGNORE_FILE_EXTENSIONS = new Set(config.ignoreFileExtensions);
  IGNORED_FILES = new Set(config.ignoredFiles);
  IGNORED_DIRECTORIES = new Set(config.ignoredDirectories);
  templateRoot = getAbsPath(projectRoot, config.templateRoot);
  mdCheckboxString = config.mdCheckboxString;

  COMPONENT_KINDS = refreshComponentKinds();

  DOC_STATUSES = new Set(config.docStatuses);
  PLATFORMS = new Set(config.platforms);
  ROOT_PLATFORMS = new Map(Object.entries(config.rootPlatforms));
  DEFAULT_COMPONENT_TYPE = config.defaultComponentType;

  HASH_ALGORITHM = config.hashAlgorithm;
  MAX_READ_ATTEMPTS = config.maxReadAttempts;
  RETRY_DELAY_MS = config.retryDelayMs;
  RENAME_MARK_DURATION_MS = config.renameMarkDurationMs;

  CELL_STYLE_LEFT = config.cellStyleLeft;
  CELL_STYLE_CENTER = config.cellStyleCenter;
  PROPS_TABLE_HEADER = config.propsTableHeader;
  DEFAULT_DOC_PROPS = config.defaultDocProps;
  INCLUDE_WHERE_USED = config.includeWhereUsed;
  CUSTOM_DOC_PROPS = config.customDocProps;
  CUSTOM_DOC_PROP_OPTIONS = config.customDocPropOptions;

  WRITE_STABILITY_MS = config.writeStabilityMs;
  WRITE_POLL_INTERVAL_MS = config.writePollIntervalMs;

  WATCHED_FILE_PATTERN = new RegExp(
    `(?:${config.sourceFileExtensions.map(escapeRegExp).join("|")})$`,
    "i",
  );

  DOC_BODY_MARKER = config.docBodyMarker;
  MAX_RETRIES = config.maxRetries;
  BASE_RETRY_DELAY_MS = config.baseRetryDelayMs;
  CLEANUP_DEBOUNCE_MS = config.cleanupDebounceMs;
}

export function initConstants(): void {
  if (initialized) return;

  reloadConstants();

  initialized = true;
}

let cachedSourceProjects: Project[] | undefined;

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

export function resetSourceProjects(): void {
  cachedSourceProjects = undefined;
}
