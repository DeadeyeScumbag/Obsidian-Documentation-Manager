import type { WatcherConfig } from "./config";
import { getAbsPath } from "../fileSync/paths/mutations";
import { BUILT_IN_DOC_PROPERTIES } from "./docProperties";
import type { DocPropertyDefinition, DocPropertyValue } from "./docProperties";

/**
 * Holds the active workspace configuration snapshot used by one VS Code session.
 */
export class WorkspaceRuntime {
  private config?: WatcherConfig;
  private availableComponentKinds = new Set<string>();

  /**
   *
   * @param config
   * @environment
   */
  update(config: WatcherConfig): void {
    this.config = config;
  }

  /**
   *
   * @param componentKinds
   * @environment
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

  get docPropertyDefinitions(): Record<string, DocPropertyDefinition> {
    return this.configuration.docProps;
  }

  get customDocProps(): Record<string, DocPropertyValue> {
    return Object.fromEntries(
      Object.entries(this.configuration.docProps)
        .filter(
          ([key]) => !BUILT_IN_DOC_PROPERTIES.some((name) => name === key),
        )
        .map(([key, field]) => [key, field.default]),
    );
  }
}

export const workspaceRuntime = new WorkspaceRuntime();
