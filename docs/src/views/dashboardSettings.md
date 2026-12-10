---
fileName: "[dashboardSettings.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/dashboardSettings.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# getDetectedRootFrameworks
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->

<!-- id:returns -->
### Returns: Promise&lt;Record&lt;string, { frameworks?: string[]; error?: string; }&gt;&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
const result = await getDetectedRootFrameworks();
// result: Record<string, { frameworks?: string[]; error?: string; }>
```
<!-- /id:example -->
<!-- odm:example-hash:3f021cf0462acdc19418aa8c1cc4555b5e75cf7d23bdaf4bcc6367072b5fec80 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `configuration.get`, `getFrameworkDefinitions`, `Object.fromEntries`, `Promise.all`, `roots.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:71ae85bba5c5ab430109d161a50a77f993dcddd0aac5db78b10fb509f4e672f5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `vscode`, `../config/frameworks`, `../errorMessage`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:e02bf126130505797ba29c7dfdff81c9313ba8f88c856bae4303baa7e8d9c77f -->


---
<br>
<br>


# getSettingsState
---
<!-- id:functionDescription -->
Builds dashboard setting state from schemas and the active workspace configuration.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3765190e1518fa5faecd0f59b70ed5516fff3b3d6fcdf043251f7086446edde9 -->
## Arguments
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->
<table>
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<th style="vertical-align: middle;">Name</th>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<th style="vertical-align: middle; text-align: center;">Type</th>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.required -->
<th style="vertical-align: middle; text-align: center;">Required</th>
<!-- /id:propsTable.header.required -->
<!-- id:propsTable.header.default -->
<th style="vertical-align: middle; text-align: center;">Default</th>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.description -->
<th style="vertical-align: middle;">Description</th>
<!-- /id:propsTable.header.description -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.configurationGroups -->
<tr>
<!-- id:propsTable.configurationGroups.name -->
<td style="vertical-align: middle;"><code>configurationGroups</code></td>
<!-- /id:propsTable.configurationGroups.name -->
<!-- id:propsTable.configurationGroups.type -->
<td style="vertical-align: middle; text-align: center;"><code>ConfigurationGroup[]</code></td>
<!-- /id:propsTable.configurationGroups.type -->
<!-- id:propsTable.configurationGroups.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.configurationGroups.req -->
<!-- id:propsTable.configurationGroups.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.configurationGroups.default -->
<!-- id:propsTable.configurationGroups.desciption -->
<td style="vertical-align: middle;">The parsed configuration groups.</td>
<!-- /id:propsTable.configurationGroups.desciption -->
</tr>
<!-- /id:propsTable.configurationGroups -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Pick&lt;PanelState, "settingGroups" | "componentKinds"&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The setting groups and available component kinds.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:938c7ad4d27184471b9b02ba397063e5907ced9620c0d5d37dab9b1193696d24 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// configurationGroups: ConfigurationGroup[] (required) - The parsed configuration groups.
const result = getSettingsState(configurationGroups);
// result: Pick<PanelState, "settingGroups" | "componentKinds">
```
<!-- /id:example -->
<!-- odm:example-hash:fc30c1e8f4bef24b2d76e01ad6085fd7236971683d0458c0b6eb6e50e5cbbaa2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `configurationGroups.map`, `vscode.workspace
                  .getConfiguration("workbench")
                  .inspect`, `vscode.workspace
                  .getConfiguration`, `[...(COMPONENT_KINDS ?? [])].sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2335850577c37d2ec8643f7c26bd5b4bc386058853188d2371d10f93efbe219 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `vscode`, `./settingSchema`, `../config/schedulerDefaults`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:664e8328e03e0874eb7dc1594550ebec44e69cfff2d218929421b08cc8fce829 -->


---
<br>
<br>


# saveConfigurationSetting
---
<!-- id:functionDescription -->
Validates and saves a dashboard configuration setting.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e4e06090256f5dea3e61a05cb864f86a333e6914ceafbb664bce5c66b77bbe5d -->
## Arguments
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->
<table>
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<th style="vertical-align: middle;">Name</th>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<th style="vertical-align: middle; text-align: center;">Type</th>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.required -->
<th style="vertical-align: middle; text-align: center;">Required</th>
<!-- /id:propsTable.header.required -->
<!-- id:propsTable.header.default -->
<th style="vertical-align: middle; text-align: center;">Default</th>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.description -->
<th style="vertical-align: middle;">Description</th>
<!-- /id:propsTable.header.description -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.groups -->
<tr>
<!-- id:propsTable.groups.name -->
<td style="vertical-align: middle;"><code>groups</code></td>
<!-- /id:propsTable.groups.name -->
<!-- id:propsTable.groups.type -->
<td style="vertical-align: middle; text-align: center;"><code>ConfigurationGroup[]</code></td>
<!-- /id:propsTable.groups.type -->
<!-- id:propsTable.groups.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.groups.req -->
<!-- id:propsTable.groups.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.groups.default -->
<!-- id:propsTable.groups.desciption -->
<td style="vertical-align: middle;">The known configuration groups.</td>
<!-- /id:propsTable.groups.desciption -->
</tr>
<!-- /id:propsTable.groups -->
<!-- id:propsTable.key -->
<tr>
<!-- id:propsTable.key.name -->
<td style="vertical-align: middle;"><code>key</code></td>
<!-- /id:propsTable.key.name -->
<!-- id:propsTable.key.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.key.type -->
<!-- id:propsTable.key.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.key.req -->
<!-- id:propsTable.key.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.key.default -->
<!-- id:propsTable.key.desciption -->
<td style="vertical-align: middle;">The setting key.</td>
<!-- /id:propsTable.key.desciption -->
</tr>
<!-- /id:propsTable.key -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The value to save.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after the configuration update.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:7be447696a844012f8beb6b9a3c75b7426cd12fb222a5b4a8a77139ef08eaabc -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// groups: ConfigurationGroup[] (required) - The known configuration groups.
// key: string (required) - The setting key.
// value: unknown (required) - The value to save.
await saveConfigurationSetting(groups, key, value);
```
<!-- /id:example -->
<!-- odm:example-hash:9d6cbc0fffe93ae84e686774b081b093c572c8e058fd317a20807fe9b27d4cd0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `requireActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `configuration.inspect`, `isRecord`, `configuration.update`, `Object.keys`, `groups
    .flatMap((group) => group.settings)
    .find`, `groups
    .flatMap`, `isValidSettingValue`, `validateDocumentProperties`, `getFrameworkDefinitions`, `settings.get`, `getRootFrameworks`, `settings.update`, `getWorkspaceConfigurationTarget`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b6fb4e6516bac7f54b20813769377430dba9d2044cdfaabd8b6b2fd13c04450e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Workspace editor associations must be an object.`, `The workspace already has a Markdown editor association. Remove it in VS Code settings before enabling this option.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:912ae65407b7fe599f90bfbf52eedae6ef87a6b09f8b7fa52cc0005dbeb1b1b3 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./settingSchema`, `../config`, `vscode`, `../config/frameworks`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c8478b13a9f8f3b7fe809474fdb1788770a7c6610201e68d01378d461e4a840e -->


---
<br>
<br>


# browseSettingDirectory
---
<!-- id:functionDescription -->
Prompts for a workspace directory and saves it to a directory setting.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6c5264abb93ae24cb1b22e7ca3cdac5aaace6b08a2d8f6c957e6ff2b186a0b63 -->
## Arguments
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->
<table>
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<th style="vertical-align: middle;">Name</th>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<th style="vertical-align: middle; text-align: center;">Type</th>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.required -->
<th style="vertical-align: middle; text-align: center;">Required</th>
<!-- /id:propsTable.header.required -->
<!-- id:propsTable.header.default -->
<th style="vertical-align: middle; text-align: center;">Default</th>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.description -->
<th style="vertical-align: middle;">Description</th>
<!-- /id:propsTable.header.description -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.groups -->
<tr>
<!-- id:propsTable.groups.name -->
<td style="vertical-align: middle;"><code>groups</code></td>
<!-- /id:propsTable.groups.name -->
<!-- id:propsTable.groups.type -->
<td style="vertical-align: middle; text-align: center;"><code>ConfigurationGroup[]</code></td>
<!-- /id:propsTable.groups.type -->
<!-- id:propsTable.groups.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.groups.req -->
<!-- id:propsTable.groups.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.groups.default -->
<!-- id:propsTable.groups.desciption -->
<td style="vertical-align: middle;">The known configuration groups.</td>
<!-- /id:propsTable.groups.desciption -->
</tr>
<!-- /id:propsTable.groups -->
<!-- id:propsTable.key -->
<tr>
<!-- id:propsTable.key.name -->
<td style="vertical-align: middle;"><code>key</code></td>
<!-- /id:propsTable.key.name -->
<!-- id:propsTable.key.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.key.type -->
<!-- id:propsTable.key.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.key.req -->
<!-- id:propsTable.key.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.key.default -->
<!-- id:propsTable.key.desciption -->
<td style="vertical-align: middle;">The directory setting key.</td>
<!-- /id:propsTable.key.desciption -->
</tr>
<!-- /id:propsTable.key -->
<!-- id:propsTable.index -->
<tr>
<!-- id:propsTable.index.name -->
<td style="vertical-align: middle;"><code>index</code></td>
<!-- /id:propsTable.index.name -->
<!-- id:propsTable.index.type -->
<td style="vertical-align: middle; text-align: center;"><code>number | undefined</code></td>
<!-- /id:propsTable.index.type -->
<!-- id:propsTable.index.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.index.req -->
<!-- id:propsTable.index.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.index.default -->
<!-- id:propsTable.index.desciption -->
<td style="vertical-align: middle;">The source root index to replace, if editing an existing entry.</td>
<!-- /id:propsTable.index.desciption -->
</tr>
<!-- /id:propsTable.index -->
<!-- id:propsTable.expectedRoot -->
<tr>
<!-- id:propsTable.expectedRoot.name -->
<td style="vertical-align: middle;"><code>expectedRoot</code></td>
<!-- /id:propsTable.expectedRoot.name -->
<!-- id:propsTable.expectedRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.expectedRoot.type -->
<!-- id:propsTable.expectedRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.expectedRoot.req -->
<!-- id:propsTable.expectedRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.expectedRoot.default -->
<!-- id:propsTable.expectedRoot.desciption -->
<td style="vertical-align: middle;">The expected existing value at the selected index.</td>
<!-- /id:propsTable.expectedRoot.desciption -->
</tr>
<!-- /id:propsTable.expectedRoot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;{ cancelled?: boolean; alreadyAdded?: boolean; }&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether selection was cancelled or the directory was already present.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ea473d62ba76bb12a1d26d590c9dcc075146a678f1762602fcecfb496571713a -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// groups: ConfigurationGroup[] (required) - The known configuration groups.
// key: string (required) - The directory setting key.
// index: number | undefined (optional) - The source root index to replace, if editing an existing entry.
// expectedRoot: string | undefined (optional) - The expected existing value at the selected index.
const result = await browseSettingDirectory(groups, key, index, expectedRoot);
// result: { cancelled?: boolean; alreadyAdded?: boolean; }
```
<!-- /id:example -->
<!-- odm:example-hash:e92886178fcf7d9baeaca2caf6d47d18ff0f81c5a53d20b4f22d5b6bdcf2a051 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `["docRoot", "templateRoot", "sourceRoots"].includes`, `requireActiveWorkspaceFolder`, `vscode.window.showOpenDialog`, `isInsideRoot`, `getRelPath(folder.uri.fsPath, selectedUri.fsPath)
      .split(pathSep)
      .join`, `getRelPath(folder.uri.fsPath, selectedUri.fsPath)
      .split`, `getRelPath`, `vscode.workspace.getConfiguration`, `settings.get`, `currentRoots.some`, `currentRoots.includes`, `updatedRoots.push`, `saveConfigurationSetting`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cb256694d720d6f9ae363ca21263325dba1213651684ccc4de95f6411fe3f1d4 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Only source directory entries can be edited.`, `Choose a directory inside the active workspace folder.`, `The source directory list changed. Please try again.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:0456e7e03e56110b7a3ce61cf4a2e8990f9300509d95a2d4d09077aee43c547d -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `vscode`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:859541ef9ad3745bb5d26c200e33b89985c53a7ec8ed837048bd13f510ca3c89 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmI5MmI5MzgzODkxNzlmODhmZDIyYmU0ZDdjNjM4NDEwNDg2NGJiMjMxYmNiZjVjNzc2OTE1OTJhZTUzMDNhNSIsInNlbGVjdGVkIjoiNmI5MmI5MzgzODkxNzlmODhmZDIyYmU0ZDdjNjM4NDEwNDg2NGJiMjMxYmNiZjVjNzc2OTE1OTJhZTUzMDNhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzOGM0NWM2NjI4MmEyYTRjOTA1Y2NiNGQ2ZTk0ZDY3ZDU3ZWViZDY0NTA4NjRmYmU3MDZmYmJmYTQxMDliYmUiLCJzZWxlY3RlZCI6IjUzOGM0NWM2NjI4MmEyYTRjOTA1Y2NiNGQ2ZTk0ZDY3ZDU3ZWViZDY0NTA4NjRmYmU3MDZmYmJmYTQxMDliYmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2YwMjFjZjA0NjJhY2RjMTk0MThhYThjMWNjNDU1NWI1ZTc1Y2Y3ZDIzYmRhZjRiY2M2MzY3MDcyYjVmZWM4MCIsInNlbGVjdGVkIjoiM2YwMjFjZjA0NjJhY2RjMTk0MThhYThjMWNjNDU1NWI1ZTc1Y2Y3ZDIzYmRhZjRiY2M2MzY3MDcyYjVmZWM4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3MWFlODViYmE1YzVhYjQzMDEwOWQxNjFhNTBhNzdmOTkzZGNkZGQwYWFjNWRiNzhiMTBmYjUwOWY0ZTY3MmY1Iiwic2VsZWN0ZWQiOiI3MWFlODViYmE1YzVhYjQzMDEwOWQxNjFhNTBhNzdmOTkzZGNkZGQwYWFjNWRiNzhiMTBmYjUwOWY0ZTY3MmY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImUwMmJmMTI2MTMwNTA1Nzk3YmEyOWM3ZGZkZmY4MWM5MzEzYmE4Zjg4Yzg1NmJhZTQzMDNiYWE3ZThkOWM3N2YiLCJzZWxlY3RlZCI6ImUwMmJmMTI2MTMwNTA1Nzk3YmEyOWM3ZGZkZmY4MWM5MzEzYmE4Zjg4Yzg1NmJhZTQzMDNiYWE3ZThkOWM3N2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5OWQyYmUzZTVhYWYyZTdmYzA0OWJjMjAxNTBjNTRlNzViZmQ1NzE3YTUyNDgxMTQ4OWUwODI1ZTkyMTA2OTJhIiwic2VsZWN0ZWQiOiI5OWQyYmUzZTVhYWYyZTdmYzA0OWJjMjAxNTBjNTRlNzViZmQ1NzE3YTUyNDgxMTQ4OWUwODI1ZTkyMTA2OTJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzNzY1MTkwZTE1MThmYTVmYWVjZDBmNTliNzBlZDU1MTZmZmYzYjNkNmZjZGYwNDMyNTFmNzA4NjQ0NmVkZGU5Iiwic2VsZWN0ZWQiOiIzNzY1MTkwZTE1MThmYTVmYWVjZDBmNTliNzBlZDU1MTZmZmYzYjNkNmZjZGYwNDMyNTFmNzA4NjQ0NmVkZGU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjAzNDYzYmI4OTVlNTA1ZWE2NzAzMTIyNDU3NWE5OGY2MGI5ZjFiMjFhZDNiZTI2MmNiZmRkYWMzNmYyMTI2MjgiLCJzZWxlY3RlZCI6IjAzNDYzYmI4OTVlNTA1ZWE2NzAzMTIyNDU3NWE5OGY2MGI5ZjFiMjFhZDNiZTI2MmNiZmRkYWMzNmYyMTI2MjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZDljYTE3MGMxMzE2OGYxMWM5MDk3YzBiMmJhOGU4NGEyMjEyYTE2NDhhMDhiNmFkZTlmNWE3NDQ0YjBkOTcwIiwic2VsZWN0ZWQiOiI2ZDljYTE3MGMxMzE2OGYxMWM5MDk3YzBiMmJhOGU4NGEyMjEyYTE2NDhhMDhiNmFkZTlmNWE3NDQ0YjBkOTcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTM4YzdhZDRkMjcxODQ0NzFiOWIwMmJhMzk3MDYzZTU5MDdjZWQ5NjIwYzBkNWQzN2RhYjliMTE5MzY5NmQyNCIsInNlbGVjdGVkIjoiOTM4YzdhZDRkMjcxODQ0NzFiOWIwMmJhMzk3MDYzZTU5MDdjZWQ5NjIwYzBkNWQzN2RhYjliMTE5MzY5NmQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZjMzBjMWU4ZjRiZWYyNGIyZDc2ZTAxYWQ2MDg1ZmQ3MjM2OTcxNjgzZDA0NThjMGI2ZWI2ZTUwZTVjYmJhYTIiLCJzZWxlY3RlZCI6ImZjMzBjMWU4ZjRiZWYyNGIyZDc2ZTAxYWQ2MDg1ZmQ3MjM2OTcxNjgzZDA0NThjMGI2ZWI2ZTUwZTVjYmJhYTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzIzMzU4NTA1NzdjMzdkMmVjODY0M2Y3YzI2YmQ1YjRiYzM4NjA1ODg1MzE4OGQyMzcxZDEwZjkzZWZiZTIxOSIsInNlbGVjdGVkIjoiYzIzMzU4NTA1NzdjMzdkMmVjODY0M2Y3YzI2YmQ1YjRiYzM4NjA1ODg1MzE4OGQyMzcxZDEwZjkzZWZiZTIxOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2NjRlODMyOGUwM2UwODc0ZWI3ZGMxNTk0NTUwZWJlYzQ0ZTY5Y2ZmZjJkMjE4OTI5NDIxYjA4Y2M4ZmNlODI5Iiwic2VsZWN0ZWQiOiI2NjRlODMyOGUwM2UwODc0ZWI3ZGMxNTk0NTUwZWJlYzQ0ZTY5Y2ZmZjJkMjE4OTI5NDIxYjA4Y2M4ZmNlODI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxOTMyNjE4OWFhYTYyMTg2MDM2MGIxZjRlYzhiNWVlN2ZiMWFlMmQzMDkyYWYzOThhOTgwNzRhMGI1NjIzYTA5Iiwic2VsZWN0ZWQiOiIxOTMyNjE4OWFhYTYyMTg2MDM2MGIxZjRlYzhiNWVlN2ZiMWFlMmQzMDkyYWYzOThhOTgwNzRhMGI1NjIzYTA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU0ZTA2MDkwMjU2ZjVkZWEzZTYxYTA1Y2I4NjRmODZhMzMzZTY5MTRjZWFmYmI2NjRiY2U1YzY2Yjc3YmJlNWQiLCJzZWxlY3RlZCI6ImU0ZTA2MDkwMjU2ZjVkZWEzZTYxYTA1Y2I4NjRmODZhMzMzZTY5MTRjZWFmYmI2NjRiY2U1YzY2Yjc3YmJlNWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYTRmOGE4OTc2ZjhmZGM0YmU2NWE1ODUwMjU1ODU2ODQ5MGY0OTIxMmI3ZDA4NjJiYzUxYzljZTlmNTk3N2M5Iiwic2VsZWN0ZWQiOiJiYTRmOGE4OTc2ZjhmZGM0YmU2NWE1ODUwMjU1ODU2ODQ5MGY0OTIxMmI3ZDA4NjJiYzUxYzljZTlmNTk3N2M5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2JlNDQ3Njk2YTg0NDAxMmY4YmViNmI5YTNjNzViNzQyNmNkMTJmYjIyMmE1YjRhOGE3NzEzOWVmMDhlYWFiYyIsInNlbGVjdGVkIjoiN2JlNDQ3Njk2YTg0NDAxMmY4YmViNmI5YTNjNzViNzQyNmNkMTJmYjIyMmE1YjRhOGE3NzEzOWVmMDhlYWFiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5ZDZjYmMwZmZmZTkzYWU4NGU2ODY3NzRiMDgxYjA5M2M1NzJjOGUwNThmZDMxN2EyMDgwN2ZlOWIyN2Q0Y2QwIiwic2VsZWN0ZWQiOiI5ZDZjYmMwZmZmZTkzYWU4NGU2ODY3NzRiMDgxYjA5M2M1NzJjOGUwNThmZDMxN2EyMDgwN2ZlOWIyN2Q0Y2QwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNmZiNGU2NTE2YmFjN2Y1NGIyMDgxMzc2OTM3NzQzMGRiYTlkMjA0NGNkZmFhYmQ4YjZiMmZkMTNjMDQ0NTBlIiwic2VsZWN0ZWQiOiJiNmZiNGU2NTE2YmFjN2Y1NGIyMDgxMzc2OTM3NzQzMGRiYTlkMjA0NGNkZmFhYmQ4YjZiMmZkMTNjMDQ0NTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMiLCJzZWxlY3RlZCI6IjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzg0NzhiMTNhOWY4ZjNiN2ZlODA5NDc0ZmRiMTc4ODc3MGE3YzY2MTAyMDFlNjhkMDEzNzhkNDYxZTRhODQwZSIsInNlbGVjdGVkIjoiYzg0NzhiMTNhOWY4ZjNiN2ZlODA5NDc0ZmRiMTc4ODc3MGE3YzY2MTAyMDFlNjhkMDEzNzhkNDYxZTRhODQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjE2YTUwZGE1MzA0MTExODU5NDY5ZWU4ODlkZDU4YTRkMjMwOGE1MmEzZjllMTk5NjQxOTU2MTkzMGNiYzYxMiIsInNlbGVjdGVkIjoiZjE2YTUwZGE1MzA0MTExODU5NDY5ZWU4ODlkZDU4YTRkMjMwOGE1MmEzZjllMTk5NjQxOTU2MTkzMGNiYzYxMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmM1MjY0YWJiOTNhZTI0Y2IxYjIyZTdjYTNjZGFjNWFhYWNlNmIwOGEyZDhmNmM5NTdlNmZmMmIxODZhMGI2MyIsInNlbGVjdGVkIjoiNmM1MjY0YWJiOTNhZTI0Y2IxYjIyZTdjYTNjZGFjNWFhYWNlNmIwOGEyZDhmNmM5NTdlNmZmMmIxODZhMGI2MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MjZjNjIwNTYzZDQ2ZDZjMzM5ZWE0MWUxOGIyZjA0NWY5YTEwNTNkODU5NGNmYzAzODk0MWFlZDI2MjljMDRiIiwic2VsZWN0ZWQiOiI3MjZjNjIwNTYzZDQ2ZDZjMzM5ZWE0MWUxOGIyZjA0NWY5YTEwNTNkODU5NGNmYzAzODk0MWFlZDI2MjljMDRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDZkMGQ4MTcxZjM5OTA4Y2Y4YTI1Mzk1ZjFmNmNjNzdiODBiMTUzNmZjNTY0MmQ5Y2NmN2ZiOWU2ODA1YTJhMCIsInNlbGVjdGVkIjoiMDZkMGQ4MTcxZjM5OTA4Y2Y4YTI1Mzk1ZjFmNmNjNzdiODBiMTUzNmZjNTY0MmQ5Y2NmN2ZiOWU2ODA1YTJhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImVhNDczZDYyYmE3NmJiMTJhMWQyNmQ1OTBjOWRjYzA3NTE0NmE2NzhmMTc2MjYwMmZjZWNmYjQ5NjU3MTcxM2EiLCJzZWxlY3RlZCI6ImVhNDczZDYyYmE3NmJiMTJhMWQyNmQ1OTBjOWRjYzA3NTE0NmE2NzhmMTc2MjYwMmZjZWNmYjQ5NjU3MTcxM2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlOTI4ODYxNzhmY2Y3ZDliYWVhY2EyY2FmNmQ0N2QxOGZmMGY4MWM1YTUzZDIwYjRmMjJkNWI2YmRjZjJhMDUxIiwic2VsZWN0ZWQiOiJlOTI4ODYxNzhmY2Y3ZDliYWVhY2EyY2FmNmQ0N2QxOGZmMGY4MWM1YTUzZDIwYjRmMjJkNWI2YmRjZjJhMDUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNiMjU2Njk0ZDcyMGQ2ZjlhZTM2M2NhMjEyNjMzMjVkYmExMjEzNjUxNjg0Y2NjNGRlOTVmNjQxMWZlM2YxZDQiLCJzZWxlY3RlZCI6ImNiMjU2Njk0ZDcyMGQ2ZjlhZTM2M2NhMjEyNjMzMjVkYmExMjEzNjUxNjg0Y2NjNGRlOTVmNjQxMWZlM2YxZDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwNDU2ZTdlMDNlNTYxMTBiN2EzY2U2MWNmNGEyZTg5OTBmOTMwMDUwOWQ5NWEyZDRkMDkwNzdhZWU0M2M1NDdkIiwic2VsZWN0ZWQiOiIwNDU2ZTdlMDNlNTYxMTBiN2EzY2U2MWNmNGEyZTg5OTBmOTMwMDUwOWQ5NWEyZDRkMDkwNzdhZWU0M2M1NDdkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODU5NTQxZWY5YWQzNzQ1YmI1ZDI2YzIwMGUzM2I4OTk4NWM1M2E3ZWM4ZWQ4MzcwNDhiZDEzZjUxMGNhM2M4OSIsInNlbGVjdGVkIjoiODU5NTQxZWY5YWQzNzQ1YmI1ZDI2YzIwMGUzM2I4OTk4NWM1M2E3ZWM4ZWQ4MzcwNDhiZDEzZjUxMGNhM2M4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMi4gQmVoYXZpb3IgYW5kIHJlbGlhYmlsaXR5Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZTdjNGI1NTA5MzVlZDM0NTRlYmQ5ZGM2OWMwODJlZWYwMjA0YjkyODU3ODE1Yjc4MWRkMDFjNmJiNWM1NTQ5MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjMuIEludGVncmF0aW9uIGFuZCBwZXJmb3JtYW5jZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImQ1M2E5OWE3MGVhNTE3MDE0NWI4MTI0NGJkZjUxNTc5MzQxMGRhMDIwYjUyNDJlMGYzMTY2YmM2NWUzMWI5MTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiI0LiBUZXN0aW5nIGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiNWYwNGU2YzQ3ZDU1MDFiMDcwZTJmYjdjOGNhZmYwOWJiN2ViMjg2YTNhNDU3NDAzMzhkMDViYzlkMzg0NDJkYyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
# To Do

---

## 1. Scope and API

---

- [ ] Responsibility, supported runtime, inputs, and outputs are documented.
- [ ] Required and optional inputs, defaults, and invalid combinations are clear.
- [ ] Public types describe the contract without unnecessary `any`.
- [ ] External data is validated at its boundary.

## 2. Behavior and reliability

---

- [ ] Normal, empty, missing, and invalid inputs have defined outcomes.
- [ ] Side effects and state ownership are explicit; inputs are not unexpectedly mutated.
- [ ] Async work, cancellation, concurrency, and cleanup are covered if used.
- [ ] Errors reach the responsible caller or user without silent failures.
- [ ] Diagnostics do not expose sensitive values.

## 3. Integration and performance

---

- [ ] Dependencies and environment assumptions are documented and justified.
- [ ] Expensive work is measured with representative input sizes.
- [ ] UI semantics, focus, themes, and accessibility are checked only if this renders UI.
- [ ] Platform-specific behavior is checked only on supported platforms.

## 4. Testing and completion

---

- [ ] Isolated tests cover meaningful results, invalid inputs, and failure behavior.
- [ ] External dependencies are mocked at a clear boundary.
- [ ] Examples match the public API and relevant checks pass.
- [ ] Implementation and documentation are reviewed and approved.

## Rendering and interaction

---

- [ ] Rendering remains pure and effects clean up their work where applicable.
- [ ] Hooks follow the Rules of Hooks where used.
- [ ] Browser-only APIs are accessed only in a compatible runtime.
- [ ] Interactive content has appropriate semantics, accessible names, and keyboard behavior.
- [ ] Tests cover user-visible behavior and lifecycle changes where relevant.

## Review and completion

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] API is understandable and appropriately small.
- [ ] Names describe intent, and required, optional, and mutually exclusive inputs are clear.
- [ ] The public API avoids exposing internal implementation details.
- [ ] Defaults are intentional and documented.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] No avoidable duplication or overengineering.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Invalid, missing, delayed, or unavailable inputs and recoverable failures have defined outcomes, including unavailable permissions or network access where relevant.
- [ ] Repeated actions and concurrent work are handled safely where applicable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Stale asynchronous results cannot update invalid or unmounted state.
- [ ] Any optimization is based on evidence, not assumption.
- [ ] Performance is acceptable for the intended use.
- [ ] Tests cover important behavior, including repeated actions where relevant, not just implementation.
- [ ] Mocks external dependencies at a clear boundary.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] Implementation is complete and reviewed.
- [ ] Type checking, linting, and relevant tests pass.
- [ ] Documentation is current.
- [ ] Requirements, relevant states, callbacks, and edge cases are documented with examples where useful.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Includes migration notes if the API changes.
- [ ] Changes are compatible with the project’s release process.
