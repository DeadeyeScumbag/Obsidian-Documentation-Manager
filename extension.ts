import * as vscode from "vscode";
import path from "node:path";
import { createDeferredDashboardProvider } from "./src/views/dashboardProvider";
import {
  applyAnalyzedSchedulerOverrides,
  initializeSchedulerDefaults,
  reanalyzeSchedulerDefaults,
} from "./src/config/schedulerDefaults";
import {
  createDefaultTemplates,
  getExistingDefaultTemplates,
  initializeDefaultTemplates,
} from "./src/commands/defaultTemplates";
import { getErrorMessage } from "./src/errorMessage";
import { initializeDocumentBackups } from "./src/fileSync/markdown/documentBackups";
import { initializeGitHubBugIssues, refreshGitHubBugIssues } from "./src/fileSync/markdown/githubBugIssues";

const COMMENT_PATTERN = /\/\/[^\r\n]*|\/\*[\s\S]*?\*\//g;
const OBSIDIAN_URI_PATTERN = /obsidian:\/\/[^\s*]+/g;
const LANGUAGE_SELECTORS = [
  { language: "typescript" },
  { language: "typescriptreact" },
];

let saveSyncState: (() => Promise<void>) | undefined;

/**
 * Creates editor links for Obsidian URIs found in source comments.
 * @param document The source document to inspect.
 * @returns The document links.
 */
function createDocumentLinks(
  document: vscode.TextDocument,
): vscode.DocumentLink[] {
  const links: vscode.DocumentLink[] = [];

  for (const commentMatch of document.getText().matchAll(COMMENT_PATTERN)) {
    const comment = commentMatch[0];
    const commentStart = commentMatch.index ?? 0;

    for (const uriMatch of comment.matchAll(OBSIDIAN_URI_PATTERN)) {
      const rawUri = uriMatch[0].replace(/[),.;]+$/, "");
      const start = commentStart + (uriMatch.index ?? 0);
      const range = new vscode.Range(
        document.positionAt(start),
        document.positionAt(start + rawUri.length),
      );
      const commandUri = vscode.Uri.parse(
        `command:obsidian-comment-links.open?${encodeURIComponent(
          JSON.stringify([rawUri]),
        )}`,
      );

      links.push(new vscode.DocumentLink(range, commandUri));
    }
  }

  return links;
}

/**
 * Activates the extension and initializes necessary components.
 * @param context The extension context provided by VS Code.
 * @returns A promise that resolves when the extension has been fully activated.
 * @environment Needs review. Observed imports: `vscode`, `node:path`, `./src/commands/defaultTemplates`, `./src/errorMessage`, `./src/config/schedulerDefaults`, `./src/views/dashboardProvider`, `./src/commands/documentationHealth`, `./src/commands/jsDocGenerator`, `./src/commands/jsDocEdits`.
 */
export async function activate(
  context: vscode.ExtensionContext,
): Promise<void> {
  initializeDocumentBackups(context.workspaceState);
  const started = performance.now();
  const profile = (phase: string) => {
    if (context.extensionMode === vscode.ExtensionMode.Development) {
      console.info(
        `[ODM startup] ${phase}: ${Math.round(performance.now() - started)} ms`,
      );
    }
  };
  let runtimePromise: ReturnType<typeof loadRuntime> | undefined;
  let workspaceReady: Promise<void> | undefined;
  let analyzingSchedulerDefaults = false;
  let applyingSchedulerDefaults = false;
  const deferredConfigurationChanges: vscode.ConfigurationChangeEvent[] = [];
  let settingsTabActive = false;
  let pendingDocumentPropertiesSync = false;
  let configurationWork: Promise<void> = Promise.resolve();
  let propertiesSync: Promise<boolean> | undefined;
  let dashboardProvider:
    | import("./src/views/documentationPanel").DocumentationPanelProvider
    | undefined;
  let schedulerOutput: vscode.OutputChannel | undefined;
  const defaultTemplatePath = path.join(
    context.extensionUri.fsPath,
    "templates",
  );
  const initializeTemplates = async (
    runtime: Awaited<ReturnType<typeof loadRuntime>>,
  ) => {
    try {
      await initializeDefaultTemplates(
        defaultTemplatePath,
        runtime.config.templateRoot,
      );
      runtime.config.reloadComponentKinds();
    } catch (error) {
      console.error("Failed to initialize default templates:", error);
      void vscode.window.showWarningMessage(
        `Failed to initialize default templates: ${getErrorMessage(error)}. Run ODM: Re-create Default Templates to retry.`,
      );
    }
  };
  const getRuntime = async () => {
    const runtime = await (runtimePromise ??= loadRuntime().then((loaded) => {
      profile("runtime loaded");
      return loaded;
    }));
    if (vscode.workspace.workspaceFolders?.length) {
      workspaceReady ??= (async () => {
        try {
          const folder =
            runtime.config.getActiveWorkspaceFolder() ??
            vscode.workspace.workspaceFolders?.[0];
          if (folder)
            await initializeSchedulerDefaults(
              context.globalState,
              folder.uri.fsPath,
            );
        } catch (error) {
          console.error("Failed to determine scheduler defaults:", error);
          void vscode.window.showWarningMessage(
            "Could not benchmark workspace storage; standard scheduler defaults will be used.",
          );
        }
        runtime.config.initConstants(
          vscode.window.activeTextEditor?.document.uri,
        );
        await initializeTemplates(runtime);
      })();
      await workspaceReady;
    }
    return runtime;
  };
  const configurationGroups: {
    title: string;
    properties: Record<string, unknown>;
  }[] = context.extension.packageJSON.contributes.configuration;
  context.subscriptions.push(
    initializeGitHubBugIssues(context.workspaceState, async (root, sources) => {
      const runtime = await getRuntime();
      if (runtime.config.projectRoot !== root) return false;
      const { fsStat } = await import("./src/fileSync/fileSystem");
      const { isInsideRoot } = await import("./src/fileSync/paths");
      for (const source of sources) {
        const absolute = path.resolve(root, source);
        if (!runtime.config.srcRoots.some((sourceRoot) => isInsideRoot(sourceRoot, absolute)) ||
            !runtime.watchers.isWatchedFile(absolute) || runtime.watchers.shouldIgnorePath(absolute))
          continue;
        const stats = await fsStat(absolute);
        if (runtime.config.projectRoot !== root) return false;
        if (stats?.isFile())
          void runtime.scheduling.queueFileEvent(source, stats, false, 0, true);
      }
    }),
    vscode.commands.registerCommand("source-doc-watcher.refreshGitHubBugs", async () => {
      try {
        await getRuntime();
        await refreshGitHubBugIssues();
      } catch (error) {
        console.error("Failed to refresh GitHub bugs:", error);
        void vscode.window.showErrorMessage(`Failed to refresh GitHub bugs: ${getErrorMessage(error)}`);
      }
    }),
  );
  const documentPropertyKeys = Object.keys(
    configurationGroups.find((group) => group.title === "Document Properties")
      ?.properties ?? {},
  );
  const otherSettingKeys = configurationGroups
    .filter((group) => group.title !== "Document Properties")
    .flatMap((group) => Object.keys(group.properties));
  const handleConfigurationChange = (
    event: vscode.ConfigurationChangeEvent,
  ) => {
    if (applyingSchedulerDefaults) {
      deferredConfigurationChanges.push(event);
      return;
    }
    if (!event.affectsConfiguration("source-doc-watcher")) return;
    if (!vscode.workspace.workspaceFolders?.length) return;
    const documentPropertiesChanged = documentPropertyKeys.some((key) =>
      event.affectsConfiguration(key),
    );
    const deferProperties = settingsTabActive && documentPropertiesChanged;
    const otherSettingsChanged = otherSettingKeys.some((key) =>
      event.affectsConfiguration(key),
    );
    const resource = vscode.window.activeTextEditor?.document.uri;
    if (deferProperties) pendingDocumentPropertiesSync = true;
    configurationWork = configurationWork
      .then(() => getRuntime())
      .then(async (runtime) => {
        if (deferProperties) {
          await runtime.commands.takeSyncSnapshot(
            context.workspaceState,
            runtime.config.projectRoot,
          );
        }
        const includeWhereUsedChanged = event.affectsConfiguration(
          "source-doc-watcher.includeWhereUsed",
        );
        const sourceRootsChanged = event.affectsConfiguration(
          "source-doc-watcher.sourceRoots",
        );
        const documentationPathsChanged =
          event.affectsConfiguration("source-doc-watcher.docRoot") ||
          event.affectsConfiguration("source-doc-watcher.templateRoot");

        try {
          if (deferProperties && !otherSettingsChanged) {
            runtime.config.reloadDocumentPropertyConstants(resource);
            await runtime.commands.deferDocumentPropertiesSync();
            return;
          }
          if (sourceRootsChanged) {
            await runtime.config.initializeSourceRoots(resource);
          }
          runtime.reloadWorkspaceState(resource);
        } catch (error) {
          console.error("Failed to reload extension settings:", error);
          void vscode.window.showErrorMessage(
            "Failed to reload extension settings. Check the Extension Host output.",
          );
          return;
        }

        if (sourceRootsChanged) {
          await runtime.watchers.reconfigureSourceWatcher();
        } else {
          await runtime.watchers.refreshSourceDetection(resource);
        }
        if (documentationPathsChanged) {
          await runtime.watchers.reconfigureDocumentationWatcher();
        }
        if (deferProperties) {
          await runtime.commands.deferDocumentPropertiesSync();
          if (!otherSettingsChanged) return;
        }
        const count = await runtime.commands.syncAllDocumentation();
        if (includeWhereUsedChanged) {
          void vscode.window.showInformationMessage(
            `Queued ${count} source files to apply the whereUsed setting.`,
          );
        } else if (sourceRootsChanged || documentationPathsChanged) {
          void vscode.window.showInformationMessage(
            `Queued ${count} source files after watcher paths changed.`,
          );
        } else {
          void vscode.window.showInformationMessage(
            `Queued ${count} source files after configuration changed.`,
          );
        }
      })
      .catch((error: unknown) => {
        console.error(
          "Failed to apply watcher configuration and sync documentation:",
          error,
        );
        void vscode.window.showErrorMessage(
          `Failed to apply watcher settings or queue documentation sync: ${getErrorMessage(error)}`,
        );
      });
  };
  const flushDocumentPropertiesSync = (): Promise<boolean> => {
    if (propertiesSync) return propertiesSync;
    const request = (async () => {
      let flushed = false;
      do {
        let work: Promise<void>;
        do {
          work = configurationWork;
          await work;
        } while (work !== configurationWork);
        if (!pendingDocumentPropertiesSync) return flushed;
        const runtime = await getRuntime();
        pendingDocumentPropertiesSync = false;
        runtime.scheduling.setDeferredFileEvents([]);
        try {
          await runtime.commands.syncAllDocumentation();
          flushed = true;
        } catch (error) {
          pendingDocumentPropertiesSync = true;
          try {
            await runtime.commands.deferDocumentPropertiesSync();
          } catch (queueError) {
            console.error(
              "Failed to restore pending document property syncs:",
              queueError,
            );
          }
          throw error;
        }
      } while (!settingsTabActive);
      return flushed;
    })();
    propertiesSync = request.finally(() => {
      propertiesSync = undefined;
    });
    return propertiesSync;
  };

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      "source-doc-watcher.dashboard",
      createDeferredDashboardProvider(
        context.extensionUri,
        async () => {
          const runtime = await getRuntime();
          dashboardProvider = new runtime.views.DocumentationPanelProvider(
            context.extension.packageJSON.contributes.configuration,
            context.extensionUri,
            profile,
            context.workspaceState,
            context.extension.packageJSON.version,
          );
          return dashboardProvider;
        },
        profile,
      ),
      { webviewOptions: { retainContextWhenHidden: true } },
    ),
    vscode.commands.registerCommand(
      "obsidian-comment-links.open",
      async (url: string) => {
        await vscode.env.openExternal(vscode.Uri.parse(url));
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.noopCodeLens",
      () => undefined,
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.dashboardTabChanged",
      async (settingsActive: boolean) => {
        settingsTabActive = settingsActive;
        if (!settingsActive) await flushDocumentPropertiesSync();
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.recreateDefaultTemplates",
      async () => {
        if (!vscode.workspace.workspaceFolders?.length) {
          void vscode.window.showErrorMessage(
            "Open a workspace folder to re-create default templates.",
          );
          return;
        }
        try {
          const runtime = await getRuntime();
          const destination = runtime.config.templateRoot;
          const existing = await getExistingDefaultTemplates(
            defaultTemplatePath,
            destination,
          );
          let replaceExisting = false;
          if (existing.length) {
            const choice = await vscode.window.showWarningMessage(
              "Replace existing default templates? This may update generated documentation.",
              { modal: true },
              "Replace Existing",
              "Create Missing Only",
            );
            if (!choice) return;
            replaceExisting = choice === "Replace Existing";
          }
          const count = await createDefaultTemplates(
            defaultTemplatePath,
            destination,
            replaceExisting,
          );
          runtime.config.reloadComponentKinds();
          void vscode.window.showInformationMessage(
            `Created ${count} default templates.`,
          );
        } catch (error) {
          console.error("Failed to re-create default templates:", error);
          void vscode.window.showErrorMessage(
            `Failed to re-create default templates: ${getErrorMessage(error)}`,
          );
        }
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.reanalyzeSchedulerDefaults",
      async () => {
        if (analyzingSchedulerDefaults) {
          void vscode.window.showInformationMessage(
            "Scheduler analysis is already running.",
          );
          return false;
        }
        if (!vscode.workspace.workspaceFolders?.length) {
          void vscode.window.showErrorMessage(
            "Open a workspace folder to analyze scheduler defaults.",
          );
          return false;
        }
        analyzingSchedulerDefaults = true;
        try {
          const runtime = await getRuntime();
          const folder =
            runtime.config.getActiveWorkspaceFolder() ??
            vscode.workspace.workspaceFolders?.[0];
          if (!folder) throw new Error("No workspace folder is available.");
          const defaults = await reanalyzeSchedulerDefaults(
            context.globalState,
            folder.uri.fsPath,
          );
          const activeFolder =
            runtime.config.getActiveWorkspaceFolder() ??
            vscode.workspace.workspaceFolders?.[0];
          if (!activeFolder)
            throw new Error("No workspace folder is available.");
          const configuration = vscode.workspace.getConfiguration(
            "source-doc-watcher",
            activeFolder.uri,
          );
          const target =
            (vscode.workspace.workspaceFolders?.length ?? 0) > 1
              ? vscode.ConfigurationTarget.WorkspaceFolder
              : vscode.ConfigurationTarget.Workspace;
          applyingSchedulerDefaults = true;
          try {
            await applyAnalyzedSchedulerOverrides(
              configuration,
              target,
              defaults,
            );
          } finally {
            applyingSchedulerDefaults = false;
            const events = deferredConfigurationChanges.splice(0);
            if (events.length) {
              handleConfigurationChange({
                affectsConfiguration: (section, scope) =>
                  events.some((event) =>
                    event.affectsConfiguration(section, scope),
                  ),
              });
            }
            const currentFolder =
              runtime.config.getActiveWorkspaceFolder() ??
              vscode.workspace.workspaceFolders?.[0];
            if (currentFolder)
              runtime.config.reloadSchedulerConstants(currentFolder.uri);
          }
          void vscode.window.showInformationMessage(
            "Scheduler defaults re-analyzed and applied.",
          );
          return true;
        } catch (error) {
          console.error("Failed to re-analyze scheduler defaults:", error);
          if (!schedulerOutput) {
            schedulerOutput = vscode.window.createOutputChannel("ODM");
            context.subscriptions.push(schedulerOutput);
          }
          schedulerOutput.appendLine(
            `Failed to re-analyze scheduler defaults: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`,
          );
          schedulerOutput.show(true);
          void vscode.window.showErrorMessage(
            `Failed to re-analyze scheduler defaults: ${getErrorMessage(error)}`,
          );
          return false;
        } finally {
          analyzingSchedulerDefaults = false;
        }
      },
    ),
    vscode.languages.registerDocumentLinkProvider(LANGUAGE_SELECTORS, {
      provideDocumentLinks: createDocumentLinks,
    }),
    vscode.commands.registerCommand(
      "source-doc-watcher.syncComponentDocumentation",
      async (componentType: string) => {
        const { commands } = await getRuntime();
        return commands.syncDocumentationForComponentType(componentType);
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.openPropEditor",
      async (markdownPath?: string) => {
        const { commands, editorFeatures } = await getRuntime();
        const activeDocument = vscode.window.activeTextEditor?.document;
        const pairedPath =
          markdownPath ??
          (activeDocument &&
          (activeDocument.languageId === "typescript" ||
            activeDocument.languageId === "typescriptreact")
            ? editorFeatures.getPairedMarkdownPath(activeDocument)
            : undefined);
        if (!pairedPath) {
          void vscode.window.showErrorMessage(
            "Open a source file with a paired Markdown document first.",
          );
          return;
        }
        const sourcePath =
          activeDocument &&
          (activeDocument.languageId === "typescript" ||
            activeDocument.languageId === "typescriptreact") &&
          editorFeatures.getPairedMarkdownPath(activeDocument) === pairedPath
            ? activeDocument.uri.fsPath
            : undefined;
        return commands.openPropsEditor(pairedPath, sourcePath);
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.auditDocumentation",
      async () => {
        try {
          await getRuntime();
          const { auditDocumentation } =
            await import("./src/commands/documentationHealth");
          await auditDocumentation();
        } catch (error) {
          console.error("Failed to check documentation health:", error);
          void vscode.window.showErrorMessage(
            `Failed to check documentation health: ${getErrorMessage(error)}`,
          );
        }
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.generateJsDocs",
      async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
          void vscode.window.showErrorMessage(
            "Open a source file to generate JSDoc comments.",
          );
          return;
        }
        if (
          ![
            "typescript",
            "typescriptreact",
            "javascript",
            "javascriptreact",
          ].includes(editor.document.languageId)
        ) {
          void vscode.window.showErrorMessage(
            "JSDoc generation supports TypeScript and JavaScript files.",
          );
          return;
        }

        try {
          const { getMissingJsDocInsertions } =
            await import("./src/commands/jsDocGenerator");
          const insertions = getMissingJsDocInsertions(
            editor.document.getText(),
            editor.document.fileName,
          );
          if (!insertions.length) {
            void vscode.window.showInformationMessage(
              "All functions in this file already have complete JSDoc parameter and return tags.",
            );
            return;
          }
          const applied = await editor.edit((editBuilder) => {
            for (const insertion of insertions) {
              editBuilder.insert(
                editor.document.positionAt(insertion.position),
                insertion.text,
              );
            }
          });
          if (!applied) {
            void vscode.window.showErrorMessage(
              "Could not apply generated JSDoc comments.",
            );
            return;
          }
          void vscode.window.showInformationMessage(
            `Added or completed JSDoc for ${insertions.length} function(s).`,
          );
        } catch (error) {
          console.error("Failed to generate JSDoc comments:", error);
          void vscode.window.showErrorMessage(
            `Failed to generate JSDoc comments: ${getErrorMessage(error)}`,
          );
        }
      },
    ),
    vscode.commands.registerCommand("source-doc-watcher.sync", async () => {
      const { commands } = await getRuntime();
      const document = vscode.window.activeTextEditor?.document;
      if (!document) {
        void vscode.window.showErrorMessage(
          "Open a source file to generate or update its documentation.",
        );
        return;
      }

      try {
        const relativePath = await commands.syncFileDocumentation(document);
        void vscode.window.showInformationMessage(
          `Queued documentation sync for ${relativePath}.`,
        );
      } catch (error) {
        console.error("Failed to queue active-file documentation sync:", error);
        void vscode.window.showErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to queue active-file documentation sync.",
        );
      }
    }),
    vscode.commands.registerCommand("source-doc-watcher.syncAll", () =>
      runFullSync(getRuntime),
    ),
    vscode.commands.registerCommand("source-doc-watcher.generateAll", () =>
      runFullSync(getRuntime),
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.repairObsidianLinks",
      async () => {
        try {
          const runtime = await getRuntime();
          if (!vscode.workspace.workspaceFolders?.length) {
            void vscode.window.showErrorMessage(
              "Open a workspace to repair documentation links.",
            );
            return;
          }
          await runtime.scheduling.initialize();
          const result = await runtime.scheduling.serializeFilesystemTask(
            runtime.commands.repairExistingObsidianLinks,
          );
          if (result) {
            void vscode.window.showInformationMessage(
              `Repaired ${result.links} link(s) in ${result.files} file(s).`,
            );
          }
        } catch (error) {
          console.error("Failed to repair documentation links:", error);
          void vscode.window.showErrorMessage(
            `Failed to repair documentation links: ${getErrorMessage(error)}`,
          );
        }
      },
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.rescanSourceRoots",
      async () => {
        try {
          const runtime = await getRuntime();
          const roots = await runtime.config.rescanSourceRoots(
            vscode.window.activeTextEditor?.document.uri,
          );
          if (!roots.length) {
            void vscode.window.showWarningMessage(
              "No source directories were detected; the tracked directory list was not changed.",
            );
            return;
          }
          void vscode.window.showInformationMessage(
            `Tracked source directories: ${roots.join(", ")}`,
          );
        } catch (error) {
          console.error("Failed to rescan source directories:", error);
          void vscode.window.showErrorMessage(
            "Failed to rescan source directories. Check the Extension Host output.",
          );
        }
      },
    ),
    vscode.workspace.onWillSaveTextDocument((event) => {
      if (
        event.document.uri.scheme !== "file" ||
        ![
          "typescript",
          "typescriptreact",
          "javascript",
          "javascriptreact",
        ].includes(event.document.languageId)
      )
        return;
      event.waitUntil(
        import("./src/commands/jsDocEdits")
          .then(({ getAutomaticJsDocTextEdits }) =>
            getAutomaticJsDocTextEdits(event.document),
          )
          .catch((error: unknown) => {
            console.error("Failed to generate JSDoc on save:", error);
            void vscode.window.showErrorMessage(
              `Failed to generate JSDoc on save: ${getErrorMessage(error)}`,
            );
            throw error;
          }),
      );
    }),
    vscode.workspace.onDidChangeConfiguration(handleConfigurationChange),
  );
  profile("dashboard provider registered");

  let workspaceListener: vscode.Disposable | undefined;
  let initializedWorkspaceKey: string | undefined;
  let initializingWorkspaceKey: string | undefined;
  const initializeForOpenWorkspace = () => {
    if (!vscode.workspace.workspaceFolders?.length) return;
    const workspaceKey = vscode.workspace.workspaceFolders
      .map((folder) => folder.uri.fsPath)
      .sort()
      .join("\n");
    if (
      initializedWorkspaceKey === workspaceKey ||
      initializingWorkspaceKey === workspaceKey
    )
      return;
    initializingWorkspaceKey = workspaceKey;
    workspaceListener?.dispose();
    workspaceListener = undefined;
    void getRuntime()
      .then((runtime) =>
        initializeRuntime(
          context,
          runtime,
          initializeTemplates,
          flushDocumentPropertiesSync,
          () => pendingDocumentPropertiesSync,
          async () => {
            settingsTabActive = false;
            await dashboardProvider?.waitForPendingSaves();
          },
        ).then(() => {
          initializedWorkspaceKey = workspaceKey;
        }),
      )
      .catch((error: unknown) => {
        if (initializingWorkspaceKey === workspaceKey) {
          initializingWorkspaceKey = undefined;
        }
        console.error(
          "Failed to initialize the documentation extension:",
          error,
        );
        void vscode.window.showErrorMessage(
          `Failed to initialize the documentation extension: ${getErrorMessage(error)}`,
        );
      })
      .finally(() => {
        if (initializingWorkspaceKey === workspaceKey) {
          initializingWorkspaceKey = undefined;
        }
      });
  };

  setTimeout(initializeForOpenWorkspace, 0);
  workspaceListener = vscode.workspace.onDidChangeWorkspaceFolders(() => {
    initializeForOpenWorkspace();
  });
  context.subscriptions.push(workspaceListener);
}

/**
 * Loads the extension runtime modules and exposes workspace reload operations.
 * @returns The loaded runtime.
 */
async function loadRuntime() {
  const [
    config,
    commands,
    indexing,
    scheduling,
    watchers,
    editorFeatures,
    views,
  ] = await Promise.all([
    import("./src/config"),
    import("./src/commands"),
    import("./src/fileSync/indexing"),
    import("./src/fileSync/scheduling"),
    import("./src/fileSync/fileWatchers"),
    import("./src/editorFeatures"),
    import("./src/views/documentationPanel"),
  ]);
  return {
    config,
    commands,
    indexing,
    scheduling,
    watchers,
    editorFeatures,
    views,
    reloadWorkspaceState(resource?: vscode.Uri) {
      config.reloadConstants(resource);
      indexing.clearKnownHashes();
      config.resetSourceProjects();
      config.codeLensChangeEmitter.fire();
    },
  };
}

/**
 * Queues a full documentation sync for the active workspace.
 * @param getRuntime Loads the extension runtime.
 * @returns A promise that resolves after the sync is queued or an error is reported.
 */
async function runFullSync(
  getRuntime: () => ReturnType<typeof loadRuntime>,
): Promise<void> {
  if (!vscode.workspace.workspaceFolders?.length) return;
  try {
    const { commands } = await getRuntime();
    const count = await commands.syncAllDocumentation(true);
    void vscode.window.showInformationMessage(
      `Queued ${count} source files for documentation sync.`,
    );
  } catch (error) {
    console.error("Failed to queue full documentation sync:", error);
    void vscode.window.showErrorMessage(
      `Failed to queue full documentation sync: ${getErrorMessage(error)}`,
    );
  }
}

/**
 * Initializes runtime providers, watchers, and workspace synchronization.
 * @param context The extension context.
 * @param runtime The loaded extension runtime.
 * @param initializeTemplates Initializes workspace templates.
 * @param flushDocumentPropertiesSync Flushes pending property synchronization.
 * @param isDocumentPropertiesSyncPending Checks for deferred property synchronization.
 * @param waitForDashboardSaves Waits for pending dashboard saves.
 * @returns A promise that resolves after runtime initialization.
 */
async function initializeRuntime(
  context: vscode.ExtensionContext,
  runtime: Awaited<ReturnType<typeof loadRuntime>>,
  initializeTemplates: (
    runtime: Awaited<ReturnType<typeof loadRuntime>>,
  ) => Promise<void>,
  flushDocumentPropertiesSync: () => Promise<boolean>,
  isDocumentPropertiesSyncPending: () => boolean,
  waitForDashboardSaves: () => Promise<void>,
): Promise<void> {
  context.subscriptions.push(
    vscode.languages.registerCodeLensProvider(
      LANGUAGE_SELECTORS,
      runtime.editorFeatures.createHeaderCodeLensProvider(),
    ),
    new vscode.Disposable(() => runtime.config.resetSourceProjects()),
  );

  const startWatchers = async () => {
    if (!vscode.workspace.workspaceFolders?.length) return false;
    const root = runtime.config.projectRoot;
    let snapshot: Awaited<ReturnType<typeof runtime.commands.takeSyncSnapshot>>;
    let snapshotAvailable = true;
    try {
      snapshot = await runtime.commands.takeSyncSnapshot(
        context.workspaceState,
        root,
      );
    } catch (error) {
      snapshotAvailable = false;
      console.error("Failed to load the source sync snapshot:", error);
      void vscode.window.showWarningMessage(
        "Failed to load the source sync snapshot; all source files will be checked.",
      );
    }

    let fingerprint: string | undefined;
    let checkpointAvailable = !snapshotAvailable;
    let checkpointEnabled = false;
    let checkpointQueued = false;
    let checkpointUnsafe = false;
    runtime.scheduling.setBeforeFilesystemTask(async () => {
      if (!checkpointAvailable) return;
      await runtime.commands.takeSyncSnapshot(context.workspaceState, root);
      checkpointAvailable = false;
    });

    const writeCheckpoint = async () => {
      if (
        checkpointUnsafe ||
        isDocumentPropertiesSyncPending() ||
        !fingerprint ||
        root !== runtime.config.projectRoot ||
        fingerprint !==
          (await runtime.commands.getSyncFingerprint(
            context.extension.packageJSON.version,
          )) ||
        isDocumentPropertiesSyncPending() ||
        root !== runtime.config.projectRoot
      ) {
        return;
      }
      await runtime.commands.saveSyncSnapshot(
        context.workspaceState,
        root,
        fingerprint,
      );
      checkpointAvailable = true;
    };
    const queueCheckpoint = () => {
      if (
        !checkpointEnabled ||
        checkpointQueued ||
        checkpointUnsafe ||
        isDocumentPropertiesSyncPending() ||
        !fingerprint ||
        !runtime.scheduling.isAcceptingEvents
      ) {
        return;
      }
      checkpointQueued = true;
      void runtime.scheduling
        .queueFilesystemCheckpoint(writeCheckpoint)
        .catch((error: unknown) => {
          console.error("Failed to save the source sync snapshot:", error);
          void vscode.window.showWarningMessage(
            "Failed to save the source sync snapshot.",
          );
        })
        .finally(() => {
          checkpointQueued = false;
        });
    };
    const stopCheckpointUpdates = runtime.scheduling.onDidFinishFilesystemTask(
      (success) => {
        if (!success) checkpointUnsafe = true;
        queueCheckpoint();
      },
    );
    context.subscriptions.push(new vscode.Disposable(stopCheckpointUpdates));

    await runtime.config.initializeSourceRoots(
      vscode.window.activeTextEditor?.document.uri,
    );
    runtime.reloadWorkspaceState(vscode.window.activeTextEditor?.document.uri);
    const { registerJsDocDiagnostics } =
      await import("./src/editorFeatures/jsDocDiagnostics");
    context.subscriptions.push(registerJsDocDiagnostics());
    await runtime.watchers.startSourceWatcher(context);
    runtime.watchers.startDocumentationWatcher(context);
    if (snapshotAvailable && root === runtime.config.projectRoot) {
      try {
        fingerprint = await runtime.commands.getSyncFingerprint(
          context.extension.packageJSON.version,
        );
      } catch (error) {
        console.error("Failed to fingerprint source sync settings:", error);
        void vscode.window.showWarningMessage(
          "Failed to check the source sync snapshot; all source files will be checked.",
        );
      }
    }

    const initialSync = runtime.commands
      .syncChangedDocumentation(
        fingerprint && snapshot?.fingerprint === fingerprint
          ? snapshot
          : undefined,
      )
      .then((count) => {
        void vscode.window.showInformationMessage(
          `Queued ${count} source files for initial documentation sync.`,
        );
      })
      .catch((error: unknown) => {
        checkpointUnsafe = true;
        console.error("Failed to queue initial documentation sync:", error);
        void vscode.window.showErrorMessage(
          `Failed to queue initial documentation sync: ${getErrorMessage(error)}`,
        );
      });
    void initialSync.then(() => {
      checkpointEnabled = true;
      queueCheckpoint();
    });
    saveSyncState = async () => {
      try {
        await waitForDashboardSaves();
        await flushDocumentPropertiesSync();
        await initialSync;
      } finally {
        checkpointEnabled = false;
        await runtime.scheduling.shutdownScheduling();
      }
      await writeCheckpoint();
    };
    return true;
  };

  if (!(await startWatchers())) {
    const disposable = vscode.workspace.onDidChangeWorkspaceFolders(
      async () => {
        if (await startWatchers()) disposable.dispose();
      },
    );
    context.subscriptions.push(disposable);
  }

  let activeProjectRoot = runtime.config.getActiveWorkspaceFolder()?.uri.fsPath;
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor((editor) => {
      const nextProjectRoot = runtime.config.getActiveWorkspaceFolder(
        editor?.document.uri,
      )?.uri.fsPath;
      if (!nextProjectRoot || nextProjectRoot === activeProjectRoot) return;

      activeProjectRoot = nextProjectRoot;
      void (async () => {
        if (await flushDocumentPropertiesSync()) {
          await runtime.scheduling.queueFilesystemCheckpoint(
            async () => undefined,
          );
        }
        await runtime.config.initializeSourceRoots(editor?.document.uri);
        runtime.reloadWorkspaceState(editor?.document.uri);
        await initializeTemplates(runtime);
        await runtime.watchers.reconfigureSourceWatcher();
        await runtime.watchers.reconfigureDocumentationWatcher();
        await runtime.commands.syncAllDocumentation();
      })().catch((error: unknown) => {
        console.error(
          "Failed to switch documentation workspace folder:",
          error,
        );
        void vscode.window.showErrorMessage(
          "Failed to switch the documentation workspace.",
        );
      });
    }),
    vscode.workspace.onDidRenameFiles((event) => {
      void handleSourceRootRenames(event.files, runtime).catch(
        (error: unknown) => {
          console.error("Failed to update source roots after rename:", error);
          void vscode.window.showErrorMessage(
            "Failed to update source roots after rename. Check the Extension Host output.",
          );
        },
      );
    }),
  );
}

/**
 * Deactivates the extension and performs necessary cleanup.
 * @returns A promise that resolves when the extension has been fully deactivated.
 * @environment
 */
export async function deactivate(): Promise<void> {
  if (!saveSyncState) return;
  try {
    await saveSyncState();
  } catch (error) {
    console.error("Failed to save the source sync snapshot:", error);
  } finally {
    saveSyncState = undefined;
  }
}

/**
 * Updates configured source roots and documentation paths after directory renames.
 * @param files The renamed paths.
 * @param runtime The loaded extension runtime.
 * @returns A promise that resolves after affected roots are updated.
 */
async function handleSourceRootRenames(
  files: readonly { oldUri: vscode.Uri; newUri: vscode.Uri }[],
  runtime: Awaited<ReturnType<typeof loadRuntime>>,
): Promise<void> {
  const {
    mapSourcePathToDocumentationPath,
    remapSourceRootsForDirectoryRename,
  } = await import("./src/fileSync/paths");
  const { rename } = await import("./src/fileSync/fileSystem");

  for (const { oldUri, newUri } of files) {
    const config = runtime.config.getWatcherConfig(newUri);
    const nextRoots = remapSourceRootsForDirectoryRename(
      config.srcRoots,
      config.projectRoot,
      oldUri.fsPath,
      newUri.fsPath,
    );
    if (nextRoots.every((root, index) => root === config.srcRoots[index])) {
      continue;
    }

    const oldAbsoluteRoots = config.srcRoots.map((root) =>
      path.resolve(config.projectRoot, root),
    );
    const newAbsoluteRoots = nextRoots.map((root) =>
      path.resolve(config.projectRoot, root),
    );
    const documentationMoves = new Map<string, string>();

    for (let index = 0; index < config.srcRoots.length; index++) {
      if (config.srcRoots[index] === nextRoots[index]) continue;

      const oldDocumentationPath = mapSourcePathToDocumentationPath(
        config.srcRoots[index],
        config.projectRoot,
        oldAbsoluteRoots,
      );
      const newDocumentationPath = mapSourcePathToDocumentationPath(
        nextRoots[index],
        config.projectRoot,
        newAbsoluteRoots,
      );
      if (oldDocumentationPath !== newDocumentationPath) {
        documentationMoves.set(oldDocumentationPath, newDocumentationPath);
      }
    }

    const { copyRenamedRootDefaults } =
      await import("./src/config/docProperties");
    const updatedDocProps = copyRenamedRootDefaults(
      config.docProps,
      config.srcRoots,
      nextRoots,
    );
    let updatedFrameworks = { ...config.rootFrameworks };
    let frameworksChanged = false;
    for (let index = 0; index < config.srcRoots.length; index++) {
      const oldRoot = config.srcRoots[index];
      const newRoot = nextRoots[index];
      if (oldRoot === newRoot || !Object.hasOwn(config.rootFrameworks, oldRoot))
        continue;
      if (
        Object.hasOwn(updatedFrameworks, newRoot) &&
        updatedFrameworks[newRoot] !== config.rootFrameworks[oldRoot]
      ) {
        throw new Error(
          `Conflicting framework overrides for source root "${newRoot}".`,
        );
      }
      updatedFrameworks = {
        ...updatedFrameworks,
        [newRoot]: config.rootFrameworks[oldRoot],
      };
      frameworksChanged = true;
    }

    for (const [oldPath, newPath] of documentationMoves) {
      await rename(
        path.resolve(config.projectRoot, config.docRoot),
        oldPath,
        newPath,
        "directory",
      );
    }

    if (updatedDocProps) {
      const folder = runtime.config.getActiveWorkspaceFolder(newUri);
      if (!folder)
        throw new Error("Open a workspace folder to update document defaults.");
      await vscode.workspace
        .getConfiguration("source-doc-watcher", folder.uri)
        .update(
          "docProps",
          updatedDocProps,
          (vscode.workspace.workspaceFolders?.length ?? 0) > 1
            ? vscode.ConfigurationTarget.WorkspaceFolder
            : vscode.ConfigurationTarget.Workspace,
        );
    }
    if (frameworksChanged) {
      const folder = runtime.config.getActiveWorkspaceFolder(newUri);
      if (!folder)
        throw new Error(
          "Open a workspace folder to update framework overrides.",
        );
      await vscode.workspace
        .getConfiguration("source-doc-watcher", folder.uri)
        .update(
          "rootFrameworks",
          updatedFrameworks,
          (vscode.workspace.workspaceFolders?.length ?? 0) > 1
            ? vscode.ConfigurationTarget.WorkspaceFolder
            : vscode.ConfigurationTarget.Workspace,
        );
    }
    await runtime.config.updateSourceRoots(nextRoots, newUri);
  }
}
