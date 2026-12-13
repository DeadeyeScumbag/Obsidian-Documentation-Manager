import { projectRoot } from "../../config";

let root = "";
const dependenciesByFile = new Map<string, Set<string>>();
const stateByFile = new Map<string, string>();

function currentDependencies(): Map<string, Set<string>> {
  if (root !== projectRoot) {
    dependenciesByFile.clear();
    stateByFile.clear();
    root = projectRoot;
  }
  return dependenciesByFile;
}

/**
 * Records source dependencies used to calculate a document's function bugs.
 * @param sourcePath The project-relative source path.
 * @param dependencies Project-relative dependency paths.
 * @environment
 */
export function setFunctionBugDependencies(
  sourcePath: string,
  dependencies: Iterable<string>,
): void {
  currentDependencies().set(sourcePath, new Set(dependencies));
}

/**
 *
 * @param sourcePath
 * @returns
 * @environment
 */
export function getFunctionBugState(sourcePath: string): string | undefined {
  currentDependencies();
  return stateByFile.get(sourcePath);
}

/**
 *
 * @param sourcePath
 * @param state
 * @environment
 */
export function setFunctionBugState(
  sourcePath: string,
  state: string | undefined,
): void {
  currentDependencies();
  if (state === undefined) stateByFile.delete(sourcePath);
  else stateByFile.set(sourcePath, state);
}

/**
 * Finds all known documents affected by a source change.
 * @param sourcePaths Project-relative changed source paths.
 * @returns Project-relative caller paths.
 * @environment
 */
export function getFunctionBugDependents(
  sourcePaths: Iterable<string>,
): string[] {
  const dependencies = currentDependencies();
  const seen = new Set(sourcePaths);
  const queue = [...seen];
  const result: string[] = [];
  for (let index = 0; index < queue.length; index++) {
    for (const [source, targets] of dependencies) {
      if (seen.has(source) || !targets.has(queue[index])) continue;
      seen.add(source);
      queue.push(source);
      result.push(source);
    }
  }
  return result;
}

/**
 * Removes dependency information for source files no longer tracked.
 * @param sourcePaths Project-relative source paths.
 * @environment
 */
export function removeFunctionBugDependencies(
  sourcePaths: Iterable<string>,
): void {
  const dependencies = currentDependencies();
  for (const path of sourcePaths) {
    dependencies.delete(path);
    stateByFile.delete(path);
  }
}

/**
 * Captures the dependency graph for a later incremental sync.
 * @returns Project-relative callers and their dependencies.
 * @environment
 */
export function getFunctionBugDependencySnapshot(): [string, string[]][] {
  return [...currentDependencies()].map(([source, dependencies]) => [
    source,
    [...dependencies],
  ]);
}

/**
 * Restores the dependency graph for the active workspace.
 * @param entries Project-relative callers and their dependencies.
 * @environment
 */
export function restoreFunctionBugDependencies(
  entries: ReadonlyArray<readonly [string, readonly string[]]>,
): void {
  const dependencies = currentDependencies();
  dependencies.clear();
  stateByFile.clear();
  for (const [source, targets] of entries)
    dependencies.set(source, new Set(targets));
}
