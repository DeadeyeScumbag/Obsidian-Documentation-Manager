import * as vscode from "vscode";
import path from "node:path";
import { isSourceEntryRoot } from "../config/sourceEntries";

export class DashboardFileWatchers {
  private rootWatcher?: vscode.FileSystemWatcher;
  private sourceWatchers: vscode.FileSystemWatcher[] = [];
  private manifestWatchers: vscode.FileSystemWatcher[] = [];
  documentationRoot?: string;
  healthRoot?: string;

  /**
   * Updates the documentation and health root watchers.
   * @param docRoot The root directory for documentation files.
   * @param healthRoot The root directory for health files.
   * @param invalidateRoot A callback function to invalidate the root when changes are detected.
   * @returns A boolean indicating whether the watchers were updated.
   * @environment Needs review. Observed imports: `vscode`.
   */
  updateDoc(
    docRoot: string,
    healthRoot: string,
    invalidateRoot: (
      uri: vscode.Uri,
      refreshProperties?: boolean,
      linksChanged?: boolean,
    ) => void,
  ): boolean {
    if (
      docRoot === this.documentationRoot &&
      healthRoot === this.healthRoot
    )
      return false;
    this.rootWatcher?.dispose();
    this.documentationRoot = docRoot;
    this.healthRoot = healthRoot;
    this.rootWatcher = vscode.workspace.createFileSystemWatcher(
      new vscode.RelativePattern(healthRoot, "**/*"),
    );
    this.rootWatcher.onDidCreate((uri) => invalidateRoot(uri));
    this.rootWatcher.onDidChange((uri) =>
      invalidateRoot(uri, true, uri.fsPath.toLowerCase().endsWith(".md")),
    );
    this.rootWatcher.onDidDelete((uri) => invalidateRoot(uri));
    return true;
  }

  /**
   * Updates the source watchers based on the provided roots.
   * @param getRoots A function that returns the current source roots.
   * @param invalidateSource A callback function to invalidate a source when changes are detected.
   * @environment Needs review. Observed imports: `vscode`, `../config/sourceEntries`, `node:path`.
   */
  updateSources(
    getRoots: () => string[],
    invalidateSource: (uri: vscode.Uri) => void,
  ): void {
    for (const watcher of this.sourceWatchers) watcher.dispose();
    this.sourceWatchers = getRoots().map((root) => {
      const watcher = vscode.workspace.createFileSystemWatcher(
        new vscode.RelativePattern(
          isSourceEntryRoot(root) ? path.dirname(root) : root,
          isSourceEntryRoot(root) ? path.basename(root) : "**/*",
        ),
      );
      watcher.onDidCreate(invalidateSource);
      watcher.onDidChange(invalidateSource);
      watcher.onDidDelete(invalidateSource);
      return watcher;
    });
  }

  /**
   * Updates the manifest watchers for the specified paths.
   * @param paths The paths to the manifest files to watch.
   * @param invalidate A callback function to invalidate the manifest when changes are detected.
   * @environment Needs review. Observed imports: `vscode`, `node:path`.
   */
  updateManifests(paths: string[], invalidate: () => void): void {
    for (const watcher of this.manifestWatchers) watcher.dispose();
    this.manifestWatchers = paths.map((file) => {
      const watcher = vscode.workspace.createFileSystemWatcher(
        new vscode.RelativePattern(path.dirname(file), path.basename(file)),
      );
      watcher.onDidCreate(invalidate);
      watcher.onDidChange(invalidate);
      watcher.onDidDelete(invalidate);
      return watcher;
    });
  }

  /**
   * Disposes of the documentation root watcher.
   * @environment Needs review. Observed imports: `vscode`.
   */
  disposeDoc(): void {
    this.rootWatcher?.dispose();
  }

  /**
   * Disposes of the source and manifest watchers.
   * @environment Needs review. Observed imports: `vscode`.
   */
  disposeSources(): void {
    for (const watcher of this.sourceWatchers) watcher.dispose();
    for (const watcher of this.manifestWatchers) watcher.dispose();
  }
}
