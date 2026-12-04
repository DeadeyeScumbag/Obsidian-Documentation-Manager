import * as vscode from "vscode";
import type {
  DefaultDocProps,
  LanguageProfile,
  SourceLanguage,
  TableRow,
} from "@Types";
import { normalizeExtension } from "@Paths";
import os from "node:os";

const LANGUAGE_PROFILES: Record<SourceLanguage, LanguageProfile> = {
  typescript: {
    sourceFileExtensions: [".ts", ".tsx"],
    ignoreFileExtensions: [
      ".spec.ts",
      ".spec.tsx",
      ".test.ts",
      ".test.tsx",
      ".d.ts",
      ".config.ts",
      ".setup.ts",
    ],
  },
  javascript: {
    sourceFileExtensions: [".js", ".jsx"],
    ignoreFileExtensions: [
      ".spec.js",
      ".spec.jsx",
      ".test.js",
      ".test.jsx",
      ".config.js",
      ".setup.js",
    ],
  },
};

export interface WatcherConfig {
  projectRoot: string;
  docRoot: string;
  srcRoots: string[];
  sourceLanguage: SourceLanguage;
  sourceFileExtensions: string[];
  ignoreFileExtensions: string[];
  ignoredFiles: string[];
  ignoredDirectories: string[];
  hashAlgorithm: string;
  maxReadAttempts: number;
  retryDelayMs: number;
  hashStreamChunkSize: number;
  renameMarkDurationMs: number;
  cellStyleLeft: string;
  cellStyleCenter: string;
  cellStyleRight: string;
  propsTableHeader: TableRow;
  defaultDocProps: DefaultDocProps;
  includeWhereUsed: boolean;
  customDocProps: Record<string, string>;
  customDocPropOptions: Record<string, string[]>;
  writeStabilityMs: number;
  writePollIntervalMs: number;
  templateRoot: string;
  mdCheckboxString: string;
  maxRetries: number;
  baseRetryDelayMs: number;
  cleanupDebounceMs: number;
  docBodyMarker: string;
  docStatuses: string[];
  platforms: string[];
  defaultComponentType: string;
  rootPlatforms: Record<string, string>;
}

export function getWatcherConfig(): WatcherConfig {
  const folder = vscode.workspace.workspaceFolders?.[0];
  if (!folder) {
    throw new Error(
      "Open a workspace folder to run the source documentation watcher.",
    );
  }

  const settings = vscode.workspace.getConfiguration(
    "source-doc-watcher",
    folder.uri,
  );

  const customDocPropOptionsSetting =
    settings.inspect<Record<string, string[]>>("customDocPropOptions");
  const configuredCustomDocPropOptions = {
    ...(customDocPropOptionsSetting?.globalValue ?? {}),
    ...(customDocPropOptionsSetting?.workspaceValue ?? {}),
    ...(customDocPropOptionsSetting?.workspaceFolderValue ?? {}),
  };
  const language = settings.get<SourceLanguage>("sourceLanguage", "typescript");
  const profile = LANGUAGE_PROFILES[language] ?? LANGUAGE_PROFILES.typescript;

  return {
    projectRoot: folder.uri.fsPath,
    docRoot: settings.get<string>("docRoot", "docs"),
    srcRoots: settings
      .get<string[]>("sourceRoots", ["admin", "mobile"])
      .map((root) => root.trim())
      .filter(Boolean),

    // Explicit extension settings override the selected language profile.
    sourceFileExtensions: settings
      .get<string[]>("sourceFileExtensions", profile.sourceFileExtensions)
      .map(normalizeExtension)
      .filter(Boolean),
    ignoreFileExtensions: settings
      .get<string[]>("ignoreFileExtensions", profile.ignoreFileExtensions)
      .map(normalizeExtension)
      .filter(Boolean),

    sourceLanguage: language,
    ignoredFiles: settings.get<string[]>("ignoredFiles", [
      "types.ts",
      "legacy.tsx",
      "redirect.ts",
    ]),
    ignoredDirectories: settings.get<string[]>("ignoredDirectories", [
      "node_modules",
      "vendor",
      "generated",
      ".vscode",
      ".expo",
      "android",
      ".next",
      "public",
      "assets",
    ]),
    hashAlgorithm: settings.get<string>("hashAlgorithm", "sha256"),
    maxReadAttempts: settings.get<number>("maxReadAttempts", 5),
    retryDelayMs: settings.get<number>("retryDelayMs", 100),
    hashStreamChunkSize: settings.get<number>("hashStreamChunkSize", 64 * 1024),
    renameMarkDurationMs: settings.get<number>("renameMarkDurationMs", 1500),

    cellStyleLeft: settings.get<string>(
      "cellStyleLeft",
      "vertical-align: middle;",
    ),
    cellStyleCenter: settings.get<string>(
      "cellStyleCenter",
      "vertical-align: middle; text-align: center;",
    ),
    cellStyleRight: settings.get<string>(
      "cellStyleRight",
      "vertical-align: middle; text-align: right;",
    ),

    propsTableHeader: settings.get<TableRow>("propsTableHeader", {
      id: "header",
      header: true,
      content: [
        { id: "name", value: "Name", style: "vertical-align: middle;" },
        {
          id: "type",
          value: "Type",
          style: "vertical-align: middle; text-align: center;",
        },
        {
          id: "required",
          value: "Required",
          style: "vertical-align: middle; text-align: center;",
        },
        {
          id: "default",
          value: "Default",
          style: "vertical-align: middle; text-align: center;",
        },
        {
          id: "description",
          value: "Description",
          style: "vertical-align: middle;",
        },
      ],
    }),

    defaultDocProps: settings.get<DefaultDocProps>("defaultDocProps", {
      fileName: "[{{fileName}}](vscode:{{sourcePath}})",
      componentType: "",
      Author: os.userInfo().username,
      Status: "alpha",
      Platforms: "Both",
      lastReviewed: new Date().toISOString().slice(0, 10),
      reviewedBy: "{{reviewer}}",
    }),
    includeWhereUsed: settings.get<boolean>("includeWhereUsed", true),
    customDocProps: settings.get<Record<string, string>>("customDocProps", {}),
    customDocPropOptions: Object.fromEntries(
      Object.entries(
        configuredCustomDocPropOptions,
      )
        .map(([key, options]) => [
          key,
          options.map((option) => option.trim()).filter(Boolean),
        ])
        .filter(([, options]) => options.length > 0),
    ),
    writeStabilityMs: settings.get<number>("writeStabilityMs", 500),
    writePollIntervalMs: settings.get<number>("writePollIntervalMs", 100),
    templateRoot: settings.get<string>("templateRoot", "docs/templates"),
    mdCheckboxString: settings.get<string>("mdCheckboxString", "- [ ]"),
    maxRetries: settings.get<number>("maxRetries", 3),
    baseRetryDelayMs: settings.get<number>("baseRetryDelayMs", 200),
    cleanupDebounceMs: settings.get<number>("cleanupDebounceMs", 1000),
    docBodyMarker: settings.get<string>(
      "docBodyMarker",
      "\n<!-- DOC-BODY -->\n",
    ),
    docStatuses: settings
      .get<string[]>("docStatuses", [
        "alpha",
        "beta",
        "in-review",
        "active",
        "deprecated",
      ])
      .map((status) => status.trim())
      .filter(Boolean),
    platforms: settings
      .get<string[]>("platforms", ["iOS", "Android", "Both", "Web"])
      .map((platform) => platform.trim())
      .filter(Boolean),
    defaultComponentType:
      settings.get<string>("defaultComponentType", "generic").trim() ||
      "generic",
    rootPlatforms: Object.fromEntries(
      Object.entries(
        settings.get<Record<string, string>>("rootPlatforms", {
          admin: "Web",
          mobile: "Both",
        }),
      )
        .map(([root, platform]) => [
          root
            .trim()
            .replaceAll("\\", "/")
            .replace(/^\/+|\/+$/g, ""),
          platform.trim(),
        ])
        .filter(([root, platform]) => Boolean(root) && Boolean(platform)),
    ),
  };
}
