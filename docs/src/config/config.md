---
fileName: "[config.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/config.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[jsDocEdits](src/commands/jsDocEdits.md)"
  - "[workspaceRuntime](src/config/workspaceRuntime.md)"
  - "[jsDocDiagnostics](src/editorFeatures/jsDocDiagnostics.md)"
  - "[tags](src/fileSync/fileParsing/tags.md)"
---
# getActiveWorkspaceFolder
---
<!-- id:functionDescription -->
Retrieves the active workspace folder for the given resource, or the first workspace folder if no resource is provided.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a32ec660c8a905caf5bb76cc8ec669fdf9a2afc8e7774bf3e4b6fc2c81c7e4e2 -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to retrieve the active workspace folder.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.WorkspaceFolder | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The active workspace folder for the given resource, or the first workspace folder if no resource is provided, or undefined if no workspace folders are available.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0a083ed038ef8f645c0272ba8c443066b8f4c38c6056d7eb5c90035b3cbe50ab -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getActiveWorkspaceFolder(resource);
// result: vscode.WorkspaceFolder | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:c3aa89a34f2dbc39da15fab5ae8ada55ef6dcb9313ad334241004e3e735034a6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.workspace.getWorkspaceFolder`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:00d07128b7f17389f0c545ff4f35cdf40896bc8f62d1d8d48357186503b93f11 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# requireActiveWorkspaceFolder
---
<!-- id:functionDescription -->
Requires an active workspace folder for the given resource, throwing an error if none is found.
<!-- /id:functionDescription -->
<!-- odm:description-hash:cc40f847d0eff9f64daf10b6d49164dcbc8416bf5ac39f0e76957f4f078ecba5 -->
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
<!-- id:propsTable.errorMessage -->
<tr>
<!-- id:propsTable.errorMessage.name -->
<td style="vertical-align: middle;"><code>errorMessage</code></td>
<!-- /id:propsTable.errorMessage.name -->
<!-- id:propsTable.errorMessage.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.errorMessage.type -->
<!-- id:propsTable.errorMessage.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.errorMessage.req -->
<!-- id:propsTable.errorMessage.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.errorMessage.default -->
<!-- id:propsTable.errorMessage.desciption -->
<td style="vertical-align: middle;">The error message to throw if no active workspace folder is found.</td>
<!-- /id:propsTable.errorMessage.desciption -->
</tr>
<!-- /id:propsTable.errorMessage -->
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to require an active workspace folder.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.WorkspaceFolder
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The active workspace folder for the given resource.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:30fea0e3b0874e902eb448a9967776dd65ed7272b3a2127450f13cebae9c6b0d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = requireActiveWorkspaceFolder(errorMessage, resource);
// result: vscode.WorkspaceFolder
```
<!-- /id:example -->
<!-- odm:example-hash:891272fac687de815fb2802d6ff74010ad5222b9053afbb5dee99e1a46888a9b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveWorkspaceFolder`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8dd46ff8e2c281b69143cf61cdaa5bcea24fbcf4ab0bed2f68ea291c9f040f46 -->

### Failure behavior

<!-- id:function-failureBehavior -->
An error with the provided message if no active workspace folder is found.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:4367ccc1557588d6cea00014bc386098c23e828e422c5a2e9a3b401383ca0dc5 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# getWorkspaceConfigTarget
---
<!-- id:functionDescription -->
Retrieves the appropriate workspace configuration target based on the number of workspace folders.
<!-- /id:functionDescription -->
<!-- odm:description-hash:85c8fc6dc5b8f86c0f0dc91caa575382372b1667c37e352fb507b25383268af0 -->

<!-- id:returns -->
### Returns: vscode.ConfigurationTarget
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The appropriate workspace configuration target based on the number of workspace folders.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:de7307e24dd31832c9884085f8a2bee471ec1eda75dbba797169cf9acbaf3208 -->

<!-- id:example -->
### Usage example

```ts
const result = getWorkspaceConfigTarget();
// result: vscode.ConfigurationTarget
```
<!-- /id:example -->
<!-- odm:example-hash:231aff097b2300858d7838011101479ded69b60be06da14bece6150a5c2090af -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# getSignedInAccountName
---
<!-- id:functionDescription -->
Retrieves the name of the signed-in account, or falls back to the OS username if no account is signed in.
<!-- /id:functionDescription -->
<!-- odm:description-hash:88d19eb16da0ed133d62c0bd3ad1b9b53b92dd2b0b46dc091559da4f2685beeb -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The name of the signed-in account, or the OS username if no account is signed in.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ef48e6f33b93f553c42bc086161ca7f845134ccbad4bd8d82006c2d6a878f845 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
const result = await getSignedInAccountName();
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:526a560f4a327b6df076cf677b9ad034a00e410be0803100bafe5933a91c5627 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.authentication.getSession`, `session?.account.label.trim`, `os.userInfo`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6a19f846e4d32fde50fdffdcc0e8cc9abe889d1719769b8b535313a076ed4495 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `node:os`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ce7c9e2a7e701c11c135ef35b0b5b1bc20541fabd35d0d3a622cbf71f05cdb6e -->



---
<br>
<br>


# getWatcherConfig
---
<!-- id:functionDescription -->
Retrieves the watcher configuration for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ca2d9adc3b6859694c72b2682824f12e33946b3ada6cb5242491f985c6d126d8 -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to retrieve the watcher configuration.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: WatcherConfig
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The watcher configuration for the given resource.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:bef12ec018f5205b3721e5f0d725c7cb3a9aee888472853266380c10c10b7674 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getWatcherConfig(resource);
// result: WatcherConfig
```
<!-- /id:example -->
<!-- odm:example-hash:ffdd2fa0849e9009085cae8bbdac0ff6b50c2a1fb46ab12ec81b3f5ca40d8d38 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `requireActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `settings.get`, `validateDocProperties`, `settings.inspect`, `getFrameworkDefinitions`, `getRootFrameworks`, `settings
    .get<string[]>("sourceRoots", [])
    .map((root) => root.trim())
    .filter`, `settings
    .get<string[]>("sourceRoots", [])
    .map`, `settings
    .get`, `[
    sourceRootsSetting?.globalValue,
    sourceRootsSetting?.workspaceValue,
    sourceRootsSetting?.workspaceFolderValue,
  ].some`, `getPackageSourceEntries(folder.uri.fsPath, SOURCE_EXTENSIONS).filter`, `getPackageSourceEntries`, `normalizeExtensions`, `[
      sourceLanguageSetting?.globalValue,
      sourceLanguageSetting?.workspaceValue,
      sourceLanguageSetting?.workspaceFolderValue,
    ].some`, `[
      ignoreFileExtensionsSetting?.globalValue,
      ignoreFileExtensionsSetting?.workspaceValue,
      ignoreFileExtensionsSetting?.workspaceFolderValue,
    ].some`, `getSchedulerSetting`, `docBodyMarker.trim`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:abd2396fd80d671133c0eaa3ce9266d7314ec3abf69c81fe7d15f6983fc01d5b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Invalid documentation index mode. Choose "per-root" or "project".`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:8a7ec24fe7caaa52f76ea86ec6d87d03c556d9e90dcdaeccc365da8a96beed6a -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `./docProperties`, `./frameworks`, `./sourceEntries`, `../fileSync/paths`, `node:path`, `./schedulerDefaults`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f4df98341d03b9fe69e4d9f2480feaf33c11d327f3775270bedf455a0654a7f3 -->



---
<br>
<br>


# sourceFileFilter
---
<!-- id:functionDescription -->
Determines whether a given source file should be included based on the watcher configuration.
<!-- /id:functionDescription -->
<!-- odm:description-hash:dc317e158fc27f2e11eb815144f5021b89d8cea078f3fe54deac267edbd77ff8 -->
## Properties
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
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.ignoredDirectories -->
<tr>
<!-- id:propsTable.ignoredDirectories.name -->
<td style="vertical-align: middle;"><code>ignoredDirectories</code></td>
<!-- /id:propsTable.ignoredDirectories.name -->
<!-- id:propsTable.ignoredDirectories.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.ignoredDirectories.type -->
<!-- id:propsTable.ignoredDirectories.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ignoredDirectories.req -->
<!-- id:propsTable.ignoredDirectories.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ignoredDirectories.default -->
<!-- id:propsTable.ignoredDirectories.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.ignoredDirectories.desciption -->
</tr>
<!-- /id:propsTable.ignoredDirectories -->
<!-- id:propsTable.ignoredFiles -->
<tr>
<!-- id:propsTable.ignoredFiles.name -->
<td style="vertical-align: middle;"><code>ignoredFiles</code></td>
<!-- /id:propsTable.ignoredFiles.name -->
<!-- id:propsTable.ignoredFiles.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.ignoredFiles.type -->
<!-- id:propsTable.ignoredFiles.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ignoredFiles.req -->
<!-- id:propsTable.ignoredFiles.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ignoredFiles.default -->
<!-- id:propsTable.ignoredFiles.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.ignoredFiles.desciption -->
</tr>
<!-- /id:propsTable.ignoredFiles -->
<!-- id:propsTable.ignoreFileExtensions -->
<tr>
<!-- id:propsTable.ignoreFileExtensions.name -->
<td style="vertical-align: middle;"><code>ignoreFileExtensions</code></td>
<!-- /id:propsTable.ignoreFileExtensions.name -->
<!-- id:propsTable.ignoreFileExtensions.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.ignoreFileExtensions.type -->
<!-- id:propsTable.ignoreFileExtensions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ignoreFileExtensions.req -->
<!-- id:propsTable.ignoreFileExtensions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ignoreFileExtensions.default -->
<!-- id:propsTable.ignoreFileExtensions.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.ignoreFileExtensions.desciption -->
</tr>
<!-- /id:propsTable.ignoreFileExtensions -->
<!-- id:propsTable.ignoreFileExtensionsConfigured -->
<tr>
<!-- id:propsTable.ignoreFileExtensionsConfigured.name -->
<td style="vertical-align: middle;"><code>ignoreFileExtensionsConfigured</code></td>
<!-- /id:propsTable.ignoreFileExtensionsConfigured.name -->
<!-- id:propsTable.ignoreFileExtensionsConfigured.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.ignoreFileExtensionsConfigured.type -->
<!-- id:propsTable.ignoreFileExtensionsConfigured.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ignoreFileExtensionsConfigured.req -->
<!-- id:propsTable.ignoreFileExtensionsConfigured.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ignoreFileExtensionsConfigured.default -->
<!-- id:propsTable.ignoreFileExtensionsConfigured.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.ignoreFileExtensionsConfigured.desciption -->
</tr>
<!-- /id:propsTable.ignoreFileExtensionsConfigured -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: (filePath: string) =&gt; boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A function that takes a file path and returns a boolean indicating whether the file should be included.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6dbf2970103e16370a496ad81897c4b43767eb5fb195a670fd8d94dc262bbe37 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = sourceFileFilter(config);
// result: (filePath: string) => boolean
```
<!-- /id:example -->
<!-- odm:example-hash:305f1d7c45470e14ea8b221177fd8adac7bab284b3b31461410dbd1cd5140bea -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `(
    config.ignoreFileExtensionsConfigured
      ? config.ignoreFileExtensions
      : Object.values(LANGUAGE_PROFILES).flatMap(
          (profile) => profile.ignoreFileExtensions,
        )
  ).map`, `Object.values(LANGUAGE_PROFILES).flatMap`, `Object.values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:75dc294b25ca397e4ad67443c1c79f41a1738c414c416cd487addb357109b240 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->



---
<br>
<br>


# detectSourceConfig
---
<!-- id:functionDescription -->
Detects the source configuration for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e5e984569ef3def792c84acb0b83fc31464abe9fcb718b83104a973ad5d4660d -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to detect the source configuration.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;DetectedSourceConfiguration&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the detected source configuration.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:28a66e2dff27581d702505d6f1d02f6d7e9984fe125220cda9e12ca332dd30d0 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await detectSourceConfig(resource);
// result: DetectedSourceConfiguration
```
<!-- /id:example -->
<!-- odm:example-hash:475c07bfd6577d19671e40c9cc63326d3212eee45b9408914b0e146769b1d314 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `sourceFileFilter`, `config.srcRoots.map`, `Object.entries`, `languageByExtension.set`, `Promise.all`, `roots.map`, `files.flat`, `includeFile`, `path.extname(file.fsPath).toLowerCase`, `path.extname`, `languageByExtension.get`, `detectedLanguages.add`, `[...detectedLanguages].flatMap`, `fallbackLanguages.flatMap`, `languages.flatMap`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:45b4d8a806d1759e128a0a5d7dec9b1b7c27c0fb350910b3c3458cd7d80fa1f9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `vscode`, `./sourceEntries`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a5ab0ae1b720e731c7089b260763ba8ccc71d5a92f28ecca2677bbb81a9c93a2 -->



---
<br>
<br>


# persistDetectedSourceExtensions
---
<!-- id:functionDescription -->
Persists the detected source file extensions to the workspace configuration.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0e4590d967f6a4e7b37c85212f76bd193b7d2135a2f7e1a4c508690a544c4278 -->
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
<!-- id:propsTable.extensions -->
<tr>
<!-- id:propsTable.extensions.name -->
<td style="vertical-align: middle;"><code>extensions</code></td>
<!-- /id:propsTable.extensions.name -->
<!-- id:propsTable.extensions.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.extensions.type -->
<!-- id:propsTable.extensions.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.extensions.req -->
<!-- id:propsTable.extensions.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.extensions.default -->
<!-- id:propsTable.extensions.desciption -->
<td style="vertical-align: middle;">The array of detected source file extensions to persist.</td>
<!-- /id:propsTable.extensions.desciption -->
</tr>
<!-- /id:propsTable.extensions -->
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to persist the detected source extensions.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the merged array of source file extensions after persistence.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2fdc1ba969bf12a8ea8f9bc44ee813796634d6bc5c7ce6d6843f79e67d01d434 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await persistDetectedSourceExtensions(extensions, resource);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:07965e1b29de7ddb920248bfbc447c3af3689cb5e1341f5a67eff504e1fe0a45 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `requireActiveWorkspaceFolder`, `vscode.workspace.getConfiguration`, `normalizeExtensions`, `settings.get`, `mergedExtensions.some`, `settings.update`, `getWorkspaceConfigTarget`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f3c9598e365b36cf568c3ac922635f3c69cf3da9dc6702a470e9196036b65f04 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:906a23ff82c7c3b5fcde4709301a136611cac8f18f3253649bdff852e94efe0a -->



---
<br>
<br>


# detectSourceRoots
---
<!-- id:functionDescription -->
Detects the source roots for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:195f19dc01aece23d337a042eb1789e397ee01dfa77188cd78a7a2fa747cde62 -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to detect the source roots.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to an array of detected source root directories relative to the project root.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1e601b1abf4c7da37560cd96e6c183463973fa6742e9d0217c4f6f2352a8b4cf -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await detectSourceRoots(resource);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:0c202e99470346f394ab3338824eca10f07b8cc88bcbe374de20da5d8e199e79 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `requireActiveWorkspaceFolder`, `getWatcherConfig`, `sourceFileFilter`, `vscode.workspace.findFiles`, `path.resolve`, `isInsideRoot`, `includeFile`, `path.dirname`, `SOURCE_DIRECTORY_NAMES.has`, `path.basename(directory).toLowerCase`, `path.basename`, `candidates.add`, `path.relative`, `[...candidates].sort`, `roots.some`, `roots.push`, `candidate.split(path.sep).join`, `candidate.split`, `roots.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:966ffa7fe811030096b6a9550dfbe8b998b355965b626ec3a71fb35c8c244434 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `node:path`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a3ed8d3b906476fe73f5d2dbf0cec229a9f151d2e01cd1d6f9a76292a99c9ea0 -->



---
<br>
<br>


# initializeSourceRoots
---
<!-- id:functionDescription -->
Initializes the source roots for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fc83b20e00b3219ebd3244f2eb4d2c7c66acd283f5ad2b661ba26695e2983937 -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to initialize the source roots.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the array of initialized source root directories.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ffe619661be387f17939ecced76f9b16825b249e872e9e20d5763535895019d1 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await initializeSourceRoots(resource);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:f559e3e63859e8b06c96c7507228b0201611e4f03382881e01a8cb90c1b52cd6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `detectSourceRoots`, `updateSourceRoots`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7d9f678d075f5a6585a3ab0fbfb6972703b44206ad05fc1e43186b944382c797 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# rescanSourceRoots
---
<!-- id:functionDescription -->
Rescans and updates the source roots for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9a2724a636dd96511b2372148c368fbb04a75cb6e6656a87d50375b2c94fe512 -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to rescan the source roots.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the array of updated source root directories.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:04dd2f733a830e60e8f9bf508a379774c111a685b96cb39ac4a51f0db39805c8 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await rescanSourceRoots(resource);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:d574ec83ce22df142d14c41503a8247315ef1376893068d1baf485b547a1c986 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `detectSourceRoots`, `updateSourceRoots`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e70733156b2e72ee218079c35b92b811a970feb48256ef416db345d74355bf50 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# updateSourceRoots
---
<!-- id:functionDescription -->
Updates the source roots for the given resource.
<!-- /id:functionDescription -->
<!-- odm:description-hash:074d87b4f3caf2dd32b130c6a697a2daa2659b70d2c46647a1c5feee8937c943 -->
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
<!-- id:propsTable.roots -->
<tr>
<!-- id:propsTable.roots.name -->
<td style="vertical-align: middle;"><code>roots</code></td>
<!-- /id:propsTable.roots.name -->
<!-- id:propsTable.roots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.roots.type -->
<!-- id:propsTable.roots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.roots.req -->
<!-- id:propsTable.roots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.roots.default -->
<!-- id:propsTable.roots.desciption -->
<td style="vertical-align: middle;">The array of source root directories to set.</td>
<!-- /id:propsTable.roots.desciption -->
</tr>
<!-- /id:propsTable.roots -->
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The resource URI for which to update the source roots.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the source roots have been updated.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2186b5e447c7eacc58f6fc60ce2ca6496722ed33d9b7deec5e80504608ad6f50 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await updateSourceRoots(roots, resource);
```
<!-- /id:example -->
<!-- odm:example-hash:f07d40399d4d4a0e85b34f809c2d2b54ad9829105ffc7acfbad5290a320eb329 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `requireActiveWorkspaceFolder`, `vscode.workspace
    .getConfiguration("source-doc-watcher", folder.uri)
    .update`, `vscode.workspace
    .getConfiguration`, `getWorkspaceConfigTarget`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:253413bb5261282cd2a4ed06ee355e4d70de6e1d3372461ab1a330f8896da18a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldCIsIiMgZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5SZXRyaWV2ZXMgdGhlIGFwcHJvcHJpYXRlIHdvcmtzcGFjZSBjb25maWd1cmF0aW9uIHRhcmdldCBiYXNlZCBvbiB0aGUgbnVtYmVyIG9mIHdvcmtzcGFjZSBmb2xkZXJzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6ODVjOGZjNmRjNWI4Zjg2YzBmMGRjOTFjYWE1NzUzODIzNzJiMTY2N2MzN2UzNTJmYjUwN2IyNTM4MzI2OGFmMCAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHZzY29kZS5Db25maWd1cmF0aW9uVGFyZ2V0XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGFwcHJvcHJpYXRlIHdvcmtzcGFjZSBjb25maWd1cmF0aW9uIHRhcmdldCBiYXNlZCBvbiB0aGUgbnVtYmVyIG9mIHdvcmtzcGFjZSBmb2xkZXJzLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6ZGU3MzA3ZTI0ZGQzMTgzMmM5ODg0MDg1ZjhhMmJlZTQ3MWVjMWVkYTc1ZGJiYTc5NzE2OWNmOWFjYmFmMzIwOCAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbmNvbnN0IHJlc3VsdCA9IGdldFdvcmtzcGFjZUNvbmZpZ3VyYXRpb25UYXJnZXQoKTtcbi8vIHJlc3VsdDogdnNjb2RlLkNvbmZpZ3VyYXRpb25UYXJnZXRcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo3YjkwZGIzOWQ1MmYzZjFmMTViNDQ5MDIxOTJkZGM5NzhmMjkzNTFhZTg3OTJlZmY0ZjJhN2EyMzhlNDNkYzFiIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgdnNjb2RlYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb24iLCIjIGRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuRGV0ZWN0cyB0aGUgc291cmNlIGNvbmZpZ3VyYXRpb24gZm9yIHRoZSBnaXZlbiByZXNvdXJjZS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmU1ZTk4NDU2OWVmM2RlZjc5MmM4NGFjYjBiODNmYzMxNDY0YWJlOWZjYjcxOGI4MzEwNGE5NzNhZDVkNDY2MGQgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucmVzb3VyY2UgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucmVzb3VyY2UubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-cmVzb3VyY2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnZzY29kZS5VcmkgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlc291cmNlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yZXNvdXJjZS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJlc291cmNlLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByZXNvdXJjZSBVUkkgZm9yIHdoaWNoIHRvIGRldGVjdCB0aGUgc291cmNlIGNvbmZpZ3VyYXRpb24uPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucmVzb3VyY2UuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJlc291cmNlIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O0RldGVjdGVkU291cmNlQ29uZmlndXJhdGlvbiZndDtcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5BIHByb21pc2UgdGhhdCByZXNvbHZlcyB0byB0aGUgZGV0ZWN0ZWQgc291cmNlIGNvbmZpZ3VyYXRpb24uXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczoyOGE2NmUyZGZmMjc1ODFkNzAyNTA1ZDZmMWQwMmY2ZDdlOTk4NGZlMTI1MjIwY2RhOWUxMmNhMzMyZGQzMGQwIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IGRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb24ocmVzb3VyY2UpO1xuLy8gcmVzdWx0OiBEZXRlY3RlZFNvdXJjZUNvbmZpZ3VyYXRpb25cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo5OThjNzlhNzQwMThkOTMxY2Q2YjIwMzc1MGY2ZDk5M2MzNTFiNTY3MTE4ZGIwYTM4NmNhZTRhYTFmN2NlNzYxIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgZ2V0V2F0Y2hlckNvbmZpZ2AsIGBzb3VyY2VGaWxlRmlsdGVyYCwgYGNvbmZpZy5zcmNSb290cy5tYXBgLCBgT2JqZWN0LmVudHJpZXNgLCBgbGFuZ3VhZ2VCeUV4dGVuc2lvbi5zZXRgLCBgUHJvbWlzZS5hbGxgLCBgcm9vdHMubWFwYCwgYGZpbGVzLmZsYXRgLCBgaW5jbHVkZUZpbGVgLCBgcGF0aC5leHRuYW1lKGZpbGUuZnNQYXRoKS50b0xvd2VyQ2FzZWAsIGBwYXRoLmV4dG5hbWVgLCBgbGFuZ3VhZ2VCeUV4dGVuc2lvbi5nZXRgLCBgZGV0ZWN0ZWRMYW5ndWFnZXMuYWRkYCwgYFsuLi5kZXRlY3RlZExhbmd1YWdlc10uZmxhdE1hcGAsIGBmYWxsYmFja0xhbmd1YWdlcy5mbGF0TWFwYCwgYGxhbmd1YWdlcy5mbGF0TWFwYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NDViNGQ4YTgwNmQxNzU5ZTEyOGEwYTVkN2RlYzliMWI3YzI3YzBmYjM1MDkxMGIzYzM0NThjZDdkODBmYTFmOSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGBub2RlOnBhdGhgLCBgdnNjb2RlYCwgYC4vc291cmNlRW50cmllc2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmE1YWIwYWUxYjcyMGU3MzFjNzA4OWIyNjA3NjNiYThjY2M3MWQ1YTkyZjI4ZWNjYTI2NzdiYmI4MWE5YzkzYTIgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlNWVjNjEwNWY1Njg2N2RlNmIyYzAyODg2ZGExNDVjMzIyZmExNzc4NzVhYTJmYTE3YjMyNmU2YzcwYzUyYzAzIiwic2VsZWN0ZWQiOiJlNWVjNjEwNWY1Njg2N2RlNmIyYzAyODg2ZGExNDVjMzIyZmExNzc4NzVhYTJmYTE3YjMyNmU2YzcwYzUyYzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImEzMmVjNjYwYzhhOTA1Y2FmNWJiNzZjYzhlYzY2OWZkZjlhMmFmYzhlNzc3NGJmM2U0YjZmYzJjODFjN2U0ZTIiLCJzZWxlY3RlZCI6ImEzMmVjNjYwYzhhOTA1Y2FmNWJiNzZjYzhlYzY2OWZkZjlhMmFmYzhlNzc3NGJmM2U0YjZmYzJjODFjN2U0ZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZWUzYTBhYWYyMGQ1NjNmNWY3MjVmMjhiNTI1YjZmNWRjNmFjNGMxNDZjNTJmY2Y4NDJlMzMxOWEwZmEwNGM0Iiwic2VsZWN0ZWQiOiJhZWUzYTBhYWYyMGQ1NjNmNWY3MjVmMjhiNTI1YjZmNWRjNmFjNGMxNDZjNTJmY2Y4NDJlMzMxOWEwZmEwNGM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjMyOWYxYzY2OWM1ZWE0NTQxYTJjMWQ3MGI4YjVlZDIxZGVhMTIxODdkODZlMDcyYjUxOWM0M2ViZjI4MjJlYzEiLCJzZWxlY3RlZCI6IjMyOWYxYzY2OWM1ZWE0NTQxYTJjMWQ3MGI4YjVlZDIxZGVhMTIxODdkODZlMDcyYjUxOWM0M2ViZjI4MjJlYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGEwODNlZDAzOGVmOGY2NDVjMDI3MmJhOGM0NDMwNjZiOGY0YzM4YzYwNTZkN2ViNWM5MDAzNWIzY2JlNTBhYiIsInNlbGVjdGVkIjoiMGEwODNlZDAzOGVmOGY2NDVjMDI3MmJhOGM0NDMwNjZiOGY0YzM4YzYwNTZkN2ViNWM5MDAzNWIzY2JlNTBhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjM2FhODlhMzRmMmRiYzM5ZGExNWZhYjVhZThhZGE1NWVmNmRjYjkzMTNhZDMzNDI0MTAwNGUzZTczNTAzNGE2Iiwic2VsZWN0ZWQiOiJjM2FhODlhMzRmMmRiYzM5ZGExNWZhYjVhZThhZGE1NWVmNmRjYjkzMTNhZDMzNDI0MTAwNGUzZTczNTAzNGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMGQwNzEyOGI3ZjE3Mzg5ZjBjNTQ1ZmY0ZjM1Y2RmNDA4OTZiYzhmNjJkMWQ4ZDQ4MzU3MTg2NTAzYjkzZjExIiwic2VsZWN0ZWQiOiIwMGQwNzEyOGI3ZjE3Mzg5ZjBjNTQ1ZmY0ZjM1Y2RmNDA4OTZiYzhmNjJkMWQ4ZDQ4MzU3MTg2NTAzYjkzZjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzU0ZDc2Y2ZmZjIzOTc3MDEzMTdiODNjYzJmMGVkM2U4OWI0MTdhZjE1ZjY4MzljMzI0NGFmOGFhOTQzMTYzMCIsInNlbGVjdGVkIjoiNzU0ZDc2Y2ZmZjIzOTc3MDEzMTdiODNjYzJmMGVkM2U4OWI0MTdhZjE1ZjY4MzljMzI0NGFmOGFhOTQzMTYzMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiY2M0MGY4NDdkMGVmZjlmNjRkYWYxMGI2ZDQ5MTY0ZGNiYzg0MTZiZjVhYzM5ZjBlNzY5NTdmNGYwNzhlY2JhNSIsInNlbGVjdGVkIjoiY2M0MGY4NDdkMGVmZjlmNjRkYWYxMGI2ZDQ5MTY0ZGNiYzg0MTZiZjVhYzM5ZjBlNzY5NTdmNGYwNzhlY2JhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwOWYyYWY3ZjY5OThhYjMzY2I0NTRlZjExOWJiMmU2ZTJkODNiMzg5MDlmNTg0NjAxNDgwYjdjNmI4MjkyOWY1Iiwic2VsZWN0ZWQiOiIwOWYyYWY3ZjY5OThhYjMzY2I0NTRlZjExOWJiMmU2ZTJkODNiMzg5MDlmNTg0NjAxNDgwYjdjNmI4MjkyOWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZmI5NDE3ZWQyYjVhNjY0NDYwZDE4YWE0M2Q5ZWIzMTVlY2IxM2JmMWQ2NTBlYmUyM2VkNjcxYmIzNzlmOTM3NSIsInNlbGVjdGVkIjoiZmI5NDE3ZWQyYjVhNjY0NDYwZDE4YWE0M2Q5ZWIzMTVlY2IxM2JmMWQ2NTBlYmUyM2VkNjcxYmIzNzlmOTM3NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjMwZmVhMGUzYjA4NzRlOTAyZWI0NDhhOTk2Nzc3NmRkNjVlZDcyNzJiM2EyMTI3NDUwZjEzY2ViYWU5YzZiMGQiLCJzZWxlY3RlZCI6IjMwZmVhMGUzYjA4NzRlOTAyZWI0NDhhOTk2Nzc3NmRkNjVlZDcyNzJiM2EyMTI3NDUwZjEzY2ViYWU5YzZiMGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OTEyNzJmYWM2ODdkZTgxNWZiMjgwMmQ2ZmY3NDAxMGFkNTIyMmI5MDUzYWZiYjVkZWU5OWUxYTQ2ODg4YTliIiwic2VsZWN0ZWQiOiI4OTEyNzJmYWM2ODdkZTgxNWZiMjgwMmQ2ZmY3NDAxMGFkNTIyMmI5MDUzYWZiYjVkZWU5OWUxYTQ2ODg4YTliIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhkZDQ2ZmY4ZTJjMjgxYjY5MTQzY2Y2MWNkYWE1YmNlYTI0ZmJjZjRhYjBiZWQyZjY4ZWEyOTFjOWYwNDBmNDYiLCJzZWxlY3RlZCI6IjhkZDQ2ZmY4ZTJjMjgxYjY5MTQzY2Y2MWNkYWE1YmNlYTI0ZmJjZjRhYjBiZWQyZjY4ZWEyOTFjOWYwNDBmNDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI0MzY3Y2NjMTU1NzU4OGQ2Y2VhMDAwMTRiYzM4NjA5OGMyM2U4MjhlNDIyYzVhMmU5YTNiNDAxMzgzY2EwZGM1Iiwic2VsZWN0ZWQiOiI0MzY3Y2NjMTU1NzU4OGQ2Y2VhMDAwMTRiYzM4NjA5OGMyM2U4MjhlNDIyYzVhMmU5YTNiNDAxMzgzY2EwZGM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImU4NWU4YTMwN2I1MzE0YTEyNjNlMDQ2ZmE5NmQ3NGYxODlmN2JkMjExODg1MzExMGE3MTQyNWU1ODU2M2E0ZDciLCJzZWxlY3RlZCI6ImU4NWU4YTMwN2I1MzE0YTEyNjNlMDQ2ZmE5NmQ3NGYxODlmN2JkMjExODg1MzExMGE3MTQyNWU1ODU2M2E0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijg1YzhmYzZkYzViOGY4NmMwZjBkYzkxY2FhNTc1MzgyMzcyYjE2NjdjMzdlMzUyZmI1MDdiMjUzODMyNjhhZjAiLCJzZWxlY3RlZCI6Ijg1YzhmYzZkYzViOGY4NmMwZjBkYzkxY2FhNTc1MzgyMzcyYjE2NjdjMzdlMzUyZmI1MDdiMjUzODMyNjhhZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI3ZjBmZGI2MmMxMjkzMjdiZWQyMzM0MzdhMDBhNTk2YzQ5Zjk1YTdlYzYxMTEzM2ViNWE0NjAxZjM3NTdkMTZlIiwic2VsZWN0ZWQiOiI3ZjBmZGI2MmMxMjkzMjdiZWQyMzM0MzdhMDBhNTk2YzQ5Zjk1YTdlYzYxMTEzM2ViNWE0NjAxZjM3NTdkMTZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ3VyYXRpb25UYXJnZXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGU3MzA3ZTI0ZGQzMTgzMmM5ODg0MDg1ZjhhMmJlZTQ3MWVjMWVkYTc1ZGJiYTc5NzE2OWNmOWFjYmFmMzIwOCIsInNlbGVjdGVkIjoiZGU3MzA3ZTI0ZGQzMTgzMmM5ODg0MDg1ZjhhMmJlZTQ3MWVjMWVkYTc1ZGJiYTc5NzE2OWNmOWFjYmFmMzIwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ3VyYXRpb25UYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjdiOTBkYjM5ZDUyZjNmMWYxNWI0NDkwMjE5MmRkYzk3OGYyOTM1MWFlODc5MmVmZjRmMmE3YTIzOGU0M2RjMWIiLCJzZWxlY3RlZCI6IjdiOTBkYjM5ZDUyZjNmMWYxNWI0NDkwMjE5MmRkYzk3OGYyOTM1MWFlODc5MmVmZjRmMmE3YTIzOGU0M2RjMWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ3VyYXRpb25UYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWd1cmF0aW9uVGFyZ2V0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlndXJhdGlvblRhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDdlZDYxZTJmNjVkNTRhZGJjOTA5Y2FiYmEzOWQ5YmRhOTYyNTAzNjczMGViOGFhZWFmM2Y2OThjNzgzOTgyMiIsInNlbGVjdGVkIjoiNDdlZDYxZTJmNjVkNTRhZGJjOTA5Y2FiYmEzOWQ5YmRhOTYyNTAzNjczMGViOGFhZWFmM2Y2OThjNzgzOTgyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiODhkMTllYjE2ZGEwZWQxMzNkNjJjMGJkM2FkMWI5YjUzYjkyZGQyYjBiNDZkYzA5MTU1OWRhNGYyNjg1YmVlYiIsInNlbGVjdGVkIjoiODhkMTllYjE2ZGEwZWQxMzNkNjJjMGJkM2FkMWI5YjUzYjkyZGQyYjBiNDZkYzA5MTU1OWRhNGYyNjg1YmVlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2lnbmVkSW5BY2NvdW50TmFtZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlZjQ4ZTZmMzNiOTNmNTUzYzQyYmMwODYxNjFjYTdmODQ1MTM0Y2NiYWQ0YmQ4ZDgyMDA2YzJkNmE4NzhmODQ1Iiwic2VsZWN0ZWQiOiJlZjQ4ZTZmMzNiOTNmNTUzYzQyYmMwODYxNjFjYTdmODQ1MTM0Y2NiYWQ0YmQ4ZDgyMDA2YzJkNmE4NzhmODQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2lnbmVkSW5BY2NvdW50TmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTI2YTU2MGY0YTMyN2I2ZGYwNzZjZjY3N2I5YWQwMzRhMDBlNDEwYmUwODAzMTAwYmFmZTU5MzNhOTFjNTYyNyIsInNlbGVjdGVkIjoiNTI2YTU2MGY0YTMyN2I2ZGYwNzZjZjY3N2I5YWQwMzRhMDBlNDEwYmUwODAzMTAwYmFmZTU5MzNhOTFjNTYyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2YTE5Zjg0NmU0ZDMyZmRlNTBmZGZmZGNjMGU4Y2M5YWJlODg5ZDE3MTk3NjliOGI1MzUzMTNhMDc2ZWQ0NDk1Iiwic2VsZWN0ZWQiOiI2YTE5Zjg0NmU0ZDMyZmRlNTBmZGZmZGNjMGU4Y2M5YWJlODg5ZDE3MTk3NjliOGI1MzUzMTNhMDc2ZWQ0NDk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2lnbmVkSW5BY2NvdW50TmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNlN2M5ZTJhN2U3MDFjMTFjMTM1ZWYzNWIwYjViMWJjMjA1NDFmYWJkMzVkMGQzYTYyMmNiZjcxZjA1Y2RiNmUiLCJzZWxlY3RlZCI6ImNlN2M5ZTJhN2U3MDFjMTFjMTM1ZWYzNWIwYjViMWJjMjA1NDFmYWJkMzVkMGQzYTYyMmNiZjcxZjA1Y2RiNmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmNWRmYWExY2NhMzc1NmNiNWQ1MTNhOTJhYzg0ZGE5ZTE3NTY2YzdkYjQwMjkyM2FmYmNhYTg4ZWFmNDRiMjg4Iiwic2VsZWN0ZWQiOiJmNWRmYWExY2NhMzc1NmNiNWQ1MTNhOTJhYzg0ZGE5ZTE3NTY2YzdkYjQwMjkyM2FmYmNhYTg4ZWFmNDRiMjg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjYTJkOWFkYzNiNjg1OTY5NGM3MmIyNjgyODI0ZjEyZTMzOTQ2YjNhZGE2Y2I1MjQyNDkxZjk4NWM2ZDEyNmQ4Iiwic2VsZWN0ZWQiOiJjYTJkOWFkYzNiNjg1OTY5NGM3MmIyNjgyODI0ZjEyZTMzOTQ2YjNhZGE2Y2I1MjQyNDkxZjk4NWM2ZDEyNmQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYjdkMTI3ZDc1OGU4YjJiYTViNDJmNjNlOTc5MDQ3ZTgwMTUzYzAwZmFhZmRhZDljNTIxYWExZGZhOWQwYWIiLCJzZWxlY3RlZCI6IjAxYjdkMTI3ZDc1OGU4YjJiYTViNDJmNjNlOTc5MDQ3ZTgwMTUzYzAwZmFhZmRhZDljNTIxYWExZGZhOWQwYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiZTRjMjY0ZTU3MzVmZGI4ZjMxNjJmYTM4NmFlN2VmMGE2YjAyYTY4NjkyNTk5MTUzNWI3M2E1ZmQyMTQzZmFjIiwic2VsZWN0ZWQiOiJiZTRjMjY0ZTU3MzVmZGI4ZjMxNjJmYTM4NmFlN2VmMGE2YjAyYTY4NjkyNTk5MTUzNWI3M2E1ZmQyMTQzZmFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmVmMTJlYzAxOGY1MjA1YjM3MjFlNWYwZDcyNWM3Y2IzYTlhZWU4ODg0NzI4NTMyNjYzODBjMTBjMTBiNzY3NCIsInNlbGVjdGVkIjoiYmVmMTJlYzAxOGY1MjA1YjM3MjFlNWYwZDcyNWM3Y2IzYTlhZWU4ODg0NzI4NTMyNjYzODBjMTBjMTBiNzY3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZmZGQyZmEwODQ5ZTkwMDkwODVjYWU4YmJkYWMwZmY2YjUwYzJhMWZiNDZhYjEyZWM4MWIzZjVjYTQwZDhkMzgiLCJzZWxlY3RlZCI6ImZmZGQyZmEwODQ5ZTkwMDkwODVjYWU4YmJkYWMwZmY2YjUwYzJhMWZiNDZhYjEyZWM4MWIzZjVjYTQwZDhkMzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWJkMjM5NmZkODBkNjcxMTMzYzBlYWEzY2U5MjY2ZDczMTRlYzNhYmY2OWM4MWZlN2QxNWY2OTgzZmMwMWQ1YiIsInNlbGVjdGVkIjoiYWJkMjM5NmZkODBkNjcxMTMzYzBlYWEzY2U5MjY2ZDczMTRlYzNhYmY2OWM4MWZlN2QxNWY2OTgzZmMwMWQ1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjhhN2VjMjRmZTdjYWFhNTJmNzZlYTg2ZWM2ZDg3ZDAzYzU1NmQ5ZTkwZGNkYWVjY2MzNjVkYThhOTZiZWVkNmEiLCJzZWxlY3RlZCI6IjhhN2VjMjRmZTdjYWFhNTJmNzZlYTg2ZWM2ZDg3ZDAzYzU1NmQ5ZTkwZGNkYWVjY2MzNjVkYThhOTZiZWVkNmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmNGRmOTgzNDFkMDNiOWZlNjllNGQ5ZjI0ODBmZWFmMzNjMTFkMzI3ZjM3NzUyNzBiZWRmNDU1YTA2NTRhN2YzIiwic2VsZWN0ZWQiOiJmNGRmOTgzNDFkMDNiOWZlNjllNGQ5ZjI0ODBmZWFmMzNjMTFkMzI3ZjM3NzUyNzBiZWRmNDU1YTA2NTRhN2YzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDBkMTk2YTVmZWZmMmY5Njc5MGRmM2ZmODkzNGM2YTM4ZmMwMjU1NmI1ZmMzMTg5NmUxMTJjMDNlY2NkMmZhYSIsInNlbGVjdGVkIjoiZDBkMTk2YTVmZWZmMmY5Njc5MGRmM2ZmODkzNGM2YTM4ZmMwMjU1NmI1ZmMzMTg5NmUxMTJjMDNlY2NkMmZhYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGMzMTdlMTU4ZmMyN2YyZTExZWI4MTUxNDRmNTAyMWI4OWQ4Y2VhMDc4ZjNmZTU0ZGVhYzI2N2VkYmQ3N2ZmOCIsInNlbGVjdGVkIjoiZGMzMTdlMTU4ZmMyN2YyZTExZWI4MTUxNDRmNTAyMWI4OWQ4Y2VhMDc4ZjNmZTU0ZGVhYzI2N2VkYmQ3N2ZmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMzYyMGRkNDQzOWE3YTRkMWVmNGRjYzczOGMyNmMzZjhmMWE5MzkxZWRkNzQ0MTRjZWVhNTg1OWRiM2NkMDNhIiwic2VsZWN0ZWQiOiJhMzYyMGRkNDQzOWE3YTRkMWVmNGRjYzczOGMyNmMzZjhmMWE5MzkxZWRkNzQ0MTRjZWVhNTg1OWRiM2NkMDNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDU5ZTIyZTA4NDBmY2NiMDlhMTI2YTg2YTFlYmM5ZjI0MTQ2MjI2YWM0ZTM1NDk1OWFkZGUyNjU3ODJiNWY1NSIsInNlbGVjdGVkIjoiZDU5ZTIyZTA4NDBmY2NiMDlhMTI2YTg2YTFlYmM5ZjI0MTQ2MjI2YWM0ZTM1NDk1OWFkZGUyNjU3ODJiNWY1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjZkYmYyOTcwMTAzZTE2MzcwYTQ5NmFkODE4OTdjNGI0Mzc2N2ViNWZiMTk1YTY3MGZkOGQ5NGRjMjYyYmJlMzciLCJzZWxlY3RlZCI6IjZkYmYyOTcwMTAzZTE2MzcwYTQ5NmFkODE4OTdjNGI0Mzc2N2ViNWZiMTk1YTY3MGZkOGQ5NGRjMjYyYmJlMzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMDVmMWQ3YzQ1NDcwZTE0ZWE4YjIyMTE3N2ZkOGFkYWM3YmFiMjg0YjNiMzE0NjE0MTBkYmQxY2Q1MTQwYmVhIiwic2VsZWN0ZWQiOiIzMDVmMWQ3YzQ1NDcwZTE0ZWE4YjIyMTE3N2ZkOGFkYWM3YmFiMjg0YjNiMzE0NjE0MTBkYmQxY2Q1MTQwYmVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1ZGMyOTRiMjVjYTM5N2U0YWQ2NzQ0M2MxYzc5ZjQxYTE3MzhjNDE0YzQxNmNkNDg3YWRkYjM1NzEwOWIyNDAiLCJzZWxlY3RlZCI6IjliYWFhYmU4ZDk2YzEwN2RmZTMyMDIzOTlhMDA4MjVjZTg5NTZkOTgyNjk2MDgxODNhYWZjMGYxZDZlMzEyZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsInNlbGVjdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg3YmQyMDhhMjdlM2QzYTc1YzlkNTM0NGRhMTg2N2M3ZTM0N2ViMDU0YjNiOWU3NjY0OWRjNWE2MTE3OWYzZmIiLCJzZWxlY3RlZCI6Ijg3YmQyMDhhMjdlM2QzYTc1YzlkNTM0NGRhMTg2N2M3ZTM0N2ViMDU0YjNiOWU3NjY0OWRjNWE2MTE3OWYzZmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU1ZTk4NDU2OWVmM2RlZjc5MmM4NGFjYjBiODNmYzMxNDY0YWJlOWZjYjcxOGI4MzEwNGE5NzNhZDVkNDY2MGQiLCJzZWxlY3RlZCI6ImU1ZTk4NDU2OWVmM2RlZjc5MmM4NGFjYjBiODNmYzMxNDY0YWJlOWZjYjcxOGI4MzEwNGE5NzNhZDVkNDY2MGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlndXJhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGQ0NjUxZjA0ZjNjYzIwMDRjMDhkOWJmOWE0NDQ2NDE0NGM2OTFlNzgwYjQ1NDQ4NWY0ZTNhZmE1YmIzYjI0OSIsInNlbGVjdGVkIjoiOGQ0NjUxZjA0ZjNjYzIwMDRjMDhkOWJmOWE0NDQ2NDE0NGM2OTFlNzgwYjQ1NDQ4NWY0ZTNhZmE1YmIzYjI0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImExYjQ5YTk2Y2NhNGU3NzhkMzk0ZDljNzI2OWQ5ZmRjZTY2NzM2YWYwMjQyNzRiMjZlY2EyZTA1OWY0M2I2NjgiLCJzZWxlY3RlZCI6ImExYjQ5YTk2Y2NhNGU3NzhkMzk0ZDljNzI2OWQ5ZmRjZTY2NzM2YWYwMjQyNzRiMjZlY2EyZTA1OWY0M2I2NjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlndXJhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyOGE2NmUyZGZmMjc1ODFkNzAyNTA1ZDZmMWQwMmY2ZDdlOTk4NGZlMTI1MjIwY2RhOWUxMmNhMzMyZGQzMGQwIiwic2VsZWN0ZWQiOiIyOGE2NmUyZGZmMjc1ODFkNzAyNTA1ZDZmMWQwMmY2ZDdlOTk4NGZlMTI1MjIwY2RhOWUxMmNhMzMyZGQzMGQwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTk4Yzc5YTc0MDE4ZDkzMWNkNmIyMDM3NTBmNmQ5OTNjMzUxYjU2NzExOGRiMGEzODZjYWU0YWExZjdjZTc2MSIsInNlbGVjdGVkIjoiOTk4Yzc5YTc0MDE4ZDkzMWNkNmIyMDM3NTBmNmQ5OTNjMzUxYjU2NzExOGRiMGEzODZjYWU0YWExZjdjZTc2MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NWI0ZDhhODA2ZDE3NTllMTI4YTBhNWQ3ZGVjOWIxYjdjMjdjMGZiMzUwOTEwYjNjMzQ1OGNkN2Q4MGZhMWY5Iiwic2VsZWN0ZWQiOiI0NWI0ZDhhODA2ZDE3NTllMTI4YTBhNWQ3ZGVjOWIxYjdjMjdjMGZiMzUwOTEwYjNjMzQ1OGNkN2Q4MGZhMWY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlndXJhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ3VyYXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImE1YWIwYWUxYjcyMGU3MzFjNzA4OWIyNjA3NjNiYThjY2M3MWQ1YTkyZjI4ZWNjYTI2NzdiYmI4MWE5YzkzYTIiLCJzZWxlY3RlZCI6ImE1YWIwYWUxYjcyMGU3MzFjNzA4OWIyNjA3NjNiYThjY2M3MWQ1YTkyZjI4ZWNjYTI2NzdiYmI4MWE5YzkzYTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWd1cmF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwMDgyZDMzYjU0OGM2OWQ5NTVkOTZlN2UxYjBjMzkwYjY3YTRhZTk5YjVhMGQyZmQ3MDU0ZmQ0MWM5YWVhNWM2Iiwic2VsZWN0ZWQiOiIwMDgyZDMzYjU0OGM2OWQ5NTVkOTZlN2UxYjBjMzkwYjY3YTRhZTk5YjVhMGQyZmQ3MDU0ZmQ0MWM5YWVhNWM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwZTQ1OTBkOTY3ZjZhNGU3YjM3Yzg1MjEyZjc2YmQxOTNiN2QyMTM1YTJmN2UxYTRjNTA4NjkwYTU0NGM0Mjc4Iiwic2VsZWN0ZWQiOiIwZTQ1OTBkOTY3ZjZhNGU3YjM3Yzg1MjEyZjc2YmQxOTNiN2QyMTM1YTJmN2UxYTRjNTA4NjkwYTU0NGM0Mjc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjBmNDk4YTBlM2ZmYzk3MzJiYTYxNjk0ZTY2NTIxMWZhMzE5MzIxZWRmYzVlYWY1YWM3NWJmOGE3MTRkYmZjNTUiLCJzZWxlY3RlZCI6IjBmNDk4YTBlM2ZmYzk3MzJiYTYxNjk0ZTY2NTIxMWZhMzE5MzIxZWRmYzVlYWY1YWM3NWJmOGE3MTRkYmZjNTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjZjM5M2E1ZDc5MDAyMWNjNjk4OTcwYjZiYmVlODI5M2VjNzQxZTdiYWJiZDFlNGQ5OGEyMzZiOGYxY2FiMTZmIiwic2VsZWN0ZWQiOiJjZjM5M2E1ZDc5MDAyMWNjNjk4OTcwYjZiYmVlODI5M2VjNzQxZTdiYWJiZDFlNGQ5OGEyMzZiOGYxY2FiMTZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmZkYzFiYTk2OWJmMTJhOGVhOGY5YmM0NGVlODEzNzk2NjM0ZDZiYzVjN2NlNmQ2ODQzZjc5ZTY3ZDAxZDQzNCIsInNlbGVjdGVkIjoiMmZkYzFiYTk2OWJmMTJhOGVhOGY5YmM0NGVlODEzNzk2NjM0ZDZiYzVjN2NlNmQ2ODQzZjc5ZTY3ZDAxZDQzNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjA3OTY1ZTFiMjlkZTdkZGI5MjAyNDhiZmJjNDQ3YzNhZjM2ODljYjVlMTM0MWY1YTY3ZWZmNTA0ZTFmZTBhNDUiLCJzZWxlY3RlZCI6IjA3OTY1ZTFiMjlkZTdkZGI5MjAyNDhiZmJjNDQ3YzNhZjM2ODljYjVlMTM0MWY1YTY3ZWZmNTA0ZTFmZTBhNDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjNjOTU5OGUzNjViMzZjZjU2OGMzYWM5MjI2MzVmM2M2OWNmM2RhOWRjNjcwMmE0NzBlOTE5NjAzNmI2NWYwNCIsInNlbGVjdGVkIjoiZjNjOTU5OGUzNjViMzZjZjU2OGMzYWM5MjI2MzVmM2M2OWNmM2RhOWRjNjcwMmE0NzBlOTE5NjAzNmI2NWYwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5MDZhMjNmZjgyYzdjM2I1ZmNkZTQ3MDkzMDFhMTM2NjExY2FjOGYxOGYzMjUzNjQ5YmRmZjg1MmU5NGVmZTBhIiwic2VsZWN0ZWQiOiI5MDZhMjNmZjgyYzdjM2I1ZmNkZTQ3MDkzMDFhMTM2NjExY2FjOGYxOGYzMjUzNjQ5YmRmZjg1MmU5NGVmZTBhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImU2NWJjOWM4Mzg4NmVmZjA5ZWZkMWM2MGZkMDhmOTkwMTBlM2M2YzkxNDIxMzY5OWRjZjg2MmViMmI4NzE4NzUiLCJzZWxlY3RlZCI6ImU2NWJjOWM4Mzg4NmVmZjA5ZWZkMWM2MGZkMDhmOTkwMTBlM2M2YzkxNDIxMzY5OWRjZjg2MmViMmI4NzE4NzUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxOTVmMTlkYzAxYWVjZTIzZDMzN2EwNDJlYjE3ODllMzk3ZWUwMWRmYTc3MTg4Y2Q3OGE3YTJmYTc0N2NkZTYyIiwic2VsZWN0ZWQiOiIxOTVmMTlkYzAxYWVjZTIzZDMzN2EwNDJlYjE3ODllMzk3ZWUwMWRmYTc3MTg4Y2Q3OGE3YTJmYTc0N2NkZTYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYzEzNjcxYTAxYjBkM2UxZGQyM2EzYTRiYTRjMDU5YmYzZjgzN2I3ZTYxODVlYjdjNmRlYWZlODg3YmY5YzAwIiwic2VsZWN0ZWQiOiJmYzEzNjcxYTAxYjBkM2UxZGQyM2EzYTRiYTRjMDU5YmYzZjgzN2I3ZTYxODVlYjdjNmRlYWZlODg3YmY5YzAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjZjM5M2E1ZDc5MDAyMWNjNjk4OTcwYjZiYmVlODI5M2VjNzQxZTdiYWJiZDFlNGQ5OGEyMzZiOGYxY2FiMTZmIiwic2VsZWN0ZWQiOiJjZjM5M2E1ZDc5MDAyMWNjNjk4OTcwYjZiYmVlODI5M2VjNzQxZTdiYWJiZDFlNGQ5OGEyMzZiOGYxY2FiMTZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxZTYwMWIxYWJmNGM3ZGEzNzU2MGNkOTZlNmMxODM0NjM5NzNmYTY3NDJlOWQwMjE3YzRmNmYyMzUyYThiNGNmIiwic2VsZWN0ZWQiOiIxZTYwMWIxYWJmNGM3ZGEzNzU2MGNkOTZlNmMxODM0NjM5NzNmYTY3NDJlOWQwMjE3YzRmNmYyMzUyYThiNGNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYzIwMmU5OTQ3MDM0NmYzOTRhYjMzMzg4MjRlY2ExMGYwN2I4Y2M4OGJjYmUzNzRkZTIwZGE1ZDhlMTk5ZTc5Iiwic2VsZWN0ZWQiOiIwYzIwMmU5OTQ3MDM0NmYzOTRhYjMzMzg4MjRlY2ExMGYwN2I4Y2M4OGJjYmUzNzRkZTIwZGE1ZDhlMTk5ZTc5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTY2ZmZhN2ZlODExMDMwMDk2YjZhOTU1MGRmYmU4Yjk5OGIzNTU5NjViNjI2ZWMzYTcxZmIzNWM4YzI0NDQzNCIsInNlbGVjdGVkIjoiOTY2ZmZhN2ZlODExMDMwMDk2YjZhOTU1MGRmYmU4Yjk5OGIzNTU5NjViNjI2ZWMzYTcxZmIzNWM4YzI0NDQzNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTNlZDhkM2I5MDY0NzZmZTczZjVkMmRiZjBjZWMyMjlhOWYxNTFkMmUwMWNkMWQ2ZjlhNzYyOTJhOTljOWVhMCIsInNlbGVjdGVkIjoiYTNlZDhkM2I5MDY0NzZmZTczZjVkMmRiZjBjZWMyMjlhOWYxNTFkMmUwMWNkMWQ2ZjlhNzYyOTJhOTljOWVhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ4NzE4NjEwMTYyMGExNTkwYzk0Njk0Y2ZjZGExNTg0YjcyNWE3OWFhNDUyYTc3YTM4NTk1NDU1NmZlMDNiN2YiLCJzZWxlY3RlZCI6ImQ4NzE4NjEwMTYyMGExNTkwYzk0Njk0Y2ZjZGExNTg0YjcyNWE3OWFhNDUyYTc3YTM4NTk1NDU1NmZlMDNiN2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmM4M2IyMGUwMGIzMjE5ZWJkMzI0NGYyZWI0ZDJjN2M2NmFjZDI4M2Y1YWQyYjY2MWJhMjY2OTVlMjk4MzkzNyIsInNlbGVjdGVkIjoiZmM4M2IyMGUwMGIzMjE5ZWJkMzI0NGYyZWI0ZDJjN2M2NmFjZDI4M2Y1YWQyYjY2MWJhMjY2OTVlMjk4MzkzNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImExMzBmMDllY2VkMzFjYjQ2N2VmNGRiNDEwMGU2YzZmOGE0OWE2YWEyN2YzMWMyMmRiMzYwNjljZmQzZTY1NzgiLCJzZWxlY3RlZCI6ImExMzBmMDllY2VkMzFjYjQ2N2VmNGRiNDEwMGU2YzZmOGE0OWE2YWEyN2YzMWMyMmRiMzYwNjljZmQzZTY1NzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsInNlbGVjdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmZmU2MTk2NjFiZTM4N2YxNzkzOWVjY2VkNzZmOWIxNjgyNWIyNDllODcyZTllMjBkNTc2MzUzNTg5NTAxOWQxIiwic2VsZWN0ZWQiOiJmZmU2MTk2NjFiZTM4N2YxNzkzOWVjY2VkNzZmOWIxNjgyNWIyNDllODcyZTllMjBkNTc2MzUzNTg5NTAxOWQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImY1NTllM2U2Mzg1OWU4YjA2Yzk2Yzc1MDcyMjhiMDIwMTYxMWU0ZjAzMzgyODgxZTAxYThjYjkwYzFiNTJjZDYiLCJzZWxlY3RlZCI6ImY1NTllM2U2Mzg1OWU4YjA2Yzk2Yzc1MDcyMjhiMDIwMTYxMWU0ZjAzMzgyODgxZTAxYThjYjkwYzFiNTJjZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjdkOWY2NzhkMDc1ZjVhNjU4NWEzYWIwZmJmYjY5NzI3MDNiNDQyMDZhZDA1ZmMxZTQzMTg2Yjk0NDM4MmM3OTciLCJzZWxlY3RlZCI6IjdkOWY2NzhkMDc1ZjVhNjU4NWEzYWIwZmJmYjY5NzI3MDNiNDQyMDZhZDA1ZmMxZTQzMTg2Yjk0NDM4MmM3OTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2E2MzM2MzBjMDEyYmZkYjcxMjlmMDdjZWYxYmM1ZTZjYWJiZjg2YmZkZGRlMWZmMjczYjNhOTAzZjJjOWI4YyIsInNlbGVjdGVkIjoiY2E2MzM2MzBjMDEyYmZkYjcxMjlmMDdjZWYxYmM1ZTZjYWJiZjg2YmZkZGRlMWZmMjczYjNhOTAzZjJjOWI4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjlhMjcyNGE2MzZkZDk2NTExYjIzNzIxNDhjMzY4ZmJiMDRhNzVjYjZlNjY1NmE4N2Q1MDM3NWIyYzk0ZmU1MTIiLCJzZWxlY3RlZCI6IjlhMjcyNGE2MzZkZDk2NTExYjIzNzIxNDhjMzY4ZmJiMDRhNzVjYjZlNjY1NmE4N2Q1MDM3NWIyYzk0ZmU1MTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImMxYmUwOTJhNGFkNzA0ZTFiNjhhNGQ4MzA2YzQ4MDUzMGVkNTIxZmUyYjc4MGI0YjVkNTIzNzkyNjU0MzRmNzciLCJzZWxlY3RlZCI6ImMxYmUwOTJhNGFkNzA0ZTFiNjhhNGQ4MzA2YzQ4MDUzMGVkNTIxZmUyYjc4MGI0YjVkNTIzNzkyNjU0MzRmNzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjA0ZGQyZjczM2E4MzBlNjBlOGY5YmY1MDhhMzc5Nzc0YzExMWE2ODViOTZjYjM5YWM0YTUxZjBkYjM5ODA1YzgiLCJzZWxlY3RlZCI6IjA0ZGQyZjczM2E4MzBlNjBlOGY5YmY1MDhhMzc5Nzc0YzExMWE2ODViOTZjYjM5YWM0YTUxZjBkYjM5ODA1YzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImQ1NzRlYzgzY2UyMmRmMTQyZDE0YzQxNTAzYTgyNDczMTVlZjEzNzY4OTMwNjhkMWJhZjQ4NWI1NDdhMWM5ODYiLCJzZWxlY3RlZCI6ImQ1NzRlYzgzY2UyMmRmMTQyZDE0YzQxNTAzYTgyNDczMTVlZjEzNzY4OTMwNjhkMWJhZjQ4NWI1NDdhMWM5ODYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlNzA3MzMxNTZiMmU3MmVlMjE4MDc5YzM1YjkyYjgxMWE5NzBmZWI0ODI1NmVmNDE2ZGIzNDVkNzQzNTViZjUwIiwic2VsZWN0ZWQiOiJlNzA3MzMxNTZiMmU3MmVlMjE4MDc5YzM1YjkyYjgxMWE5NzBmZWI0ODI1NmVmNDE2ZGIzNDVkNzQzNTViZjUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1MjAxMTdlZGQ1MmM4YjA5NGJhYjc4ZDljZmZjN2ExYTA0ZjMyYTlkZTRiZTQ2OWM1MmRiNGU1MDZmNmYwM2E4Iiwic2VsZWN0ZWQiOiI1MjAxMTdlZGQ1MmM4YjA5NGJhYjc4ZDljZmZjN2ExYTA0ZjMyYTlkZTRiZTQ2OWM1MmRiNGU1MDZmNmYwM2E4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDc0ZDg3YjRmM2NhZjJkZDMyYjEzMGM2YTY5N2EyZGFhMjY1OWI3MGQyYzQ2NjQ3YTFjNWZlZWU4OTM3Yzk0MyIsInNlbGVjdGVkIjoiMDc0ZDg3YjRmM2NhZjJkZDMyYjEzMGM2YTY5N2EyZGFhMjY1OWI3MGQyYzQ2NjQ3YTFjNWZlZWU4OTM3Yzk0MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjE0YmJiZGUzZjI0YmY4N2Q3MzQxZjIzMTQ2YzYwYzc4MDllZmYxMzQwYjZkODJjNmNlYWUwNmJkYTlhNDA4OCIsInNlbGVjdGVkIjoiYjE0YmJiZGUzZjI0YmY4N2Q3MzQxZjIzMTQ2YzYwYzc4MDllZmYxMzQwYjZkODJjNmNlYWUwNmJkYTlhNDA4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjE4NmI1ZTQ0N2M3ZWFjYzU4ZjZmYzYwY2UyY2E2NDk2NzIyZWQzM2Q5YjdkZWVjNWU4MDUwNDYwOGFkNmY1MCIsInNlbGVjdGVkIjoiMjE4NmI1ZTQ0N2M3ZWFjYzU4ZjZmYzYwY2UyY2E2NDk2NzIyZWQzM2Q5YjdkZWVjNWU4MDUwNDYwOGFkNmY1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjA3ZDQwMzk5ZDRkNGEwZTg1YjM0ZjgwOWMyZDJiNTRhZDk4MjkxMDVmZmM3YWNmYmFkNTI5MGEzMjBlYjMyOSIsInNlbGVjdGVkIjoiZjA3ZDQwMzk5ZDRkNGEwZTg1YjM0ZjgwOWMyZDJiNTRhZDk4MjkxMDVmZmM3YWNmYmFkNTI5MGEzMjBlYjMyOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjI1MzQxM2JiNTI2MTI4MmNkMmE0ZWQwNmVlMzU1ZTRkNzBkZTZlMWQzMzcyNDYxYWIxYTMzMGY4ODk2ZGExOGEiLCJzZWxlY3RlZCI6IjI1MzQxM2JiNTI2MTI4MmNkMmE0ZWQwNmVlMzU1ZTRkNzBkZTZlMWQzMzcyNDYxYWIxYTMzMGY4ODk2ZGExOGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3MjIzNDBhNjVhNTUxYTBlYzkyODI1NjdmMTU5ZGRlYzJkYzkxMTY1NDZjMGY1YjRkZTM1M2JhMWFmNmY5MDgzIiwic2VsZWN0ZWQiOiI3MjIzNDBhNjVhNTUxYTBlYzkyODI1NjdmMTU5ZGRlYzJkYzkxMTY1NDZjMGY1YjRkZTM1M2JhMWFmNmY5MDgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijg1YzhmYzZkYzViOGY4NmMwZjBkYzkxY2FhNTc1MzgyMzcyYjE2NjdjMzdlMzUyZmI1MDdiMjUzODMyNjhhZjAiLCJzZWxlY3RlZCI6Ijg1YzhmYzZkYzViOGY4NmMwZjBkYzkxY2FhNTc1MzgyMzcyYjE2NjdjMzdlMzUyZmI1MDdiMjUzODMyNjhhZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiN2YwZmRiNjJjMTI5MzI3YmVkMjMzNDM3YTAwYTU5NmM0OWY5NWE3ZWM2MTExMzNlYjVhNDYwMWYzNzU3ZDE2ZSIsInNlbGVjdGVkIjoiN2YwZmRiNjJjMTI5MzI3YmVkMjMzNDM3YTAwYTU5NmM0OWY5NWE3ZWM2MTExMzNlYjVhNDYwMWYzNzU3ZDE2ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZTczMDdlMjRkZDMxODMyYzk4ODQwODVmOGEyYmVlNDcxZWMxZWRhNzVkYmJhNzk3MTY5Y2Y5YWNiYWYzMjA4Iiwic2VsZWN0ZWQiOiJkZTczMDdlMjRkZDMxODMyYzk4ODQwODVmOGEyYmVlNDcxZWMxZWRhNzVkYmJhNzk3MTY5Y2Y5YWNiYWYzMjA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjIzMWFmZjA5N2IyMzAwODU4ZDc4MzgwMTExMDE0NzlkZWQ2OWI2MGJlMDZkYTE0YmVjZTYxNTBhNWMyMDkwYWYiLCJzZWxlY3RlZCI6IjIzMWFmZjA5N2IyMzAwODU4ZDc4MzgwMTExMDE0NzlkZWQ2OWI2MGJlMDZkYTE0YmVjZTYxNTBhNWMyMDkwYWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImNjY2FkZjM2OTc2YzI0MTcxY2FlMzY1NjljNWFlNDhlZDU3YmY0MzJmODc3Y2RiMjk5NTc5ZDhjMzBiNjMwOGMiLCJzZWxlY3RlZCI6ImNjY2FkZjM2OTc2YzI0MTcxY2FlMzY1NjljNWFlNDhlZDU3YmY0MzJmODc3Y2RiMjk5NTc5ZDhjMzBiNjMwOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTVlOTg0NTY5ZWYzZGVmNzkyYzg0YWNiMGI4M2ZjMzE0NjRhYmU5ZmNiNzE4YjgzMTA0YTk3M2FkNWQ0NjYwZCIsInNlbGVjdGVkIjoiZTVlOTg0NTY5ZWYzZGVmNzkyYzg0YWNiMGI4M2ZjMzE0NjRhYmU5ZmNiNzE4YjgzMTA0YTk3M2FkNWQ0NjYwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjhkNDY1MWYwNGYzY2MyMDA0YzA4ZDliZjlhNDQ0NjQxNDRjNjkxZTc4MGI0NTQ0ODVmNGUzYWZhNWJiM2IyNDkiLCJzZWxlY3RlZCI6IjhkNDY1MWYwNGYzY2MyMDA0YzA4ZDliZjlhNDQ0NjQxNDRjNjkxZTc4MGI0NTQ0ODVmNGUzYWZhNWJiM2IyNDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTFiNDlhOTZjY2E0ZTc3OGQzOTRkOWM3MjY5ZDlmZGNlNjY3MzZhZjAyNDI3NGIyNmVjYTJlMDU5ZjQzYjY2OCIsInNlbGVjdGVkIjoiYTFiNDlhOTZjY2E0ZTc3OGQzOTRkOWM3MjY5ZDlmZGNlNjY3MzZhZjAyNDI3NGIyNmVjYTJlMDU5ZjQzYjY2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyOGE2NmUyZGZmMjc1ODFkNzAyNTA1ZDZmMWQwMmY2ZDdlOTk4NGZlMTI1MjIwY2RhOWUxMmNhMzMyZGQzMGQwIiwic2VsZWN0ZWQiOiIyOGE2NmUyZGZmMjc1ODFkNzAyNTA1ZDZmMWQwMmY2ZDdlOTk4NGZlMTI1MjIwY2RhOWUxMmNhMzMyZGQzMGQwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ3NWMwN2JmZDY1NzdkMTk2NzFlNDBjOWNjNjMzMjZkMzIxMmVlZTQ1Yjk0MDg5MTRiMGUxNDY3NjliMWQzMTQiLCJzZWxlY3RlZCI6IjQ3NWMwN2JmZDY1NzdkMTk2NzFlNDBjOWNjNjMzMjZkMzIxMmVlZTQ1Yjk0MDg5MTRiMGUxNDY3NjliMWQzMTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ1YjRkOGE4MDZkMTc1OWUxMjhhMGE1ZDdkZWM5YjFiN2MyN2MwZmIzNTA5MTBiM2MzNDU4Y2Q3ZDgwZmExZjkiLCJzZWxlY3RlZCI6IjQ1YjRkOGE4MDZkMTc1OWUxMjhhMGE1ZDdkZWM5YjFiN2MyN2MwZmIzNTA5MTBiM2MzNDU4Y2Q3ZDgwZmExZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhNWFiMGFlMWI3MjBlNzMxYzcwODliMjYwNzYzYmE4Y2NjNzFkNWE5MmYyOGVjY2EyNjc3YmJiODFhOWM5M2EyIiwic2VsZWN0ZWQiOiJhNWFiMGFlMWI3MjBlNzMxYzcwODliMjYwNzYzYmE4Y2NjNzFkNWE5MmYyOGVjY2EyNjc3YmJiODFhOWM5M2EyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
