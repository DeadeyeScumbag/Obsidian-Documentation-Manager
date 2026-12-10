import { existsSync } from "node:fs";
import path from "node:path";
import { Project } from "ts-morph";
import * as vscode from "vscode";
import { getWatcherConfig, sourceFileFilter } from "../config/config";
import { isInsideRoot } from "../fileSync/paths";
import {
  getExportedFunctions,
  getFunctionJsDocs,
} from "../fileSync/tsParsing/functionDeclarations";
import { getFunctionDescription } from "../fileSync/tsParsing/functions";
import {
  getParameterDescriptionChecks,
  hasReturnDescription,
} from "../fileSync/tsParsing/jsDocHealth";

const LANGUAGES = [
  "typescript",
  "typescriptreact",
  "javascript",
  "javascriptreact",
];

/**
 * Register live warnings for JSDoc descriptions in watched source files.
 * @returns A disposable that removes the warnings and listeners.
 * @environment Needs review. Observed imports: `vscode`, `ts-morph`, `../config/config`, `node:path`, `../fileSync/paths`, `node:fs`, `../fileSync/tsParsing/functionDeclarations`, `../fileSync/tsParsing/functions`, `../fileSync/tsParsing/jsDocHealth`.
 */
export function registerJsDocDiagnostics(): vscode.Disposable {
  const collection = vscode.languages.createDiagnosticCollection("ODM JSDoc");
  const timers = new Map<string, ReturnType<typeof setTimeout>>();
  const projects = new Map<string, Project>();

  const update = (document: vscode.TextDocument) => {
    const uri = document.uri;
    if (
      document.isClosed ||
      uri.scheme !== "file" ||
      !LANGUAGES.includes(document.languageId) ||
      !vscode.workspace.getWorkspaceFolder(uri)
    ) {
      collection.delete(uri);
      return;
    }

    try {
      const config = getWatcherConfig(uri);
      const root = config.srcRoots
        .map((entry) => path.resolve(config.projectRoot, entry))
        .find((entry) => isInsideRoot(entry, uri.fsPath));
      if (
        !root ||
        !config.sourceFileExtensions.includes(
          path.extname(uri.fsPath).toLowerCase(),
        ) ||
        !sourceFileFilter(config)(uri.fsPath)
      ) {
        collection.delete(uri);
        return;
      }

      const rootConfig = path.join(root, "tsconfig.json");
      const workspaceConfig = path.join(config.projectRoot, "tsconfig.json");
      const tsConfigFilePath = existsSync(rootConfig)
        ? rootConfig
        : existsSync(workspaceConfig)
          ? workspaceConfig
          : undefined;
      const projectKey = tsConfigFilePath ?? config.projectRoot;
      let project = projects.get(projectKey);
      if (!project) {
        project = tsConfigFilePath
          ? new Project({ tsConfigFilePath, skipAddingFilesFromTsConfig: true })
          : new Project({ compilerOptions: { allowJs: true } });
        projects.set(projectKey, project);
      }

      const text = document.getText();
      const sourceFile = project.createSourceFile(uri.fsPath, text, {
        overwrite: true,
      });
      try {
        const diagnostics: vscode.Diagnostic[] = [];
        const add = (start: number, message: string) => {
          const endOfLine = text.indexOf("\n", start);
          const end = endOfLine < 0 ? text.length : endOfLine;
          const line = text.slice(start, end).replace(/\s*(?:\*\/)?\s*$/, "");
          const range = new vscode.Range(
            document.positionAt(start),
            document.positionAt(start + Math.max(line.length, 1)),
          );
          const diagnostic = new vscode.Diagnostic(
            range,
            message,
            vscode.DiagnosticSeverity.Warning,
          );
          diagnostic.source = "ODM";
          diagnostics.push(diagnostic);
        };
        for (const { name, node } of getExportedFunctions(
          sourceFile,
          config.includeNonExportedFunctions,
        )) {
          const docs = getFunctionJsDocs(node);
          if (!docs.length) continue;
          if (!getFunctionDescription(node).trim()) {
            const doc = docs[docs.length - 1];
            const firstTag = doc.getTags()[0]?.getStart() ?? doc.getEnd();
            const prefix = text.slice(doc.getStart(), firstTag);
            const blank = /^[ \t]*\*[ \t]*$/m.exec(prefix);
            const start = blank
              ? doc.getStart() + blank.index + blank[0].indexOf("*")
              : doc.getStart();
            add(start, `Missing JSDoc description for ${name}`);
          }
          for (const parameter of getParameterDescriptionChecks(node)) {
            if (!parameter.passed && parameter.tag) {
              add(
                parameter.tag.getStart(),
                `Missing JSDoc description for parameter ${parameter.name} in ${name}`,
              );
            }
          }
          if (hasReturnDescription(node) === false) {
            const tag = docs
              .flatMap((doc) => doc.getTags())
              .find((entry) =>
                ["return", "returns"].includes(entry.getTagName()),
              );
            if (tag)
              add(
                tag.getStart(),
                `Missing JSDoc return description for ${name}`,
              );
          }
        }
        collection.set(uri, diagnostics);
      } finally {
        project.removeSourceFile(sourceFile);
      }
    } catch (error) {
      collection.delete(uri);
      console.error(
        `Failed to check JSDoc descriptions in ${uri.fsPath}:`,
        error,
      );
    }
  };

  const cancel = (uri: vscode.Uri) => {
    const key = uri.toString();
    const timer = timers.get(key);
    if (timer) clearTimeout(timer);
    timers.delete(key);
  };
  const schedule = (document: vscode.TextDocument) => {
    cancel(document.uri);
    timers.set(
      document.uri.toString(),
      setTimeout(() => {
        timers.delete(document.uri.toString());
        update(document);
      }, 300),
    );
  };
  const refresh = () => {
    projects.clear();
    for (const document of vscode.workspace.textDocuments) schedule(document);
  };
  const listeners = [
    vscode.workspace.onDidOpenTextDocument(schedule),
    vscode.workspace.onDidChangeTextDocument((event) =>
      schedule(event.document),
    ),
    vscode.workspace.onDidCloseTextDocument((document) => {
      cancel(document.uri);
      collection.delete(document.uri);
    }),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("source-doc-watcher")) refresh();
    }),
    vscode.workspace.onDidChangeWorkspaceFolders(refresh),
  ];
  refresh();

  return new vscode.Disposable(() => {
    for (const timer of timers.values()) clearTimeout(timer);
    for (const listener of listeners) listener.dispose();
    collection.dispose();
    projects.clear();
  });
}
