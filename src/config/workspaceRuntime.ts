import type { WatcherConfig } from "./config";
import { getAbsPath } from "../fileSync/paths/mutations";
import { BUILT_IN_DOC_PROPS } from "./docProperties";
import type { DocPropDefinition, DocPropValue } from "./docProperties";

/**
 * Holds the active workspace configuration snapshot used by one VS Code session.
 */
export class WorkspaceRuntime {
  private config?: WatcherConfig;
  private availableComponentKinds = new Set<string>();

  /**
   * Updates the workspace configuration with the given watcher config.
   * @param config The watcher configuration to apply.
   * @environment Needs review. Observed imports: `../fileSync/paths/mutations`.
   */
  update(config: WatcherConfig): void {
    this.config = config;
  }

  /**
   * Sets the available component kinds in the workspace runtime.
   * @param componentKinds An array of component kind strings to set.
   * @environment Needs review. Observed imports: none.
   */
  setComponentKinds(componentKinds: string[]): void {
    this.availableComponentKinds = new Set(componentKinds);
  }

  get isReady(): boolean {
    return !!this.config;
  }

  get projectRoot(): string {
    if (!this.config)
      throw new Error("Workspace configuration is not initialized.");
    return getAbsPath(this.config.projectRoot);
  }

  get docRoot(): string {
    if (!this.config)
      throw new Error("Workspace configuration is not initialized.");
    return getAbsPath(this.projectRoot, this.config.docRoot);
  }

  get srcRoots(): string[] {
    if (!this.config)
      throw new Error("Workspace configuration is not initialized.");
    return this.config.srcRoots.map((root) =>
      getAbsPath(this.projectRoot, root),
    );
  }

  get sourceRootNames(): string[] {
    if (!this.config)
      throw new Error("Workspace configuration is not initialized.");
    return this.config.srcRoots;
  }

  get templateRoot(): string {
    if (!this.config)
      throw new Error("Workspace configuration is not initialized.");
    return getAbsPath(this.projectRoot, this.config.templateRoot);
  }

  get configuration(): WatcherConfig {
    if (!this.config)
      throw new Error("Workspace configuration is not initialized.");
    return this.config;
  }

  get componentKinds(): string[] {
    return [...this.availableComponentKinds];
  }

  get docPropDefinitions(): Record<string, DocPropDefinition> {
    return this.configuration.docProps;
  }

  get customDocProps(): Record<string, DocPropValue> {
    return Object.fromEntries(
      Object.entries(this.configuration.docProps)
        .filter(
          ([key]) => !BUILT_IN_DOC_PROPS.some((name) => name === key),
        )
        .map(([key, field]) => [key, field.default]),
    );
  }
}

export const workspaceRuntime = new WorkspaceRuntime();
