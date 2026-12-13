---
fileName: "[docSync.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/docSync.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# syncFileDocumentation
---
<!-- id:functionDescription -->
Synchronizes the documentation for a single source file.
Completes missing JSDoc and queues the saved source file for synchronization.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7d7d76a34200472cb271abef559201b853e835fadb282f4902b46b6422be1ccf -->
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
<td style="vertical-align: middle; text-align: center;"><code>TextDocument</code></td>
<!-- /id:propsTable.document.type -->
<!-- id:propsTable.document.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.document.req -->
<!-- id:propsTable.document.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.document.default -->
<!-- id:propsTable.document.desciption -->
<td style="vertical-align: middle;">The text document representing the source file to synchronize.</td>
<!-- /id:propsTable.document.desciption -->
</tr>
<!-- /id:propsTable.document -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The relative path of the synchronized source file.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8f2dd015fcdfa559dc8c43025a3936bcfee5cc8d4e72687fcb9eae054025b0ac -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// document: TextDocument (required) - The text document representing the source file to synchronize.
const result = await syncFileDocumentation(document);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:c3440fb4319926b716b0e4806b61a7adc973858cd9d9f07163df66dc60613938 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `srcRoots.some`, `isWatchedFile`, `shouldIgnorePath`, `completeSourceJsDoc`, `document.save`, `initialize`, `fsStat`, `stats?.isFile`, `getRelPath`, `deleteKnownHash`, `queueFileEvent`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:57d1be5299a2b16418aa8acdf15ed723cc1964f00691b2bdfe52691222bf26df -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The active file must be a non-ignored source file under a configured source root.`, `The active source file could not be saved.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:8629c68e6c3f9c3008de6310f6ef3c6e92bc6b0f9e153f5d41d39e2fa03d8cde -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `../fileSync/paths`, `../fileSync/fileWatchers`, `./jsDocEdits`, `../fileSync/scheduling`, `../fileSync/fileSystem`, `../fileSync/indexing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:eda819d138c5d175c85e94fa170e46c136721847ea18e53b5db1d72ca20d5aa6 -->

### Bugs
<!-- odm:function-bugs:44a9f86f347212817ee7d7106153175021e5947bc6f736619f99be7d406d4418 -->
- [ ] The function may throw errors if the active file is not a non-ignored source file under a configured source root or if the file cannot be saved.
<!-- /odm:function-bugs -->


---
<br>
<br>


# syncAllDocumentation
---
<!-- id:functionDescription -->
Synchronizes the documentation for all watched source files.
Optionally generates JSDoc comments before queueing synchronization and updates the documentation indexes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e543cba5d54f54184635d12a9175b02b94a9f4351f8891b3b0be47359a9e955f -->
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
<!-- id:propsTable.generateJsDoc -->
<tr>
<!-- id:propsTable.generateJsDoc.name -->
<td style="vertical-align: middle;"><code>generateJsDoc</code></td>
<!-- /id:propsTable.generateJsDoc.name -->
<!-- id:propsTable.generateJsDoc.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.generateJsDoc.type -->
<!-- id:propsTable.generateJsDoc.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.generateJsDoc.req -->
<!-- id:propsTable.generateJsDoc.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.generateJsDoc.default -->
<!-- id:propsTable.generateJsDoc.desciption -->
<td style="vertical-align: middle;">Whether to generate JSDoc comments for the source files before synchronization.</td>
<!-- /id:propsTable.generateJsDoc.desciption -->
</tr>
<!-- /id:propsTable.generateJsDoc -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;number&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The number of source files that were synchronized.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:19dc3b2c93788e6db1fe748e4db374f3df280a51fd5919c0f9700451b96f4dc7 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// generateJsDoc: boolean (optional; default: false) - Whether to generate JSDoc comments for the source files before synchronization.
const result = await syncAllDocumentation(generateJsDoc);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:8631bfda9446784dd38d1f1161fff995936a3445d499d1c7c8d267a2b36ed096 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initialize`, `queueFilesystemCheckpoint`, `clearKnownHashes`, `createBackpressuredFileEventQueue`, `walkWatchedFiles`, `preparingPaths.has`, `enqueueNext`, `preparingPaths.add`, ``(async () => {
          let stats = await fsStat(absolutePath);
          if (!stats?.isFile()) return undefined;
          if (generateJsDoc) {
            const vscode = await import("vscode");
            const { completeSourceJsDoc } = await import("./jsDocEdits");
            const document = await vscode.workspace.openTextDocument(
              vscode.Uri.file(absolutePath),
            );
            if (document.isDirty) {
              throw new Error(
                `Save the source file before syncing all documentation: ${absolutePath}`,
              );
            }
            if (failure) return undefined;
            await completeSourceJsDoc(document);
            stats = await fsStat(absolutePath);
            if (!stats?.isFile())
              throw new Error(`Source file is unavailable: ${absolutePath}`);
          }
          return {
            relativePath: getRelPath(projectRoot, absolutePath),
            stats,
          };
        })().catch``, `preparations.at`, `Promise.resolve`, `previous
          .then(async () => {
            const prepared = await result;
            if (failure || !prepared) return;
            await enqueueFileEvent(
              prepared.relativePath,
              prepared.stats,
              false,
            );
            count++;
          })
          .catch`, `previous
          .then`, `preparations.push`, `Promise.all`, `preparations.map`, `refreshDocumentationRootIndexes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6acf39b725fa076dfb70cacb1b5fcc4525472f3692ed8be5c2f469bce74e2a0d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/scheduling`, `./ignoredDocumentation`, `../fileSync/indexing`, `vscode`, `./jsDocEdits`, `../fileSync/fileSystem`, `../fileSync/markdown`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:454e30df581e39fc9db10cf4c09d23da6bbae3aa48e7d8fb6b5930166c048678 -->

### Bugs
<!-- odm:function-bugs:0ac09ce7866514fe0fc17764c1a7dfc022f60730611e3cfcc0fdc5003f10a286 -->
- [ ] The function may throw errors if any source file cannot be read or saved during the synchronization process.
<!-- /odm:function-bugs -->


---
<br>
<br>


# deferDocumentPropertiesSync
---
<!-- id:functionDescription -->
Defers documentation synchronization for all watched source files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:677bec94aa37e82967023e07fedb73349b3387a3b0edd63f81edb5137d21f0e8 -->

<!-- id:returns -->
### Returns: Promise&lt;number&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The number of source files deferred for synchronization.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:eb5cb5feec96604f414a89f0c07d10d9f9681979b5aaff8dac9b5da41f603a11 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
const result = await deferDocumentPropertiesSync();
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:c62020f745d0b4129099b42ac54a57fc9c943b8d859b5495d5fad97f5d7306ff -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `forEachWatchedSourceFile`, `setDeferredFileEvents`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d642c0d3768a2974936b1f9a87494883d1ef09cf250de9644456abd18ef283ee -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/scheduling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:3b39c1821197b62ce2e244776c3346d846db3653397d7a7547586776eea341a9 -->



---
<br>
<br>


# syncChangedDocumentation
---
<!-- id:functionDescription -->
Queues synchronization for source files affected by changes since the last snapshot and refreshes the documentation indexes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e59d8378b486920d929072b5c3e1acec8548dcc5238c3d2eb80f53f08206d2c3 -->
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
<!-- id:propsTable.snapshot -->
<tr>
<!-- id:propsTable.snapshot.name -->
<td style="vertical-align: middle;"><code>snapshot</code></td>
<!-- /id:propsTable.snapshot.name -->
<!-- id:propsTable.snapshot.type -->
<td style="vertical-align: middle; text-align: center;"><code>SyncSnapshot | undefined</code></td>
<!-- /id:propsTable.snapshot.type -->
<!-- id:propsTable.snapshot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.snapshot.req -->
<!-- id:propsTable.snapshot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.snapshot.default -->
<!-- id:propsTable.snapshot.desciption -->
<td style="vertical-align: middle;">The snapshot containing the previous state of the source files.</td>
<!-- /id:propsTable.snapshot.desciption -->
</tr>
<!-- /id:propsTable.snapshot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;number&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The number of source files that were synchronized.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:19dc3b2c93788e6db1fe748e4db374f3df280a51fd5919c0f9700451b96f4dc7 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// snapshot: SyncSnapshot | undefined (required) - The snapshot containing the previous state of the source files.
const result = await syncChangedDocumentation(snapshot);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:5efc850480449e670e9815d87b51cce9abf7529793e54db77923ec036a69c496 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `syncAllDocumentation`, `initialize`, `queueFilesystemCheckpoint`, `restoreFunctionBugDependencies`, `snapshot.dependencies.map`, `directImportsByFile.clear`, `directImportsByFile.set`, `forEachWatchedSourceFile`, `entries.slice`, `Promise.all`, `batch.map`, `files.set`, `previousHashes.get`, `previousDependencies.has`, `previousBugDependencies.has`, `affected.add`, `currentDependencies.set`, `getDirectDependencies`, `files.has`, `directImportsByFile.delete`, `previousDependencies.get`, `[...dependencies].some`, `[...previousBugDependencies.keys()].filter`, `previousBugDependencies.keys`, `expandAffectedDependents`, `getFunctionBugDependents`, `removeFunctionBugDependencies`, `createBackpressuredFileEventQueue`, `affected.has`, `deleteKnownHash`, `enqueueFileEvent`, `setKnownFile`, `knownHashes.has`, `setKnownHash`, `refreshDocumentationRootIndexes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e36ab3f9a01858a45977a8d8a86228b3dcb8212aeabe065e11d56f7612221ff5 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/scheduling`, `./ignoredDocumentation`, `../config`, `../fileSync/tsParsing`, `../fileSync/paths`, `../fileSync/fileSystem`, `../fileSync/errorHandling`, `../fileSync/fileParsing`, `./syncDependencies`, `../fileSync/indexing`, `../fileSync/markdown`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4ac3c893aa97271c0767f373e06501de9ef0e7aee2397d929abcb2dc490ad099 -->

### Bugs
<!-- odm:function-bugs:7f8e12c942bcd7d80009c7544e2e07d06ff61bf850b8bcac409a428ede34a2ba -->
- [ ] The function may throw errors if any source file cannot be read or saved during the synchronization process. - [[#syncAllDocumentation]]
<!-- /odm:function-bugs -->


---
<br>
<br>


# syncDocumentationForComponentType
---
<!-- id:functionDescription -->
Synchronizes the documentation for all source files of a specific component type.
Queues files whose paired documentation uses the specified component type.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f121324b6ec5fe6feae12ee44387ac60f0ea1e3816e5ee60e6c375be289a9955 -->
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
<!-- id:propsTable.componentType -->
<tr>
<!-- id:propsTable.componentType.name -->
<td style="vertical-align: middle;"><code>componentType</code></td>
<!-- /id:propsTable.componentType.name -->
<!-- id:propsTable.componentType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentType.type -->
<!-- id:propsTable.componentType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentType.req -->
<!-- id:propsTable.componentType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentType.default -->
<!-- id:propsTable.componentType.desciption -->
<td style="vertical-align: middle;">The type of component whose documentation should be synchronized.</td>
<!-- /id:propsTable.componentType.desciption -->
</tr>
<!-- /id:propsTable.componentType -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;number&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The number of source files that were synchronized for the specified component type.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1158d5987f700b2afb3caa0b3335e0eb519dd59c5e90d52bcfeffaf052090454 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// componentType: string (required) - The type of component whose documentation should be synchronized.
const result = await syncDocumentationForComponentType(componentType);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:28fa0ac4a1df60ff457371354a428645053fe1b39461c51650afee47a37c1c5c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initialize`, `createBackpressuredFileEventQueue`, `forEachWatchedSourceFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f6ae23b0e9cbcec719c72db3eb23adf9c341aa4845e87db5b19ed123cc3b31f8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/scheduling`, `../fileSync/paths`, `../config`, `../fileSync/fileSystem`, `../fileSync/markdown`, `../fileSync/indexing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:55ca830f2022b83f97493f95830cf24249b6b99b6ceb389cff76c64b9fbb3426 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxODQ4ZTcyZTNmNDQ1NTJkZTNhZmU3ZjUyMzM5MGU0MzMxNmZmOWVkY2Q1MGUzNmRjOTgxY2YwMDQ1MGVmNWIyIiwic2VsZWN0ZWQiOiIxODQ4ZTcyZTNmNDQ1NTJkZTNhZmU3ZjUyMzM5MGU0MzMxNmZmOWVkY2Q1MGUzNmRjOTgxY2YwMDQ1MGVmNWIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdkN2Q3NmEzNDIwMDQ3MmNiMjcxYWJlZjU1OTIwMWI4NTNlODM1ZmFkYjI4MmY0OTAyYjQ2YjY0MjJiZTFjY2YiLCJzZWxlY3RlZCI6IjdkN2Q3NmEzNDIwMDQ3MmNiMjcxYWJlZjU1OTIwMWI4NTNlODM1ZmFkYjI4MmY0OTAyYjQ2YjY0MjJiZTFjY2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTRlMWNlYThhYWU3NmRlOGMzNTE2NWNkNmM3NmYwNzNkOWMwNGMyOTQ4OWVjNzRmYmRjY2UzMmRkZjBiZjZiIiwic2VsZWN0ZWQiOiIzOTRlMWNlYThhYWU3NmRlOGMzNTE2NWNkNmM3NmYwNzNkOWMwNGMyOTQ4OWVjNzRmYmRjY2UzMmRkZjBiZjZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGYyZGQwMTVmY2RmYTU1OWRjOGM0MzAyNWEzOTM2YmNmZWU1Y2M4ZDRlNzI2ODdmY2I5ZWFlMDU0MDI1YjBhYyIsInNlbGVjdGVkIjoiOGYyZGQwMTVmY2RmYTU1OWRjOGM0MzAyNWEzOTM2YmNmZWU1Y2M4ZDRlNzI2ODdmY2I5ZWFlMDU0MDI1YjBhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMzQ0MGZiNDMxOTkyNmI3MTZiMGU0ODA2YjYxYTdhZGM5NzM4NThjZDlkOWYwNzE2M2RmNjZkYzYwNjEzOTM4Iiwic2VsZWN0ZWQiOiJjMzQ0MGZiNDMxOTkyNmI3MTZiMGU0ODA2YjYxYTdhZGM5NzM4NThjZDlkOWYwNzE2M2RmNjZkYzYwNjEzOTM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1N2QxYmU1Mjk5YTJiMTY0MThhYThhY2RmMTVlZDcyM2NjMTk2NGYwMDY5MWIyYmRmZTUyNjkxMjIyYmYyNmRmIiwic2VsZWN0ZWQiOiI1N2QxYmU1Mjk5YTJiMTY0MThhYThhY2RmMTVlZDcyM2NjMTk2NGYwMDY5MWIyYmRmZTUyNjkxMjIyYmYyNmRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6Ijg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUiLCJzZWxlY3RlZCI6Ijg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiIsInNlbGVjdGVkIjoiZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjMzYmU1NTUxM2E1N2M3NjQ4MDc0ZmI0NDU1ZWQzNzFlMmVkMjIwOGRhNmE4N2JkMmI5ZGRkNGU2OTQ0YmI0Y2QiLCJzZWxlY3RlZCI6IjMzYmU1NTUxM2E1N2M3NjQ4MDc0ZmI0NDU1ZWQzNzFlMmVkMjIwOGRhNmE4N2JkMmI5ZGRkNGU2OTQ0YmI0Y2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNTQzY2JhNWQ1NGY1NDE4NDYzNWQxMmE5MTc1YjAyYjk0YTlmNDM1MWY4ODkxYjNiMGJlNDczNTlhOWU5NTVmIiwic2VsZWN0ZWQiOiJlNTQzY2JhNWQ1NGY1NDE4NDYzNWQxMmE5MTc1YjAyYjk0YTlmNDM1MWY4ODkxYjNiMGJlNDczNTlhOWU5NTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YTMyM2Q5ZTgxNWNmNWUyNGMxNzQ1ZGVhMjhlYjdkMTlkZWFmYTJhZmM0Y2NlMWZjNDQ5Y2ViNzBhMDE2ZDNjIiwic2VsZWN0ZWQiOiI5YTMyM2Q5ZTgxNWNmNWUyNGMxNzQ1ZGVhMjhlYjdkMTlkZWFmYTJhZmM0Y2NlMWZjNDQ5Y2ViNzBhMDE2ZDNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3Iiwic2VsZWN0ZWQiOiIxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NjMxYmZkYTk0NDY3ODRkZDM4ZDFmMTE2MWZmZjk5NTkzNmEzNDQ1ZDQ5OWQxYzdjOGQyNjdhMmIzNmVkMDk2Iiwic2VsZWN0ZWQiOiI4NjMxYmZkYTk0NDY3ODRkZDM4ZDFmMTE2MWZmZjk5NTkzNmEzNDQ1ZDQ5OWQxYzdjOGQyNjdhMmIzNmVkMDk2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmFjZjM5YjcyNWZhMDc2ZGZiNzBjYWNiMWI1ZmNjNDUyNTQ3MmYzNjkyZWQ4YmU1YzJmNDY5YmNlNzRlMmEwZCIsInNlbGVjdGVkIjoiNmFjZjM5YjcyNWZhMDc2ZGZiNzBjYWNiMWI1ZmNjNDUyNTQ3MmYzNjkyZWQ4YmU1YzJmNDY5YmNlNzRlMmEwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCIsInNlbGVjdGVkIjoiNDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjBmNGFhNjMyNWRhZTM2ZTNmZjA5ODU5NzY2ODVmYzhhYjVjZmY2YTAyZThlMzExMzBkNDExZDI0MmEyY2YzOTMiLCJzZWxlY3RlZCI6IjBmNGFhNjMyNWRhZTM2ZTNmZjA5ODU5NzY2ODVmYzhhYjVjZmY2YTAyZThlMzExMzBkNDExZDI0MmEyY2YzOTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCIsInNlbGVjdGVkIjoiNjc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImViNWNiNWZlZWM5NjYwNGY0MTRhODlmMGMwN2QxMGQ5Zjk2ODE5NzliNWFhZmY4ZGFjOWI1ZGE0MWY2MDNhMTEiLCJzZWxlY3RlZCI6ImViNWNiNWZlZWM5NjYwNGY0MTRhODlmMGMwN2QxMGQ5Zjk2ODE5NzliNWFhZmY4ZGFjOWI1ZGE0MWY2MDNhMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzYyMDIwZjc0NWQwYjQxMjkwOTliNDJhYzU0YTU3ZmM5Yzk0M2I4ZDg1OWI1NDk1ZDVmYWQ5N2Y1ZDczMDZmZiIsInNlbGVjdGVkIjoiYzYyMDIwZjc0NWQwYjQxMjkwOTliNDJhYzU0YTU3ZmM5Yzk0M2I4ZDg1OWI1NDk1ZDVmYWQ5N2Y1ZDczMDZmZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDY0MmMwZDM3NjhhMjk3NDkzNmIxZjlhODc0OTQ4ODNkMWVmMDljZjI1MGRlOTY0NDQ1NmFiZDE4ZWYyODNlZSIsInNlbGVjdGVkIjoiZDY0MmMwZDM3NjhhMjk3NDkzNmIxZjlhODc0OTQ4ODNkMWVmMDljZjI1MGRlOTY0NDQ1NmFiZDE4ZWYyODNlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkiLCJzZWxlY3RlZCI6IjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjAxZTczZGIzZDBiYzQ2MjU3OGIzMWU1MTljZjNmYTIyN2U5MjU4NGJiOWE2YmY1NzI1ODA1YjI4ZDU0ODI2YyIsInNlbGVjdGVkIjoiNjAxZTczZGIzZDBiYzQ2MjU3OGIzMWU1MTljZjNmYTIyN2U5MjU4NGJiOWE2YmY1NzI1ODA1YjI4ZDU0ODI2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIiwic2VsZWN0ZWQiOiJlNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTg2OWI0ZDdjZTQ3ODRhMzVlZWVkMWFmNzQ0YzVhMjZjMTk3NzZmM2EzYjM0YmE1ZDJmMGI3ZWU5Yzk0MGRjMCIsInNlbGVjdGVkIjoiMTg2OWI0ZDdjZTQ3ODRhMzVlZWVkMWFmNzQ0YzVhMjZjMTk3NzZmM2EzYjM0YmE1ZDJmMGI3ZWU5Yzk0MGRjMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJzZWxlY3RlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWVmYzg1MDQ4MDQ0OWU2NzBlOTgxNWQ4N2I1MWNjZTlhYmY3NTI5NzkzZTU0ZGI3NzkyM2VjMDM2YTY5YzQ5NiIsInNlbGVjdGVkIjoiNWVmYzg1MDQ4MDQ0OWU2NzBlOTgxNWQ4N2I1MWNjZTlhYmY3NTI5NzkzZTU0ZGI3NzkyM2VjMDM2YTY5YzQ5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTM2YWIzZjlhMDE4NThhNDU5NzdhOGQ4YTg2MjI4YjNkY2I4MjEyYWVhYmUwNjVlMTFkNTZmNzYxMjIyMWZmNSIsInNlbGVjdGVkIjoiZTM2YWIzZjlhMDE4NThhNDU5NzdhOGQ4YTg2MjI4YjNkY2I4MjEyYWVhYmUwNjVlMTFkNTZmNzYxMjIyMWZmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhYzNjODkzYWE5NzI3MWMwNzY3ZjM3M2UwNjUwMWRlOWVmMGU3YWVlMjM5N2Q5MjlhYmNiMmRjNDkwYWQwOTkiLCJzZWxlY3RlZCI6IjRhYzNjODkzYWE5NzI3MWMwNzY3ZjM3M2UwNjUwMWRlOWVmMGU3YWVlMjM5N2Q5MjlhYmNiMmRjNDkwYWQwOTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2M2ZjliM2EyNmJjMjVmYzJlMGJiODc4ZmYwN2JiNjk2YWM3ZDdjNDgwZTgzZTQ3ZTZlMmYzMWMzYjg2OWU4ZSIsInNlbGVjdGVkIjoiM2M2ZjliM2EyNmJjMjVmYzJlMGJiODc4ZmYwN2JiNjk2YWM3ZDdjNDgwZTgzZTQ3ZTZlMmYzMWMzYjg2OWU4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmMTIxMzI0YjZlYzVmZTZmZWFlMTJlZTQ0Mzg3YWM2MGYwZWExZTM4MTZlNWVlNjBlNmMzNzViZTI4OWE5OTU1Iiwic2VsZWN0ZWQiOiJmMTIxMzI0YjZlYzVmZTZmZWFlMTJlZTQ0Mzg3YWM2MGYwZWExZTM4MTZlNWVlNjBlNmMzNzViZTI4OWE5OTU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDU1MWYwNzllZDBjNmY1ZTY5YTg4YzgyZDAzZGY2N2Q3MDZjNjg0NmFiZTdiMGRmODIxY2QyMmVlM2EzNDMwOCIsInNlbGVjdGVkIjoiNDU1MWYwNzllZDBjNmY1ZTY5YTg4YzgyZDAzZGY2N2Q3MDZjNjg0NmFiZTdiMGRmODIxY2QyMmVlM2EzNDMwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjExNThkNTk4N2Y3MDBiMmFmYjNjYWEwYjMzMzVlMGViNTE5ZGQ1OWM1ZTkwZDUyYmNmZWZmYWYwNTIwOTA0NTQiLCJzZWxlY3RlZCI6IjExNThkNTk4N2Y3MDBiMmFmYjNjYWEwYjMzMzVlMGViNTE5ZGQ1OWM1ZTkwZDUyYmNmZWZmYWYwNTIwOTA0NTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjhmYTBhYzRhMWRmNjBmZjQ1NzM3MTM1NGE0Mjg2NDUwNTNmZTFiMzk0NjFjNTE2NTBhZmVlNDdhMzdjMWM1YyIsInNlbGVjdGVkIjoiMjhmYTBhYzRhMWRmNjBmZjQ1NzM3MTM1NGE0Mjg2NDUwNTNmZTFiMzk0NjFjNTE2NTBhZmVlNDdhMzdjMWM1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjZhZTIzYjBlOWNiY2VjNzE5YzcyZGIzZWIyM2FkZjljMzQxYWE0ODQ1ZTg3ZGI1YjE5ZWQxMjNjYzNiMzFmOCIsInNlbGVjdGVkIjoiZjZhZTIzYjBlOWNiY2VjNzE5YzcyZGIzZWIyM2FkZjljMzQxYWE0ODQ1ZTg3ZGI1YjE5ZWQxMjNjYzNiMzFmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYiLCJzZWxlY3RlZCI6IjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
