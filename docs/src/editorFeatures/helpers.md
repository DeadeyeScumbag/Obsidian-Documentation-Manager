---
fileName: "[helpers.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/editorFeatures/helpers.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[taskChanges](src/views/taskChanges.md)"
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
  - "[CompletionSummary](src/views/components/display/CompletionSummary.md)"
  - "[CompletionTaskList](src/views/components/display/CompletionTaskList.md)"
---
# getPairedMarkdownPath
---
<!-- id:functionDescription -->
Maps a file-backed source document to its paired Markdown path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:de68cc13ee642505b8ed3f38f8e5a3130d0f7e8736351ff17478671ff759d93d -->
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
<!-- id:propsTable.document -->
<tr>
<!-- id:propsTable.document.name -->
<td style="vertical-align: middle;"><code>document</code></td>
<!-- /id:propsTable.document.name -->
<!-- id:propsTable.document.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.TextDocument</code></td>
<!-- /id:propsTable.document.type -->
<!-- id:propsTable.document.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.document.req -->
<!-- id:propsTable.document.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.document.default -->
<!-- id:propsTable.document.desciption -->
<td style="vertical-align: middle;">The source document.</td>
<!-- /id:propsTable.document.desciption -->
</tr>
<!-- /id:propsTable.document -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The paired Markdown path, or undefined if the document is outside the project.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:75f0fa9abdf504264d73e3d1c78e009acd34bbdce49bb9c30f1beb9bd4af13ab -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// document: vscode.TextDocument (required) - The source document.
const result = getPairedMarkdownPath(document);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:991e54332bd74a1ef3229d03de81f520265b92d88fdfb7450b67f3fd30fea668 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getRelPath`, `relativePath.startsWith`, `isAbsolute`, `joinPath`, `repExt`, `getDocRelativePath`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e94ed807c1b8b5f6d2afe21d4636d7f1e1cd5015343e2f71a621e72d284c05f5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`, `../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:88d2f4bdb998a76e2720e7b09118460be5f11fbcc92fcf06115c5413607f5a6d -->


---
<br>
<br>


# readCompletionStats
---
<!-- id:functionDescription -->
Reads task completion statistics from a Markdown file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c70fe43463a18e363483c50e4f0cabdfaadc47ed07642bec9f0ddd3dfc93cd31 -->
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
<!-- id:propsTable.markdownPath -->
<tr>
<!-- id:propsTable.markdownPath.name -->
<td style="vertical-align: middle;"><code>markdownPath</code></td>
<!-- /id:propsTable.markdownPath.name -->
<!-- id:propsTable.markdownPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdownPath.type -->
<!-- id:propsTable.markdownPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdownPath.req -->
<!-- id:propsTable.markdownPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdownPath.default -->
<!-- id:propsTable.markdownPath.desciption -->
<td style="vertical-align: middle;">The Markdown file path.</td>
<!-- /id:propsTable.markdownPath.desciption -->
</tr>
<!-- /id:propsTable.markdownPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;{ checked: number; total: number; percent: number; } | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The completion statistics, or undefined if the file is missing.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:3ded9c2c92815dd1e09713b4effc3024563b368b8dcd98607f06fea2354c3d2b -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// markdownPath: string (required) - The Markdown file path.
const result = await readCompletionStats(markdownPath);
// result: { checked: number; total: number; percent: number; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:19c779e6e99866a36740a3af20a60c9c0253c92ad4e366ba3efe26fd49d8ead3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readFile`, `countCompletionStats`, `isMissingFileError`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:93e51380130bee49c6d2c7f283653ad60283f366970f0311fbc27712a586ae9e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/fileSystem`, `../fileSync/errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:da4fd6f78d0e37f77214f318287cc90980f2b69de4c151d229997ceb809b76cb -->


---
<br>
<br>


# countCompletionStats
---
<!-- id:functionDescription -->
Counts checked and total task checkboxes in Markdown.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3c67c81e6a1c44a3f7b12585fcdee76151eeab2f571e9dee6d2e7bf43a237e4d -->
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content to inspect.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { checked: number; total: number; percent: number; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The checked count, total count, and rounded completion percentage.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0f3f02666789023beaa8ad2715c566a3b09813f1c28745b6a3c88f26f442837c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// markdown: string (required) - The Markdown content to inspect.
const result = countCompletionStats(markdown);
// result: { checked: number; total: number; percent: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:e337f9187361d9e85d7846c1416dcf0ac56a7ccf38afea9aff0c707ed3fd560b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.split`, `TASK_CHECKBOX_REGEX.exec`, `match[1].toLowerCase`, `Math.round`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5b35e08b9f39fe764a4ab6e206e7320f2923431bef7509792b3badb61d97c283 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:797dd04972698d7eef01011aae0cfa039d0066f3912ce869118e1a3af1a5ac3d -->


---
<br>
<br>


# getCompletionTasks
---
<!-- id:functionDescription -->
Extracts task checkboxes and their surrounding heading hierarchy.
<!-- /id:functionDescription -->
<!-- odm:description-hash:76c8819db60139d34e30b4d7a8176ef6141df57726ae3eeb4b2a1f1d58456080 -->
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
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content to inspect.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: CompletionTask[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The task entries with source lines and heading context.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:67e259a4237177b6b968e63010bccea2cd90d8b9b1a1b05f04c93288b3f6ef56 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// markdown: string (required) - The Markdown content to inspect.
const result = getCompletionTasks(markdown);
// result: CompletionTask[]
```
<!-- /id:example -->
<!-- odm:example-hash:70c90c7fc386f945d206dfdc8fed2555277c079741b4decce57f1528ad6ae03f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `markdown.split`, `lines[0]?.trim`, `lines.some`, `lines.entries`, `/^(?:---|\.\.\.)\s*$/.test`, ``/^ {0,3}(`{3,}|~{3,})(.*)$/.exec``, `source.trimStart().startsWith`, `source.trimStart`, `source.includes`, `marker[2].trim`, `/^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec`, `/^ {0,3}(=+|-+)\s*$/.exec`, `addHeading`, `(heading[2] ?? "").replace(/[ \t]+#+[ \t]*$/, "").trim`, `(heading[2] ?? "").replace`, `lines[line - 1].trim`, ``/^ {0,3}(?:#{1,6}(?:[ \t]|$)|[-*+][ \t]|`{3,}|~{3,}|[-*_]{3,}[ \t]*$)/.test``, `TASK_CHECKBOX_REGEX.exec`, `tasks.push`, `source.slice`, `match[1].toLowerCase`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:56cb29a26b0fa5e07829212542cfb4cd8ffdc4a101df583b20d8750dfe5e3148 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:797dd04972698d7eef01011aae0cfa039d0066f3912ce869118e1a3af1a5ac3d -->


---
<br>
<br>


# getDocumentationRootForSourceFile
---
<!-- id:functionDescription -->
Finds the documentation root corresponding to a source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:afb3772dc513ec2944642143f964009bee24032db060bdaab8778f3d456e880b -->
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
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The documentation root, or undefined if no source root matches.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b11e9a734926e2f1f39460264692a9afe3d6c951ef2023bd6b76185a44895ade -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourcePath: string (required) - The source file path.
const result = getDocumentationRootForSourceFile(sourcePath);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:dda5663cb407add41293e0fa50b85ed8b803d9069deeaa28889740b2d63d1459 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[...srcRoots]
    .filter((root) => isInsideRoot(root, sourcePath))
    .sort`, `[...srcRoots]
    .filter`, `joinPath`, `getDocRelativePath`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b787805f38cb3e960cd52721ff066b75d588c72539ddda1629491c1219d05fcd -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:65b3a69bc0ce124b4f232070255386b19599ecd778df94ffc2f8038003a9dd3b -->


---
<br>
<br>


# refreshHeaderCodeLenses
---
<!-- id:functionDescription -->
Notifies listeners that header CodeLenses should be refreshed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5b74a04383d71ed28d221555bc4cfb099b05d19fe46b192ef5da3e2be2c9eebd -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
refreshHeaderCodeLenses();
```
<!-- /id:example -->
<!-- odm:example-hash:12d37e35b0e2c264ced78cbc63c28c477543e4372d5a44c0814b5199db3c8bfa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `codeLensChangeEmitter.fire`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:47d2f2a3a2d92302d04201b4ff5112ca0d0ce567269a1e4efc8dfb97314609f0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:797dd04972698d7eef01011aae0cfa039d0066f3912ce869118e1a3af1a5ac3d -->


---
<br>
<br>


# RootCompletionCache.load
---
<!-- id:functionDescription -->
Scans the root and replaces cached completion statistics.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b25b0e70511ecf03f399f9f68a02b9151b5eb34a97329b14479abc48bac2e83b -->

<!-- id:returns -->
### Returns: Promise&lt;{ checked: number; total: number; percent: number; }&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The aggregate completion statistics.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c33b24af6c705ac8a037cfbee262e36f79662bf8b4398aca4276ec7b5cf61051 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace `instance` with an existing class instance.
const result = await instance.load();
// result: { checked: number; total: number; percent: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:e2c4e5a1bbe8e5839f6b02e2bad1c47a7d917f84695f1a289c90ef95c52965cd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `directories.pop`, `fs.readdir`, `joinPath`, `isInsideRoot`, `entry.isDirectory`, `directories.push`, `entry.isFile`, `entry.name.toLowerCase().endsWith`, `entry.name.toLowerCase`, `readCompletionStats`, `entries.set`, `this.summary`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8b0f39cdb5797f30fae6e0a7119906ccde9551e13175074518ebc7c0dc02f193 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`, `../fileSync/paths`, `../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b5bb77a381752dc462a177934cb645e7979a68b70374431df40c1f8be6f5d4db -->


---
<br>
<br>


# RootCompletionCache.refresh
---
<!-- id:functionDescription -->
Refreshes cached statistics after a file or directory changes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fd1fcf3778efa44252a1cfbcc6c62a9323263739339ae16a0f47f0e16f7193e3 -->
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
<td style="vertical-align: middle;">The changed path.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;{ checked: number; total: number; percent: number; }&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The updated aggregate completion statistics.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:02276332a22089b0b563b1f3448fccc7c7db9a357f7faedfeb6ceea5df4883c0 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// target: string (required) - The changed path.
// Replace `instance` with an existing class instance.
const result = await instance.refresh(target);
// result: { checked: number; total: number; percent: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:daeca5fe3f47b71b887538a7d675747e53fa79c4edbab7991bf0414ddb8e0b45 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isInsideRoot`, `this.summary`, `this.load`, `getDirName`, `(await fs.lstat(parent)).isDirectory`, `fs.lstat`, `isMissingFileError`, `stat.isDirectory`, `this.entries.keys`, `this.entries.delete`, `stat.isFile`, `target.toLowerCase().endsWith`, `target.toLowerCase`, `readCompletionStats`, `this.entries.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d611d150282f7f7e7f975aee279cdfafcb4fabf32b9424e1949dfbf5a30f45ed -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`, `../config`, `node:fs/promises`, `../fileSync/errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:cd07bba15803bdf87e1fa8847d665c7e49f3753e8e1a5c58ba5945b1cba4fe12 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- odm:excluded-functions:W1sicmVhZFJvb3RDb21wbGV0aW9uU3RhdHMiLCIjIHJlYWRSb290Q29tcGxldGlvblN0YXRzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlYWRzIGFnZ3JlZ2F0ZSB0YXNrIGNvbXBsZXRpb24gc3RhdGlzdGljcyBmb3IgYSBkb2N1bWVudGF0aW9uIHJvb3QuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5yb290PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBkb2N1bWVudGF0aW9uIHJvb3QgdG8gc2Nhbi48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yb290LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yb290IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O3sgY2hlY2tlZDogbnVtYmVyOyB0b3RhbDogbnVtYmVyOyBwZXJjZW50OiBudW1iZXI7IH0mZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGFnZ3JlZ2F0ZSBjb21wbGV0aW9uIHN0YXRpc3RpY3MuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczpjMzNiMjRhZjZjNzA1YWM4YTAzN2NmYmVlMjYyZTM2Zjc5NjYyYmY4YjQzOThhY2E0Mjc2ZWM3YjVjZjYxMDUxIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbi8vIHJvb3Q6IHN0cmluZyAocmVxdWlyZWQpIC0gVGhlIGRvY3VtZW50YXRpb24gcm9vdCB0byBzY2FuLlxuY29uc3QgcmVzdWx0ID0gYXdhaXQgcmVhZFJvb3RDb21wbGV0aW9uU3RhdHMocm9vdCk7XG4vLyByZXN1bHQ6IHsgY2hlY2tlZDogbnVtYmVyOyB0b3RhbDogbnVtYmVyOyBwZXJjZW50OiBudW1iZXI7IH1cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo4MzY5Y2U5Yzk4ODJkYmNhMDYyYWJmZmNlMzNiOWRmMTU4NzM1ODBhYTA2ZjQ4NmY0NjFiN2IzOWI5OGZmMDkxIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgbmV3IFJvb3RDb21wbGV0aW9uQ2FjaGUocm9vdCkubG9hZGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjg5ZDJhYTQyMTFjNmI5NzNjZjc1NmIxZGE0NTg2MmY2NGYzODdhNjViODg2YzZmMjlhOTU2ZjczOWRjOTEzMjUgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzYTQ3MmU3OTBlNGIxOTMyMmNlMTczOWJmY2U1NTYwMTM2ZjZjYjEyZGY0NTRiNmFjNTVhY2E4NDAwYjg3Yjk3Iiwic2VsZWN0ZWQiOiIzYTQ3MmU3OTBlNGIxOTMyMmNlMTczOWJmY2U1NTYwMTM2ZjZjYjEyZGY0NTRiNmFjNTVhY2E4NDAwYjg3Yjk3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJzZWxlY3RlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmODhiMGEzZGZmNzZkYjg2NzJmMmYwNjU5MGY4NzNkNmI2YmIyMThlMWZjYmNkYWNmODM4ZWY1N2JhODQxOWNkIiwic2VsZWN0ZWQiOiJmODhiMGEzZGZmNzZkYjg2NzJmMmYwNjU5MGY4NzNkNmI2YmIyMThlMWZjYmNkYWNmODM4ZWY1N2JhODQxOWNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsInNlbGVjdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5OTFlNTQzMzJiZDc0YTFlZjMyMjlkMDNkZTgxZjUyMDI2NWI5MmQ4OGZkZmI3NDUwYjY3ZjNmZDMwZmVhNjY4Iiwic2VsZWN0ZWQiOiI5OTFlNTQzMzJiZDc0YTFlZjMyMjlkMDNkZTgxZjUyMDI2NWI5MmQ4OGZkZmI3NDUwYjY3ZjNmZDMwZmVhNjY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1Iiwic2VsZWN0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsInNlbGVjdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGYxN2M0Y2IzODQwYTA0Njk3MTY1NWZkNWY0NDRhNmI0MGNmNmYyMDUwNDBlYzk5OGEzNjdhZDk5N2RjZTM4OCIsInNlbGVjdGVkIjoiOGYxN2M0Y2IzODQwYTA0Njk3MTY1NWZkNWY0NDRhNmI0MGNmNmYyMDUwNDBlYzk5OGEzNjdhZDk5N2RjZTM4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzcwZmU0MzQ2M2ExOGUzNjM0ODNjNTBlNGYwY2FiZGZhYWRjNDdlZDA3NjQyYmVjOWYwZGRkM2RmYzkzY2QzMSIsInNlbGVjdGVkIjoiYzcwZmU0MzQ2M2ExOGUzNjM0ODNjNTBlNGYwY2FiZGZhYWRjNDdlZDA3NjQyYmVjOWYwZGRkM2RmYzkzY2QzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYTc5MmY2OGQxNDQ1YTM1MmJlMWM1NDhhNWM4OThjZTA2ODg5NDgxY2M4MDc0ZjRlMDQzNGU2OWFjZTNhOTBlIiwic2VsZWN0ZWQiOiIwYTc5MmY2OGQxNDQ1YTM1MmJlMWM1NDhhNWM4OThjZTA2ODg5NDgxY2M4MDc0ZjRlMDQzNGU2OWFjZTNhOTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNDkxMGFiZjgxNjg0MDUzM2YwMjM3M2RkNjZmNTlhY2IyNTc1ZDY4MDBjNTFjMWY4NTAxZGI5YjZmZTc0OTZlYiIsInNlbGVjdGVkIjoiNDkxMGFiZjgxNjg0MDUzM2YwMjM3M2RkNjZmNTlhY2IyNTc1ZDY4MDBjNTFjMWY4NTAxZGI5YjZmZTc0OTZlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNkZWQ5YzJjOTI4MTVkZDFlMDk3MTNiNGVmZmMzMDI0NTYzYjM2OGI4ZGNkOTg2MDdmMDZmZWEyMzU0YzNkMmIiLCJzZWxlY3RlZCI6IjNkZWQ5YzJjOTI4MTVkZDFlMDk3MTNiNGVmZmMzMDI0NTYzYjM2OGI4ZGNkOTg2MDdmMDZmZWEyMzU0YzNkMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxOWM3NzllNmU5OTg2NmEzNjc0MGEzYWYyMGE2MGM5YzAyNTNjOTJhZDRlMzY2YmEzZWZlMjZmZDQ5ZDhlYWQzIiwic2VsZWN0ZWQiOiIxOWM3NzllNmU5OTg2NmEzNjc0MGEzYWYyMGE2MGM5YzAyNTNjOTJhZDRlMzY2YmEzZWZlMjZmZDQ5ZDhlYWQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkzZTUxMzgwMTMwYmVlNDljNmQyYzdmMjgzNjUzYWQ2MDI4M2YzNjY5NzBmMDMxMWZiYzI3NzEyYTU4NmFlOWUiLCJzZWxlY3RlZCI6IjkzZTUxMzgwMTMwYmVlNDljNmQyYzdmMjgzNjUzYWQ2MDI4M2YzNjY5NzBmMDMxMWZiYzI3NzEyYTU4NmFlOWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZGE0ZmQ2Zjc4ZDBlMzdmNzcyMTRmMzE4Mjg3Y2M5MDk4MGYyYjY5ZGU0YzE1MWQyMjk5OTdjZWI4MDliNzZjYiIsInNlbGVjdGVkIjoiZGE0ZmQ2Zjc4ZDBlMzdmNzcyMTRmMzE4Mjg3Y2M5MDk4MGYyYjY5ZGU0YzE1MWQyMjk5OTdjZWI4MDliNzZjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTk2ZjA3YWFhZDU3MTM0OThmNmI1MzA5NDVmMTJiOGU4NzFkNzk3YjE5ZGFhYjNhNDA0MzM2ZDFmOWM5MzAxIiwic2VsZWN0ZWQiOiI4NTk2ZjA3YWFhZDU3MTM0OThmNmI1MzA5NDVmMTJiOGU4NzFkNzk3YjE5ZGFhYjNhNDA0MzM2ZDFmOWM5MzAxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2M2N2M4MWU2YTFjNDRhM2Y3YjEyNTg1ZmNkZWU3NjE1MWVlYWIyZjU3MWU5ZGVlNmQyZTdiZjQzYTIzN2U0ZCIsInNlbGVjdGVkIjoiM2M2N2M4MWU2YTFjNDRhM2Y3YjEyNTg1ZmNkZWU3NjE1MWVlYWIyZjU3MWU5ZGVlNmQyZTdiZjQzYTIzN2U0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWUyOWU3NGU4NDk2ZWY4YTY2NTAxZjcyM2NjNGU5MmE2ZGJiODcxMGViOTYwMjNiMzRhMWVkNTU3YTc1OTY0MyIsInNlbGVjdGVkIjoiZWUyOWU3NGU4NDk2ZWY4YTY2NTAxZjcyM2NjNGU5MmE2ZGJiODcxMGViOTYwMjNiMzRhMWVkNTU3YTc1OTY0MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDI0MWY3YmFiZjAyMDY2OGFkNGUzZTZlYzBiZDMyNDZlZDdkYjgzMzE0NGY1YjE5NGI1MmM4MWUwYTk4NmQ1MCIsInNlbGVjdGVkIjoiMDI0MWY3YmFiZjAyMDY2OGFkNGUzZTZlYzBiZDMyNDZlZDdkYjgzMzE0NGY1YjE5NGI1MmM4MWUwYTk4NmQ1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGYzZjAyNjY2Nzg5MDIzYmVhYThhZDI3MTVjNTY2YTNiMDk4MTNmMWMyODc0NWI2YTNjODhmMjZmNDQyODM3YyIsInNlbGVjdGVkIjoiMGYzZjAyNjY2Nzg5MDIzYmVhYThhZDI3MTVjNTY2YTNiMDk4MTNmMWMyODc0NWI2YTNjODhmMjZmNDQyODM3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTMzN2Y5MTg3MzYxZDllODVkNzg0NmMxNDE2ZGNmMGFjNTZhN2NjZjM4YWZlYTlhZmYwYzcwN2VkM2ZkNTYwYiIsInNlbGVjdGVkIjoiZTMzN2Y5MTg3MzYxZDllODVkNzg0NmMxNDE2ZGNmMGFjNTZhN2NjZjM4YWZlYTlhZmYwYzcwN2VkM2ZkNTYwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjViMzVlMDhiOWYzOWZlNzY0YTRhYjZlMjA2ZTczMjBmMjkyMzQzMWJlZjc1MDk3OTJiM2JhZGI2MWQ5N2MyODMiLCJzZWxlY3RlZCI6IjViMzVlMDhiOWYzOWZlNzY0YTRhYjZlMjA2ZTczMjBmMjkyMzQzMWJlZjc1MDk3OTJiM2JhZGI2MWQ5N2MyODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJzZWxlY3RlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0NWY0OTliMzEzZTUzYjMyM2IyZGI0OGRmZTY0NWEyN2FiMzAxNjBiNWQxY2JmZTM1ZjljM2UyZGJhY2UyYjVmIiwic2VsZWN0ZWQiOiI0NWY0OTliMzEzZTUzYjMyM2IyZGI0OGRmZTY0NWEyN2FiMzAxNjBiNWQxY2JmZTM1ZjljM2UyZGJhY2UyYjVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc2Yzg4MTlkYjYwMTM5ZDM0ZTMwYjRkN2E4MTc2ZWY2MTQxZGY1NzcyNmFlM2VlYjRiMmExZjFkNTg0NTYwODAiLCJzZWxlY3RlZCI6Ijc2Yzg4MTlkYjYwMTM5ZDM0ZTMwYjRkN2E4MTc2ZWY2MTQxZGY1NzcyNmFlM2VlYjRiMmExZjFkNTg0NTYwODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlZTI5ZTc0ZTg0OTZlZjhhNjY1MDFmNzIzY2M0ZTkyYTZkYmI4NzEwZWI5NjAyM2IzNGExZWQ1NTdhNzU5NjQzIiwic2VsZWN0ZWQiOiJlZTI5ZTc0ZTg0OTZlZjhhNjY1MDFmNzIzY2M0ZTkyYTZkYmI4NzEwZWI5NjAyM2IzNGExZWQ1NTdhNzU5NjQzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM4ZjRiOTUwMjk1NGVlYTIxOGUyNmI0OTAyZGM3MzZmMTNkNWM1MDkwODBjMjc0NTNlMmY0NGNkMzliZGIyZjkiLCJzZWxlY3RlZCI6IjM4ZjRiOTUwMjk1NGVlYTIxOGUyNmI0OTAyZGM3MzZmMTNkNWM1MDkwODBjMjc0NTNlMmY0NGNkMzliZGIyZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjdlMjU5YTQyMzcxNzdiNmI5NjhlNjMwMTBiY2NlYTJjZDkwZDhiOWIxYTFiMDVmMDRjOTMyODhiM2Y2ZWY1NiIsInNlbGVjdGVkIjoiNjdlMjU5YTQyMzcxNzdiNmI5NjhlNjMwMTBiY2NlYTJjZDkwZDhiOWIxYTFiMDVmMDRjOTMyODhiM2Y2ZWY1NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MGM5MGM3ZmMzODZmOTQ1ZDIwNmRmZGM4ZmVkMjU1NTI3N2MwNzk3NDFiNGRlY2NlNTdmMTUyOGFkNmFlMDNmIiwic2VsZWN0ZWQiOiI3MGM5MGM3ZmMzODZmOTQ1ZDIwNmRmZGM4ZmVkMjU1NTI3N2MwNzk3NDFiNGRlY2NlNTdmMTUyOGFkNmFlMDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmNiMjlhMjZiMGZhNWUwNzgyOTIxMjU0MmNmYjRjZDhmZmRjNGExMDFkZjU4M2IyMGQ4NzUwZGZlNWUzMTQ4Iiwic2VsZWN0ZWQiOiI1NmNiMjlhMjZiMGZhNWUwNzgyOTIxMjU0MmNmYjRjZDhmZmRjNGExMDFkZjU4M2IyMGQ4NzUwZGZlNWUzMTQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsInNlbGVjdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjOThkZjVlNjQzNzI0ZDI2NmE5MDc4MDI1YzZjNTY3YThiYmQ2MWExYjkwZWM2MmJkMjU0ZTk2NGIwZTZmMGY2Iiwic2VsZWN0ZWQiOiJjOThkZjVlNjQzNzI0ZDI2NmE5MDc4MDI1YzZjNTY3YThiYmQ2MWExYjkwZWM2MmJkMjU0ZTk2NGIwZTZmMGY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImFmYjM3NzJkYzUxM2VjMjk0NDY0MjE0M2Y5NjQwMDliZWUyNDAzMmRiMDYwYmRhYWI4Nzc4ZjNkNDU2ZTg4MGIiLCJzZWxlY3RlZCI6ImFmYjM3NzJkYzUxM2VjMjk0NDY0MjE0M2Y5NjQwMDliZWUyNDAzMmRiMDYwYmRhYWI4Nzc4ZjNkNDU2ZTg4MGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NWRmOTE2NmQ4NWIwYWFiYTQ0OWNhNWJmOTg2MzBmM2I5YTk2MWQ1Y2NhODVhMmUxZmIxODhiYTgzYzc1YzJhIiwic2VsZWN0ZWQiOiI5NWRmOTE2NmQ4NWIwYWFiYTQ0OWNhNWJmOTg2MzBmM2I5YTk2MWQ1Y2NhODVhMmUxZmIxODhiYTgzYzc1YzJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSIsInNlbGVjdGVkIjoiYjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZGE1NjYzY2I0MDdhZGQ0MTI5M2UwZmE1MGI4NWVkOGI4MDNkOTA2OWRlZWFhMjg4ODk3NDBiMmQ2M2QxNDU5Iiwic2VsZWN0ZWQiOiJkZGE1NjYzY2I0MDdhZGQ0MTI5M2UwZmE1MGI4NWVkOGI4MDNkOTA2OWRlZWFhMjg4ODk3NDBiMmQ2M2QxNDU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNzg3ODA1ZjM4Y2IzZTk2MGNkNTI3MjFmZjA2NmI3NWQ1ODhjNzI1MzlkZGRhMTYyOTQ5MWMxMjE5ZDA1ZmNkIiwic2VsZWN0ZWQiOiJiNzg3ODA1ZjM4Y2IzZTk2MGNkNTI3MjFmZjA2NmI3NWQ1ODhjNzI1MzlkZGRhMTYyOTQ5MWMxMjE5ZDA1ZmNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjViM2E2OWJjMGNlMTI0YjRmMjMyMDcwMjU1Mzg2YjE5NTk5ZWNkNzc4ZGY5NGZmYzJmODAzODAwM2E5ZGQzYiIsInNlbGVjdGVkIjoiNjViM2E2OWJjMGNlMTI0YjRmMjMyMDcwMjU1Mzg2YjE5NTk5ZWNkNzc4ZGY5NGZmYzJmODAzODAwM2E5ZGQzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY3YTBhYzcwM2JlNTk5ZDkxOWYzYjVkZWM5ZTUyNGY4Zjk0MTM1YmYwMzJjMGZiY2RkNjJkMTk3YzYyNTVkNmMiLCJzZWxlY3RlZCI6IjY3YTBhYzcwM2JlNTk5ZDkxOWYzYjVkZWM5ZTUyNGY4Zjk0MTM1YmYwMzJjMGZiY2RkNjJkMTk3YzYyNTVkNmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1Yjc0YTA0MzgzZDcxZWQyOGQyMjE1NTViYzRjZmIwOTliMDVkMTlmZTQ2YjE5MmVmNWRhM2UyYmUyYzllZWJkIiwic2VsZWN0ZWQiOiI1Yjc0YTA0MzgzZDcxZWQyOGQyMjE1NTViYzRjZmIwOTliMDVkMTlmZTQ2YjE5MmVmNWRhM2UyYmUyYzllZWJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMmQzN2UzNWIwZTJjMjY0Y2VkNzhjYmM2M2MyOGM0Nzc1NDNlNDM3MmQ1YTQ0YzA4MTRiNTE5OWRiM2M4YmZhIiwic2VsZWN0ZWQiOiIxMmQzN2UzNWIwZTJjMjY0Y2VkNzhjYmM2M2MyOGM0Nzc1NDNlNDM3MmQ1YTQ0YzA4MTRiNTE5OWRiM2M4YmZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDdkMmYyYTNhMmQ5MjMwMmQwNDIwMWI0ZmY1MTEyY2EwZDBjZTU2NzI2OWExZTRlZmM4ZGZiOTczMTQ2MDlmMCIsInNlbGVjdGVkIjoiNDdkMmYyYTNhMmQ5MjMwMmQwNDIwMWI0ZmY1MTEyY2EwZDBjZTU2NzI2OWExZTRlZmM4ZGZiOTczMTQ2MDlmMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsInNlbGVjdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjExNzRkZWQ3MWQ3NWQ3MzQyMGY1YjRjOGI1YmIxMTVmZTNlMWFiZThiYzA4NDYyMjY2N2E3NzExYjA0YTY1NGYiLCJzZWxlY3RlZCI6IjExNzRkZWQ3MWQ3NWQ3MzQyMGY1YjRjOGI1YmIxMTVmZTNlMWFiZThiYzA4NDYyMjY2N2E3NzExYjA0YTY1NGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjI1YjBlNzA1MTFlY2YwM2YzOTlmOWY2OGEwMmI5MTUxYjVlYjM0YTk3MzI5YjE0NDc5YWJjNDhiYWMyZTgzYiIsInNlbGVjdGVkIjoiYjI1YjBlNzA1MTFlY2YwM2YzOTlmOWY2OGEwMmI5MTUxYjVlYjM0YTk3MzI5YjE0NDc5YWJjNDhiYWMyZTgzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwic2VsZWN0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMzM2IyNGFmNmM3MDVhYzhhMDM3Y2ZiZWUyNjJlMzZmNzk2NjJiZjhiNDM5OGFjYTQyNzZlYzdiNWNmNjEwNTEiLCJzZWxlY3RlZCI6ImMzM2IyNGFmNmM3MDVhYzhhMDM3Y2ZiZWUyNjJlMzZmNzk2NjJiZjhiNDM5OGFjYTQyNzZlYzdiNWNmNjEwNTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTJjNGU1YTFiYmU4ZTU4MzlmNmIwMmUyYmFkMWM0N2E3ZDkxN2Y4NDY5NWYxYTI4OWM5MGVmOTVjNTI5NjVjZCIsInNlbGVjdGVkIjoiZTJjNGU1YTFiYmU4ZTU4MzlmNmIwMmUyYmFkMWM0N2E3ZDkxN2Y4NDY5NWYxYTI4OWM5MGVmOTVjNTI5NjVjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGIwZjM5Y2RiNTc5N2YzMGZhZTZlMGE3MTE5OTA2Y2NkZTk1NTFlMTMxNzUwNzQ1MThlYmM3YzBkYzAyZjE5MyIsInNlbGVjdGVkIjoiOGIwZjM5Y2RiNTc5N2YzMGZhZTZlMGE3MTE5OTA2Y2NkZTk1NTFlMTMxNzUwNzQ1MThlYmM3YzBkYzAyZjE5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImI1YmI3N2EzODE3NTJkYzQ2MmExNzc5MzRjYjY0NWU3OTc5YTY4YjcwMzc0NDMxZGY0MGMxZjhiZTZmNWQ0ZGIiLCJzZWxlY3RlZCI6ImI1YmI3N2EzODE3NTJkYzQ2MmExNzc5MzRjYjY0NWU3OTc5YTY4YjcwMzc0NDMxZGY0MGMxZjhiZTZmNWQ0ZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDQzN2Q3YTUwOTc2NWJkMjY0MmExZWMwY2Y2MTllNjY4YWFkOTQzYzA3NGMzZTQ5YjRlNmE4ZWIyZGMyNGM3NSIsInNlbGVjdGVkIjoiMDQzN2Q3YTUwOTc2NWJkMjY0MmExZWMwY2Y2MTllNjY4YWFkOTQzYzA3NGMzZTQ5YjRlNmE4ZWIyZGMyNGM3NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmZDFmY2YzNzc4ZWZhNDQyNTJhMWNmYmNjNmM2MmE5MzIzMjYzNzM5MzM5YWUxNmEwZjQ3ZjBlMTZmNzE5M2UzIiwic2VsZWN0ZWQiOiJmZDFmY2YzNzc4ZWZhNDQyNTJhMWNmYmNjNmM2MmE5MzIzMjYzNzM5MzM5YWUxNmEwZjQ3ZjBlMTZmNzE5M2UzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDA0Njk5YmFmNDJjZGNlMTYzNWYwNDAwYmYwODhmNWM3NGViNmIwZjc3ODAxNTZmNDQ1NGZjMjJlNzY5M2E0MiIsInNlbGVjdGVkIjoiZDA0Njk5YmFmNDJjZGNlMTYzNWYwNDAwYmYwODhmNWM3NGViNmIwZjc3ODAxNTZmNDQ1NGZjMjJlNzY5M2E0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwic2VsZWN0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjAyMjc2MzMyYTIyMDg5YjBiNTYzYjFmMzQ0OGZjY2M3YzdkYjlhMzU3ZjdmYWVkZmViNmNlZWE1ZGY0ODgzYzAiLCJzZWxlY3RlZCI6IjAyMjc2MzMyYTIyMDg5YjBiNTYzYjFmMzQ0OGZjY2M3YzdkYjlhMzU3ZjdmYWVkZmViNmNlZWE1ZGY0ODgzYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZGFlY2E1ZmUzZjQ3YjcxYjg4NzUzOGE3ZDY3NTc0N2U1M2ZhNzljNGVkYmFiNzk5MWJmMDQxNGRkYjhlMGI0NSIsInNlbGVjdGVkIjoiZGFlY2E1ZmUzZjQ3YjcxYjg4NzUzOGE3ZDY3NTc0N2U1M2ZhNzljNGVkYmFiNzk5MWJmMDQxNGRkYjhlMGI0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDYxMWQxNTAyODJmN2Y3ZTdmOTc1YWVlMjc5Y2RmYWZjYjRmYWJmMzJiOTQyNGUxOTQ5ZGZiZjVhMzBmNDVlZCIsInNlbGVjdGVkIjoiZDYxMWQxNTAyODJmN2Y3ZTdmOTc1YWVlMjc5Y2RmYWZjYjRmYWJmMzJiOTQyNGUxOTQ5ZGZiZjVhMzBmNDVlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNkMDdiYmExNTgwM2JkZjg3ZTFmYTg4NDdkNjY1YzdlNDlmMzc1M2U4ZTFhNWM1OGJhNTk0NWIxY2JhNGZlMTIiLCJzZWxlY3RlZCI6ImNkMDdiYmExNTgwM2JkZjg3ZTFmYTg4NDdkNjY1YzdlNDlmMzc1M2U4ZTFhNWM1OGJhNTk0NWIxY2JhNGZlMTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
