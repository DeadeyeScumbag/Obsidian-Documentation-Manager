import { existsSync, readdirSync } from "node:fs";
import { Project, TypeFormatFlags } from "ts-morph";
import type {
  BidirectionalIndex,
  DocProps,
  FileMap,
  TableRow,
  TimerMap,
  TimerReturn,
} from "./watcher.types";

import { getWatcherConfig } from "./config";
import { getAbsPath, getBaseName, joinPath } from "@Paths";

export let projectRoot!: string;
export let docDir!: string;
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
export let DEFAULT_DOC_PROPS!: DocProps;

export const MISSING_PATH_CODES = new Set(["ENOENT", "ENOTDIR"]);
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
export const renamedDirTimers = new Map<string, TimerReturn>();
export const deleteTimers: TimerMap = new Map();
export const knownHashes: FileMap = new Map();
export const knownFiles: FileMap = new Map();
export const directImportsByFile = new Map<string, Set<string>>();
export const FRONT_MATTER_REGEX = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---/;

export let DOC_BODY_MARKER!: string;
export let MAX_RETRIES!: number;
export let BASE_RETRY_DELAY_MS!: number;
export let CLEANUP_DEBOUNCE_MS!: number;

export const fileIdIndex: BidirectionalIndex = {
  forward: knownFiles,
  reverse: new Map(),
};

export const fileHashIndex: BidirectionalIndex = {
  forward: knownHashes,
  reverse: new Map(),
};

export let sourceProjects!: Project[];

export const TYPE_FORMAT_FLAGS =
  TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

let initialized = false;

export function refreshComponentKinds(): void {
  try {
    COMPONENT_KINDS = new Set(
      readdirSync(templateRoot, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
        .map(({ name }) => getBaseName(name, ".md")),
    );
  } catch {
    COMPONENT_KINDS = new Set();
  }
}

export function reloadConstants(): void {
  const config = getWatcherConfig();

  projectRoot = getAbsPath(config.projectRoot);
  docDir = config.docDir;
  docRoot = getAbsPath(projectRoot, docDir);
  srcRoots = config.srcRoots.map((root) => getAbsPath(projectRoot, root));

  SOURCE_LANGUAGE = config.sourceLanguage;
  SOURCE_FILE_EXTENSIONS = new Set(config.sourceFileExtensions);
  IGNORE_FILE_EXTENSIONS = new Set(config.ignoreFileExtensions);
  IGNORED_FILES = new Set(config.ignoredFiles);
  IGNORED_DIRECTORIES = new Set(config.ignoredDirectories);
  templateRoot = getAbsPath(projectRoot, config.templateRoot);
  mdCheckboxString = config.mdCheckboxString;

  refreshComponentKinds();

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

function resolveTsConfigPath(root: string): string | undefined {
  const rootTsConfig = joinPath(root, "tsconfig.json");
  if (existsSync(rootTsConfig)) return rootTsConfig;

  const workspaceTsConfig = joinPath(projectRoot, "tsconfig.json");
  if (existsSync(workspaceTsConfig)) return workspaceTsConfig;

  return undefined;
}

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
