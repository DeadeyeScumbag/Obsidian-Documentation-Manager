---
fileName: "[documentActions.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentActions.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[createMissingHealthDocument](src/views/createMissingHealthDocument.md)"
  - "[dashboardDocumentMessages](src/views/dashboardDocumentMessages.md)"
  - "[dashboardHealthMessages](src/views/dashboardHealthMessages.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentPair](src/views/documentPair.md)"
  - "[documentProperties](src/views/documentProperties.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[healthIssueEdits](src/views/healthIssueEdits.md)"
  - "[restoreDocument](src/views/restoreDocument.md)"
---
# openBugLink
---
<!-- id:functionDescription -->
Opens a dashboard bug target.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4cb5039bfdaf3de8eb015931273eee55f7bf8c633c7cbe2dede687641d033560 -->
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
<!-- id:propsTable.bug -->
<tr>
<!-- id:propsTable.bug.name -->
<td style="vertical-align: middle;"><code>bug</code></td>
<!-- /id:propsTable.bug.name -->
<!-- id:propsTable.bug.type -->
<td style="vertical-align: middle; text-align: center;"><code>DashboardBug</code></td>
<!-- /id:propsTable.bug.type -->
<!-- id:propsTable.bug.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.bug.req -->
<!-- id:propsTable.bug.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.bug.default -->
<!-- id:propsTable.bug.desciption -->
<td style="vertical-align: middle;">The selected bug.</td>
<!-- /id:propsTable.bug.desciption -->
</tr>
<!-- /id:propsTable.bug -->
<!-- id:propsTable.locationIndex -->
<tr>
<!-- id:propsTable.locationIndex.name -->
<td style="vertical-align: middle;"><code>locationIndex</code></td>
<!-- /id:propsTable.locationIndex.name -->
<!-- id:propsTable.locationIndex.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.locationIndex.type -->
<!-- id:propsTable.locationIndex.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.locationIndex.req -->
<!-- id:propsTable.locationIndex.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.locationIndex.default -->
<!-- id:propsTable.locationIndex.desciption -->
<td style="vertical-align: middle;">The selected location index.</td>
<!-- /id:propsTable.locationIndex.desciption -->
</tr>
<!-- /id:propsTable.locationIndex -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>BugLinkTarget</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The target to open.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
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
<td style="vertical-align: middle;">The workspace project root.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.documentationRoot -->
<tr>
<!-- id:propsTable.documentationRoot.name -->
<td style="vertical-align: middle;"><code>documentationRoot</code></td>
<!-- /id:propsTable.documentationRoot.name -->
<!-- id:propsTable.documentationRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentationRoot.type -->
<!-- id:propsTable.documentationRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documentationRoot.req -->
<!-- id:propsTable.documentationRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentationRoot.default -->
<!-- id:propsTable.documentationRoot.desciption -->
<td style="vertical-align: middle;">The documentation root.</td>
<!-- /id:propsTable.documentationRoot.desciption -->
</tr>
<!-- /id:propsTable.documentationRoot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await openBugLink(bug, locationIndex, target, projectRoot, documentationRoot);
```
<!-- /id:example -->
<!-- odm:example-hash:a28bdd843d789ff830dc4fe68fd2706946e9120b1f19406fdc0ee3835f4a37a9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.env.openExternal`, `vscode.Uri.parse`, `isInsideRoot`, `vscode.workspace.openTextDocument`, `vscode.Uri.file`, `getObsidianUri`, `console.error`, `vscode.commands.executeCommand`, `vscode.window.showWarningMessage`, `Math.max`, `Math.min`, `vscode.window.showTextDocument`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:520438a5d666efb956d08e0ea3bcfa214576b3185b04d1e227fa499bad6c0363 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The GitHub issue is no longer available.`, `The GitHub issue could not be opened.`, `The bug location is no longer available.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:a452417c47a2b36f9bc7c4adec334059423a444dcb846c5f266bdc1f45b076aa -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `./bugDashboard`, `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:3c06a54b509778279e852264a8585c593dfe8528a863d9fa446d4fd0c66e93ea -->



---
<br>
<br>


# openProjectHealthFile
---
<!-- id:functionDescription -->
Opens a project health file at the reported line.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2138c13f62e993b0862494b8946dec868b42fb3a568659a8eff7396f15feaada -->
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
<td style="vertical-align: middle;">The project file to open.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.line -->
<tr>
<!-- id:propsTable.line.name -->
<td style="vertical-align: middle;"><code>line</code></td>
<!-- /id:propsTable.line.name -->
<!-- id:propsTable.line.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.line.type -->
<!-- id:propsTable.line.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.line.req -->
<!-- id:propsTable.line.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.line.default -->
<!-- id:propsTable.line.desciption -->
<td style="vertical-align: middle;">The source line.</td>
<!-- /id:propsTable.line.desciption -->
</tr>
<!-- /id:propsTable.line -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await openProjectHealthFile(filePath, line);
```
<!-- /id:example -->
<!-- odm:example-hash:860921a919a3ec4cc48e186f6310c3b58744e3d5686a962dd7b967034d57ddd5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.workspace.openTextDocument`, `vscode.Uri.file`, `Math.max`, `Math.min`, `vscode.window.showTextDocument`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5a7d271f631290582e25ee7b7a6cdf2bac053363cee6387a3595b660345ee377 -->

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


# getActiveDocIdentity
---
<!-- id:functionDescription -->
Identifies the active document or non-text editor.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8520d11d8bf3cf66224e0caee5a33f05d9b1e5d6f6f9093ebc43d38ac569b63e -->

<!-- id:returns -->
### Returns: vscode.TextDocument | vscode.TabInputText | vscode.TabInputCustom | vscode.TabInputWebview | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The active document or tab input.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9c5f469cab71db075fc370778172acb039ae8a262d7910bf567e63a1935fd8ee -->

<!-- id:example -->
### Usage example

```ts
const result = getActiveDocIdentity();
// result: vscode.TextDocument | vscode.TabInputText | vscode.TabInputCustom | vscode.TabInputWebview | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:9066035eca574e24edb84ad8f37c83760f6e9c171a7e053347d76d018de98b23 -->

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


# isMDWebviewPreviewActive
---
<!-- id:functionDescription -->
Checks whether a Markdown webview preview has focus.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5523bd417e0048968b0351fad08076dd78274930c2068e0b9dbec84554fddd0d -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether its file cannot be identified through the tab API.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:79e577c063ad1d88377e7a41086cac41cb2259bd94f3ea468f2aafc5a4d6b406 -->

<!-- id:example -->
### Usage example

```ts
const result = isMDWebviewPreviewActive();
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:7a849296b1e6e1660df82160c50c18a512746951671557090b1b26b6d10f2068 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocIdentity`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:643a27aff458f58a029196f4b57b725ea187077126237e1e5855656af2e8f23f -->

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


# resolveDocPair
---
<!-- id:functionDescription -->
Resolves the active source or paired Markdown document to its watched file pair.
<!-- /id:functionDescription -->
<!-- odm:description-hash:dc89ee41e948c6ed62be8ba750cb6fd52938224d91ce7fce0a48f1238f429cca -->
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
<td style="vertical-align: middle; text-align: center;"><code>vscode.TextDocument | undefined</code></td>
<!-- /id:propsTable.document.type -->
<!-- id:propsTable.document.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.document.req -->
<!-- id:propsTable.document.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.document.default -->
<!-- id:propsTable.document.desciption -->
<td style="vertical-align: middle;">The active document.</td>
<!-- /id:propsTable.document.desciption -->
</tr>
<!-- /id:propsTable.document -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;DocumentPair | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The pair, or undefined for an unsupported document.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:a53473853f79de810853c58b28d5d43e64a2c0d7b59748144071c03a244b4f15 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await resolveDocPair(document);
// result: DocumentPair | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:c77b62a064d4a0ae8c6a1e39c5327e9c6519cec5baeed6066cc133696465d68f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[
        "typescript",
        "typescriptreact",
        "javascript",
        "javascriptreact",
      ].includes`, `isWatchedFile`, `shouldIgnorePath`, `getPairedMDPath`, `isInsideRoot`, `path.extname(filePath).toLowerCase`, `path.extname`, `getRelPath`, `isSourceEntryRoot`, `candidates.add`, `getDocRelativePath`, `path.relative`, `relative.startsWith`, `path.isAbsolute`, `path.join`, `path.dirname`, `path.basename`, `fs.readdir`, `isMissingFileError`, `entry.toLowerCase`, `lowerEntry.endsWith`, `item.toLowerCase`, `projectRelative.startsWith`, `path.resolve`, `repExt`, `(await fs.stat(candidate)).isFile`, `fs.stat`, `matches.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fbe63df817ae6aaa6ba1ba7ade587b421f76bd8d647908f17b1be59d9f639281 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `No watched source file matches this Markdown document.`, `Multiple watched source files match this Markdown document.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:82f2a468e1f2e6650fa14374e49398ff8d2ef84a6dc7981568bb009596b8ab6e -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/fileWatchers`, `../editorFeatures`, `../fileSync/paths`, `../config`, `node:path`, `../config/sourceEntries`, `node:fs/promises`, `../fileSync/errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:77ac6b1e686f8924a3f46b1321e7073896139105d6fe7633234ce941e01e98f5 -->



---
<br>
<br>


# getActiveDocPair
---
<!-- id:functionDescription -->
Resolves the active pair and rejects changes while it is being resolved.
<!-- /id:functionDescription -->
<!-- odm:description-hash:aea953ed385f3f8571bf2aa96cb9e30af551abeb1551daeaee05ad01faf5875b -->

<!-- id:returns -->
### Returns: Promise&lt;DocumentPair | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The active pair, if available.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:34f1b13f3f8098b344842a713e17eebef7482e4603ebabb0545234793ae31055 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
const result = await getActiveDocPair();
// result: DocumentPair | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:bc929cef5fb74180abf9026fbc54bd734e1dce2fbc5f06e90e888487abe16101 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocIdentity`, `isMDWebviewPreviewActive`, `vscode.workspace.openTextDocument`, `resolveDocPair`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c7b4a40500b8d1174478d16920cc7a6046f73d9a636d6697c1de8b5cb6e6867e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The Markdown preview file cannot be verified. Open its source to make changes.`, `The active file changed. Refresh the panel.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c08e75c8d7d82efe91d69608f1750af757ebadf1f03e9234631e4eabbbe28d74 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# isDocumentEditorActive
---
<!-- id:functionDescription -->
Determines if the active document editor is currently active.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e3251853407dc9cdcacf8bfa1e96c794c4ad0a9fbbbe3e329914acf2c2656a2f -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
`true` if the active document editor is currently active, otherwise `false`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8f63c14d25250bf134e58a474a32bffa828e8cf9dac9a69b751763df43de01b1 -->

<!-- id:example -->
### Usage example

```ts
const result = isDocumentEditorActive();
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:11ae9e71815f5fb022133531c5d87cc56efd5d6a13d3435ada6766eeeef59cbe -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocIdentity`, `getEditorDoc`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b0743de6413d235afd1496b5a6050012268b75a3261bf24b2a21e89166c6e20b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../fileSync/editorDocumentContext`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b08a0fd0e3b4ad10ad29086b57b681a1fbb0272b81a211e14f61b21baa0ada5b -->



---
<br>
<br>


# getDashboardDocPair
---
<!-- id:functionDescription -->
Resolves the document pair for the active dashboard webview, if available.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5855b19d31c66f68ad3c759a53f5688ea0265cdc45c1166153cd257e18caa2a8 -->

<!-- id:returns -->
### Returns: Promise&lt;DocumentPair | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The resolved document pair, if available.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0f55ba12864ceb6ffe9af2ef343c84bc1e5d0d054b0325b6845ab50afca0d8c9 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
const result = await getDashboardDocPair();
// result: DocumentPair | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:def4656fc8f57810f0bec99d1d7d38ae79c0a94cd0b88280ad430d83b0f3681c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocIdentity`, `getActiveDocPair`, `getEditorDoc`, `vscode.workspace.openTextDocument`, `vscode.Uri.file`, `resolveDocPair`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:450ff134dba495ee4bf91a2cbe0e373093d6fee7c1fe7bffc60ca505c6a7b8c7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The active file changed. Refresh the panel.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:df1d9d5740b804209316909e06a8ed1ffd082abaa6ed75779a6efd712f555707 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../fileSync/editorDocumentContext`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b08a0fd0e3b4ad10ad29086b57b681a1fbb0272b81a211e14f61b21baa0ada5b -->



---
<br>
<br>


# saveTask
---
<!-- id:functionDescription -->
Updates and saves a task in the active document pair's Markdown file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6de2e718e6fb8fa134e4726810a3dca844d54620b63e96109db1b91bef916dd1 -->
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
<td style="vertical-align: middle;">The paired Markdown file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.line -->
<tr>
<!-- id:propsTable.line.name -->
<td style="vertical-align: middle;"><code>line</code></td>
<!-- /id:propsTable.line.name -->
<!-- id:propsTable.line.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.line.type -->
<!-- id:propsTable.line.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.line.req -->
<!-- id:propsTable.line.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.line.default -->
<!-- id:propsTable.line.desciption -->
<td style="vertical-align: middle;">The zero-based task line.</td>
<!-- /id:propsTable.line.desciption -->
</tr>
<!-- /id:propsTable.line -->
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The expected original task line.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
<!-- id:propsTable.checked -->
<tr>
<!-- id:propsTable.checked.name -->
<td style="vertical-align: middle;"><code>checked</code></td>
<!-- /id:propsTable.checked.name -->
<!-- id:propsTable.checked.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.checked.type -->
<!-- id:propsTable.checked.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.checked.req -->
<!-- id:propsTable.checked.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.checked.default -->
<!-- id:propsTable.checked.desciption -->
<td style="vertical-align: middle;">The desired checked state.</td>
<!-- /id:propsTable.checked.desciption -->
</tr>
<!-- /id:propsTable.checked -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the task is saved.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:25fbec794b4efd01cae43981eb73ca725ec88b61ddc70686e48b6468472c8b86 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await saveTask(targetPath, line, source, checked);
```
<!-- /id:example -->
<!-- odm:example-hash:71f712592649e336ab9f6e8237f44c18ba28ccd4f4a3b1c86837c919118ef88c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocPair`, `isInsideRoot`, `getRelPath`, `resInRoot`, `fs.lstat`, `stats.isFile`, `stats.isSymbolicLink`, `vscode.workspace.openTextDocument`, `vscode.Uri.file`, `document.lineAt`, `getCompletionTasks`, `matchesDocPair`, `getActiveDocIdentity`, `document.getText`, `fs.readFile`, `applyTaskEdit`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:04b8c33fc253f87e32d946cbcc883103400d582e5d47696e276ae40ef2ef1b61 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The active file changed. Reload the task list.`, `The paired Markdown file is outside the documentation root.`, `The paired Markdown file is not a regular file.`, `Save the Markdown file in VS Code before changing its tasks.`, `The task changed in the Markdown file. Refresh and try again.`, `The Markdown file changed. Refresh and try again.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:e13e88c584f73e6fc1e6fcbe9087872c7861b9c1bb5280871c904504320bc231 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../editorFeatures`, `../fileSync/paths`, `../config`, `node:fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:65a77ed448429f738db8a129cee77beec2288af5ba4b7da32337dfaa9b602523 -->



---
<br>
<br>


# openInObsidian
---
<!-- id:functionDescription -->
Opens the active document pair's Markdown file in Obsidian.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2832179eb1b27e6313c8d7e14d1694c189e9ff6f7487a98d7358e492f62d8ff2 -->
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
<td style="vertical-align: middle;">The expected paired Markdown path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the external URI is opened.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:20c25ff7d57c65c7f874b6fffd6a65ed685c7ed020bcf3ec638c9d2ea0e48706 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await openInObsidian(targetPath);
```
<!-- /id:example -->
<!-- odm:example-hash:1cbc8f0f744472d838d8829cc2d55703d7edb821a413ca1914fddd0a46b8d6c8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocPair`, `readCompletionStats`, `matchesDocPair`, `vscode.env.openExternal`, `vscode.Uri.parse`, `getObsidianUri`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7e8a90eede0cfe33eb3e35164f9268d2def92ae11c764907201702c3b30b8565 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The active file changed. Refresh the panel.`, `The paired Markdown file is not available.`, `Obsidian could not be opened.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c4a27c2ffdeadbf218039d02264909ab7749704469feecf7feb20a51ce18209c -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../editorFeatures`, `../editorFeatures/obsidianUri`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:eb0130a3358db3716981e2206d9042fade7550ad7b3d3554fbcecf7e11a6fa89 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eSIsIiMgZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5JZGVudGlmaWVzIHRoZSBhY3RpdmUgZG9jdW1lbnQgb3Igbm9uLXRleHQgZWRpdG9yLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6ODUyMGQxMWQ4YmYzY2Y2NjIyNGUwY2FlZTVhMzNmMDVkOWIxZTVkNmY2ZjkwOTNlYmM0M2QzOGFjNTY5YjYzZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHZzY29kZS5UZXh0RG9jdW1lbnQgfCB2c2NvZGUuVGFiSW5wdXRUZXh0IHwgdnNjb2RlLlRhYklucHV0Q3VzdG9tIHwgdnNjb2RlLlRhYklucHV0V2VidmlldyB8IHVuZGVmaW5lZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBhY3RpdmUgZG9jdW1lbnQgb3IgdGFiIGlucHV0LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6OWM1ZjQ2OWNhYjcxZGIwNzVmYzM3MDc3ODE3MmFjYjAzOWFlOGEyNjJkNzkxMGJmNTY3ZTYzYTE5MzVmZDhlZSAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbmNvbnN0IHJlc3VsdCA9IGdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHkoKTtcbi8vIHJlc3VsdDogdnNjb2RlLlRleHREb2N1bWVudCB8IHZzY29kZS5UYWJJbnB1dFRleHQgfCB2c2NvZGUuVGFiSW5wdXRDdXN0b20gfCB2c2NvZGUuVGFiSW5wdXRXZWJ2aWV3IHwgdW5kZWZpbmVkXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6OTIxZTU4MGMyODhkMTc4MzViNjU1ZTVmYmZkZjk2NGQ3YzE0NWRmMGNlOGZlYjc4YjYwMGQxOTEzYTYzMzU3ZiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYHZzY29kZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjcgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJyZXNvbHZlRG9jdW1lbnRQYWlyIiwiIyByZXNvbHZlRG9jdW1lbnRQYWlyXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlc29sdmVzIHRoZSBhY3RpdmUgc291cmNlIG9yIHBhaXJlZCBNYXJrZG93biBkb2N1bWVudCB0byBpdHMgd2F0Y2hlZCBmaWxlIHBhaXIuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDpkYzg5ZWU0MWU5NDhjNmVkNjJiZThiYTc1MGNiNmZkNTI5MzgyMjRkOTFjZTdmY2UwYTQ4ZjEyMzhmNDI5Y2NhIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmRvY3VtZW50PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT52c2NvZGUuVGV4dERvY3VtZW50IHwgdW5kZWZpbmVkPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBhY3RpdmUgZG9jdW1lbnQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O0RvY3VtZW50UGFpciB8IHVuZGVmaW5lZCZndDtcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgcGFpciwgb3IgdW5kZWZpbmVkIGZvciBhbiB1bnN1cHBvcnRlZCBkb2N1bWVudC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmE1MzQ3Mzg1M2Y3OWRlODEwODUzYzU4YjI4ZDVkNDNlNjRhMmMwZDdiNTk3NDgxNDQwNzFjMDNhMjQ0YjRmMTUgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSdW4gaW5zaWRlIGFuIGFzeW5jIGZ1bmN0aW9uLlxuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gYXdhaXQgcmVzb2x2ZURvY3VtZW50UGFpcihkb2N1bWVudCk7XG4vLyByZXN1bHQ6IERvY3VtZW50UGFpciB8IHVuZGVmaW5lZFxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjhkMGY4N2I0YTE1ODhjMGZmOGQ1NjJmMzQ3ODgzNzFmNTQ1ZTA2ZWRiY2YwYWQ3MjNkYzJlZmQ1NmNkYjg2ZWYgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBbXG4gICAgICAgIFwidHlwZXNjcmlwdFwiLFxuICAgICAgICBcInR5cGVzY3JpcHRyZWFjdFwiLFxuICAgICAgICBcImphdmFzY3JpcHRcIixcbiAgICAgICAgXCJqYXZhc2NyaXB0cmVhY3RcIixcbiAgICAgIF0uaW5jbHVkZXNgLCBgaXNXYXRjaGVkRmlsZWAsIGBzaG91bGRJZ25vcmVQYXRoYCwgYGdldFBhaXJlZE1hcmtkb3duUGF0aGAsIGBpc0luc2lkZVJvb3RgLCBgcGF0aC5leHRuYW1lKGZpbGVQYXRoKS50b0xvd2VyQ2FzZWAsIGBwYXRoLmV4dG5hbWVgLCBgZ2V0UmVsUGF0aGAsIGBpc1NvdXJjZUVudHJ5Um9vdGAsIGBjYW5kaWRhdGVzLmFkZGAsIGBnZXREb2NSZWxhdGl2ZVBhdGhgLCBgcGF0aC5yZWxhdGl2ZWAsIGByZWxhdGl2ZS5zdGFydHNXaXRoYCwgYHBhdGguaXNBYnNvbHV0ZWAsIGBwYXRoLmpvaW5gLCBgcGF0aC5kaXJuYW1lYCwgYHBhdGguYmFzZW5hbWVgLCBgZnMucmVhZGRpcmAsIGBpc01pc3NpbmdGaWxlRXJyb3JgLCBgZW50cnkudG9Mb3dlckNhc2VgLCBgbG93ZXJFbnRyeS5lbmRzV2l0aGAsIGBpdGVtLnRvTG93ZXJDYXNlYCwgYHByb2plY3RSZWxhdGl2ZS5zdGFydHNXaXRoYCwgYHBhdGgucmVzb2x2ZWAsIGByZXBFeHRgLCBgKGF3YWl0IGZzLnN0YXQoY2FuZGlkYXRlKSkuaXNGaWxlYCwgYGZzLnN0YXRgLCBgbWF0Y2hlcy5wdXNoYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6YTFiYjJhN2VkNGEyMTJjMmNkMDg3ODk5OTEyNDMxYjViNTA5NjY1Njc5YTBjZmFmZmEwMTcyZjhkMTIwMjcwZSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIHRocm93IG1lc3NhZ2VzOiBgTm8gd2F0Y2hlZCBzb3VyY2UgZmlsZSBtYXRjaGVzIHRoaXMgTWFya2Rvd24gZG9jdW1lbnQuYCwgYE11bHRpcGxlIHdhdGNoZWQgc291cmNlIGZpbGVzIG1hdGNoIHRoaXMgTWFya2Rvd24gZG9jdW1lbnQuYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjo4MmYyYTQ2OGUxZjJlNjY1MGZhMTQzNzRlNDkzOThmZjhkMmVmODRhNmRjNzk4MTU2OGJiMDA5NTk2YjhhYjZlIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uL2ZpbGVTeW5jL2ZpbGVXYXRjaGVyc2AsIGAuLi9lZGl0b3JGZWF0dXJlc2AsIGAuLi9maWxlU3luYy9wYXRoc2AsIGAuLi9jb25maWdgLCBgbm9kZTpwYXRoYCwgYC4uL2NvbmZpZy9zb3VyY2VFbnRyaWVzYCwgYG5vZGU6ZnMvcHJvbWlzZXNgLCBgLi4vZmlsZVN5bmMvZXJyb3JIYW5kbGluZ2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50Ojc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJnZXRBY3RpdmVEb2N1bWVudFBhaXIiLCIjIGdldEFjdGl2ZURvY3VtZW50UGFpclxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5SZXNvbHZlcyB0aGUgYWN0aXZlIHBhaXIgYW5kIHJlamVjdHMgY2hhbmdlcyB3aGlsZSBpdCBpcyBiZWluZyByZXNvbHZlZC5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmFlYTk1M2VkMzg1ZjNmODU3MWJmMmFhOTZjYjllMzBhZjU1MWFiZWIxNTUxZGFlYWVlMDVhZDAxZmFmNTg3NWIgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O0RvY3VtZW50UGFpciB8IHVuZGVmaW5lZCZndDtcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgYWN0aXZlIHBhaXIsIGlmIGF2YWlsYWJsZS5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjM0ZjFiMTNmM2Y4MDk4YjM0NDg0MmE3MTNlMTdlZWJlZjc0ODJlNDYwM2ViYWJiMDU0NTIzNDc5M2FlMzEwNTUgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSdW4gaW5zaWRlIGFuIGFzeW5jIGZ1bmN0aW9uLlxuY29uc3QgcmVzdWx0ID0gYXdhaXQgZ2V0QWN0aXZlRG9jdW1lbnRQYWlyKCk7XG4vLyByZXN1bHQ6IERvY3VtZW50UGFpciB8IHVuZGVmaW5lZFxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjRiMzBmMTJhYzc5MDM4YzgyYWFiYmIxZDA2M2E2Y2YyZjVhMmRjZmVmMTA4MWU1OGZiNDRhNGM3YTQ2NjRlNzIgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5YCwgYGlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZWAsIGB2c2NvZGUud29ya3NwYWNlLm9wZW5UZXh0RG9jdW1lbnRgLCBgcmVzb2x2ZURvY3VtZW50UGFpcmAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjA2YTQwMjJiYWU1MDA4ZWMzMTFlNTRjNmQ3OGRlNGVkMTVlYTc4YjU1YjI3NzA4NTdiYmE5YmZjZmQyNmE5NDIgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCB0aHJvdyBtZXNzYWdlczogYFRoZSBNYXJrZG93biBwcmV2aWV3IGZpbGUgY2Fubm90IGJlIHZlcmlmaWVkLiBPcGVuIGl0cyBzb3VyY2UgdG8gbWFrZSBjaGFuZ2VzLmAsIGBUaGUgYWN0aXZlIGZpbGUgY2hhbmdlZC4gUmVmcmVzaCB0aGUgcGFuZWwuYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMDhlNzVjOGQ3ZDgyZWZlOTFkNjk2MDhmMTc1MGFmNzU3ZWJhZGYxZjAzZTkyMzQ2MzFlNGVhYmJiZTI4ZDc0IC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYHZzY29kZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjcgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJnZXREYXNoYm9hcmREb2N1bWVudFBhaXIiLCIjIGdldERhc2hib2FyZERvY3VtZW50UGFpclxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5SZXNvbHZlcyB0aGUgZG9jdW1lbnQgcGFpciBmb3IgdGhlIGFjdGl2ZSBkYXNoYm9hcmQgd2VidmlldywgaWYgYXZhaWxhYmxlLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NTg1NWIxOWQzMWM2NmY2OGFkM2M3NTlhNTNmNTY4OGVhMDI2NWNkYzQ1YzExNjYxNTNjZDI1N2UxOGNhYTJhOCAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7RG9jdW1lbnRQYWlyIHwgdW5kZWZpbmVkJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSByZXNvbHZlZCBkb2N1bWVudCBwYWlyLCBpZiBhdmFpbGFibGUuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczowZjU1YmExMjg2NGNlYjZmZmU5YWYyZWYzNDNjODRiYzFlNWQwZDA1NGIwMzI1YjY4NDVhYjUwYWZjYTBkOGM5IC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IGdldERhc2hib2FyZERvY3VtZW50UGFpcigpO1xuLy8gcmVzdWx0OiBEb2N1bWVudFBhaXIgfCB1bmRlZmluZWRcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo0MWM5OTIzY2YxZGRhYzVjM2Q0NzQ5Y2QyYWUyN2IyYTVlNGUzMGQyOTVhNTk2NWFhMTk5Njc0Njg5MTM4ZTBkIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eWAsIGBnZXRBY3RpdmVEb2N1bWVudFBhaXJgLCBgZ2V0RWRpdG9yRG9jdW1lbnRgLCBgdnNjb2RlLndvcmtzcGFjZS5vcGVuVGV4dERvY3VtZW50YCwgYHZzY29kZS5VcmkuZmlsZWAsIGByZXNvbHZlRG9jdW1lbnRQYWlyYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6MTdhMGE0MmIwY2YwZGM5MTA2MzkxMjkxN2E4YzJkZTg2YzI2ZjQ5YzE2MzFjY2Y0MzEwNTY1MjVkYzI0NWU4MyAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIHRocm93IG1lc3NhZ2VzOiBgVGhlIGFjdGl2ZSBmaWxlIGNoYW5nZWQuIFJlZnJlc2ggdGhlIHBhbmVsLmAuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6ZGYxZDlkNTc0MGI4MDQyMDkzMTY5MDllMDZhOGVkMWZmZDA4MmFiYWE2ZWQ3NTc3OWE2ZWZkNzEyZjU1NTcwNyAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGB2c2NvZGVgLCBgLi4vZmlsZVN5bmMvZWRpdG9yRG9jdW1lbnRDb250ZXh0YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZSIsIiMgaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkNoZWNrcyB3aGV0aGVyIGEgTWFya2Rvd24gd2VidmlldyBwcmV2aWV3IGhhcyBmb2N1cy5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjU1MjNiZDQxN2UwMDQ4OTY4YjAzNTFmYWQwODA3NmRkNzgyNzQ5MzBjMjA2OGUwYjlkYmVjODQ1NTRmZGRkMGQgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBib29sZWFuXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuV2hldGhlciBpdHMgZmlsZSBjYW5ub3QgYmUgaWRlbnRpZmllZCB0aHJvdWdoIHRoZSB0YWIgQVBJLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6NzllNTc3YzA2M2FkMWQ4ODM3N2U3YTQxMDg2Y2FjNDFjYjIyNTliZDk0ZjNlYTQ2OGYyYWFmYzVhNGQ2YjQwNiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbmNvbnN0IHJlc3VsdCA9IGlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZSgpO1xuLy8gcmVzdWx0OiBib29sZWFuXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6OGZlYTllMGE3OTNmZTkwNDFhN2QzY2RjOTc4NzU4ZWU1MDk5NjU0NWQyMjc1ZGVkMDVkOWU5Mzg1MzhhOTQwNCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGdldEFjdGl2ZURvY0lkZW50aXR5YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NjQzYTI3YWZmNDU4ZjU4YTAyOTE5NmY0YjU3YjcyNWVhMTg3MDc3MTI2MjM3ZTFlNTg1NTY1NmFmMmU4ZjIzZiAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGB2c2NvZGVgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2FlZTkyMGFlMjc1MWEyNGM3ZGUyYmQwOGM3ZjhjZTE5ZTFlNjYyZGNlOWVkZjE0YTdiZmY0MGVlNmUwNTg0MCIsInNlbGVjdGVkIjoiM2FlZTkyMGFlMjc1MWEyNGM3ZGUyYmQwOGM3ZjhjZTE5ZTFlNjYyZGNlOWVkZjE0YTdiZmY0MGVlNmUwNTg0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiODUyMGQxMWQ4YmYzY2Y2NjIyNGUwY2FlZTVhMzNmMDVkOWIxZTVkNmY2ZjkwOTNlYmM0M2QzOGFjNTY5YjYzZSIsInNlbGVjdGVkIjoiODUyMGQxMWQ4YmYzY2Y2NjIyNGUwY2FlZTVhMzNmMDVkOWIxZTVkNmY2ZjkwOTNlYmM0M2QzOGFjNTY5YjYzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6Ijg1YTRhYTFiMzM2NDY4ZGUwMTA1ZDI1OGRiN2FkYWZmMjc2OTBlNzRkNGRhMDY3NmZlMDI2NWJiYmNiMGUwMGYiLCJzZWxlY3RlZCI6Ijg1YTRhYTFiMzM2NDY4ZGUwMTA1ZDI1OGRiN2FkYWZmMjc2OTBlNzRkNGRhMDY3NmZlMDI2NWJiYmNiMGUwMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YzVmNDY5Y2FiNzFkYjA3NWZjMzcwNzc4MTcyYWNiMDM5YWU4YTI2MmQ3OTEwYmY1NjdlNjNhMTkzNWZkOGVlIiwic2VsZWN0ZWQiOiI5YzVmNDY5Y2FiNzFkYjA3NWZjMzcwNzc4MTcyYWNiMDM5YWU4YTI2MmQ3OTEwYmY1NjdlNjNhMTkzNWZkOGVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTIxZTU4MGMyODhkMTc4MzViNjU1ZTVmYmZkZjk2NGQ3YzE0NWRmMGNlOGZlYjc4YjYwMGQxOTEzYTYzMzU3ZiIsInNlbGVjdGVkIjoiOTIxZTU4MGMyODhkMTc4MzViNjU1ZTVmYmZkZjk2NGQ3YzE0NWRmMGNlOGZlYjc4YjYwMGQxOTEzYTYzMzU3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImMyZjM1OGY5OTgyOWQ0YjcxNTVjNWNlYzA4YTgyMmM1YjRmNmU0ZjI2ZTQxZmRiMjM1MGM4OWM2ZDY1Y2Y4MjkiLCJzZWxlY3RlZCI6ImMyZjM1OGY5OTgyOWQ0YjcxNTVjNWNlYzA4YTgyMmM1YjRmNmU0ZjI2ZTQxZmRiMjM1MGM4OWM2ZDY1Y2Y4MjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTUyM2JkNDE3ZTAwNDg5NjhiMDM1MWZhZDA4MDc2ZGQ3ODI3NDkzMGMyMDY4ZTBiOWRiZWM4NDU1NGZkZGQwZCIsInNlbGVjdGVkIjoiNTUyM2JkNDE3ZTAwNDg5NjhiMDM1MWZhZDA4MDc2ZGQ3ODI3NDkzMGMyMDY4ZTBiOWRiZWM4NDU1NGZkZGQwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc5ZTU3N2MwNjNhZDFkODgzNzdlN2E0MTA4NmNhYzQxY2IyMjU5YmQ5NGYzZWE0NjhmMmFhZmM1YTRkNmI0MDYiLCJzZWxlY3RlZCI6Ijc5ZTU3N2MwNjNhZDFkODgzNzdlN2E0MTA4NmNhYzQxY2IyMjU5YmQ5NGYzZWE0NjhmMmFhZmM1YTRkNmI0MDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGZlYTllMGE3OTNmZTkwNDFhN2QzY2RjOTc4NzU4ZWU1MDk5NjU0NWQyMjc1ZGVkMDVkOWU5Mzg1MzhhOTQwNCIsInNlbGVjdGVkIjoiOGZlYTllMGE3OTNmZTkwNDFhN2QzY2RjOTc4NzU4ZWU1MDk5NjU0NWQyMjc1ZGVkMDVkOWU5Mzg1MzhhOTQwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjQzYTI3YWZmNDU4ZjU4YTAyOTE5NmY0YjU3YjcyNWVhMTg3MDc3MTI2MjM3ZTFlNTg1NTY1NmFmMmU4ZjIzZiIsInNlbGVjdGVkIjoiNjQzYTI3YWZmNDU4ZjU4YTAyOTE5NmY0YjU3YjcyNWVhMTg3MDc3MTI2MjM3ZTFlNTg1NTY1NmFmMmU4ZjIzZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYyYWNiMTBhYjY3ZDdhNTY0YWQ5ZmE0YmE2Yjg2OTZiZmQ3NTEzYmI1NGJlOTFlYjNlOWE4M2ViOGI4OGI1OTkiLCJzZWxlY3RlZCI6IjYyYWNiMTBhYjY3ZDdhNTY0YWQ5ZmE0YmE2Yjg2OTZiZmQ3NTEzYmI1NGJlOTFlYjNlOWE4M2ViOGI4OGI1OTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRjODllZTQxZTk0OGM2ZWQ2MmJlOGJhNzUwY2I2ZmQ1MjkzODIyNGQ5MWNlN2ZjZTBhNDhmMTIzOGY0MjljY2EiLCJzZWxlY3RlZCI6ImRjODllZTQxZTk0OGM2ZWQ2MmJlOGJhNzUwY2I2ZmQ1MjkzODIyNGQ5MWNlN2ZjZTBhNDhmMTIzOGY0MjljY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsInNlbGVjdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJzZWxlY3RlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJhNTM0NzM4NTNmNzlkZTgxMDg1M2M1OGIyOGQ1ZDQzZTY0YTJjMGQ3YjU5NzQ4MTQ0MDcxYzAzYTI0NGI0ZjE1Iiwic2VsZWN0ZWQiOiJhNTM0NzM4NTNmNzlkZTgxMDg1M2M1OGIyOGQ1ZDQzZTY0YTJjMGQ3YjU5NzQ4MTQ0MDcxYzAzYTI0NGI0ZjE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGQwZjg3YjRhMTU4OGMwZmY4ZDU2MmYzNDc4ODM3MWY1NDVlMDZlZGJjZjBhZDcyM2RjMmVmZDU2Y2RiODZlZiIsInNlbGVjdGVkIjoiOGQwZjg3YjRhMTU4OGMwZmY4ZDU2MmYzNDc4ODM3MWY1NDVlMDZlZGJjZjBhZDcyM2RjMmVmZDU2Y2RiODZlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhMWJiMmE3ZWQ0YTIxMmMyY2QwODc4OTk5MTI0MzFiNWI1MDk2NjU2NzlhMGNmYWZmYTAxNzJmOGQxMjAyNzBlIiwic2VsZWN0ZWQiOiJhMWJiMmE3ZWQ0YTIxMmMyY2QwODc4OTk5MTI0MzFiNWI1MDk2NjU2NzlhMGNmYWZmYTAxNzJmOGQxMjAyNzBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiODJmMmE0NjhlMWYyZTY2NTBmYTE0Mzc0ZTQ5Mzk4ZmY4ZDJlZjg0YTZkYzc5ODE1NjhiYjAwOTU5NmI4YWI2ZSIsInNlbGVjdGVkIjoiODJmMmE0NjhlMWYyZTY2NTBmYTE0Mzc0ZTQ5Mzk4ZmY4ZDJlZjg0YTZkYzc5ODE1NjhiYjAwOTU5NmI4YWI2ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJzZWxlY3RlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI5ZTllY2NjNDMzYWJhZjFjOTllYjQ5NjI2YzMzM2UzYWUyNmYxNTFmMjllMjU1YTg1N2EzZDQ4YzljZDhmNzIiLCJzZWxlY3RlZCI6ImI5ZTllY2NjNDMzYWJhZjFjOTllYjQ5NjI2YzMzM2UzYWUyNmYxNTFmMjllMjU1YTg1N2EzZDQ4YzljZDhmNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsInNlbGVjdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNTM2MDRiM2VjNDZkMjVlYzQzNDZlODA2MWQxN2E2ZWFmM2ZlOTRkNjUyNmFmNTliMDFkMzBkYmNiZDZjODZiIiwic2VsZWN0ZWQiOiIwNTM2MDRiM2VjNDZkMjVlYzQzNDZlODA2MWQxN2E2ZWFmM2ZlOTRkNjUyNmFmNTliMDFkMzBkYmNiZDZjODZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjM0ZjFiMTNmM2Y4MDk4YjM0NDg0MmE3MTNlMTdlZWJlZjc0ODJlNDYwM2ViYWJiMDU0NTIzNDc5M2FlMzEwNTUiLCJzZWxlY3RlZCI6IjM0ZjFiMTNmM2Y4MDk4YjM0NDg0MmE3MTNlMTdlZWJlZjc0ODJlNDYwM2ViYWJiMDU0NTIzNDc5M2FlMzEwNTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGIzMGYxMmFjNzkwMzhjODJhYWJiYjFkMDYzYTZjZjJmNWEyZGNmZWYxMDgxZTU4ZmI0NGE0YzdhNDY2NGU3MiIsInNlbGVjdGVkIjoiNGIzMGYxMmFjNzkwMzhjODJhYWJiYjFkMDYzYTZjZjJmNWEyZGNmZWYxMDgxZTU4ZmI0NGE0YzdhNDY2NGU3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDZhNDAyMmJhZTUwMDhlYzMxMWU1NGM2ZDc4ZGU0ZWQxNWVhNzhiNTViMjc3MDg1N2JiYTliZmNmZDI2YTk0MiIsInNlbGVjdGVkIjoiMDZhNDAyMmJhZTUwMDhlYzMxMWU1NGM2ZDc4ZGU0ZWQxNWVhNzhiNTViMjc3MDg1N2JiYTliZmNmZDI2YTk0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMDhlNzVjOGQ3ZDgyZWZlOTFkNjk2MDhmMTc1MGFmNzU3ZWJhZGYxZjAzZTkyMzQ2MzFlNGVhYmJiZTI4ZDc0Iiwic2VsZWN0ZWQiOiJjMDhlNzVjOGQ3ZDgyZWZlOTFkNjk2MDhmMTc1MGFmNzU3ZWJhZGYxZjAzZTkyMzQ2MzFlNGVhYmJiZTI4ZDc0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3YzE5ODEwNjRmNmVlN2E3M2I5YWQxMGQ3YThkNDY1YjZjMmZkYjAzMTIyMmJhYjZmYTM1ZTk4ODA0MGNmNDE2Iiwic2VsZWN0ZWQiOiI3YzE5ODEwNjRmNmVlN2E3M2I5YWQxMGQ3YThkNDY1YjZjMmZkYjAzMTIyMmJhYjZmYTM1ZTk4ODA0MGNmNDE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmRlMmU3MThlNmZiOGZhMTM0ZTQ3MjY4MTBhM2RjYTg0NGQ1NDYyMGI2M2U5NjEwOWRiMWI5MWJlZjkxNmRkMSIsInNlbGVjdGVkIjoiNmRlMmU3MThlNmZiOGZhMTM0ZTQ3MjY4MTBhM2RjYTg0NGQ1NDYyMGI2M2U5NjEwOWRiMWI5MWJlZjkxNmRkMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjIyZDZmMWQ1NzVjNWFmNDg4OTMwZDc0YmQwOTk1OThkYmMxYWY2ZDc5ZjRjNTIzNTgwMzMwZmViMGM3MTYxYyIsInNlbGVjdGVkIjoiMjIyZDZmMWQ1NzVjNWFmNDg4OTMwZDc0YmQwOTk1OThkYmMxYWY2ZDc5ZjRjNTIzNTgwMzMwZmViMGM3MTYxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjVmYmVjNzk0YjRlZmQwMWNhZTQzOTgxZWI3M2NhNzI1ZWM4OGI2MWRkYzcwNjg2ZTQ4YjY0Njg0NzJjOGI4NiIsInNlbGVjdGVkIjoiMjVmYmVjNzk0YjRlZmQwMWNhZTQzOTgxZWI3M2NhNzI1ZWM4OGI2MWRkYzcwNjg2ZTQ4YjY0Njg0NzJjOGI4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzFmNzEyNTkyNjQ5ZTMzNmFiOWY2ZTgyMzdmNDRjMThiYTI4Y2NkNGY0YTNiMWM4NjgzN2M5MTkxMThlZjg4YyIsInNlbGVjdGVkIjoiNzFmNzEyNTkyNjQ5ZTMzNmFiOWY2ZTgyMzdmNDRjMThiYTI4Y2NkNGY0YTNiMWM4NjgzN2M5MTkxMThlZjg4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjA0YjhjMzNmYzI1M2Y4N2UzMmQ5NDZjYmNjODgzMTAzNDAwZDU4MmU1ZDQ3Njk2ZTI3NmFlNDBlZjJlZjFiNjEiLCJzZWxlY3RlZCI6IjA0YjhjMzNmYzI1M2Y4N2UzMmQ5NDZjYmNjODgzMTAzNDAwZDU4MmU1ZDQ3Njk2ZTI3NmFlNDBlZjJlZjFiNjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImUxM2U4OGM1ODRmNzNlNmZjMWU2ZmNiZTkwODc4NzJjNzg2MWI5YzFiYjUyODA4NzFjOTA0NTA0MzIwYmMyMzEiLCJzZWxlY3RlZCI6ImUxM2U4OGM1ODRmNzNlNmZjMWU2ZmNiZTkwODc4NzJjNzg2MWI5YzFiYjUyODA4NzFjOTA0NTA0MzIwYmMyMzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY1YTc3ZWQ0NDg0MjlmNzM4ZGI4YTEyOWNlZTc3YmVlYzIyODhhZjViYTRiN2RhMzIzMzdkZmFhOWI2MDI1MjMiLCJzZWxlY3RlZCI6IjY1YTc3ZWQ0NDg0MjlmNzM4ZGI4YTEyOWNlZTc3YmVlYzIyODhhZjViYTRiN2RhMzIzMzdkZmFhOWI2MDI1MjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc3MjBjYzliNDNlMGJiMDM3NGQ1MzRkZTlhZmM0MDg0ZmNjMjQ0M2ZhODk0MDAyZWU3YmI3MGQ5YjQ1MzI1OWUiLCJzZWxlY3RlZCI6Ijc3MjBjYzliNDNlMGJiMDM3NGQ1MzRkZTlhZmM0MDg0ZmNjMjQ0M2ZhODk0MDAyZWU3YmI3MGQ5YjQ1MzI1OWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyODMyMTc5ZWIxYjI3ZTYzMTNjOGQ3ZTE0ZDE2OTRjMTg5ZTlmZjZmNzQ4N2E5OGQ3MzU4ZTQ5MmY2MmQ4ZmYyIiwic2VsZWN0ZWQiOiIyODMyMTc5ZWIxYjI3ZTYzMTNjOGQ3ZTE0ZDE2OTRjMTg5ZTlmZjZmNzQ4N2E5OGQ3MzU4ZTQ5MmY2MmQ4ZmYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhYjhhNDg3ZTRlMmEwZTk4ZjZjZTRlMGY2YjA5YzA4MDZiN2QwMGM3ZjE1YmUwNmI3NTNmMDY3MTA1OTRhMTM2Iiwic2VsZWN0ZWQiOiJhYjhhNDg3ZTRlMmEwZTk4ZjZjZTRlMGY2YjA5YzA4MDZiN2QwMGM3ZjE1YmUwNmI3NTNmMDY3MTA1OTRhMTM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyMGMyNWZmN2Q1N2M2NWM3Zjg3NGI2ZmZmZDZhNjVlZDY4NWM3ZWQwMjBiY2YzZWM2MzhjOWQyZWEwZTQ4NzA2Iiwic2VsZWN0ZWQiOiIyMGMyNWZmN2Q1N2M2NWM3Zjg3NGI2ZmZmZDZhNjVlZDY4NWM3ZWQwMjBiY2YzZWM2MzhjOWQyZWEwZTQ4NzA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxY2JjOGYwZjc0NDQ3MmQ4MzhkODgyOWNjMmQ1NTcwM2Q3ZWRiODIxYTQxM2NhMTkxNGZkZGQwYTQ2YjhkNmM4Iiwic2VsZWN0ZWQiOiIxY2JjOGYwZjc0NDQ3MmQ4MzhkODgyOWNjMmQ1NTcwM2Q3ZWRiODIxYTQxM2NhMTkxNGZkZGQwYTQ2YjhkNmM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2U4YTkwZWVkZTBjZmUzM2ViM2UzNTE2NGY5MjY4ZDJkZWY5MmFlMTFjNzY0OTA3MjAxNzAyYzNiMzBiODU2NSIsInNlbGVjdGVkIjoiN2U4YTkwZWVkZTBjZmUzM2ViM2UzNTE2NGY5MjY4ZDJkZWY5MmFlMTFjNzY0OTA3MjAxNzAyYzNiMzBiODU2NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzRhMjdjMmZmZGVhZGJmMjE4MDM5ZDAyMjY0OTA5YWI3NzQ5NzA0NDY5ZmVlY2Y3ZmViMjBhNTFjZTE4MjA5YyIsInNlbGVjdGVkIjoiYzRhMjdjMmZmZGVhZGJmMjE4MDM5ZDAyMjY0OTA5YWI3NzQ5NzA0NDY5ZmVlY2Y3ZmViMjBhNTFjZTE4MjA5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWIwMTMwYTMzNThkYjM3MTY5ODFlMjIwNmQ5MDQyZmFkZTc1NTBhZDdiM2QzNTU0ZmJjZWNmN2UxMWE2ZmE4OSIsInNlbGVjdGVkIjoiZWIwMTMwYTMzNThkYjM3MTY5ODFlMjIwNmQ5MDQyZmFkZTc1NTBhZDdiM2QzNTU0ZmJjZWNmN2UxMWE2ZmE4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZmU3NjI5NGI3NWU4ZDc3ZWUxMjc1MzA3YmJmNzIzM2ZjY2UyMDcyNzYzNjkwMTM2ZTk1NDI2YmYyYjYwY2I1Iiwic2VsZWN0ZWQiOiI1ZmU3NjI5NGI3NWU4ZDc3ZWUxMjc1MzA3YmJmNzIzM2ZjY2UyMDcyNzYzNjkwMTM2ZTk1NDI2YmYyYjYwY2I1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlMzI1MTg1MzQwN2RjOWNkY2FjZjhiZmExZTk2Yzc5NGM0YWQwYTlmYmJiZTNlMzI5OTE0YWNmMmMyNjU2YTJmIiwic2VsZWN0ZWQiOiJlMzI1MTg1MzQwN2RjOWNkY2FjZjhiZmExZTk2Yzc5NGM0YWQwYTlmYmJiZTNlMzI5OTE0YWNmMmMyNjU2YTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhmNjNjMTRkMjUyNTBiZjEzNGU1OGE0NzRhMzJiZmZhODI4ZThjZjlkYWM5YTY5Yjc1MTc2M2RmNDNkZTAxYjEiLCJzZWxlY3RlZCI6IjhmNjNjMTRkMjUyNTBiZjEzNGU1OGE0NzRhMzJiZmZhODI4ZThjZjlkYWM5YTY5Yjc1MTc2M2RmNDNkZTAxYjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMWFlOWU3MTgxNWY1ZmIwMjIxMzM1MzFjNWQ4N2NjNTZlZmQ1ZDZhMTNkMzQzNWFkYTY3NjZlZWVlZjU5Y2JlIiwic2VsZWN0ZWQiOiIxMWFlOWU3MTgxNWY1ZmIwMjIxMzM1MzFjNWQ4N2NjNTZlZmQ1ZDZhMTNkMzQzNWFkYTY3NjZlZWVlZjU5Y2JlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIwNzQzZGU2NDEzZDIzNWFmZDE0OTZiNWE2MDUwMDEyMjY4Yjc1YTMyNjFiZjI0YjJhMjFlODkxNjZjNmUyMGIiLCJzZWxlY3RlZCI6ImIwNzQzZGU2NDEzZDIzNWFmZDE0OTZiNWE2MDUwMDEyMjY4Yjc1YTMyNjFiZjI0YjJhMjFlODkxNjZjNmUyMGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsInNlbGVjdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTNlOGU1YjNlMjZlZmMxYmQyOGFmYTFhNDI5MjIzYjI5ZjczOWE2ZTUwMmRjZjczNTZmYjc0ODZhMmNiMDM4MiIsInNlbGVjdGVkIjoiOTNlOGU1YjNlMjZlZmMxYmQyOGFmYTFhNDI5MjIzYjI5ZjczOWE2ZTUwMmRjZjczNTZmYjc0ODZhMmNiMDM4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1ODU1YjE5ZDMxYzY2ZjY4YWQzYzc1OWE1M2Y1Njg4ZWEwMjY1Y2RjNDVjMTE2NjE1M2NkMjU3ZTE4Y2FhMmE4Iiwic2VsZWN0ZWQiOiI1ODU1YjE5ZDMxYzY2ZjY4YWQzYzc1OWE1M2Y1Njg4ZWEwMjY1Y2RjNDVjMTE2NjE1M2NkMjU3ZTE4Y2FhMmE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJzZWxlY3RlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2N1bWVudFBhaXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGY1NWJhMTI4NjRjZWI2ZmZlOWFmMmVmMzQzYzg0YmMxZTVkMGQwNTRiMDMyNWI2ODQ1YWI1MGFmY2EwZDhjOSIsInNlbGVjdGVkIjoiMGY1NWJhMTI4NjRjZWI2ZmZlOWFmMmVmMzQzYzg0YmMxZTVkMGQwNTRiMDMyNWI2ODQ1YWI1MGFmY2EwZDhjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0MWM5OTIzY2YxZGRhYzVjM2Q0NzQ5Y2QyYWUyN2IyYTVlNGUzMGQyOTVhNTk2NWFhMTk5Njc0Njg5MTM4ZTBkIiwic2VsZWN0ZWQiOiI0MWM5OTIzY2YxZGRhYzVjM2Q0NzQ5Y2QyYWUyN2IyYTVlNGUzMGQyOTVhNTk2NWFhMTk5Njc0Njg5MTM4ZTBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxN2EwYTQyYjBjZjBkYzkxMDYzOTEyOTE3YThjMmRlODZjMjZmNDljMTYzMWNjZjQzMTA1NjUyNWRjMjQ1ZTgzIiwic2VsZWN0ZWQiOiIxN2EwYTQyYjBjZjBkYzkxMDYzOTEyOTE3YThjMmRlODZjMjZmNDljMTYzMWNjZjQzMTA1NjUyNWRjMjQ1ZTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImRmMWQ5ZDU3NDBiODA0MjA5MzE2OTA5ZTA2YThlZDFmZmQwODJhYmFhNmVkNzU3NzlhNmVmZDcxMmY1NTU3MDciLCJzZWxlY3RlZCI6ImRmMWQ5ZDU3NDBiODA0MjA5MzE2OTA5ZTA2YThlZDFmZmQwODJhYmFhNmVkNzU3NzlhNmVmZDcxMmY1NTU3MDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsInNlbGVjdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImNmMjE5ODI2MzNmY2IwMjA3YmFhMDQwMTEwZDRlNWUzZjU0YTBlOGUwMTY0ZjJhMWQzMjgzODQ0ODE5ZDgwMTgiLCJzZWxlY3RlZCI6ImNmMjE5ODI2MzNmY2IwMjA3YmFhMDQwMTEwZDRlNWUzZjU0YTBlOGUwMTY0ZjJhMWQzMjgzODQ0ODE5ZDgwMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0Y2I1MDM5YmZkYWYzZGU4ZWIwMTU5MzEyNzNlZWU1NWY3YmY4YzYzM2M3Y2JlMmRlZGU2ODc2NDFkMDMzNTYwIiwic2VsZWN0ZWQiOiI0Y2I1MDM5YmZkYWYzZGU4ZWIwMTU5MzEyNzNlZWU1NWY3YmY4YzYzM2M3Y2JlMmRlZGU2ODc2NDFkMDMzNTYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YjY4MjIyNDg4MjY5ZGU1YzNiNGQ4NzU2YmE5ZmI1MTE5OGQ3YjMyMzM1YmRmODAwYTcyYmYzMjNjOGIzNDQ5Iiwic2VsZWN0ZWQiOiI0YjY4MjIyNDg4MjY5ZGU1YzNiNGQ4NzU2YmE5ZmI1MTE5OGQ3YjMyMzM1YmRmODAwYTcyYmYzMjNjOGIzNDQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMjhiZGQ4NDNkNzg5ZmY4MzBkYzRmZTY4ZmQyNzA2OTQ2ZTkxMjBiMWYxOTQwNmZkYzBlZTM4MzVmNGEzN2E5Iiwic2VsZWN0ZWQiOiJhMjhiZGQ4NDNkNzg5ZmY4MzBkYzRmZTY4ZmQyNzA2OTQ2ZTkxMjBiMWYxOTQwNmZkYzBlZTM4MzVmNGEzN2E5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTIwNDM4YTVkNjY2ZWZiOTU2ZDA4ZTBlYTNiY2ZhMjE0NTc2YjMxODViMDRkMWUyMjdmYTQ5OWJhZDZjMDM2MyIsInNlbGVjdGVkIjoiNTIwNDM4YTVkNjY2ZWZiOTU2ZDA4ZTBlYTNiY2ZhMjE0NTc2YjMxODViMDRkMWUyMjdmYTQ5OWJhZDZjMDM2MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYTQ1MjQxN2M0N2EyYjM2ZjliYzdjNGFkZWMzMzQwNTk0MjNhNDQ0ZGNiODQ2YzVmMjY2YmRjMWY0NWIwNzZhYSIsInNlbGVjdGVkIjoiYTQ1MjQxN2M0N2EyYjM2ZjliYzdjNGFkZWMzMzQwNTk0MjNhNDQ0ZGNiODQ2YzVmMjY2YmRjMWY0NWIwNzZhYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2MwNmE1NGI1MDk3NzgyNzllODUyMjY0YTg1ODVjNTkzZGZlODUyOGE4NjNkOWZhNDQ2ZDRmZDBjNjZlOTNlYSIsInNlbGVjdGVkIjoiM2MwNmE1NGI1MDk3NzgyNzllODUyMjY0YTg1ODVjNTkzZGZlODUyOGE4NjNkOWZhNDQ2ZDRmZDBjNjZlOTNlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk0YmIzNDQ2N2JhZGM2ZjM2ZTgzOGQyMzYxMmNlYTllNzAxYTdiYzE4ZDM2M2U4MWY0ZTQwNjYzZGE2ZmQ1ZDQiLCJzZWxlY3RlZCI6Ijk0YmIzNDQ2N2JhZGM2ZjM2ZTgzOGQyMzYxMmNlYTllNzAxYTdiYzE4ZDM2M2U4MWY0ZTQwNjYzZGE2ZmQ1ZDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMjEzOGMxM2Y2MmU5OTNiMDg2MjQ5NGI4OTQ2ZGVjODY4YjQyZmIzYTU2ODY1OWE4ZWZmNzM5NmYxNWZlYWFkYSIsInNlbGVjdGVkIjoiMjEzOGMxM2Y2MmU5OTNiMDg2MjQ5NGI4OTQ2ZGVjODY4YjQyZmIzYTU2ODY1OWE4ZWZmNzM5NmYxNWZlYWFkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZhZDljNTE3Nzk3MWJiOGRlZGM1Zjc4NDlmYmE3OTEwMGJjOTg2ODRmNTA3MzdiZDNlYmJkNGI4ZjU0MDBiNTYiLCJzZWxlY3RlZCI6IjZhZDljNTE3Nzk3MWJiOGRlZGM1Zjc4NDlmYmE3OTEwMGJjOTg2ODRmNTA3MzdiZDNlYmJkNGI4ZjU0MDBiNTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg2MDkyMWE5MTlhM2VjNGNjNDhlMTg2ZjYzMTBjM2I1ODc0NGUzZDU2ODZhOTYyZGQ3Yjk2NzAzNGQ1N2RkZDUiLCJzZWxlY3RlZCI6Ijg2MDkyMWE5MTlhM2VjNGNjNDhlMTg2ZjYzMTBjM2I1ODc0NGUzZDU2ODZhOTYyZGQ3Yjk2NzAzNGQ1N2RkZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjVhN2QyNzFmNjMxMjkwNTgyZTI1ZWU3YjdhNmNkZjJiYWMwNTMzNjNjZWU2Mzg3YTM1OTViNjYwMzQ1ZWUzNzciLCJzZWxlY3RlZCI6IjVhN2QyNzFmNjMxMjkwNTgyZTI1ZWU3YjdhNmNkZjJiYWMwNTMzNjNjZWU2Mzg3YTM1OTViNjYwMzQ1ZWUzNzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDYwMzEyNmY1YzU3MjE0ZGQ4OWExNzg2ZTk0MTU1ZDhiNGQ0MGVmZDkwMzdhYTkwMGYxYjUyZTBjYmY4MDQ3MSIsInNlbGVjdGVkIjoiMDYwMzEyNmY1YzU3MjE0ZGQ4OWExNzg2ZTk0MTU1ZDhiNGQ0MGVmZDkwMzdhYTkwMGYxYjUyZTBjYmY4MDQ3MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijg1MjBkMTFkOGJmM2NmNjYyMjRlMGNhZWU1YTMzZjA1ZDliMWU1ZDZmNmY5MDkzZWJjNDNkMzhhYzU2OWI2M2UiLCJzZWxlY3RlZCI6Ijg1MjBkMTFkOGJmM2NmNjYyMjRlMGNhZWU1YTMzZjA1ZDliMWU1ZDZmNmY5MDkzZWJjNDNkMzhhYzU2OWI2M2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6Ijg1YTRhYTFiMzM2NDY4ZGUwMTA1ZDI1OGRiN2FkYWZmMjc2OTBlNzRkNGRhMDY3NmZlMDI2NWJiYmNiMGUwMGYiLCJzZWxlY3RlZCI6Ijg1YTRhYTFiMzM2NDY4ZGUwMTA1ZDI1OGRiN2FkYWZmMjc2OTBlNzRkNGRhMDY3NmZlMDI2NWJiYmNiMGUwMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjljNWY0NjljYWI3MWRiMDc1ZmMzNzA3NzgxNzJhY2IwMzlhZThhMjYyZDc5MTBiZjU2N2U2M2ExOTM1ZmQ4ZWUiLCJzZWxlY3RlZCI6IjljNWY0NjljYWI3MWRiMDc1ZmMzNzA3NzgxNzJhY2IwMzlhZThhMjYyZDc5MTBiZjU2N2U2M2ExOTM1ZmQ4ZWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjkwNjYwMzVlY2E1NzRlMjRlZGI4NGFkOGYzN2M4Mzc2MGY2ZTljMTcxYTdlMDUzMzQ3ZDc2ZDAxOGRlOThiMjMiLCJzZWxlY3RlZCI6IjkwNjYwMzVlY2E1NzRlMjRlZGI4NGFkOGYzN2M4Mzc2MGY2ZTljMTcxYTdlMDUzMzQ3ZDc2ZDAxOGRlOThiMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3OTcwNTFkMWNlM2VlZDcwOTFlNjllYzRlOGFkYThkZmU2ZTRjYWFlM2Y3MjBmNjZjZWI2NzEzMjkyN2Q0ZTdjIiwic2VsZWN0ZWQiOiI3OTcwNTFkMWNlM2VlZDcwOTFlNjllYzRlOGFkYThkZmU2ZTRjYWFlM2Y3MjBmNjZjZWI2NzEzMjkyN2Q0ZTdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGM4OWVlNDFlOTQ4YzZlZDYyYmU4YmE3NTBjYjZmZDUyOTM4MjI0ZDkxY2U3ZmNlMGE0OGYxMjM4ZjQyOWNjYSIsInNlbGVjdGVkIjoiZGM4OWVlNDFlOTQ4YzZlZDYyYmU4YmE3NTBjYjZmZDUyOTM4MjI0ZDkxY2U3ZmNlMGE0OGYxMjM4ZjQyOWNjYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsInNlbGVjdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDUzNjA0YjNlYzQ2ZDI1ZWM0MzQ2ZTgwNjFkMTdhNmVhZjNmZTk0ZDY1MjZhZjU5YjAxZDMwZGJjYmQ2Yzg2YiIsInNlbGVjdGVkIjoiMDUzNjA0YjNlYzQ2ZDI1ZWM0MzQ2ZTgwNjFkMTdhNmVhZjNmZTk0ZDY1MjZhZjU5YjAxZDMwZGJjYmQ2Yzg2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTUzNDczODUzZjc5ZGU4MTA4NTNjNThiMjhkNWQ0M2U2NGEyYzBkN2I1OTc0ODE0NDA3MWMwM2EyNDRiNGYxNSIsInNlbGVjdGVkIjoiYTUzNDczODUzZjc5ZGU4MTA4NTNjNThiMjhkNWQ0M2U2NGEyYzBkN2I1OTc0ODE0NDA3MWMwM2EyNDRiNGYxNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzc3YjYyYTA2NGQ0YTBhZThjNmExZTM5YzUzMjdlOWM2NTE5Y2VjNWJhZWVkNjA2NmNjMTMzNjk2NDY1ZDY4ZiIsInNlbGVjdGVkIjoiYzc3YjYyYTA2NGQ0YTBhZThjNmExZTM5YzUzMjdlOWM2NTE5Y2VjNWJhZWVkNjA2NmNjMTMzNjk2NDY1ZDY4ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImZiZTYzZGY4MTdhZTZhYWE2YmExYmE3YWRlNTg3YjQyMWY3NmJkOGQ2NDc5MDhmMTdiMWJlNTlkOWY2MzkyODEiLCJzZWxlY3RlZCI6ImZiZTYzZGY4MTdhZTZhYWE2YmExYmE3YWRlNTg3YjQyMWY3NmJkOGQ2NDc5MDhmMTdiMWJlNTlkOWY2MzkyODEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjgyZjJhNDY4ZTFmMmU2NjUwZmExNDM3NGU0OTM5OGZmOGQyZWY4NGE2ZGM3OTgxNTY4YmIwMDk1OTZiOGFiNmUiLCJzZWxlY3RlZCI6IjgyZjJhNDY4ZTFmMmU2NjUwZmExNDM3NGU0OTM5OGZmOGQyZWY4NGE2ZGM3OTgxNTY4YmIwMDk1OTZiOGFiNmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJzZWxlY3RlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmQyZDAyZDc2ZDYzOGM4ZjcyMjI5OGM1ZDI2ZDQwMzY0M2NiOGIxNjQyYmJlMWZhYmYxZjg2OGMxMTQzZmMwNyIsInNlbGVjdGVkIjoiNmQyZDAyZDc2ZDYzOGM4ZjcyMjI5OGM1ZDI2ZDQwMzY0M2NiOGIxNjQyYmJlMWZhYmYxZjg2OGMxMTQzZmMwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsInNlbGVjdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJzZWxlY3RlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jUGFpclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNGYxYjEzZjNmODA5OGIzNDQ4NDJhNzEzZTE3ZWViZWY3NDgyZTQ2MDNlYmFiYjA1NDUyMzQ3OTNhZTMxMDU1Iiwic2VsZWN0ZWQiOiIzNGYxYjEzZjNmODA5OGIzNDQ4NDJhNzEzZTE3ZWViZWY3NDgyZTQ2MDNlYmFiYjA1NDUyMzQ3OTNhZTMxMDU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmM5MjljZWY1ZmI3NDE4MGFiZjkwMjZmYmM1NGJkNzM0ZTFkY2UyZmJjNWYwNmU5MGU4ODg0ODdhYmUxNjEwMSIsInNlbGVjdGVkIjoiYmM5MjljZWY1ZmI3NDE4MGFiZjkwMjZmYmM1NGJkNzM0ZTFkY2UyZmJjNWYwNmU5MGU4ODg0ODdhYmUxNjEwMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjN2I0YTQwNTAwYjhkMTE3NDQ3OGQxNjkyMGNjN2E2MDQ2ZjczZDlhNjM2ZDY2OTdjMWRlOGI1Y2I2ZTY4NjdlIiwic2VsZWN0ZWQiOiJjN2I0YTQwNTAwYjhkMTE3NDQ3OGQxNjkyMGNjN2E2MDQ2ZjczZDlhNjM2ZDY2OTdjMWRlOGI1Y2I2ZTY4NjdlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzA4ZTc1YzhkN2Q4MmVmZTkxZDY5NjA4ZjE3NTBhZjc1N2ViYWRmMWYwM2U5MjM0NjMxZTRlYWJiYmUyOGQ3NCIsInNlbGVjdGVkIjoiYzA4ZTc1YzhkN2Q4MmVmZTkxZDY5NjA4ZjE3NTBhZjc1N2ViYWRmMWYwM2U5MjM0NjMxZTRlYWJiYmUyOGQ3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiOTU0NGI2ZjdjMzliZThjYjE5YjZlNjFiYmZhNzBkNjEwNTkzOTY3ZjlhODhlOWVmYTY5MjBjMmVhY2NjZjM2Iiwic2VsZWN0ZWQiOiJiOTU0NGI2ZjdjMzliZThjYjE5YjZlNjFiYmZhNzBkNjEwNTkzOTY3ZjlhODhlOWVmYTY5MjBjMmVhY2NjZjM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1ODU1YjE5ZDMxYzY2ZjY4YWQzYzc1OWE1M2Y1Njg4ZWEwMjY1Y2RjNDVjMTE2NjE1M2NkMjU3ZTE4Y2FhMmE4Iiwic2VsZWN0ZWQiOiI1ODU1YjE5ZDMxYzY2ZjY4YWQzYzc1OWE1M2Y1Njg4ZWEwMjY1Y2RjNDVjMTE2NjE1M2NkMjU3ZTE4Y2FhMmE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDUzNjA0YjNlYzQ2ZDI1ZWM0MzQ2ZTgwNjFkMTdhNmVhZjNmZTk0ZDY1MjZhZjU5YjAxZDMwZGJjYmQ2Yzg2YiIsInNlbGVjdGVkIjoiMDUzNjA0YjNlYzQ2ZDI1ZWM0MzQ2ZTgwNjFkMTdhNmVhZjNmZTk0ZDY1MjZhZjU5YjAxZDMwZGJjYmQ2Yzg2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjBmNTViYTEyODY0Y2ViNmZmZTlhZjJlZjM0M2M4NGJjMWU1ZDBkMDU0YjAzMjViNjg0NWFiNTBhZmNhMGQ4YzkiLCJzZWxlY3RlZCI6IjBmNTViYTEyODY0Y2ViNmZmZTlhZjJlZjM0M2M4NGJjMWU1ZDBkMDU0YjAzMjViNjg0NWFiNTBhZmNhMGQ4YzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZWY0NjU2ZmM4ZjU3ODEwZjBiZWM5OWQxZDdkMzhhZTc5YzBhOTRjZDBiODgyODBhZDQzMGQ4M2IwZjM2ODFjIiwic2VsZWN0ZWQiOiJkZWY0NjU2ZmM4ZjU3ODEwZjBiZWM5OWQxZDdkMzhhZTc5YzBhOTRjZDBiODgyODBhZDQzMGQ4M2IwZjM2ODFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ1MGZmMTM0ZGJhNDk1ZWU0YmY5MWEyY2JlMGUzNzMwOTNkNmZlZTdjMWZlN2JmZmM2MGNhNTA1YzZhN2I4YzciLCJzZWxlY3RlZCI6IjQ1MGZmMTM0ZGJhNDk1ZWU0YmY5MWEyY2JlMGUzNzMwOTNkNmZlZTdjMWZlN2JmZmM2MGNhNTA1YzZhN2I4YzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJkZjFkOWQ1NzQwYjgwNDIwOTMxNjkwOWUwNmE4ZWQxZmZkMDgyYWJhYTZlZDc1Nzc5YTZlZmQ3MTJmNTU1NzA3Iiwic2VsZWN0ZWQiOiJkZjFkOWQ1NzQwYjgwNDIwOTMxNjkwOWUwNmE4ZWQxZmZkMDgyYWJhYTZlZDc1Nzc5YTZlZmQ3MTJmNTU1NzA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsInNlbGVjdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjY5NDk1NzBhYjRiZDU1MjNiMTg4MTY4NWI4MmIxMDA5Y2ViNjFiNDEwMWU0YWYzZjgyZWFhMTZiZDIxMGY5YyIsInNlbGVjdGVkIjoiMjY5NDk1NzBhYjRiZDU1MjNiMTg4MTY4NWI4MmIxMDA5Y2ViNjFiNDEwMWU0YWYzZjgyZWFhMTZiZDIxMGY5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NTIzYmQ0MTdlMDA0ODk2OGIwMzUxZmFkMDgwNzZkZDc4Mjc0OTMwYzIwNjhlMGI5ZGJlYzg0NTU0ZmRkZDBkIiwic2VsZWN0ZWQiOiI1NTIzYmQ0MTdlMDA0ODk2OGIwMzUxZmFkMDgwNzZkZDc4Mjc0OTMwYzIwNjhlMGI5ZGJlYzg0NTU0ZmRkZDBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzllNTc3YzA2M2FkMWQ4ODM3N2U3YTQxMDg2Y2FjNDFjYjIyNTliZDk0ZjNlYTQ2OGYyYWFmYzVhNGQ2YjQwNiIsInNlbGVjdGVkIjoiNzllNTc3YzA2M2FkMWQ4ODM3N2U3YTQxMDg2Y2FjNDFjYjIyNTliZDk0ZjNlYTQ2OGYyYWFmYzVhNGQ2YjQwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3YTg0OTI5NmIxZTZlMTY2MGRmODIxNjBjNTBjMThhNTEyNzQ2OTUxNjcxNTU3MDkwYjFiMjZiNmQxMGYyMDY4Iiwic2VsZWN0ZWQiOiI3YTg0OTI5NmIxZTZlMTY2MGRmODIxNjBjNTBjMThhNTEyNzQ2OTUxNjcxNTU3MDkwYjFiMjZiNmQxMGYyMDY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2NDNhMjdhZmY0NThmNThhMDI5MTk2ZjRiNTdiNzI1ZWExODcwNzcxMjYyMzdlMWU1ODU1NjU2YWYyZThmMjNmIiwic2VsZWN0ZWQiOiI2NDNhMjdhZmY0NThmNThhMDI5MTk2ZjRiNTdiNzI1ZWExODcwNzcxMjYyMzdlMWU1ODU1NjU2YWYyZThmMjNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
