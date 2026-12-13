import { projectRoot } from "../../config";

let root = "";
const dependenciesByFile = new Map<string, Set<string>>();
const callersByDependency = new Map<string, Set<string>>();
const sourceOrder = new Map<string, number>();
const stateByFile = new Map<string, string>();
let nextSourceOrder = 0;
const orderedCallers = new Map<string, string[]>();

function invalidateOrderedCallers(target: string): void {
  orderedCallers.delete(target);
}

function getOrderedCallers(target: string): string[] {
  const cached = orderedCallers.get(target);
  if (cached) return cached;
  const callers = callersByDependency.get(target);
  if (!callers) return [];
  const ordered = [...callers].sort(
    (a, b) => (sourceOrder.get(a) ?? 0) - (sourceOrder.get(b) ?? 0),
  );
  orderedCallers.set(target, ordered);
  return ordered;
}

function currentDependencies(): Map<string, Set<string>> {
  if (root !== projectRoot) {
    dependenciesByFile.clear();
    callersByDependency.clear();
    orderedCallers.clear();
    sourceOrder.clear();
    stateByFile.clear();
    nextSourceOrder = 0;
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
  const files = currentDependencies();
  const previous = files.get(sourcePath);
  const next = new Set(dependencies);
  if (!previous) sourceOrder.set(sourcePath, nextSourceOrder++);
  for (const target of previous ?? []) {
    if (next.has(target)) continue;
    const callers = callersByDependency.get(target);
    callers?.delete(sourcePath);
    if (!callers?.size) callersByDependency.delete(target);
    invalidateOrderedCallers(target);
  }
  for (const target of next) {
    if (previous?.has(target)) continue;
    const callers = callersByDependency.get(target) ?? new Set<string>();
    callers.add(sourcePath);
    callersByDependency.set(target, callers);
    invalidateOrderedCallers(target);
  }
  files.set(sourcePath, next);
}

/**
 * Retrieves the current function bug state for the specified source file.
 * @param sourcePath The project-relative source path.
 * @returns The current function bug state for the specified source file, or `undefined` if not set.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function getFunctionBugState(sourcePath: string): string | undefined {
  currentDependencies();
  return stateByFile.get(sourcePath);
}

/**
 * Retrieves the current function bug state for the specified source file.
 * @param sourcePath The project-relative source path.
 * @param state The function bug state to set for the source file.
 * @environment Needs review. Observed imports: `../../config`.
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
 * @environment Needs review. Observed imports: `../../config`.
 */
export function getFunctionBugDependents(
  sourcePaths: Iterable<string>,
): string[] {
  currentDependencies();
  const seen = new Set(sourcePaths);
  const queue = [...seen];
  const result: string[] = [];
  for (let index = 0; index < queue.length; index++) {
    const ordered = getOrderedCallers(queue[index]);
    for (const source of ordered) {
      if (seen.has(source)) continue;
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
 * @environment Needs review. Observed imports: `../../config`.
 */
export function removeFunctionBugDependencies(
  sourcePaths: Iterable<string>,
): void {
  const dependencies = currentDependencies();
  for (const path of sourcePaths) {
    for (const target of dependencies.get(path) ?? []) {
      const callers = callersByDependency.get(target);
      callers?.delete(path);
      if (!callers?.size) callersByDependency.delete(target);
      invalidateOrderedCallers(target);
    }
    dependencies.delete(path);
    sourceOrder.delete(path);
    stateByFile.delete(path);
  }
}

/**
 * Captures the dependency graph for a later incremental sync.
 * @returns Project-relative callers and their dependencies.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function getFunctionBugDependencySnapshot(): [string, string[]][] {
  const snapshot: [string, string[]][] = [];
  for (const [source, dependencies] of currentDependencies()) {
    const targets: string[] = [];
    for (const target of dependencies) targets.push(target);
    snapshot.push([source, targets]);
  }
  return snapshot;
}

/**
 * Restores the dependency graph for the active workspace.
 * @param entries Project-relative callers and their dependencies.
 * @environment Needs review. Observed imports: `../../config`.
 */
export function restoreFunctionBugDependencies(
  entries: ReadonlyArray<readonly [string, readonly string[]]>,
): void {
  const dependencies = currentDependencies();
  dependencies.clear();
  callersByDependency.clear();
  orderedCallers.clear();
  sourceOrder.clear();
  nextSourceOrder = 0;
  stateByFile.clear();
  for (const [source, targets] of entries)
    setFunctionBugDependencies(source, targets);
}
