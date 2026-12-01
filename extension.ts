import * as vscode from "vscode";
import { startSourceWatcher } from "./fileWatchers/srcWatcher";
import { startDocumentationWatcher } from "./fileWatchers/docWatcher";
import {
  initConstants,
  knownHashes,
  //knownDocInputHashes,
  reloadConstants,
  resetSourceProjects,
} from "./fileWatchers/constants";
import {
  createHeaderCodeLensProvider,
  createHeaderCompletionProvider,
  createHeaderQuickFixProvider,
  updateHeaderDiagnostics,
} from "./fileWatchers/editorFeatures";
import { syncAllDocumentation } from "./fileWatchers/fileEvents";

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
    vscode.languages.registerCompletionItemProvider(
      LANGUAGE_SELECTORS,
      createHeaderCompletionProvider(),
      ":",
      " ",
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
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (!event.affectsConfiguration("source-doc-watcher")) return;

      reloadConstants();
      //knownDocInputHashes.clear();
      knownHashes.clear();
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

  const diagnostics =
    vscode.languages.createDiagnosticCollection("source-doc-watcher");
  context.subscriptions.push(diagnostics);

  for (const doc of vscode.workspace.textDocuments) {
    updateHeaderDiagnostics(doc, diagnostics);
  }

  context.subscriptions.push(
    vscode.workspace.onDidOpenTextDocument((doc) =>
      updateHeaderDiagnostics(doc, diagnostics),
    ),
    vscode.workspace.onDidChangeTextDocument((event) =>
      updateHeaderDiagnostics(event.document, diagnostics),
    ),
    vscode.workspace.onDidCloseTextDocument((doc) =>
      diagnostics.delete(doc.uri),
    ),
    vscode.languages.registerCodeActionsProvider(
      LANGUAGE_SELECTORS,
      createHeaderQuickFixProvider(),
      { providedCodeActionKinds: [vscode.CodeActionKind.QuickFix] },
    ),
    vscode.commands.registerCommand("source-doc-watcher.syncAll", async () => {
      if (!vscode.workspace.workspaceFolders?.length) return;
      const count = await syncAllDocumentation();
      void vscode.window.showInformationMessage(
        `Queued ${count} source files for documentation sync.`,
      );
    }),
  );
}
