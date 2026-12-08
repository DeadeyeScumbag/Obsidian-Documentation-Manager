---
fileName: "[config.ts](vscode://file/storage/Projects/Obsidian%20Documentation%\
  20Manager/src/config/config.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[doc-props-config.test](tests/doc-props-config.test.md)"
  - "[markdown-table-style.test](tests/markdown-table-style.test.md)"
  - "[source-extension-detection.test](tests/source-extension-detection.test.md)"
  - "[source-extension-watcher.test](tests/source-extension-watcher.test.md)"
  - "[startup-sync-lifecycle.test](tests/startup-sync-lifecycle.test.md)"
  - "[typed-doc-properties.test](tests/typed-doc-properties.test.md)"
  - "[workspace-folder.test](tests/workspace-folder.test.md)"
  - "[docSync](src/commands/docSync.md)"
  - "[obsidianLinkRepair](src/commands/obsidianLinkRepair.md)"
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[startupSync](src/commands/startupSync.md)"
  - "[constants](src/config/constants.md)"
  - "[helpers](src/editorFeatures/helpers.md)"
  - "[providers](src/editorFeatures/providers.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
  - "[documentActions](src/views/documentActions.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[checks](src/fileSync/errorHandling/checks.md)"
  - "[handlers](src/fileSync/errorHandling/handlers.md)"
  - "[dependencies](src/fileSync/fileParsing/dependencies.md)"
  - "[tags](src/fileSync/fileParsing/tags.md)"
  - "[crud](src/fileSync/fileSystem/crud.md)"
  - "[resolution](src/fileSync/fileSystem/resolution.md)"
  - "[validation](src/fileSync/fileSystem/validation.md)"
  - "[changeTracking](src/fileSync/fileWatchers/changeTracking.md)"
  - "[docWatcher](src/fileSync/fileWatchers/docWatcher.md)"
  - "[fileTracking](src/fileSync/fileWatchers/fileTracking.md)"
  - "[srcWatcher](src/fileSync/fileWatchers/srcWatcher.md)"
  - "[validation](src/fileSync/fileWatchers/validation.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[obsidianLinkUpdates](src/fileSync/markdown/obsidianLinkUpdates.md)"
  - "[rootIndex](src/fileSync/markdown/rootIndex.md)"
  - "[validation](src/fileSync/markdown/validation.md)"
  - "[mutations](src/fileSync/paths/mutations.md)"
  - "[validation](src/fileSync/paths/validation.md)"
  - "[cleanup](src/fileSync/scheduling/cleanup.md)"
  - "[locking](src/fileSync/scheduling/locking.md)"
  - "[queue](src/fileSync/scheduling/queue.md)"
  - "[validation](src/fileSync/scheduling/validation.md)"
  - "[componentInference](src/fileSync/tsParsing/componentInference.md)"
  - "[files](src/fileSync/tsParsing/files.md)"
  - "[docProps](src/fileSync/markdown/blocks/docProps.md)"
  - "[propTables](src/fileSync/markdown/blocks/propTables.md)"
  - "[tables](src/fileSync/markdown/blocks/tables.md)"
  - "[checkbox](src/fileSync/markdown/primitives/checkbox.md)"
  - "[links](src/fileSync/markdown/primitives/links.md)"
---
# getActiveWorkspaceFolder
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.WorkspaceFolder | undefined
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getActiveWorkspaceFolder(resource);
```
<!-- /id:example -->


# requireActiveWorkspaceFolder
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.WorkspaceFolder
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
requireActiveWorkspaceFolder(errorMessage, resource);
```
<!-- /id:example -->


# getWorkspaceConfigurationTarget
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->

<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.ConfigurationTarget
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getWorkspaceConfigurationTarget();
```
<!-- /id:example -->


# getSignedInAccountName
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->

<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getSignedInAccountName();
```
<!-- /id:example -->


# getWatcherConfig
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: WatcherConfig
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getWatcherConfig(resource);
```
<!-- /id:example -->


# detectSourceConfiguration
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;DetectedSourceConfiguration&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
detectSourceConfiguration(resource);
```
<!-- /id:example -->


# persistDetectedSourceExtensions
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
persistDetectedSourceExtensions(extensions, resource);
```
<!-- /id:example -->


# detectSourceRoots
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
detectSourceRoots(resource);
```
<!-- /id:example -->


# initializeSourceRoots
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
initializeSourceRoots(resource);
```
<!-- /id:example -->


# rescanSourceRoots
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
rescanSourceRoots(resource);
```
<!-- /id:example -->


# updateSourceRoots
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
## Props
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
<td style="vertical-align: middle;"></td>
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
<td style="vertical-align: middle;"></td>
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
updateSourceRoots(roots, resource);
```
<!-- /id:example -->

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoyLCJ0aXRsZSI6IkJlaGF2aW9yIGNvbnRyYWN0Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZGFjNDgzODJjMGNhMjhlMWExNjVjZjU5MzE0MjdhZmYzMGZlYTIzODllNzIzNTJhMDJhNjNiNDFhZjA0NzIyMiIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjIsInRpdGxlIjoiRXhhbXBsZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImVmNDI5ODFmYjk2NDIzYjJmNWNjZGI5NzFkNzU5ZmU3NjI5NDYzYTk2NmNhYmUzYzM4Mzk2MGFmNDZlMTgzNjgiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMi4gQmVoYXZpb3IgYW5kIHJlbGlhYmlsaXR5Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZTdjNGI1NTA5MzVlZDM0NTRlYmQ5ZGM2OWMwODJlZWYwMjA0YjkyODU3ODE1Yjc4MWRkMDFjNmJiNWM1NTQ5MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjMuIEludGVncmF0aW9uIGFuZCBwZXJmb3JtYW5jZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImQ1M2E5OWE3MGVhNTE3MDE0NWI4MTI0NGJkZjUxNTc5MzQxMGRhMDIwYjUyNDJlMGYzMTY2YmM2NWUzMWI5MTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiI0LiBUZXN0aW5nIGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiNDg0YjQyZTFiNTkzYzYwMmNhNTAyODQyOGNjMGEyM2U1MGUyODY4ZDU3ZTcxMDdjYmE2YTdkNGNiMWZiZDYyMCIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Behavior contract

---

- **Purpose:** [Responsibility and intended callers]
- **Inputs and outputs:** [Accepted values, defaults, and return values]
- **Side effects:** [State changes, I/O, or none]
- **Failure behavior:** [Errors, recovery, and caller responsibilities]
- **Environment:** [Supported runtime and required setup]

## Example

---

[Add a representative usage example.]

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
