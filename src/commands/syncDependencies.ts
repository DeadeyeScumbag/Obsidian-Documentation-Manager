/**
 * Expands the set of affected files to include all dependents based on the provided dependency graphs.
 * @param affected The set of initially affected files, which will be updated to include all dependents.
 * @param files A map of all files to consider.
 * @param graphs One or more dependency graphs mapping files to their dependencies.
 * @environment
 */
export function expandAffectedDependents(
  affected: Set<string>,
  files: ReadonlyMap<string, unknown>,
  ...graphs: ReadonlyMap<string, Set<string>>[]
): void {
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
  for (let index = 0; index < pending.length; index++) {
    for (const dependent of dependents.get(pending[index]) ?? []) {
      if (affected.has(dependent)) continue;
      affected.add(dependent);
      pending.push(dependent);
    }
  }
}
