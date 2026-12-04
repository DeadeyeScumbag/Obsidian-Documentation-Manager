import * as vscode from "vscode";
import {
  codeLensChangeEmitter,
  initConstants,
  reloadConstants,
  resetSourceProjects,
} from "@Config";
import { syncAllDocumentation, openPropsEditor } from "@Commands";
import { knownHashes } from "@Indexing";
import { startDocumentationWatcher, startSourceWatcher } from "@FileWatchers";
import {
  createHeaderCodeLensProvider,
  getPairedMarkdownPath,
} from "@EditorFeatures";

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
  initConstants();
  const startWatchers = async () => {
    if (!vscode.workspace.workspaceFolders?.length) {
      return false;
    }
    initConstants();
    await startSourceWatcher(context);
    startDocumentationWatcher(context);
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
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (!event.affectsConfiguration("source-doc-watcher")) return;

      reloadConstants();
      //knownDocInputHashes.clear();
      knownHashes.clear();
      resetSourceProjects();
      codeLensChangeEmitter.fire();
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

  context.subscriptions.push(
    vscode.commands.registerCommand("source-doc-watcher.syncAll", async () => {
      if (!vscode.workspace.workspaceFolders?.length) return;
      const count = await syncAllDocumentation();
      void vscode.window.showInformationMessage(
        `Queued ${count} source files for documentation sync.`,
      );
    }),
  );
}
