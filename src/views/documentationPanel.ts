import * as vscode from "vscode";
import path from "node:path";
import { isSourceEntryRoot } from "../config/sourceEntries";
import { getErrorMessage } from "../errorMessage";
import { isRecord } from "../isRecord";
import fs from "node:fs/promises";
import YAML from "yaml";
import { initializeDashboardWebview } from "./dashboardProvider";
import { applyPendingTask } from "./taskChanges";
import { matchesDocumentPair } from "./documentPair";
import {
  getActiveDocumentIdentity,
  getActiveDocumentPair,
  getDashboardDocumentPair,
  isDocumentEditorActive,
  isMarkdownWebviewPreviewActive,
  openInObsidian,
  resolveDocumentPair,
  saveTask,
} from "./documentActions";
import { onDidChangeEditorDocument } from "../fileSync/editorDocumentContext";
import { parseConfigurationGroups } from "./settingSchema";
import type { ConfigurationGroup } from "./settingSchema";
import {
  browseSettingDirectory,
  getDetectedRootFrameworks,
  getSettingsState,
  saveConfigurationSetting,
} from "./dashboardSettings";
import {
  COMPONENT_KINDS,
  CUSTOM_DOC_PROPS,
  DOC_PROPERTY_DEFINITIONS,
  docRoot,
  FRONT_MATTER_REGEX,
  getSignedInAccountName,
  projectRoot,
  srcRoots,
} from "../config";
import { updateFile } from "../fileSync/fileSystem";
import {
  getCustomDocDefaults,
  getDefaultComponentType,
  updateComponentTemplate,
} from "../fileSync/markdown";
import { inferComponentType } from "../fileSync/tsParsing/componentInference";
import { guardDocumentation } from "../fileSync/markdown/documentGuard";
import { YAML_HEADER_OPTIONS } from "../fileSync/markdown/blocks/yamlHeader";
import {
  findVaultRoot,
  prepareObsidianLinkUpdates,
  type ObsidianLinkUpdate,
} from "../fileSync/markdown/obsidianLinkUpdates";
import {
  getBaseName,
  getExt,
  getRelPath,
  isInsideRoot,
  joinPath,
} from "../fileSync/paths";
import {
  getCurrentFileEvent,
  getPendingFileEvents,
  hasActiveFileEvents,
  markInternalWrite,
  onDidChangeFileEvents,
} from "../fileSync/scheduling";
import {
  getSourceWatcherStatus,
  setSourceWatcherPaused,
  getDocumentationWatcherStatus,
  onDidChangeDocumentationWatcherStatus,
  setDocumentationWatcherPaused,
} from "../fileSync/fileWatchers";
import {
  getDocumentationRootForSourceFile,
  countCompletionStats,
  getCompletionTasks,
  RootCompletionCache,
} from "../editorFeatures";
import type { CompletionTask } from "../editorFeatures/helpers";
import {
  isDocPropertyValue,
  HIDDEN_DOC_PROPERTIES,
  isReservedDocPropertyName,
  isUntypedDocPropertyValue,
  getDocPropertyOptions,
  validateDocPropertyDefinition,
} from "../config/docProperties";
import type {
  DocPropertyDefinition,
  DocPropertyScalar,
  DocPropertyType,
  DocPropertyValue,
} from "../config/docProperties";
import {
  readDocumentPropertyDefinitions,
  removeDocumentPropertyDefinition,
  writeDocumentPropertyDefinition,
} from "./documentPropertyMetadata";
import {
  syncAllDocumentation,
  syncFileDocumentation,
} from "../commands/docSync";
import {
  auditCurrentDocument,
  ProjectHealthCache,
} from "../commands/documentationHealth";
import { DocumentationLinkCache } from "../fileSync/markdown/documentationHealth";
import type {
  DocumentationHealthReport,
  MarkdownFileContent,
  ProjectHealthReport,
} from "../fileSync/markdown/documentationHealth";
import { isMissingFileError } from "../fileSync/errorHandling";
import { getFrameworkManifestPaths } from "../config/frameworks";
import { prepareHealthFinding } from "./healthFindingEditor";
import { saveHealthIssueEdit } from "./healthIssueEdits";
import { createMissingHealthDocument } from "./createMissingHealthDocument";
import { openHealthIssueEditorPanel } from "./healthIssueEditorPanel";
import { getDocumentBackup } from "../fileSync/markdown/documentBackups";
import { restoreDocument } from "./restoreDocument";
import { BugDashboardCache } from "./bugDashboard";
import type { BugDashboardReport } from "./bugDashboard";
import { GITHUB_BUG_CACHE_DURATION_MS, onDidChangeGitHubBugIssues, refreshGitHubBugIssues } from "../fileSync/markdown/githubBugIssues";

const READ_ONLY_PROPERTIES = new Set(["Author"]);
const EDITOR_TRANSITION_DELAY_MS = 150;

export interface PanelProperty {
  key: string;
  value: DocPropertyValue;
  options: DocPropertyScalar[];
  type?: DocPropertyType;
  invalidValue?: boolean;
  readOnly?: boolean;
  documentOnly?: boolean;
}

export interface PanelState {
  watcher: ReturnType<typeof getSourceWatcherStatus>;
  documentationWatcher: ReturnType<typeof getDocumentationWatcherStatus>;
  pendingFiles: string[];
  currentFile?: string;
  settingGroups: PanelSettingGroup[];
  componentKinds: string[];
  detectedRootFrameworks?: Record<string, { frameworks?: string[]; error?: string }>;
  propertiesFile?: string;
  properties?: PanelProperty[];
  propertiesError?: string;
  propertiesLoading?: boolean;
  previewReadOnly?: boolean;
  readOnlyNotice?: string;
  completionStats?: { checked: number; total: number; percent: number };
  completionTasks?: CompletionTask[];
  documentName?: string;
  documentationRoot?: string;
  documentationRootName?: string;
  rootCompletionStats?: { checked: number; total: number; percent: number };
  rootCompletionError?: string;
  rootCompletionLoading?: boolean;
  hasSyncedMarkdown?: boolean;
  hasDocumentBackup?: boolean;
  currentUser?: string;
  componentSuggestion?: string;
  documentHealth?: DocumentationHealthReport;
  documentHealthRevision?: number;
  documentHealthError?: string;
  projectHealth?: ProjectHealthReport;
  projectHealthError?: string;
  projectHealthLoading?: boolean;
  projectHealthRevision?: number;
  bugs?: BugDashboardReport;
  bugsLoading?: boolean;
  bugsRevision?: number;
}

type CachedPropertiesState = Pick<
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
>;

interface DocumentationHealthIndex {
  root: string;
  vaultRoot: string;
  revision: number;
  files: MarkdownFileContent[];
  paths: string[];
}

interface DocumentationHealthCache {
  key: string;
  report: DocumentationHealthReport;
}

interface PanelSessionState {
  editorVersion: number;
  saveQueue: Promise<void>;
  settingsTab: boolean;
  cachedPropertiesState: CachedPropertiesState;
  activeDocumentationRoot?: string;
  projectHealth?: ProjectHealthReport;
  projectHealthRevision: number;
  projectHealthReportRevision?: number;
  documentHealthRevision: number;
  healthEditGeneration: number;
  webviewReady: boolean;
  bugs?: BugDashboardReport;
  bugsRevision: number;
}

interface WebviewMessageContext {
  view: vscode.WebviewView;
  extensionUri: vscode.Uri;
  getHealthEditor: () => vscode.WebviewPanel | undefined;
  setHealthEditor: (panel: vscode.WebviewPanel | undefined) => void;
  state: PanelSessionState;
  tabQueue: Promise<void>;
  configurationGroups: ConfigurationGroup[];
  storage?: vscode.Memento;
  profile: (phase: string) => void;
  publish: () => void;
  update: (refreshProperties?: boolean) => void;
  setDashboardTab: (active: boolean) => void;
  getAccountName: () => Promise<string>;
  postErrorResult: (
    type: string,
    error: unknown,
    details?: Record<string, unknown>,
  ) => PromiseLike<boolean>;
  refreshRoot: (target?: string) => void;
  auditHealthFinding: (source: string, markdown: string, content: string | undefined) => Promise<DocumentationHealthReport>;
  refreshHealthFinding: (sourcePath: string, filePath: string) => void;
  refreshBugs: (force?: boolean) => void;
}

export type WatcherTarget = "source" | "documentation";

export interface PanelSettingField {
  key: string;
  label: string;
  type: string;
  description: string;
  value: unknown;
  enum?: unknown[];
  minimum?: number;
  maximum?: number;
  sliderMaximum?: number;
  minLength?: number;
  itemType?: string;
  valueType?: string;
  valueItemType?: string;
  isDirectory?: boolean;
}

export interface PanelSettingGroup {
  title: string;
  settings: PanelSettingField[];
}

export class DocumentationPanelProvider implements vscode.WebviewViewProvider {
  private readonly configurationGroups: ConfigurationGroup[];
  private readonly pendingSaveQueues = new Set<() => Promise<void>>();
  private healthEditor?: vscode.WebviewPanel;

  constructor(
    contributedConfiguration: unknown,
    private readonly extensionUri: vscode.Uri,
    private readonly profile: (phase: string) => void = () => undefined,
    private readonly storage?: vscode.Memento,
    private readonly extensionVersion = "",
  ) {
    this.configurationGroups = parseConfigurationGroups(
      contributedConfiguration,
    );
  }

  /**
   * Waits for pending dashboard save queues to flush.
   * @returns A promise that resolves after pending saves complete.
   * @environment
   */
  async waitForPendingSaves(): Promise<void> {
    await Promise.all([...this.pendingSaveQueues].map((flush) => flush()));
  }

  /**
   * Initializes and attaches a dashboard webview.
   * @param view The webview view to resolve.
   * @param _context The VS Code webview resolution context.
   * @environment Needs review. Observed imports: `./dashboardProvider`.
   */
  resolveWebviewView(
    view: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
  ): void {
    initializeDashboardWebview(view, this.extensionUri);
    this.attachWebviewView(view, false);
  }

  /**
   * Connects dashboard state and event handlers to a webview.
   * @param view The webview view to attach.
   * @param initiallyReady Whether the webview has already reported readiness.
   * @environment Needs review. Observed imports: `vscode`, `../errorMessage`, `../editorFeatures`, `../fileSync/markdown/documentationHealth`, `../commands/documentationHealth`, `../config`, `node:fs/promises`, `../fileSync/markdown/obsidianLinkUpdates`, `../fileSync/fileWatchers`, `../fileSync/paths`, `../fileSync/markdown`, `../config/frameworks`, `../fileSync/errorHandling`, `../fileSync/scheduling`, `./dashboardSettings`, `../config/sourceEntries`, `node:path`.
   */
  attachWebviewView(view: vscode.WebviewView, initiallyReady: boolean): void {
    let isUpdating = false;
    const sessionState: PanelSessionState = {
      editorVersion: 0,
      saveQueue: Promise.resolve(),
      settingsTab: false,
      cachedPropertiesState: {},
      projectHealthRevision: 0,
      documentHealthRevision: 0,
      healthEditGeneration: 0,
      webviewReady: initiallyReady,
      bugsRevision: 0,
    };
    let delayedEditorVersion: number | undefined;
    let editorTransitionTimer: ReturnType<typeof setTimeout> | undefined;
    let refreshRequested = false;
    let forceRefreshRequested = false;
    let propertiesFingerprint: string | undefined;
    let disposed = false;
    let tabQueue: Promise<void> = Promise.resolve();
    const setDashboardTab = (active: boolean) => {
      const saves = sessionState.saveQueue;
      tabQueue = tabQueue
        .catch((error: unknown) => {
          console.error("Retrying dashboard tab update after failure:", error);
        })
        .then(() =>
          saves.catch((error: unknown) => {
            console.error("Failed to finish a pending dashboard save:", error);
            void vscode.window.showErrorMessage(
              `Failed to finish a pending dashboard save: ${getErrorMessage(error)}`,
            );
          }),
        )
        .then(() =>
          vscode.commands.executeCommand(
            "source-doc-watcher.dashboardTabChanged",
            active,
          ),
        )
        .then(() => undefined);
      void tabQueue.catch((error: unknown) => {
        console.error(
          "Failed to apply pending document property changes:",
          error,
        );
        void vscode.window.showErrorMessage(
          `Failed to apply pending document property changes: ${getErrorMessage(error)}`,
        );
      });
    };
    const flushPendingSaves = async () => {
      setDashboardTab(false);
      await tabQueue;
    };
    this.pendingSaveQueues.add(flushPendingSaves);
    const viewSubscriptions: vscode.Disposable[] = [];
    let rootWatcher: vscode.FileSystemWatcher | undefined;
    let watchedDocRoot: string | undefined;
    let watchedHealthRoot: string | undefined;
    let rootCache: RootCompletionCache | undefined;
    let rootRetryCache: RootCompletionCache | undefined;
    let rootQueue = Promise.resolve();
    let cachedRootStats: PanelState["rootCompletionStats"];
    let rootCompletionError: string | undefined;
    let propertiesLoading = true;
    let detectedRootFrameworks: PanelState["detectedRootFrameworks"];
    let activeDocumentIdentity = getActiveDocumentIdentity();
    let profiledFirstState = false;
    let profiledProperties = false;
    let profiledRoot = false;
    let accountName: Promise<string> | undefined;
    let healthIndexRevision = 0;
    let healthIndex: DocumentationHealthIndex | undefined;
    let healthCache: DocumentationHealthCache | undefined;
    const documentLinkCache = new DocumentationLinkCache();
    const projectHealthCache = new ProjectHealthCache(
      this.storage,
      this.extensionVersion,
    );
    let projectHealthError: string | undefined;
    let projectHealthLoading = false;
    let projectHealthTimer: ReturnType<typeof setTimeout> | undefined;
    let projectHealthAbort: AbortController | undefined;
    let projectHealthPending = false;
    let syncPropertiesRefreshPending = false;
    let sourceWatchers: vscode.FileSystemWatcher[] = [];
    let watchedSourceRoots: string | undefined;
    const bugCache = new BugDashboardCache(this.storage);
    let bugsLoading = false;
    let bugsPending = false;
    let forceBugs = false;
    let bugsTimer: ReturnType<typeof setTimeout> | undefined;
    let bugQueue: Promise<void> = Promise.resolve();
    const postErrorResult = (
      type: string,
      error: unknown,
      details: Record<string, unknown> = {},
    ) =>
      view.webview.postMessage({
        type,
        ...details,
        success: false,
        error: getErrorMessage(error),
      });
    const getAccountName = () => {
      if (!accountName) {
        const request = getSignedInAccountName().catch((error: unknown) => {
          if (accountName === request) accountName = undefined;
          throw error;
        });
        accountName = request;
      }
      return accountName;
    };
    const invalidateHealthIndex = () => {
      healthIndexRevision++;
      healthIndex = undefined;
      healthCache = undefined;
    };
    const getDocumentHealth = async (
      sourcePath: string,
      markdownPath: string,
      markdown: string | undefined,
    ): Promise<DocumentationHealthReport> => {
      const revision = healthIndexRevision;
      const sourceStat = await fs.stat(sourcePath);
      const markdownStat =
        markdown === undefined ? undefined : await fs.stat(markdownPath);
      const key = JSON.stringify([
        sourcePath,
        sourceStat.mtimeMs,
        sourceStat.size,
        markdownPath,
        markdownStat?.mtimeMs,
        markdownStat?.size,
        revision,
      ]);
      if (healthCache?.key === key) return healthCache.report;

      let index = healthIndex;
      if (!index || index.root !== docRoot || index.revision !== revision) {
        const vaultRoot = (await findVaultRoot(markdownPath)) ?? docRoot;
        const files = await vscode.workspace.findFiles(
          new vscode.RelativePattern(vscode.Uri.file(vaultRoot), "**/*"),
        );
        index = {
          root: docRoot,
          vaultRoot,
          revision,
          files: await Promise.all(
            files
              .filter((file) => file.fsPath.toLowerCase().endsWith(".md"))
              .map(async (file) => ({
                path: file.fsPath,
                content: await fs.readFile(file.fsPath, "utf8"),
              })),
          ),
          paths: files.map((file) => file.fsPath),
        };
        if (revision === healthIndexRevision) healthIndex = index;
      }

      const report = auditCurrentDocument(
        sourcePath,
        markdownPath,
        markdown,
        docRoot,
        index.files,
        index.paths,
        index.vaultRoot,
        undefined,
        documentLinkCache,
      );
      if (revision === healthIndexRevision) healthCache = { key, report };
      return report;
    };
    const getPropertiesFingerprint = async (
      state: CachedPropertiesState,
    ): Promise<string | undefined> => {
      if (!state.propertiesFile) return undefined;
      const pair = await getDashboardDocumentPair();
      if (!pair) return undefined;
      const { sourcePath, markdownPath } = pair;
      const component = state.properties?.find(
        (property) => property.key === "componentType",
      )?.value;
      const sourceRoot = [...(srcRoots ?? [])]
        .filter((root) => isInsideRoot(root, sourcePath))
        .sort((first, second) => second.length - first.length)[0];
      const manifests =
        this.storage &&
        sourceRoot &&
        typeof component === "string" &&
        (component === "generic" ||
          component === "general" ||
          component === getDefaultComponentType(sourcePath))
          ? getFrameworkManifestPaths(projectRoot, [sourceRoot])
          : [];
      const files = [
        ...new Set([sourcePath, markdownPath, ...manifests]),
      ];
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
        projectRoot,
        docRoot,
        srcRoots,
        [...COMPONENT_KINDS].sort(),
        healthIndexRevision,
        versions,
      ]);
    };
    const publish = () => {
      if (disposed || !sessionState.webviewReady) return;
      const state: PanelState = {
        watcher: getSourceWatcherStatus(),
        documentationWatcher: getDocumentationWatcherStatus(),
        pendingFiles: getPendingFileEvents(),
        currentFile: getCurrentFileEvent(),
        ...getSettingsState(this.configurationGroups),
        detectedRootFrameworks,
        ...sessionState.cachedPropertiesState,
        documentationRoot: sessionState.activeDocumentationRoot
          ? getRelPath(projectRoot, sessionState.activeDocumentationRoot)
          : undefined,
        documentationRootName: sessionState.activeDocumentationRoot
          ? getBaseName(sessionState.activeDocumentationRoot)
          : undefined,
        propertiesLoading,
        previewReadOnly: isMarkdownWebviewPreviewActive() || isDocumentEditorActive(),
        readOnlyNotice: isDocumentEditorActive()
          ? "Document actions are disabled while the issue or collision editor is active."
          : undefined,
        rootCompletionStats: cachedRootStats,
        rootCompletionError,
        rootCompletionLoading:
          !!sessionState.activeDocumentationRoot &&
          !cachedRootStats &&
          !rootCompletionError,
        projectHealth: sessionState.projectHealth,
        projectHealthError,
        projectHealthLoading,
        projectHealthRevision: sessionState.projectHealthReportRevision,
        documentHealthRevision: sessionState.documentHealthRevision,
        bugs: sessionState.bugs,
        bugsLoading,
        bugsRevision: sessionState.bugsRevision,
      };
      void view.webview.postMessage({ type: "state", state }).then(
        (delivered) => {
          if (delivered && !profiledFirstState) {
            profiledFirstState = true;
            this.profile("dashboard first state delivered");
          }
        },
        (error: unknown) => {
          console.error("Failed to refresh documentation panel:", error);
        },
      );
    };
    const refreshBugs = (force = false) => {
      forceBugs ||= force;
      bugsPending = true;
      bugsLoading = true;
      const revision = ++sessionState.bugsRevision;
      if (bugsTimer) clearTimeout(bugsTimer);
      bugsTimer = undefined;
      if (!hasActiveFileEvents()) {
        bugsTimer = setTimeout(() => {
          bugsTimer = undefined;
          if (hasActiveFileEvents()) return;
          const root = projectRoot;
          const roots = [...srcRoots];
          const documentationRoot = docRoot;
          bugsPending = false;
          bugQueue = bugQueue.then(async () => {
            if (disposed || root !== projectRoot || revision !== sessionState.bugsRevision) return;
            const force = forceBugs;
            forceBugs = false;
            try {
              if (force) await refreshGitHubBugIssues(false);
              const label = vscode.workspace.getConfiguration("source-doc-watcher", vscode.Uri.file(root))
                .get<string>("githubBugLabel", "bug");
              const report = await bugCache.refresh(root, roots, documentationRoot, label, force);
              if (disposed || root !== projectRoot || revision !== sessionState.bugsRevision) return;
              sessionState.bugs = report;
              bugsLoading = false;
              publish();
            } catch (error) {
              if (disposed || revision !== sessionState.bugsRevision) return;
              console.error("Failed to refresh dashboard bugs:", error);
              sessionState.bugs = {
                bugs: sessionState.bugs?.bugs ?? [], label: sessionState.bugs?.label ?? "",
                stale: true, error: getErrorMessage(error),
              };
              bugsLoading = false;
              publish();
            }
          });
        }, EDITOR_TRANSITION_DELAY_MS);
      }
      publish();
    };
    const refreshProjectHealth = () => {
      const revision = ++sessionState.projectHealthRevision;
      projectHealthError = undefined;
      projectHealthLoading = true;
      projectHealthAbort?.abort();
      if (projectHealthTimer) clearTimeout(projectHealthTimer);
      projectHealthTimer = undefined;
      projectHealthPending = true;
      if (hasActiveFileEvents()) {
        publish();
        return;
      }
      projectHealthTimer = setTimeout(() => {
        projectHealthTimer = undefined;
        if (hasActiveFileEvents()) return;
        projectHealthPending = false;
        const controller = new AbortController();
        projectHealthAbort = controller;
        void projectHealthCache.audit(controller.signal).then(
          (report) => {
            if (disposed || revision !== sessionState.projectHealthRevision)
              return;
            sessionState.projectHealth = report;
            sessionState.projectHealthReportRevision = revision;
            projectHealthLoading = false;
            update();
          },
          (error: unknown) => {
            if (disposed || revision !== sessionState.projectHealthRevision)
              return;
            console.error(
              "Failed to audit project documentation health:",
              error,
            );
            projectHealthError = getErrorMessage(error);
            projectHealthLoading = false;
            publish();
          },
        );
      }, EDITOR_TRANSITION_DELAY_MS);
      publish();
    };
    const refreshRoot = (target?: string) => {
      const cache = rootCache;
      if (!cache) return;
      rootQueue = rootQueue.then(async () => {
        if (disposed || cache !== rootCache) return;
        try {
          const stats = target
            ? await cache.refresh(target)
            : await cache.load();
          if (disposed || cache !== rootCache) return;
          cachedRootStats = stats;
          rootCompletionError = undefined;
          if (!profiledRoot) {
            profiledRoot = true;
            this.profile("dashboard root completion ready");
          }
        } catch (error) {
          if (disposed || cache !== rootCache) return;
          cachedRootStats = undefined;
          rootCompletionError = getErrorMessage(error);
        }
        publish();
      });
    };
    const invalidateRoot = (
      uri: vscode.Uri,
      refreshProperties = true,
      linksChanged = true,
    ) => {
      invalidateHealthIndex();
      projectHealthCache.invalidateSource(uri.fsPath);
      if (linksChanged) projectHealthCache.invalidateLinks(uri.fsPath);
      refreshProjectHealth();
      refreshBugs();
      if (
        refreshProperties &&
        sessionState.cachedPropertiesState.propertiesFile
      ) {
        if (hasActiveFileEvents()) syncPropertiesRefreshPending = true;
        else update(true);
      }
      if (
        sessionState.activeDocumentationRoot &&
        (isInsideRoot(sessionState.activeDocumentationRoot, uri.fsPath) ||
          isInsideRoot(uri.fsPath, sessionState.activeDocumentationRoot))
      ) {
        refreshRoot(uri.fsPath);
      }
    };
    const update = (refreshProperties = false, reuseProperties = false) => {
      refreshRequested ||= refreshProperties;
      if (refreshProperties && !reuseProperties) {
        forceRefreshRequested = true;
        propertiesFingerprint = undefined;
      }
      if (isUpdating || disposed) return;
      isUpdating = true;
      void (async () => {
        try {
          do {
            const refresh = refreshRequested;
            const forceRefresh = forceRefreshRequested;
            refreshRequested = false;
            forceRefreshRequested = false;
            if (refresh && isMarkdownWebviewPreviewActive()) {
              propertiesLoading = false;
            } else if (refresh) {
              const version = sessionState.editorVersion;
              const before = forceRefresh
                ? undefined
                : await getPropertiesFingerprint(
                    sessionState.cachedPropertiesState,
                  );
              const nextPropertiesState =
                before && before === propertiesFingerprint
                  ? sessionState.cachedPropertiesState
                  : await getActivePropertiesState(
                      getAccountName,
                      this.storage,
                      getDocumentHealth,
                    );
              if (version !== sessionState.editorVersion) {
                refreshRequested = true;
                forceRefreshRequested = true;
                continue;
              }
              if (
                before &&
                before !== propertiesFingerprint &&
                !nextPropertiesState.propertiesError &&
                !nextPropertiesState.documentHealthError
              ) {
                const after =
                  await getPropertiesFingerprint(nextPropertiesState);
                if (version !== sessionState.editorVersion) {
                  refreshRequested = true;
                  forceRefreshRequested = true;
                  continue;
                }
                if (before === after && !forceRefreshRequested)
                  propertiesFingerprint = before;
              }
              if (
                sessionState.cachedPropertiesState.documentationRoot &&
                !nextPropertiesState.documentationRoot &&
                delayedEditorVersion !== version
              ) {
                if (!editorTransitionTimer) {
                  editorTransitionTimer = setTimeout(() => {
                    editorTransitionTimer = undefined;
                    delayedEditorVersion = version;
                    update(true);
                  }, EDITOR_TRANSITION_DELAY_MS);
                }
                continue;
              }
              if (editorTransitionTimer) {
                clearTimeout(editorTransitionTimer);
                editorTransitionTimer = undefined;
              }
              if (nextPropertiesState.documentationRoot) {
                delayedEditorVersion = undefined;
              }
              if (sessionState.cachedPropertiesState.documentHealth !== nextPropertiesState.documentHealth)
                sessionState.documentHealthRevision++;
              sessionState.cachedPropertiesState = nextPropertiesState;
              propertiesLoading = false;
              if (!profiledProperties) {
                profiledProperties = true;
                this.profile("dashboard properties ready");
              }
            }
            if (disposed) return;
            const root = sessionState.cachedPropertiesState.documentationRoot
              ? joinPath(
                  projectRoot,
                  sessionState.cachedPropertiesState.documentationRoot,
                )
              : docRoot;
            if (
              root !== sessionState.activeDocumentationRoot ||
              docRoot !== watchedDocRoot
            ) {
              sessionState.activeDocumentationRoot = root;
              cachedRootStats = undefined;
              rootCompletionError = undefined;
              rootCache = root ? new RootCompletionCache(root) : undefined;
              rootQueue = Promise.resolve();
              refreshRoot();
            }
            const healthRoot =
              projectHealthCache.vaultRoot ??
              (docRoot === watchedDocRoot ? watchedHealthRoot : undefined) ??
              healthIndex?.vaultRoot ??
              docRoot;
            if (
              docRoot !== watchedDocRoot ||
              healthRoot !== watchedHealthRoot
            ) {
              rootWatcher?.dispose();
              watchedDocRoot = docRoot;
              watchedHealthRoot = healthRoot;
              rootWatcher = vscode.workspace.createFileSystemWatcher(
                new vscode.RelativePattern(healthRoot, "**/*"),
              );
              rootWatcher.onDidCreate((uri) => invalidateRoot(uri));
              rootWatcher.onDidChange((uri) =>
                invalidateRoot(
                  uri,
                  true,
                  uri.fsPath.toLowerCase().endsWith(".md"),
                ),
              );
              rootWatcher.onDidDelete((uri) => invalidateRoot(uri));
              if (projectHealthCache.vaultRoot) {
                projectHealthCache.invalidateLinks(healthRoot);
                refreshProjectHealth();
              }
            }
            const sourceRootsKey = JSON.stringify([
              projectRoot,
              docRoot,
              srcRoots,
            ]);
            if (sourceRootsKey !== watchedSourceRoots) {
              sessionState.bugs = undefined;
              watchedSourceRoots = sourceRootsKey;
              projectHealthCache.clear();
              for (const watcher of sourceWatchers) watcher.dispose();
              sourceWatchers = (srcRoots ?? []).map((root) => {
                const watcher = vscode.workspace.createFileSystemWatcher(
                  new vscode.RelativePattern(
                    isSourceEntryRoot(root) ? path.dirname(root) : root,
                    isSourceEntryRoot(root) ? path.basename(root) : "**/*",
                  ),
                );
                const invalidateSource = (uri: vscode.Uri) => {
                  projectHealthCache.invalidateSource(uri.fsPath);
                  refreshProjectHealth();
                  refreshBugs();
                  const active = vscode.window.activeTextEditor?.document;
                  if (
                    active?.uri.scheme === "file" &&
                    isInsideRoot(uri.fsPath, active.uri.fsPath)
                  ) {
                    update(true);
                  }
                };
                watcher.onDidCreate(invalidateSource);
                watcher.onDidChange(invalidateSource);
                watcher.onDidDelete(invalidateSource);
                return watcher;
              });
              refreshProjectHealth();
              refreshBugs();
            }
            if (sessionState.settingsTab && view.visible) {
              try {
                detectedRootFrameworks = await getDetectedRootFrameworks();
              } catch (error) {
                console.error("Failed to detect root frameworks:", error);
                detectedRootFrameworks = {
                  "": { error: getErrorMessage(error) },
                };
              }
            }
            publish();
          } while (refreshRequested && !disposed);
        } catch (error) {
          console.error("Failed to refresh documentation panel:", error);
          propertiesLoading = false;
          if (!isMarkdownWebviewPreviewActive()) {
            sessionState.cachedPropertiesState = {
              propertiesError: getErrorMessage(error),
            };
          }
          publish();
        } finally {
          isUpdating = false;
          if (refreshRequested && !disposed) update();
        }
      })();
    };

    const interval = setInterval(() => {
      if (!view.visible) return;
      if (sessionState.bugs?.checkedAt !== undefined && !sessionState.bugs.stale &&
          Date.now() - sessionState.bugs.checkedAt >= GITHUB_BUG_CACHE_DURATION_MS) {
        sessionState.bugs = { ...sessionState.bugs, stale: true };
        publish();
      }
      if (rootCompletionError && rootCache && rootRetryCache !== rootCache) {
        const cache = rootCache;
        rootRetryCache = cache;
        refreshRoot();
        void rootQueue.then(() => {
          if (rootRetryCache === cache) rootRetryCache = undefined;
        });
      }
      if (!syncPropertiesRefreshPending || !hasActiveFileEvents()) {
        update(true, true);
      }
    }, 1000);
    const stopSyncUpdates = onDidChangeFileEvents(() => {
      if (hasActiveFileEvents()) {
        if (bugsLoading && !bugsPending) {
          sessionState.bugsRevision++;
          bugsPending = true;
        }
        if (bugsTimer) {
          clearTimeout(bugsTimer);
          bugsTimer = undefined;
        }
        if (projectHealthLoading && !projectHealthPending) {
          sessionState.projectHealthRevision++;
          projectHealthAbort?.abort();
          projectHealthPending = true;
        }
        if (projectHealthTimer) {
          clearTimeout(projectHealthTimer);
          projectHealthTimer = undefined;
        }
      } else {
        if (bugsPending) refreshBugs();
        if (projectHealthPending) refreshProjectHealth();
        if (syncPropertiesRefreshPending) {
          syncPropertiesRefreshPending = false;
          update(true);
        }
      }
      if (!view.visible) return;
      const state = {
        pendingFiles: getPendingFileEvents(),
        currentFile: getCurrentFileEvent(),
      };
      void (async () => {
        try {
          await view.webview.postMessage({ type: "syncState", state });
        } catch (error) {
          console.error("Failed to refresh sync status:", error);
        }
      })();
    });
    const stopDocumentationWatcherUpdates = onDidChangeDocumentationWatcherStatus((watcher) => {
      if (!view.visible || !sessionState.webviewReady || disposed) return;
      void Promise.resolve(view.webview.postMessage({
        type: "documentationWatcherStatus",
        watcher,
      })).then((delivered) => {
        if (!delivered) console.error("Failed to deliver documentation watcher status.");
      }, (error: unknown) => {
        console.error("Failed to refresh documentation watcher status:", error);
      });
    });
    const refreshActiveDocument = () => {
      activeDocumentIdentity = getActiveDocumentIdentity();
      sessionState.editorVersion++;
      if (editorTransitionTimer) {
        clearTimeout(editorTransitionTimer);
        editorTransitionTimer = undefined;
      }
      update(true);
    };
    const refreshActiveTab = () => {
      if (getActiveDocumentIdentity() !== activeDocumentIdentity)
        refreshActiveDocument();
    };
    viewSubscriptions.push(
      new vscode.Disposable(() => clearInterval(interval)),
      new vscode.Disposable(() => {
        if (editorTransitionTimer) clearTimeout(editorTransitionTimer);
      }),
      new vscode.Disposable(() => {
        disposed = true;
      }),
      new vscode.Disposable(stopSyncUpdates),
      new vscode.Disposable(stopDocumentationWatcherUpdates),
      onDidChangeGitHubBugIssues((root) => {
        if (!disposed && root === projectRoot && !bugsLoading) refreshBugs();
      }),
      new vscode.Disposable(onDidChangeEditorDocument(refreshActiveDocument)),
      new vscode.Disposable(() => rootWatcher?.dispose()),
      new vscode.Disposable(() => {
        if (projectHealthTimer) clearTimeout(projectHealthTimer);
        projectHealthAbort?.abort();
        if (bugsTimer) clearTimeout(bugsTimer);
        for (const watcher of sourceWatchers) watcher.dispose();
      }),
      view.onDidChangeVisibility(() => {
        setDashboardTab(view.visible && sessionState.settingsTab);
        update(true);
      }),
      vscode.window.onDidChangeActiveTextEditor(refreshActiveDocument),
      vscode.window.tabGroups.onDidChangeTabs(refreshActiveTab),
      vscode.window.tabGroups.onDidChangeTabGroups(refreshActiveTab),
      vscode.workspace.onDidSaveTextDocument((document) => {
        if (
          document.uri.scheme === "file" &&
          document.uri.fsPath.toLowerCase().endsWith(".md")
        ) {
          invalidateRoot(document.uri, false);
        } else if (
          document.uri.scheme === "file" &&
          (srcRoots ?? []).some((root) =>
            isInsideRoot(root, document.uri.fsPath),
          )
        ) {
          projectHealthCache.invalidateSource(document.uri.fsPath);
          refreshProjectHealth();
          refreshBugs();
        }
        if (hasActiveFileEvents()) syncPropertiesRefreshPending = true;
        else update(true);
      }),
      vscode.authentication.onDidChangeSessions(() => {
        accountName = undefined;
        update(true);
      }),
      vscode.workspace.onDidChangeConfiguration((event) => {
        if (event.affectsConfiguration("source-doc-watcher")) {
          invalidateHealthIndex();
          projectHealthCache.clear();
          refreshProjectHealth();
          refreshBugs();
          update(true);
        } else if (event.affectsConfiguration("workbench.editorAssociations")) {
          update(true);
        }
      }),
      view.webview.onDidReceiveMessage((message: unknown) =>
        handleWebviewMessage(message, {
          view,
          extensionUri: this.extensionUri,
          getHealthEditor: () => this.healthEditor,
          setHealthEditor: (panel) => { this.healthEditor = panel; },
          state: sessionState,
          tabQueue,
          configurationGroups: this.configurationGroups,
          storage: this.storage,
          profile: this.profile,
          publish,
          update,
          setDashboardTab,
          getAccountName,
          postErrorResult,
          refreshRoot,
          refreshBugs,
          auditHealthFinding: (source, markdown, content) => {
            invalidateHealthIndex();
            return getDocumentHealth(source, markdown, content);
          },
          refreshHealthFinding: (sourcePath, filePath) => {
            if (disposed) return;
            invalidateHealthIndex();
            projectHealthCache.invalidateSource(sourcePath);
            projectHealthCache.invalidateLinks(filePath);
            refreshProjectHealth();
            update(true);
          },
        }),
      ),
    );
    view.onDidDispose(() => {
      sessionState.healthEditGeneration++;
      vscode.Disposable.from(...viewSubscriptions).dispose();
      void flushPendingSaves().then(
        () => this.pendingSaveQueues.delete(flushPendingSaves),
        (error: unknown) => {
          this.pendingSaveQueues.delete(flushPendingSaves);
          console.error("Failed to finish pending dashboard changes:", error);
        },
      );
    });

    if (sessionState.webviewReady) publish();
    update(true);
  }
}

/**
 * Dispatches a validated dashboard webview message to its handler.
 * @param message The message received from the webview.
 * @param context The dashboard session and callbacks.
 */
function handleWebviewMessage(
  message: unknown,
  context: WebviewMessageContext,
): void {
  const {
    view,
    extensionUri,
    getHealthEditor,
    setHealthEditor,
    state,
    tabQueue,
    configurationGroups,
    storage,
    profile,
    publish,
    update,
    setDashboardTab,
    getAccountName,
    postErrorResult,
    refreshRoot,
    auditHealthFinding,
    refreshHealthFinding,
    refreshBugs,
  } = context;

  if (
    !message ||
    typeof message !== "object" ||
    !("type" in message) ||
    typeof message.type !== "string"
  ) {
    return;
  }

  if (message.type === "ready") {
    state.webviewReady = true;
    profile("dashboard webview ready");
    publish();
    return;
  }

  if (message.type === "setDashboardTab") {
    if (!("settings" in message) || typeof message.settings !== "boolean")
      return;
    state.settingsTab = message.settings;
    setDashboardTab(view.visible && state.settingsTab);
    if (state.settingsTab) update();
    return;
  }

  if (message.type === "syncAll") {
    state.saveQueue = state.saveQueue
      .then(async () => {
        const count = await syncAllDocumentation(true);
        await view.webview.postMessage({
          type: "syncAllResult",
          success: true,
          count,
        });
      })
      .catch(async (error: unknown) => {
        console.error("Failed to queue full documentation sync:", error);
        await postErrorResult("syncAllResult", error);
      });
    return;
  }

  if (message.type === "refreshBugs") {
    refreshBugs(true);
    return;
  }

  if (message.type === "openBug") {
    if (!("index" in message) || typeof message.index !== "number" || !Number.isInteger(message.index) ||
        !("location" in message) || typeof message.location !== "number" || !Number.isInteger(message.location) ||
        !("target" in message) || (message.target !== "source" && message.target !== "documentation" && message.target !== "github"))
      return;
    const bug = "revision" in message && message.revision === state.bugsRevision
      ? state.bugs?.bugs[message.index] : undefined;
    const location = bug?.locations[message.location];
    const target = message.target;
    void (async () => {
      try {
        if (!bug) throw new Error("This bug is no longer available. Refresh the dashboard and try again.");
        if (target === "github") {
          if (!bug.issueUrl || !(await vscode.env.openExternal(vscode.Uri.parse(bug.issueUrl))))
            throw new Error("The GitHub issue could not be opened.");
        } else {
          const file = target === "source" ? location?.sourcePath : location?.documentationPath;
          const root = target === "source" ? projectRoot : docRoot;
          if (!file || !isInsideRoot(root, file)) throw new Error("The bug location is no longer available.");
          const document = await vscode.workspace.openTextDocument(vscode.Uri.file(file));
          const line = target === "source" ? location?.sourceLine : location?.documentationLine;
          const position = new vscode.Position(Math.max(0, Math.min(line ?? 0, document.lineCount - 1)), 0);
          await vscode.window.showTextDocument(document, { selection: new vscode.Range(position, position) });
        }
        await view.webview.postMessage({ type: "openResult", success: true });
      } catch (error) {
        console.error("Failed to open dashboard bug:", error);
        await postErrorResult("openResult", error);
      }
    })();
    return;
  }

  if (message.type === "reanalyzeSchedulerDefaults") {
    void (async () => {
      try {
        const success = await vscode.commands.executeCommand<boolean>(
          "source-doc-watcher.reanalyzeSchedulerDefaults",
        );
        await view.webview.postMessage({
          type: "schedulerAnalysisResult",
          success: success === true,
        });
      } catch (error) {
        console.error("Failed to run scheduler analysis:", error);
        await postErrorResult("schedulerAnalysisResult", error);
      }
    })().catch((error: unknown) => {
      console.error("Failed to send scheduler analysis result:", error);
    });
    return;
  }

  if (message.type === "setWatcherPaused") {
    if (
      !("paused" in message) ||
      typeof message.paused !== "boolean" ||
      !("target" in message) ||
      (message.target !== "source" && message.target !== "documentation")
    )
      return;
    const paused = message.paused;
    const target = message.target;
    const setPaused =
      target === "source"
        ? setSourceWatcherPaused
        : setDocumentationWatcherPaused;
    const getStatus =
      target === "source"
        ? getSourceWatcherStatus
        : getDocumentationWatcherStatus;
    void (async () => {
      try {
        await setPaused(paused);
        await view.webview.postMessage({
          type: "watcherControlResult",
          target,
          success: true,
          watcher: getStatus(),
        });
      } catch (error) {
        console.error(`Failed to control ${target} watcher:`, error);
        await postErrorResult("watcherControlResult", error, {
          target,
          watcher: getStatus(),
        });
      }
    })().catch((error: unknown) => {
      console.error(`Failed to send ${target} watcher control result:`, error);
    });
    return;
  }

  if (message.type === "saveSetting") {
    if (
      !("key" in message) ||
      typeof message.key !== "string" ||
      !("value" in message)
    ) {
      return;
    }

    const key = message.key;
    const value = message.value;
    const pendingTab = tabQueue;
    state.saveQueue = state.saveQueue
      .then(() => pendingTab)
      .then(() => saveConfigurationSetting(configurationGroups, key, value))
      .then(async () => {
        await view.webview.postMessage({
          type: "settingSaveResult",
          key,
          success: true,
        });
        if (state.webviewReady) publish();
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("settingSaveResult", error, { key });
        update(true);
      });
    return;
  }

  if (message.type === "browseSettingDirectory") {
    if (!("key" in message) || typeof message.key !== "string") {
      return;
    }

    const key = message.key;
    const index = "index" in message ? message.index : undefined;
    let expectedRoot: string | undefined;
    if (index !== undefined) {
      if (
        typeof index !== "number" ||
        !Number.isInteger(index) ||
        !("expectedRoot" in message) ||
        typeof message.expectedRoot !== "string"
      ) {
        return;
      }
      expectedRoot = message.expectedRoot;
    } else if ("expectedRoot" in message) {
      return;
    }
    state.saveQueue = state.saveQueue
      .then(() =>
        browseSettingDirectory(configurationGroups, key, index, expectedRoot),
      )
      .then(async (result) => {
        await view.webview.postMessage({
          type: "directoryBrowseResult",
          key,
          success: true,
          ...result,
        });
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("directoryBrowseResult", error, { key });
        update(true);
      });
    return;
  }

  if (message.type === "openHealthFinding") {
    if (
      !("index" in message) || typeof message.index !== "number" ||
      !Number.isInteger(message.index) || message.index < 0 ||
      !("requestId" in message) || typeof message.requestId !== "number" ||
      !Number.isSafeInteger(message.requestId) || message.requestId < 1
    ) return;
    const requestId = message.requestId;
    const existingEditor = getHealthEditor();
    if (existingEditor) {
      existingEditor.reveal();
      void view.webview.postMessage({ type: "healthFindingOpenResult", requestId, success: true });
      return;
    }
    if (!("revision" in message) || message.revision !== state.documentHealthRevision) {
      void postErrorResult("healthFindingOpenResult", new Error("The health report changed. Refresh and try again."), { requestId });
      update(true);
      return;
    }
    const generation = ++state.healthEditGeneration;
    const report = state.cachedPropertiesState.documentHealth;
    const finding = report?.findings[message.index];
    const markdownPath = state.cachedPropertiesState.propertiesFile;
    state.saveQueue = state.saveQueue.then(async () => {
      try {
        if (!finding || !markdownPath)
          throw new Error("The health finding is no longer available. Refresh the dashboard.");
        if (finding.target.kind === "document") {
          if (finding.target.markdownPath !== markdownPath)
            throw new Error("The documentation path changed. Refresh the health report.");
          const created = await createMissingHealthDocument(finding.filePath, markdownPath, () => {
            if (
              generation !== state.healthEditGeneration ||
              state.cachedPropertiesState.documentHealth !== report ||
              state.cachedPropertiesState.propertiesFile !== markdownPath
            )
              throw new Error("The health report changed. Refresh and try again.");
          });
          refreshHealthFinding(finding.filePath, markdownPath);
          refreshRoot(markdownPath);
          if (generation === state.healthEditGeneration)
            await view.webview.postMessage({ type: "healthFindingOpenResult", requestId, success: true, completed: true, created });
          return;
        }
        const prepared = await prepareHealthFinding(finding, markdownPath, auditHealthFinding);
        if (generation !== state.healthEditGeneration) return;
        if (state.cachedPropertiesState.documentHealth !== report ||
          state.cachedPropertiesState.propertiesFile !== markdownPath)
          throw new Error("The health report changed. Refresh and try again.");
        const openEditor = getHealthEditor();
        if (openEditor) {
          openEditor.reveal();
          await view.webview.postMessage({ type: "healthFindingOpenResult", requestId, success: true });
          return;
        }
        const panel = openHealthIssueEditorPanel(
          extensionUri,
          prepared,
          (content, editor) => {
            const save = state.saveQueue.then(async () => {
              const resolvePair = async () => {
                if (getHealthEditor() !== editor || !editor.active)
                  throw new Error("The issue editor is no longer active. Return to it and try again.");
                const pair = await resolveDocumentPair(prepared.session.target.document);
                if (getHealthEditor() !== editor || !editor.active)
                  throw new Error("The issue editor is no longer active. Return to it and try again.");
                return pair;
              };
              await saveHealthIssueEdit(prepared.session, prepared.formatReplacement(content), resolvePair);
              refreshHealthFinding(prepared.session.pair.sourcePath, prepared.session.target.document.uri.fsPath);
            });
            state.saveQueue = save.then(() => undefined, () => undefined);
            return save;
          },
          () => {
            if (getHealthEditor() === panel) setHealthEditor(undefined);
          },
        );
        setHealthEditor(panel);
        await view.webview.postMessage({
          type: "healthFindingOpenResult", requestId, success: true,
        });
      } catch (error) {
        if (generation !== state.healthEditGeneration) return;
        console.error("Failed to prepare health issue edit:", error);
        await postErrorResult("healthFindingOpenResult", error, { requestId });
        update(true);
      }
    }).catch((error: unknown) => {
      console.error("Failed to send health issue edit result:", error);
    });
    return;
  }

  if (message.type === "openProjectHealthFile") {
    if (
      !("index" in message) ||
      typeof message.index !== "number" ||
      !Number.isInteger(message.index) ||
      message.index < 0
    )
      return;
    let finding: { filePath: string; line: number } | undefined;
    if (
      "revision" in message &&
      message.revision === state.projectHealthRevision &&
      message.revision === state.projectHealthReportRevision
    ) {
      const file = state.projectHealth?.files[message.index];
      if (file)
        finding = file.sourceFilePath
          ? { filePath: file.sourceFilePath, line: 0 }
          : file;
    }

    const selectedFinding = finding;
    void (async () => {
      try {
        if (!selectedFinding) {
          void vscode.window.showWarningMessage(
            "The health finding is no longer available. Refresh the dashboard and try again.",
          );
          return;
        }
        const document = await vscode.workspace.openTextDocument(
          vscode.Uri.file(selectedFinding.filePath),
        );
        const line = Math.min(selectedFinding.line, document.lineCount - 1);
        const position = new vscode.Position(Math.max(0, line), 0);
        await vscode.window.showTextDocument(document, {
          selection: new vscode.Range(position, position),
        });
      } catch (error) {
        console.error("Failed to open documentation health finding:", error);
        void vscode.window.showErrorMessage(
          `Failed to open health finding: ${getErrorMessage(error)}`,
        );
      }
    })();
    return;
  }

  if (!("filePath" in message) || typeof message.filePath !== "string") {
    return;
  }

  if (message.type === "openInObsidian") {
    void openInObsidian(message.filePath)
      .then(() =>
        view.webview.postMessage({ type: "openResult", success: true }),
      )
      .catch((error: unknown) => postErrorResult("openResult", error));
    return;
  }

  if (message.type === "syncDocument") {
    const filePath = message.filePath;
    state.saveQueue = state.saveQueue
      .then(async () => {
        const pair = await getActiveDocumentPair();
        if (!pair || pair.markdownPath !== filePath)
          throw new Error("The active file changed. Refresh the panel.");
        const activeDocument = vscode.window.activeTextEditor?.document;
        const source =
          activeDocument?.uri.fsPath === pair.sourcePath
            ? activeDocument
            : await vscode.workspace.openTextDocument(
                vscode.Uri.file(pair.sourcePath),
              );
        const currentPair = await getActiveDocumentPair();
        if (!matchesDocumentPair(currentPair, pair.sourcePath, filePath))
          throw new Error("The active file changed. Refresh the panel.");
        await syncFileDocumentation(source);
        await view.webview.postMessage({
          type: "syncDocumentResult",
          filePath,
          success: true,
        });
      })
      .catch(async (error: unknown) => {
        console.error("Failed to queue document sync:", error);
        await postErrorResult("syncDocumentResult", error, { filePath });
      });
    return;
  }

  if (message.type === "restoreDocument") {
    const filePath = message.filePath;
    state.saveQueue = state.saveQueue
      .then(async () => {
        if (!storage) throw new Error("Document backup storage is unavailable.");
        const pair = await restoreDocument(filePath, storage);
        if (pair) {
          refreshHealthFinding(pair.sourcePath, filePath);
          refreshRoot(filePath);
          update(true);
        }
        await view.webview.postMessage({
          type: "restoreDocumentResult",
          filePath,
          success: true,
          cancelled: !pair,
        });
      })
      .catch(async (error: unknown) => {
        console.error("Failed to restore document:", error);
        await postErrorResult("restoreDocumentResult", error, { filePath });
      });
    return;
  }

  if (
    message.type === "componentSuggestion" &&
    "suggestion" in message &&
    typeof message.suggestion === "string" &&
    "accept" in message &&
    typeof message.accept === "boolean"
  ) {
    const filePath = message.filePath;
    const suggestion = message.suggestion;
    const accept = message.accept;
    state.saveQueue = state.saveQueue
      .then(async () => {
        if (!storage)
          throw new Error("Component suggestion storage is unavailable.");
        const pair = await getActiveDocumentPair();
        if (!pair || pair.markdownPath !== filePath)
          throw new Error("The active file changed.");
        const current = await getActivePropertiesState(getAccountName, storage);
        if (current.componentSuggestion !== suggestion)
          throw new Error(
            "The component suggestion changed. Refresh the panel.",
          );
        const currentPair = await getActiveDocumentPair();
        if (!matchesDocumentPair(currentPair, pair.sourcePath, filePath))
          throw new Error("The active file changed.");
        const cancelled = accept
          ? await saveProperties(filePath, { componentType: suggestion })
          : undefined;
        if (!accept)
          await storage.update(
            `componentSuggestion:${pair.sourcePath}`,
            suggestion,
          );
        update(true);
        await view.webview.postMessage({
          type: "componentSuggestionResult",
          filePath,
          success: true,
          cancelled: cancelled !== undefined,
        });
      })
      .catch(async (error: unknown) => {
        await postErrorResult("componentSuggestionResult", error, { filePath });
      });
    return;
  }

  if (message.type === "saveTask") {
    if (
      !("line" in message) ||
      typeof message.line !== "number" ||
      !Number.isInteger(message.line) ||
      message.line < 0 ||
      !("source" in message) ||
      typeof message.source !== "string" ||
      !("checked" in message) ||
      typeof message.checked !== "boolean"
    )
      return;
    const filePath = message.filePath;
    const line = message.line;
    const source = message.source;
    const checked = message.checked;
    state.saveQueue = state.saveQueue
      .then(() => saveTask(filePath, line, source, checked))
      .then(async () => {
        state.editorVersion++;
        const task = state.cachedPropertiesState.completionTasks?.find(
          (item) => item.line === line && item.source === source,
        );
        if (task) {
          state.cachedPropertiesState = applyPendingTask(
            state.cachedPropertiesState,
            { filePath, task, checked },
          );
        }
        update(true);
        if (
          state.activeDocumentationRoot &&
          isInsideRoot(state.activeDocumentationRoot, filePath)
        ) {
          refreshRoot(filePath);
        }
        await view.webview.postMessage({
          type: "taskSaveResult",
          filePath,
          line,
          success: true,
        });
      })
      .catch(async (error: unknown) => {
        update(true);
        await postErrorResult("taskSaveResult", error, { filePath, line });
      });
    return;
  }

  if (
    message.type === "addProperty" &&
    "name" in message &&
    typeof message.name === "string" &&
    "field" in message &&
    isDocPropertyDefinition(message.name, message.field) &&
    "requestId" in message &&
    typeof message.requestId === "number" &&
    Number.isInteger(message.requestId)
  ) {
    const filePath = message.filePath;
    const name = message.name;
    const field = message.field;
    const requestId = message.requestId;
    state.saveQueue = state.saveQueue
      .then(() =>
        saveProperties(filePath, { [name]: field.default }, { name, field }),
      )
      .then(async () => {
        await view.webview.postMessage({
          type: "addPropertyResult",
          filePath,
          requestId,
          success: true,
        });
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("addPropertyResult", error, {
          filePath,
          requestId,
        });
      });
    return;
  }

  if (
    message.type === "removeProperty" &&
    "name" in message &&
    typeof message.name === "string" &&
    "requestId" in message &&
    typeof message.requestId === "number" &&
    Number.isInteger(message.requestId)
  ) {
    const { filePath, name, requestId } = message;
    state.saveQueue = state.saveQueue
      .then(() => saveProperties(filePath, {}, undefined, name))
      .then(async () => {
        await view.webview.postMessage({
          type: "removePropertyResult",
          filePath,
          requestId,
          success: true,
        });
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("removePropertyResult", error, {
          filePath,
          requestId,
        });
      });
    return;
  }

  if (
    message.type !== "saveProperties" ||
    !("values" in message) ||
    !isPropertyValues(message.values) ||
    !("revision" in message) ||
    typeof message.revision !== "number" ||
    !Number.isInteger(message.revision)
  ) {
    return;
  }

  const filePath = message.filePath;
  const values = message.values;
  const revision = message.revision;
  state.saveQueue = state.saveQueue
    .then(() => saveProperties(filePath, values))
    .then(async (cancelledType) => {
      await view.webview.postMessage({
        type: "saveResult",
        revision,
        success: true,
        ...(cancelledType !== undefined
          ? { cancelled: true, previousComponentType: cancelledType }
          : {}),
      });
      update(true);
    })
    .catch(async (error: unknown) => {
      await postErrorResult("saveResult", error, { revision });
    });
}

type GetDocumentHealth = (
  sourcePath: string,
  markdownPath: string,
  markdown: string | undefined,
) => Promise<DocumentationHealthReport>;

/**
 * Reads dashboard properties, completion, and health for the active document pair.
 * @param getAccountName Retrieves the signed-in account name.
 * @param storage Optional workspace storage for document state.
 * @param getDocumentHealth Optional callback for auditing document health.
 * @returns The active document's dashboard state.
 */
async function getActivePropertiesState(
  getAccountName: () => Promise<string>,
  storage?: vscode.Memento,
  getDocumentHealth?: GetDocumentHealth,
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
    pair = await getDashboardDocumentPair();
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
  const documentationRoot = getDocumentationRootForSourceFile(sourcePath);
  if (documentationRoot) {
    state.documentationRoot = getRelPath(projectRoot, documentationRoot);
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
      state.documentHealth = await getDocumentHealth?.(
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
    state.hasDocumentBackup = !!storage && getDocumentBackup(storage, markdownPath) !== undefined;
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

    const documentDefinitions = readDocumentPropertyDefinitions(
      markdown.slice(match[0].length),
    );
    for (const key of Object.keys(documentDefinitions)) {
      if (
        hasCaseInsensitiveName(key, DOC_PROPERTY_DEFINITIONS, CUSTOM_DOC_PROPS)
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
        Object.entries(documentDefinitions).map(([key, field]) => [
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
        storage.get<string>(`componentSuggestion:${sourcePath}`) !==
          suggestion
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
          !Object.hasOwn(documentDefinitions, key),
      ),
      ...entries.filter(
        ([key]) =>
          Object.hasOwn(customDefaults, key) ||
          Object.hasOwn(documentDefinitions, key),
      ),
    ];
    for (const [key, value] of orderedEntries) {
      if (HIDDEN_DOC_PROPERTIES.has(key)) continue;
      const field =
        documentDefinitions[key] ??
        (Object.hasOwn(DOC_PROPERTY_DEFINITIONS, key)
          ? DOC_PROPERTY_DEFINITIONS[key]
          : undefined);
      const isConfiguredCustom =
        Object.hasOwn(customDefaults, key) ||
        Object.hasOwn(documentDefinitions, key);
      const invalidCustomValue =
        isConfiguredCustom &&
        field &&
        !isDocPropertyValue(field.type, value, field.validValues);
      if (isUntypedDocPropertyValue(value) && !invalidCustomValue) {
        state.properties.push({
          key,
          value,
          options: getPropertyOptions(key, documentDefinitions),
          type: field?.type,
          ...(Object.hasOwn(documentDefinitions, key)
            ? { documentOnly: true }
            : {}),
        });
      } else if (isConfiguredCustom) {
        state.properties.push({
          key,
          value: field?.default ?? customDefaults[key],
          options: getPropertyOptions(key, documentDefinitions),
          type: field?.type,
          invalidValue: true,
          ...(Object.hasOwn(documentDefinitions, key)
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
    getDocPropertyOptions(key, DOC_PROPERTY_DEFINITIONS, COMPONENT_KINDS)
  );
}

/**
 * Checks whether a value is a record of supported document property values.
 * @param value The value to inspect.
 * @returns Whether all entries have supported value shapes.
 */
function isPropertyValues(
  value: unknown,
): value is Record<string, DocPropertyValue> {
  return (
    isRecord(value) &&
    Object.values(value).every(isUntypedDocPropertyValue)
  );
}

/**
 * Checks whether a value is a valid document property definition.
 * @param name The property name.
 * @param value The candidate definition.
 * @returns Whether the definition is valid.
 */
function isDocPropertyDefinition(
  name: string,
  value: unknown,
): value is DocPropertyDefinition {
  return (
    isRecord(value) &&
    validateDocPropertyDefinition(name, value) === undefined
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
 */
async function saveProperties(
  targetPath: string,
  values: Record<string, DocPropertyValue>,
  newProperty?: { name: string; field: DocPropertyDefinition },
  removedProperty?: string,
): Promise<string | undefined> {
  const pair = await getActiveDocumentPair();
  if (!pair || pair.markdownPath !== targetPath) {
    throw new Error("The active file changed. Reload the properties.");
  }

  const root = docRoot;
  const relativePath = getRelPath(root, targetPath);
  if (!isInsideRoot(root, targetPath) || !relativePath) {
    throw new Error(
      "The paired Markdown file is outside the documentation root.",
    );
  }

  const markdown = await fs.readFile(targetPath, "utf8");
  const verifyDocument = guardDocumentation(targetPath, markdown);
  const match = FRONT_MATTER_REGEX.exec(markdown);
  if (!match) throw new Error("The Markdown file has no YAML frontmatter.");

  const current: unknown = YAML.parse(match[1]);
  if (!isRecord(current)) {
    throw new Error("The YAML frontmatter must contain an object.");
  }

  const currentProps = current;
  const documentDefinitions = readDocumentPropertyDefinitions(
    markdown.slice(match[0].length),
  );
  for (const key of Object.keys(documentDefinitions)) {
    if (
      hasCaseInsensitiveName(key, DOC_PROPERTY_DEFINITIONS, CUSTOM_DOC_PROPS)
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
          DOC_PROPERTY_DEFINITIONS,
          CUSTOM_DOC_PROPS,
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
        Object.hasOwn(currentProps, key) || Object.hasOwn(CUSTOM_DOC_PROPS, key)
      )
    ) {
      throw new Error(`Unknown documentation property "${key}".`);
    }
    const field =
      documentDefinitions[key] ??
      (Object.hasOwn(DOC_PROPERTY_DEFINITIONS, key)
        ? DOC_PROPERTY_DEFINITIONS[key]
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
      writeDocumentPropertyDefinition(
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
      removeDocumentPropertyDefinition(
        updatedMarkdown.slice(frontMatterEnd),
        removedProperty,
      );
  }

  const verifyBeforeWrite = async () => {
    const currentPair = await getActiveDocumentPair();
    const activeDocument = getActiveDocumentIdentity();
    if (
      root !== docRoot ||
      !matchesDocumentPair(currentPair, pair.sourcePath, targetPath)
    ) {
      throw new Error("The active file changed. Reload the properties.");
    }
    await verifyTemplate?.();
    await verifyDocument();
    await linkUpdates?.verify();
    if (
      root !== docRoot ||
      getActiveDocumentIdentity() !== activeDocument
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
