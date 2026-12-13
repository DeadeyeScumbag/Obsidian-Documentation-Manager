import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";
import { hashContent } from "../hashContent";
import {
  DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS,
  DEFAULT_DASHBOARD_MARKDOWN_CACHE_MIB,
  getDashboardCacheRefreshMs,
  getDashboardMarkdownCacheBytes,
} from "../config/dashboardCache";
import { getFrameworkManifestPaths } from "../config/frameworks";
import { initializeDashboardWebview } from "./dashboardProvider";
import {
  getActivePropertiesState,
  getPropertiesFingerprint,
} from "./documentProperties";
import { handleDashboardDocMessage } from "./dashboardDocumentMessages";
import { handleDashboardHealthMessage } from "./dashboardHealthMessages";
import { handleDashboardSettingMessage } from "./dashboardSettingMessages";
import { DashboardSaveCoordinator } from "./dashboardSaveCoordinator";
import { DashboardFileWatchers } from "./dashboardFileWatchers";
import { DocHealthCache } from "./documentHealthCache";
import { DocVaultCache } from "../fileSync/markdown/documentationVaultCache";
import {
  getActiveDocIdentity,
  isDocumentEditorActive,
  isMarkdownWebviewPreviewActive,
  openBugLink,
} from "./documentActions";
import { onDidChangeEditorDoc } from "../fileSync/editorDocumentContext";
import { parseConfigGroups } from "./settingSchema";
import type { ConfigurationGroup } from "./settingSchema";
import {
  getDetectedRootFrameworks,
  getSettingsState,
} from "./dashboardSettings";
import {
  getSignedInAccountName,
  docRoot,
  projectRoot,
  srcRoots,
} from "../config";
import { workspaceRuntime } from "../config/workspaceRuntime";
import {
  getBaseName,
  getRelPath,
  isInsideRoot,
  joinPath,
} from "../fileSync/paths";
import {
  getCurrentFileEvent,
  getPendingFileEvents,
  hasActiveFileEvents,
  onDidChangeFileEvents,
} from "../fileSync/scheduling";
import {
  getSourceWatcherStatus,
  setSourceWatcherPaused,
  getDocWatcherStatus,
  onDidChangeDocWatcherStatus,
  setDocWatcherPaused,
} from "../fileSync/fileWatchers";
import { RootCompletionCache } from "../editorFeatures";
import type { CompletionTask } from "../editorFeatures/helpers";
import type {
  DocPropertyScalar,
  DocPropertyType,
  DocPropertyValue,
} from "../config/docProperties";
import { syncAllDoc } from "../commands/docSync";
import {
  ProjectHealthCache,
  ProjectHealthController,
} from "../commands/documentationHealth";
import type {
  DocumentationHealthReport,
  ProjectHealthReport,
} from "../fileSync/markdown/documentationHealth";
import { BugDashboardController } from "./bugDashboard";
import type { BugDashboardReport } from "./bugDashboard";
import { GITHUB_BUG_CACHE_DURATION_MS, onDidChangeGitHubBugIssues } from "../fileSync/markdown/githubBugIssues";

const EDITOR_TRANSITION_DELAY_MS = 150;

const getProjectRoot = () =>
  workspaceRuntime.isReady ? workspaceRuntime.projectRoot : projectRoot;
const getDocRoot = () =>
  workspaceRuntime.isReady ? workspaceRuntime.docRoot : docRoot;
const getSrcRoots = () =>
  workspaceRuntime.isReady ? workspaceRuntime.srcRoots : srcRoots;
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
  documentationWatcher: ReturnType<typeof getDocWatcherStatus>;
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

export interface WebviewMessageContext {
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
  refreshProjectHealth: (force?: boolean) => void;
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

export class DocPanelProvider implements vscode.WebviewViewProvider {
  private readonly configurationGroups: ConfigurationGroup[];
  private readonly saveCoordinator = new DashboardSaveCoordinator();
  private healthEditor?: vscode.WebviewPanel;

  constructor(
    contributedConfig: unknown,
    private readonly extensionUri: vscode.Uri,
    private readonly profile: (phase: string) => void = () => undefined,
    private readonly storage?: vscode.Memento,
    private readonly extensionVersion = "",
    private readonly storageUri?: vscode.Uri,
  ) {
    this.configurationGroups = parseConfigGroups(
      contributedConfig,
    );
  }

  /**
   * Waits for pending dashboard save queues to flush.
   * @returns A promise that resolves after pending saves complete.
   * @environment
   */
  async waitForPendingSaves(): Promise<void> {
    await this.saveCoordinator.waitForPendingSaves();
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
    const saveSession = this.saveCoordinator.createSession(
      () => sessionState.saveQueue,
    );
    const setDashboardTab = saveSession.setDashboardTab;
    const viewSubscriptions: vscode.Disposable[] = [];
    const fileWatchers = new DashboardFileWatchers();
    let rootCache: RootCompletionCache | undefined;
    let rootRetryCache: RootCompletionCache | undefined;
    let rootQueue = Promise.resolve();
    let cachedRootStats: PanelState["rootCompletionStats"];
    let rootCompletionError: string | undefined;
    let propertiesLoading = true;
    let detectedRootFrameworks: PanelState["detectedRootFrameworks"];
    let frameworkRevision = 0;
    let frameworksCheckedAt: number | undefined;
    let activeDocIdentity = getActiveDocIdentity();
    let profiledFirstState = false;
    let profiledProperties = false;
    let profiledRoot = false;
    let lastDeliveredStateHash: string | undefined;
    let publishSequence = 0;
    const sectionHashes = new WeakMap<object, string>();
    let accountName: Promise<string> | undefined;
    const getCacheRefreshMs = () => getDashboardCacheRefreshMs(
      vscode.workspace.getConfiguration("source-doc-watcher", vscode.Uri.file(getProjectRoot()))
        .get<unknown>("dashboardCacheRefreshSeconds", DEFAULT_DASHBOARD_CACHE_REFRESH_SECONDS),
    );
    const invalidateFrameworks = () => {
      frameworkRevision++;
      frameworksCheckedAt = undefined;
      if (sessionState.settingsTab && view.visible) update(true, true);
    };
    const vaultIndex = new DocVaultCache(() =>
      getDashboardMarkdownCacheBytes(
        vscode.workspace.getConfiguration("source-doc-watcher", vscode.Uri.file(getProjectRoot()))
          .get<unknown>("dashboardMarkdownCacheMiB", DEFAULT_DASHBOARD_MARKDOWN_CACHE_MIB),
      ),
    );
    const docHealth = new DocHealthCache(getDocRoot, vaultIndex);
    const projectHealthCache = new ProjectHealthController(
      new ProjectHealthCache(this.storage, this.extensionVersion, vaultIndex, getCacheRefreshMs, this.storageUri),
    );
    let projectHealthError: string | undefined;
    let syncPropertiesRefreshPending = false;
    let watchedSourceRoots: string | undefined;
    const bugController = new BugDashboardController(this.storage, getCacheRefreshMs);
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
    const readPropertiesFingerprint = (state: CachedPropertiesState) =>
      getPropertiesFingerprint(state, this.storage, () => docHealth.revision);
    const hashSection = (value: object | undefined) => {
      if (!value) return undefined;
      let hash = sectionHashes.get(value);
      if (!hash) {
        hash = hashContent(JSON.stringify(value));
        sectionHashes.set(value, hash);
      }
      return hash;
    };
    const publish = (skipUnchanged = false) => {
      if (disposed || !sessionState.webviewReady) return;
      const state: PanelState = {
        watcher: getSourceWatcherStatus(),
        documentationWatcher: getDocWatcherStatus(),
        pendingFiles: getPendingFileEvents(),
        currentFile: getCurrentFileEvent(),
        ...getSettingsState(this.configurationGroups),
        detectedRootFrameworks,
        ...sessionState.cachedPropertiesState,
        documentationRoot: sessionState.activeDocumentationRoot
          ? getRelPath(getProjectRoot(), sessionState.activeDocumentationRoot)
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
        projectHealthLoading: projectHealthCache.loading,
        projectHealthRevision: sessionState.projectHealthReportRevision,
        documentHealthRevision: sessionState.documentHealthRevision,
        bugs: sessionState.bugs,
        bugsLoading: bugController.loading,
        bugsRevision: sessionState.bugsRevision,
      };
      const { projectHealth, documentHealth, bugs, completionTasks, properties, ...otherState } = state;
      const stateHash = hashContent(JSON.stringify([
        otherState,
        hashSection(projectHealth),
        hashSection(documentHealth),
        hashSection(bugs),
        hashSection(completionTasks),
        hashSection(properties),
      ]));
      if (skipUnchanged && stateHash === lastDeliveredStateHash) return;
      const sequence = ++publishSequence;
      void view.webview.postMessage({ type: "state", state }).then(
        (delivered) => {
          if (sequence === publishSequence)
            lastDeliveredStateHash = delivered ? stateHash : undefined;
          if (!delivered && view.visible && !disposed)
            console.error("Failed to deliver documentation panel state.");
          if (delivered && !profiledFirstState) {
            profiledFirstState = true;
            this.profile("dashboard first state delivered");
          }
        },
        (error: unknown) => {
          if (sequence === publishSequence) lastDeliveredStateHash = undefined;
          console.error("Failed to refresh documentation panel:", error);
        },
      );
    };
    const refreshBugs = (force = false) => {
      const revision = ++sessionState.bugsRevision;
      publish();
      const root = getProjectRoot();
      bugController.schedule({
        root,
        sourceRoots: [...getSrcRoots()],
        documentationRoot: getDocRoot(),
        label: vscode.workspace
          .getConfiguration("source-doc-watcher", vscode.Uri.file(root))
          .get<string>("githubBugLabel", "bug"),
        revision,
        force,
        hasActiveFileEvents,
        onReport: (report) => {
          if (disposed || root !== getProjectRoot() || revision !== sessionState.bugsRevision) return;
          sessionState.bugs = report;
          publish();
        },
        onError: (error) => {
          if (disposed || revision !== sessionState.bugsRevision) return;
          console.error("Failed to refresh dashboard bugs:", error);
          sessionState.bugs = {
            bugs: sessionState.bugs?.bugs ?? [],
            label: sessionState.bugs?.label ?? "",
            stale: true,
            error: getErrorMessage(error),
          };
          publish();
        },
      });
      publish();
    };
    const refreshProjectHealth = (force = false) => {
      if (force) projectHealthCache.clear();
      const revision = ++sessionState.projectHealthRevision;
      projectHealthError = undefined;
      projectHealthCache.schedule(
        revision,
        hasActiveFileEvents,
        (report) => {
          if (disposed || revision !== sessionState.projectHealthRevision) return;
          sessionState.projectHealth = report;
          sessionState.projectHealthReportRevision = revision;
          update();
        },
        (error: unknown) => {
          if (disposed || revision !== sessionState.projectHealthRevision) return;
          console.error("Failed to audit project documentation health:", error);
          projectHealthError = getErrorMessage(error);
          publish();
        },
      );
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
      docHealth.invalidate(uri.fsPath);
      projectHealthCache.invalidateSource(uri.fsPath);
      if (linksChanged) projectHealthCache.invalidateLinks(uri.fsPath);
      refreshProjectHealth();
      bugController.invalidate(uri.fsPath);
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
                : await readPropertiesFingerprint(
                    sessionState.cachedPropertiesState,
                  );
              const nextPropertiesState =
                before && before === propertiesFingerprint
                  ? sessionState.cachedPropertiesState
                  : await getActivePropertiesState(
                      getAccountName,
                      this.storage,
                      docHealth.audit,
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
                  await readPropertiesFingerprint(nextPropertiesState);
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
                  getProjectRoot(),
                  sessionState.cachedPropertiesState.documentationRoot,
                )
              : getDocRoot();
            if (
              root !== sessionState.activeDocumentationRoot ||
              getDocRoot() !== fileWatchers.documentationRoot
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
              (getDocRoot() === fileWatchers.documentationRoot
                ? fileWatchers.healthRoot
                : undefined) ??
              docHealth.vaultRoot ??
              getDocRoot();
            if (fileWatchers.updateDoc(getDocRoot(), healthRoot, invalidateRoot)) {
              if (projectHealthCache.vaultRoot) {
                projectHealthCache.invalidateLinks(healthRoot);
                refreshProjectHealth();
              }
            }
            const sourceRootsKey = JSON.stringify([
              getProjectRoot(),
              getDocRoot(),
              getSrcRoots(),
            ]);
            if (sourceRootsKey !== watchedSourceRoots) {
              sessionState.bugs = undefined;
              watchedSourceRoots = sourceRootsKey;
              projectHealthCache.clear();
              invalidateFrameworks();
              fileWatchers.updateManifests(
                getFrameworkManifestPaths(getProjectRoot(), getSrcRoots()),
                invalidateFrameworks,
              );
              fileWatchers.updateSources(getSrcRoots, (uri) => {
                projectHealthCache.invalidateSource(uri.fsPath);
                refreshProjectHealth();
                bugController.invalidate(uri.fsPath);
                refreshBugs();
                const active = vscode.window.activeTextEditor?.document;
                if (
                  active?.uri.scheme === "file" &&
                  isInsideRoot(uri.fsPath, active.uri.fsPath)
                ) {
                  update(true);
                }
              });
              refreshProjectHealth();
              refreshBugs();
            }
            if (
              sessionState.settingsTab && view.visible &&
              (frameworksCheckedAt === undefined ||
                Date.now() < frameworksCheckedAt ||
                Date.now() - frameworksCheckedAt >= getCacheRefreshMs())
            ) {
              const revision = frameworkRevision;
              try {
                const detected = await getDetectedRootFrameworks();
                if (revision !== frameworkRevision) continue;
                detectedRootFrameworks = detected;
                frameworksCheckedAt = Object.values(detected).some((entry) => entry.error)
                  ? undefined
                  : Date.now();
              } catch (error) {
                if (revision !== frameworkRevision) continue;
                console.error("Failed to detect root frameworks:", error);
                detectedRootFrameworks = {
                  "": { error: getErrorMessage(error) },
                };
              }
            }
            publish(reuseProperties && refresh);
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

    let periodicRefreshError: string | undefined;
    let lastPeriodicProjectAttempt: number | undefined;
    let lastPeriodicBugAttempt: number | undefined;
    const interval = setInterval(() => {
      if (!view.visible) return;
      try {
        const now = Date.now();
        const intervalMs = getCacheRefreshMs();
        periodicRefreshError = undefined;
        if (!hasActiveFileEvents()) {
          if (
            !projectHealthCache.loading &&
            projectHealthCache.needsReconciliation(now, intervalMs) &&
            (lastPeriodicProjectAttempt === undefined || now < lastPeriodicProjectAttempt ||
              now - lastPeriodicProjectAttempt >= intervalMs)
          ) {
            lastPeriodicProjectAttempt = now;
            refreshProjectHealth();
          }
          if (
            !bugController.loading &&
            bugController.needsReconciliation(now, intervalMs) &&
            (lastPeriodicBugAttempt === undefined || now < lastPeriodicBugAttempt ||
              now - lastPeriodicBugAttempt >= intervalMs)
          ) {
            lastPeriodicBugAttempt = now;
            refreshBugs();
          }
        }
      } catch (error) {
        const message = getErrorMessage(error);
        if (periodicRefreshError !== message) {
          periodicRefreshError = message;
          console.error("Failed to schedule dashboard cache rechecks:", error);
          projectHealthError = message;
          publish();
        }
      }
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
        if (bugController.loading && !bugController.pending) {
          sessionState.bugsRevision++;
          bugController.pending = true;
        }
        bugController.cancelTimer();
        if (projectHealthCache.loading && !projectHealthCache.pending) {
          sessionState.projectHealthRevision++;
          projectHealthCache.abort();
          projectHealthCache.pending = true;
        }
        projectHealthCache.cancelTimer();
      } else {
        if (bugController.pending) refreshBugs();
        if (projectHealthCache.pending) refreshProjectHealth();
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
      lastDeliveredStateHash = undefined;
      publishSequence++;
      void (async () => {
        try {
          await view.webview.postMessage({ type: "syncState", state });
        } catch (error) {
          console.error("Failed to refresh sync status:", error);
        }
      })();
    });
    const stopDocWatcherUpdates = onDidChangeDocWatcherStatus((watcher) => {
      if (!view.visible || !sessionState.webviewReady || disposed) return;
      lastDeliveredStateHash = undefined;
      publishSequence++;
      void Promise.resolve(view.webview.postMessage({
        type: "documentationWatcherStatus",
        watcher,
      })).then((delivered) => {
        if (!delivered) console.error("Failed to deliver documentation watcher status.");
      }, (error: unknown) => {
        console.error("Failed to refresh documentation watcher status:", error);
      });
    });
    const refreshActiveDoc = () => {
      activeDocIdentity = getActiveDocIdentity();
      sessionState.editorVersion++;
      if (editorTransitionTimer) {
        clearTimeout(editorTransitionTimer);
        editorTransitionTimer = undefined;
      }
      update(true);
    };
    const refreshActiveTab = () => {
      if (getActiveDocIdentity() !== activeDocIdentity)
        refreshActiveDoc();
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
      new vscode.Disposable(stopDocWatcherUpdates),
      onDidChangeGitHubBugIssues((root) => {
        if (!disposed && root === getProjectRoot() && !bugController.loading) refreshBugs();
      }),
      new vscode.Disposable(onDidChangeEditorDoc(refreshActiveDoc)),
      new vscode.Disposable(() => fileWatchers.disposeDoc()),
      new vscode.Disposable(() => {
        projectHealthCache.dispose();
        bugController.dispose();
        fileWatchers.disposeSources();
      }),
      view.onDidChangeVisibility(() => {
        setDashboardTab(view.visible && sessionState.settingsTab);
        update(true);
      }),
      vscode.window.onDidChangeActiveTextEditor(refreshActiveDoc),
      vscode.window.tabGroups.onDidChangeTabs(refreshActiveTab),
      vscode.window.tabGroups.onDidChangeTabGroups(refreshActiveTab),
      vscode.workspace.onDidSaveTextDocument((doc) => {
        if (
          doc.uri.scheme === "file" &&
          doc.uri.fsPath.toLowerCase().endsWith(".md")
        ) {
          invalidateRoot(doc.uri, false);
        } else if (
          doc.uri.scheme === "file" &&
          getSrcRoots().some((root) =>
            isInsideRoot(root, doc.uri.fsPath),
          )
        ) {
          projectHealthCache.invalidateSource(doc.uri.fsPath);
          refreshProjectHealth();
          bugController.invalidate(doc.uri.fsPath);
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
          invalidateFrameworks();
          docHealth.invalidate();
          projectHealthCache.clear();
          refreshProjectHealth();
          bugController.invalidate();
          refreshBugs();
          update(true);
        } else if (event.affectsConfiguration("workbench.editorAssociations")) {
          update(true);
        }
      }),
      view.webview.onDidReceiveMessage((message: unknown) => {
        lastDeliveredStateHash = undefined;
        publishSequence++;
        handleWebviewMessage(message, {
          view,
          extensionUri: this.extensionUri,
          getHealthEditor: () => this.healthEditor,
          setHealthEditor: (panel) => { this.healthEditor = panel; },
          state: sessionState,
          tabQueue: saveSession.tabQueue,
          configurationGroups: this.configurationGroups,
          storage: this.storage,
          profile: this.profile,
          publish,
          update,
          setDashboardTab,
          getAccountName,
          postErrorResult,
          refreshRoot,
          refreshProjectHealth,
          refreshBugs,
          auditHealthFinding: (source, markdown, content) => {
            docHealth.invalidate();
            return docHealth.audit(source, markdown, content);
          },
          refreshHealthFinding: (sourcePath, filePath) => {
            if (disposed) return;
            docHealth.invalidate();
            projectHealthCache.invalidateSource(sourcePath);
            projectHealthCache.invalidateLinks(filePath);
            refreshProjectHealth();
            update(true);
          },
        });
      }),
    );
    view.onDidDispose(() => {
      sessionState.healthEditGeneration++;
      vscode.Disposable.from(...viewSubscriptions).dispose();
      saveSession.dispose();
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
    state,
    profile,
    publish,
    update,
    setDashboardTab,
    postErrorResult,
    refreshProjectHealth,
    refreshBugs,
  } = context;

  if (!isDashboardMessage(message)) return;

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
        const count = await syncAllDoc(true);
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

  if (message.type === "refreshProjectHealth") {
    refreshProjectHealth(true);
    return;
  }

  if (message.type === "openBug") {
    if (!("index" in message) || typeof message.index !== "number" || !Number.isInteger(message.index) ||
        !("location" in message) || typeof message.location !== "number" || !Number.isInteger(message.location) ||
        !("target" in message) || (message.target !== "source" && message.target !== "documentation" && message.target !== "github"))
      return;
    const bug = "revision" in message && message.revision === state.bugsRevision
      ? state.bugs?.bugs[message.index] : undefined;
    const locationIndex = message.location;
    const target = message.target;
    void (async () => {
      try {
        if (!bug) throw new Error("This bug is no longer available. Refresh the dashboard and try again.");
        await openBugLink(
          bug,
          locationIndex,
          target,
          getProjectRoot(),
          getDocRoot(),
        );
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
        : setDocWatcherPaused;
    const getStatus =
      target === "source"
        ? getSourceWatcherStatus
        : getDocWatcherStatus;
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

  if (
    message.type === "saveSetting" ||
    message.type === "browseSettingDirectory"
  ) {
    handleDashboardSettingMessage(message, context);
    return;
  }

  if (
    message.type === "openHealthFinding" ||
    message.type === "openProjectHealthFile"
  ) {
    handleDashboardHealthMessage(message, context);
    return;
  }

  if (!hasDocPath(message)) return;
  handleDashboardDocMessage(message, context);
}

function isDashboardMessage(message: unknown): message is { type: string } {
  return (
    !!message &&
    typeof message === "object" &&
    "type" in message &&
    typeof message.type === "string"
  );
}

function hasDocPath(
  message: { type: string },
): message is { type: string; filePath: string } {
  return "filePath" in message && typeof message.filePath === "string";
}
