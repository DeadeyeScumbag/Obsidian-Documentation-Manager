import {
  browseSettingDirectory,
  saveConfigSetting,
} from "./dashboardSettings";
import type { WebviewMessageContext } from "./documentationPanel";

/**
 * Handles messages sent from the dashboard related to configuration settings.
 * @param message The message sent from the dashboard.
 * @param context The context of the webview message, including state and utility functions.
 * @environment Needs review. Observed imports: `./dashboardSettings`.
 */
export function handleDashboardSettingMessage(
  message: { type: string },
  context: WebviewMessageContext,
): void {
  const {
    view,
    state,
    tabQueue,
    configurationGroups,
    publish,
    update,
    postErrorResult,
  } = context;

  if (message.type === "saveSetting") {
    if (
      !("key" in message) ||
      typeof message.key !== "string" ||
      !("value" in message)
    ) {
      return;
    }

    const key = message.key;
    const value = message.value;
    const pendingTab = tabQueue;
    state.saveQueue = state.saveQueue
      .then(() => pendingTab)
      .then(() => saveConfigSetting(configurationGroups, key, value))
      .then(async () => {
        await view.webview.postMessage({
          type: "settingSaveResult",
          key,
          success: true,
        });
        if (state.webviewReady) publish();
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("settingSaveResult", error, { key });
        update(true);
      });
    return;
  }

  if (message.type === "browseSettingDirectory") {
    if (!("key" in message) || typeof message.key !== "string") {
      return;
    }

    const key = message.key;
    const index = "index" in message ? message.index : undefined;
    let expectedRoot: string | undefined;
    if (index !== undefined) {
      if (
        typeof index !== "number" ||
        !Number.isInteger(index) ||
        !("expectedRoot" in message) ||
        typeof message.expectedRoot !== "string"
      ) {
        return;
      }
      expectedRoot = message.expectedRoot;
    } else if ("expectedRoot" in message) {
      return;
    }
    state.saveQueue = state.saveQueue
      .then(() =>
        browseSettingDirectory(configurationGroups, key, index, expectedRoot),
      )
      .then(async (result) => {
        await view.webview.postMessage({
          type: "directoryBrowseResult",
          key,
          success: true,
          ...result,
        });
        update(true);
      })
      .catch(async (error: unknown) => {
        await postErrorResult("directoryBrowseResult", error, { key });
        update(true);
      });
    return;
  }
}
