/**
 * Expands the set of affected files to include all dependents based on the provided dependency graphs.
 * @param affected The set of initially affected files, which will be updated to include all dependents.
 * @param files A map of all files to consider.
 * @param graphs One or more dependency graphs mapping files to their dependencies.
 * @environment vscode
 */
export function expandAffectedDependents(
  affected: Set<string>,
  files: ReadonlyMap<string, unknown>,
  ...graphs: ReadonlyMap<string, Set<string>>[]
): void {
  if (!affected.size) return;

  const dependents = new Map<string, Set<string>>();
  for (const graph of graphs) {
    for (const [file, dependencies] of graph) {
      if (!files.has(file)) continue;
      for (const dependency of dependencies) {
        const paths = dependents.get(dependency) ?? new Set<string>();
        paths.add(file);
        dependents.set(dependency, paths);
      }
    }
  }
  const pending = [...affected];
  for (let i = 0; i < pending.length; i++) {
    for (const dependent of dependents.get(pending[i]) ?? []) {
      if (affected.has(dependent)) continue;
      affected.add(dependent);
      pending.push(dependent);
    }
  }
}
