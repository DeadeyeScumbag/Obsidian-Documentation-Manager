import type { TextDocument } from "vscode";
import type { Stats } from "node:fs";
import {
  FileKeptChangingError,
  fsStat,
  readFile,
  readStableHash,
} from "../fileSync/fileSystem";
import { directImportsByFile, docRoot, projectRoot, srcRoots } from "../config";
import {
  getDocRelativePath,
  getRelPath,
  isInsideRoot,
  repExt,
  resInRoot,
} from "../fileSync/paths";
import {
  clearKnownHashes,
  deleteKnownHash,
  knownHashes,
  setKnownFile,
  setKnownHash,
} from "../fileSync/indexing";
import {
  initialize,
  queueFileEvent,
  queueFilesystemCheckpoint,
  setDeferredFileEvents,
} from "../fileSync/scheduling";
import {
  extractDocProps,
  getDefaultComponentType,
  resolveComponentKind,
  refreshDocRootIndexes,
} from "../fileSync/markdown";
import { getDirectDependencies } from "../fileSync/fileParsing";
import {
  getFunctionBugDependents,
  removeFunctionBugDependencies,
  restoreFunctionBugDependencies,
} from "../fileSync/fileParsing/functionBugDependencies";
import { isMissingFileError } from "../fileSync/errorHandling";
import { getSourceFile } from "../fileSync/tsParsing";
import type { SyncSnapshot } from "./startupSync";
import { expandAffectedDependents } from "./syncDependencies";
import { templateConflictSession } from "../fileSync/markdown/templateConflictSession";
import { removeIgnoredDoc } from "./ignoredDocumentation";
import {
  isWatchedFile,
  shouldIgnorePath,
  walkWatchedFiles,
} from "../fileSync/fileWatchers";

const MAX_PENDING_SYNC_EVENTS = 64;
const MAX_CONCURRENT_FILE_READS = 8;

/**
 * Synchronizes the documentation for a single source file.
 * Completes missing JSDoc and queues the saved source file for synchronization.
 * @param document The text document representing the source file to synchronize.
 * @returns The relative path of the synchronized source file.
 * @environment Needs review. Observed imports: `../config`, `../fileSync/paths`, `../fileSync/fileWatchers`, `./jsDocEdits`, `../fileSync/scheduling`, `../fileSync/fileSystem`, `../fileSync/indexing`.
 */
export async function syncFileDoc(
  document: TextDocument,
): Promise<string> {
  const filePath = document.uri.fsPath;
  const isInSourceRoot = srcRoots.some((root) => isInsideRoot(root, filePath));

  if (
    document.uri.scheme !== "file" ||
    !isInSourceRoot ||
    !isWatchedFile(filePath) ||
    shouldIgnorePath(filePath)
  ) {
    throw new Error(
      "The active file must be a non-ignored source file under a configured source root.",
    );
  }

  const { completeSourceJsDoc } = await import("./jsDocEdits");
  await completeSourceJsDoc(document);
  if (!(await document.save())) {
    throw new Error("The active source file could not be saved.");
  }

  await initialize();

  const stats = await fsStat(filePath);
  if (!stats?.isFile()) {
    throw new Error(`The active source file is unavailable: ${filePath}`);
  }

  const relativePath = getRelPath(projectRoot, filePath);
  deleteKnownHash(relativePath);
  queueFileEvent(relativePath, stats, false, 0, true);
  return relativePath;
}

/**
 * Synchronizes the documentation for all watched source files.
 * Optionally generates JSDoc comments before queueing synchronization and updates the documentation indexes.
 * @param generateJsDoc Whether to generate JSDoc comments for the source files before synchronization.
 * @returns The number of source files that were synchronized.
 * @environment Needs review. Observed imports: `../fileSync/scheduling`, `./ignoredDocumentation`, `../fileSync/indexing`, `vscode`, `./jsDocEdits`, `../fileSync/fileSystem`, `../fileSync/markdown`.
 */
export async function syncAllDoc(
  generateJsDoc = false,
): Promise<number> {
  await initialize();
  await queueFilesystemCheckpoint(removeIgnoredDoc);
  clearKnownHashes();

  let count = 0;
  const enqueueFileEvent = createBackpressuredFileEventQueue();
  const preparations: {
    path: string;
    completion: Promise<void>;
  }[] = [];
  const preparingPaths = new Set<string>();
  let failure: { error: unknown } | undefined;
  const enqueueNext = async () => {
    const preparation = preparations.shift();
    if (!preparation) return;
    await preparation.completion;
    preparingPaths.delete(preparation.path);
    if (failure) throw failure.error;
  };
  try {
    for (const root of srcRoots) {
      for await (const absolutePath of walkWatchedFiles(root)) {
        while (
          preparations.length >= MAX_CONCURRENT_FILE_READS ||
          preparingPaths.has(absolutePath)
        )
          await enqueueNext();
        if (failure) throw failure.error;
        preparingPaths.add(absolutePath);
        const result = (async () => {
          let stats = await fsStat(absolutePath);
          if (!stats?.isFile()) return undefined;
          if (generateJsDoc) {
            const vscode = await import("vscode");
            const { completeSourceJsDoc } = await import("./jsDocEdits");
            const doc = await vscode.workspace.openTextDocument(
              vscode.Uri.file(absolutePath),
            );
            if (doc.isDirty) {
              throw new Error(
                `Save the source file before syncing all documentation: ${absolutePath}`,
              );
            }
            if (failure) return undefined;
            await completeSourceJsDoc(doc);
            stats = await fsStat(absolutePath);
            if (!stats?.isFile())
              throw new Error(`Source file is unavailable: ${absolutePath}`);
          }
          return {
            relativePath: getRelPath(projectRoot, absolutePath),
            stats,
          };
        })().catch((error: unknown) => {
          failure ??= { error };
          return undefined;
        });
        // Prepare in parallel, but preserve discovery order when queueing.
        const previous = preparations.at(-1)?.completion ?? Promise.resolve();
        const completion = previous
          .then(async () => {
            const prepared = await result;
            if (failure || !prepared) return;
            await enqueueFileEvent(
              prepared.relativePath,
              prepared.stats,
              false,
            );
            count++;
          })
          .catch((error: unknown) => {
            failure ??= { error };
          });
        preparations.push({ path: absolutePath, completion });
      }
    }
    while (preparations.length) await enqueueNext();
  } catch (error) {
    failure ??= { error };
    throw error;
  } finally {
    await Promise.all(preparations.map(({ completion }) => completion));
  }

  await refreshDocRootIndexes();
  return count;
}

/**
 * Defers documentation synchronization for all watched source files.
 * @returns The number of source files deferred for synchronization.
 * @environment Needs review. Observed imports: `../fileSync/scheduling`.
 */
export async function deferDocPropertiesSync(): Promise<number> {
  const files = new Set<string>();
  await forEachWatchedSourceFile(async (_absolutePath, relativePath) => {
    files.add(relativePath);
  });
  setDeferredFileEvents(files);
  return files.size;
}

/**
 * Queues synchronization for source files affected by changes since the last snapshot and refreshes the documentation indexes.
 * @param snapshot The snapshot containing the previous state of the source files.
 * @returns The number of source files that were synchronized.
 * @environment Needs review. Observed imports: `../fileSync/scheduling`, `./ignoredDocumentation`, `../config`, `../fileSync/tsParsing`, `../fileSync/paths`, `../fileSync/fileSystem`, `../fileSync/errorHandling`, `../fileSync/fileParsing`, `./syncDependencies`, `../fileSync/indexing`, `../fileSync/markdown`.
 */
export async function syncChangedDoc(
  snapshot: SyncSnapshot | undefined,
): Promise<number> {
  if (!snapshot) return syncAllDoc();

  await initialize();
  await queueFilesystemCheckpoint(removeIgnoredDoc);
  const previousHashes = new Map(snapshot.hashes);
  const previousBugDependencies = new Map(snapshot.functionBugDependencies ?? []);
  restoreFunctionBugDependencies(snapshot.functionBugDependencies ?? []);
  const previousDependencies = new Map<string, Set<string>>();
  for (const [file, dependencies] of snapshot.dependencies)
    previousDependencies.set(file, new Set(dependencies));
  directImportsByFile.clear();
  for (const [file, dependencies] of previousDependencies) {
    directImportsByFile.set(file, dependencies);
  }

  const files = new Map<
    string,
    { stats: Stats; hash?: string; sourceLoaded: boolean }
  >();
  const affected = new Set<string>();
  const pending: string[] = [];
  const processBatch = async () => {
    const stats = await Promise.all(pending.map((file) => fsStat(file)));
    const batch: [string, { absolutePath: string; stats: Stats }][] = [];
    const paths = new Set<string>();
    for (const [index, absolutePath] of pending.entries()) {
      const fileStats = stats[index];
      if (!fileStats?.isFile()) continue;
      const relativePath = getRelPath(projectRoot, absolutePath);
      if (files.has(relativePath) || paths.has(relativePath)) continue;
      paths.add(relativePath);
      batch.push([relativePath, { absolutePath, stats: fileStats }]);
    }
    pending.length = 0;
    const results = await Promise.all(
      batch.map(async ([relativePath, { absolutePath, stats }]) => {
        let sourceLoaded = false;
        let unchanged = false;
        try {
          sourceLoaded = !!getSourceFile(relativePath);
          const previousHash = previousHashes.get(relativePath);
          if (previousHash !== undefined && sourceLoaded) {
            const markdownPath = await resInRoot(
              docRoot,
              repExt(getDocRelativePath(relativePath), ".md"),
            );
            const markdownStats = await fsStat(markdownPath);
            unchanged =
              !!markdownStats?.isFile() &&
              (await readStableHash(absolutePath)) === previousHash;
          }
        } catch (error) {
          if (isMissingFileError(error)) return undefined;
          if (!(error instanceof FileKeptChangingError)) throw error;
        }
        return { relativePath, stats, sourceLoaded, unchanged };
      }),
    );
    for (const result of results) {
      if (!result) continue;
      const { relativePath, stats, sourceLoaded, unchanged } = result;
      files.set(relativePath, {
        stats,
        hash: unchanged ? previousHashes.get(relativePath) : undefined,
        sourceLoaded,
      });
      if (!unchanged || !previousDependencies.has(relativePath) || !previousBugDependencies.has(relativePath)) {
        affected.add(relativePath);
      }
    }
  };
  for (const root of srcRoots) {
    for await (const absolutePath of walkWatchedFiles(root)) {
      pending.push(absolutePath);
      if (pending.length === MAX_CONCURRENT_FILE_READS) await processBatch();
    }
  }
  if (pending.length) await processBatch();

  const currentDependencies = new Map<string, Set<string>>();
  for (const [file, { sourceLoaded }] of files) {
    if (sourceLoaded)
      currentDependencies.set(file, getDirectDependencies(file));
  }

  for (const [file, dependencies] of previousDependencies) {
    if (files.has(file)) continue;
    directImportsByFile.delete(file);
    affected.add(file);
    for (const dependency of dependencies) affected.add(dependency);
  }
  for (const [file, dependencies] of currentDependencies) {
    const previous = previousDependencies.get(file);
    if (
      !previous ||
      previous.size !== dependencies.size ||
      [...dependencies].some((dependency) => !previous.has(dependency))
    ) {
      affected.add(file);
    }
  }
  const removedBugFiles = [...previousBugDependencies.keys()].filter((file) => !files.has(file));
  for (const file of removedBugFiles) affected.add(file);

  expandAffectedDependents(
    affected,
    files,
    previousDependencies,
    currentDependencies,
  );
  for (const file of getFunctionBugDependents(affected)) affected.add(file);
  removeFunctionBugDependencies(removedBugFiles);

  const enqueueFileEvent = createBackpressuredFileEventQueue();
  let count = 0;
  for (const [relativePath, { stats, hash }] of files) {
    if (affected.has(relativePath)) {
      deleteKnownHash(relativePath);
      await enqueueFileEvent(relativePath, stats, false);
      count++;
    } else if (hash !== undefined) {
      setKnownFile(relativePath, `${stats.dev}:${stats.ino}`);
      if (!knownHashes.has(relativePath)) setKnownHash(relativePath, hash);
    }
  }
  await refreshDocRootIndexes();
  return count;
}

/**
 * Synchronizes the documentation for all source files of a specific component type.
 * Queues files whose paired documentation uses the specified component type.
 * @param componentType The type of component whose documentation should be synchronized.
 * @returns The number of source files that were synchronized for the specified component type.
 * @environment Needs review. Observed imports: `../fileSync/scheduling`, `../fileSync/paths`, `../config`, `../fileSync/fileSystem`, `../fileSync/markdown`, `../fileSync/indexing`.
 */
export async function syncDocForComponentType(
  componentType: string,
): Promise<number> {
  await initialize();

  let count = 0;
  const enqueueFileEvent = createBackpressuredFileEventQueue();
  await forEachWatchedSourceFile(async (_absolutePath, relativePath, stats) => {
    const markdownPath = await resInRoot(
      docRoot,
      repExt(getDocRelativePath(relativePath), ".md"),
    );
    const markdownStats = await fsStat(markdownPath);
    if (!markdownStats?.isFile()) return;

    const markdown = await readFile(markdownPath, "utf8");
    const properties = extractDocProps(markdown);
    const docType =
      resolveComponentKind(properties.componentType) ??
      getDefaultComponentType(relativePath);
    if (docType !== componentType) return;

    deleteKnownHash(relativePath);
    await enqueueFileEvent(relativePath, stats, false);
    count++;
  });

  return count;
}

/**
 * Creates a bounded file-event queue sharing one template conflict session.
 * @returns A function that queues a source event and waits when the queue is full.
 */
function createBackpressuredFileEventQueue(): (
  targetPath: string,
  stats: Stats,
  detectCopies: boolean,
) => Promise<void> {
  const pending: Promise<void>[] = [];
  const conflictSession = { skipAll: false };

  return async (targetPath, stats, detectCopies) => {
    pending.push(
      templateConflictSession.run(conflictSession, () =>
        queueFileEvent(targetPath, stats, detectCopies, 0, true),
      ),
    );
    if (pending.length < MAX_PENDING_SYNC_EVENTS) return;

    const oldest = pending.shift();
    if (oldest) await oldest;
  };
}

/**
 * Visits each available watched source file.
 * @param handler The asynchronous callback for each source file.
 * @returns A promise that resolves after all files have been visited.
 */
async function forEachWatchedSourceFile(
  handler: (
    absolutePath: string,
    relativePath: string,
    stats: Stats,
  ) => Promise<void>,
): Promise<void> {
  for (const root of srcRoots) {
    for await (const absolutePath of walkWatchedFiles(root)) {
      const stats = await fsStat(absolutePath);
      if (!stats?.isFile()) continue;

      await handler(absolutePath, getRelPath(projectRoot, absolutePath), stats);
    }
  }
}
