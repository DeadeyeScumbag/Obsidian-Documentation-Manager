---
fileName: "[dashboardSettings.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/dashboardSettings.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[dashboardSettingMessages](src/views/dashboardSettingMessages.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# getDetectedRootFrameworks
---
<!-- id:functionDescription -->
Detects the frameworks used in the root directories of the active workspace.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f44218d4b845f47412beb78b908cba2a7226eb5ad20c2e22b9772eb27f39f424 -->

<!-- id:returns -->
### Returns: Promise&lt;Record&lt;string, { frameworks?: string[]; error?: string; }&gt;&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A record mapping each root directory to its detected frameworks or an error message if detection failed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:dd308675c828ed09754ecc64751e971cb6380b292dfde4ec36b2d58f1ece93fc -->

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
Needs review. Observed calls: `getActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `config.get`, `getFrameworkDefinitions`, `Object.fromEntries`, `Promise.all`, `roots.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:57e0b0a1be8c4ce1af5ba3841d12a84e2c57001cc2c78133ca852f44ccfa6d69 -->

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
<!-- id:propsTable.configGroups -->
<tr>
<!-- id:propsTable.configGroups.name -->
<td style="vertical-align: middle;"><code>configGroups</code></td>
<!-- /id:propsTable.configGroups.name -->
<!-- id:propsTable.configGroups.type -->
<td style="vertical-align: middle; text-align: center;"><code>ConfigurationGroup[]</code></td>
<!-- /id:propsTable.configGroups.type -->
<!-- id:propsTable.configGroups.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.configGroups.req -->
<!-- id:propsTable.configGroups.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.configGroups.default -->
<!-- id:propsTable.configGroups.desciption -->
<td style="vertical-align: middle;">The parsed configuration groups.</td>
<!-- /id:propsTable.configGroups.desciption -->
</tr>
<!-- /id:propsTable.configGroups -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Pick&lt;PanelState, "componentKinds" | "settingGroups"&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The setting groups and available component kinds.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:938c7ad4d27184471b9b02ba397063e5907ced9620c0d5d37dab9b1193696d24 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getSettingsState(configGroups);
// result: Pick<PanelState, "componentKinds" | "settingGroups">
```
<!-- /id:example -->
<!-- odm:example-hash:fd53a76ab0cd8835873a85385c8db3f1368de0d3d193c95aa690ed174d882b10 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `configGroups.map`, `vscode.workspace
                  .getConfiguration("workbench")
                  .inspect`, `vscode.workspace
                  .getConfiguration`, `[...(COMPONENT_KINDS ?? [])].sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8b5caee7cc072d367bcdc6faad64030ee396395fc53aa3e8b9103adc7fff0dc9 -->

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


# saveConfigSetting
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
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await saveConfigSetting(groups, key, value);
```
<!-- /id:example -->
<!-- odm:example-hash:6e08f37ac3617700fb15a179197d81b7435def47da27c6d212107cf17bb71b28 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `requireActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `configuration.inspect`, `isRecord`, `configuration.update`, `Object.keys`, `groups
    .flatMap((group) => group.settings)
    .find`, `groups
    .flatMap`, `isValidSettingValue`, `validateDocumentProperties`, `getFrameworkDefinitions`, `settings.get`, `getRootFrameworks`, `settings.update`, `getWorkspaceConfigTarget`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b5962d9d08f7f653d4732f11c3fba57e1cfa8ca0366dea55c9b6bb513039e1ad -->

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
<!-- id:propsTable.i -->
<tr>
<!-- id:propsTable.i.name -->
<td style="vertical-align: middle;"><code>i</code></td>
<!-- /id:propsTable.i.name -->
<!-- id:propsTable.i.type -->
<td style="vertical-align: middle; text-align: center;"><code>number | undefined</code></td>
<!-- /id:propsTable.i.type -->
<!-- id:propsTable.i.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.i.req -->
<!-- id:propsTable.i.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.i.default -->
<!-- id:propsTable.i.desciption -->
<td style="vertical-align: middle;">The source root index to replace, if editing an existing entry.</td>
<!-- /id:propsTable.i.desciption -->
</tr>
<!-- /id:propsTable.i -->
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
const result = await browseSettingDirectory(groups, key, i, expectedRoot);
// result: { cancelled?: boolean; alreadyAdded?: boolean; }
```
<!-- /id:example -->
<!-- odm:example-hash:35de3903549948381ceb72f802516ea396c3e43f37b372fbe1b0c49ee44f55ed -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `["docRoot", "templateRoot", "sourceRoots"].includes`, `requireActiveWorkspaceFolder`, `vscode.window.showOpenDialog`, `isInsideRoot`, `getRelPath(folder.uri.fsPath, selectedUri.fsPath)
      .split(pathSep)
      .join`, `getRelPath(folder.uri.fsPath, selectedUri.fsPath)
      .split`, `getRelPath`, `vscode.workspace.getConfiguration`, `settings.get`, `currentRoots.some`, `currentRoots.includes`, `updatedRoots.push`, `saveConfigSetting`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:493140cbab831da9660e1a9678712646cd443d8f234b2b8fe9ad83f4fe65ce7c -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmI5MmI5MzgzODkxNzlmODhmZDIyYmU0ZDdjNjM4NDEwNDg2NGJiMjMxYmNiZjVjNzc2OTE1OTJhZTUzMDNhNSIsInNlbGVjdGVkIjoiNmI5MmI5MzgzODkxNzlmODhmZDIyYmU0ZDdjNjM4NDEwNDg2NGJiMjMxYmNiZjVjNzc2OTE1OTJhZTUzMDNhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjQ0MjE4ZDRiODQ1ZjQ3NDEyYmViNzhiOTA4Y2JhMmE3MjI2ZWI1YWQyMGMyZTIyYjk3NzJlYjI3ZjM5ZjQyNCIsInNlbGVjdGVkIjoiZjQ0MjE4ZDRiODQ1ZjQ3NDEyYmViNzhiOTA4Y2JhMmE3MjI2ZWI1YWQyMGMyZTIyYjk3NzJlYjI3ZjM5ZjQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzOGM0NWM2NjI4MmEyYTRjOTA1Y2NiNGQ2ZTk0ZDY3ZDU3ZWViZDY0NTA4NjRmYmU3MDZmYmJmYTQxMDliYmUiLCJzZWxlY3RlZCI6IjUzOGM0NWM2NjI4MmEyYTRjOTA1Y2NiNGQ2ZTk0ZDY3ZDU3ZWViZDY0NTA4NjRmYmU3MDZmYmJmYTQxMDliYmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZDMwODY3NWM4MjhlZDA5NzU0ZWNjNjQ3NTFlOTcxY2I2MzgwYjI5MmRmZGU0ZWMzNmIyZDU4ZjFlY2U5M2ZjIiwic2VsZWN0ZWQiOiJkZDMwODY3NWM4MjhlZDA5NzU0ZWNjNjQ3NTFlOTcxY2I2MzgwYjI5MmRmZGU0ZWMzNmIyZDU4ZjFlY2U5M2ZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2YwMjFjZjA0NjJhY2RjMTk0MThhYThjMWNjNDU1NWI1ZTc1Y2Y3ZDIzYmRhZjRiY2M2MzY3MDcyYjVmZWM4MCIsInNlbGVjdGVkIjoiM2YwMjFjZjA0NjJhY2RjMTk0MThhYThjMWNjNDU1NWI1ZTc1Y2Y3ZDIzYmRhZjRiY2M2MzY3MDcyYjVmZWM4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1N2UwYjBhMWJlOGM0Y2UxYWY1YmEzODQxZDEyYTg0ZTJjNTcwMDFjYzJjNzgxMzNjYTg1MmY0NGNjZmE2ZDY5Iiwic2VsZWN0ZWQiOiI1N2UwYjBhMWJlOGM0Y2UxYWY1YmEzODQxZDEyYTg0ZTJjNTcwMDFjYzJjNzgxMzNjYTg1MmY0NGNjZmE2ZDY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImUwMmJmMTI2MTMwNTA1Nzk3YmEyOWM3ZGZkZmY4MWM5MzEzYmE4Zjg4Yzg1NmJhZTQzMDNiYWE3ZThkOWM3N2YiLCJzZWxlY3RlZCI6ImUwMmJmMTI2MTMwNTA1Nzk3YmEyOWM3ZGZkZmY4MWM5MzEzYmE4Zjg4Yzg1NmJhZTQzMDNiYWE3ZThkOWM3N2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5OWQyYmUzZTVhYWYyZTdmYzA0OWJjMjAxNTBjNTRlNzViZmQ1NzE3YTUyNDgxMTQ4OWUwODI1ZTkyMTA2OTJhIiwic2VsZWN0ZWQiOiI5OWQyYmUzZTVhYWYyZTdmYzA0OWJjMjAxNTBjNTRlNzViZmQ1NzE3YTUyNDgxMTQ4OWUwODI1ZTkyMTA2OTJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzNzY1MTkwZTE1MThmYTVmYWVjZDBmNTliNzBlZDU1MTZmZmYzYjNkNmZjZGYwNDMyNTFmNzA4NjQ0NmVkZGU5Iiwic2VsZWN0ZWQiOiIzNzY1MTkwZTE1MThmYTVmYWVjZDBmNTliNzBlZDU1MTZmZmYzYjNkNmZjZGYwNDMyNTFmNzA4NjQ0NmVkZGU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM3NWI3ZWViNmVhZDc1NjYyMmJhYWI3YjNlZmQ1NTI2ZTgwZDVjNGNlYjhkYzI0MmU0ZGVmMDMyOTkyMGEyMTUiLCJzZWxlY3RlZCI6IjM3NWI3ZWViNmVhZDc1NjYyMmJhYWI3YjNlZmQ1NTI2ZTgwZDVjNGNlYjhkYzI0MmU0ZGVmMDMyOTkyMGEyMTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxNDI4NGEyMTFjMzk1OGE1NDdiMTlmMzQ4YmU5YTgzZDgxZDAyZTQ5OTE2MTk4YjVkM2Y3MWY1ZTIzYTNhMTBkIiwic2VsZWN0ZWQiOiIxNDI4NGEyMTFjMzk1OGE1NDdiMTlmMzQ4YmU5YTgzZDgxZDAyZTQ5OTE2MTk4YjVkM2Y3MWY1ZTIzYTNhMTBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTM4YzdhZDRkMjcxODQ0NzFiOWIwMmJhMzk3MDYzZTU5MDdjZWQ5NjIwYzBkNWQzN2RhYjliMTE5MzY5NmQyNCIsInNlbGVjdGVkIjoiOTM4YzdhZDRkMjcxODQ0NzFiOWIwMmJhMzk3MDYzZTU5MDdjZWQ5NjIwYzBkNWQzN2RhYjliMTE5MzY5NmQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZkNTNhNzZhYjBjZDg4MzU4NzNhODUzODVjOGRiM2YxMzY4ZGUwZDNkMTkzYzk1YWE2OTBlZDE3NGQ4ODJiMTAiLCJzZWxlY3RlZCI6ImZkNTNhNzZhYjBjZDg4MzU4NzNhODUzODVjOGRiM2YxMzY4ZGUwZDNkMTkzYzk1YWE2OTBlZDE3NGQ4ODJiMTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGI1Y2FlZTdjYzA3MmQzNjdiY2RjNmZhYWQ2NDAzMGVlMzk2Mzk1ZmM1M2FhM2U4YjkxMDNhZGM3ZmZmMGRjOSIsInNlbGVjdGVkIjoiOGI1Y2FlZTdjYzA3MmQzNjdiY2RjNmZhYWQ2NDAzMGVlMzk2Mzk1ZmM1M2FhM2U4YjkxMDNhZGM3ZmZmMGRjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2NjRlODMyOGUwM2UwODc0ZWI3ZGMxNTk0NTUwZWJlYzQ0ZTY5Y2ZmZjJkMjE4OTI5NDIxYjA4Y2M4ZmNlODI5Iiwic2VsZWN0ZWQiOiI2NjRlODMyOGUwM2UwODc0ZWI3ZGMxNTk0NTUwZWJlYzQ0ZTY5Y2ZmZjJkMjE4OTI5NDIxYjA4Y2M4ZmNlODI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhiMDI4NDFlOWNiMGNhOGRhMWZjMTNhZGVmYTk3ZjJiYjZjZjYxYTk2MzEyZGM4NTc5Y2IzMGM2YTc5MDdmOTYiLCJzZWxlY3RlZCI6IjhiMDI4NDFlOWNiMGNhOGRhMWZjMTNhZGVmYTk3ZjJiYjZjZjYxYTk2MzEyZGM4NTc5Y2IzMGM2YTc5MDdmOTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNGUwNjA5MDI1NmY1ZGVhM2U2MWEwNWNiODY0Zjg2YTMzM2U2OTE0Y2VhZmJiNjY0YmNlNWM2NmI3N2JiZTVkIiwic2VsZWN0ZWQiOiJlNGUwNjA5MDI1NmY1ZGVhM2U2MWEwNWNiODY0Zjg2YTMzM2U2OTE0Y2VhZmJiNjY0YmNlNWM2NmI3N2JiZTVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYTRmOGE4OTc2ZjhmZGM0YmU2NWE1ODUwMjU1ODU2ODQ5MGY0OTIxMmI3ZDA4NjJiYzUxYzljZTlmNTk3N2M5Iiwic2VsZWN0ZWQiOiJiYTRmOGE4OTc2ZjhmZGM0YmU2NWE1ODUwMjU1ODU2ODQ5MGY0OTIxMmI3ZDA4NjJiYzUxYzljZTlmNTk3N2M5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZTA4ZjM3YWMzNjE3NzAwZmIxNWExNzkxOTdkODFiNzQzNWRlZjQ3ZGEyN2M2ZDIxMjEwN2NmMTdiYjcxYjI4Iiwic2VsZWN0ZWQiOiI2ZTA4ZjM3YWMzNjE3NzAwZmIxNWExNzkxOTdkODFiNzQzNWRlZjQ3ZGEyN2M2ZDIxMjEwN2NmMTdiYjcxYjI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjU5NjJkOWQwOGY3ZjY1M2Q0NzMyZjExYzNmYmE1N2UxY2ZhOGNhMDM2NmRlYTU1YzliNmJiNTEzMDM5ZTFhZCIsInNlbGVjdGVkIjoiYjU5NjJkOWQwOGY3ZjY1M2Q0NzMyZjExYzNmYmE1N2UxY2ZhOGNhMDM2NmRlYTU1YzliNmJiNTEzMDM5ZTFhZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiOTEyYWU2NTQwN2I3ZmU1OTlmOTBiZmJmNTJlZWRhZTZlZjg3YTZiMDlmOGI3ZmE1MmNjMDAwNWRiZWIxYjFiMyIsInNlbGVjdGVkIjoiOTEyYWU2NTQwN2I3ZmU1OTlmOTBiZmJmNTJlZWRhZTZlZjg3YTZiMDlmOGI3ZmE1MmNjMDAwNWRiZWIxYjFiMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzg0NzhiMTNhOWY4ZjNiN2ZlODA5NDc0ZmRiMTc4ODc3MGE3YzY2MTAyMDFlNjhkMDEzNzhkNDYxZTRhODQwZSIsInNlbGVjdGVkIjoiYzg0NzhiMTNhOWY4ZjNiN2ZlODA5NDc0ZmRiMTc4ODc3MGE3YzY2MTAyMDFlNjhkMDEzNzhkNDYxZTRhODQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmMTZhNTBkYTUzMDQxMTE4NTk0NjllZTg4OWRkNThhNGQyMzA4YTUyYTNmOWUxOTk2NDE5NTYxOTMwY2JjNjEyIiwic2VsZWN0ZWQiOiJmMTZhNTBkYTUzMDQxMTE4NTk0NjllZTg4OWRkNThhNGQyMzA4YTUyYTNmOWUxOTk2NDE5NTYxOTMwY2JjNjEyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2YzUyNjRhYmI5M2FlMjRjYjFiMjJlN2NhM2NkYWM1YWFhY2U2YjA4YTJkOGY2Yzk1N2U2ZmYyYjE4NmEwYjYzIiwic2VsZWN0ZWQiOiI2YzUyNjRhYmI5M2FlMjRjYjFiMjJlN2NhM2NkYWM1YWFhY2U2YjA4YTJkOGY2Yzk1N2U2ZmYyYjE4NmEwYjYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImYzNzU3MGJhMDBmM2VmMTBhOGI5Yzg3MmJlODhiNzE4ZjU3NjU3NjNlNjJkNjJmZjRlNWY2ZDk2MzNlMDhjODAiLCJzZWxlY3RlZCI6ImYzNzU3MGJhMDBmM2VmMTBhOGI5Yzg3MmJlODhiNzE4ZjU3NjU3NjNlNjJkNjJmZjRlNWY2ZDk2MzNlMDhjODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNmQwZDgxNzFmMzk5MDhjZjhhMjUzOTVmMWY2Y2M3N2I4MGIxNTM2ZmM1NjQyZDljY2Y3ZmI5ZTY4MDVhMmEwIiwic2VsZWN0ZWQiOiIwNmQwZDgxNzFmMzk5MDhjZjhhMjUzOTVmMWY2Y2M3N2I4MGIxNTM2ZmM1NjQyZDljY2Y3ZmI5ZTY4MDVhMmEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWE0NzNkNjJiYTc2YmIxMmExZDI2ZDU5MGM5ZGNjMDc1MTQ2YTY3OGYxNzYyNjAyZmNlY2ZiNDk2NTcxNzEzYSIsInNlbGVjdGVkIjoiZWE0NzNkNjJiYTc2YmIxMmExZDI2ZDU5MGM5ZGNjMDc1MTQ2YTY3OGYxNzYyNjAyZmNlY2ZiNDk2NTcxNzEzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjM1ZGUzOTAzNTQ5OTQ4MzgxY2ViNzJmODAyNTE2ZWEzOTZjM2U0M2YzN2IzNzJmYmUxYjBjNDllZTQ0ZjU1ZWQiLCJzZWxlY3RlZCI6IjM1ZGUzOTAzNTQ5OTQ4MzgxY2ViNzJmODAyNTE2ZWEzOTZjM2U0M2YzN2IzNzJmYmUxYjBjNDllZTQ0ZjU1ZWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDkzMTQwY2JhYjgzMWRhOTY2MGUxYTk2Nzg3MTI2NDZjZDQ0M2Q4ZjIzNGIyYjhmZTlhZDgzZjRmZTY1Y2U3YyIsInNlbGVjdGVkIjoiNDkzMTQwY2JhYjgzMWRhOTY2MGUxYTk2Nzg3MTI2NDZjZDQ0M2Q4ZjIzNGIyYjhmZTlhZDgzZjRmZTY1Y2U3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjA0NTZlN2UwM2U1NjExMGI3YTNjZTYxY2Y0YTJlODk5MGY5MzAwNTA5ZDk1YTJkNGQwOTA3N2FlZTQzYzU0N2QiLCJzZWxlY3RlZCI6IjA0NTZlN2UwM2U1NjExMGI3YTNjZTYxY2Y0YTJlODk5MGY5MzAwNTA5ZDk1YTJkNGQwOTA3N2FlZTQzYzU0N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTk1NDFlZjlhZDM3NDViYjVkMjZjMjAwZTMzYjg5OTg1YzUzYTdlYzhlZDgzNzA0OGJkMTNmNTEwY2EzYzg5Iiwic2VsZWN0ZWQiOiI4NTk1NDFlZjlhZDM3NDViYjVkMjZjMjAwZTMzYjg5OTg1YzUzYTdlYzhlZDgzNzA0OGJkMTNmNTEwY2EzYzg5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI0ODRiNDJlMWI1OTNjNjAyY2E1MDI4NDI4Y2MwYTIzZTUwZTI4NjhkNTdlNzEwN2NiYTZhN2Q0Y2IxZmJkNjIwIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmVuZGVyaW5nIGFuZCBpbnRlcmFjdGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjllMzQwMjhmYmFiOTZmYjM3MmY0YmMzMGQxMTQxOTVkMTlhMmQzMzNhZjU3MGUzNmUwNzJmNmZkYWU4NjgyZTgiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUmVuZGVyaW5nIHJlbWFpbnMgcHVyZSBhbmQgZWZmZWN0cyBjbGVhbiB1cCB0aGVpciB3b3JrIHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gSG9va3MgZm9sbG93IHRoZSBSdWxlcyBvZiBIb29rcyB3aGVyZSB1c2VkLiIsIi0gWyBdIEJyb3dzZXItb25seSBBUElzIGFyZSBhY2Nlc3NlZCBvbmx5IGluIGEgY29tcGF0aWJsZSBydW50aW1lLiIsIi0gWyBdIEludGVyYWN0aXZlIGNvbnRlbnQgaGFzIGFwcHJvcHJpYXRlIHNlbWFudGljcywgYWNjZXNzaWJsZSBuYW1lcywgYW5kIGtleWJvYXJkIGJlaGF2aW9yLiIsIi0gWyBdIFRlc3RzIGNvdmVyIHVzZXItdmlzaWJsZSBiZWhhdmlvciBhbmQgbGlmZWN5Y2xlIGNoYW5nZXMgd2hlcmUgcmVsZXZhbnQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJldmlldyBhbmQgY29tcGxldGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImYzZDgwODFlMWQ0ODliNmRlNWUzODdmNzc5Y2Q1MDExYTMxNDljYzUxY2EyM2MwZmJmYWFmZjYwYTI5MjMyMGQiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gU29sdmVzIGEgY2xlYXJseSBkZWZpbmVkIHVzZXIgb3IgcHJvZHVjdCBuZWVkLiIsIi0gWyBdIEhhcyBhIGZvY3VzZWQgcmVzcG9uc2liaWxpdHk7IHVucmVsYXRlZCBiZWhhdmlvciBsaXZlcyBlbHNld2hlcmUuIiwiLSBbIF0gQVBJIGlzIHVuZGVyc3RhbmRhYmxlIGFuZCBhcHByb3ByaWF0ZWx5IHNtYWxsLiIsIi0gWyBdIE5hbWVzIGRlc2NyaWJlIGludGVudCwgYW5kIHJlcXVpcmVkLCBvcHRpb25hbCwgYW5kIG11dHVhbGx5IGV4Y2x1c2l2ZSBpbnB1dHMgYXJlIGNsZWFyLiIsIi0gWyBdIFRoZSBwdWJsaWMgQVBJIGF2b2lkcyBleHBvc2luZyBpbnRlcm5hbCBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIERlZmF1bHRzIGFyZSBpbnRlbnRpb25hbCBhbmQgZG9jdW1lbnRlZC4iLCItIFsgXSBQdWJsaWMgdHlwZXMgYXJlIGV4cG9ydGVkIHdoZXJlIGNvbnN1bWVycyBuZWVkIHRoZW0uIiwiLSBbIF0gVHlwZXMgcmVqZWN0IGludmFsaWQgY29tYmluYXRpb25zIHdoZXJlIHByYWN0aWNhbC4iLCItIFsgXSBObyB1bm5lY2Vzc2FyeSBgYW55YDsgZXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgdGhlIGJvdW5kYXJ5LiIsIi0gWyBdIEF2b2lkcyB1bm5lY2Vzc2FyeSBkZXBlbmRlbmNpZXMgYW5kIGFic3RyYWN0aW9ucy4iLCItIFsgXSBObyBhdm9pZGFibGUgZHVwbGljYXRpb24gb3Igb3ZlcmVuZ2luZWVyaW5nLiIsIi0gWyBdIERvZXMgbm90IHNpbGVudGx5IHN3YWxsb3cgZXJyb3JzIHRoYXQgbmVlZCB0byBiZSBoYW5kbGVkLiIsIi0gWyBdIEludmFsaWQsIG1pc3NpbmcsIGRlbGF5ZWQsIG9yIHVuYXZhaWxhYmxlIGlucHV0cyBhbmQgcmVjb3ZlcmFibGUgZmFpbHVyZXMgaGF2ZSBkZWZpbmVkIG91dGNvbWVzLCBpbmNsdWRpbmcgdW5hdmFpbGFibGUgcGVybWlzc2lvbnMgb3IgbmV0d29yayBhY2Nlc3Mgd2hlcmUgcmVsZXZhbnQuIiwiLSBbIF0gUmVwZWF0ZWQgYWN0aW9ucyBhbmQgY29uY3VycmVudCB3b3JrIGFyZSBoYW5kbGVkIHNhZmVseSB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIExvZ3MgdXNlZnVsIGRpYWdub3N0aWMgaW5mb3JtYXRpb24gd2l0aG91dCBsZWFraW5nIHNlbnNpdGl2ZSBkYXRhLiIsIi0gWyBdIENsZWFucyB1cCBzdWJzY3JpcHRpb25zLCB0aW1lcnMsIGxpc3RlbmVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gU3RhbGUgYXN5bmNocm9ub3VzIHJlc3VsdHMgY2Fubm90IHVwZGF0ZSBpbnZhbGlkIG9yIHVubW91bnRlZCBzdGF0ZS4iLCItIFsgXSBBbnkgb3B0aW1pemF0aW9uIGlzIGJhc2VkIG9uIGV2aWRlbmNlLCBub3QgYXNzdW1wdGlvbi4iLCItIFsgXSBQZXJmb3JtYW5jZSBpcyBhY2NlcHRhYmxlIGZvciB0aGUgaW50ZW5kZWQgdXNlLiIsIi0gWyBdIFRlc3RzIGNvdmVyIGltcG9ydGFudCBiZWhhdmlvciwgaW5jbHVkaW5nIHJlcGVhdGVkIGFjdGlvbnMgd2hlcmUgcmVsZXZhbnQsIG5vdCBqdXN0IGltcGxlbWVudGF0aW9uLiIsIi0gWyBdIE1vY2tzIGV4dGVybmFsIGRlcGVuZGVuY2llcyBhdCBhIGNsZWFyIGJvdW5kYXJ5LiIsIi0gWyBdIFVzZXMgdXNlci1mYWNpbmcgcXVlcmllcyB3aGVyZSBwb3NzaWJsZS4iLCItIFsgXSBBdm9pZHMgdGVzdGluZyBpbnRlcm5hbCBzdGF0ZSBvciBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIE5hbWluZyBhbmQgZmlsZSBvcmdhbml6YXRpb24gZm9sbG93IHByb2plY3QgY29udmVudGlvbnMuIiwiLSBbIF0gTm8gZGVhZCBjb2RlLCBkZWJ1ZyBsb2dnaW5nLCBvciB1bnJlbGF0ZWQgY2hhbmdlcy4iLCItIFsgXSBJbXBsZW1lbnRhdGlvbiBpcyBjb21wbGV0ZSBhbmQgcmV2aWV3ZWQuIiwiLSBbIF0gVHlwZSBjaGVja2luZywgbGludGluZywgYW5kIHJlbGV2YW50IHRlc3RzIHBhc3MuIiwiLSBbIF0gRG9jdW1lbnRhdGlvbiBpcyBjdXJyZW50LiIsIi0gWyBdIFJlcXVpcmVtZW50cywgcmVsZXZhbnQgc3RhdGVzLCBjYWxsYmFja3MsIGFuZCBlZGdlIGNhc2VzIGFyZSBkb2N1bWVudGVkIHdpdGggZXhhbXBsZXMgd2hlcmUgdXNlZnVsLiIsIi0gWyBdIERvY3VtZW50cyByZXF1aXJlZCBzZXR1cCwgZGVwZW5kZW5jaWVzLCBhbmQgcGxhdGZvcm0gbGltaXRhdGlvbnMuIiwiLSBbIF0gSW5jbHVkZXMgbWlncmF0aW9uIG5vdGVzIGlmIHRoZSBBUEkgY2hhbmdlcy4iLCItIFsgXSBDaGFuZ2VzIGFyZSBjb21wYXRpYmxlIHdpdGggdGhlIHByb2plY3TigJlzIHJlbGVhc2UgcHJvY2Vzcy4iXX1dfQ -->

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
- [ ] Implementation and documentation are reviewed.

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
