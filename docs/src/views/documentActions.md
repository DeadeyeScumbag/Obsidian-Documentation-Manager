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
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentPair](src/views/documentPair.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[healthIssueEdits](src/views/healthIssueEdits.md)"
  - "[restoreDocument](src/views/restoreDocument.md)"
---
# getActiveDocumentIdentity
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
const result = getActiveDocumentIdentity();
// result: vscode.TextDocument | vscode.TabInputText | vscode.TabInputCustom | vscode.TabInputWebview | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:921e580c288d17835b655e5fbfdf964d7c145df0ce8feb78b600d1913a63357f -->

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


# isMarkdownWebviewPreviewActive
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
const result = isMarkdownWebviewPreviewActive();
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:8fea9e0a793fe9041a7d3cdc978758ee50996545d2275ded05d9e938538a9404 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentIdentity`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2041dd54d8624228b1600dd252348aa200aaff810c8e82464d2901096efdd04f -->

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


# resolveDocumentPair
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
// document: vscode.TextDocument | undefined (required) - The active document.
const result = await resolveDocumentPair(document);
// result: DocumentPair | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:e2bbcd88cfb49aa7eb9cc79cbc71a273edd61a48e285f2d6f0a6eccc47ddaf8b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[
        "typescript",
        "typescriptreact",
        "javascript",
        "javascriptreact",
      ].includes`, `isWatchedFile`, `shouldIgnorePath`, `getPairedMarkdownPath`, `isInsideRoot`, `path.extname(filePath).toLowerCase`, `path.extname`, `getRelPath`, `isSourceEntryRoot`, `candidates.add`, `getDocRelativePath`, `path.relative`, `relative.startsWith`, `path.isAbsolute`, `path.join`, `path.dirname`, `path.basename`, `fs.readdir`, `isMissingFileError`, `[...SOURCE_FILE_EXTENSIONS].some`, `projectRelative.startsWith`, `path.resolve`, `repExt`, `(await fs.stat(candidate)).isFile`, `fs.stat`, `matches.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:12746f5b069092a654b73045db5f17a34c2d21f079db7700efaf9208b51ece5e -->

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


# getActiveDocumentPair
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
const result = await getActiveDocumentPair();
// result: DocumentPair | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:4b30f12ac79038c82aabbb1d063a6cf2f5a2dcfef1081e58fb44a4c7a4664e72 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentIdentity`, `isMarkdownWebviewPreviewActive`, `vscode.workspace.openTextDocument`, `resolveDocumentPair`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:06a4022bae5008ec311e54c6d78de4ed15ea78b55b2770857bba9bfcfd26a942 -->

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
Needs review. Observed calls: `getActiveDocumentIdentity`, `getEditorDocument`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:44ff66e77c5d77534bc9290cbe420b384a7b676716e2fd5a757e4dac389e4f3b -->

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


# getDashboardDocumentPair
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
const result = await getDashboardDocumentPair();
// result: DocumentPair | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:41c9923cf1ddac5c3d4749cd2ae27b2a5e4e30d295a5965aa199674689138e0d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentIdentity`, `getActiveDocumentPair`, `getEditorDocument`, `vscode.workspace.openTextDocument`, `vscode.Uri.file`, `resolveDocumentPair`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:17a0a42b0cf0dc91063912917a8c2de86c26f49c1631ccf431056525dc245e83 -->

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
// targetPath: string (required) - The paired Markdown file path.
// line: number (required) - The zero-based task line.
// source: string (required) - The expected original task line.
// checked: boolean (required) - The desired checked state.
await saveTask(targetPath, line, source, checked);
```
<!-- /id:example -->
<!-- odm:example-hash:545465bd8448982dfe9a7499d1df42be5cd70ba7ae50272256a96a15f8f391e6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentPair`, `isInsideRoot`, `getRelPath`, `resInRoot`, `fs.lstat`, `stats.isFile`, `stats.isSymbolicLink`, `vscode.workspace.openTextDocument`, `vscode.Uri.file`, `document.lineAt`, `getCompletionTasks`, `matchesDocumentPair`, `getActiveDocumentIdentity`, `document.getText`, `fs.readFile`, `applyTaskEdit`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c4f54daea7d9399cba68e1aee4c3f6ac79744435c1f2c4646b8d32576242c232 -->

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
// targetPath: string (required) - The expected paired Markdown path.
await openInObsidian(targetPath);
```
<!-- /id:example -->
<!-- odm:example-hash:2e6cf4ceff19b0bcf2c07a2426e9098af1f20818c0b50cfb9f5ee5803be5dc18 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentPair`, `readCompletionStats`, `matchesDocumentPair`, `vscode.env.openExternal`, `vscode.Uri.parse`, `getObsidianUri`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:acf49629d6a4fbb4ef6235d04632bdc4b7f718d99c4c2693613d71049ccd0de4 -->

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

<!-- odm:generated-baseline:eyJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2FlZTkyMGFlMjc1MWEyNGM3ZGUyYmQwOGM3ZjhjZTE5ZTFlNjYyZGNlOWVkZjE0YTdiZmY0MGVlNmUwNTg0MCIsInNlbGVjdGVkIjoiM2FlZTkyMGFlMjc1MWEyNGM3ZGUyYmQwOGM3ZjhjZTE5ZTFlNjYyZGNlOWVkZjE0YTdiZmY0MGVlNmUwNTg0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiODUyMGQxMWQ4YmYzY2Y2NjIyNGUwY2FlZTVhMzNmMDVkOWIxZTVkNmY2ZjkwOTNlYmM0M2QzOGFjNTY5YjYzZSIsInNlbGVjdGVkIjoiODUyMGQxMWQ4YmYzY2Y2NjIyNGUwY2FlZTVhMzNmMDVkOWIxZTVkNmY2ZjkwOTNlYmM0M2QzOGFjNTY5YjYzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6Ijg1YTRhYTFiMzM2NDY4ZGUwMTA1ZDI1OGRiN2FkYWZmMjc2OTBlNzRkNGRhMDY3NmZlMDI2NWJiYmNiMGUwMGYiLCJzZWxlY3RlZCI6Ijg1YTRhYTFiMzM2NDY4ZGUwMTA1ZDI1OGRiN2FkYWZmMjc2OTBlNzRkNGRhMDY3NmZlMDI2NWJiYmNiMGUwMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YzVmNDY5Y2FiNzFkYjA3NWZjMzcwNzc4MTcyYWNiMDM5YWU4YTI2MmQ3OTEwYmY1NjdlNjNhMTkzNWZkOGVlIiwic2VsZWN0ZWQiOiI5YzVmNDY5Y2FiNzFkYjA3NWZjMzcwNzc4MTcyYWNiMDM5YWU4YTI2MmQ3OTEwYmY1NjdlNjNhMTkzNWZkOGVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTIxZTU4MGMyODhkMTc4MzViNjU1ZTVmYmZkZjk2NGQ3YzE0NWRmMGNlOGZlYjc4YjYwMGQxOTEzYTYzMzU3ZiIsInNlbGVjdGVkIjoiOTIxZTU4MGMyODhkMTc4MzViNjU1ZTVmYmZkZjk2NGQ3YzE0NWRmMGNlOGZlYjc4YjYwMGQxOTEzYTYzMzU3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRJZGVudGl0eVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50SWRlbnRpdHlcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudElkZW50aXR5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImMyZjM1OGY5OTgyOWQ0YjcxNTVjNWNlYzA4YTgyMmM1YjRmNmU0ZjI2ZTQxZmRiMjM1MGM4OWM2ZDY1Y2Y4MjkiLCJzZWxlY3RlZCI6ImMyZjM1OGY5OTgyOWQ0YjcxNTVjNWNlYzA4YTgyMmM1YjRmNmU0ZjI2ZTQxZmRiMjM1MGM4OWM2ZDY1Y2Y4MjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTUyM2JkNDE3ZTAwNDg5NjhiMDM1MWZhZDA4MDc2ZGQ3ODI3NDkzMGMyMDY4ZTBiOWRiZWM4NDU1NGZkZGQwZCIsInNlbGVjdGVkIjoiNTUyM2JkNDE3ZTAwNDg5NjhiMDM1MWZhZDA4MDc2ZGQ3ODI3NDkzMGMyMDY4ZTBiOWRiZWM4NDU1NGZkZGQwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc5ZTU3N2MwNjNhZDFkODgzNzdlN2E0MTA4NmNhYzQxY2IyMjU5YmQ5NGYzZWE0NjhmMmFhZmM1YTRkNmI0MDYiLCJzZWxlY3RlZCI6Ijc5ZTU3N2MwNjNhZDFkODgzNzdlN2E0MTA4NmNhYzQxY2IyMjU5YmQ5NGYzZWE0NjhmMmFhZmM1YTRkNmI0MDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGZlYTllMGE3OTNmZTkwNDFhN2QzY2RjOTc4NzU4ZWU1MDk5NjU0NWQyMjc1ZGVkMDVkOWU5Mzg1MzhhOTQwNCIsInNlbGVjdGVkIjoiOGZlYTllMGE3OTNmZTkwNDFhN2QzY2RjOTc4NzU4ZWU1MDk5NjU0NWQyMjc1ZGVkMDVkOWU5Mzg1MzhhOTQwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjA0MWRkNTRkODYyNDIyOGIxNjAwZGQyNTIzNDhhYTIwMGFhZmY4MTBjOGU4MjQ2NGQyOTAxMDk2ZWZkZDA0ZiIsInNlbGVjdGVkIjoiMjA0MWRkNTRkODYyNDIyOGIxNjAwZGQyNTIzNDhhYTIwMGFhZmY4MTBjOGU4MjQ2NGQyOTAxMDk2ZWZkZDA0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzTWFya2Rvd25XZWJ2aWV3UHJldmlld0FjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNNYXJrZG93bldlYnZpZXdQcmV2aWV3QWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc01hcmtkb3duV2Vidmlld1ByZXZpZXdBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYyYWNiMTBhYjY3ZDdhNTY0YWQ5ZmE0YmE2Yjg2OTZiZmQ3NTEzYmI1NGJlOTFlYjNlOWE4M2ViOGI4OGI1OTkiLCJzZWxlY3RlZCI6IjYyYWNiMTBhYjY3ZDdhNTY0YWQ5ZmE0YmE2Yjg2OTZiZmQ3NTEzYmI1NGJlOTFlYjNlOWE4M2ViOGI4OGI1OTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRjODllZTQxZTk0OGM2ZWQ2MmJlOGJhNzUwY2I2ZmQ1MjkzODIyNGQ5MWNlN2ZjZTBhNDhmMTIzOGY0MjljY2EiLCJzZWxlY3RlZCI6ImRjODllZTQxZTk0OGM2ZWQ2MmJlOGJhNzUwY2I2ZmQ1MjkzODIyNGQ5MWNlN2ZjZTBhNDhmMTIzOGY0MjljY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsInNlbGVjdGVkIjoiMTc2ZmViN2U5NWU1YjlkZjA5YTdmMzQ2MzgyNjBmZTBkMzNhMWQ3ODYxZGMxMmE5ZDY2ZDk0ZDgwZWNhZjc3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJzZWxlY3RlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJhNTM0NzM4NTNmNzlkZTgxMDg1M2M1OGIyOGQ1ZDQzZTY0YTJjMGQ3YjU5NzQ4MTQ0MDcxYzAzYTI0NGI0ZjE1Iiwic2VsZWN0ZWQiOiJhNTM0NzM4NTNmNzlkZTgxMDg1M2M1OGIyOGQ1ZDQzZTY0YTJjMGQ3YjU5NzQ4MTQ0MDcxYzAzYTI0NGI0ZjE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTJiYmNkODhjZmI0OWFhN2ViOWNjNzljYmM3MWEyNzNlZGQ2MWE0OGUyODVmMmQ2ZjBhNmVjY2M0N2RkYWY4YiIsInNlbGVjdGVkIjoiZTJiYmNkODhjZmI0OWFhN2ViOWNjNzljYmM3MWEyNzNlZGQ2MWE0OGUyODVmMmQ2ZjBhNmVjY2M0N2RkYWY4YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMjc0NmY1YjA2OTA5MmE2NTRiNzMwNDVkYjVmMTdhMzRjMmQyMWYwNzlkYjc3MDBlZmFmOTIwOGI1MWVjZTVlIiwic2VsZWN0ZWQiOiIxMjc0NmY1YjA2OTA5MmE2NTRiNzMwNDVkYjVmMTdhMzRjMmQyMWYwNzlkYjc3MDBlZmFmOTIwOGI1MWVjZTVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiODJmMmE0NjhlMWYyZTY2NTBmYTE0Mzc0ZTQ5Mzk4ZmY4ZDJlZjg0YTZkYzc5ODE1NjhiYjAwOTU5NmI4YWI2ZSIsInNlbGVjdGVkIjoiODJmMmE0NjhlMWYyZTY2NTBmYTE0Mzc0ZTQ5Mzk4ZmY4ZDJlZjg0YTZkYzc5ODE1NjhiYjAwOTU5NmI4YWI2ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJzZWxlY3RlZCI6Ijc3YWM2YjFlNjg2Zjg5MjRhM2Y0NmIxMzIxZTcwNzM4OTYxMzkxMDVkNmZlNzYzMzIzNGNlOTQxZTAxZTk4ZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI5ZTllY2NjNDMzYWJhZjFjOTllYjQ5NjI2YzMzM2UzYWUyNmYxNTFmMjllMjU1YTg1N2EzZDQ4YzljZDhmNzIiLCJzZWxlY3RlZCI6ImI5ZTllY2NjNDMzYWJhZjFjOTllYjQ5NjI2YzMzM2UzYWUyNmYxNTFmMjllMjU1YTg1N2EzZDQ4YzljZDhmNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsInNlbGVjdGVkIjoiYWVhOTUzZWQzODVmM2Y4NTcxYmYyYWE5NmNiOWUzMGFmNTUxYWJlYjE1NTFkYWVhZWUwNWFkMDFmYWY1ODc1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNTM2MDRiM2VjNDZkMjVlYzQzNDZlODA2MWQxN2E2ZWFmM2ZlOTRkNjUyNmFmNTliMDFkMzBkYmNiZDZjODZiIiwic2VsZWN0ZWQiOiIwNTM2MDRiM2VjNDZkMjVlYzQzNDZlODA2MWQxN2E2ZWFmM2ZlOTRkNjUyNmFmNTliMDFkMzBkYmNiZDZjODZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjM0ZjFiMTNmM2Y4MDk4YjM0NDg0MmE3MTNlMTdlZWJlZjc0ODJlNDYwM2ViYWJiMDU0NTIzNDc5M2FlMzEwNTUiLCJzZWxlY3RlZCI6IjM0ZjFiMTNmM2Y4MDk4YjM0NDg0MmE3MTNlMTdlZWJlZjc0ODJlNDYwM2ViYWJiMDU0NTIzNDc5M2FlMzEwNTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGIzMGYxMmFjNzkwMzhjODJhYWJiYjFkMDYzYTZjZjJmNWEyZGNmZWYxMDgxZTU4ZmI0NGE0YzdhNDY2NGU3MiIsInNlbGVjdGVkIjoiNGIzMGYxMmFjNzkwMzhjODJhYWJiYjFkMDYzYTZjZjJmNWEyZGNmZWYxMDgxZTU4ZmI0NGE0YzdhNDY2NGU3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDZhNDAyMmJhZTUwMDhlYzMxMWU1NGM2ZDc4ZGU0ZWQxNWVhNzhiNTViMjc3MDg1N2JiYTliZmNmZDI2YTk0MiIsInNlbGVjdGVkIjoiMDZhNDAyMmJhZTUwMDhlYzMxMWU1NGM2ZDc4ZGU0ZWQxNWVhNzhiNTViMjc3MDg1N2JiYTliZmNmZDI2YTk0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFjdGl2ZURvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMDhlNzVjOGQ3ZDgyZWZlOTFkNjk2MDhmMTc1MGFmNzU3ZWJhZGYxZjAzZTkyMzQ2MzFlNGVhYmJiZTI4ZDc0Iiwic2VsZWN0ZWQiOiJjMDhlNzVjOGQ3ZDgyZWZlOTFkNjk2MDhmMTc1MGFmNzU3ZWJhZGYxZjAzZTkyMzQ2MzFlNGVhYmJiZTI4ZDc0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QWN0aXZlRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBY3RpdmVEb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3YzE5ODEwNjRmNmVlN2E3M2I5YWQxMGQ3YThkNDY1YjZjMmZkYjAzMTIyMmJhYjZmYTM1ZTk4ODA0MGNmNDE2Iiwic2VsZWN0ZWQiOiI3YzE5ODEwNjRmNmVlN2E3M2I5YWQxMGQ3YThkNDY1YjZjMmZkYjAzMTIyMmJhYjZmYTM1ZTk4ODA0MGNmNDE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmRlMmU3MThlNmZiOGZhMTM0ZTQ3MjY4MTBhM2RjYTg0NGQ1NDYyMGI2M2U5NjEwOWRiMWI5MWJlZjkxNmRkMSIsInNlbGVjdGVkIjoiNmRlMmU3MThlNmZiOGZhMTM0ZTQ3MjY4MTBhM2RjYTg0NGQ1NDYyMGI2M2U5NjEwOWRiMWI5MWJlZjkxNmRkMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjIyZDZmMWQ1NzVjNWFmNDg4OTMwZDc0YmQwOTk1OThkYmMxYWY2ZDc5ZjRjNTIzNTgwMzMwZmViMGM3MTYxYyIsInNlbGVjdGVkIjoiMjIyZDZmMWQ1NzVjNWFmNDg4OTMwZDc0YmQwOTk1OThkYmMxYWY2ZDc5ZjRjNTIzNTgwMzMwZmViMGM3MTYxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjVmYmVjNzk0YjRlZmQwMWNhZTQzOTgxZWI3M2NhNzI1ZWM4OGI2MWRkYzcwNjg2ZTQ4YjY0Njg0NzJjOGI4NiIsInNlbGVjdGVkIjoiMjVmYmVjNzk0YjRlZmQwMWNhZTQzOTgxZWI3M2NhNzI1ZWM4OGI2MWRkYzcwNjg2ZTQ4YjY0Njg0NzJjOGI4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1NDY1YmQ4NDQ4OTgyZGZlOWE3NDk5ZDFkZjQyYmU1Y2Q3MGJhN2FlNTAyNzIyNTZhOTZhMTVmOGYzOTFlNiIsInNlbGVjdGVkIjoiNTQ1NDY1YmQ4NDQ4OTgyZGZlOWE3NDk5ZDFkZjQyYmU1Y2Q3MGJhN2FlNTAyNzIyNTZhOTZhMTVmOGYzOTFlNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVUYXNrXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImM0ZjU0ZGFlYTdkOTM5OWNiYTY4ZTFhZWU0YzNmNmFjNzk3NDQ0MzVjMWYyYzQ2NDZiOGQzMjU3NjI0MmMyMzIiLCJzZWxlY3RlZCI6ImM0ZjU0ZGFlYTdkOTM5OWNiYTY4ZTFhZWU0YzNmNmFjNzk3NDQ0MzVjMWYyYzQ2NDZiOGQzMjU3NjI0MmMyMzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImUxM2U4OGM1ODRmNzNlNmZjMWU2ZmNiZTkwODc4NzJjNzg2MWI5YzFiYjUyODA4NzFjOTA0NTA0MzIwYmMyMzEiLCJzZWxlY3RlZCI6ImUxM2U4OGM1ODRmNzNlNmZjMWU2ZmNiZTkwODc4NzJjNzg2MWI5YzFiYjUyODA4NzFjOTA0NTA0MzIwYmMyMzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZVRhc2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY1YTc3ZWQ0NDg0MjlmNzM4ZGI4YTEyOWNlZTc3YmVlYzIyODhhZjViYTRiN2RhMzIzMzdkZmFhOWI2MDI1MjMiLCJzZWxlY3RlZCI6IjY1YTc3ZWQ0NDg0MjlmNzM4ZGI4YTEyOWNlZTc3YmVlYzIyODhhZjViYTRiN2RhMzIzMzdkZmFhOWI2MDI1MjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc3MjBjYzliNDNlMGJiMDM3NGQ1MzRkZTlhZmM0MDg0ZmNjMjQ0M2ZhODk0MDAyZWU3YmI3MGQ5YjQ1MzI1OWUiLCJzZWxlY3RlZCI6Ijc3MjBjYzliNDNlMGJiMDM3NGQ1MzRkZTlhZmM0MDg0ZmNjMjQ0M2ZhODk0MDAyZWU3YmI3MGQ5YjQ1MzI1OWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyODMyMTc5ZWIxYjI3ZTYzMTNjOGQ3ZTE0ZDE2OTRjMTg5ZTlmZjZmNzQ4N2E5OGQ3MzU4ZTQ5MmY2MmQ4ZmYyIiwic2VsZWN0ZWQiOiIyODMyMTc5ZWIxYjI3ZTYzMTNjOGQ3ZTE0ZDE2OTRjMTg5ZTlmZjZmNzQ4N2E5OGQ3MzU4ZTQ5MmY2MmQ4ZmYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhYjhhNDg3ZTRlMmEwZTk4ZjZjZTRlMGY2YjA5YzA4MDZiN2QwMGM3ZjE1YmUwNmI3NTNmMDY3MTA1OTRhMTM2Iiwic2VsZWN0ZWQiOiJhYjhhNDg3ZTRlMmEwZTk4ZjZjZTRlMGY2YjA5YzA4MDZiN2QwMGM3ZjE1YmUwNmI3NTNmMDY3MTA1OTRhMTM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyMGMyNWZmN2Q1N2M2NWM3Zjg3NGI2ZmZmZDZhNjVlZDY4NWM3ZWQwMjBiY2YzZWM2MzhjOWQyZWEwZTQ4NzA2Iiwic2VsZWN0ZWQiOiIyMGMyNWZmN2Q1N2M2NWM3Zjg3NGI2ZmZmZDZhNjVlZDY4NWM3ZWQwMjBiY2YzZWM2MzhjOWQyZWEwZTQ4NzA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyZTZjZjRjZWZmMTliMGJjZjJjMDdhMjQyNmU5MDk4YWYxZjIwODE4YzBiNTBjZmI5ZjVlZTU4MDNiZTVkYzE4Iiwic2VsZWN0ZWQiOiIyZTZjZjRjZWZmMTliMGJjZjJjMDdhMjQyNmU5MDk4YWYxZjIwODE4YzBiNTBjZmI5ZjVlZTU4MDNiZTVkYzE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkluT2JzaWRpYW5cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWNmNDk2MjlkNmE0ZmJiNGVmNjIzNWQwNDYzMmJkYzRiN2Y3MThkOTljNGMyNjkzNjEzZDcxMDQ5Y2NkMGRlNCIsInNlbGVjdGVkIjoiYWNmNDk2MjlkNmE0ZmJiNGVmNjIzNWQwNDYzMmJkYzRiN2Y3MThkOTljNGMyNjkzNjEzZDcxMDQ5Y2NkMGRlNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzRhMjdjMmZmZGVhZGJmMjE4MDM5ZDAyMjY0OTA5YWI3NzQ5NzA0NDY5ZmVlY2Y3ZmViMjBhNTFjZTE4MjA5YyIsInNlbGVjdGVkIjoiYzRhMjdjMmZmZGVhZGJmMjE4MDM5ZDAyMjY0OTA5YWI3NzQ5NzA0NDY5ZmVlY2Y3ZmViMjBhNTFjZTE4MjA5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSW5PYnNpZGlhblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWIwMTMwYTMzNThkYjM3MTY5ODFlMjIwNmQ5MDQyZmFkZTc1NTBhZDdiM2QzNTU0ZmJjZWNmN2UxMWE2ZmE4OSIsInNlbGVjdGVkIjoiZWIwMTMwYTMzNThkYjM3MTY5ODFlMjIwNmQ5MDQyZmFkZTc1NTBhZDdiM2QzNTU0ZmJjZWNmN2UxMWE2ZmE4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5Jbk9ic2lkaWFuXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZmU3NjI5NGI3NWU4ZDc3ZWUxMjc1MzA3YmJmNzIzM2ZjY2UyMDcyNzYzNjkwMTM2ZTk1NDI2YmYyYjYwY2I1Iiwic2VsZWN0ZWQiOiI1ZmU3NjI5NGI3NWU4ZDc3ZWUxMjc1MzA3YmJmNzIzM2ZjY2UyMDcyNzYzNjkwMTM2ZTk1NDI2YmYyYjYwY2I1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlMzI1MTg1MzQwN2RjOWNkY2FjZjhiZmExZTk2Yzc5NGM0YWQwYTlmYmJiZTNlMzI5OTE0YWNmMmMyNjU2YTJmIiwic2VsZWN0ZWQiOiJlMzI1MTg1MzQwN2RjOWNkY2FjZjhiZmExZTk2Yzc5NGM0YWQwYTlmYmJiZTNlMzI5OTE0YWNmMmMyNjU2YTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhmNjNjMTRkMjUyNTBiZjEzNGU1OGE0NzRhMzJiZmZhODI4ZThjZjlkYWM5YTY5Yjc1MTc2M2RmNDNkZTAxYjEiLCJzZWxlY3RlZCI6IjhmNjNjMTRkMjUyNTBiZjEzNGU1OGE0NzRhMzJiZmZhODI4ZThjZjlkYWM5YTY5Yjc1MTc2M2RmNDNkZTAxYjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMWFlOWU3MTgxNWY1ZmIwMjIxMzM1MzFjNWQ4N2NjNTZlZmQ1ZDZhMTNkMzQzNWFkYTY3NjZlZWVlZjU5Y2JlIiwic2VsZWN0ZWQiOiIxMWFlOWU3MTgxNWY1ZmIwMjIxMzM1MzFjNWQ4N2NjNTZlZmQ1ZDZhMTNkMzQzNWFkYTY3NjZlZWVlZjU5Y2JlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjQ0ZmY2NmU3N2M1ZDc3NTM0YmM5MjkwY2JlNDIwYjM4NGE3YjY3NjcxNmUyZmQ1YTc1N2U0ZGFjMzg5ZTRmM2IiLCJzZWxlY3RlZCI6IjQ0ZmY2NmU3N2M1ZDc3NTM0YmM5MjkwY2JlNDIwYjM4NGE3YjY3NjcxNmUyZmQ1YTc1N2U0ZGFjMzg5ZTRmM2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0RvY3VtZW50RWRpdG9yQWN0aXZlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNEb2N1bWVudEVkaXRvckFjdGl2ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsInNlbGVjdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzRG9jdW1lbnRFZGl0b3JBY3RpdmVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTNlOGU1YjNlMjZlZmMxYmQyOGFmYTFhNDI5MjIzYjI5ZjczOWE2ZTUwMmRjZjczNTZmYjc0ODZhMmNiMDM4MiIsInNlbGVjdGVkIjoiOTNlOGU1YjNlMjZlZmMxYmQyOGFmYTFhNDI5MjIzYjI5ZjczOWE2ZTUwMmRjZjczNTZmYjc0ODZhMmNiMDM4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1ODU1YjE5ZDMxYzY2ZjY4YWQzYzc1OWE1M2Y1Njg4ZWEwMjY1Y2RjNDVjMTE2NjE1M2NkMjU3ZTE4Y2FhMmE4Iiwic2VsZWN0ZWQiOiI1ODU1YjE5ZDMxYzY2ZjY4YWQzYzc1OWE1M2Y1Njg4ZWEwMjY1Y2RjNDVjMTE2NjE1M2NkMjU3ZTE4Y2FhMmE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJzZWxlY3RlZCI6IjA1MzYwNGIzZWM0NmQyNWVjNDM0NmU4MDYxZDE3YTZlYWYzZmU5NGQ2NTI2YWY1OWIwMWQzMGRiY2JkNmM4NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2N1bWVudFBhaXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2N1bWVudFBhaXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGY1NWJhMTI4NjRjZWI2ZmZlOWFmMmVmMzQzYzg0YmMxZTVkMGQwNTRiMDMyNWI2ODQ1YWI1MGFmY2EwZDhjOSIsInNlbGVjdGVkIjoiMGY1NWJhMTI4NjRjZWI2ZmZlOWFmMmVmMzQzYzg0YmMxZTVkMGQwNTRiMDMyNWI2ODQ1YWI1MGFmY2EwZDhjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0MWM5OTIzY2YxZGRhYzVjM2Q0NzQ5Y2QyYWUyN2IyYTVlNGUzMGQyOTVhNTk2NWFhMTk5Njc0Njg5MTM4ZTBkIiwic2VsZWN0ZWQiOiI0MWM5OTIzY2YxZGRhYzVjM2Q0NzQ5Y2QyYWUyN2IyYTVlNGUzMGQyOTVhNTk2NWFhMTk5Njc0Njg5MTM4ZTBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxN2EwYTQyYjBjZjBkYzkxMDYzOTEyOTE3YThjMmRlODZjMjZmNDljMTYzMWNjZjQzMTA1NjUyNWRjMjQ1ZTgzIiwic2VsZWN0ZWQiOiIxN2EwYTQyYjBjZjBkYzkxMDYzOTEyOTE3YThjMmRlODZjMjZmNDljMTYzMWNjZjQzMTA1NjUyNWRjMjQ1ZTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkRG9jdW1lbnRQYWlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImRmMWQ5ZDU3NDBiODA0MjA5MzE2OTA5ZTA2YThlZDFmZmQwODJhYmFhNmVkNzU3NzlhNmVmZDcxMmY1NTU3MDciLCJzZWxlY3RlZCI6ImRmMWQ5ZDU3NDBiODA0MjA5MzE2OTA5ZTA2YThlZDFmZmQwODJhYmFhNmVkNzU3NzlhNmVmZDcxMmY1NTU3MDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmREb2N1bWVudFBhaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsInNlbGVjdGVkIjoiYjA4YTBmZDBlM2I0YWQxMGFkMjkwODZiNTdiNjgxYTFmYmIwMjcyYjgxYTIxMWUxNGY2MWIyMWJhYTBhZGE1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZERvY3VtZW50UGFpclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
