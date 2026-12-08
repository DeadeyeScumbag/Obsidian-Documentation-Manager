---
fileName: "[mutations.ts](vscode://file/storage/Projects/Obsidian%20Documentati\
  on%20Manager/src/fileSync/paths/mutations.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[docSync](src/commands/docSync.md)"
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[config](src/config/config.md)"
  - "[constants](src/config/constants.md)"
  - "[helpers](src/editorFeatures/helpers.md)"
  - "[providers](src/editorFeatures/providers.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
  - "[documentActions](src/views/documentActions.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[dependencies](src/fileSync/fileParsing/dependencies.md)"
  - "[meta](src/fileSync/fileParsing/meta.md)"
  - "[tags](src/fileSync/fileParsing/tags.md)"
  - "[backups](src/fileSync/fileSystem/backups.md)"
  - "[crud](src/fileSync/fileSystem/crud.md)"
  - "[resolution](src/fileSync/fileSystem/resolution.md)"
  - "[validation](src/fileSync/fileSystem/validation.md)"
  - "[docWatcher](src/fileSync/fileWatchers/docWatcher.md)"
  - "[fileTracking](src/fileSync/fileWatchers/fileTracking.md)"
  - "[srcWatcher](src/fileSync/fileWatchers/srcWatcher.md)"
  - "[validation](src/fileSync/fileWatchers/validation.md)"
  - "[validation](src/fileSync/indexing/validation.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[rootIndex](src/fileSync/markdown/rootIndex.md)"
  - "[validation](src/fileSync/markdown/validation.md)"
  - "[resolution](src/fileSync/paths/resolution.md)"
  - "[cleanup](src/fileSync/scheduling/cleanup.md)"
  - "[locking](src/fileSync/scheduling/locking.md)"
  - "[queue](src/fileSync/scheduling/queue.md)"
  - "[validation](src/fileSync/scheduling/validation.md)"
  - "[files](src/fileSync/tsParsing/files.md)"
  - "[docProps](src/fileSync/markdown/blocks/docProps.md)"
  - "[links](src/fileSync/markdown/primitives/links.md)"
---
# getDocRelativePath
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getDocRelativePath(sourcePath);
```
<!-- /id:example -->


# toRelPath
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
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
toRelPath(targetPath);
```
<!-- /id:example -->


# normalizePath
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
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
normalizePath(root, target);
```
<!-- /id:example -->


# normalizeExtension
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
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
normalizeExtension(value);
```
<!-- /id:example -->


# toPosixPath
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
toPosixPath(filePath);
```
<!-- /id:example -->


# repExt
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.newExt -->
<tr>
<!-- id:propsTable.newExt.name -->
<td style="vertical-align: middle;"><code>newExt</code></td>
<!-- /id:propsTable.newExt.name -->
<!-- id:propsTable.newExt.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.newExt.type -->
<!-- id:propsTable.newExt.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.newExt.req -->
<!-- id:propsTable.newExt.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.newExt.default -->
<!-- id:propsTable.newExt.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.newExt.desciption -->
</tr>
<!-- /id:propsTable.newExt -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
repExt(filePath, newExt);
```
<!-- /id:example -->


# extractExt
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: SupportedExtension
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
extractExt(filePath);
```
<!-- /id:example -->


# getBaseName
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.suffix -->
<tr>
<!-- id:propsTable.suffix.name -->
<td style="vertical-align: middle;"><code>suffix</code></td>
<!-- /id:propsTable.suffix.name -->
<!-- id:propsTable.suffix.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.suffix.type -->
<!-- id:propsTable.suffix.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.suffix.req -->
<!-- id:propsTable.suffix.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.suffix.default -->
<!-- id:propsTable.suffix.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.suffix.desciption -->
</tr>
<!-- /id:propsTable.suffix -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getBaseName(filePath, suffix);
```
<!-- /id:example -->


# getRelPath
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
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getRelPath(root, filePath);
```
<!-- /id:example -->


# getDirName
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getDirName(target);
```
<!-- /id:example -->


# getExt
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
<!-- id:propsTable.fileName -->
<tr>
<!-- id:propsTable.fileName.name -->
<td style="vertical-align: middle;"><code>fileName</code></td>
<!-- /id:propsTable.fileName.name -->
<!-- id:propsTable.fileName.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fileName.type -->
<!-- id:propsTable.fileName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fileName.req -->
<!-- id:propsTable.fileName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fileName.default -->
<!-- id:propsTable.fileName.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.fileName.desciption -->
</tr>
<!-- /id:propsTable.fileName -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getExt(fileName);
```
<!-- /id:example -->


# getAbsPath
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
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getAbsPath(...targets);
```
<!-- /id:example -->


# joinPath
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
<!-- id:propsTable.targets -->
<tr>
<!-- id:propsTable.targets.name -->
<td style="vertical-align: middle;"><code>targets</code></td>
<!-- /id:propsTable.targets.name -->
<!-- id:propsTable.targets.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.targets.type -->
<!-- id:propsTable.targets.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.targets.req -->
<!-- id:propsTable.targets.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targets.default -->
<!-- id:propsTable.targets.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.targets.desciption -->
</tr>
<!-- /id:propsTable.targets -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
joinPath(...targets);
```
<!-- /id:example -->


# normalizeExtensions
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
<!-- id:propsTable.values -->
<tr>
<!-- id:propsTable.values.name -->
<td style="vertical-align: middle;"><code>values</code></td>
<!-- /id:propsTable.values.name -->
<!-- id:propsTable.values.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.values.type -->
<!-- id:propsTable.values.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.values.req -->
<!-- id:propsTable.values.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.values.default -->
<!-- id:propsTable.values.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.values.desciption -->
</tr>
<!-- /id:propsTable.values -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
normalizeExtensions(values);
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
