import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { createRoot } from "react-dom/client";
import type { PanelState } from "./documentationPanel";
import type { WatcherTarget } from "./documentationPanel";
import { ActivityPanel } from "./components/ActivityPanel";
import { DocHealthPanel } from "./components/DocHealthPanel";
import { TodoPanel } from "./components/TodoPanel";
import { BugsPanel } from "./components/BugsPanel";
import { SettingsPanel } from "./components/SettingsPanel";
import { HealthIssueEditor } from "./components/HealthIssueEditor";
import { PendingSyncs } from "./components/display/PendingSyncs";
import { WatcherStatus } from "./components/display/WatcherStatus";
import { summarizeDocHealthIssues } from "./components/display/HealthSummary";
import type { SettingStatus } from "./components/forms/SettingEditor";
import { PanelTabs } from "./components/layout/PanelTabs";
import { OverlayScrollbar } from "./components/layout/OverlayScrollbar";
import type { PanelTab } from "./components/layout/PanelTabs";
import { loadingFooter } from "./dashboardLoading";
import { applyPendingTask } from "./taskChanges";
import type { PendingTask } from "./taskChanges";
import type { DocPropValue } from "../config/docProperties";
import "./documentationPanel.css";

interface VsCodeApi {
  postMessage(message: Record<string, unknown>): void;
}

interface PanelMessage {
  type: string;
  [key: string]: unknown;
}

/**
 * Acquires the VS Code webview messaging and state API.
 * @returns The webview API.
 */
declare function acquireVsCodeApi(): VsCodeApi;

const vscode = acquireVsCodeApi();

/**
 * Sends a pending task update to the extension host.
 * @param pending The task update to send.
 */
function sendTask(pending: PendingTask) {
  vscode.postMessage({
    type: "saveTask",
    filePath: pending.filePath,
    line: pending.task.line,
    source: pending.task.source,
    checked: pending.checked,
  });
}

const loadingState: PanelState = {
  watcher: { status: "stopped" },
  documentationWatcher: { status: "stopped" },
  pendingFiles: [],
  settingGroups: [],
  componentKinds: [],
  propertiesLoading: true,
};

/**
 * Renders the dashboard and coordinates webview state and actions.
 * @returns The documentation dashboard.
 */
function DocPanelApp() {
  const [state, setState] = useState<PanelState>();
  const [initializationError, setInitializationError] = useState("");
  const [activeTab, setActiveTab] = useState<PanelTab>("todo");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsWasOpen = useRef(false);
  const [draftProps, setDraftProps] = useState<
    Record<string, DocPropValue>
  >({});
  const [saveStatus, setSaveStatus] = useState("");
  const [saveError, setSaveError] = useState(false);
  const [actionStatus, setActionStatus] = useState("");
  const [actionError, setActionError] = useState(false);
  const [healthActionStatus, setHealthActionStatus] = useState("");
  const [healthActionError, setHealthActionError] = useState(false);
  const [addPropStatus, setAddPropStatus] = useState("");
  const [addingProp, setAddingProp] = useState(false);
  const [removingProp, setRemovingProp] = useState(false);
  const [syncBusy, setSyncBusy] = useState(false);
  const [restoreBusy, setRestoreBusy] = useState(false);
  const [syncAllBusy, setSyncAllBusy] = useState(false);
  const [syncAllStatus, setSyncAllStatus] = useState("");
  const [syncAllError, setSyncAllError] = useState(false);
  const [suggestionBusy, setSuggestionBusy] = useState(false);
  const [watcherBusy, setWatcherBusy] = useState<Record<WatcherTarget, boolean>>({ source: false, documentation: false });
  const [watcherControlError, setWatcherControlError] = useState<Record<WatcherTarget, string>>({ source: "", documentation: "" });
  const [taskPending, setTaskPending] = useState<PendingTask[]>([]);
  const [taskError, setTaskError] = useState<{ filePath: string; message: string }>();
  const [settingStatuses, setSettingStatuses] = useState<
    Record<string, SettingStatus>
  >({});
  const [pendingSettings, setPendingSettings] = useState<Set<string>>(
    new Set(),
  );
  const [pendingBrowses, setPendingBrowses] = useState<Set<string>>(
    new Set(),
  );
  const [analyzingScheduler, setAnalyzingScheduler] = useState(false);
  const [schedulerAnalysisError, setSchedulerAnalysisError] = useState("");
  const [propsDirty, setPropsDirty] = useState(false);
  const propsForm = useRef<HTMLFormElement>(null);
  const propsFile = useRef<string | undefined>(undefined);
  const previewReadOnly = useRef(false);
  const propsSignature = useRef("");
  const revision = useRef(0);
  const submittedRevision = useRef(0);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const propTextFocused = useRef(false);
  const pendingSettingsRef = useRef(new Set<string>());
  const taskPendingRef = useRef<PendingTask[]>([]);
  const draftPropsRef = useRef(draftProps);
  const stateRef = useRef(state);
  const repairedProps = useRef(new Set<string>());
  const pendingPropSaves = useRef(new Set<number>());
  const syncFile = useRef<string | undefined>(undefined);
  const restoreFile = useRef<string | undefined>(undefined);
  const pendingAddProp = useRef<{ filePath: string; requestId: number } | undefined>(undefined);
  const addPropRequestId = useRef(0);
  const pendingRemoveProp = useRef<{ filePath: string; requestId: number; name: string } | undefined>(undefined);
  const removePropRequestId = useRef(0);
  const syncAfterSave = useRef<{ filePath: string; revision: number } | undefined>(undefined);
  const syncAllAfterSave = useRef<{ filePath: string; revision: number } | undefined>(undefined);
  const syncAllQueued = useRef(false);
  const healthRequestId = useRef(0);
  const pendingHealthRequest = useRef<number | undefined>(undefined);
  draftPropsRef.current = draftProps;
  stateRef.current = state;

  useEffect(() => {
    const onMessage = (event: MessageEvent<PanelMessage>) => {
      const message = event.data;
      if (!message || typeof message !== "object") return;
      if (message.type === "openDashboardSettings") {
        setSettingsOpen(true);
        return;
      }
      if (message.type === "state") {
        setState(message.state as PanelState);
        setInitializationError("");
        return;
      }
      if (message.type === "initializing") {
        setInitializationError("");
        return;
      }
      if (message.type === "initializationError") {
        setInitializationError(String(message.error));
        return;
      }
      if (message.type === "syncState") {
        const syncState = message.state as Pick<PanelState, "pendingFiles" | "currentFile">;
        setState((current) => current && {
          ...current,
          pendingFiles: syncState.pendingFiles,
          currentFile: syncState.currentFile,
        });
        return;
      }
      if (message.type === "documentationWatcherStatus") {
        setState((current) => current && {
          ...current,
          documentationWatcher: message.watcher as PanelState["documentationWatcher"],
        });
        return;
      }
      if (message.type === "watcherControlResult") {
        if (message.target !== "source" && message.target !== "documentation") return;
        const target = message.target;
        setWatcherBusy((current) => ({ ...current, [target]: false }));
        setWatcherControlError((current) => ({ ...current, [target]: message.success ? "" : String(message.error) }));
        setState((current) => current && {
          ...current,
          [target === "source" ? "watcher" : "documentationWatcher"]: message.watcher as PanelState["watcher"],
        });
        return;
      }
      if (message.type === "settingSaveResult") {
        const key = String(message.key);
        pendingSettingsRef.current.delete(key);
        setPendingSettings(new Set(pendingSettingsRef.current));
        setSettingStatuses((current) => ({
          ...current,
          [key]: {
            text: message.success ? "Saved." : String(message.error),
            error: !message.success,
          },
        }));
        return;
      }
      if (message.type === "schedulerAnalysisResult") {
        setAnalyzingScheduler(false);
        setSchedulerAnalysisError(message.success ? "" : String(message.error || "Scheduler analysis did not complete."));
        return;
      }
      if (message.type === "directoryBrowseResult") {
        const key = String(message.key);
        setPendingBrowses((current) => {
          const next = new Set(current);
          next.delete(key);
          return next;
        });
        setSettingStatuses((current) => ({
          ...current,
          [key]: {
            text: !message.success
              ? String(message.error)
              : message.cancelled
                ? "No directory selected."
                : message.alreadyAdded
                  ? "Directory is already in the list."
                  : "Saved.",
            error: !message.success,
          },
        }));
        return;
      }
      if (message.type === "openResult") {
        setActionStatus(message.success ? "" : String(message.error));
        setActionError(!message.success);
        return;
      }
      if (message.type === "healthFindingOpenResult") {
        if (message.requestId !== pendingHealthRequest.current) return;
        pendingHealthRequest.current = undefined;
        if (!message.success) {
          setHealthActionStatus(String(message.error));
          setHealthActionError(true);
        } else if (message.completed) {
          setHealthActionStatus(message.created ? "Documentation generated." : "Documentation already exists.");
          setHealthActionError(false);
        }
        return;
      }
      if (message.type === "addPropertyResult") {
        const pending = pendingAddProp.current;
        if (!pending || message.filePath !== pending.filePath || message.requestId !== pending.requestId) return;
        pendingAddProp.current = undefined;
        setAddingProp(false);
        setAddPropStatus(message.success ? "" : String(message.error));
        return;
      }
      if (message.type === "removePropertyResult") {
        const pending = pendingRemoveProp.current;
        if (!pending || message.filePath !== pending.filePath || message.requestId !== pending.requestId) return;
        pendingRemoveProp.current = undefined;
        setRemovingProp(false);
        if (message.success) {
          setState((current) => current && current.propertiesFile === pending.filePath ? {
            ...current,
            properties: current.properties?.filter((prop) => prop.key !== pending.name),
          } : current);
        }
        setActionStatus(message.success ? "" : String(message.error));
        setActionError(!message.success);
        return;
      }
      if (message.type === "syncDocumentResult") {
        if (message.filePath !== syncFile.current) return;
        syncFile.current = undefined;
        setSyncBusy(false);
        setActionStatus(message.success ? "Document sync queued." : String(message.error));
        setActionError(!message.success);
        return;
      }
      if (message.type === "restoreDocumentResult") {
        if (message.filePath !== restoreFile.current) return;
        restoreFile.current = undefined;
        setRestoreBusy(false);
        if (message.filePath === propsFile.current) {
          setActionStatus(message.success ? (message.cancelled ? "Restore cancelled." : "Document restored.") : String(message.error));
          setActionError(!message.success);
        }
        return;
      }
      if (message.type === "syncAllResult") {
        syncAllQueued.current = !!message.success && message.count !== 0;
        setSyncAllBusy(false);
        setSyncAllStatus(message.success
          ? message.count !== 0
            ? `Queued ${message.count} source files for documentation sync.`
            : ""
          : String(message.error));
        setSyncAllError(!message.success);
        return;
      }
      if (message.type === "componentSuggestionResult") {
        setSuggestionBusy(false);
        if (message.filePath === propsFile.current) {
          setActionStatus(message.cancelled ? "Component type change cancelled." : message.success ? "" : String(message.error));
          setActionError(!message.success);
        }
        return;
      }
      if (message.type === "taskSaveResult") {
        const [pending, ...remaining] = taskPendingRef.current;
        if (!pending || message.filePath !== pending.filePath || message.line !== pending.task.line) return;
        taskPendingRef.current = remaining;
        setTaskPending(remaining);
        if (!message.success) {
          setTaskError({ filePath: pending.filePath, message: String(message.error) });
        } else {
          setState((current) => current && applyPendingTask(current, pending));
        }
        if (remaining[0]) sendTask(remaining[0]);
        return;
      }
      const pendingSync = syncAfterSave.current;
      if (message.type === "saveResult" && typeof message.revision === "number") {
        pendingPropSaves.current.delete(message.revision);
      }
      const pendingAll = syncAllAfterSave.current;
      if (message.type === "saveResult" && pendingAll && pendingAll.revision === message.revision) {
        syncAllAfterSave.current = undefined;
        if (message.success && !message.cancelled && revision.current === pendingAll.revision && propsFile.current === pendingAll.filePath) {
          vscode.postMessage({ type: "syncAll" });
        } else {
          setSyncAllBusy(false);
          setSyncAllError(true);
          setSyncAllStatus(message.cancelled ? "Component type change cancelled." : message.success ? "Properties changed. Save them before syncing." : String(message.error));
        }
      }
      if (message.type === "saveResult" && pendingSync && pendingSync.revision === message.revision) {
        const pending = pendingSync;
        syncAfterSave.current = undefined;
        if (message.success && !message.cancelled && revision.current === pending.revision && propsFile.current === pending.filePath) {
          vscode.postMessage({ type: "syncDocument", filePath: pending.filePath });
        } else {
          syncFile.current = undefined;
          setSyncBusy(false);
          setActionError(true);
          setActionStatus(message.cancelled ? "Component type change cancelled." : message.success ? "Properties changed. Save them before syncing." : String(message.error));
        }
      }
      if (
        message.type === "saveResult" &&
        message.revision === submittedRevision.current &&
        message.revision === revision.current
      ) {
        if (message.cancelled && typeof message.previousComponentType === "string") {
          const next: Record<string, DocPropValue> = { ...draftPropsRef.current, componentType: message.previousComponentType };
          draftPropsRef.current = next;
          setDraftProps(next);
          const dirty = (stateRef.current?.properties ?? []).some((prop) =>
            JSON.stringify(next[prop.key] ?? prop.value) !== JSON.stringify(prop.value));
          setPropsDirty(dirty);
          setSaveStatus(dirty ? "Component type change cancelled. Other changes remain unsaved." : "Component type change cancelled.");
          setSaveError(false);
          return;
        }
        setSaveStatus(message.success ? "Saved." : String(message.error));
        setSaveError(!message.success);
        if (message.success) setPropsDirty(false);
      }
    };

    window.addEventListener("message", onMessage);
    vscode.postMessage({ type: "ready" });
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (syncAllQueued.current && state && !state.pendingFiles.length && !state.currentFile) {
      syncAllQueued.current = false;
      setSyncAllStatus("");
    }
  }, [state, syncAllStatus]);

  useEffect(() => {
    if (state) vscode.postMessage({ type: "setDashboardTab", settings: settingsOpen });
  }, [settingsOpen, !!state]);

  useLayoutEffect(() => {
    if (settingsOpen) document.getElementById("settings-back")?.focus();
    else if (settingsWasOpen.current) document.getElementById(`${activeTab}-tab`)?.focus();
    settingsWasOpen.current = settingsOpen;
  }, [settingsOpen, activeTab]);

  useLayoutEffect(() => {
    if (!state) return;
    const signature = JSON.stringify([
      state.propertiesFile,
      state.propertiesError,
      state.properties,
      state.currentUser,
    ]);
    const fileChanged = state.propertiesFile !== propsFile.current;
    const wasPreviewReadOnly = previewReadOnly.current;
    previewReadOnly.current = !!state.previewReadOnly;
    propsFile.current = state.propertiesFile;
    if (state.previewReadOnly) {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = undefined;
      propTextFocused.current = false;
    } else if (wasPreviewReadOnly && propsDirty && !fileChanged) {
      saveTimer.current = setTimeout(saveProps, 400);
    }
    if (fileChanged) {
      propTextFocused.current = false;
      if (saveTimer.current) clearTimeout(saveTimer.current);
      syncAfterSave.current = undefined;
      if (syncAllAfterSave.current) {
        syncAllAfterSave.current = undefined;
        setSyncAllBusy(false);
        setSyncAllError(true);
        setSyncAllStatus("The active document changed. Save properties before syncing.");
      }
      syncFile.current = undefined;
      setSyncBusy(false);
      setActionStatus("");
      setActionError(false);
      setHealthActionStatus("");
      setHealthActionError(false);
      pendingAddProp.current = undefined;
      setAddingProp(false);
      setAddPropStatus("");
      pendingRemoveProp.current = undefined;
      setRemovingProp(false);
    }
    if (
      signature !== propsSignature.current &&
      (!propsDirty || fileChanged)
    ) {
      repairedProps.current.clear();
      setDraftProps(
        Object.fromEntries(
          (state.properties || []).map((prop) => [
            prop.key,
            prop.value,
          ]),
        ),
      );
      propsSignature.current = signature;
      setPropsDirty(false);
    }
  }, [state, propsDirty]);

  useEffect(
    () => () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    },
    [],
  );

  const saveProps = (showValidation = false) => {
    const form = propsForm.current;
    const filePath = propsFile.current;
    if (
      !form ||
      !filePath ||
      stateRef.current?.previewReadOnly ||
      !(showValidation ? form.reportValidity() : form.checkValidity())
    ) return false;

    const values: Record<string, unknown> = {};
    for (const prop of state?.properties || []) {
      if (prop.key === "Author" || prop.readOnly) continue;
      if (prop.invalidValue && !repairedProps.current.has(prop.key)) continue;
      const value = draftPropsRef.current[prop.key] ?? prop.value;
      values[prop.key] =
        prop.key === "reviewedBy"
          ? value
            ? state?.currentUser || ""
            : ""
          : value;
    }

    submittedRevision.current = revision.current;
    pendingPropSaves.current.add(revision.current);
    setSaveStatus("Saving…");
    setSaveError(false);
    vscode.postMessage({
      type: "saveProperties",
      filePath,
      revision: revision.current,
      values,
    });
    return true;
  };

  const updateProp = (
    key: string,
    value: DocPropValue,
  ) => {
    if (state?.properties?.some((prop) => prop.key === key && prop.invalidValue)) {
      repairedProps.current.add(key);
    }
    const next = { ...draftPropsRef.current, [key]: value };
    draftPropsRef.current = next;
    setDraftProps(next);
    revision.current += 1;
    setPropsDirty(true);
    setSaveStatus("Unsaved changes");
    setSaveError(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    if (!propTextFocused.current) saveTimer.current = setTimeout(saveProps, 400);
  };

  const prepareSync = (
    filePath: string | undefined,
    pending: RefObject<{ filePath: string; revision: number } | undefined>,
  ) => {
    if (!propsDirty) return true;
    if (!filePath) return false;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    if (!pendingPropSaves.current.has(revision.current) && !saveProps(true)) return false;
    pending.current = { filePath, revision: revision.current };
    return true;
  };

  const saveSetting = (key: string, value: unknown) => {
    if (pendingSettingsRef.current.has(key)) return;
    pendingSettingsRef.current.add(key);
    setPendingSettings(new Set(pendingSettingsRef.current));
    setSettingStatuses((current) => ({
      ...current,
      [key]: { text: "Saving…", error: false },
    }));
    vscode.postMessage({ type: "saveSetting", key, value });
  };

  const browseDirectory = (
    key: string,
    i?: number,
    expectedRoot?: string,
  ) => {
    setPendingBrowses((current) => new Set(current).add(key));
    setSettingStatuses((current) => ({
      ...current,
      [key]: { text: "Choose a directory…", error: false },
    }));
    vscode.postMessage({
      type: "browseSettingDirectory",
      key,
      ...(i === undefined ? {} : { index: i, expectedRoot }),
    });
  };

  const toggleWatcher = (target: WatcherTarget) => {
    if (!state || watcherBusy[target]) return;
    const watcher = target === "source" ? state.watcher : state.documentationWatcher;
    setWatcherBusy((current) => ({ ...current, [target]: true }));
    setWatcherControlError((current) => ({ ...current, [target]: "" }));
    vscode.postMessage({
      type: "setWatcherPaused",
      target,
      paused: watcher.status !== "paused",
    });
  };

  const displayState = taskPending.reduce(applyPendingTask, state ?? loadingState);
  const healthIssues = summarizeDocHealthIssues(state?.documentHealth);
  return (
    <main className="panel-shell">
      <OverlayScrollbar />
      {initializationError && !state && (
        <p className="error" role="alert">{initializationError}</p>
      )}
      {(!initializationError || state || settingsOpen) && (
        <>
          <TodoPanel
            state={displayState}
            hidden={settingsOpen || activeTab !== "todo"}
            readOnly={!!displayState.previewReadOnly || restoreBusy}
            taskError={taskError && taskError.filePath === displayState.propertiesFile ? taskError.message : undefined}
            onToggleTask={(task, checked) => {
              const filePath = displayState.propertiesFile;
              if (!filePath) return;
              const pending = { filePath, task, checked };
              const queue = [...taskPendingRef.current, pending];
              taskPendingRef.current = queue;
              setTaskPending(queue);
              setTaskError(undefined);
              if (queue.length === 1) sendTask(pending);
            }}
          />
          <ActivityPanel
            state={displayState}
            hidden={settingsOpen || activeTab !== "dashboard"}
            draftProperties={
              displayState.propertiesFile === propsFile.current ? draftProps : {}
            }
            propertiesForm={propsForm}
            actionStatus={activeTab === "dashboard" ? actionStatus : ""}
            actionError={actionError}
            addPropStatus={addPropStatus}
            addingProp={addingProp}
            removingProp={removingProp}
            removePropDisabled={addingProp || propsDirty || pendingPropSaves.current.size > 0}
            restoreBusy={restoreBusy}
            suggestionBusy={suggestionBusy || propsDirty || pendingPropSaves.current.size > 0}
            onComponentSuggestion={(accept) => {
              if (!displayState.propertiesFile || !displayState.componentSuggestion || suggestionBusy || propsDirty) return;
              setSuggestionBusy(true);
              vscode.postMessage({
                type: "componentSuggestion",
                filePath: displayState.propertiesFile,
                suggestion: displayState.componentSuggestion,
                accept,
              });
            }}
            onPropChange={updateProp}
            onAddProp={(name, field) => {
              const filePath = displayState.propertiesFile;
              if (!filePath || pendingAddProp.current) return;
              const requestId = ++addPropRequestId.current;
              pendingAddProp.current = { filePath, requestId };
              setAddingProp(true);
              setAddPropStatus("");
              vscode.postMessage({ type: "addProperty", filePath, requestId, name, field });
            }}
            onRemoveProp={(name) => {
              const filePath = displayState.propertiesFile;
              if (!filePath || pendingRemoveProp.current || addingProp || propsDirty || pendingPropSaves.current.size) return;
              const requestId = ++removePropRequestId.current;
              pendingRemoveProp.current = { filePath, requestId, name };
              setRemovingProp(true);
              setActionStatus("");
              setActionError(false);
              vscode.postMessage({ type: "removeProperty", filePath, requestId, name });
            }}
            onPropTextFocus={() => {
              propTextFocused.current = true;
              if (saveTimer.current) clearTimeout(saveTimer.current);
            }}
            onPropTextBlur={(nextTextInput) => {
              propTextFocused.current = nextTextInput;
              if (!nextTextInput && revision.current !== submittedRevision.current) {
                if (saveTimer.current) clearTimeout(saveTimer.current);
                saveTimer.current = setTimeout(saveProps, 400);
              }
            }}
            onRefreshBugs={() => {
              if (displayState.bugsLoading) return;
              setState((current) => current && { ...current, bugsLoading: true });
              vscode.postMessage({ type: "refreshBugs" });
            }}
            onOpenBug={(i, location, target) => {
              vscode.postMessage({ type: "openBug", index: i, location, target, revision: displayState.bugsRevision });
            }}
            onSubmit={(event) => {
              event.preventDefault();
              if (saveTimer.current) clearTimeout(saveTimer.current);
              saveProps(true);
            }}
          />
          <DocHealthPanel
            state={displayState}
            hidden={settingsOpen || activeTab !== "doc-health"}
            readOnly={!!displayState.previewReadOnly || restoreBusy}
            actionStatus={healthActionStatus}
            actionError={healthActionError}
            documentActionStatus={activeTab === "doc-health" ? actionStatus : ""}
            documentActionError={actionError}
            syncBusy={syncBusy}
            restoreBusy={restoreBusy}
            restoreDisabled={propsDirty || pendingPropSaves.current.size > 0 || taskPending.length > 0 || addingProp || removingProp || suggestionBusy || syncAllBusy}
            syncAllBusy={syncAllBusy}
            syncAllStatus={syncAllStatus}
            syncAllError={syncAllError}
            onOpenInObsidian={() => {
              setActionStatus("Opening Obsidian…");
              setActionError(false);
              vscode.postMessage({
                type: "openInObsidian",
                filePath: displayState.propertiesFile,
              });
            }}
            onSyncDocument={() => {
              const filePath = displayState.propertiesFile;
              if (!filePath || syncFile.current || !prepareSync(filePath, syncAfterSave)) return;
              if (!propsDirty) {
                vscode.postMessage({ type: "syncDocument", filePath });
              }
              syncFile.current = filePath;
              setSyncBusy(true);
              setActionError(false);
              setActionStatus("Queuing document sync…");
            }}
            onRestoreDocument={() => {
              const filePath = displayState.propertiesFile;
              if (!filePath || restoreFile.current || !displayState.hasDocumentBackup ||
                propsDirty || pendingPropSaves.current.size || taskPendingRef.current.length ||
                addingProp || removingProp || suggestionBusy || syncBusy || syncAllBusy) return;
              restoreFile.current = filePath;
              setRestoreBusy(true);
              setActionError(false);
              setActionStatus("Restoring document…");
              vscode.postMessage({ type: "restoreDocument", filePath });
            }}
            onRefreshProjectHealth={() => {
              if (displayState.projectHealthLoading) return;
              setState((current) => current && { ...current, projectHealthLoading: true });
              vscode.postMessage({ type: "refreshProjectHealth" });
            }}
            onSyncAll={() => {
              if (syncAllBusy || !prepareSync(displayState.propertiesFile, syncAllAfterSave)) return;
              if (!propsDirty) {
                vscode.postMessage({ type: "syncAll" });
              }
              setSyncAllBusy(true);
              setSyncAllError(false);
              setSyncAllStatus("Queuing documentation sync…");
            }}
            onOpenFinding={(i) => {
              if (pendingHealthRequest.current) return;
              const requestId = ++healthRequestId.current;
              pendingHealthRequest.current = requestId;
              setHealthActionStatus(displayState.documentHealth?.findings[i]?.target.kind === "document" ? "Generating documentation…" : "");
              setHealthActionError(false);
              vscode.postMessage({ type: "openHealthFinding", index: i, requestId, revision: displayState.documentHealthRevision });
            }}
            onOpenFile={(i) => {
              vscode.postMessage({ type: "openProjectHealthFile", index: i, revision: displayState.projectHealthRevision });
            }}
          />
          <BugsPanel
            state={displayState}
            hidden={settingsOpen || activeTab !== "bugs"}
            onRefresh={() => {
              if (displayState.bugsLoading) return;
              setState((current) => current && { ...current, bugsLoading: true });
              vscode.postMessage({ type: "refreshBugs" });
            }}
            onOpen={(i, location, target) => {
              vscode.postMessage({ type: "openBug", index: i, location, target, revision: displayState.bugsRevision });
            }}
          />
          <SettingsPanel
            state={displayState}
            loading={!state && !initializationError}
            hidden={!settingsOpen}
            onBack={() => setSettingsOpen(false)}
            pendingSettings={pendingSettings}
            pendingBrowses={pendingBrowses}
            settingStatuses={settingStatuses}
            analyzingScheduler={analyzingScheduler}
            schedulerAnalysisError={schedulerAnalysisError}
            onAnalyzeScheduler={() => {
              if (analyzingScheduler) return;
              setAnalyzingScheduler(true);
              setSchedulerAnalysisError("");
              vscode.postMessage({ type: "reanalyzeSchedulerDefaults" });
            }}
            onSaveSetting={saveSetting}
            onBrowseDirectory={browseDirectory}
            onSettingDirty={(key) => {
              setSettingStatuses((current) => ({
                ...current,
                [key]: { text: "Unsaved changes", error: false },
              }));
            }}
            onSettingClean={(key) => {
              setSettingStatuses((current) => {
                const next = { ...current };
                delete next[key];
                return next;
              });
            }}
          />
        </>
      )}
      <div className="panel-bottom" hidden={settingsOpen}>
        {(!initializationError || state) && (
          state ? (
            <footer className="panel-footer">
              <PendingSyncs files={state.pendingFiles} currentFile={state.currentFile} />
              <WatcherStatus
                watcher={state.watcher}
                target="source"
                busy={watcherBusy.source}
                controlError={watcherControlError.source}
                onToggle={() => toggleWatcher("source")}
              />
              <WatcherStatus
                watcher={state.documentationWatcher}
                target="documentation"
                busy={watcherBusy.documentation}
                controlError={watcherControlError.documentation}
                onToggle={() => toggleWatcher("documentation")}
              />
            </footer>
          ) : (
            <footer
              className="panel-footer"
              aria-busy="true"
              dangerouslySetInnerHTML={{ __html: loadingFooter }}
            />
          )
        )}
        <PanelTabs
          activeTab={activeTab}
          bugCount={state?.bugs?.bugs.length}
          healthCount={healthIssues.count}
          healthSeverity={healthIssues.severity}
          saveStatus={saveStatus}
          saveError={saveError}
          onChange={setActiveTab}
        />
      </div>
    </main>
  );
}
function HealthEditorApp() {
  const [edit, setEdit] = useState<{
    description: string;
    exampleLabel: string;
    expectedExample: string;
    content: string;
    functionSource?: string;
    functionLanguage?: "javascript" | "typescript";
    unsupportedReason?: string;
    busy: boolean;
    error?: string;
  }>();

  useEffect(() => {
    const onMessage = (event: MessageEvent<PanelMessage>) => {
      const message = event.data;
      if (!message || typeof message !== "object") return;
      if (message.type === "healthEditorInit" &&
        typeof message.content === "string") {
        setEdit({
          description: typeof message.description === "string" ? message.description : "",
          exampleLabel: typeof message.exampleLabel === "string" ? message.exampleLabel : "Expected Markdown example",
          expectedExample: typeof message.expectedExample === "string" ? message.expectedExample : "",
          content: message.content,
          functionSource: typeof message.functionSource === "string" ? message.functionSource : undefined,
          functionLanguage: message.functionLanguage === "javascript" || message.functionLanguage === "typescript"
            ? message.functionLanguage : undefined,
          unsupportedReason: typeof message.unsupportedReason === "string" ? message.unsupportedReason : undefined,
          busy: false,
        });
      } else if (message.type === "healthEditorSaveError") {
        setEdit((current) => current && { ...current, busy: false, error: String(message.error) });
      }
    };
    window.addEventListener("message", onMessage);
    vscode.postMessage({ type: "ready" });
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!edit) return <p>Loading issue editor…</p>;
  return (
    <>
      <OverlayScrollbar fullPage />
      <HealthIssueEditor
        description={edit.description}
        exampleLabel={edit.exampleLabel}
        expectedExample={edit.expectedExample}
        content={edit.content}
        functionSource={edit.functionSource}
        functionLanguage={edit.functionLanguage}
        busy={edit.busy}
        error={edit.error}
        unsupportedReason={edit.unsupportedReason}
        onCancel={() => vscode.postMessage({ type: "cancel" })}
        onSave={(content) => {
          setEdit((current) => current && { ...current, busy: true, error: undefined });
          vscode.postMessage({ type: "save", content });
        }}
      />
    </>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Missing documentation panel root element.");
if (rootElement.dataset.healthEditor === "true") {
  document.documentElement.classList.add("health-editor-window");
  createRoot(rootElement).render(<HealthEditorApp />);
} else {
  createRoot(rootElement).render(<DocPanelApp />);
}
