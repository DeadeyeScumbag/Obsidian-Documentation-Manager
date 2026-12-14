---
fileName: "[documentActions.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentActions.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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


# isHealthIssueEditorActive
---
<!-- id:functionDescription -->
Determines if the active health issue editor is currently active.
<!-- /id:functionDescription -->
<!-- odm:description-hash:470b22d45e1d0928997ca3aff9835905ac9222ff2af44ac706532f5baff02b53 -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
`true` if the active health issue editor is currently active, otherwise `false`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0b47d5976a42ac3e57c5baece65b461c92c04b7cfbfe57950d350ec9a94496fb -->

<!-- id:example -->
### Usage example

```ts
const result = isHealthIssueEditorActive();
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:bbfab5ddcf196dcbb1e2d3cf5a6736d4c5655624482a7a2ce198d774ad39ccac -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocIdentity`, `isDocumentEditorActive`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:89ed7ca7e39955f0c08795989b19cc4350f2564f9421b5eee27499c97c271466 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJvcGVuQnVnTGlua1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImNmMjE5ODI2MzNmY2IwMjA3YmFhMDQwMTEwZDRlNWUzZjU0YTBlOGUwMTY0ZjJhMWQzMjgzODQ0ODE5ZDgwMTgiLCJzZWxlY3RlZCI6ImNmMjE5ODI2MzNmY2IwMjA3YmFhMDQwMTEwZDRlNWUzZjU0YTBlOGUwMTY0ZjJhMWQzMjgzODQ0ODE5ZDgwMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0Y2I1MDM5YmZkYWYzZGU4ZWIwMTU5MzEyNzNlZWU1NWY3YmY4YzYzM2M3Y2JlMmRlZGU2ODc2NDFkMDMzNTYwIiwic2VsZWN0ZWQiOiI0Y2I1MDM5YmZkYWYzZGU4ZWIwMTU5MzEyNzNlZWU1NWY3YmY4YzYzM2M3Y2JlMmRlZGU2ODc2NDFkMDMzNTYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YjY4MjIyNDg4MjY5ZGU1YzNiNGQ4NzU2YmE5ZmI1MTE5OGQ3YjMyMzM1YmRmODAwYTcyYmYzMjNjOGIzNDQ5Iiwic2VsZWN0ZWQiOiI0YjY4MjIyNDg4MjY5ZGU1YzNiNGQ4NzU2YmE5ZmI1MTE5OGQ3YjMyMzM1YmRmODAwYTcyYmYzMjNjOGIzNDQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMjhiZGQ4NDNkNzg5ZmY4MzBkYzRmZTY4ZmQyNzA2OTQ2ZTkxMjBiMWYxOTQwNmZkYzBlZTM4MzVmNGEzN2E5Iiwic2VsZWN0ZWQiOiJhMjhiZGQ4NDNkNzg5ZmY4MzBkYzRmZTY4ZmQyNzA2OTQ2ZTkxMjBiMWYxOTQwNmZkYzBlZTM4MzVmNGEzN2E5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkJ1Z0xpbmtcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTIwNDM4YTVkNjY2ZWZiOTU2ZDA4ZTBlYTNiY2ZhMjE0NTc2YjMxODViMDRkMWUyMjdmYTQ5OWJhZDZjMDM2MyIsInNlbGVjdGVkIjoiNTIwNDM4YTVkNjY2ZWZiOTU2ZDA4ZTBlYTNiY2ZhMjE0NTc2YjMxODViMDRkMWUyMjdmYTQ5OWJhZDZjMDM2MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYTQ1MjQxN2M0N2EyYjM2ZjliYzdjNGFkZWMzMzQwNTk0MjNhNDQ0ZGNiODQ2YzVmMjY2YmRjMWY0NWIwNzZhYSIsInNlbGVjdGVkIjoiYTQ1MjQxN2M0N2EyYjM2ZjliYzdjNGFkZWMzMzQwNTk0MjNhNDQ0ZGNiODQ2YzVmMjY2YmRjMWY0NWIwNzZhYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuQnVnTGlua1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2MwNmE1NGI1MDk3NzgyNzllODUyMjY0YTg1ODVjNTkzZGZlODUyOGE4NjNkOWZhNDQ2ZDRmZDBjNjZlOTNlYSIsInNlbGVjdGVkIjoiM2MwNmE1NGI1MDk3NzgyNzllODUyMjY0YTg1ODVjNTkzZGZlODUyOGE4NjNkOWZhNDQ2ZDRmZDBjNjZlOTNlYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5CdWdMaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk0YmIzNDQ2N2JhZGM2ZjM2ZTgzOGQyMzYxMmNlYTllNzAxYTdiYzE4ZDM2M2U4MWY0ZTQwNjYzZGE2ZmQ1ZDQiLCJzZWxlY3RlZCI6Ijk0YmIzNDQ2N2JhZGM2ZjM2ZTgzOGQyMzYxMmNlYTllNzAxYTdiYzE4ZDM2M2U4MWY0ZTQwNjYzZGE2ZmQ1ZDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMjEzOGMxM2Y2MmU5OTNiMDg2MjQ5NGI4OTQ2ZGVjODY4YjQyZmIzYTU2ODY1OWE4ZWZmNzM5NmYxNWZlYWFkYSIsInNlbGVjdGVkIjoiMjEzOGMxM2Y2MmU5OTNiMDg2MjQ5NGI4OTQ2ZGVjODY4YjQyZmIzYTU2ODY1OWE4ZWZmNzM5NmYxNWZlYWFkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZhZDljNTE3Nzk3MWJiOGRlZGM1Zjc4NDlmYmE3OTEwMGJjOTg2ODRmNTA3MzdiZDNlYmJkNGI4ZjU0MDBiNTYiLCJzZWxlY3RlZCI6IjZhZDljNTE3Nzk3MWJiOGRlZGM1Zjc4NDlmYmE3OTEwMGJjOTg2ODRmNTA3MzdiZDNlYmJkNGI4ZjU0MDBiNTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NjA5MjFhOTE5YTNlYzRjYzQ4ZTE4NmY2MzEwYzNiNTg3NDRlM2Q1Njg2YTk2MmRkN2I5NjcwMzRkNTdkZGQ1Iiwic2VsZWN0ZWQiOiI4NjA5MjFhOTE5YTNlYzRjYzQ4ZTE4NmY2MzEwYzNiNTg3NDRlM2Q1Njg2YTk2MmRkN2I5NjcwMzRkNTdkZGQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1YTdkMjcxZjYzMTI5MDU4MmUyNWVlN2I3YTZjZGYyYmFjMDUzMzYzY2VlNjM4N2EzNTk1YjY2MDM0NWVlMzc3Iiwic2VsZWN0ZWQiOiI1YTdkMjcxZjYzMTI5MDU4MmUyNWVlN2I3YTZjZGYyYmFjMDUzMzYzY2VlNjM4N2EzNTk1YjY2MDM0NWVlMzc3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlblByb2plY3RIZWFsdGhGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuUHJvamVjdEhlYWx0aEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Qcm9qZWN0SGVhbHRoRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjA2MDMxMjZmNWM1NzIxNGRkODlhMTc4NmU5NDE1NWQ4YjRkNDBlZmQ5MDM3YWE5MDBmMWI1MmUwY2JmODA0NzEiLCJzZWxlY3RlZCI6IjA2MDMxMjZmNWM1NzIxNGRkODlhMTc4NmU5NDE1NWQ4YjRkNDBlZmQ5MDM3YWE5MDBmMWI1MmUwY2JmODA0NzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4NTIwZDExZDhiZjNjZjY2MjI0ZTBjYWVlNWEzM2YwNWQ5YjFlNWQ2ZjZmOTA5M2ViYzQzZDM4YWM1NjliNjNlIiwic2VsZWN0ZWQiOiI4NTIwZDExZDhiZjNjZjY2MjI0ZTBjYWVlNWEzM2YwNWQ5YjFlNWQ2ZjZmOTA5M2ViYzQzZDM4YWM1NjliNjNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4NWE0YWExYjMzNjQ2OGRlMDEwNWQyNThkYjdhZGFmZjI3NjkwZTc0ZDRkYTA2NzZmZTAyNjViYmJjYjBlMDBmIiwic2VsZWN0ZWQiOiI4NWE0YWExYjMzNjQ2OGRlMDEwNWQyNThkYjdhZGFmZjI3NjkwZTc0ZDRkYTA2NzZmZTAyNjViYmJjYjBlMDBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YzVmNDY5Y2FiNzFkYjA3NWZjMzcwNzc4MTcyYWNiMDM5YWU4YTI2MmQ3OTEwYmY1NjdlNjNhMTkzNWZkOGVlIiwic2VsZWN0ZWQiOiI5YzVmNDY5Y2FiNzFkYjA3NWZjMzcwNzc4MTcyYWNiMDM5YWU4YTI2MmQ3OTEwYmY1NjdlNjNhMTkzNWZkOGVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5MDY2MDM1ZWNhNTc0ZTI0ZWRiODRhZDhmMzdjODM3NjBmNmU5YzE3MWE3ZTA1MzM0N2Q3NmQwMThkZTk4YjIzIiwic2VsZWN0ZWQiOiI5MDY2MDM1ZWNhNTc0ZTI0ZWRiODRhZDhmMzdjODM3NjBmNmU5YzE3MWE3ZTA1MzM0N2Q3NmQwMThkZTk4YjIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jSWRlbnRpdHlcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NJZGVudGl0eVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY0lkZW50aXR5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjI2OTQ5NTcwYWI0YmQ1NTIzYjE4ODE2ODViODJiMTAwOWNlYjYxYjQxMDFlNGFmM2Y4MmVhYTE2YmQyMTBmOWMiLCJzZWxlY3RlZCI6IjI2OTQ5NTcwYWI0YmQ1NTIzYjE4ODE2ODViODJiMTAwOWNlYjYxYjQxMDFlNGFmM2Y4MmVhYTE2YmQyMTBmOWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTUyM2JkNDE3ZTAwNDg5NjhiMDM1MWZhZDA4MDc2ZGQ3ODI3NDkzMGMyMDY4ZTBiOWRiZWM4NDU1NGZkZGQwZCIsInNlbGVjdGVkIjoiNTUyM2JkNDE3ZTAwNDg5NjhiMDM1MWZhZDA4MDc2ZGQ3ODI3NDkzMGMyMDY4ZTBiOWRiZWM4NDU1NGZkZGQwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc5ZTU3N2MwNjNhZDFkODgzNzdlN2E0MTA4NmNhYzQxY2IyMjU5YmQ5NGYzZWE0NjhmMmFhZmM1YTRkNmI0MDYiLCJzZWxlY3RlZCI6Ijc5ZTU3N2MwNjNhZDFkODgzNzdlN2E0MTA4NmNhYzQxY2IyMjU5YmQ5NGYzZWE0NjhmMmFhZmM1YTRkNmI0MDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiN2E4NDkyOTZiMWU2ZTE2NjBkZjgyMTYwYzUwYzE4YTUxMjc0Njk1MTY3MTU1NzA5MGIxYjI2YjZkMTBmMjA2OCIsInNlbGVjdGVkIjoiN2E4NDkyOTZiMWU2ZTE2NjBkZjgyMTYwYzUwYzE4YTUxMjc0Njk1MTY3MTU1NzA5MGIxYjI2YjZkMTBmMjA2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjQzYTI3YWZmNDU4ZjU4YTAyOTE5NmY0YjU3YjcyNWVhMTg3MDc3MTI2MjM3ZTFlNTg1NTY1NmFmMmU4ZjIzZiIsInNlbGVjdGVkIjoiNjQzYTI3YWZmNDU4ZjU4YTAyOTE5NmY0YjU3YjcyNWVhMTg3MDc3MTI2MjM3ZTFlNTg1NTY1NmFmMmU4ZjIzZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTURXZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNRFdlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01EV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3OTcwNTFkMWNlM2VlZDcwOTFlNjllYzRlOGFkYThkZmU2ZTRjYWFlM2Y3MjBmNjZjZWI2NzEzMjkyN2Q0ZTdjIiwic2VsZWN0ZWQiOiI3OTcwNTFkMWNlM2VlZDcwOTFlNjllYzRlOGFkYThkZmU2ZTRjYWFlM2Y3MjBmNjZjZWI2NzEzMjkyN2Q0ZTdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGM4OWVlNDFlOTQ4YzZlZDYyYmU4YmE3NTBjYjZmZDUyOTM4MjI0ZDkxY2U3ZmNlMGE0OGYxMjM4ZjQyOWNjYSIsInNlbGVjdGVkIjoiZGM4OWVlNDFlOTQ4YzZlZDYyYmU4YmE3NTBjYjZmZDUyOTM4MjI0ZDkxY2U3ZmNlMGE0OGYxMjM4ZjQyOWNjYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsInNlbGVjdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDUzNjA0YjNlYzQ2ZDI1ZWM0MzQ2ZTgwNjFkMTdhNmVhZjNmZTk0ZDY1MjZhZjU5YjAxZDMwZGJjYmQ2Yzg2YiIsInNlbGVjdGVkIjoiMDUzNjA0YjNlYzQ2ZDI1ZWM0MzQ2ZTgwNjFkMTdhNmVhZjNmZTk0ZDY1MjZhZjU5YjAxZDMwZGJjYmQ2Yzg2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTUzNDczODUzZjc5ZGU4MTA4NTNjNThiMjhkNWQ0M2U2NGEyYzBkN2I1OTc0ODE0NDA3MWMwM2EyNDRiNGYxNSIsInNlbGVjdGVkIjoiYTUzNDczODUzZjc5ZGU4MTA4NTNjNThiMjhkNWQ0M2U2NGEyYzBkN2I1OTc0ODE0NDA3MWMwM2EyNDRiNGYxNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzc3YjYyYTA2NGQ0YTBhZThjNmExZTM5YzUzMjdlOWM2NTE5Y2VjNWJhZWVkNjA2NmNjMTMzNjk2NDY1ZDY4ZiIsInNlbGVjdGVkIjoiYzc3YjYyYTA2NGQ0YTBhZThjNmExZTM5YzUzMjdlOWM2NTE5Y2VjNWJhZWVkNjA2NmNjMTMzNjk2NDY1ZDY4ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImZiZTYzZGY4MTdhZTZhYWE2YmExYmE3YWRlNTg3YjQyMWY3NmJkOGQ2NDc5MDhmMTdiMWJlNTlkOWY2MzkyODEiLCJzZWxlY3RlZCI6ImZiZTYzZGY4MTdhZTZhYWE2YmExYmE3YWRlNTg3YjQyMWY3NmJkOGQ2NDc5MDhmMTdiMWJlNTlkOWY2MzkyODEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjgyZjJhNDY4ZTFmMmU2NjUwZmExNDM3NGU0OTM5OGZmOGQyZWY4NGE2ZGM3OTgxNTY4YmIwMDk1OTZiOGFiNmUiLCJzZWxlY3RlZCI6IjgyZjJhNDY4ZTFmMmU2NjUwZmExNDM3NGU0OTM5OGZmOGQyZWY4NGE2ZGM3OTgxNTY4YmIwMDk1OTZiOGFiNmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY1BhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJzZWxlY3RlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmQyZDAyZDc2ZDYzOGM4ZjcyMjI5OGM1ZDI2ZDQwMzY0M2NiOGIxNjQyYmJlMWZhYmYxZjg2OGMxMTQzZmMwNyIsInNlbGVjdGVkIjoiNmQyZDAyZDc2ZDYzOGM4ZjcyMjI5OGM1ZDI2ZDQwMzY0M2NiOGIxNjQyYmJlMWZhYmYxZjg2OGMxMTQzZmMwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsInNlbGVjdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJzZWxlY3RlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jUGFpclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNGYxYjEzZjNmODA5OGIzNDQ4NDJhNzEzZTE3ZWViZWY3NDgyZTQ2MDNlYmFiYjA1NDUyMzQ3OTNhZTMxMDU1Iiwic2VsZWN0ZWQiOiIzNGYxYjEzZjNmODA5OGIzNDQ4NDJhNzEzZTE3ZWViZWY3NDgyZTQ2MDNlYmFiYjA1NDUyMzQ3OTNhZTMxMDU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmM5MjljZWY1ZmI3NDE4MGFiZjkwMjZmYmM1NGJkNzM0ZTFkY2UyZmJjNWYwNmU5MGU4ODg0ODdhYmUxNjEwMSIsInNlbGVjdGVkIjoiYmM5MjljZWY1ZmI3NDE4MGFiZjkwMjZmYmM1NGJkNzM0ZTFkY2UyZmJjNWYwNmU5MGU4ODg0ODdhYmUxNjEwMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjN2I0YTQwNTAwYjhkMTE3NDQ3OGQxNjkyMGNjN2E2MDQ2ZjczZDlhNjM2ZDY2OTdjMWRlOGI1Y2I2ZTY4NjdlIiwic2VsZWN0ZWQiOiJjN2I0YTQwNTAwYjhkMTE3NDQ3OGQxNjkyMGNjN2E2MDQ2ZjczZDlhNjM2ZDY2OTdjMWRlOGI1Y2I2ZTY4NjdlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzA4ZTc1YzhkN2Q4MmVmZTkxZDY5NjA4ZjE3NTBhZjc1N2ViYWRmMWYwM2U5MjM0NjMxZTRlYWJiYmUyOGQ3NCIsInNlbGVjdGVkIjoiYzA4ZTc1YzhkN2Q4MmVmZTkxZDY5NjA4ZjE3NTBhZjc1N2ViYWRmMWYwM2U5MjM0NjMxZTRlYWJiYmUyOGQ3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY1BhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZmU3NjI5NGI3NWU4ZDc3ZWUxMjc1MzA3YmJmNzIzM2ZjY2UyMDcyNzYzNjkwMTM2ZTk1NDI2YmYyYjYwY2I1Iiwic2VsZWN0ZWQiOiI1ZmU3NjI5NGI3NWU4ZDc3ZWUxMjc1MzA3YmJmNzIzM2ZjY2UyMDcyNzYzNjkwMTM2ZTk1NDI2YmYyYjYwY2I1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlMzI1MTg1MzQwN2RjOWNkY2FjZjhiZmExZTk2Yzc5NGM0YWQwYTlmYmJiZTNlMzI5OTE0YWNmMmMyNjU2YTJmIiwic2VsZWN0ZWQiOiJlMzI1MTg1MzQwN2RjOWNkY2FjZjhiZmExZTk2Yzc5NGM0YWQwYTlmYmJiZTNlMzI5OTE0YWNmMmMyNjU2YTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhmNjNjMTRkMjUyNTBiZjEzNGU1OGE0NzRhMzJiZmZhODI4ZThjZjlkYWM5YTY5Yjc1MTc2M2RmNDNkZTAxYjEiLCJzZWxlY3RlZCI6IjhmNjNjMTRkMjUyNTBiZjEzNGU1OGE0NzRhMzJiZmZhODI4ZThjZjlkYWM5YTY5Yjc1MTc2M2RmNDNkZTAxYjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMWFlOWU3MTgxNWY1ZmIwMjIxMzM1MzFjNWQ4N2NjNTZlZmQ1ZDZhMTNkMzQzNWFkYTY3NjZlZWVlZjU5Y2JlIiwic2VsZWN0ZWQiOiIxMWFlOWU3MTgxNWY1ZmIwMjIxMzM1MzFjNWQ4N2NjNTZlZmQ1ZDZhMTNkMzQzNWFkYTY3NjZlZWVlZjU5Y2JlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIwNzQzZGU2NDEzZDIzNWFmZDE0OTZiNWE2MDUwMDEyMjY4Yjc1YTMyNjFiZjI0YjJhMjFlODkxNjZjNmUyMGIiLCJzZWxlY3RlZCI6ImIwNzQzZGU2NDEzZDIzNWFmZDE0OTZiNWE2MDUwMDEyMjY4Yjc1YTMyNjFiZjI0YjJhMjFlODkxNjZjNmUyMGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsInNlbGVjdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI5NTQ0YjZmN2MzOWJlOGNiMTliNmU2MWJiZmE3MGQ2MTA1OTM5NjdmOWE4OGU5ZWZhNjkyMGMyZWFjY2NmMzYiLCJzZWxlY3RlZCI6ImI5NTQ0YjZmN2MzOWJlOGNiMTliNmU2MWJiZmE3MGQ2MTA1OTM5NjdmOWE4OGU5ZWZhNjkyMGMyZWFjY2NmMzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU4NTViMTlkMzFjNjZmNjhhZDNjNzU5YTUzZjU2ODhlYTAyNjVjZGM0NWMxMTY2MTUzY2QyNTdlMThjYWEyYTgiLCJzZWxlY3RlZCI6IjU4NTViMTlkMzFjNjZmNjhhZDNjNzU5YTUzZjU2ODhlYTAyNjVjZGM0NWMxMTY2MTUzY2QyNTdlMThjYWEyYTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNTM2MDRiM2VjNDZkMjVlYzQzNDZlODA2MWQxN2E2ZWFmM2ZlOTRkNjUyNmFmNTliMDFkMzBkYmNiZDZjODZiIiwic2VsZWN0ZWQiOiIwNTM2MDRiM2VjNDZkMjVlYzQzNDZlODA2MWQxN2E2ZWFmM2ZlOTRkNjUyNmFmNTliMDFkMzBkYmNiZDZjODZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGY1NWJhMTI4NjRjZWI2ZmZlOWFmMmVmMzQzYzg0YmMxZTVkMGQwNTRiMDMyNWI2ODQ1YWI1MGFmY2EwZDhjOSIsInNlbGVjdGVkIjoiMGY1NWJhMTI4NjRjZWI2ZmZlOWFmMmVmMzQzYzg0YmMxZTVkMGQwNTRiMDMyNWI2ODQ1YWI1MGFmY2EwZDhjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImRlZjQ2NTZmYzhmNTc4MTBmMGJlYzk5ZDFkN2QzOGFlNzljMGE5NGNkMGI4ODI4MGFkNDMwZDgzYjBmMzY4MWMiLCJzZWxlY3RlZCI6ImRlZjQ2NTZmYzhmNTc4MTBmMGJlYzk5ZDFkN2QzOGFlNzljMGE5NGNkMGI4ODI4MGFkNDMwZDgzYjBmMzY4MWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDUwZmYxMzRkYmE0OTVlZTRiZjkxYTJjYmUwZTM3MzA5M2Q2ZmVlN2MxZmU3YmZmYzYwY2E1MDVjNmE3YjhjNyIsInNlbGVjdGVkIjoiNDUwZmYxMzRkYmE0OTVlZTRiZjkxYTJjYmUwZTM3MzA5M2Q2ZmVlN2MxZmU3YmZmYzYwY2E1MDVjNmE3YjhjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY1BhaXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImRmMWQ5ZDU3NDBiODA0MjA5MzE2OTA5ZTA2YThlZDFmZmQwODJhYmFhNmVkNzU3NzlhNmVmZDcxMmY1NTU3MDciLCJzZWxlY3RlZCI6ImRmMWQ5ZDU3NDBiODA0MjA5MzE2OTA5ZTA2YThlZDFmZmQwODJhYmFhNmVkNzU3NzlhNmVmZDcxMmY1NTU3MDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2NQYWlyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiMDhhMGZkMGUzYjRhZDEwYWQyOTA4NmI1N2I2ODFhMWZiYjAyNzJiODFhMjExZTE0ZjYxYjIxYmFhMGFkYTViIiwic2VsZWN0ZWQiOiJiMDhhMGZkMGUzYjRhZDEwYWQyOTA4NmI1N2I2ODFhMWZiYjAyNzJiODFhMjExZTE0ZjYxYjIxYmFhMGFkYTViIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jUGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjdjMTk4MTA2NGY2ZWU3YTczYjlhZDEwZDdhOGQ0NjViNmMyZmRiMDMxMjIyYmFiNmZhMzVlOTg4MDQwY2Y0MTYiLCJzZWxlY3RlZCI6IjdjMTk4MTA2NGY2ZWU3YTczYjlhZDEwZDdhOGQ0NjViNmMyZmRiMDMxMjIyYmFiNmZhMzVlOTg4MDQwY2Y0MTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2ZGUyZTcxOGU2ZmI4ZmExMzRlNDcyNjgxMGEzZGNhODQ0ZDU0NjIwYjYzZTk2MTA5ZGIxYjkxYmVmOTE2ZGQxIiwic2VsZWN0ZWQiOiI2ZGUyZTcxOGU2ZmI4ZmExMzRlNDcyNjgxMGEzZGNhODQ0ZDU0NjIwYjYzZTk2MTA5ZGIxYjkxYmVmOTE2ZGQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMjJkNmYxZDU3NWM1YWY0ODg5MzBkNzRiZDA5OTU5OGRiYzFhZjZkNzlmNGM1MjM1ODAzMzBmZWIwYzcxNjFjIiwic2VsZWN0ZWQiOiIyMjJkNmYxZDU3NWM1YWY0ODg5MzBkNzRiZDA5OTU5OGRiYzFhZjZkNzlmNGM1MjM1ODAzMzBmZWIwYzcxNjFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MWY3MTI1OTI2NDllMzM2YWI5ZjZlODIzN2Y0NGMxOGJhMjhjY2Q0ZjRhM2IxYzg2ODM3YzkxOTExOGVmODhjIiwic2VsZWN0ZWQiOiI3MWY3MTI1OTI2NDllMzM2YWI5ZjZlODIzN2Y0NGMxOGJhMjhjY2Q0ZjRhM2IxYzg2ODM3YzkxOTExOGVmODhjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDRiOGMzM2ZjMjUzZjg3ZTMyZDk0NmNiY2M4ODMxMDM0MDBkNTgyZTVkNDc2OTZlMjc2YWU0MGVmMmVmMWI2MSIsInNlbGVjdGVkIjoiMDRiOGMzM2ZjMjUzZjg3ZTMyZDk0NmNiY2M4ODMxMDM0MDBkNTgyZTVkNDc2OTZlMjc2YWU0MGVmMmVmMWI2MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZTEzZTg4YzU4NGY3M2U2ZmMxZTZmY2JlOTA4Nzg3MmM3ODYxYjljMWJiNTI4MDg3MWM5MDQ1MDQzMjBiYzIzMSIsInNlbGVjdGVkIjoiZTEzZTg4YzU4NGY3M2U2ZmMxZTZmY2JlOTA4Nzg3MmM3ODYxYjljMWJiNTI4MDg3MWM5MDQ1MDQzMjBiYzIzMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjVhNzdlZDQ0ODQyOWY3MzhkYjhhMTI5Y2VlNzdiZWVjMjI4OGFmNWJhNGI3ZGEzMjMzN2RmYWE5YjYwMjUyMyIsInNlbGVjdGVkIjoiNjVhNzdlZDQ0ODQyOWY3MzhkYjhhMTI5Y2VlNzdiZWVjMjI4OGFmNWJhNGI3ZGEzMjMzN2RmYWE5YjYwMjUyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzcyMGNjOWI0M2UwYmIwMzc0ZDUzNGRlOWFmYzQwODRmY2MyNDQzZmE4OTQwMDJlZTdiYjcwZDliNDUzMjU5ZSIsInNlbGVjdGVkIjoiNzcyMGNjOWI0M2UwYmIwMzc0ZDUzNGRlOWFmYzQwODRmY2MyNDQzZmE4OTQwMDJlZTdiYjcwZDliNDUzMjU5ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjI4MzIxNzllYjFiMjdlNjMxM2M4ZDdlMTRkMTY5NGMxODllOWZmNmY3NDg3YTk4ZDczNThlNDkyZjYyZDhmZjIiLCJzZWxlY3RlZCI6IjI4MzIxNzllYjFiMjdlNjMxM2M4ZDdlMTRkMTY5NGMxODllOWZmNmY3NDg3YTk4ZDczNThlNDkyZjYyZDhmZjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImFiOGE0ODdlNGUyYTBlOThmNmNlNGUwZjZiMDljMDgwNmI3ZDAwYzdmMTViZTA2Yjc1M2YwNjcxMDU5NGExMzYiLCJzZWxlY3RlZCI6ImFiOGE0ODdlNGUyYTBlOThmNmNlNGUwZjZiMDljMDgwNmI3ZDAwYzdmMTViZTA2Yjc1M2YwNjcxMDU5NGExMzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjFjYmM4ZjBmNzQ0NDcyZDgzOGQ4ODI5Y2MyZDU1NzAzZDdlZGI4MjFhNDEzY2ExOTE0ZmRkZDBhNDZiOGQ2YzgiLCJzZWxlY3RlZCI6IjFjYmM4ZjBmNzQ0NDcyZDgzOGQ4ODI5Y2MyZDU1NzAzZDdlZGI4MjFhNDEzY2ExOTE0ZmRkZDBhNDZiOGQ2YzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3ZThhOTBlZWRlMGNmZTMzZWIzZTM1MTY0ZjkyNjhkMmRlZjkyYWUxMWM3NjQ5MDcyMDE3MDJjM2IzMGI4NTY1Iiwic2VsZWN0ZWQiOiI3ZThhOTBlZWRlMGNmZTMzZWIzZTM1MTY0ZjkyNjhkMmRlZjkyYWUxMWM3NjQ5MDcyMDE3MDJjM2IzMGI4NTY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjNGEyN2MyZmZkZWFkYmYyMTgwMzlkMDIyNjQ5MDlhYjc3NDk3MDQ0NjlmZWVjZjdmZWIyMGE1MWNlMTgyMDljIiwic2VsZWN0ZWQiOiJjNGEyN2MyZmZkZWFkYmYyMTgwMzlkMDIyNjQ5MDlhYjc3NDk3MDQ0NjlmZWVjZjdmZWIyMGE1MWNlMTgyMDljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJlYjAxMzBhMzM1OGRiMzcxNjk4MWUyMjA2ZDkwNDJmYWRlNzU1MGFkN2IzZDM1NTRmYmNlY2Y3ZTExYTZmYTg5Iiwic2VsZWN0ZWQiOiJlYjAxMzBhMzM1OGRiMzcxNjk4MWUyMjA2ZDkwNDJmYWRlNzU1MGFkN2IzZDM1NTRmYmNlY2Y3ZTExYTZmYTg5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNIZWFsdGhJc3N1ZUVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjIyNzUxMWJiMDY5Zjg5ODQ5MDg0NjkzYjNjZGNlYjJhZGU4ZTBmNWY3NTFhYjljNzEyZWZmNTFjMmY3MTkzZWEiLCJzZWxlY3RlZCI6IjIyNzUxMWJiMDY5Zjg5ODQ5MDg0NjkzYjNjZGNlYjJhZGU4ZTBmNWY3NTFhYjljNzEyZWZmNTFjMmY3MTkzZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0hlYWx0aElzc3VlRWRpdG9yQWN0aXZlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjQ3MGIyMmQ0NWUxZDA5Mjg5OTdjYTNhZmY5ODM1OTA1YWM5MjIyZmYyYWY0NGFjNzA2NTMyZjViYWZmMDJiNTMiLCJzZWxlY3RlZCI6IjQ3MGIyMmQ0NWUxZDA5Mjg5OTdjYTNhZmY5ODM1OTA1YWM5MjIyZmYyYWY0NGFjNzA2NTMyZjViYWZmMDJiNTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0hlYWx0aElzc3VlRWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNIZWFsdGhJc3N1ZUVkaXRvckFjdGl2ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNIZWFsdGhJc3N1ZUVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSGVhbHRoSXNzdWVFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI0N2Q1OTc2YTQyYWMzZTU3YzViYWVjZTY1YjQ2MWM5MmMwNGI3Y2ZiZmU1Nzk1MGQzNTBlYzlhOTQ0OTZmYiIsInNlbGVjdGVkIjoiMGI0N2Q1OTc2YTQyYWMzZTU3YzViYWVjZTY1YjQ2MWM5MmMwNGI3Y2ZiZmU1Nzk1MGQzNTBlYzlhOTQ0OTZmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSGVhbHRoSXNzdWVFZGl0b3JBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0hlYWx0aElzc3VlRWRpdG9yQWN0aXZlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImJiZmFiNWRkY2YxOTZkY2JiMWUyZDNjZjVhNjczNmQ0YzU2NTU2MjQ0ODJhN2EyY2UxOThkNzc0YWQzOWNjYWMiLCJzZWxlY3RlZCI6ImJiZmFiNWRkY2YxOTZkY2JiMWUyZDNjZjVhNjczNmQ0YzU2NTU2MjQ0ODJhN2EyY2UxOThkNzc0YWQzOWNjYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0hlYWx0aElzc3VlRWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNIZWFsdGhJc3N1ZUVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiODllZDdjYTdlMzk5NTVmMGMwODc5NTk4OWIxOWNjNDM1MGYyNTY0Zjk0MjFiNWVlZTI3NDk5Yzk3YzI3MTQ2NiIsInNlbGVjdGVkIjoiODllZDdjYTdlMzk5NTVmMGMwODc5NTk4OWIxOWNjNDM1MGYyNTY0Zjk0MjFiNWVlZTI3NDk5Yzk3YzI3MTQ2NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSGVhbHRoSXNzdWVFZGl0b3JBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNIZWFsdGhJc3N1ZUVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0hlYWx0aElzc3VlRWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0hlYWx0aElzc3VlRWRpdG9yQWN0aXZlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNIZWFsdGhJc3N1ZUVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
