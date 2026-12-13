import * as vscode from "vscode";
import type { LanguageProfile, SourceLanguage, TableRow } from "../types";
import {
  DEFAULT_DOC_PROPERTY_DEFINITIONS,
  validateDocProperties,
} from "./docProperties";
import type { DocPropertyDefinition } from "./docProperties";
import {
  isInsideRoot,
  normalizeExtensions,
  SOURCE_DIRECTORY_NAMES,
} from "../fileSync/paths";
import path from "node:path";
import os from "node:os";
import { getSchedulerSetting } from "./schedulerDefaults";
import { getFrameworkDefinitions, getRootFrameworks } from "./frameworks";
import type { FrameworkDefinition } from "./frameworkRegistry";
import { getPackageSourceEntries, isSourceEntryRoot } from "./sourceEntries";

const DEFAULT_DOC_BODY_MARKER = "\n<!-- DOC-BODY -->\n";

const LANGUAGE_PROFILES: Record<SourceLanguage, LanguageProfile> = {
  typescript: {
    sourceFileExtensions: [".ts", ".tsx"],
    ignoreFileExtensions: [
      ".spec.ts",
      ".spec.tsx",
      ".test.ts",
      ".test.tsx",
      ".d.ts",
      ".config.ts",
      ".setup.ts",
    ],
  },
  javascript: {
    sourceFileExtensions: [".js", ".jsx"],
    ignoreFileExtensions: [
      ".spec.js",
      ".spec.jsx",
      ".test.js",
      ".test.jsx",
      ".config.js",
      ".setup.js",
    ],
  },
};

const SOURCE_EXTENSIONS = [
  ...new Set(
    Object.values(LANGUAGE_PROFILES).flatMap(
      (profile) => profile.sourceFileExtensions,
    ),
  ),
];
const SOURCE_EXTENSION_GLOB = SOURCE_EXTENSIONS.map((extension) =>
  extension.slice(1),
).join(",");

export interface WatcherConfig {
  projectRoot: string;
  docRoot: string;
  srcRoots: string[];
  sourceRootsConfigured: boolean;
  sourceLanguage: SourceLanguage;
  sourceLanguageConfigured: boolean;
  includeNonExportedFunctions: boolean;
  sourceFileExtensions: string[];
  ignoreFileExtensions: string[];
  ignoreFileExtensionsConfigured: boolean;
  ignoredFiles: string[];
  ignoredDirectories: string[];
  hashAlgorithm: string;
  maxReadAttempts: number;
  retryDelayMs: number;
  hashStreamChunkSize: number;
  renameMarkDurationMs: number;
  cellStyleLeft: string;
  cellStyleCenter: string;
  cellStyleRight: string;
  propsTableHeader: TableRow;
  docProps: Record<string, DocPropertyDefinition>;
  includeAuthor: boolean;
  includeWhereUsed: boolean;
  writeStabilityMs: number;
  writePollIntervalMs: number;
  templateRoot: string;
  mdCheckboxString: string;
  maxRetries: number;
  baseRetryDelayMs: number;
  cleanupDebounceMs: number;
  docBodyMarker: string;
  indexMode: "per-root" | "project";
  rootFrameworks: Record<string, string>;
  frameworkDefinitions: Record<string, FrameworkDefinition>;
}

export interface DetectedSourceConfiguration {
  languages: SourceLanguage[];
  sourceFileExtensions: string[];
  detectedSourceFileExtensions: string[];
  ignoreFileExtensions: string[];
}

/**
 * Retrieves the active workspace folder for the given resource, or the first workspace folder if no resource is provided.
 * @param resource The resource URI for which to retrieve the active workspace folder.
 * @returns The active workspace folder for the given resource, or the first workspace folder if no resource is provided, or undefined if no workspace folders are available.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function getActiveWorkspaceFolder(
  resource?: vscode.Uri,
): vscode.WorkspaceFolder | undefined {
  if (resource) {
    return vscode.workspace.getWorkspaceFolder(resource);
  }

  const activeDoc = vscode.window.activeTextEditor?.document.uri;
  if (activeDoc) {
    return vscode.workspace.getWorkspaceFolder(activeDoc);
  }

  return vscode.workspace.workspaceFolders?.[0];
}

/**
 * Requires an active workspace folder for the given resource, throwing an error if none is found.
 * @param errorMessage The error message to throw if no active workspace folder is found.
 * @param resource The resource URI for which to require an active workspace folder.
 * @returns The active workspace folder for the given resource.
 * @throws An error with the provided message if no active workspace folder is found.
 * @environment
 */
export function requireActiveWorkspaceFolder(
  errorMessage: string,
  resource?: vscode.Uri,
): vscode.WorkspaceFolder {
  const folder = getActiveWorkspaceFolder(resource);
  if (!folder) throw new Error(errorMessage);
  return folder;
}

/**
 * Retrieves the appropriate workspace configuration target based on the number of workspace folders.
 * @returns The appropriate workspace configuration target based on the number of workspace folders.
 * @environment Needs review. Observed imports: `vscode`.
 */
export function getWorkspaceConfigTarget(): vscode.ConfigurationTarget {
  return (vscode.workspace.workspaceFolders?.length ?? 0) > 1
    ? vscode.ConfigurationTarget.WorkspaceFolder
    : vscode.ConfigurationTarget.Workspace;
}

/**
 * Retrieves the name of the signed-in account, or falls back to the OS username if no account is signed in.
 * @returns The name of the signed-in account, or the OS username if no account is signed in.
 * @environment Needs review. Observed imports: `vscode`, `node:os`.
 */
export async function getSignedInAccountName(): Promise<string> {
  const providers = [
    { id: "github", scopes: ["read:user"] },
    { id: "microsoft", scopes: ["https://graph.microsoft.com/User.Read"] },
  ];

  for (const provider of providers) {
    try {
      const session = await vscode.authentication.getSession(
        provider.id,
        provider.scopes,
        { silent: true },
      );
      const accountName = session?.account.label.trim();
      if (accountName) return accountName;
    } catch {
      // Try the next provider, then fall back to the OS username.
    }
  }

  return os.userInfo().username;
}

/**
 * Retrieves the watcher configuration for the given resource.
 * @param resource The resource URI for which to retrieve the watcher configuration.
 * @returns The watcher configuration for the given resource.
 * @environment Needs review. Observed imports: `vscode`, `./docProperties`, `./frameworks`, `./sourceEntries`, `../fileSync/paths`, `node:path`, `./schedulerDefaults`.
 */
export function getWatcherConfig(resource?: vscode.Uri): WatcherConfig {
  const folder = requireActiveWorkspaceFolder(
    "Open a workspace folder to run the source documentation watcher.",
    resource,
  );

  const settings = vscode.workspace.getConfiguration(
    "source-doc-watcher",
    folder.uri,
  );

  const docProps = settings.get<Record<string, DocPropertyDefinition>>(
    "docProps",
    DEFAULT_DOC_PROPERTY_DEFINITIONS,
  );
  const docPropsError = validateDocProperties(docProps);
  if (docPropsError) throw new Error(docPropsError);
  const language = settings.get<SourceLanguage>("sourceLanguage", "typescript");
  const profile = LANGUAGE_PROFILES[language] ?? LANGUAGE_PROFILES.typescript;
  const sourceLanguageSetting =
    settings.inspect<SourceLanguage>("sourceLanguage");
  const ignoreFileExtensionsSetting = settings.inspect<string[]>(
    "ignoreFileExtensions",
  );
  const sourceRootsSetting = settings.inspect<string[]>("sourceRoots");
  const docBodyMarker = settings.get<string>(
    "docBodyMarker",
    DEFAULT_DOC_BODY_MARKER,
  );
  const indexMode = settings.get<unknown>("indexMode", "per-root");
  if (indexMode !== "per-root" && indexMode !== "project") {
    throw new Error(
      'Invalid documentation index mode. Choose "per-root" or "project".',
    );
  }
  const frameworkDefinitions = getFrameworkDefinitions(
    settings.get<unknown>("frameworkDefinitions", {}),
  );
  const rootFrameworks = getRootFrameworks(
    settings.get<unknown>("rootFrameworks", {}),
    frameworkDefinitions,
  );
  const configuredRoots = settings
    .get<string[]>("sourceRoots", [])
    .map((root) => root.trim())
    .filter(Boolean);
  const sourceRootsConfigured = [
    sourceRootsSetting?.globalValue,
    sourceRootsSetting?.workspaceValue,
    sourceRootsSetting?.workspaceFolderValue,
  ].some((value) => value !== undefined);
  const entryPoints =
    sourceRootsConfigured && !configuredRoots.length
      ? []
      : getPackageSourceEntries(folder.uri.fsPath, SOURCE_EXTENSIONS).filter(
          (entry) =>
            !configuredRoots.some((root) =>
              isInsideRoot(
                path.resolve(folder.uri.fsPath, root),
                path.resolve(folder.uri.fsPath, entry),
              ),
            ),
        );

  return {
    projectRoot: folder.uri.fsPath,
    docRoot: settings.get<string>("docRoot", "docs"),
    indexMode,
    srcRoots: [...configuredRoots, ...entryPoints],
    sourceRootsConfigured,

    sourceFileExtensions: normalizeExtensions(
      settings.get<string[]>(
        "sourceFileExtensions",
        profile.sourceFileExtensions,
      ),
    ),
    sourceLanguageConfigured: [
      sourceLanguageSetting?.globalValue,
      sourceLanguageSetting?.workspaceValue,
      sourceLanguageSetting?.workspaceFolderValue,
    ].some((value) => value !== undefined),
    ignoreFileExtensions: normalizeExtensions(
      settings.get<string[]>(
        "ignoreFileExtensions",
        profile.ignoreFileExtensions,
      ),
    ),
    ignoreFileExtensionsConfigured: [
      ignoreFileExtensionsSetting?.globalValue,
      ignoreFileExtensionsSetting?.workspaceValue,
      ignoreFileExtensionsSetting?.workspaceFolderValue,
    ].some((value) => value !== undefined),

    sourceLanguage: language,
    includeNonExportedFunctions: settings.get<boolean>(
      "includeNonExportedFunctions",
      false,
    ),
    ignoredFiles: settings.get<string[]>("ignoredFiles", [
      "types.ts",
      "legacy.tsx",
      "redirect.ts",
    ]),
    ignoredDirectories: settings.get<string[]>("ignoredDirectories", [
      "node_modules",
      "vendor",
      "generated",
      ".vscode",
      ".expo",
      "android",
      ".next",
      "public",
      "assets",
    ]),
    hashAlgorithm: settings.get<string>("hashAlgorithm", "sha256"),
    maxReadAttempts: settings.get<number>("maxReadAttempts", 5),
    retryDelayMs: getSchedulerSetting(settings, "retryDelayMs", 100),
    hashStreamChunkSize: getSchedulerSetting(
      settings,
      "hashStreamChunkSize",
      64 * 1024,
    ),
    renameMarkDurationMs: getSchedulerSetting(
      settings,
      "renameMarkDurationMs",
      1500,
    ),

    cellStyleLeft: settings.get<string>(
      "cellStyleLeft",
      "vertical-align: middle;",
    ),
    cellStyleCenter: settings.get<string>(
      "cellStyleCenter",
      "vertical-align: middle; text-align: center;",
    ),
    cellStyleRight: settings.get<string>(
      "cellStyleRight",
      "vertical-align: middle; text-align: right;",
    ),

    propsTableHeader: settings.get<TableRow>("propsTableHeader", {
      id: "header",
      header: true,
      content: [
        { id: "name", value: "Name", style: "vertical-align: middle;" },
        {
          id: "type",
          value: "Type",
          style: "vertical-align: middle; text-align: center;",
        },
        {
          id: "required",
          value: "Required",
          style: "vertical-align: middle; text-align: center;",
        },
        {
          id: "default",
          value: "Default",
          style: "vertical-align: middle; text-align: center;",
        },
        {
          id: "description",
          value: "Description",
          style: "vertical-align: middle;",
        },
      ],
    }),

    docProps,
    includeAuthor: settings.get<boolean>("includeAuthor", true),
    includeWhereUsed: settings.get<boolean>("includeWhereUsed", true),
    writeStabilityMs: getSchedulerSetting(settings, "writeStabilityMs", 500),
    writePollIntervalMs: getSchedulerSetting(
      settings,
      "writePollIntervalMs",
      100,
    ),
    templateRoot: settings.get<string>("templateRoot", "docs/templates"),
    mdCheckboxString: settings.get<string>("mdCheckboxString", "- [ ]"),
    maxRetries: settings.get<number>("maxRetries", 3),
    baseRetryDelayMs: getSchedulerSetting(settings, "baseRetryDelayMs", 200),
    cleanupDebounceMs: getSchedulerSetting(settings, "cleanupDebounceMs", 1000),
    docBodyMarker: docBodyMarker.trim()
      ? docBodyMarker
      : DEFAULT_DOC_BODY_MARKER,
    rootFrameworks,
    frameworkDefinitions,
  };
}

/**
 * Determines whether a given source file should be included based on the watcher configuration.
 * @param config The watcher configuration to use for filtering source files.
 * @returns A function that takes a file path and returns a boolean indicating whether the file should be included.
 * @environment Needs review. Observed imports: `node:path`.
 */
export function sourceFileFilter(
  config: Pick<
    WatcherConfig,
    | "projectRoot"
    | "ignoredDirectories"
    | "ignoredFiles"
    | "ignoreFileExtensions"
    | "ignoreFileExtensionsConfigured"
  >,
): (filePath: string) => boolean {
  const directories = new Set(config.ignoredDirectories);
  const files = new Set(config.ignoredFiles);
  const suffixes = [
    ...new Set(
      (
        config.ignoreFileExtensionsConfigured
          ? config.ignoreFileExtensions
          : Object.values(LANGUAGE_PROFILES).flatMap(
              (profile) => profile.ignoreFileExtensions,
            )
      ).map((extension) => extension.toLowerCase()),
    ),
  ];
  return (filePath) => {
    const segments = path
      .relative(config.projectRoot, filePath)
      .split(path.sep);
    const fileName = path.basename(filePath);
    return (
      !segments.some((segment) => directories.has(segment)) &&
      !files.has(fileName) &&
      !suffixes.some((suffix) => fileName.toLowerCase().endsWith(suffix))
    );
  };
}

/**
 * Detects the source configuration for the given resource.
 * @param resource The resource URI for which to detect the source configuration.
 * @returns A promise that resolves to the detected source configuration.
 * @environment Needs review. Observed imports: `node:path`, `vscode`, `./sourceEntries`.
 */
export async function detectSourceConfig(
  resource?: vscode.Uri,
): Promise<DetectedSourceConfiguration> {
  const config = getWatcherConfig(resource);
  const detectedLanguages = new Set<SourceLanguage>();
  const includeFile = sourceFileFilter(config);
  const projectRoot = config.projectRoot;
  const roots = config.srcRoots.map((root) => path.resolve(projectRoot, root));
  const languageByExtension = new Map<string, SourceLanguage>();
  for (const [language, profile] of Object.entries(LANGUAGE_PROFILES) as [SourceLanguage, LanguageProfile][])
    for (const extension of profile.sourceFileExtensions)
      languageByExtension.set(extension, language);
  const files = await Promise.all(
    roots.map((root) =>
      vscode.workspace.findFiles(
        new vscode.RelativePattern(
          vscode.Uri.file(isSourceEntryRoot(root) ? path.dirname(root) : root),
          isSourceEntryRoot(root)
            ? path.basename(root)
            : `**/*.{${SOURCE_EXTENSION_GLOB}}`,
        ),
      ),
    ),
  );

  for (const file of files.flat()) {
    if (!includeFile(file.fsPath)) continue;
    const extension = path.extname(file.fsPath).toLowerCase();

    const detectedLanguage = languageByExtension.get(extension);
    if (detectedLanguage) {
      detectedLanguages.add(detectedLanguage);
    }
  }

  const languages = config.sourceLanguageConfigured
    ? [config.sourceLanguage]
    : detectedLanguages.size
      ? [...detectedLanguages]
      : [config.sourceLanguage];
  const detectedSourceFileExtensions = [
    ...new Set(
      [...detectedLanguages].flatMap(
        (language) => LANGUAGE_PROFILES[language].sourceFileExtensions,
      ),
    ),
  ];
  const fallbackLanguages = detectedLanguages.size
    ? [...detectedLanguages]
    : languages;
  const sourceFileExtensions = [
    ...new Set([
      ...config.sourceFileExtensions,
      ...fallbackLanguages.flatMap(
        (language) => LANGUAGE_PROFILES[language].sourceFileExtensions,
      ),
    ]),
  ];
  const ignoreFileExtensions = config.ignoreFileExtensionsConfigured
    ? config.ignoreFileExtensions
    : [
        ...new Set(
          languages.flatMap(
            (language) => LANGUAGE_PROFILES[language].ignoreFileExtensions,
          ),
        ),
      ];

  return {
    languages,
    sourceFileExtensions,
    detectedSourceFileExtensions,
    ignoreFileExtensions,
  };
}

/**
 * Persists the detected source file extensions to the workspace configuration.
 * @param extensions The array of detected source file extensions to persist.
 * @param resource The resource URI for which to persist the detected source extensions.
 * @returns A promise that resolves to the merged array of source file extensions after persistence.
 * @environment Needs review. Observed imports: `vscode`, `../fileSync/paths`.
 */
export async function persistDetectedSourceExtensions(
  extensions: string[],
  resource?: vscode.Uri,
): Promise<string[]> {
  const folder = requireActiveWorkspaceFolder(
    "Open a workspace folder to update detected source extensions.",
    resource,
  );

  const settings = vscode.workspace.getConfiguration(
    "source-doc-watcher",
    folder.uri,
  );
  const currentExtensions = normalizeExtensions(
    settings.get<string[]>("sourceFileExtensions", []),
  );
  const mergedExtensions = [...new Set([...currentExtensions, ...extensions])];

  if (
    mergedExtensions.length !== currentExtensions.length ||
    mergedExtensions.some(
      (extension, index) => extension !== currentExtensions[index],
    )
  ) {
    await settings.update(
      "sourceFileExtensions",
      mergedExtensions,
      getWorkspaceConfigTarget(),
    );
  }

  return mergedExtensions;
}

/**
 * Detects the source roots for the given resource.
 * @param resource The resource URI for which to detect the source roots.
 * @returns A promise that resolves to an array of detected source root directories relative to the project root.
 * @environment Needs review. Observed imports: `vscode`, `node:path`, `../fileSync/paths`.
 */
export async function detectSourceRoots(
  resource?: vscode.Uri,
): Promise<string[]> {
  const folder = requireActiveWorkspaceFolder(
    "Open a workspace folder to detect source directories.",
    resource,
  );

  const config = getWatcherConfig(resource);
  const includeFile = sourceFileFilter(config);
  const files = await vscode.workspace.findFiles(
    new vscode.RelativePattern(folder, `**/*.{${SOURCE_EXTENSION_GLOB}}`),
  );
  const docRoot = path.resolve(config.projectRoot, config.docRoot);
  const candidates = new Set<string>();

  for (const file of files) {
    if (isInsideRoot(docRoot, file.fsPath) || !includeFile(file.fsPath))
      continue;

    let directory = path.dirname(file.fsPath);
    while (
      directory !== config.projectRoot &&
      isInsideRoot(config.projectRoot, directory)
    ) {
      if (SOURCE_DIRECTORY_NAMES.has(path.basename(directory).toLowerCase())) {
        candidates.add(path.relative(config.projectRoot, directory));
      }
      directory = path.dirname(directory);
    }
  }

  const roots: string[] = [];
  const sortedCandidates = [...candidates].sort(
    (a, b) => a.split(path.sep).length - b.split(path.sep).length,
  );

  for (const candidate of sortedCandidates) {
    const absoluteCandidate = path.resolve(config.projectRoot, candidate);
    if (
      roots.some((root) =>
        isInsideRoot(path.resolve(config.projectRoot, root), absoluteCandidate),
      )
    ) {
      continue;
    }
    roots.push(candidate.split(path.sep).join("/"));
  }

  return roots.sort();
}

/**
 * Initializes the source roots for the given resource.
 * @param resource The resource URI for which to initialize the source roots.
 * @returns A promise that resolves to the array of initialized source root directories.
 * @environment
 */
export async function initializeSourceRoots(
  resource?: vscode.Uri,
): Promise<string[]> {
  const config = getWatcherConfig(resource);
  if (config.sourceRootsConfigured) return config.srcRoots;

  const detectedRoots = await detectSourceRoots(resource);
  if (detectedRoots.length) {
    await updateSourceRoots(detectedRoots, resource);
  }
  return detectedRoots;
}

/**
 * Rescans and updates the source roots for the given resource.
 * @param resource The resource URI for which to rescan the source roots.
 * @returns A promise that resolves to the array of updated source root directories.
 * @environment
 */
export async function rescanSourceRoots(
  resource?: vscode.Uri,
): Promise<string[]> {
  const detectedRoots = await detectSourceRoots(resource);
  if (detectedRoots.length) {
    await updateSourceRoots(detectedRoots, resource);
  }
  return detectedRoots;
}

/**
 * Updates the source roots for the given resource.
 * @param roots The array of source root directories to set.
 * @param resource The resource URI for which to update the source roots.
 * @returns A promise that resolves when the source roots have been updated.
 * @environment Needs review. Observed imports: `vscode`.
 */
export async function updateSourceRoots(
  roots: string[],
  resource?: vscode.Uri,
): Promise<void> {
  const folder = requireActiveWorkspaceFolder(
    "Open a workspace folder to update tracked source directories.",
    resource,
  );

  await vscode.workspace
    .getConfiguration("source-doc-watcher", folder.uri)
    .update("sourceRoots", roots, getWorkspaceConfigTarget());
}
