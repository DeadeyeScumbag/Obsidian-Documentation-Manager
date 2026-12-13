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
<!-- id:function-returnDetails -->
A promise that resolves after the configuration update.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:7be447696a844012f8beb6b9a3c75b7426cd12fb222a5b4a8a77139ef08eaabc -->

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
const result = await browseSettingDirectory(groups, key, index, expectedRoot);
// result: { cancelled?: boolean; alreadyAdded?: boolean; }
```
<!-- /id:example -->
<!-- odm:example-hash:729e5f6ad974d7a829328d79d3b54f3bdb39c5f698d0bfa6d319c8ae3e02eb93 -->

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

<!-- odm:excluded-functions:W1sic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nIiwiIyBzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuVmFsaWRhdGVzIGFuZCBzYXZlcyBhIGRhc2hib2FyZCBjb25maWd1cmF0aW9uIHNldHRpbmcuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDplNGUwNjA5MDI1NmY1ZGVhM2U2MWEwNWNiODY0Zjg2YTMzM2U2OTE0Y2VhZmJiNjY0YmNlNWM2NmI3N2JiZTVkIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmdyb3VwcyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ncm91cHMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-Z3JvdXBzPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmdyb3Vwcy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmdyb3Vwcy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPkNvbmZpZ3VyYXRpb25Hcm91cFtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmdyb3Vwcy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmdyb3Vwcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ncm91cHMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmdyb3Vwcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZ3JvdXBzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZ3JvdXBzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBrbm93biBjb25maWd1cmF0aW9uIGdyb3Vwcy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ncm91cHMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmdyb3VwcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5rZXkgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUua2V5Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmtleTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5rZXkubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5rZXkudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUua2V5LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUua2V5LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmtleS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUua2V5LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5rZXkuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5rZXkuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHNldHRpbmcga2V5LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmtleS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUua2V5IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnZhbHVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT51bmtub3duPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhbHVlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSB2YWx1ZSB0byBzYXZlLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogUHJvbWlzZSZsdDt2b2lkJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbkEgcHJvbWlzZSB0aGF0IHJlc29sdmVzIGFmdGVyIHRoZSBjb25maWd1cmF0aW9uIHVwZGF0ZS5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjdiZTQ0NzY5NmE4NDQwMTJmOGJlYjZiOWEzYzc1Yjc0MjZjZDEyZmIyMjJhNWI0YThhNzcxMzllZjA4ZWFhYmMgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSdW4gaW5zaWRlIGFuIGFzeW5jIGZ1bmN0aW9uLlxuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuYXdhaXQgc2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nKGdyb3Vwcywga2V5LCB2YWx1ZSk7XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6ZmU4ZjlmMDRlZDliZDlmMmVjMWI2MTliYjNhMjczMmEyYzU1NjZiMGYzMDVhZTcwNzU2MTdmOGQ4NWMwMzM2ZSAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYHJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJgLCBgdnNjb2RlLndvcmtzcGFjZS5nZXRDb25maWd1cmF0aW9uYCwgYGNvbmZpZ3VyYXRpb24uaW5zcGVjdGAsIGBpc1JlY29yZGAsIGBjb25maWd1cmF0aW9uLnVwZGF0ZWAsIGBPYmplY3Qua2V5c2AsIGBncm91cHNcbiAgICAuZmxhdE1hcCgoZ3JvdXApID0-IGdyb3VwLnNldHRpbmdzKVxuICAgIC5maW5kYCwgYGdyb3Vwc1xuICAgIC5mbGF0TWFwYCwgYGlzVmFsaWRTZXR0aW5nVmFsdWVgLCBgdmFsaWRhdGVEb2N1bWVudFByb3BlcnRpZXNgLCBgZ2V0RnJhbWV3b3JrRGVmaW5pdGlvbnNgLCBgc2V0dGluZ3MuZ2V0YCwgYGdldFJvb3RGcmFtZXdvcmtzYCwgYHNldHRpbmdzLnVwZGF0ZWAsIGBnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6YjZmYjRlNjUxNmJhYzdmNTRiMjA4MTM3NjkzNzc0MzBkYmE5ZDIwNDRjZGZhYWJkOGI2YjJmZDEzYzA0NDUwZSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIHRocm93IG1lc3NhZ2VzOiBgV29ya3NwYWNlIGVkaXRvciBhc3NvY2lhdGlvbnMgbXVzdCBiZSBhbiBvYmplY3QuYCwgYFRoZSB3b3Jrc3BhY2UgYWxyZWFkeSBoYXMgYSBNYXJrZG93biBlZGl0b3IgYXNzb2NpYXRpb24uIFJlbW92ZSBpdCBpbiBWUyBDb2RlIHNldHRpbmdzIGJlZm9yZSBlbmFibGluZyB0aGlzIG9wdGlvbi5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi9zZXR0aW5nU2NoZW1hYCwgYC4uL2NvbmZpZ2AsIGB2c2NvZGVgLCBgLi4vY29uZmlnL2ZyYW1ld29ya3NgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjODQ3OGIxM2E5ZjhmM2I3ZmU4MDk0NzRmZGIxNzg4NzcwYTdjNjYxMDIwMWU2OGQwMTM3OGQ0NjFlNGE4NDBlIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmI5MmI5MzgzODkxNzlmODhmZDIyYmU0ZDdjNjM4NDEwNDg2NGJiMjMxYmNiZjVjNzc2OTE1OTJhZTUzMDNhNSIsInNlbGVjdGVkIjoiNmI5MmI5MzgzODkxNzlmODhmZDIyYmU0ZDdjNjM4NDEwNDg2NGJiMjMxYmNiZjVjNzc2OTE1OTJhZTUzMDNhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjQ0MjE4ZDRiODQ1ZjQ3NDEyYmViNzhiOTA4Y2JhMmE3MjI2ZWI1YWQyMGMyZTIyYjk3NzJlYjI3ZjM5ZjQyNCIsInNlbGVjdGVkIjoiZjQ0MjE4ZDRiODQ1ZjQ3NDEyYmViNzhiOTA4Y2JhMmE3MjI2ZWI1YWQyMGMyZTIyYjk3NzJlYjI3ZjM5ZjQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzOGM0NWM2NjI4MmEyYTRjOTA1Y2NiNGQ2ZTk0ZDY3ZDU3ZWViZDY0NTA4NjRmYmU3MDZmYmJmYTQxMDliYmUiLCJzZWxlY3RlZCI6IjUzOGM0NWM2NjI4MmEyYTRjOTA1Y2NiNGQ2ZTk0ZDY3ZDU3ZWViZDY0NTA4NjRmYmU3MDZmYmJmYTQxMDliYmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZDMwODY3NWM4MjhlZDA5NzU0ZWNjNjQ3NTFlOTcxY2I2MzgwYjI5MmRmZGU0ZWMzNmIyZDU4ZjFlY2U5M2ZjIiwic2VsZWN0ZWQiOiJkZDMwODY3NWM4MjhlZDA5NzU0ZWNjNjQ3NTFlOTcxY2I2MzgwYjI5MmRmZGU0ZWMzNmIyZDU4ZjFlY2U5M2ZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2YwMjFjZjA0NjJhY2RjMTk0MThhYThjMWNjNDU1NWI1ZTc1Y2Y3ZDIzYmRhZjRiY2M2MzY3MDcyYjVmZWM4MCIsInNlbGVjdGVkIjoiM2YwMjFjZjA0NjJhY2RjMTk0MThhYThjMWNjNDU1NWI1ZTc1Y2Y3ZDIzYmRhZjRiY2M2MzY3MDcyYjVmZWM4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1N2UwYjBhMWJlOGM0Y2UxYWY1YmEzODQxZDEyYTg0ZTJjNTcwMDFjYzJjNzgxMzNjYTg1MmY0NGNjZmE2ZDY5Iiwic2VsZWN0ZWQiOiI1N2UwYjBhMWJlOGM0Y2UxYWY1YmEzODQxZDEyYTg0ZTJjNTcwMDFjYzJjNzgxMzNjYTg1MmY0NGNjZmE2ZDY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0ZWN0ZWRSb290RnJhbWV3b3Jrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGVjdGVkUm9vdEZyYW1ld29ya3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImUwMmJmMTI2MTMwNTA1Nzk3YmEyOWM3ZGZkZmY4MWM5MzEzYmE4Zjg4Yzg1NmJhZTQzMDNiYWE3ZThkOWM3N2YiLCJzZWxlY3RlZCI6ImUwMmJmMTI2MTMwNTA1Nzk3YmEyOWM3ZGZkZmY4MWM5MzEzYmE4Zjg4Yzg1NmJhZTQzMDNiYWE3ZThkOWM3N2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRlY3RlZFJvb3RGcmFtZXdvcmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5OWQyYmUzZTVhYWYyZTdmYzA0OWJjMjAxNTBjNTRlNzViZmQ1NzE3YTUyNDgxMTQ4OWUwODI1ZTkyMTA2OTJhIiwic2VsZWN0ZWQiOiI5OWQyYmUzZTVhYWYyZTdmYzA0OWJjMjAxNTBjNTRlNzViZmQ1NzE3YTUyNDgxMTQ4OWUwODI1ZTkyMTA2OTJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzNzY1MTkwZTE1MThmYTVmYWVjZDBmNTliNzBlZDU1MTZmZmYzYjNkNmZjZGYwNDMyNTFmNzA4NjQ0NmVkZGU5Iiwic2VsZWN0ZWQiOiIzNzY1MTkwZTE1MThmYTVmYWVjZDBmNTliNzBlZDU1MTZmZmYzYjNkNmZjZGYwNDMyNTFmNzA4NjQ0NmVkZGU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM3NWI3ZWViNmVhZDc1NjYyMmJhYWI3YjNlZmQ1NTI2ZTgwZDVjNGNlYjhkYzI0MmU0ZGVmMDMyOTkyMGEyMTUiLCJzZWxlY3RlZCI6IjM3NWI3ZWViNmVhZDc1NjYyMmJhYWI3YjNlZmQ1NTI2ZTgwZDVjNGNlYjhkYzI0MmU0ZGVmMDMyOTkyMGEyMTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxNDI4NGEyMTFjMzk1OGE1NDdiMTlmMzQ4YmU5YTgzZDgxZDAyZTQ5OTE2MTk4YjVkM2Y3MWY1ZTIzYTNhMTBkIiwic2VsZWN0ZWQiOiIxNDI4NGEyMTFjMzk1OGE1NDdiMTlmMzQ4YmU5YTgzZDgxZDAyZTQ5OTE2MTk4YjVkM2Y3MWY1ZTIzYTNhMTBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTM4YzdhZDRkMjcxODQ0NzFiOWIwMmJhMzk3MDYzZTU5MDdjZWQ5NjIwYzBkNWQzN2RhYjliMTE5MzY5NmQyNCIsInNlbGVjdGVkIjoiOTM4YzdhZDRkMjcxODQ0NzFiOWIwMmJhMzk3MDYzZTU5MDdjZWQ5NjIwYzBkNWQzN2RhYjliMTE5MzY5NmQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZkNTNhNzZhYjBjZDg4MzU4NzNhODUzODVjOGRiM2YxMzY4ZGUwZDNkMTkzYzk1YWE2OTBlZDE3NGQ4ODJiMTAiLCJzZWxlY3RlZCI6ImZkNTNhNzZhYjBjZDg4MzU4NzNhODUzODVjOGRiM2YxMzY4ZGUwZDNkMTkzYzk1YWE2OTBlZDE3NGQ4ODJiMTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGI1Y2FlZTdjYzA3MmQzNjdiY2RjNmZhYWQ2NDAzMGVlMzk2Mzk1ZmM1M2FhM2U4YjkxMDNhZGM3ZmZmMGRjOSIsInNlbGVjdGVkIjoiOGI1Y2FlZTdjYzA3MmQzNjdiY2RjNmZhYWQ2NDAzMGVlMzk2Mzk1ZmM1M2FhM2U4YjkxMDNhZGM3ZmZmMGRjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNldHRpbmdzU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTZXR0aW5nc1N0YXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2NjRlODMyOGUwM2UwODc0ZWI3ZGMxNTk0NTUwZWJlYzQ0ZTY5Y2ZmZjJkMjE4OTI5NDIxYjA4Y2M4ZmNlODI5Iiwic2VsZWN0ZWQiOiI2NjRlODMyOGUwM2UwODc0ZWI3ZGMxNTk0NTUwZWJlYzQ0ZTY5Y2ZmZjJkMjE4OTI5NDIxYjA4Y2M4ZmNlODI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2V0dGluZ3NTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxOTMyNjE4OWFhYTYyMTg2MDM2MGIxZjRlYzhiNWVlN2ZiMWFlMmQzMDkyYWYzOThhOTgwNzRhMGI1NjIzYTA5Iiwic2VsZWN0ZWQiOiIxOTMyNjE4OWFhYTYyMTg2MDM2MGIxZjRlYzhiNWVlN2ZiMWFlMmQzMDkyYWYzOThhOTgwNzRhMGI1NjIzYTA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU0ZTA2MDkwMjU2ZjVkZWEzZTYxYTA1Y2I4NjRmODZhMzMzZTY5MTRjZWFmYmI2NjRiY2U1YzY2Yjc3YmJlNWQiLCJzZWxlY3RlZCI6ImU0ZTA2MDkwMjU2ZjVkZWEzZTYxYTA1Y2I4NjRmODZhMzMzZTY5MTRjZWFmYmI2NjRiY2U1YzY2Yjc3YmJlNWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYTRmOGE4OTc2ZjhmZGM0YmU2NWE1ODUwMjU1ODU2ODQ5MGY0OTIxMmI3ZDA4NjJiYzUxYzljZTlmNTk3N2M5Iiwic2VsZWN0ZWQiOiJiYTRmOGE4OTc2ZjhmZGM0YmU2NWE1ODUwMjU1ODU2ODQ5MGY0OTIxMmI3ZDA4NjJiYzUxYzljZTlmNTk3N2M5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2JlNDQ3Njk2YTg0NDAxMmY4YmViNmI5YTNjNzViNzQyNmNkMTJmYjIyMmE1YjRhOGE3NzEzOWVmMDhlYWFiYyIsInNlbGVjdGVkIjoiN2JlNDQ3Njk2YTg0NDAxMmY4YmViNmI5YTNjNzViNzQyNmNkMTJmYjIyMmE1YjRhOGE3NzEzOWVmMDhlYWFiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZThmOWYwNGVkOWJkOWYyZWMxYjYxOWJiM2EyNzMyYTJjNTU2NmIwZjMwNWFlNzA3NTYxN2Y4ZDg1YzAzMzZlIiwic2VsZWN0ZWQiOiJmZThmOWYwNGVkOWJkOWYyZWMxYjYxOWJiM2EyNzMyYTJjNTU2NmIwZjMwNWFlNzA3NTYxN2Y4ZDg1YzAzMzZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNmZiNGU2NTE2YmFjN2Y1NGIyMDgxMzc2OTM3NzQzMGRiYTlkMjA0NGNkZmFhYmQ4YjZiMmZkMTNjMDQ0NTBlIiwic2VsZWN0ZWQiOiJiNmZiNGU2NTE2YmFjN2Y1NGIyMDgxMzc2OTM3NzQzMGRiYTlkMjA0NGNkZmFhYmQ4YjZiMmZkMTNjMDQ0NTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ3VyYXRpb25TZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMiLCJzZWxlY3RlZCI6IjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlndXJhdGlvblNldHRpbmdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzg0NzhiMTNhOWY4ZjNiN2ZlODA5NDc0ZmRiMTc4ODc3MGE3YzY2MTAyMDFlNjhkMDEzNzhkNDYxZTRhODQwZSIsInNlbGVjdGVkIjoiYzg0NzhiMTNhOWY4ZjNiN2ZlODA5NDc0ZmRiMTc4ODc3MGE3YzY2MTAyMDFlNjhkMDEzNzhkNDYxZTRhODQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWd1cmF0aW9uU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjE2YTUwZGE1MzA0MTExODU5NDY5ZWU4ODlkZDU4YTRkMjMwOGE1MmEzZjllMTk5NjQxOTU2MTkzMGNiYzYxMiIsInNlbGVjdGVkIjoiZjE2YTUwZGE1MzA0MTExODU5NDY5ZWU4ODlkZDU4YTRkMjMwOGE1MmEzZjllMTk5NjQxOTU2MTkzMGNiYzYxMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmM1MjY0YWJiOTNhZTI0Y2IxYjIyZTdjYTNjZGFjNWFhYWNlNmIwOGEyZDhmNmM5NTdlNmZmMmIxODZhMGI2MyIsInNlbGVjdGVkIjoiNmM1MjY0YWJiOTNhZTI0Y2IxYjIyZTdjYTNjZGFjNWFhYWNlNmIwOGEyZDhmNmM5NTdlNmZmMmIxODZhMGI2MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MjZjNjIwNTYzZDQ2ZDZjMzM5ZWE0MWUxOGIyZjA0NWY5YTEwNTNkODU5NGNmYzAzODk0MWFlZDI2MjljMDRiIiwic2VsZWN0ZWQiOiI3MjZjNjIwNTYzZDQ2ZDZjMzM5ZWE0MWUxOGIyZjA0NWY5YTEwNTNkODU5NGNmYzAzODk0MWFlZDI2MjljMDRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDZkMGQ4MTcxZjM5OTA4Y2Y4YTI1Mzk1ZjFmNmNjNzdiODBiMTUzNmZjNTY0MmQ5Y2NmN2ZiOWU2ODA1YTJhMCIsInNlbGVjdGVkIjoiMDZkMGQ4MTcxZjM5OTA4Y2Y4YTI1Mzk1ZjFmNmNjNzdiODBiMTUzNmZjNTY0MmQ5Y2NmN2ZiOWU2ODA1YTJhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImVhNDczZDYyYmE3NmJiMTJhMWQyNmQ1OTBjOWRjYzA3NTE0NmE2NzhmMTc2MjYwMmZjZWNmYjQ5NjU3MTcxM2EiLCJzZWxlY3RlZCI6ImVhNDczZDYyYmE3NmJiMTJhMWQyNmQ1OTBjOWRjYzA3NTE0NmE2NzhmMTc2MjYwMmZjZWNmYjQ5NjU3MTcxM2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MjllNWY2YWQ5NzRkN2E4MjkzMjhkNzlkM2I1NGYzYmRiMzljNWY2OThkMGJmYTZkMzE5YzhhZTNlMDJlYjkzIiwic2VsZWN0ZWQiOiI3MjllNWY2YWQ5NzRkN2E4MjkzMjhkNzlkM2I1NGYzYmRiMzljNWY2OThkMGJmYTZkMzE5YzhhZTNlMDJlYjkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ5MzE0MGNiYWI4MzFkYTk2NjBlMWE5Njc4NzEyNjQ2Y2Q0NDNkOGYyMzRiMmI4ZmU5YWQ4M2Y0ZmU2NWNlN2MiLCJzZWxlY3RlZCI6IjQ5MzE0MGNiYWI4MzFkYTk2NjBlMWE5Njc4NzEyNjQ2Y2Q0NDNkOGYyMzRiMmI4ZmU5YWQ4M2Y0ZmU2NWNlN2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJicm93c2VTZXR0aW5nRGlyZWN0b3J5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwNDU2ZTdlMDNlNTYxMTBiN2EzY2U2MWNmNGEyZTg5OTBmOTMwMDUwOWQ5NWEyZDRkMDkwNzdhZWU0M2M1NDdkIiwic2VsZWN0ZWQiOiIwNDU2ZTdlMDNlNTYxMTBiN2EzY2U2MWNmNGEyZTg5OTBmOTMwMDUwOWQ5NWEyZDRkMDkwNzdhZWU0M2M1NDdkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnJvd3NlU2V0dGluZ0RpcmVjdG9yeVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODU5NTQxZWY5YWQzNzQ1YmI1ZDI2YzIwMGUzM2I4OTk4NWM1M2E3ZWM4ZWQ4MzcwNDhiZDEzZjUxMGNhM2M4OSIsInNlbGVjdGVkIjoiODU5NTQxZWY5YWQzNzQ1YmI1ZDI2YzIwMGUzM2I4OTk4NWM1M2E3ZWM4ZWQ4MzcwNDhiZDEzZjUxMGNhM2M4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJyb3dzZVNldHRpbmdEaXJlY3RvcnlcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4YjAyODQxZTljYjBjYThkYTFmYzEzYWRlZmE5N2YyYmI2Y2Y2MWE5NjMxMmRjODU3OWNiMzBjNmE3OTA3Zjk2Iiwic2VsZWN0ZWQiOiI4YjAyODQxZTljYjBjYThkYTFmYzEzYWRlZmE5N2YyYmI2Y2Y2MWE5NjMxMmRjODU3OWNiMzBjNmE3OTA3Zjk2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTRlMDYwOTAyNTZmNWRlYTNlNjFhMDVjYjg2NGY4NmEzMzNlNjkxNGNlYWZiYjY2NGJjZTVjNjZiNzdiYmU1ZCIsInNlbGVjdGVkIjoiZTRlMDYwOTAyNTZmNWRlYTNlNjFhMDVjYjg2NGY4NmEzMzNlNjkxNGNlYWZiYjY2NGJjZTVjNjZiNzdiYmU1ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmE0ZjhhODk3NmY4ZmRjNGJlNjVhNTg1MDI1NTg1Njg0OTBmNDkyMTJiN2QwODYyYmM1MWM5Y2U5ZjU5NzdjOSIsInNlbGVjdGVkIjoiYmE0ZjhhODk3NmY4ZmRjNGJlNjVhNTg1MDI1NTg1Njg0OTBmNDkyMTJiN2QwODYyYmM1MWM5Y2U5ZjU5NzdjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2JlNDQ3Njk2YTg0NDAxMmY4YmViNmI5YTNjNzViNzQyNmNkMTJmYjIyMmE1YjRhOGE3NzEzOWVmMDhlYWFiYyIsInNlbGVjdGVkIjoiN2JlNDQ3Njk2YTg0NDAxMmY4YmViNmI5YTNjNzViNzQyNmNkMTJmYjIyMmE1YjRhOGE3NzEzOWVmMDhlYWFiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNmUwOGYzN2FjMzYxNzcwMGZiMTVhMTc5MTk3ZDgxYjc0MzVkZWY0N2RhMjdjNmQyMTIxMDdjZjE3YmI3MWIyOCIsInNlbGVjdGVkIjoiNmUwOGYzN2FjMzYxNzcwMGZiMTVhMTc5MTk3ZDgxYjc0MzVkZWY0N2RhMjdjNmQyMTIxMDdjZjE3YmI3MWIyOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVDb25maWdTZXR0aW5nXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI1OTYyZDlkMDhmN2Y2NTNkNDczMmYxMWMzZmJhNTdlMWNmYThjYTAzNjZkZWE1NWM5YjZiYjUxMzAzOWUxYWQiLCJzZWxlY3RlZCI6ImI1OTYyZDlkMDhmN2Y2NTNkNDczMmYxMWMzZmJhNTdlMWNmYThjYTAzNjZkZWE1NWM5YjZiYjUxMzAzOWUxYWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMiLCJzZWxlY3RlZCI6IjkxMmFlNjU0MDdiN2ZlNTk5ZjkwYmZiZjUyZWVkYWU2ZWY4N2E2YjA5ZjhiN2ZhNTJjYzAwMDVkYmViMWIxYjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUNvbmZpZ1NldHRpbmdcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM4NDc4YjEzYTlmOGYzYjdmZTgwOTQ3NGZkYjE3ODg3NzBhN2M2NjEwMjAxZTY4ZDAxMzc4ZDQ2MWU0YTg0MGUiLCJzZWxlY3RlZCI6ImM4NDc4YjEzYTlmOGYzYjdmZTgwOTQ3NGZkYjE3ODg3NzBhN2M2NjEwMjAxZTY4ZDAxMzc4ZDQ2MWU0YTg0MGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlQ29uZmlnU2V0dGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI1ZjA0ZTZjNDdkNTUwMWIwNzBlMmZiN2M4Y2FmZjA5YmI3ZWIyODZhM2E0NTc0MDMzOGQwNWJjOWQzODQ0MmRjIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZCBhbmQgYXBwcm92ZWQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlbmRlcmluZyByZW1haW5zIHB1cmUgYW5kIGVmZmVjdHMgY2xlYW4gdXAgdGhlaXIgd29yayB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIEhvb2tzIGZvbGxvdyB0aGUgUnVsZXMgb2YgSG9va3Mgd2hlcmUgdXNlZC4iLCItIFsgXSBCcm93c2VyLW9ubHkgQVBJcyBhcmUgYWNjZXNzZWQgb25seSBpbiBhIGNvbXBhdGlibGUgcnVudGltZS4iLCItIFsgXSBJbnRlcmFjdGl2ZSBjb250ZW50IGhhcyBhcHByb3ByaWF0ZSBzZW1hbnRpY3MsIGFjY2Vzc2libGUgbmFtZXMsIGFuZCBrZXlib2FyZCBiZWhhdmlvci4iLCItIFsgXSBUZXN0cyBjb3ZlciB1c2VyLXZpc2libGUgYmVoYXZpb3IgYW5kIGxpZmVjeWNsZSBjaGFuZ2VzIHdoZXJlIHJlbGV2YW50LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZXZpZXcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJmM2Q4MDgxZTFkNDg5YjZkZTVlMzg3Zjc3OWNkNTAxMWEzMTQ5Y2M1MWNhMjNjMGZiZmFhZmY2MGEyOTIzMjBkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFNvbHZlcyBhIGNsZWFybHkgZGVmaW5lZCB1c2VyIG9yIHByb2R1Y3QgbmVlZC4iLCItIFsgXSBIYXMgYSBmb2N1c2VkIHJlc3BvbnNpYmlsaXR5OyB1bnJlbGF0ZWQgYmVoYXZpb3IgbGl2ZXMgZWxzZXdoZXJlLiIsIi0gWyBdIEFQSSBpcyB1bmRlcnN0YW5kYWJsZSBhbmQgYXBwcm9wcmlhdGVseSBzbWFsbC4iLCItIFsgXSBOYW1lcyBkZXNjcmliZSBpbnRlbnQsIGFuZCByZXF1aXJlZCwgb3B0aW9uYWwsIGFuZCBtdXR1YWxseSBleGNsdXNpdmUgaW5wdXRzIGFyZSBjbGVhci4iLCItIFsgXSBUaGUgcHVibGljIEFQSSBhdm9pZHMgZXhwb3NpbmcgaW50ZXJuYWwgaW1wbGVtZW50YXRpb24gZGV0YWlscy4iLCItIFsgXSBEZWZhdWx0cyBhcmUgaW50ZW50aW9uYWwgYW5kIGRvY3VtZW50ZWQuIiwiLSBbIF0gUHVibGljIHR5cGVzIGFyZSBleHBvcnRlZCB3aGVyZSBjb25zdW1lcnMgbmVlZCB0aGVtLiIsIi0gWyBdIFR5cGVzIHJlamVjdCBpbnZhbGlkIGNvbWJpbmF0aW9ucyB3aGVyZSBwcmFjdGljYWwuIiwiLSBbIF0gTm8gdW5uZWNlc3NhcnkgYGFueWA7IGV4dGVybmFsIGRhdGEgaXMgdmFsaWRhdGVkIGF0IHRoZSBib3VuZGFyeS4iLCItIFsgXSBBdm9pZHMgdW5uZWNlc3NhcnkgZGVwZW5kZW5jaWVzIGFuZCBhYnN0cmFjdGlvbnMuIiwiLSBbIF0gTm8gYXZvaWRhYmxlIGR1cGxpY2F0aW9uIG9yIG92ZXJlbmdpbmVlcmluZy4iLCItIFsgXSBEb2VzIG5vdCBzaWxlbnRseSBzd2FsbG93IGVycm9ycyB0aGF0IG5lZWQgdG8gYmUgaGFuZGxlZC4iLCItIFsgXSBJbnZhbGlkLCBtaXNzaW5nLCBkZWxheWVkLCBvciB1bmF2YWlsYWJsZSBpbnB1dHMgYW5kIHJlY292ZXJhYmxlIGZhaWx1cmVzIGhhdmUgZGVmaW5lZCBvdXRjb21lcywgaW5jbHVkaW5nIHVuYXZhaWxhYmxlIHBlcm1pc3Npb25zIG9yIG5ldHdvcmsgYWNjZXNzIHdoZXJlIHJlbGV2YW50LiIsIi0gWyBdIFJlcGVhdGVkIGFjdGlvbnMgYW5kIGNvbmN1cnJlbnQgd29yayBhcmUgaGFuZGxlZCBzYWZlbHkgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBMb2dzIHVzZWZ1bCBkaWFnbm9zdGljIGluZm9ybWF0aW9uIHdpdGhvdXQgbGVha2luZyBzZW5zaXRpdmUgZGF0YS4iLCItIFsgXSBDbGVhbnMgdXAgc3Vic2NyaXB0aW9ucywgdGltZXJzLCBsaXN0ZW5lcnMsIGFuZCBhc3luYyB3b3JrLiIsIi0gWyBdIFN0YWxlIGFzeW5jaHJvbm91cyByZXN1bHRzIGNhbm5vdCB1cGRhdGUgaW52YWxpZCBvciB1bm1vdW50ZWQgc3RhdGUuIiwiLSBbIF0gQW55IG9wdGltaXphdGlvbiBpcyBiYXNlZCBvbiBldmlkZW5jZSwgbm90IGFzc3VtcHRpb24uIiwiLSBbIF0gUGVyZm9ybWFuY2UgaXMgYWNjZXB0YWJsZSBmb3IgdGhlIGludGVuZGVkIHVzZS4iLCItIFsgXSBUZXN0cyBjb3ZlciBpbXBvcnRhbnQgYmVoYXZpb3IsIGluY2x1ZGluZyByZXBlYXRlZCBhY3Rpb25zIHdoZXJlIHJlbGV2YW50LCBub3QganVzdCBpbXBsZW1lbnRhdGlvbi4iLCItIFsgXSBNb2NrcyBleHRlcm5hbCBkZXBlbmRlbmNpZXMgYXQgYSBjbGVhciBib3VuZGFyeS4iLCItIFsgXSBVc2VzIHVzZXItZmFjaW5nIHF1ZXJpZXMgd2hlcmUgcG9zc2libGUuIiwiLSBbIF0gQXZvaWRzIHRlc3RpbmcgaW50ZXJuYWwgc3RhdGUgb3IgaW1wbGVtZW50YXRpb24gZGV0YWlscy4iLCItIFsgXSBOYW1pbmcgYW5kIGZpbGUgb3JnYW5pemF0aW9uIGZvbGxvdyBwcm9qZWN0IGNvbnZlbnRpb25zLiIsIi0gWyBdIE5vIGRlYWQgY29kZSwgZGVidWcgbG9nZ2luZywgb3IgdW5yZWxhdGVkIGNoYW5nZXMuIiwiLSBbIF0gSW1wbGVtZW50YXRpb24gaXMgY29tcGxldGUgYW5kIHJldmlld2VkLiIsIi0gWyBdIFR5cGUgY2hlY2tpbmcsIGxpbnRpbmcsIGFuZCByZWxldmFudCB0ZXN0cyBwYXNzLiIsIi0gWyBdIERvY3VtZW50YXRpb24gaXMgY3VycmVudC4iLCItIFsgXSBSZXF1aXJlbWVudHMsIHJlbGV2YW50IHN0YXRlcywgY2FsbGJhY2tzLCBhbmQgZWRnZSBjYXNlcyBhcmUgZG9jdW1lbnRlZCB3aXRoIGV4YW1wbGVzIHdoZXJlIHVzZWZ1bC4iLCItIFsgXSBEb2N1bWVudHMgcmVxdWlyZWQgc2V0dXAsIGRlcGVuZGVuY2llcywgYW5kIHBsYXRmb3JtIGxpbWl0YXRpb25zLiIsIi0gWyBdIEluY2x1ZGVzIG1pZ3JhdGlvbiBub3RlcyBpZiB0aGUgQVBJIGNoYW5nZXMuIiwiLSBbIF0gQ2hhbmdlcyBhcmUgY29tcGF0aWJsZSB3aXRoIHRoZSBwcm9qZWN04oCZcyByZWxlYXNlIHByb2Nlc3MuIl19XX0 -->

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
