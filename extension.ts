import * as vscode from "vscode";
import path from "node:path";

const COMMENT_PATTERN = /\/\/[^\r\n]*|\/\*[\s\S]*?\*\//g;
const OBSIDIAN_URI_PATTERN = /obsidian:\/\/[^\s*]+/g;
const LANGUAGE_SELECTORS = [
  { language: "typescript" },
  { language: "typescriptreact" },
];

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

export async function activate(
  context: vscode.ExtensionContext,
): Promise<void> {
  let runtimePromise: ReturnType<typeof loadRuntime> | undefined;
  const getRuntime = () => (runtimePromise ??= loadRuntime());

  context.subscriptions.push(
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
        return commands.openPropsEditor(pairedPath);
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
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (!event.affectsConfiguration("source-doc-watcher")) return;
      if (!vscode.workspace.workspaceFolders?.length) return;
      void getRuntime()
        .then(async (runtime) => {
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
            if (sourceRootsChanged) {
              await runtime.config.initializeSourceRoots(
                vscode.window.activeTextEditor?.document.uri,
              );
            }
            runtime.reloadWorkspaceState(
              vscode.window.activeTextEditor?.document.uri,
            );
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
            await runtime.watchers.refreshSourceDetection();
          }
          if (documentationPathsChanged) {
            await runtime.watchers.reconfigureDocumentationWatcher();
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
            "Failed to apply watcher settings or queue documentation sync.",
          );
        });
    }),
  );

  let workspaceListener: vscode.Disposable | undefined;
  const initializeForOpenWorkspace = () => {
    if (!vscode.workspace.workspaceFolders?.length) return;
    workspaceListener?.dispose();
    workspaceListener = undefined;
    void getRuntime()
      .then((runtime) => initializeRuntime(context, runtime))
      .catch((error: unknown) => {
        console.error(
          "Failed to initialize the documentation extension:",
          error,
        );
        void vscode.window.showErrorMessage(
          "Failed to initialize the documentation extension.",
        );
      });
  };

  setTimeout(initializeForOpenWorkspace, 0);
  workspaceListener = vscode.workspace.onDidChangeWorkspaceFolders(() => {
    initializeForOpenWorkspace();
  });
  context.subscriptions.push(workspaceListener);
}

async function loadRuntime() {
  const [config, commands, indexing, watchers, editorFeatures, views] =
    await Promise.all([
      import("./src/config"),
      import("./src/commands"),
      import("./src/fileSync/indexing"),
      import("./src/fileSync/fileWatchers"),
      import("./src/editorFeatures"),
      import("./src/views/documentationPanel"),
    ]);
  if (vscode.workspace.workspaceFolders?.length) {
    config.initConstants(vscode.window.activeTextEditor?.document.uri);
  }

  return {
    config,
    commands,
    indexing,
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

async function runFullSync(
  getRuntime: () => ReturnType<typeof loadRuntime>,
): Promise<void> {
  if (!vscode.workspace.workspaceFolders?.length) return;
  try {
    const { commands } = await getRuntime();
    const count = await commands.syncAllDocumentation();
    void vscode.window.showInformationMessage(
      `Queued ${count} source files for documentation sync.`,
    );
  } catch (error) {
    console.error("Failed to queue full documentation sync:", error);
    void vscode.window.showErrorMessage(
      "Failed to queue full documentation sync.",
    );
  }
}

async function initializeRuntime(
  context: vscode.ExtensionContext,
  runtime: Awaited<ReturnType<typeof loadRuntime>>,
): Promise<void> {
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      "source-doc-watcher.dashboard",
      new runtime.views.DocumentationPanelProvider(
        context.extension.packageJSON.contributes.configuration,
      ),
    ),
    vscode.languages.registerCodeLensProvider(
      LANGUAGE_SELECTORS,
      runtime.editorFeatures.createHeaderCodeLensProvider(),
    ),
    new vscode.Disposable(() => runtime.config.resetSourceProjects()),
  );

  const startWatchers = async () => {
    if (!vscode.workspace.workspaceFolders?.length) return false;
    await runtime.config.initializeSourceRoots(
      vscode.window.activeTextEditor?.document.uri,
    );
    runtime.reloadWorkspaceState(
      vscode.window.activeTextEditor?.document.uri,
    );
    await runtime.watchers.startSourceWatcher(context);
    runtime.watchers.startDocumentationWatcher(context);
    void runtime.commands
      .syncAllDocumentation()
      .then((count) => {
        void vscode.window.showInformationMessage(
          `Queued ${count} source files for initial documentation sync.`,
        );
      })
      .catch((error: unknown) => {
        console.error("Failed to queue initial documentation sync:", error);
        void vscode.window.showErrorMessage(
          "Failed to queue initial documentation sync.",
        );
      });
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

  let activeProjectRoot =
    runtime.config.getActiveWorkspaceFolder()?.uri.fsPath;
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor((editor) => {
      const nextProjectRoot = runtime.config.getActiveWorkspaceFolder(
        editor?.document.uri,
      )?.uri.fsPath;
      if (!nextProjectRoot || nextProjectRoot === activeProjectRoot) return;

      activeProjectRoot = nextProjectRoot;
      void (async () => {
        await runtime.config.initializeSourceRoots(editor?.document.uri);
        runtime.reloadWorkspaceState(editor?.document.uri);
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

    for (const [oldPath, newPath] of documentationMoves) {
      await rename(
        path.resolve(config.projectRoot, config.docRoot),
        oldPath,
        newPath,
        "directory",
      );
    }

    await runtime.config.updateSourceRoots(nextRoots, newUri);
  }
}
