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
  - "[DocHealthPanel](src/views/components/DocHealthPanel.md)"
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

<!-- odm:excluded-functions:W1sicmVhZFJvb3RDb21wbGV0aW9uU3RhdHMiLCIjIHJlYWRSb290Q29tcGxldGlvblN0YXRzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlYWRzIGFnZ3JlZ2F0ZSB0YXNrIGNvbXBsZXRpb24gc3RhdGlzdGljcyBmb3IgYSBkb2N1bWVudGF0aW9uIHJvb3QuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5yb290PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBkb2N1bWVudGF0aW9uIHJvb3QgdG8gc2Nhbi48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yb290LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5yb290IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O3sgY2hlY2tlZDogbnVtYmVyOyB0b3RhbDogbnVtYmVyOyBwZXJjZW50OiBudW1iZXI7IH0mZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGFnZ3JlZ2F0ZSBjb21wbGV0aW9uIHN0YXRpc3RpY3MuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczpjMzNiMjRhZjZjNzA1YWM4YTAzN2NmYmVlMjYyZTM2Zjc5NjYyYmY4YjQzOThhY2E0Mjc2ZWM3YjVjZjYxMDUxIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbi8vIHJvb3Q6IHN0cmluZyAocmVxdWlyZWQpIC0gVGhlIGRvY3VtZW50YXRpb24gcm9vdCB0byBzY2FuLlxuY29uc3QgcmVzdWx0ID0gYXdhaXQgcmVhZFJvb3RDb21wbGV0aW9uU3RhdHMocm9vdCk7XG4vLyByZXN1bHQ6IHsgY2hlY2tlZDogbnVtYmVyOyB0b3RhbDogbnVtYmVyOyBwZXJjZW50OiBudW1iZXI7IH1cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo4MzY5Y2U5Yzk4ODJkYmNhMDYyYWJmZmNlMzNiOWRmMTU4NzM1ODBhYTA2ZjQ4NmY0NjFiN2IzOWI5OGZmMDkxIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgbmV3IFJvb3RDb21wbGV0aW9uQ2FjaGUocm9vdCkubG9hZGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjg5ZDJhYTQyMTFjNmI5NzNjZjc1NmIxZGE0NTg2MmY2NGYzODdhNjViODg2YzZmMjlhOTU2ZjczOWRjOTEzMjUgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlIiwiIyBnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuRmluZHMgdGhlIGRvY3VtZW50YXRpb24gcm9vdCBjb3JyZXNwb25kaW5nIHRvIGEgc291cmNlIGZpbGUuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDphZmIzNzcyZGM1MTNlYzI5NDQ2NDIxNDNmOTY0MDA5YmVlMjQwMzJkYjA2MGJkYWFiODc3OGYzZDQ1NmU4ODBiIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGggLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5zb3VyY2VQYXRoPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGguZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGguZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBzb3VyY2UgZmlsZSBwYXRoLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGguZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGggLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHN0cmluZyB8IHVuZGVmaW5lZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBkb2N1bWVudGF0aW9uIHJvb3QsIG9yIHVuZGVmaW5lZCBpZiBubyBzb3VyY2Ugcm9vdCBtYXRjaGVzLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZShzb3VyY2VQYXRoKTtcbi8vIHJlc3VsdDogc3RyaW5nIHwgdW5kZWZpbmVkXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6YWRkOTcxZTY4NzFmNTNhNjBmZjRlYmVlZTc3NzBiNGQyZDdlOTdmN2NmMmU0NjI0MDRiZDBiZjg1NjExMjlmZCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYFsuLi5zcmNSb290c11cbiAgICAuZmlsdGVyKChyb290KSA9PiBpc0luc2lkZVJvb3Qocm9vdCwgc291cmNlUGF0aCkpXG4gICAgLnNvcnRgLCBgWy4uLnNyY1Jvb3RzXVxuICAgIC5maWx0ZXJgLCBgam9pblBhdGhgLCBgZ2V0RG9jUmVsYXRpdmVQYXRoYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6Yjc4NzgwNWYzOGNiM2U5NjBjZDUyNzIxZmYwNjZiNzVkNTg4YzcyNTM5ZGRkYTE2Mjk0OTFjMTIxOWQwNWZjZCAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9jb25maWdgLCBgLi4vZmlsZVN5bmMvcGF0aHNgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo2NWIzYTY5YmMwY2UxMjRiNGYyMzIwNzAyNTUzODZiMTk1OTllY2Q3NzhkZjk0ZmZjMmY4MDM4MDAzYTlkZDNiIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsiZ2V0UGFpcmVkTWFya2Rvd25QYXRoIiwiIyBnZXRQYWlyZWRNYXJrZG93blBhdGhcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuTWFwcyBhIGZpbGUtYmFja2VkIHNvdXJjZSBkb2N1bWVudCB0byBpdHMgcGFpcmVkIE1hcmtkb3duIHBhdGguXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDpkZTY4Y2MxM2VlNjQyNTA1YjhlZDNmMzhmOGU1YTMxMzBkMGY3ZTg3MzYzNTFmZjE3NDc4NjcxZmY3NTlkOTNkIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvYyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2MubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-ZG9jPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvYy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvYy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnZzY29kZS5UZXh0RG9jdW1lbnQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvYy5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2MuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2MuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHNvdXJjZSBkb2N1bWVudC48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2MuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvYyAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogc3RyaW5nIHwgdW5kZWZpbmVkXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIHBhaXJlZCBNYXJrZG93biBwYXRoLCBvciB1bmRlZmluZWQgaWYgdGhlIGRvY3VtZW50IGlzIG91dHNpZGUgdGhlIHByb2plY3QuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo3NWYwZmE5YWJkZjUwNDI2NGQ3M2UzZDFjNzhlMDA5YWNkMzRiYmRjZTQ5YmI5YzMwZjFiZWI5YmQ0YWYxM2FiIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gZ2V0UGFpcmVkTWFya2Rvd25QYXRoKGRvYyk7XG4vLyByZXN1bHQ6IHN0cmluZyB8IHVuZGVmaW5lZFxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOmM0ZTczODM3YTU0NmQxZGFjMjY4YmYyOWQyYzYxNWNjNTdmYTNhMjMxYTY2N2M5MTczN2IzMzAwMGM0NjJlMzAgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBnZXRSZWxQYXRoYCwgYHJlbGF0aXZlUGF0aC5zdGFydHNXaXRoYCwgYGlzQWJzb2x1dGVgLCBgam9pblBhdGhgLCBgcmVwRXh0YCwgYGdldERvY1JlbGF0aXZlUGF0aGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmU5NGVkODA3YzFiOGI1ZjZkMmFmZTIxZDQ2MzZkN2YxZTFjZDUwMTUzNDNlMmY3MWE2MjFlNzJkMjg0YzA1ZjUgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vZmlsZVN5bmMvcGF0aHNgLCBgLi4vY29uZmlnYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzYTQ3MmU3OTBlNGIxOTMyMmNlMTczOWJmY2U1NTYwMTM2ZjZjYjEyZGY0NTRiNmFjNTVhY2E4NDAwYjg3Yjk3Iiwic2VsZWN0ZWQiOiIzYTQ3MmU3OTBlNGIxOTMyMmNlMTczOWJmY2U1NTYwMTM2ZjZjYjEyZGY0NTRiNmFjNTVhY2E4NDAwYjg3Yjk3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJzZWxlY3RlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZTZlZWY1MmQxYzRhNWY3M2YyNTEyZDJhYjk2NjUzYjcyYTUzNTcxNGE4MDQ5OGVmOTJmYTMxZTY3OWViZjY3Iiwic2VsZWN0ZWQiOiIzZTZlZWY1MmQxYzRhNWY3M2YyNTEyZDJhYjk2NjUzYjcyYTUzNTcxNGE4MDQ5OGVmOTJmYTMxZTY3OWViZjY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsInNlbGVjdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjNGU3MzgzN2E1NDZkMWRhYzI2OGJmMjlkMmM2MTVjYzU3ZmEzYTIzMWE2NjdjOTE3MzdiMzMwMDBjNDYyZTMwIiwic2VsZWN0ZWQiOiJjNGU3MzgzN2E1NDZkMWRhYzI2OGJmMjlkMmM2MTVjYzU3ZmEzYTIzMWE2NjdjOTE3MzdiMzMwMDBjNDYyZTMwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1Iiwic2VsZWN0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTWFya2Rvd25QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNYXJrZG93blBhdGhcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsInNlbGVjdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1hcmtkb3duUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGYxN2M0Y2IzODQwYTA0Njk3MTY1NWZkNWY0NDRhNmI0MGNmNmYyMDUwNDBlYzk5OGEzNjdhZDk5N2RjZTM4OCIsInNlbGVjdGVkIjoiOGYxN2M0Y2IzODQwYTA0Njk3MTY1NWZkNWY0NDRhNmI0MGNmNmYyMDUwNDBlYzk5OGEzNjdhZDk5N2RjZTM4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzcwZmU0MzQ2M2ExOGUzNjM0ODNjNTBlNGYwY2FiZGZhYWRjNDdlZDA3NjQyYmVjOWYwZGRkM2RmYzkzY2QzMSIsInNlbGVjdGVkIjoiYzcwZmU0MzQ2M2ExOGUzNjM0ODNjNTBlNGYwY2FiZGZhYWRjNDdlZDA3NjQyYmVjOWYwZGRkM2RmYzkzY2QzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMzhkMTM1N2NlNGU5OTA1Yjg4M2Q5MDQyOTRkNDM2YmUzYzk5NDlmZmE4NzM5NmVlYTA3ZDhmZjg2MzhiN2M2Iiwic2VsZWN0ZWQiOiJmMzhkMTM1N2NlNGU5OTA1Yjg4M2Q5MDQyOTRkNDM2YmUzYzk5NDlmZmE4NzM5NmVlYTA3ZDhmZjg2MzhiN2M2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNDkxMGFiZjgxNjg0MDUzM2YwMjM3M2RkNjZmNTlhY2IyNTc1ZDY4MDBjNTFjMWY4NTAxZGI5YjZmZTc0OTZlYiIsInNlbGVjdGVkIjoiNDkxMGFiZjgxNjg0MDUzM2YwMjM3M2RkNjZmNTlhY2IyNTc1ZDY4MDBjNTFjMWY4NTAxZGI5YjZmZTc0OTZlYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNkZWQ5YzJjOTI4MTVkZDFlMDk3MTNiNGVmZmMzMDI0NTYzYjM2OGI4ZGNkOTg2MDdmMDZmZWEyMzU0YzNkMmIiLCJzZWxlY3RlZCI6IjNkZWQ5YzJjOTI4MTVkZDFlMDk3MTNiNGVmZmMzMDI0NTYzYjM2OGI4ZGNkOTg2MDdmMDZmZWEyMzU0YzNkMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNGY0NWQzMmMyZmY3ZTc4MWExMDgwOTgwZGMzYzY1NDNkZDEwODE1N2RjMjEzYjYyMzY0NWUzODlhZGJlOGE2Iiwic2VsZWN0ZWQiOiJkNGY0NWQzMmMyZmY3ZTc4MWExMDgwOTgwZGMzYzY1NDNkZDEwODE1N2RjMjEzYjYyMzY0NWUzODlhZGJlOGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkzZTUxMzgwMTMwYmVlNDljNmQyYzdmMjgzNjUzYWQ2MDI4M2YzNjY5NzBmMDMxMWZiYzI3NzEyYTU4NmFlOWUiLCJzZWxlY3RlZCI6IjkzZTUxMzgwMTMwYmVlNDljNmQyYzdmMjgzNjUzYWQ2MDI4M2YzNjY5NzBmMDMxMWZiYzI3NzEyYTU4NmFlOWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBsZXRpb25TdGF0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZGE0ZmQ2Zjc4ZDBlMzdmNzcyMTRmMzE4Mjg3Y2M5MDk4MGYyYjY5ZGU0YzE1MWQyMjk5OTdjZWI4MDliNzZjYiIsInNlbGVjdGVkIjoiZGE0ZmQ2Zjc4ZDBlMzdmNzcyMTRmMzE4Mjg3Y2M5MDk4MGYyYjY5ZGU0YzE1MWQyMjk5OTdjZWI4MDliNzZjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4NTk2ZjA3YWFhZDU3MTM0OThmNmI1MzA5NDVmMTJiOGU4NzFkNzk3YjE5ZGFhYjNhNDA0MzM2ZDFmOWM5MzAxIiwic2VsZWN0ZWQiOiI4NTk2ZjA3YWFhZDU3MTM0OThmNmI1MzA5NDVmMTJiOGU4NzFkNzk3YjE5ZGFhYjNhNDA0MzM2ZDFmOWM5MzAxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiM2M2N2M4MWU2YTFjNDRhM2Y3YjEyNTg1ZmNkZWU3NjE1MWVlYWIyZjU3MWU5ZGVlNmQyZTdiZjQzYTIzN2U0ZCIsInNlbGVjdGVkIjoiM2M2N2M4MWU2YTFjNDRhM2Y3YjEyNTg1ZmNkZWU3NjE1MWVlYWIyZjU3MWU5ZGVlNmQyZTdiZjQzYTIzN2U0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzlkOGVjNDdhYWYwMTdhZGI5ZjcxMWMxZDgxYjQ3YzIwZGJmNzRmM2FjOWJkNjJkYWRkNGFjZTEyNjk4NjQ1NCIsInNlbGVjdGVkIjoiNzlkOGVjNDdhYWYwMTdhZGI5ZjcxMWMxZDgxYjQ3YzIwZGJmNzRmM2FjOWJkNjJkYWRkNGFjZTEyNjk4NjQ1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDI0MWY3YmFiZjAyMDY2OGFkNGUzZTZlYzBiZDMyNDZlZDdkYjgzMzE0NGY1YjE5NGI1MmM4MWUwYTk4NmQ1MCIsInNlbGVjdGVkIjoiMDI0MWY3YmFiZjAyMDY2OGFkNGUzZTZlYzBiZDMyNDZlZDdkYjgzMzE0NGY1YjE5NGI1MmM4MWUwYTk4NmQ1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGYzZjAyNjY2Nzg5MDIzYmVhYThhZDI3MTVjNTY2YTNiMDk4MTNmMWMyODc0NWI2YTNjODhmMjZmNDQyODM3YyIsInNlbGVjdGVkIjoiMGYzZjAyNjY2Nzg5MDIzYmVhYThhZDI3MTVjNTY2YTNiMDk4MTNmMWMyODc0NWI2YTNjODhmMjZmNDQyODM3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzczNzQ5NzdlMGI0NDlkYjkzMGI1NjJjOTJmZWIzYjJhZWE1ODYwMjA1ZTVjNDc5YWIzYmNiYTJiNzI0Yjg4MiIsInNlbGVjdGVkIjoiYzczNzQ5NzdlMGI0NDlkYjkzMGI1NjJjOTJmZWIzYjJhZWE1ODYwMjA1ZTVjNDc5YWIzYmNiYTJiNzI0Yjg4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvdW50Q29tcGxldGlvblN0YXRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjY2NWRlYmZkNmY4Y2RiMmQ4NjdmOTVhYjgyMTExMTFlYmI3NjEwNmJkNTNmZjk0OWI4YzkwYTA1MDI2YjdmMDIiLCJzZWxlY3RlZCI6IjY2NWRlYmZkNmY4Y2RiMmQ4NjdmOTVhYjgyMTExMTFlYmI3NjEwNmJkNTNmZjk0OWI4YzkwYTA1MDI2YjdmMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY291bnRDb21wbGV0aW9uU3RhdHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJzZWxlY3RlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb3VudENvbXBsZXRpb25TdGF0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0NWY0OTliMzEzZTUzYjMyM2IyZGI0OGRmZTY0NWEyN2FiMzAxNjBiNWQxY2JmZTM1ZjljM2UyZGJhY2UyYjVmIiwic2VsZWN0ZWQiOiI0NWY0OTliMzEzZTUzYjMyM2IyZGI0OGRmZTY0NWEyN2FiMzAxNjBiNWQxY2JmZTM1ZjljM2UyZGJhY2UyYjVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc2Yzg4MTlkYjYwMTM5ZDM0ZTMwYjRkN2E4MTc2ZWY2MTQxZGY1NzcyNmFlM2VlYjRiMmExZjFkNTg0NTYwODAiLCJzZWxlY3RlZCI6Ijc2Yzg4MTlkYjYwMTM5ZDM0ZTMwYjRkN2E4MTc2ZWY2MTQxZGY1NzcyNmFlM2VlYjRiMmExZjFkNTg0NTYwODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OWQ4ZWM0N2FhZjAxN2FkYjlmNzExYzFkODFiNDdjMjBkYmY3NGYzYWM5YmQ2MmRhZGQ0YWNlMTI2OTg2NDU0Iiwic2VsZWN0ZWQiOiI3OWQ4ZWM0N2FhZjAxN2FkYjlmNzExYzFkODFiNDdjMjBkYmY3NGYzYWM5YmQ2MmRhZGQ0YWNlMTI2OTg2NDU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM4ZjRiOTUwMjk1NGVlYTIxOGUyNmI0OTAyZGM3MzZmMTNkNWM1MDkwODBjMjc0NTNlMmY0NGNkMzliZGIyZjkiLCJzZWxlY3RlZCI6IjM4ZjRiOTUwMjk1NGVlYTIxOGUyNmI0OTAyZGM3MzZmMTNkNWM1MDkwODBjMjc0NTNlMmY0NGNkMzliZGIyZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjdlMjU5YTQyMzcxNzdiNmI5NjhlNjMwMTBiY2NlYTJjZDkwZDhiOWIxYTFiMDVmMDRjOTMyODhiM2Y2ZWY1NiIsInNlbGVjdGVkIjoiNjdlMjU5YTQyMzcxNzdiNmI5NjhlNjMwMTBiY2NlYTJjZDkwZDhiOWIxYTFiMDVmMDRjOTMyODhiM2Y2ZWY1NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyN2QwNTJiODhlNTczNmJkYTQ3NTFkZWMyYzk5Y2FhMTJhOWQ0YWUyNGVkZWYxYTVlZjU4M2M4MmI5MmM1Njk1Iiwic2VsZWN0ZWQiOiIyN2QwNTJiODhlNTczNmJkYTQ3NTFkZWMyYzk5Y2FhMTJhOWQ0YWUyNGVkZWYxYTVlZjU4M2M4MmI5MmM1Njk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMDZlMTZkYzNhNTdmZDg3Zjg0MTBlODQ5NjFlZWIzNmFhOGQzNGU2MDRmNDk4MWUzNWRmZGJmYjAxNTk5ZDBmIiwic2VsZWN0ZWQiOiIxMDZlMTZkYzNhNTdmZDg3Zjg0MTBlODQ5NjFlZWIzNmFhOGQzNGU2MDRmNDk4MWUzNWRmZGJmYjAxNTk5ZDBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q29tcGxldGlvblRhc2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDb21wbGV0aW9uVGFza3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsInNlbGVjdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldENvbXBsZXRpb25UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjOThkZjVlNjQzNzI0ZDI2NmE5MDc4MDI1YzZjNTY3YThiYmQ2MWExYjkwZWM2MmJkMjU0ZTk2NGIwZTZmMGY2Iiwic2VsZWN0ZWQiOiJjOThkZjVlNjQzNzI0ZDI2NmE5MDc4MDI1YzZjNTY3YThiYmQ2MWExYjkwZWM2MmJkMjU0ZTk2NGIwZTZmMGY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImFmYjM3NzJkYzUxM2VjMjk0NDY0MjE0M2Y5NjQwMDliZWUyNDAzMmRiMDYwYmRhYWI4Nzc4ZjNkNDU2ZTg4MGIiLCJzZWxlY3RlZCI6ImFmYjM3NzJkYzUxM2VjMjk0NDY0MjE0M2Y5NjQwMDliZWUyNDAzMmRiMDYwYmRhYWI4Nzc4ZjNkNDU2ZTg4MGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NWRmOTE2NmQ4NWIwYWFiYTQ0OWNhNWJmOTg2MzBmM2I5YTk2MWQ1Y2NhODVhMmUxZmIxODhiYTgzYzc1YzJhIiwic2VsZWN0ZWQiOiI5NWRmOTE2NmQ4NWIwYWFiYTQ0OWNhNWJmOTg2MzBmM2I5YTk2MWQ1Y2NhODVhMmUxZmIxODhiYTgzYzc1YzJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSIsInNlbGVjdGVkIjoiYjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhZGQ5NzFlNjg3MWY1M2E2MGZmNGViZWVlNzc3MGI0ZDJkN2U5N2Y3Y2YyZTQ2MjQwNGJkMGJmODU2MTEyOWZkIiwic2VsZWN0ZWQiOiJhZGQ5NzFlNjg3MWY1M2E2MGZmNGViZWVlNzc3MGI0ZDJkN2U5N2Y3Y2YyZTQ2MjQwNGJkMGJmODU2MTEyOWZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNzg3ODA1ZjM4Y2IzZTk2MGNkNTI3MjFmZjA2NmI3NWQ1ODhjNzI1MzlkZGRhMTYyOTQ5MWMxMjE5ZDA1ZmNkIiwic2VsZWN0ZWQiOiJiNzg3ODA1ZjM4Y2IzZTk2MGNkNTI3MjFmZjA2NmI3NWQ1ODhjNzI1MzlkZGRhMTYyOTQ5MWMxMjE5ZDA1ZmNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvblJvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjViM2E2OWJjMGNlMTI0YjRmMjMyMDcwMjU1Mzg2YjE5NTk5ZWNkNzc4ZGY5NGZmYzJmODAzODAwM2E5ZGQzYiIsInNlbGVjdGVkIjoiNjViM2E2OWJjMGNlMTI0YjRmMjMyMDcwMjU1Mzg2YjE5NTk5ZWNkNzc4ZGY5NGZmYzJmODAzODAwM2E5ZGQzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25Sb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY3YTBhYzcwM2JlNTk5ZDkxOWYzYjVkZWM5ZTUyNGY4Zjk0MTM1YmYwMzJjMGZiY2RkNjJkMTk3YzYyNTVkNmMiLCJzZWxlY3RlZCI6IjY3YTBhYzcwM2JlNTk5ZDkxOWYzYjVkZWM5ZTUyNGY4Zjk0MTM1YmYwMzJjMGZiY2RkNjJkMTk3YzYyNTVkNmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1Yjc0YTA0MzgzZDcxZWQyOGQyMjE1NTViYzRjZmIwOTliMDVkMTlmZTQ2YjE5MmVmNWRhM2UyYmUyYzllZWJkIiwic2VsZWN0ZWQiOiI1Yjc0YTA0MzgzZDcxZWQyOGQyMjE1NTViYzRjZmIwOTliMDVkMTlmZTQ2YjE5MmVmNWRhM2UyYmUyYzllZWJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMmQzN2UzNWIwZTJjMjY0Y2VkNzhjYmM2M2MyOGM0Nzc1NDNlNDM3MmQ1YTQ0YzA4MTRiNTE5OWRiM2M4YmZhIiwic2VsZWN0ZWQiOiIxMmQzN2UzNWIwZTJjMjY0Y2VkNzhjYmM2M2MyOGM0Nzc1NDNlNDM3MmQ1YTQ0YzA4MTRiNTE5OWRiM2M4YmZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaEhlYWRlckNvZGVMZW5zZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDdkMmYyYTNhMmQ5MjMwMmQwNDIwMWI0ZmY1MTEyY2EwZDBjZTU2NzI2OWExZTRlZmM4ZGZiOTczMTQ2MDlmMCIsInNlbGVjdGVkIjoiNDdkMmYyYTNhMmQ5MjMwMmQwNDIwMWI0ZmY1MTEyY2EwZDBjZTU2NzI2OWExZTRlZmM4ZGZiOTczMTQ2MDlmMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoSGVhZGVyQ29kZUxlbnNlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsInNlbGVjdGVkIjoiNzk3ZGQwNDk3MjY5OGQ3ZWVmMDEwMTFhYWUwY2ZhMDM5ZDAwNjZmMzkxMmNlODY5MTE4ZTFhM2FmMWE1YWMzZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hIZWFkZXJDb2RlTGVuc2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjExNzRkZWQ3MWQ3NWQ3MzQyMGY1YjRjOGI1YmIxMTVmZTNlMWFiZThiYzA4NDYyMjY2N2E3NzExYjA0YTY1NGYiLCJzZWxlY3RlZCI6IjExNzRkZWQ3MWQ3NWQ3MzQyMGY1YjRjOGI1YmIxMTVmZTNlMWFiZThiYzA4NDYyMjY2N2E3NzExYjA0YTY1NGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjI1YjBlNzA1MTFlY2YwM2YzOTlmOWY2OGEwMmI5MTUxYjVlYjM0YTk3MzI5YjE0NDc5YWJjNDhiYWMyZTgzYiIsInNlbGVjdGVkIjoiYjI1YjBlNzA1MTFlY2YwM2YzOTlmOWY2OGEwMmI5MTUxYjVlYjM0YTk3MzI5YjE0NDc5YWJjNDhiYWMyZTgzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwic2VsZWN0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMzM2IyNGFmNmM3MDVhYzhhMDM3Y2ZiZWUyNjJlMzZmNzk2NjJiZjhiNDM5OGFjYTQyNzZlYzdiNWNmNjEwNTEiLCJzZWxlY3RlZCI6ImMzM2IyNGFmNmM3MDVhYzhhMDM3Y2ZiZWUyNjJlMzZmNzk2NjJiZjhiNDM5OGFjYTQyNzZlYzdiNWNmNjEwNTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTJjNGU1YTFiYmU4ZTU4MzlmNmIwMmUyYmFkMWM0N2E3ZDkxN2Y4NDY5NWYxYTI4OWM5MGVmOTVjNTI5NjVjZCIsInNlbGVjdGVkIjoiZTJjNGU1YTFiYmU4ZTU4MzlmNmIwMmUyYmFkMWM0N2E3ZDkxN2Y4NDY5NWYxYTI4OWM5MGVmOTVjNTI5NjVjZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDE0NGYxNDJlZmUxMzBiYTM0MGFlY2Y1YzcxMDUzMDAwNGJiNGU5Y2Q5NTliNWZlYjI1MThiNTgwYTdjOGM1NSIsInNlbGVjdGVkIjoiZDE0NGYxNDJlZmUxMzBiYTM0MGFlY2Y1YzcxMDUzMDAwNGJiNGU5Y2Q5NTliNWZlYjI1MThiNTgwYTdjOGM1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUubG9hZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5sb2FkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImI1YmI3N2EzODE3NTJkYzQ2MmExNzc5MzRjYjY0NWU3OTc5YTY4YjcwMzc0NDMxZGY0MGMxZjhiZTZmNWQ0ZGIiLCJzZWxlY3RlZCI6ImI1YmI3N2EzODE3NTJkYzQ2MmExNzc5MzRjYjY0NWU3OTc5YTY4YjcwMzc0NDMxZGY0MGMxZjhiZTZmNWQ0ZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLmxvYWRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDQzN2Q3YTUwOTc2NWJkMjY0MmExZWMwY2Y2MTllNjY4YWFkOTQzYzA3NGMzZTQ5YjRlNmE4ZWIyZGMyNGM3NSIsInNlbGVjdGVkIjoiMDQzN2Q3YTUwOTc2NWJkMjY0MmExZWMwY2Y2MTllNjY4YWFkOTQzYzA3NGMzZTQ5YjRlNmE4ZWIyZGMyNGM3NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmZDFmY2YzNzc4ZWZhNDQyNTJhMWNmYmNjNmM2MmE5MzIzMjYzNzM5MzM5YWUxNmEwZjQ3ZjBlMTZmNzE5M2UzIiwic2VsZWN0ZWQiOiJmZDFmY2YzNzc4ZWZhNDQyNTJhMWNmYmNjNmM2MmE5MzIzMjYzNzM5MzM5YWUxNmEwZjQ3ZjBlMTZmNzE5M2UzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDA0Njk5YmFmNDJjZGNlMTYzNWYwNDAwYmYwODhmNWM3NGViNmIwZjc3ODAxNTZmNDQ1NGZjMjJlNzY5M2E0MiIsInNlbGVjdGVkIjoiZDA0Njk5YmFmNDJjZGNlMTYzNWYwNDAwYmYwODhmNWM3NGViNmIwZjc3ODAxNTZmNDQ1NGZjMjJlNzY5M2E0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwic2VsZWN0ZWQiOiJhZjNkOTAxY2FlNzEyNjkxZjE4ZDdkOGRmNGJkNGFjNDhjZDBhMGY5NGI0ZTRiYmMyOTQ3Mzk1ZTU4MjcwOGNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjAyMjc2MzMyYTIyMDg5YjBiNTYzYjFmMzQ0OGZjY2M3YzdkYjlhMzU3ZjdmYWVkZmViNmNlZWE1ZGY0ODgzYzAiLCJzZWxlY3RlZCI6IjAyMjc2MzMyYTIyMDg5YjBiNTYzYjFmMzQ0OGZjY2M3YzdkYjlhMzU3ZjdmYWVkZmViNmNlZWE1ZGY0ODgzYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzZiOTg4NGYxZmVhMjQ2NGViOWYyNzczNzdlMGNhMTdlYjFiODZmMTQ0ZWU0ZDY3MWQyOTMwNmNhNGQ2MzFkYyIsInNlbGVjdGVkIjoiYzZiOTg4NGYxZmVhMjQ2NGViOWYyNzczNzdlMGNhMTdlYjFiODZmMTQ0ZWU0ZDY3MWQyOTMwNmNhNGQ2MzFkYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmVjNDY4NmI5ZTE4NTljNWJmYmNiZWJlM2E2MTI3ZjlmNjMwYWNmYWRjNTkxYmQ4NDE4YjRhZGVlODQ0MGY5ZiIsInNlbGVjdGVkIjoiZmVjNDY4NmI5ZTE4NTljNWJmYmNiZWJlM2E2MTI3ZjlmNjMwYWNmYWRjNTkxYmQ4NDE4YjRhZGVlODQ0MGY5ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlJvb3RDb21wbGV0aW9uQ2FjaGUucmVmcmVzaFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUm9vdENvbXBsZXRpb25DYWNoZS5yZWZyZXNoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNkMDdiYmExNTgwM2JkZjg3ZTFmYTg4NDdkNjY1YzdlNDlmMzc1M2U4ZTFhNWM1OGJhNTk0NWIxY2JhNGZlMTIiLCJzZWxlY3RlZCI6ImNkMDdiYmExNTgwM2JkZjg3ZTFmYTg4NDdkNjY1YzdlNDlmMzc1M2U4ZTFhNWM1OGJhNTk0NWIxY2JhNGZlMTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJSb290Q29tcGxldGlvbkNhY2hlLnJlZnJlc2hcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMmZkNGZjOWUxMDFmZjBmYjcxOTgzZWFkYTg3N2EzOTNmZTJhMzMzZjFiMzMwZmU0YzQ2ZGZkN2RmNTdiNDhiMyIsInNlbGVjdGVkIjoiMmZkNGZjOWUxMDFmZjBmYjcxOTgzZWFkYTg3N2EzOTNmZTJhMzMzZjFiMzMwZmU0YzQ2ZGZkN2RmNTdiNDhiMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjMjUzYjVmODBmNzNlZWQ3Yzc3MzRhMDM2MDdhNzhlZDNiMDFiZWJiOWU1NjliZWZhYTg0NGQ5NjNlZWM2ZGI3Iiwic2VsZWN0ZWQiOiJjMjUzYjVmODBmNzNlZWQ3Yzc3MzRhMDM2MDdhNzhlZDNiMDFiZWJiOWU1NjliZWZhYTg0NGQ5NjNlZWM2ZGI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzlkOGVjNDdhYWYwMTdhZGI5ZjcxMWMxZDgxYjQ3YzIwZGJmNzRmM2FjOWJkNjJkYWRkNGFjZTEyNjk4NjQ1NCIsInNlbGVjdGVkIjoiNzlkOGVjNDdhYWYwMTdhZGI5ZjcxMWMxZDgxYjQ3YzIwZGJmNzRmM2FjOWJkNjJkYWRkNGFjZTEyNjk4NjQ1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImUyMjIyMGNjYjc2YWQ4YmQzYjE4NjA4ZTI5MGFlNzU4ZDM0OGMyZWFkMzI5MDQxMmUyMWIwN2QxYzIxODgyMTYiLCJzZWxlY3RlZCI6ImUyMjIyMGNjYjc2YWQ4YmQzYjE4NjA4ZTI5MGFlNzU4ZDM0OGMyZWFkMzI5MDQxMmUyMWIwN2QxYzIxODgyMTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZGRkMWE0N2JiOTFjNWVmODE0MGE0MjI5NWUyZTRkMTMxMDk3NGM1ZmE0MWU4NTM5NGExYTc3MTUzZWU3ZGNhNCIsInNlbGVjdGVkIjoiZGRkMWE0N2JiOTFjNWVmODE0MGE0MjI5NWUyZTRkMTMxMDk3NGM1ZmE0MWU4NTM5NGExYTc3MTUzZWU3ZGNhNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZhMTZjMTgyOTcxNTkwYmRlODEyNWI1NTA3YWVjMWQ0MDgzOTgyYTRjNjUwZTY5ZTFhMGM1MTg0YjhhZjk1YyIsInNlbGVjdGVkIjoiNTZhMTZjMTgyOTcxNTkwYmRlODEyNWI1NTA3YWVjMWQ0MDgzOTgyYTRjNjUwZTY5ZTFhMGM1MTg0YjhhZjk1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUNvbXBsZXRlZFRvZG9UYXNrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlQ29tcGxldGVkVG9kb1Rhc2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJzZWxlY3RlZCI6Ijc5N2RkMDQ5NzI2OThkN2VlZjAxMDExYWFlMGNmYTAzOWQwMDY2ZjM5MTJjZTg2OTExOGUxYTNhZjFhNWFjM2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVDb21wbGV0ZWRUb2RvVGFza3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiNjkxMGNjYThiODU3ZmY3ZGQ1ZGI4NDUyODU2NWY1MjMzYTczMzc1NDUxN2RiMjAyZmNlYzhiMGE4NDM3NTUzIiwic2VsZWN0ZWQiOiJiNjkxMGNjYThiODU3ZmY3ZGQ1ZGI4NDUyODU2NWY1MjMzYTczMzc1NDUxN2RiMjAyZmNlYzhiMGE4NDM3NTUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWZiMzc3MmRjNTEzZWMyOTQ0NjQyMTQzZjk2NDAwOWJlZTI0MDMyZGIwNjBiZGFhYjg3NzhmM2Q0NTZlODgwYiIsInNlbGVjdGVkIjoiYWZiMzc3MmRjNTEzZWMyOTQ0NjQyMTQzZjk2NDAwOWJlZTI0MDMyZGIwNjBiZGFhYjg3NzhmM2Q0NTZlODgwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTVkZjkxNjZkODViMGFhYmE0NDljYTViZjk4NjMwZjNiOWE5NjFkNWNjYTg1YTJlMWZiMTg4YmE4M2M3NWMyYSIsInNlbGVjdGVkIjoiOTVkZjkxNjZkODViMGFhYmE0NDljYTViZjk4NjMwZjNiOWE5NjFkNWNjYTg1YTJlMWZiMTg4YmE4M2M3NWMyYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsInNlbGVjdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSIsInNlbGVjdGVkIjoiYjExZTlhNzM0OTI2ZTJmMWYzOTQ2MDI2NDY5MmE5YWZlM2Q2Yzk1MWVmMjAyM2JkNmI3NjE4NWE0NDg5NWFkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjE3ZTdjNjFiY2ZmYWUwMjQ0ZTgwZGJkYzgwZjEyMDNmZGY2MGQ0NmEyOTQ1MTg5YjdmZWViNDU2OThmNzY4NyIsInNlbGVjdGVkIjoiMjE3ZTdjNjFiY2ZmYWUwMjQ0ZTgwZGJkYzgwZjEyMDNmZGY2MGQ0NmEyOTQ1MTg5YjdmZWViNDU2OThmNzY4NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1Jvb3RGb3JTb3VyY2VGaWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI3ODc4MDVmMzhjYjNlOTYwY2Q1MjcyMWZmMDY2Yjc1ZDU4OGM3MjUzOWRkZGExNjI5NDkxYzEyMTlkMDVmY2QiLCJzZWxlY3RlZCI6ImI3ODc4MDVmMzhjYjNlOTYwY2Q1MjcyMWZmMDY2Yjc1ZDU4OGM3MjUzOWRkZGExNjI5NDkxYzEyMTlkMDVmY2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jUm9vdEZvclNvdXJjZUZpbGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY1YjNhNjliYzBjZTEyNGI0ZjIzMjA3MDI1NTM4NmIxOTU5OWVjZDc3OGRmOTRmZmMyZjgwMzgwMDNhOWRkM2IiLCJzZWxlY3RlZCI6IjY1YjNhNjliYzBjZTEyNGI0ZjIzMjA3MDI1NTM4NmIxOTU5OWVjZDc3OGRmOTRmZmMyZjgwMzgwMDNhOWRkM2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NSb290Rm9yU291cmNlRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlZjFjNzA4NDk4YjVhOWIwYjAwNDBmMWU4M2MyMDA2ZmNjNjg2ZDg4MjQzODBlNzZjOTE1NjEyOTlmNDAwMjFkIiwic2VsZWN0ZWQiOiJlZjFjNzA4NDk4YjVhOWIwYjAwNDBmMWU4M2MyMDA2ZmNjNjg2ZDg4MjQzODBlNzZjOTE1NjEyOTlmNDAwMjFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJzZWxlY3RlZCI6ImRlNjhjYzEzZWU2NDI1MDViOGVkM2YzOGY4ZTVhMzEzMGQwZjdlODczNjM1MWZmMTc0Nzg2NzFmZjc1OWQ5M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZTZlZWY1MmQxYzRhNWY3M2YyNTEyZDJhYjk2NjUzYjcyYTUzNTcxNGE4MDQ5OGVmOTJmYTMxZTY3OWViZjY3Iiwic2VsZWN0ZWQiOiIzZTZlZWY1MmQxYzRhNWY3M2YyNTEyZDJhYjk2NjUzYjcyYTUzNTcxNGE4MDQ5OGVmOTJmYTMxZTY3OWViZjY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsInNlbGVjdGVkIjoiNzVmMGZhOWFiZGY1MDQyNjRkNzNlM2QxYzc4ZTAwOWFjZDM0YmJkY2U0OWJiOWMzMGYxYmViOWJkNGFmMTNhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkOTIwODc0MDkzY2NjMTc3NzkyZmE1NmRmMmRkMzFiYzU4OGRkNjQ2NGY3YzkyNjU3NmU3Nzk1MTk1NjFjNDAzIiwic2VsZWN0ZWQiOiJkOTIwODc0MDkzY2NjMTc3NzkyZmE1NmRmMmRkMzFiYzU4OGRkNjQ2NGY3YzkyNjU3NmU3Nzk1MTk1NjFjNDAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1Iiwic2VsZWN0ZWQiOiJlOTRlZDgwN2MxYjhiNWY2ZDJhZmUyMWQ0NjM2ZDdmMWUxY2Q1MDE1MzQzZTJmNzFhNjIxZTcyZDI4NGMwNWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGFpcmVkTURQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQYWlyZWRNRFBhdGhcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsInNlbGVjdGVkIjoiODhkMmY0YmRiOTk4YTc2ZTI3MjBlN2IwOTExODQ2MGJlNWYxMWZiY2M5MmZjZjA2MTE1YzU0MTM2MDdmNWE2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBhaXJlZE1EUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
