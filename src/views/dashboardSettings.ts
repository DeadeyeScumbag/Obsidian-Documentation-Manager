import * as vscode from "vscode";
import {
  COMPONENT_KINDS,
  getActiveWorkspaceFolder,
  getWorkspaceConfigTarget,
  requireActiveWorkspaceFolder,
} from "../config";
import { validateDocProperties } from "../config/docProperties";
import {
  detectRootFrameworks,
  getFrameworkDefinitions,
  getRootFrameworks,
} from "../config/frameworks";
import { getErrorMessage } from "../errorMessage";
import { getSchedulerSetting } from "../config/schedulerDefaults";
import { getRelPath, isInsideRoot, pathSep } from "../fileSync/paths";
import type { PanelState } from "./documentationPanel";
import {
  isRecord,
  isSettingSchema,
  isValidSettingValue,
} from "./settingSchema";
import type { ConfigurationGroup } from "./settingSchema";

const mdPreviewSetting = "workspaceMarkdownPreview";
const mdPattern = "*.md";
const mdPreviewEditor = "vscode.markdown.preview.editor";

/**
 * Detects the frameworks used in the root directories of the active workspace.
 * @returns A record mapping each root directory to its detected frameworks or an error message if detection failed.
 * @environment Needs review. Observed imports: `../config`, `vscode`, `../config/frameworks`, `../errorMessage`.
 */
export async function getDetectedRootFrameworks(): Promise<
  Record<string, { frameworks?: string[]; error?: string }>
> {
  const folder = getActiveWorkspaceFolder();
  if (!folder) return {};
  const config = vscode.workspace.getConfiguration(
    "source-doc-watcher",
    folder.uri,
  );
  const roots = config.get<string[]>("sourceRoots", []);
  const definitions = getFrameworkDefinitions(
    config.get<unknown>("frameworkDefinitions", {}),
  );
  return Object.fromEntries(
    await Promise.all(
      roots.map(async (root) => {
        try {
          return [
            root,
            {
              frameworks: await detectRootFrameworks(
                root,
                folder.uri.fsPath,
                roots,
                {},
                definitions,
              ),
            },
          ] as const;
        } catch (error) {
          return [root, { error: getErrorMessage(error) }] as const;
        }
      }),
    ),
  );
}

/**
 * Builds dashboard setting state from schemas and the active workspace configuration.
 * @param configGroups The parsed configuration groups.
 * @returns The setting groups and available component kinds.
 * @environment Needs review. Observed imports: `../config`, `vscode`, `./settingSchema`, `../config/schedulerDefaults`.
 */
export function getSettingsState(
  configGroups: ConfigurationGroup[],
): Pick<PanelState, "settingGroups" | "componentKinds"> {
  const folder = getActiveWorkspaceFolder();
  const configuration = folder
    ? vscode.workspace.getConfiguration("source-doc-watcher", folder.uri)
    : undefined;

  return {
    settingGroups: [
      ...configGroups.map(({ title, settings }) => ({
        title,
        settings: settings.map(({ key, label, schema }) => {
          const valueSchema = isSettingSchema(schema.additionalProperties)
            ? schema.additionalProperties
            : undefined;
          return {
            key,
            label,
            type: schema.type,
            description: schema.description ?? "",
            value:
              title === "Scheduler Settings" &&
              configuration &&
              typeof schema.default === "number"
                ? getSchedulerSetting(configuration, key, schema.default)
                : (configuration?.get<unknown>(key, schema.default) ??
                  schema.default),
            enum: schema.enum,
            minimum: schema.minimum,
            maximum: schema.maximum,
            sliderMaximum:
              title === "Scheduler Settings" &&
              typeof schema.default === "number"
                ? Math.max((schema.minimum ?? 0) + 1, schema.default * 10)
                : undefined,
            minLength: schema.minLength,
            itemType: schema.items?.type,
            valueType: valueSchema?.type,
            valueItemType: valueSchema?.items?.type,
            isDirectory: ["docRoot", "templateRoot", "sourceRoots"].includes(
              key,
            ),
          };
        }),
      })),
      {
        title: "Editor Settings",
        settings: [
          {
            key: mdPreviewSetting,
            label: "Open Markdown as preview",
            type: "boolean",
            description:
              "Set Markdown Preview as the default editor for Markdown files in this workspace. Other editor associations are preserved.",
            value: folder
              ? vscode.workspace
                  .getConfiguration("workbench")
                  .inspect<Record<string, string>>("editorAssociations")
                  ?.workspaceValue?.[mdPattern] === mdPreviewEditor
              : false,
          },
        ],
      },
    ],
    componentKinds: [...(COMPONENT_KINDS ?? [])].sort(),
  };
}

/**
 * Validates document property definitions and their component template choices.
 * @param value The property definitions to validate.
 */
function validateDocumentProperties(value: Record<string, unknown>): void {
  const error = validateDocProperties(value, "dashboard");
  if (error) throw new Error(error);

  const component = value.componentType;
  if (
    isRecord(component) &&
    Array.isArray(component.validValues) &&
    component.validValues.some(
      (option) => typeof option !== "string" || !COMPONENT_KINDS.has(option),
    )
  ) {
    throw new Error("Component type values must have matching templates.");
  }
  if (
    isRecord(component) &&
    component.default !== "" &&
    (typeof component.default !== "string" ||
      !COMPONENT_KINDS.has(component.default))
  ) {
    throw new Error(
      "The default component type must have a matching template.",
    );
  }
  if (
    isRecord(component) &&
    isRecord(component.rootDefaults) &&
    Object.values(component.rootDefaults).some(
      (entry) =>
        entry !== null &&
        entry !== "" &&
        (typeof entry !== "string" || !COMPONENT_KINDS.has(entry)),
    )
  ) {
    throw new Error(
      "Source root component defaults must have matching templates.",
    );
  }
}

/**
 * Validates and saves a dashboard configuration setting.
 * @param groups The known configuration groups.
 * @param key The setting key.
 * @param value The value to save.
 * @returns A promise that resolves after the configuration update.
 * @environment Needs review. Observed imports: `./settingSchema`, `../config`, `vscode`, `../config/frameworks`.
 */
export async function saveConfigSetting(
  groups: ConfigurationGroup[],
  key: string,
  value: unknown,
): Promise<void> {
  if (key === mdPreviewSetting) {
    if (typeof value !== "boolean") {
      throw new Error(`Invalid value for setting "${key}".`);
    }
    requireActiveWorkspaceFolder("Open a workspace folder to update settings.");
    const configuration = vscode.workspace.getConfiguration("workbench");
    const current =
      configuration.inspect<unknown>("editorAssociations")?.workspaceValue;
    if (current !== undefined && !isRecord(current)) {
      throw new Error("Workspace editor associations must be an object.");
    }
    const associations = { ...current };
    const existing = associations[mdPattern];
    if (value && existing !== undefined && existing !== mdPreviewEditor) {
      throw new Error(
        "The workspace already has a Markdown editor association. Remove it in VS Code settings before enabling this option.",
      );
    }
    if (value) associations[mdPattern] = mdPreviewEditor;
    else if (existing === mdPreviewEditor) {
      delete associations[mdPattern];
    } else return;
    await configuration.update(
      "editorAssociations",
      Object.keys(associations).length ? associations : undefined,
      vscode.ConfigurationTarget.Workspace,
    );
    return;
  }
  const setting = groups
    .flatMap((group) => group.settings)
    .find((entry) => entry.key === key);
  if (!setting) {
    throw new Error(`Unknown setting "${key}".`);
  }
  if (!isValidSettingValue(setting.schema, value)) {
    throw new Error(`Invalid value for setting "${key}".`);
  }
  if (key === "docProps" && isRecord(value)) {
    validateDocumentProperties(value);
  }
  const folder = requireActiveWorkspaceFolder(
    "Open a workspace folder to update settings.",
  );
  const settings = vscode.workspace.getConfiguration(
    "source-doc-watcher",
    folder.uri,
  );
  if (key === "frameworkDefinitions" || key === "rootFrameworks") {
    const definitions = getFrameworkDefinitions(
      key === "frameworkDefinitions"
        ? value
        : settings.get<unknown>("frameworkDefinitions", {}),
    );
    getRootFrameworks(
      key === "rootFrameworks"
        ? value
        : settings.get<unknown>("rootFrameworks", {}),
      definitions,
    );
  }

  await settings.update(key, value, getWorkspaceConfigTarget());
}

/**
 * Prompts for a workspace directory and saves it to a directory setting.
 * @param groups The known configuration groups.
 * @param key The directory setting key.
 * @param i The source root index to replace, if editing an existing entry.
 * @param expectedRoot The expected existing value at the selected index.
 * @returns Whether selection was cancelled or the directory was already present.
 * @environment Needs review. Observed imports: `../config`, `vscode`, `../fileSync/paths`.
 */
export async function browseSettingDirectory(
  groups: ConfigurationGroup[],
  key: string,
  i?: number,
  expectedRoot?: string,
): Promise<{ cancelled?: boolean; alreadyAdded?: boolean }> {
  if (!["docRoot", "templateRoot", "sourceRoots"].includes(key)) {
    throw new Error(`Setting "${key}" is not a directory setting.`);
  }
  if (i !== undefined && key !== "sourceRoots") {
    throw new Error("Only source directory entries can be edited.");
  }

  const folder = requireActiveWorkspaceFolder(
    "Open a workspace folder to browse for a directory.",
  );

  const selected = await vscode.window.showOpenDialog({
    canSelectFiles: false,
    canSelectFolders: true,
    canSelectMany: false,
    defaultUri: folder.uri,
    openLabel:
      key === "sourceRoots" && i === undefined
        ? "Add Directory"
        : "Select Directory",
    title:
      key === "sourceRoots"
        ? i === undefined
          ? "Add Source Directory"
          : "Change Source Directory"
        : "Select Directory",
  });
  if (!selected?.length) return { cancelled: true };

  const selectedUri = selected[0];
  if (!isInsideRoot(folder.uri.fsPath, selectedUri.fsPath)) {
    throw new Error("Choose a directory inside the active workspace folder.");
  }

  const relativePath =
    getRelPath(folder.uri.fsPath, selectedUri.fsPath)
      .split(pathSep)
      .join("/") || ".";
  if (key === "sourceRoots") {
    const settings = vscode.workspace.getConfiguration(
      "source-doc-watcher",
      folder.uri,
    );
    const currentRoots = settings.get<string[]>("sourceRoots", []);
    const updatedRoots = [...currentRoots];
    if (i !== undefined) {
      if (
        i < 0 ||
        i >= currentRoots.length ||
        currentRoots[i] !== expectedRoot
      ) {
        throw new Error("The source directory list changed. Please try again.");
      }
      if (currentRoots[i] === relativePath) return {};
      if (
        currentRoots.some(
          (root, rootIndex) => rootIndex !== i && root === relativePath,
        )
      ) {
        return { alreadyAdded: true };
      }
      updatedRoots[i] = relativePath;
    } else {
      if (currentRoots.includes(relativePath)) return { alreadyAdded: true };
      updatedRoots.push(relativePath);
    }
    await saveConfigSetting(groups, key, updatedRoots);
    return {};
  }

  await saveConfigSetting(groups, key, relativePath);
  return {};
}
