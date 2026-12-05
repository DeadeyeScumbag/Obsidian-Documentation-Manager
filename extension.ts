import * as vscode from "vscode";
import {
  codeLensChangeEmitter,
  getActiveWorkspaceFolder,
  initConstants,
  reloadConstants,
  resetSourceProjects,
} from "./src/config";
import {
  syncFileDocumentation,
  syncAllDocumentation,
  syncDocumentationForComponentType,
  openPropsEditor,
} from "./src/commands";
import { clearKnownHashes } from "./src/fileSync/indexing";
import {
  reconfigureDocumentationWatcher,
  reconfigureSourceWatcher,
  startDocumentationWatcher,
  startSourceWatcher,
} from "./src/fileSync/fileWatchers";
import {
  createHeaderCodeLensProvider,
  getPairedMarkdownPath,
} from "./src/editorFeatures";

const COMMENT_PATTERN = /\/\/[^\r\n]*|\/\*[\s\S]*?\*\//g;
const OBSIDIAN_URI_PATTERN = /obsidian:\/\/[^\s*]+/g;
const LANGUAGE_SELECTORS = [
  { language: "typescript" },
  { language: "typescriptreact" },
];

function reloadWorkspaceState(resource?: vscode.Uri): void {
  reloadConstants(resource);
  clearKnownHashes();
  resetSourceProjects();
  codeLensChangeEmitter.fire();
}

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
  const activeResource = vscode.window.activeTextEditor?.document.uri;
  initConstants(activeResource);
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-doc-watcher.syncComponentDocumentation",
      (componentType: string) =>
        syncDocumentationForComponentType(componentType),
    ),
  );

  const startWatchers = async () => {
    if (!vscode.workspace.workspaceFolders?.length) {
      return false;
    }
    reloadWorkspaceState(vscode.window.activeTextEditor?.document.uri);
    await startSourceWatcher(context);
    startDocumentationWatcher(context);
    await syncAllDocumentation();
    return true;
  };

  if (!(await startWatchers())) {
    const disposable = vscode.workspace.onDidChangeWorkspaceFolders(
      async () => {
        if (await startWatchers()) {
          disposable.dispose();
        }
      },
    );
    context.subscriptions.push(disposable);
  }

  let activeProjectRoot =
    getActiveWorkspaceFolder()?.uri.fsPath;
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor((editor) => {
      const nextProjectRoot = getActiveWorkspaceFolder(
        editor?.document.uri,
      )?.uri.fsPath;
      if (!nextProjectRoot || nextProjectRoot === activeProjectRoot) return;

      activeProjectRoot = nextProjectRoot;
      void (async () => {
        reloadWorkspaceState(editor?.document.uri);
        await reconfigureSourceWatcher();
        await reconfigureDocumentationWatcher();
        await syncAllDocumentation();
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
  );

  context.subscriptions.push(
    vscode.languages.registerCodeLensProvider(
      LANGUAGE_SELECTORS,
      createHeaderCodeLensProvider(),
    ),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand(
      "obsidian-comment-links.open",
      async (url: string) => {
        await vscode.env.openExternal(vscode.Uri.parse(url));
      },
    ),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-doc-watcher.noopCodeLens",
      () => undefined,
    ),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-doc-watcher.openPropEditor",
      (markdownPath?: string) => {
        const activeDocument = vscode.window.activeTextEditor?.document;
        const pairedPath =
          markdownPath ??
          (activeDocument &&
          (activeDocument.languageId === "typescript" ||
            activeDocument.languageId === "typescriptreact")
            ? getPairedMarkdownPath(activeDocument)
            : undefined);
        if (!pairedPath) {
          void vscode.window.showErrorMessage(
            "Open a source file with a paired Markdown document first.",
          );
          return;
        }
        return openPropsEditor(pairedPath);
      },
    ),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("source-doc-watcher.sync", async () => {
      const document = vscode.window.activeTextEditor?.document;
      if (!document) {
        void vscode.window.showErrorMessage(
          "Open a source file to generate or update its documentation.",
        );
        return;
      }

      try {
        const relativePath = await syncFileDocumentation(document);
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
  );

  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (!event.affectsConfiguration("source-doc-watcher")) return;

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
        reloadWorkspaceState(vscode.window.activeTextEditor?.document.uri);
      } catch (error) {
        console.error("Failed to reload extension settings:", error);
        void vscode.window.showErrorMessage(
          "Failed to reload extension settings. Check the Extension Host output.",
        );
        return;
      }

      void (async () => {
        if (sourceRootsChanged) await reconfigureSourceWatcher();
        if (documentationPathsChanged) {
          await reconfigureDocumentationWatcher();
        }
        const count = await syncAllDocumentation();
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
      })().catch((error: unknown) => {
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

  context.subscriptions.push(
    new vscode.Disposable(() => resetSourceProjects()),
  );

  const provider: vscode.DocumentLinkProvider = {
    provideDocumentLinks: createDocumentLinks,
  };

  context.subscriptions.push(
    vscode.languages.registerDocumentLinkProvider(LANGUAGE_SELECTORS, provider),
  );

  const generateAllDocumentation = async () => {
    if (!vscode.workspace.workspaceFolders?.length) return;
    try {
      const count = await syncAllDocumentation();
      void vscode.window.showInformationMessage(
        `Queued ${count} source files for documentation sync.`,
      );
    } catch (error) {
      console.error("Failed to queue full documentation sync:", error);
      void vscode.window.showErrorMessage(
        "Failed to queue full documentation sync.",
      );
    }
  };

  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-doc-watcher.syncAll",
      generateAllDocumentation,
    ),
    vscode.commands.registerCommand(
      "source-doc-watcher.generateAll",
      generateAllDocumentation,
    ),
  );
}
