import { randomUUID } from "node:crypto";
import * as vscode from "vscode";
import { hashContent } from "../hashContent";
import { mapVaultFiles } from "../fileSync/markdown/documentationVaultCache";
import type {
  CachedSourceHealth,
  ProjectHealthSnapshot,
} from "./projectHealthSnapshot";

/**
 * Computes the bucket for a given file path based on its hash.
 * @param filePath The file path to compute the bucket for.
 * @returns The computed bucket string.
 * @environment Needs review. Observed imports: `../hashContent`.
 */
export function projectHealthBucket(filePath: string): string {
  return hashContent(filePath).slice(0, 2);
}

/**
 * Prepares project health buckets for writing based on the given sources and changes.
 * @param sources The map of file paths to their cached source health.
 * @param changedPaths The set of file paths that have changed.
 * @param bucketMembers The map of bucket names to their member file paths.
 * @param storedBuckets The set of stored bucket names.
 * @param fullWrite Whether to perform a full write of all buckets.
 * @returns A map of bucket names to their corresponding project health sources.
 * @environment Needs review. Observed imports: `../hashContent`.
 */
export function prepareProjectHealthBuckets(
  sources: ReadonlyMap<string, CachedSourceHealth>,
  changedPaths: ReadonlySet<string>,
  bucketMembers: ReadonlyMap<string, Set<string>>,
  storedBuckets: ReadonlySet<string>,
  fullWrite: boolean,
): Map<string, ProjectHealthSnapshot["sources"]> {
  const buckets = new Map<string, ProjectHealthSnapshot["sources"]>();
  const dirtyBuckets = new Set<string>();
  const changesByBucket = new Map<string, string[]>();
  if (fullWrite) {
    for (const bucket of storedBuckets) dirtyBuckets.add(bucket);
    for (const filePath of sources.keys())
      dirtyBuckets.add(projectHealthBucket(filePath));
  } else {
    for (const filePath of changedPaths) {
      const bucket = projectHealthBucket(filePath);
      dirtyBuckets.add(bucket);
      const paths = changesByBucket.get(bucket) ?? [];
      paths.push(filePath);
      changesByBucket.set(bucket, paths);
    }
  }
  for (const bucket of dirtyBuckets) buckets.set(bucket, []);
  if (fullWrite) {
    for (const [
      filePath,
      { hash, markdownPath: mdPath, markdownHash: mdHash, links, report },
    ] of sources)
      buckets
        .get(projectHealthBucket(filePath))!
        .push([filePath, { hash, markdownPath: mdPath, markdownHash: mdHash, links, report }]);
  } else {
    for (const bucket of dirtyBuckets) {
      const paths = new Set(bucketMembers.get(bucket));
      for (const filePath of changesByBucket.get(bucket) ?? [])
        paths.add(filePath);
      for (const filePath of paths) {
        const source = sources.get(filePath);
        if (!source) continue;
        const { hash, markdownPath: mdPath, markdownHash: mdHash, links, report } = source;
        buckets
          .get(bucket)!
          .push([
            filePath,
            { hash, markdownPath: mdPath, markdownHash: mdHash, links, report },
          ]);
      }
    }
  }
  return buckets;
}

export class ProjectHealthStorage {
  private readonly directory: vscode.Uri;
  private directoryReady?: Promise<void>;
  readonly buckets = new Set<string>();

  constructor(storageUri: vscode.Uri, root: string) {
    this.directory = vscode.Uri.joinPath(
      storageUri,
      "project-health",
      hashContent(root),
    );
  }

  /**
   * Loads the project health index and buckets from storage.
   * @returns An object containing the loaded index and buckets.
   * @environment Needs review. Observed imports: `vscode`, `../fileSync/markdown/documentationVaultCache`.
   */
  async load(): Promise<{ index: unknown; buckets: [string, unknown][] }> {
    let files: [string, vscode.FileType][];
    try {
      files = await vscode.workspace.fs.readDirectory(this.directory);
    } catch (error) {
      if (isMissingStorageFile(error)) return { index: undefined, buckets: [] };
      throw error;
    }
    const bucketNames: string[] = [];
    for (const [name] of files) {
      const match = /^([0-9a-f]{2})\.json$/.exec(name);
      if (match) {
        bucketNames.push(match[1]);
        this.buckets.add(match[1]);
      }
    }
    const index = files.some(([name]) => name === "index.json")
      ? await this.read("index.json")
      : undefined;
    const buckets = await mapVaultFiles(
      bucketNames,
      async (bucket): Promise<[string, unknown]> => [
        bucket,
        await this.read(`${bucket}.json`),
      ],
    );
    return { index, buckets };
  }

  /**
   * Writes a value to the specified storage file.
   * @param name The name of the storage file (without extension).
   * @param value The value to write to the storage file.
   * @returns A promise that resolves when the write operation is complete.
   * @environment Needs review. Observed imports: `vscode`, `node:crypto`. Observed runtime references: `Buffer`.
   */
  async write(name: string, value: unknown): Promise<void> {
    const ready = (this.directoryReady ??= Promise.resolve(
      vscode.workspace.fs.createDirectory(this.directory),
    ));
    try {
      await ready;
    } catch (error) {
      if (this.directoryReady === ready) this.directoryReady = undefined;
      throw error;
    }
    const destination = vscode.Uri.joinPath(this.directory, `${name}.json`);
    const temporary = vscode.Uri.joinPath(
      this.directory,
      `.${name}.${randomUUID()}.tmp`,
    );
    try {
      await vscode.workspace.fs.writeFile(
        temporary,
        Buffer.from(JSON.stringify(value)),
      );
      await vscode.workspace.fs.rename(temporary, destination, {
        overwrite: true,
      });
    } catch (error) {
      if (isMissingStorageFile(error)) this.directoryReady = undefined;
      try {
        await vscode.workspace.fs.delete(temporary);
      } catch (cleanupError) {
        if (!isMissingStorageFile(cleanupError))
          console.error(
            "Failed to remove a temporary project health cache file:",
            cleanupError,
          );
      }
      throw error;
    }
    if (name !== "index") this.buckets.add(name);
  }

  private async read(name: string): Promise<unknown> {
    const data = await vscode.workspace.fs.readFile(
      vscode.Uri.joinPath(this.directory, name),
    );
    try {
      return JSON.parse(Buffer.from(data).toString("utf8"));
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      console.warn("Ignoring an invalid project health cache file:", name);
      return undefined;
    }
  }
}

function isMissingStorageFile(error: unknown): boolean {
  return (
    error instanceof vscode.FileSystemError && error.code === "FileNotFound"
  );
}
