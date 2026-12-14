---
fileName: "[helpers.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/editorFeatures/helpers.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[taskChanges](src/views/taskChanges.md)"
  - "[TodoPanel](src/views/components/TodoPanel.md)"
  - "[CompletionSummary](src/views/components/display/CompletionSummary.md)"
  - "[CompletionTaskList](src/views/components/display/CompletionTaskList.md)"
---
# getPairedMDPath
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
<!-- id:propsTable.doc -->
<tr>
<!-- id:propsTable.doc.name -->
<td style="vertical-align: middle;"><code>doc</code></td>
<!-- /id:propsTable.doc.name -->
<!-- id:propsTable.doc.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.TextDocument</code></td>
<!-- /id:propsTable.doc.type -->
<!-- id:propsTable.doc.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.doc.req -->
<!-- id:propsTable.doc.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.doc.default -->
<!-- id:propsTable.doc.desciption -->
<td style="vertical-align: middle;">The source document.</td>
<!-- /id:propsTable.doc.desciption -->
</tr>
<!-- /id:propsTable.doc -->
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
const result = getPairedMDPath(doc);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:d920874093ccc177792fa56df2dd31bc588dd6464f7c926576e779519561c403 -->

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
<!-- id:propsTable.mdPath -->
<tr>
<!-- id:propsTable.mdPath.name -->
<td style="vertical-align: middle;"><code>mdPath</code></td>
<!-- /id:propsTable.mdPath.name -->
<!-- id:propsTable.mdPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.mdPath.type -->
<!-- id:propsTable.mdPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.mdPath.req -->
<!-- id:propsTable.mdPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.mdPath.default -->
<!-- id:propsTable.mdPath.desciption -->
<td style="vertical-align: middle;">The Markdown file path.</td>
<!-- /id:propsTable.mdPath.desciption -->
</tr>
<!-- /id:propsTable.mdPath -->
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
const result = await readCompletionStats(mdPath);
// result: { checked: number; total: number; percent: number; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:d4f45d32c2ff7e781a1080980dc3c6543dd108157dc213b623645e389adbe8a6 -->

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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content to inspect.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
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
const result = countCompletionStats(md);
// result: { checked: number; total: number; percent: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:c7374977e0b449db930b562c92feb3b2aea5860205e5c479ab3bcba2b724b882 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `mdLines`, `TASK_CHECKBOX_REGEX.exec`, `match[1].toLowerCase`, `Math.round`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:665debfd6f8cdb2d867f95ab8211111ebb76106bd53ff949b8c90a05026b7f02 -->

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


# removeCompletedTodoTasks
---
<!-- id:functionDescription -->
Removes all To Do checklist lines when every todo is completed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c253b5f80f73eed7c7734a03607a78ed3b01bebb9e569befaa844d963eec6db7 -->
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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content to inspect.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The Markdown with completed todo lines removed, if all todos were complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e22220ccb76ad8bd3b18608e290ae758d348c2ead3290412e21b07d1c2188216 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = removeCompletedTodoTasks(md);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:ddd1a47bb91c5ef8140a42295e2e4d1310974c5fa41e85394a1a77153ee7dca4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getCompletionTasks(md).filter`, `getCompletionTasks`, `tasks.every`, `tasks.map`, `md.match`, `md
    .split(/\r\n|\n|\r/)
    .filter((_source, i) => !completedLines.has(i))
    .join`, `md
    .split(/\r\n|\n|\r/)
    .filter`, `md
    .split`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:56a16c182971590bde8125b5507aec1d4083982a4c650e69e1a0c5184b8af95c -->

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
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content to inspect.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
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
const result = getCompletionTasks(md);
// result: CompletionTask[]
```
<!-- /id:example -->
<!-- odm:example-hash:27d052b88e5736bda4751dec2c99caa12a9d4ae24edef1a5ef583c82b92c5695 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `mdLines`, `initialLines.next().value?.trim`, `initialLines.next`, `/^(?:---|\.\.\.)\s*$/.test`, `getFenceMarker`, `source.trimStart().startsWith`, `source.trimStart`, `source.includes`, `updateFence`, `/^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec`, `/^ {0,3}(=+|-+)\s*$/.exec`, `addHeading`, `(heading[2] ?? "").replace(/[ \t]+#+[ \t]*$/, "").trim`, `(heading[2] ?? "").replace`, `previous.trim`, ``/^ {0,3}(?:#{1,6}(?:[ \t]|$)|[-*+][ \t]|`{3,}|~{3,}|[-*_]{3,}[ \t]*$)/.test``, `TASK_CHECKBOX_REGEX.exec`, `tasks.push`, `source.slice`, `match[1].toLowerCase`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:106e16dc3a57fd87f8410e84961eeb36aa8d34e604f4981e35dfdbfb01599d0f -->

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


# getDocRootForSourceFile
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
const result = getDocRootForSourceFile(sourcePath);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:217e7c61bcffae0244e80dbdc80f1203fdf60d46a2945189b7feeb45698f7687 -->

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
Needs review. Observed calls: `directories.pop`, `fs.readdir`, `joinPath`, `isInsideRoot`, `entry.isDirectory`, `directories.push`, `entry.isFile`, `entry.name.toLowerCase().endsWith`, `entry.name.toLowerCase`, `pending.push`, `readPending`, `entries.values`, `this.summary`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d144f142efe130ba340aecf5c710530004bb4e9cd959b5feb2518b580a7c8c55 -->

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
// Replace `instance` with an existing class instance.
const result = await instance.refresh(target);
// result: { checked: number; total: number; percent: number; }
```
<!-- /id:example -->
<!-- odm:example-hash:c6b9884f1fea2464eb9f277377e0ca17eb1b86f144ee4d671d29306ca4d631dc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isInsideRoot`, `this.summary`, `this.load`, `getDirName`, `(await fs.lstat(parent)).isDirectory`, `fs.lstat`, `isMissingFileError`, `stat.isDirectory`, `this.entries.has`, `this.entries.keys`, `this.setEntry`, `stat.isFile`, `target.toLowerCase().endsWith`, `target.toLowerCase`, `readCompletionStats`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fec4686b9e1859c5bfbcbebe3a6127f9f630acfadc591bd8418b4adee8440f9f -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlZjFjNzA4NDk4YjVhOWIwYjAwNDBmMWU4M2MyMDA2ZmNjNjg2ZDg4MjQzODBlNzZjOTE1NjEyOTlmNDAwMjFkIiwic2VsZWN0ZWQiOiJlZjFjNzA4NDk4YjVhOWIwYjAwNDBmMWU4M2MyMDA2ZmNjNjg2ZDg4MjQzODBlNzZjOTE1NjEyOTlmNDAwMjFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJzZWxlY3RlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZTZlZWY1MmQxYzRhNWY3M2YyNTEyZDJhYjk2NjUzYjcyYTUzNTcxNGE4MDQ5OGVmOTJmYTMxZTY3OWViZjY3Iiwic2VsZWN0ZWQiOiIzZTZlZWY1MmQxYzRhNWY3M2YyNTEyZDJhYjk2NjUzYjcyYTUzNTcxNGE4MDQ5OGVmOTJmYTMxZTY3OWViZjY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsInNlbGVjdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkOTIwODc0MDkzY2NjMTc3NzkyZmE1NmRmMmRkMzFiYzU4OGRkNjQ2NGY3YzkyNjU3NmU3Nzk1MTk1NjFjNDAzIiwic2VsZWN0ZWQiOiJkOTIwODc0MDkzY2NjMTc3NzkyZmE1NmRmMmRkMzFiYzU4OGRkNjQ2NGY3YzkyNjU3NmU3Nzk1MTk1NjFjNDAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1Iiwic2VsZWN0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsInNlbGVjdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGYxN2M0Y2IzODQwYTA0Njk3MTY1NWZkNWY0NDRhNmI0MGNmNmYyMDUwNDBlYzk5OGEzNjdhZDk5N2RjZTM4OCIsInNlbGVjdGVkIjoiOGYxN2M0Y2IzODQwYTA0Njk3MTY1NWZkNWY0NDRhNmI0MGNmNmYyMDUwNDBlYzk5OGEzNjdhZDk5N2RjZTM4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzcwZmU0MzQ2M2ExOGUzNjM0ODNjNTBlNGYwY2FiZGZhYWRjNDdlZDA3NjQyYmVjOWYwZGRkM2RmYzkzY2QzMSIsInNlbGVjdGVkIjoiYzcwZmU0MzQ2M2ExOGUzNjM0ODNjNTBlNGYwY2FiZGZhYWRjNDdlZDA3NjQyYmVjOWYwZGRkM2RmYzkzY2QzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMzhkMTM1N2NlNGU5OTA1Yjg4M2Q5MDQyOTRkNDM2YmUzYzk5NDlmZmE4NzM5NmVlYTA3ZDhmZjg2MzhiN2M2Iiwic2VsZWN0ZWQiOiJmMzhkMTM1N2NlNGU5OTA1Yjg4M2Q5MDQyOTRkNDM2YmUzYzk5NDlmZmE4NzM5NmVlYTA3ZDhmZjg2MzhiN2M2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNDkxMGFiZjgxNjg0MDUzM2YwMjM3M2RkNjZmNTlhY2IyNTc1ZDY4MDBjNTFjMWY4NTAxZGI5YjZmZTc0OTZlYiIsInNlbGVjdGVkIjoiNDkxMGFiZjgxNjg0MDUzM2YwMjM3M2RkNjZmNTlhY2IyNTc1ZDY4MDBjNTFjMWY4NTAxZGI5YjZmZTc0OTZlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNkZWQ5YzJjOTI4MTVkZDFlMDk3MTNiNGVmZmMzMDI0NTYzYjM2OGI4ZGNkOTg2MDdmMDZmZWEyMzU0YzNkMmIiLCJzZWxlY3RlZCI6IjNkZWQ5YzJjOTI4MTVkZDFlMDk3MTNiNGVmZmMzMDI0NTYzYjM2OGI4ZGNkOTg2MDdmMDZmZWEyMzU0YzNkMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNGY0NWQzMmMyZmY3ZTc4MWExMDgwOTgwZGMzYzY1NDNkZDEwODE1N2RjMjEzYjYyMzY0NWUzODlhZGJlOGE2Iiwic2VsZWN0ZWQiOiJkNGY0NWQzMmMyZmY3ZTc4MWExMDgwOTgwZGMzYzY1NDNkZDEwODE1N2RjMjEzYjYyMzY0NWUzODlhZGJlOGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkzZTUxMzgwMTMwYmVlNDljNmQyYzdmMjgzNjUzYWQ2MDI4M2YzNjY5NzBmMDMxMWZiYzI3NzEyYTU4NmFlOWUiLCJzZWxlY3RlZCI6IjkzZTUxMzgwMTMwYmVlNDljNmQyYzdmMjgzNjUzYWQ2MDI4M2YzNjY5NzBmMDMxMWZiYzI3NzEyYTU4NmFlOWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZGE0ZmQ2Zjc4ZDBlMzdmNzcyMTRmMzE4Mjg3Y2M5MDk4MGYyYjY5ZGU0YzE1MWQyMjk5OTdjZWI4MDliNzZjYiIsInNlbGVjdGVkIjoiZGE0ZmQ2Zjc4ZDBlMzdmNzcyMTRmMzE4Mjg3Y2M5MDk4MGYyYjY5ZGU0YzE1MWQyMjk5OTdjZWI4MDliNzZjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTk2ZjA3YWFhZDU3MTM0OThmNmI1MzA5NDVmMTJiOGU4NzFkNzk3YjE5ZGFhYjNhNDA0MzM2ZDFmOWM5MzAxIiwic2VsZWN0ZWQiOiI4NTk2ZjA3YWFhZDU3MTM0OThmNmI1MzA5NDVmMTJiOGU4NzFkNzk3YjE5ZGFhYjNhNDA0MzM2ZDFmOWM5MzAxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2M2N2M4MWU2YTFjNDRhM2Y3YjEyNTg1ZmNkZWU3NjE1MWVlYWIyZjU3MWU5ZGVlNmQyZTdiZjQzYTIzN2U0ZCIsInNlbGVjdGVkIjoiM2M2N2M4MWU2YTFjNDRhM2Y3YjEyNTg1ZmNkZWU3NjE1MWVlYWIyZjU3MWU5ZGVlNmQyZTdiZjQzYTIzN2U0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzlkOGVjNDdhYWYwMTdhZGI5ZjcxMWMxZDgxYjQ3YzIwZGJmNzRmM2FjOWJkNjJkYWRkNGFjZTEyNjk4NjQ1NCIsInNlbGVjdGVkIjoiNzlkOGVjNDdhYWYwMTdhZGI5ZjcxMWMxZDgxYjQ3YzIwZGJmNzRmM2FjOWJkNjJkYWRkNGFjZTEyNjk4NjQ1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDI0MWY3YmFiZjAyMDY2OGFkNGUzZTZlYzBiZDMyNDZlZDdkYjgzMzE0NGY1YjE5NGI1MmM4MWUwYTk4NmQ1MCIsInNlbGVjdGVkIjoiMDI0MWY3YmFiZjAyMDY2OGFkNGUzZTZlYzBiZDMyNDZlZDdkYjgzMzE0NGY1YjE5NGI1MmM4MWUwYTk4NmQ1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGYzZjAyNjY2Nzg5MDIzYmVhYThhZDI3MTVjNTY2YTNiMDk4MTNmMWMyODc0NWI2YTNjODhmMjZmNDQyODM3YyIsInNlbGVjdGVkIjoiMGYzZjAyNjY2Nzg5MDIzYmVhYThhZDI3MTVjNTY2YTNiMDk4MTNmMWMyODc0NWI2YTNjODhmMjZmNDQyODM3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzczNzQ5NzdlMGI0NDlkYjkzMGI1NjJjOTJmZWIzYjJhZWE1ODYwMjA1ZTVjNDc5YWIzYmNiYTJiNzI0Yjg4MiIsInNlbGVjdGVkIjoiYzczNzQ5NzdlMGI0NDlkYjkzMGI1NjJjOTJmZWIzYjJhZWE1ODYwMjA1ZTVjNDc5YWIzYmNiYTJiNzI0Yjg4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjY2NWRlYmZkNmY4Y2RiMmQ4NjdmOTVhYjgyMTExMTFlYmI3NjEwNmJkNTNmZjk0OWI4YzkwYTA1MDI2YjdmMDIiLCJzZWxlY3RlZCI6IjY2NWRlYmZkNmY4Y2RiMmQ4NjdmOTVhYjgyMTExMTFlYmI3NjEwNmJkNTNmZjk0OWI4YzkwYTA1MDI2YjdmMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJzZWxlY3RlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyZmQ0ZmM5ZTEwMWZmMGZiNzE5ODNlYWRhODc3YTM5M2ZlMmEzMzNmMWIzMzBmZTRjNDZkZmQ3ZGY1N2I0OGIzIiwic2VsZWN0ZWQiOiIyZmQ0ZmM5ZTEwMWZmMGZiNzE5ODNlYWRhODc3YTM5M2ZlMmEzMzNmMWIzMzBmZTRjNDZkZmQ3ZGY1N2I0OGIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImMyNTNiNWY4MGY3M2VlZDdjNzczNGEwMzYwN2E3OGVkM2IwMWJlYmI5ZTU2OWJlZmFhODQ0ZDk2M2VlYzZkYjciLCJzZWxlY3RlZCI6ImMyNTNiNWY4MGY3M2VlZDdjNzczNGEwMzYwN2E3OGVkM2IwMWJlYmI5ZTU2OWJlZmFhODQ0ZDk2M2VlYzZkYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OWQ4ZWM0N2FhZjAxN2FkYjlmNzExYzFkODFiNDdjMjBkYmY3NGYzYWM5YmQ2MmRhZGQ0YWNlMTI2OTg2NDU0Iiwic2VsZWN0ZWQiOiI3OWQ4ZWM0N2FhZjAxN2FkYjlmNzExYzFkODFiNDdjMjBkYmY3NGYzYWM5YmQ2MmRhZGQ0YWNlMTI2OTg2NDU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTIyMjIwY2NiNzZhZDhiZDNiMTg2MDhlMjkwYWU3NThkMzQ4YzJlYWQzMjkwNDEyZTIxYjA3ZDFjMjE4ODIxNiIsInNlbGVjdGVkIjoiZTIyMjIwY2NiNzZhZDhiZDNiMTg2MDhlMjkwYWU3NThkMzQ4YzJlYWQzMjkwNDEyZTIxYjA3ZDFjMjE4ODIxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZGQxYTQ3YmI5MWM1ZWY4MTQwYTQyMjk1ZTJlNGQxMzEwOTc0YzVmYTQxZTg1Mzk0YTFhNzcxNTNlZTdkY2E0Iiwic2VsZWN0ZWQiOiJkZGQxYTQ3YmI5MWM1ZWY4MTQwYTQyMjk1ZTJlNGQxMzEwOTc0YzVmYTQxZTg1Mzk0YTFhNzcxNTNlZTdkY2E0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmExNmMxODI5NzE1OTBiZGU4MTI1YjU1MDdhZWMxZDQwODM5ODJhNGM2NTBlNjllMWEwYzUxODRiOGFmOTVjIiwic2VsZWN0ZWQiOiI1NmExNmMxODI5NzE1OTBiZGU4MTI1YjU1MDdhZWMxZDQwODM5ODJhNGM2NTBlNjllMWEwYzUxODRiOGFmOTVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsInNlbGVjdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0NWY0OTliMzEzZTUzYjMyM2IyZGI0OGRmZTY0NWEyN2FiMzAxNjBiNWQxY2JmZTM1ZjljM2UyZGJhY2UyYjVmIiwic2VsZWN0ZWQiOiI0NWY0OTliMzEzZTUzYjMyM2IyZGI0OGRmZTY0NWEyN2FiMzAxNjBiNWQxY2JmZTM1ZjljM2UyZGJhY2UyYjVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc2Yzg4MTlkYjYwMTM5ZDM0ZTMwYjRkN2E4MTc2ZWY2MTQxZGY1NzcyNmFlM2VlYjRiMmExZjFkNTg0NTYwODAiLCJzZWxlY3RlZCI6Ijc2Yzg4MTlkYjYwMTM5ZDM0ZTMwYjRkN2E4MTc2ZWY2MTQxZGY1NzcyNmFlM2VlYjRiMmExZjFkNTg0NTYwODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OWQ4ZWM0N2FhZjAxN2FkYjlmNzExYzFkODFiNDdjMjBkYmY3NGYzYWM5YmQ2MmRhZGQ0YWNlMTI2OTg2NDU0Iiwic2VsZWN0ZWQiOiI3OWQ4ZWM0N2FhZjAxN2FkYjlmNzExYzFkODFiNDdjMjBkYmY3NGYzYWM5YmQ2MmRhZGQ0YWNlMTI2OTg2NDU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM4ZjRiOTUwMjk1NGVlYTIxOGUyNmI0OTAyZGM3MzZmMTNkNWM1MDkwODBjMjc0NTNlMmY0NGNkMzliZGIyZjkiLCJzZWxlY3RlZCI6IjM4ZjRiOTUwMjk1NGVlYTIxOGUyNmI0OTAyZGM3MzZmMTNkNWM1MDkwODBjMjc0NTNlMmY0NGNkMzliZGIyZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjdlMjU5YTQyMzcxNzdiNmI5NjhlNjMwMTBiY2NlYTJjZDkwZDhiOWIxYTFiMDVmMDRjOTMyODhiM2Y2ZWY1NiIsInNlbGVjdGVkIjoiNjdlMjU5YTQyMzcxNzdiNmI5NjhlNjMwMTBiY2NlYTJjZDkwZDhiOWIxYTFiMDVmMDRjOTMyODhiM2Y2ZWY1NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyN2QwNTJiODhlNTczNmJkYTQ3NTFkZWMyYzk5Y2FhMTJhOWQ0YWUyNGVkZWYxYTVlZjU4M2M4MmI5MmM1Njk1Iiwic2VsZWN0ZWQiOiIyN2QwNTJiODhlNTczNmJkYTQ3NTFkZWMyYzk5Y2FhMTJhOWQ0YWUyNGVkZWYxYTVlZjU4M2M4MmI5MmM1Njk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMDZlMTZkYzNhNTdmZDg3Zjg0MTBlODQ5NjFlZWIzNmFhOGQzNGU2MDRmNDk4MWUzNWRmZGJmYjAxNTk5ZDBmIiwic2VsZWN0ZWQiOiIxMDZlMTZkYzNhNTdmZDg3Zjg0MTBlODQ5NjFlZWIzNmFhOGQzNGU2MDRmNDk4MWUzNWRmZGJmYjAxNTk5ZDBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsInNlbGVjdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI2OTEwY2NhOGI4NTdmZjdkZDVkYjg0NTI4NTY1ZjUyMzNhNzMzNzU0NTE3ZGIyMDJmY2VjOGIwYTg0Mzc1NTMiLCJzZWxlY3RlZCI6ImI2OTEwY2NhOGI4NTdmZjdkZDVkYjg0NTI4NTY1ZjUyMzNhNzMzNzU0NTE3ZGIyMDJmY2VjOGIwYTg0Mzc1NTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhZmIzNzcyZGM1MTNlYzI5NDQ2NDIxNDNmOTY0MDA5YmVlMjQwMzJkYjA2MGJkYWFiODc3OGYzZDQ1NmU4ODBiIiwic2VsZWN0ZWQiOiJhZmIzNzcyZGM1MTNlYzI5NDQ2NDIxNDNmOTY0MDA5YmVlMjQwMzJkYjA2MGJkYWFiODc3OGYzZDQ1NmU4ODBiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NWRmOTE2NmQ4NWIwYWFiYTQ0OWNhNWJmOTg2MzBmM2I5YTk2MWQ1Y2NhODVhMmUxZmIxODhiYTgzYzc1YzJhIiwic2VsZWN0ZWQiOiI5NWRmOTE2NmQ4NWIwYWFiYTQ0OWNhNWJmOTg2MzBmM2I5YTk2MWQ1Y2NhODVhMmUxZmIxODhiYTgzYzc1YzJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiMTFlOWE3MzQ5MjZlMmYxZjM5NDYwMjY0NjkyYTlhZmUzZDZjOTUxZWYyMDIzYmQ2Yjc2MTg1YTQ0ODk1YWRlIiwic2VsZWN0ZWQiOiJiMTFlOWE3MzQ5MjZlMmYxZjM5NDYwMjY0NjkyYTlhZmUzZDZjOTUxZWYyMDIzYmQ2Yjc2MTg1YTQ0ODk1YWRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMTdlN2M2MWJjZmZhZTAyNDRlODBkYmRjODBmMTIwM2ZkZjYwZDQ2YTI5NDUxODliN2ZlZWI0NTY5OGY3Njg3Iiwic2VsZWN0ZWQiOiIyMTdlN2M2MWJjZmZhZTAyNDRlODBkYmRjODBmMTIwM2ZkZjYwZDQ2YTI5NDUxODliN2ZlZWI0NTY5OGY3Njg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjc4NzgwNWYzOGNiM2U5NjBjZDUyNzIxZmYwNjZiNzVkNTg4YzcyNTM5ZGRkYTE2Mjk0OTFjMTIxOWQwNWZjZCIsInNlbGVjdGVkIjoiYjc4NzgwNWYzOGNiM2U5NjBjZDUyNzIxZmYwNjZiNzVkNTg4YzcyNTM5ZGRkYTE2Mjk0OTFjMTIxOWQwNWZjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjViM2E2OWJjMGNlMTI0YjRmMjMyMDcwMjU1Mzg2YjE5NTk5ZWNkNzc4ZGY5NGZmYzJmODAzODAwM2E5ZGQzYiIsInNlbGVjdGVkIjoiNjViM2E2OWJjMGNlMTI0YjRmMjMyMDcwMjU1Mzg2YjE5NTk5ZWNkNzc4ZGY5NGZmYzJmODAzODAwM2E5ZGQzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjdhMGFjNzAzYmU1OTlkOTE5ZjNiNWRlYzllNTI0ZjhmOTQxMzViZjAzMmMwZmJjZGQ2MmQxOTdjNjI1NWQ2YyIsInNlbGVjdGVkIjoiNjdhMGFjNzAzYmU1OTlkOTE5ZjNiNWRlYzllNTI0ZjhmOTQxMzViZjAzMmMwZmJjZGQ2MmQxOTdjNjI1NWQ2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjViNzRhMDQzODNkNzFlZDI4ZDIyMTU1NWJjNGNmYjA5OWIwNWQxOWZlNDZiMTkyZWY1ZGEzZTJiZTJjOWVlYmQiLCJzZWxlY3RlZCI6IjViNzRhMDQzODNkNzFlZDI4ZDIyMTU1NWJjNGNmYjA5OWIwNWQxOWZlNDZiMTkyZWY1ZGEzZTJiZTJjOWVlYmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjEyZDM3ZTM1YjBlMmMyNjRjZWQ3OGNiYzYzYzI4YzQ3NzU0M2U0MzcyZDVhNDRjMDgxNGI1MTk5ZGIzYzhiZmEiLCJzZWxlY3RlZCI6IjEyZDM3ZTM1YjBlMmMyNjRjZWQ3OGNiYzYzYzI4YzQ3NzU0M2U0MzcyZDVhNDRjMDgxNGI1MTk5ZGIzYzhiZmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0N2QyZjJhM2EyZDkyMzAyZDA0MjAxYjRmZjUxMTJjYTBkMGNlNTY3MjY5YTFlNGVmYzhkZmI5NzMxNDYwOWYwIiwic2VsZWN0ZWQiOiI0N2QyZjJhM2EyZDkyMzAyZDA0MjAxYjRmZjUxMTJjYTBkMGNlNTY3MjY5YTFlNGVmYzhkZmI5NzMxNDYwOWYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI3OTdkZDA0OTcyNjk4ZDdlZWYwMTAxMWFhZTBjZmEwMzlkMDA2NmYzOTEyY2U4NjkxMThlMWEzYWYxYTVhYzNkIiwic2VsZWN0ZWQiOiI3OTdkZDA0OTcyNjk4ZDdlZWYwMTAxMWFhZTBjZmEwMzlkMDA2NmYzOTEyY2U4NjkxMThlMWEzYWYxYTVhYzNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTE3NGRlZDcxZDc1ZDczNDIwZjViNGM4YjViYjExNWZlM2UxYWJlOGJjMDg0NjIyNjY3YTc3MTFiMDRhNjU0ZiIsInNlbGVjdGVkIjoiMTE3NGRlZDcxZDc1ZDczNDIwZjViNGM4YjViYjExNWZlM2UxYWJlOGJjMDg0NjIyNjY3YTc3MTFiMDRhNjU0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMjViMGU3MDUxMWVjZjAzZjM5OWY5ZjY4YTAyYjkxNTFiNWViMzRhOTczMjliMTQ0NzlhYmM0OGJhYzJlODNiIiwic2VsZWN0ZWQiOiJiMjViMGU3MDUxMWVjZjAzZjM5OWY5ZjY4YTAyYjkxNTFiNWViMzRhOTczMjliMTQ0NzlhYmM0OGJhYzJlODNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImFmM2Q5MDFjYWU3MTI2OTFmMThkN2Q4ZGY0YmQ0YWM0OGNkMGEwZjk0YjRlNGJiYzI5NDczOTVlNTgyNzA4Y2EiLCJzZWxlY3RlZCI6ImFmM2Q5MDFjYWU3MTI2OTFmMThkN2Q4ZGY0YmQ0YWM0OGNkMGEwZjk0YjRlNGJiYzI5NDczOTVlNTgyNzA4Y2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzMzYjI0YWY2YzcwNWFjOGEwMzdjZmJlZTI2MmUzNmY3OTY2MmJmOGI0Mzk4YWNhNDI3NmVjN2I1Y2Y2MTA1MSIsInNlbGVjdGVkIjoiYzMzYjI0YWY2YzcwNWFjOGEwMzdjZmJlZTI2MmUzNmY3OTY2MmJmOGI0Mzk4YWNhNDI3NmVjN2I1Y2Y2MTA1MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMmM0ZTVhMWJiZThlNTgzOWY2YjAyZTJiYWQxYzQ3YTdkOTE3Zjg0Njk1ZjFhMjg5YzkwZWY5NWM1Mjk2NWNkIiwic2VsZWN0ZWQiOiJlMmM0ZTVhMWJiZThlNTgzOWY2YjAyZTJiYWQxYzQ3YTdkOTE3Zjg0Njk1ZjFhMjg5YzkwZWY5NWM1Mjk2NWNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkMTQ0ZjE0MmVmZTEzMGJhMzQwYWVjZjVjNzEwNTMwMDA0YmI0ZTljZDk1OWI1ZmViMjUxOGI1ODBhN2M4YzU1Iiwic2VsZWN0ZWQiOiJkMTQ0ZjE0MmVmZTEzMGJhMzQwYWVjZjVjNzEwNTMwMDA0YmI0ZTljZDk1OWI1ZmViMjUxOGI1ODBhN2M4YzU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjViYjc3YTM4MTc1MmRjNDYyYTE3NzkzNGNiNjQ1ZTc5NzlhNjhiNzAzNzQ0MzFkZjQwYzFmOGJlNmY1ZDRkYiIsInNlbGVjdGVkIjoiYjViYjc3YTM4MTc1MmRjNDYyYTE3NzkzNGNiNjQ1ZTc5NzlhNjhiNzAzNzQ0MzFkZjQwYzFmOGJlNmY1ZDRkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwNDM3ZDdhNTA5NzY1YmQyNjQyYTFlYzBjZjYxOWU2NjhhYWQ5NDNjMDc0YzNlNDliNGU2YThlYjJkYzI0Yzc1Iiwic2VsZWN0ZWQiOiIwNDM3ZDdhNTA5NzY1YmQyNjQyYTFlYzBjZjYxOWU2NjhhYWQ5NDNjMDc0YzNlNDliNGU2YThlYjJkYzI0Yzc1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZkMWZjZjM3NzhlZmE0NDI1MmExY2ZiY2M2YzYyYTkzMjMyNjM3MzkzMzlhZTE2YTBmNDdmMGUxNmY3MTkzZTMiLCJzZWxlY3RlZCI6ImZkMWZjZjM3NzhlZmE0NDI1MmExY2ZiY2M2YzYyYTkzMjMyNjM3MzkzMzlhZTE2YTBmNDdmMGUxNmY3MTkzZTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMDQ2OTliYWY0MmNkY2UxNjM1ZjA0MDBiZjA4OGY1Yzc0ZWI2YjBmNzc4MDE1NmY0NDU0ZmMyMmU3NjkzYTQyIiwic2VsZWN0ZWQiOiJkMDQ2OTliYWY0MmNkY2UxNjM1ZjA0MDBiZjA4OGY1Yzc0ZWI2YjBmNzc4MDE1NmY0NDU0ZmMyMmU3NjkzYTQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImFmM2Q5MDFjYWU3MTI2OTFmMThkN2Q4ZGY0YmQ0YWM0OGNkMGEwZjk0YjRlNGJiYzI5NDczOTVlNTgyNzA4Y2EiLCJzZWxlY3RlZCI6ImFmM2Q5MDFjYWU3MTI2OTFmMThkN2Q4ZGY0YmQ0YWM0OGNkMGEwZjk0YjRlNGJiYzI5NDczOTVlNTgyNzA4Y2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDIyNzYzMzJhMjIwODliMGI1NjNiMWYzNDQ4ZmNjYzdjN2RiOWEzNTdmN2ZhZWRmZWI2Y2VlYTVkZjQ4ODNjMCIsInNlbGVjdGVkIjoiMDIyNzYzMzJhMjIwODliMGI1NjNiMWYzNDQ4ZmNjYzdjN2RiOWEzNTdmN2ZhZWRmZWI2Y2VlYTVkZjQ4ODNjMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjNmI5ODg0ZjFmZWEyNDY0ZWI5ZjI3NzM3N2UwY2ExN2ViMWI4NmYxNDRlZTRkNjcxZDI5MzA2Y2E0ZDYzMWRjIiwic2VsZWN0ZWQiOiJjNmI5ODg0ZjFmZWEyNDY0ZWI5ZjI3NzM3N2UwY2ExN2ViMWI4NmYxNDRlZTRkNjcxZDI5MzA2Y2E0ZDYzMWRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmZWM0Njg2YjllMTg1OWM1YmZiY2JlYmUzYTYxMjdmOWY2MzBhY2ZhZGM1OTFiZDg0MThiNGFkZWU4NDQwZjlmIiwic2VsZWN0ZWQiOiJmZWM0Njg2YjllMTg1OWM1YmZiY2JlYmUzYTYxMjdmOWY2MzBhY2ZhZGM1OTFiZDg0MThiNGFkZWU4NDQwZjlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2QwN2JiYTE1ODAzYmRmODdlMWZhODg0N2Q2NjVjN2U0OWYzNzUzZThlMWE1YzU4YmE1OTQ1YjFjYmE0ZmUxMiIsInNlbGVjdGVkIjoiY2QwN2JiYTE1ODAzYmRmODdlMWZhODg0N2Q2NjVjN2U0OWYzNzUzZThlMWE1YzU4YmE1OTQ1YjFjYmE0ZmUxMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
