import * as vscode from "vscode";
import { getErrorMessage } from "../errorMessage";

export class DashboardSaveCoordinator {
  private readonly pendingSaveQueues = new Set<() => Promise<void>>();

  /**
   * Creates a new save session for the dashboard, coordinating pending saves and tab updates.
   * @param getPendingSaves A function that returns a promise resolving when all pending saves are completed.
   * @returns An object containing methods to manage the dashboard tab and dispose of the save session.
   * @environment Needs review. Observed imports: `vscode`, `../errorMessage`.
   */
  createSession(getPendingSaves: () => Promise<void>) {
    let tabQueue: Promise<void> = Promise.resolve();
    const setDashboardTab = (active: boolean) => {
      const saves = getPendingSaves();
      tabQueue = tabQueue
        .catch((error: unknown) => {
          console.error("Retrying dashboard tab update after failure:", error);
        })
        .then(() =>
          saves.catch((error: unknown) => {
            console.error("Failed to finish a pending dashboard save:", error);
            void vscode.window.showErrorMessage(
              `Failed to finish a pending dashboard save: ${getErrorMessage(error)}`,
            );
          }),
        )
        .then(() =>
          vscode.commands.executeCommand(
            "source-doc-watcher.dashboardTabChanged",
            active,
          ),
        )
        .then(() => undefined);
      void tabQueue.catch((error: unknown) => {
        console.error(
          "Failed to apply pending document property changes:",
          error,
        );
        void vscode.window.showErrorMessage(
          `Failed to apply pending document property changes: ${getErrorMessage(error)}`,
        );
      });
    };
    const flushPendingSaves = async () => {
      setDashboardTab(false);
      await tabQueue;
    };
    this.pendingSaveQueues.add(flushPendingSaves);

    return {
      setDashboardTab,
      get tabQueue() {
        return tabQueue;
      },
      dispose: () => {
        void flushPendingSaves().then(
          () => this.pendingSaveQueues.delete(flushPendingSaves),
          (error: unknown) => {
            this.pendingSaveQueues.delete(flushPendingSaves);
            console.error("Failed to finish pending dashboard changes:", error);
          },
        );
      },
    };
  }

  /**
   * Waits for all pending saves to complete.
   * @returns A promise that resolves when all pending saves are finished.
   * @environment Needs review. Observed imports: `vscode`.
   */
  async waitForPendingSaves(): Promise<void> {
    await Promise.all([...this.pendingSaveQueues].map((flush) => flush()));
  }
}
