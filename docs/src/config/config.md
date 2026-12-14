---
fileName: "[config.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/config.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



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
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlNWVjNjEwNWY1Njg2N2RlNmIyYzAyODg2ZGExNDVjMzIyZmExNzc4NzVhYTJmYTE3YjMyNmU2YzcwYzUyYzAzIiwic2VsZWN0ZWQiOiJlNWVjNjEwNWY1Njg2N2RlNmIyYzAyODg2ZGExNDVjMzIyZmExNzc4NzVhYTJmYTE3YjMyNmU2YzcwYzUyYzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImEzMmVjNjYwYzhhOTA1Y2FmNWJiNzZjYzhlYzY2OWZkZjlhMmFmYzhlNzc3NGJmM2U0YjZmYzJjODFjN2U0ZTIiLCJzZWxlY3RlZCI6ImEzMmVjNjYwYzhhOTA1Y2FmNWJiNzZjYzhlYzY2OWZkZjlhMmFmYzhlNzc3NGJmM2U0YjZmYzJjODFjN2U0ZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZWUzYTBhYWYyMGQ1NjNmNWY3MjVmMjhiNTI1YjZmNWRjNmFjNGMxNDZjNTJmY2Y4NDJlMzMxOWEwZmEwNGM0Iiwic2VsZWN0ZWQiOiJhZWUzYTBhYWYyMGQ1NjNmNWY3MjVmMjhiNTI1YjZmNWRjNmFjNGMxNDZjNTJmY2Y4NDJlMzMxOWEwZmEwNGM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjMyOWYxYzY2OWM1ZWE0NTQxYTJjMWQ3MGI4YjVlZDIxZGVhMTIxODdkODZlMDcyYjUxOWM0M2ViZjI4MjJlYzEiLCJzZWxlY3RlZCI6IjMyOWYxYzY2OWM1ZWE0NTQxYTJjMWQ3MGI4YjVlZDIxZGVhMTIxODdkODZlMDcyYjUxOWM0M2ViZjI4MjJlYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGEwODNlZDAzOGVmOGY2NDVjMDI3MmJhOGM0NDMwNjZiOGY0YzM4YzYwNTZkN2ViNWM5MDAzNWIzY2JlNTBhYiIsInNlbGVjdGVkIjoiMGEwODNlZDAzOGVmOGY2NDVjMDI3MmJhOGM0NDMwNjZiOGY0YzM4YzYwNTZkN2ViNWM5MDAzNWIzY2JlNTBhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjM2FhODlhMzRmMmRiYzM5ZGExNWZhYjVhZThhZGE1NWVmNmRjYjkzMTNhZDMzNDI0MTAwNGUzZTczNTAzNGE2Iiwic2VsZWN0ZWQiOiJjM2FhODlhMzRmMmRiYzM5ZGExNWZhYjVhZThhZGE1NWVmNmRjYjkzMTNhZDMzNDI0MTAwNGUzZTczNTAzNGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMGQwNzEyOGI3ZjE3Mzg5ZjBjNTQ1ZmY0ZjM1Y2RmNDA4OTZiYzhmNjJkMWQ4ZDQ4MzU3MTg2NTAzYjkzZjExIiwic2VsZWN0ZWQiOiIwMGQwNzEyOGI3ZjE3Mzg5ZjBjNTQ1ZmY0ZjM1Y2RmNDA4OTZiYzhmNjJkMWQ4ZDQ4MzU3MTg2NTAzYjkzZjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzU0ZDc2Y2ZmZjIzOTc3MDEzMTdiODNjYzJmMGVkM2U4OWI0MTdhZjE1ZjY4MzljMzI0NGFmOGFhOTQzMTYzMCIsInNlbGVjdGVkIjoiNzU0ZDc2Y2ZmZjIzOTc3MDEzMTdiODNjYzJmMGVkM2U4OWI0MTdhZjE1ZjY4MzljMzI0NGFmOGFhOTQzMTYzMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiY2M0MGY4NDdkMGVmZjlmNjRkYWYxMGI2ZDQ5MTY0ZGNiYzg0MTZiZjVhYzM5ZjBlNzY5NTdmNGYwNzhlY2JhNSIsInNlbGVjdGVkIjoiY2M0MGY4NDdkMGVmZjlmNjRkYWYxMGI2ZDQ5MTY0ZGNiYzg0MTZiZjVhYzM5ZjBlNzY5NTdmNGYwNzhlY2JhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwOWYyYWY3ZjY5OThhYjMzY2I0NTRlZjExOWJiMmU2ZTJkODNiMzg5MDlmNTg0NjAxNDgwYjdjNmI4MjkyOWY1Iiwic2VsZWN0ZWQiOiIwOWYyYWY3ZjY5OThhYjMzY2I0NTRlZjExOWJiMmU2ZTJkODNiMzg5MDlmNTg0NjAxNDgwYjdjNmI4MjkyOWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZmI5NDE3ZWQyYjVhNjY0NDYwZDE4YWE0M2Q5ZWIzMTVlY2IxM2JmMWQ2NTBlYmUyM2VkNjcxYmIzNzlmOTM3NSIsInNlbGVjdGVkIjoiZmI5NDE3ZWQyYjVhNjY0NDYwZDE4YWE0M2Q5ZWIzMTVlY2IxM2JmMWQ2NTBlYmUyM2VkNjcxYmIzNzlmOTM3NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjMwZmVhMGUzYjA4NzRlOTAyZWI0NDhhOTk2Nzc3NmRkNjVlZDcyNzJiM2EyMTI3NDUwZjEzY2ViYWU5YzZiMGQiLCJzZWxlY3RlZCI6IjMwZmVhMGUzYjA4NzRlOTAyZWI0NDhhOTk2Nzc3NmRkNjVlZDcyNzJiM2EyMTI3NDUwZjEzY2ViYWU5YzZiMGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OTEyNzJmYWM2ODdkZTgxNWZiMjgwMmQ2ZmY3NDAxMGFkNTIyMmI5MDUzYWZiYjVkZWU5OWUxYTQ2ODg4YTliIiwic2VsZWN0ZWQiOiI4OTEyNzJmYWM2ODdkZTgxNWZiMjgwMmQ2ZmY3NDAxMGFkNTIyMmI5MDUzYWZiYjVkZWU5OWUxYTQ2ODg4YTliIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhkZDQ2ZmY4ZTJjMjgxYjY5MTQzY2Y2MWNkYWE1YmNlYTI0ZmJjZjRhYjBiZWQyZjY4ZWEyOTFjOWYwNDBmNDYiLCJzZWxlY3RlZCI6IjhkZDQ2ZmY4ZTJjMjgxYjY5MTQzY2Y2MWNkYWE1YmNlYTI0ZmJjZjRhYjBiZWQyZjY4ZWEyOTFjOWYwNDBmNDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXF1aXJlQWN0aXZlV29ya3NwYWNlRm9sZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI0MzY3Y2NjMTU1NzU4OGQ2Y2VhMDAwMTRiYzM4NjA5OGMyM2U4MjhlNDIyYzVhMmU5YTNiNDAxMzgzY2EwZGM1Iiwic2VsZWN0ZWQiOiI0MzY3Y2NjMTU1NzU4OGQ2Y2VhMDAwMTRiYzM4NjA5OGMyM2U4MjhlNDIyYzVhMmU5YTNiNDAxMzgzY2EwZGM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVxdWlyZUFjdGl2ZVdvcmtzcGFjZUZvbGRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsInNlbGVjdGVkIjoiYzYwMGVkZjZjZTA3MzlhOTRhNTkxZDY4YjRhNDJkODRiNzZhMTE3ZTAzOTVhMWJiODhjMzZhYTVhZTkwMjRkNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlcXVpcmVBY3RpdmVXb3Jrc3BhY2VGb2xkZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzIyMzQwYTY1YTU1MWEwZWM5MjgyNTY3ZjE1OWRkZWMyZGM5MTE2NTQ2YzBmNWI0ZGUzNTNiYTFhZjZmOTA4MyIsInNlbGVjdGVkIjoiNzIyMzQwYTY1YTU1MWEwZWM5MjgyNTY3ZjE1OWRkZWMyZGM5MTE2NTQ2YzBmNWI0ZGUzNTNiYTFhZjZmOTA4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4NWM4ZmM2ZGM1YjhmODZjMGYwZGM5MWNhYTU3NTM4MjM3MmIxNjY3YzM3ZTM1MmZiNTA3YjI1MzgzMjY4YWYwIiwic2VsZWN0ZWQiOiI4NWM4ZmM2ZGM1YjhmODZjMGYwZGM5MWNhYTU3NTM4MjM3MmIxNjY3YzM3ZTM1MmZiNTA3YjI1MzgzMjY4YWYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjdmMGZkYjYyYzEyOTMyN2JlZDIzMzQzN2EwMGE1OTZjNDlmOTVhN2VjNjExMTMzZWI1YTQ2MDFmMzc1N2QxNmUiLCJzZWxlY3RlZCI6IjdmMGZkYjYyYzEyOTMyN2JlZDIzMzQzN2EwMGE1OTZjNDlmOTVhN2VjNjExMTMzZWI1YTQ2MDFmMzc1N2QxNmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGU3MzA3ZTI0ZGQzMTgzMmM5ODg0MDg1ZjhhMmJlZTQ3MWVjMWVkYTc1ZGJiYTc5NzE2OWNmOWFjYmFmMzIwOCIsInNlbGVjdGVkIjoiZGU3MzA3ZTI0ZGQzMTgzMmM5ODg0MDg1ZjhhMmJlZTQ3MWVjMWVkYTc1ZGJiYTc5NzE2OWNmOWFjYmFmMzIwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMzFhZmYwOTdiMjMwMDg1OGQ3ODM4MDExMTAxNDc5ZGVkNjliNjBiZTA2ZGExNGJlY2U2MTUwYTVjMjA5MGFmIiwic2VsZWN0ZWQiOiIyMzFhZmYwOTdiMjMwMDg1OGQ3ODM4MDExMTAxNDc5ZGVkNjliNjBiZTA2ZGExNGJlY2U2MTUwYTVjMjA5MGFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V29ya3NwYWNlQ29uZmlnVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXb3Jrc3BhY2VDb25maWdUYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdvcmtzcGFjZUNvbmZpZ1RhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDdlZDYxZTJmNjVkNTRhZGJjOTA5Y2FiYmEzOWQ5YmRhOTYyNTAzNjczMGViOGFhZWFmM2Y2OThjNzgzOTgyMiIsInNlbGVjdGVkIjoiNDdlZDYxZTJmNjVkNTRhZGJjOTA5Y2FiYmEzOWQ5YmRhOTYyNTAzNjczMGViOGFhZWFmM2Y2OThjNzgzOTgyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiODhkMTllYjE2ZGEwZWQxMzNkNjJjMGJkM2FkMWI5YjUzYjkyZGQyYjBiNDZkYzA5MTU1OWRhNGYyNjg1YmVlYiIsInNlbGVjdGVkIjoiODhkMTllYjE2ZGEwZWQxMzNkNjJjMGJkM2FkMWI5YjUzYjkyZGQyYjBiNDZkYzA5MTU1OWRhNGYyNjg1YmVlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2lnbmVkSW5BY2NvdW50TmFtZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlZjQ4ZTZmMzNiOTNmNTUzYzQyYmMwODYxNjFjYTdmODQ1MTM0Y2NiYWQ0YmQ4ZDgyMDA2YzJkNmE4NzhmODQ1Iiwic2VsZWN0ZWQiOiJlZjQ4ZTZmMzNiOTNmNTUzYzQyYmMwODYxNjFjYTdmODQ1MTM0Y2NiYWQ0YmQ4ZDgyMDA2YzJkNmE4NzhmODQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2lnbmVkSW5BY2NvdW50TmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTI2YTU2MGY0YTMyN2I2ZGYwNzZjZjY3N2I5YWQwMzRhMDBlNDEwYmUwODAzMTAwYmFmZTU5MzNhOTFjNTYyNyIsInNlbGVjdGVkIjoiNTI2YTU2MGY0YTMyN2I2ZGYwNzZjZjY3N2I5YWQwMzRhMDBlNDEwYmUwODAzMTAwYmFmZTU5MzNhOTFjNTYyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2YTE5Zjg0NmU0ZDMyZmRlNTBmZGZmZGNjMGU4Y2M5YWJlODg5ZDE3MTk3NjliOGI1MzUzMTNhMDc2ZWQ0NDk1Iiwic2VsZWN0ZWQiOiI2YTE5Zjg0NmU0ZDMyZmRlNTBmZGZmZGNjMGU4Y2M5YWJlODg5ZDE3MTk3NjliOGI1MzUzMTNhMDc2ZWQ0NDk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U2lnbmVkSW5BY2NvdW50TmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNpZ25lZEluQWNjb3VudE5hbWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNlN2M5ZTJhN2U3MDFjMTFjMTM1ZWYzNWIwYjViMWJjMjA1NDFmYWJkMzVkMGQzYTYyMmNiZjcxZjA1Y2RiNmUiLCJzZWxlY3RlZCI6ImNlN2M5ZTJhN2U3MDFjMTFjMTM1ZWYzNWIwYjViMWJjMjA1NDFmYWJkMzVkMGQzYTYyMmNiZjcxZjA1Y2RiNmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTaWduZWRJbkFjY291bnROYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmNWRmYWExY2NhMzc1NmNiNWQ1MTNhOTJhYzg0ZGE5ZTE3NTY2YzdkYjQwMjkyM2FmYmNhYTg4ZWFmNDRiMjg4Iiwic2VsZWN0ZWQiOiJmNWRmYWExY2NhMzc1NmNiNWQ1MTNhOTJhYzg0ZGE5ZTE3NTY2YzdkYjQwMjkyM2FmYmNhYTg4ZWFmNDRiMjg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjYTJkOWFkYzNiNjg1OTY5NGM3MmIyNjgyODI0ZjEyZTMzOTQ2YjNhZGE2Y2I1MjQyNDkxZjk4NWM2ZDEyNmQ4Iiwic2VsZWN0ZWQiOiJjYTJkOWFkYzNiNjg1OTY5NGM3MmIyNjgyODI0ZjEyZTMzOTQ2YjNhZGE2Y2I1MjQyNDkxZjk4NWM2ZDEyNmQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYjdkMTI3ZDc1OGU4YjJiYTViNDJmNjNlOTc5MDQ3ZTgwMTUzYzAwZmFhZmRhZDljNTIxYWExZGZhOWQwYWIiLCJzZWxlY3RlZCI6IjAxYjdkMTI3ZDc1OGU4YjJiYTViNDJmNjNlOTc5MDQ3ZTgwMTUzYzAwZmFhZmRhZDljNTIxYWExZGZhOWQwYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiZTRjMjY0ZTU3MzVmZGI4ZjMxNjJmYTM4NmFlN2VmMGE2YjAyYTY4NjkyNTk5MTUzNWI3M2E1ZmQyMTQzZmFjIiwic2VsZWN0ZWQiOiJiZTRjMjY0ZTU3MzVmZGI4ZjMxNjJmYTM4NmFlN2VmMGE2YjAyYTY4NjkyNTk5MTUzNWI3M2E1ZmQyMTQzZmFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmVmMTJlYzAxOGY1MjA1YjM3MjFlNWYwZDcyNWM3Y2IzYTlhZWU4ODg0NzI4NTMyNjYzODBjMTBjMTBiNzY3NCIsInNlbGVjdGVkIjoiYmVmMTJlYzAxOGY1MjA1YjM3MjFlNWYwZDcyNWM3Y2IzYTlhZWU4ODg0NzI4NTMyNjYzODBjMTBjMTBiNzY3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZmZGQyZmEwODQ5ZTkwMDkwODVjYWU4YmJkYWMwZmY2YjUwYzJhMWZiNDZhYjEyZWM4MWIzZjVjYTQwZDhkMzgiLCJzZWxlY3RlZCI6ImZmZGQyZmEwODQ5ZTkwMDkwODVjYWU4YmJkYWMwZmY2YjUwYzJhMWZiNDZhYjEyZWM4MWIzZjVjYTQwZDhkMzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWJkMjM5NmZkODBkNjcxMTMzYzBlYWEzY2U5MjY2ZDczMTRlYzNhYmY2OWM4MWZlN2QxNWY2OTgzZmMwMWQ1YiIsInNlbGVjdGVkIjoiYWJkMjM5NmZkODBkNjcxMTMzYzBlYWEzY2U5MjY2ZDczMTRlYzNhYmY2OWM4MWZlN2QxNWY2OTgzZmMwMWQ1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdhdGNoZXJDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjhhN2VjMjRmZTdjYWFhNTJmNzZlYTg2ZWM2ZDg3ZDAzYzU1NmQ5ZTkwZGNkYWVjY2MzNjVkYThhOTZiZWVkNmEiLCJzZWxlY3RlZCI6IjhhN2VjMjRmZTdjYWFhNTJmNzZlYTg2ZWM2ZDg3ZDAzYzU1NmQ5ZTkwZGNkYWVjY2MzNjVkYThhOTZiZWVkNmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXYXRjaGVyQ29uZmlnXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmNGRmOTgzNDFkMDNiOWZlNjllNGQ5ZjI0ODBmZWFmMzNjMTFkMzI3ZjM3NzUyNzBiZWRmNDU1YTA2NTRhN2YzIiwic2VsZWN0ZWQiOiJmNGRmOTgzNDFkMDNiOWZlNjllNGQ5ZjI0ODBmZWFmMzNjMTFkMzI3ZjM3NzUyNzBiZWRmNDU1YTA2NTRhN2YzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2F0Y2hlckNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDBkMTk2YTVmZWZmMmY5Njc5MGRmM2ZmODkzNGM2YTM4ZmMwMjU1NmI1ZmMzMTg5NmUxMTJjMDNlY2NkMmZhYSIsInNlbGVjdGVkIjoiZDBkMTk2YTVmZWZmMmY5Njc5MGRmM2ZmODkzNGM2YTM4ZmMwMjU1NmI1ZmMzMTg5NmUxMTJjMDNlY2NkMmZhYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGMzMTdlMTU4ZmMyN2YyZTExZWI4MTUxNDRmNTAyMWI4OWQ4Y2VhMDc4ZjNmZTU0ZGVhYzI2N2VkYmQ3N2ZmOCIsInNlbGVjdGVkIjoiZGMzMTdlMTU4ZmMyN2YyZTExZWI4MTUxNDRmNTAyMWI4OWQ4Y2VhMDc4ZjNmZTU0ZGVhYzI2N2VkYmQ3N2ZmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNGE3YmMyMTgzZjUxZDU3Yzk4ZWVhZjY1ZDU5MWI4NjMyMDgxYTAxM2Q0YTE4MDI3MDdhMDk4ODNmMjZjMzcxIiwic2VsZWN0ZWQiOiJlNGE3YmMyMTgzZjUxZDU3Yzk4ZWVhZjY1ZDU5MWI4NjMyMDgxYTAxM2Q0YTE4MDI3MDdhMDk4ODNmMjZjMzcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDU5ZTIyZTA4NDBmY2NiMDlhMTI2YTg2YTFlYmM5ZjI0MTQ2MjI2YWM0ZTM1NDk1OWFkZGUyNjU3ODJiNWY1NSIsInNlbGVjdGVkIjoiZDU5ZTIyZTA4NDBmY2NiMDlhMTI2YTg2YTFlYmM5ZjI0MTQ2MjI2YWM0ZTM1NDk1OWFkZGUyNjU3ODJiNWY1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjZkYmYyOTcwMTAzZTE2MzcwYTQ5NmFkODE4OTdjNGI0Mzc2N2ViNWZiMTk1YTY3MGZkOGQ5NGRjMjYyYmJlMzciLCJzZWxlY3RlZCI6IjZkYmYyOTcwMTAzZTE2MzcwYTQ5NmFkODE4OTdjNGI0Mzc2N2ViNWZiMTk1YTY3MGZkOGQ5NGRjMjYyYmJlMzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMDVmMWQ3YzQ1NDcwZTE0ZWE4YjIyMTE3N2ZkOGFkYWM3YmFiMjg0YjNiMzE0NjE0MTBkYmQxY2Q1MTQwYmVhIiwic2VsZWN0ZWQiOiIzMDVmMWQ3YzQ1NDcwZTE0ZWE4YjIyMTE3N2ZkOGFkYWM3YmFiMjg0YjNiMzE0NjE0MTBkYmQxY2Q1MTQwYmVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1ZGMyOTRiMjVjYTM5N2U0YWQ2NzQ0M2MxYzc5ZjQxYTE3MzhjNDE0YzQxNmNkNDg3YWRkYjM1NzEwOWIyNDAiLCJzZWxlY3RlZCI6Ijc1ZGMyOTRiMjVjYTM5N2U0YWQ2NzQ0M2MxYzc5ZjQxYTE3MzhjNDE0YzQxNmNkNDg3YWRkYjM1NzEwOWIyNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzb3VyY2VGaWxlRmlsdGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic291cmNlRmlsZUZpbHRlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsInNlbGVjdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNvdXJjZUZpbGVGaWx0ZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2NjYWRmMzY5NzZjMjQxNzFjYWUzNjU2OWM1YWU0OGVkNTdiZjQzMmY4NzdjZGIyOTk1NzlkOGMzMGI2MzA4YyIsInNlbGVjdGVkIjoiY2NjYWRmMzY5NzZjMjQxNzFjYWUzNjU2OWM1YWU0OGVkNTdiZjQzMmY4NzdjZGIyOTk1NzlkOGMzMGI2MzA4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNWU5ODQ1NjllZjNkZWY3OTJjODRhY2IwYjgzZmMzMTQ2NGFiZTlmY2I3MThiODMxMDRhOTczYWQ1ZDQ2NjBkIiwic2VsZWN0ZWQiOiJlNWU5ODQ1NjllZjNkZWY3OTJjODRhY2IwYjgzZmMzMTQ2NGFiZTlmY2I3MThiODMxMDRhOTczYWQ1ZDQ2NjBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGQ0NjUxZjA0ZjNjYzIwMDRjMDhkOWJmOWE0NDQ2NDE0NGM2OTFlNzgwYjQ1NDQ4NWY0ZTNhZmE1YmIzYjI0OSIsInNlbGVjdGVkIjoiOGQ0NjUxZjA0ZjNjYzIwMDRjMDhkOWJmOWE0NDQ2NDE0NGM2OTFlNzgwYjQ1NDQ4NWY0ZTNhZmE1YmIzYjI0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMWI0OWE5NmNjYTRlNzc4ZDM5NGQ5YzcyNjlkOWZkY2U2NjczNmFmMDI0Mjc0YjI2ZWNhMmUwNTlmNDNiNjY4Iiwic2VsZWN0ZWQiOiJhMWI0OWE5NmNjYTRlNzc4ZDM5NGQ5YzcyNjlkOWZkY2U2NjczNmFmMDI0Mjc0YjI2ZWNhMmUwNTlmNDNiNjY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI4YTY2ZTJkZmYyNzU4MWQ3MDI1MDVkNmYxZDAyZjZkN2U5OTg0ZmUxMjUyMjBjZGE5ZTEyY2EzMzJkZDMwZDAiLCJzZWxlY3RlZCI6IjI4YTY2ZTJkZmYyNzU4MWQ3MDI1MDVkNmYxZDAyZjZkN2U5OTg0ZmUxMjUyMjBjZGE5ZTEyY2EzMzJkZDMwZDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDc1YzA3YmZkNjU3N2QxOTY3MWU0MGM5Y2M2MzMyNmQzMjEyZWVlNDViOTQwODkxNGIwZTE0Njc2OWIxZDMxNCIsInNlbGVjdGVkIjoiNDc1YzA3YmZkNjU3N2QxOTY3MWU0MGM5Y2M2MzMyNmQzMjEyZWVlNDViOTQwODkxNGIwZTE0Njc2OWIxZDMxNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDViNGQ4YTgwNmQxNzU5ZTEyOGEwYTVkN2RlYzliMWI3YzI3YzBmYjM1MDkxMGIzYzM0NThjZDdkODBmYTFmOSIsInNlbGVjdGVkIjoiNDViNGQ4YTgwNmQxNzU5ZTEyOGEwYTVkN2RlYzliMWI3YzI3YzBmYjM1MDkxMGIzYzM0NThjZDdkODBmYTFmOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZUNvbmZpZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlQ29uZmlnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImE1YWIwYWUxYjcyMGU3MzFjNzA4OWIyNjA3NjNiYThjY2M3MWQ1YTkyZjI4ZWNjYTI2NzdiYmI4MWE5YzkzYTIiLCJzZWxlY3RlZCI6ImE1YWIwYWUxYjcyMGU3MzFjNzA4OWIyNjA3NjNiYThjY2M3MWQ1YTkyZjI4ZWNjYTI2NzdiYmI4MWE5YzkzYTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VDb25maWdcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjAwODJkMzNiNTQ4YzY5ZDk1NWQ5NmU3ZTFiMGMzOTBiNjdhNGFlOTliNWEwZDJmZDcwNTRmZDQxYzlhZWE1YzYiLCJzZWxlY3RlZCI6IjAwODJkMzNiNTQ4YzY5ZDk1NWQ5NmU3ZTFiMGMzOTBiNjdhNGFlOTliNWEwZDJmZDcwNTRmZDQxYzlhZWE1YzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjBlNDU5MGQ5NjdmNmE0ZTdiMzdjODUyMTJmNzZiZDE5M2I3ZDIxMzVhMmY3ZTFhNGM1MDg2OTBhNTQ0YzQyNzgiLCJzZWxlY3RlZCI6IjBlNDU5MGQ5NjdmNmE0ZTdiMzdjODUyMTJmNzZiZDE5M2I3ZDIxMzVhMmY3ZTFhNGM1MDg2OTBhNTQ0YzQyNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMGY0OThhMGUzZmZjOTczMmJhNjE2OTRlNjY1MjExZmEzMTkzMjFlZGZjNWVhZjVhYzc1YmY4YTcxNGRiZmM1NSIsInNlbGVjdGVkIjoiMGY0OThhMGUzZmZjOTczMmJhNjE2OTRlNjY1MjExZmEzMTkzMjFlZGZjNWVhZjVhYzc1YmY4YTcxNGRiZmM1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyZmRjMWJhOTY5YmYxMmE4ZWE4ZjliYzQ0ZWU4MTM3OTY2MzRkNmJjNWM3Y2U2ZDY4NDNmNzllNjdkMDFkNDM0Iiwic2VsZWN0ZWQiOiIyZmRjMWJhOTY5YmYxMmE4ZWE4ZjliYzQ0ZWU4MTM3OTY2MzRkNmJjNWM3Y2U2ZDY4NDNmNzllNjdkMDFkNDM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDc5NjVlMWIyOWRlN2RkYjkyMDI0OGJmYmM0NDdjM2FmMzY4OWNiNWUxMzQxZjVhNjdlZmY1MDRlMWZlMGE0NSIsInNlbGVjdGVkIjoiMDc5NjVlMWIyOWRlN2RkYjkyMDI0OGJmYmM0NDdjM2FmMzY4OWNiNWUxMzQxZjVhNjdlZmY1MDRlMWZlMGE0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmM2M5NTk4ZTM2NWIzNmNmNTY4YzNhYzkyMjYzNWYzYzY5Y2YzZGE5ZGM2NzAyYTQ3MGU5MTk2MDM2YjY1ZjA0Iiwic2VsZWN0ZWQiOiJmM2M5NTk4ZTM2NWIzNmNmNTY4YzNhYzkyMjYzNWYzYzY5Y2YzZGE5ZGM2NzAyYTQ3MGU5MTk2MDM2YjY1ZjA0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicGVyc2lzdERldGVjdGVkU291cmNlRXh0ZW5zaW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInBlcnNpc3REZXRlY3RlZFNvdXJjZUV4dGVuc2lvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjkwNmEyM2ZmODJjN2MzYjVmY2RlNDcwOTMwMWExMzY2MTFjYWM4ZjE4ZjMyNTM2NDliZGZmODUyZTk0ZWZlMGEiLCJzZWxlY3RlZCI6IjkwNmEyM2ZmODJjN2MzYjVmY2RlNDcwOTMwMWExMzY2MTFjYWM4ZjE4ZjMyNTM2NDliZGZmODUyZTk0ZWZlMGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwZXJzaXN0RGV0ZWN0ZWRTb3VyY2VFeHRlbnNpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTY1YmM5YzgzODg2ZWZmMDllZmQxYzYwZmQwOGY5OTAxMGUzYzZjOTE0MjEzNjk5ZGNmODYyZWIyYjg3MTg3NSIsInNlbGVjdGVkIjoiZTY1YmM5YzgzODg2ZWZmMDllZmQxYzYwZmQwOGY5OTAxMGUzYzZjOTE0MjEzNjk5ZGNmODYyZWIyYjg3MTg3NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE5NWYxOWRjMDFhZWNlMjNkMzM3YTA0MmViMTc4OWUzOTdlZTAxZGZhNzcxODhjZDc4YTdhMmZhNzQ3Y2RlNjIiLCJzZWxlY3RlZCI6IjE5NWYxOWRjMDFhZWNlMjNkMzM3YTA0MmViMTc4OWUzOTdlZTAxZGZhNzcxODhjZDc4YTdhMmZhNzQ3Y2RlNjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImZjMTM2NzFhMDFiMGQzZTFkZDIzYTNhNGJhNGMwNTliZjNmODM3YjdlNjE4NWViN2M2ZGVhZmU4ODdiZjljMDAiLCJzZWxlY3RlZCI6ImZjMTM2NzFhMDFiMGQzZTFkZDIzYTNhNGJhNGMwNTliZjNmODM3YjdlNjE4NWViN2M2ZGVhZmU4ODdiZjljMDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjFlNjAxYjFhYmY0YzdkYTM3NTYwY2Q5NmU2YzE4MzQ2Mzk3M2ZhNjc0MmU5ZDAyMTdjNGY2ZjIzNTJhOGI0Y2YiLCJzZWxlY3RlZCI6IjFlNjAxYjFhYmY0YzdkYTM3NTYwY2Q5NmU2YzE4MzQ2Mzk3M2ZhNjc0MmU5ZDAyMTdjNGY2ZjIzNTJhOGI0Y2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBjMjAyZTk5NDcwMzQ2ZjM5NGFiMzMzODgyNGVjYTEwZjA3YjhjYzg4YmNiZTM3NGRlMjBkYTVkOGUxOTllNzkiLCJzZWxlY3RlZCI6IjBjMjAyZTk5NDcwMzQ2ZjM5NGFiMzMzODgyNGVjYTEwZjA3YjhjYzg4YmNiZTM3NGRlMjBkYTVkOGUxOTllNzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZXRlY3RTb3VyY2VSb290c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5NjZmZmE3ZmU4MTEwMzAwOTZiNmE5NTUwZGZiZThiOTk4YjM1NTk2NWI2MjZlYzNhNzFmYjM1YzhjMjQ0NDM0Iiwic2VsZWN0ZWQiOiI5NjZmZmE3ZmU4MTEwMzAwOTZiNmE5NTUwZGZiZThiOTk4YjM1NTk2NWI2MjZlYzNhNzFmYjM1YzhjMjQ0NDM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRldGVjdFNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhM2VkOGQzYjkwNjQ3NmZlNzNmNWQyZGJmMGNlYzIyOWE5ZjE1MWQyZTAxY2QxZDZmOWE3NjI5MmE5OWM5ZWEwIiwic2VsZWN0ZWQiOiJhM2VkOGQzYjkwNjQ3NmZlNzNmNWQyZGJmMGNlYzIyOWE5ZjE1MWQyZTAxY2QxZDZmOWE3NjI5MmE5OWM5ZWEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGV0ZWN0U291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDg3MTg2MTAxNjIwYTE1OTBjOTQ2OTRjZmNkYTE1ODRiNzI1YTc5YWE0NTJhNzdhMzg1OTU0NTU2ZmUwM2I3ZiIsInNlbGVjdGVkIjoiZDg3MTg2MTAxNjIwYTE1OTBjOTQ2OTRjZmNkYTE1ODRiNzI1YTc5YWE0NTJhNzdhMzg1OTU0NTU2ZmUwM2I3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmYzgzYjIwZTAwYjMyMTllYmQzMjQ0ZjJlYjRkMmM3YzY2YWNkMjgzZjVhZDJiNjYxYmEyNjY5NWUyOTgzOTM3Iiwic2VsZWN0ZWQiOiJmYzgzYjIwZTAwYjMyMTllYmQzMjQ0ZjJlYjRkMmM3YzY2YWNkMjgzZjVhZDJiNjYxYmEyNjY5NWUyOTgzOTM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTEzMGYwOWVjZWQzMWNiNDY3ZWY0ZGI0MTAwZTZjNmY4YTQ5YTZhYTI3ZjMxYzIyZGIzNjA2OWNmZDNlNjU3OCIsInNlbGVjdGVkIjoiYTEzMGYwOWVjZWQzMWNiNDY3ZWY0ZGI0MTAwZTZjNmY4YTQ5YTZhYTI3ZjMxYzIyZGIzNjA2OWNmZDNlNjU3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjZjM5M2E1ZDc5MDAyMWNjNjk4OTcwYjZiYmVlODI5M2VjNzQxZTdiYWJiZDFlNGQ5OGEyMzZiOGYxY2FiMTZmIiwic2VsZWN0ZWQiOiJjZjM5M2E1ZDc5MDAyMWNjNjk4OTcwYjZiYmVlODI5M2VjNzQxZTdiYWJiZDFlNGQ5OGEyMzZiOGYxY2FiMTZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImZmZTYxOTY2MWJlMzg3ZjE3OTM5ZWNjZWQ3NmY5YjE2ODI1YjI0OWU4NzJlOWUyMGQ1NzYzNTM1ODk1MDE5ZDEiLCJzZWxlY3RlZCI6ImZmZTYxOTY2MWJlMzg3ZjE3OTM5ZWNjZWQ3NmY5YjE2ODI1YjI0OWU4NzJlOWUyMGQ1NzYzNTM1ODk1MDE5ZDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjU1OWUzZTYzODU5ZThiMDZjOTZjNzUwNzIyOGIwMjAxNjExZTRmMDMzODI4ODFlMDFhOGNiOTBjMWI1MmNkNiIsInNlbGVjdGVkIjoiZjU1OWUzZTYzODU5ZThiMDZjOTZjNzUwNzIyOGIwMjAxNjExZTRmMDMzODI4ODFlMDFhOGNiOTBjMWI1MmNkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2Q5ZjY3OGQwNzVmNWE2NTg1YTNhYjBmYmZiNjk3MjcwM2I0NDIwNmFkMDVmYzFlNDMxODZiOTQ0MzgyYzc5NyIsInNlbGVjdGVkIjoiN2Q5ZjY3OGQwNzVmNWE2NTg1YTNhYjBmYmZiNjk3MjcwM2I0NDIwNmFkMDVmYzFlNDMxODZiOTQ0MzgyYzc5NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVTb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjYTYzMzYzMGMwMTJiZmRiNzEyOWYwN2NlZjFiYzVlNmNhYmJmODZiZmRkZGUxZmYyNzNiM2E5MDNmMmM5YjhjIiwic2VsZWN0ZWQiOiJjYTYzMzYzMGMwMTJiZmRiNzEyOWYwN2NlZjFiYzVlNmNhYmJmODZiZmRkZGUxZmYyNzNiM2E5MDNmMmM5YjhjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOWEyNzI0YTYzNmRkOTY1MTFiMjM3MjE0OGMzNjhmYmIwNGE3NWNiNmU2NjU2YTg3ZDUwMzc1YjJjOTRmZTUxMiIsInNlbGVjdGVkIjoiOWEyNzI0YTYzNmRkOTY1MTFiMjM3MjE0OGMzNjhmYmIwNGE3NWNiNmU2NjU2YTg3ZDUwMzc1YjJjOTRmZTUxMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzFiZTA5MmE0YWQ3MDRlMWI2OGE0ZDgzMDZjNDgwNTMwZWQ1MjFmZTJiNzgwYjRiNWQ1MjM3OTI2NTQzNGY3NyIsInNlbGVjdGVkIjoiYzFiZTA5MmE0YWQ3MDRlMWI2OGE0ZDgzMDZjNDgwNTMwZWQ1MjFmZTJiNzgwYjRiNWQ1MjM3OTI2NTQzNGY3NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsInNlbGVjdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDRkZDJmNzMzYTgzMGU2MGU4ZjliZjUwOGEzNzk3NzRjMTExYTY4NWI5NmNiMzlhYzRhNTFmMGRiMzk4MDVjOCIsInNlbGVjdGVkIjoiMDRkZDJmNzMzYTgzMGU2MGU4ZjliZjUwOGEzNzk3NzRjMTExYTY4NWI5NmNiMzlhYzRhNTFmMGRiMzk4MDVjOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDU3NGVjODNjZTIyZGYxNDJkMTRjNDE1MDNhODI0NzMxNWVmMTM3Njg5MzA2OGQxYmFmNDg1YjU0N2ExYzk4NiIsInNlbGVjdGVkIjoiZDU3NGVjODNjZTIyZGYxNDJkMTRjNDE1MDNhODI0NzMxNWVmMTM3Njg5MzA2OGQxYmFmNDg1YjU0N2ExYzk4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc2NhblNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImU3MDczMzE1NmIyZTcyZWUyMTgwNzljMzViOTJiODExYTk3MGZlYjQ4MjU2ZWY0MTZkYjM0NWQ3NDM1NWJmNTAiLCJzZWxlY3RlZCI6ImU3MDczMzE1NmIyZTcyZWUyMTgwNzljMzViOTJiODExYTk3MGZlYjQ4MjU2ZWY0MTZkYjM0NWQ3NDM1NWJmNTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzY2FuU291cmNlUm9vdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNjYW5Tb3VyY2VSb290c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjUyMDExN2VkZDUyYzhiMDk0YmFiNzhkOWNmZmM3YTFhMDRmMzJhOWRlNGJlNDY5YzUyZGI0ZTUwNmY2ZjAzYTgiLCJzZWxlY3RlZCI6IjUyMDExN2VkZDUyYzhiMDk0YmFiNzhkOWNmZmM3YTFhMDRmMzJhOWRlNGJlNDY5YzUyZGI0ZTUwNmY2ZjAzYTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwNzRkODdiNGYzY2FmMmRkMzJiMTMwYzZhNjk3YTJkYWEyNjU5YjcwZDJjNDY2NDdhMWM1ZmVlZTg5MzdjOTQzIiwic2VsZWN0ZWQiOiIwNzRkODdiNGYzY2FmMmRkMzJiMTMwYzZhNjk3YTJkYWEyNjU5YjcwZDJjNDY2NDdhMWM1ZmVlZTg5MzdjOTQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMTRiYmJkZTNmMjRiZjg3ZDczNDFmMjMxNDZjNjBjNzgwOWVmZjEzNDBiNmQ4MmM2Y2VhZTA2YmRhOWE0MDg4Iiwic2VsZWN0ZWQiOiJiMTRiYmJkZTNmMjRiZjg3ZDczNDFmMjMxNDZjNjBjNzgwOWVmZjEzNDBiNmQ4MmM2Y2VhZTA2YmRhOWE0MDg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMDdkNDAzOTlkNGQ0YTBlODViMzRmODA5YzJkMmI1NGFkOTgyOTEwNWZmYzdhY2ZiYWQ1MjkwYTMyMGViMzI5Iiwic2VsZWN0ZWQiOiJmMDdkNDAzOTlkNGQ0YTBlODViMzRmODA5YzJkMmI1NGFkOTgyOTEwNWZmYzdhY2ZiYWQ1MjkwYTMyMGViMzI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlU291cmNlUm9vdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjUzNDEzYmI1MjYxMjgyY2QyYTRlZDA2ZWUzNTVlNGQ3MGRlNmUxZDMzNzI0NjFhYjFhMzMwZjg4OTZkYTE4YSIsInNlbGVjdGVkIjoiMjUzNDEzYmI1MjYxMjgyY2QyYTRlZDA2ZWUzNTVlNGQ3MGRlNmUxZDMzNzI0NjFhYjFhMzMwZjg4OTZkYTE4YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVTb3VyY2VSb290c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZVNvdXJjZVJvb3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
