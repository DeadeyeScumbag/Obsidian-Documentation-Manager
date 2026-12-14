---
fileName: "[docSync.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/docSync.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[dashboardDocumentMessages](src/views/dashboardDocumentMessages.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# syncFileDoc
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
const result = await syncFileDoc(document);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:27da5b3d26cf91b7c760ed2ee37e2d0b940926757aa26b90261035e15c4cacf4 -->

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



---
<br>
<br>


# syncAllDoc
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
const result = await syncAllDoc(generateJsDoc);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:f4012422d750d09d56f72042ae9441b99ed16c4b4ce16c36e383caaee52286ae -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initialize`, `queueFilesystemCheckpoint`, `clearKnownHashes`, `createBackpressuredFileEventQueue`, `walkWatchedFiles`, `preparingPaths.has`, `enqueueNext`, `preparingPaths.add`, ``(async () => {
          let stats = await fsStat(absolutePath);
          if (!stats?.isFile()) return undefined;
          if (generateJsDoc) {
            const vscode = await import("vscode");
            const { completeSourceJsDoc } = await import("./jsDocEdits");
            const doc = await vscode.workspace.openTextDocument(
              vscode.Uri.file(absolutePath),
            );
            if (doc.isDirty) {
              throw new Error(
                `Save the source file before syncing all documentation: ${absolutePath}`,
              );
            }
            if (failure) return undefined;
            await completeSourceJsDoc(doc);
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
          .then`, `preparations.push`, `Promise.all`, `preparations.map`, `refreshDocRootIndexes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:535673428c336d662b6f3f11f35365802f74518ff8bbda65a4a7a3ffc14a8919 -->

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



---
<br>
<br>


# deferDocPropertiesSync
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
const result = await deferDocPropertiesSync();
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:670dfe3daaa5d7bf5f35b48cb77bbe2ae1880ace658553929ef2b67e03cbd317 -->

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


# syncChangedDoc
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
const result = await syncChangedDoc(snapshot);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:7f8282113d79da0e777eb2950a96a31f0beb51535c718de67e91c8fb4abebe3b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `syncAllDoc`, `initialize`, `queueFilesystemCheckpoint`, `restoreFuncBugDependencies`, `previousDependencies.set`, `directImportsByFile.clear`, `directImportsByFile.set`, `walkWatchedFiles`, `pending.push`, `processBatch`, `currentDependencies.set`, `getDirectDependencies`, `files.has`, `directImportsByFile.delete`, `affected.add`, `previousDependencies.get`, `[...dependencies].some`, `[...previousBugDependencies.keys()].filter`, `previousBugDependencies.keys`, `expandAffectedDependents`, `getFuncBugDependents`, `removeFuncBugDependencies`, `createBackpressuredFileEventQueue`, `affected.has`, `deleteKnownHash`, `enqueueFileEvent`, `setKnownFile`, `knownHashes.has`, `setKnownHash`, `refreshDocRootIndexes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e8339d469cf86a703459739bdefb0a24609abba3e7d930908765abc9c62af26d -->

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



---
<br>
<br>


# syncDocForComponentType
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
const result = await syncDocForComponentType(componentType);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:adc8f2c612a5f8d0a3fbd1aeeb173b24da7bd4d55dc0bc4c0f0c471e42db9082 -->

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

<!-- odm:generated-baseline:eyJbXCJzeW5jRmlsZURvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjMxNTEyNWU3ODc2YmY3OTk5YWRmY2ZkYjdhZGFhMTFkZjU4MzRkYTVjYTk5OWU2NzZhMzc1Yjg3MWM4N2FlN2IiLCJzZWxlY3RlZCI6IjMxNTEyNWU3ODc2YmY3OTk5YWRmY2ZkYjdhZGFhMTFkZjU4MzRkYTVjYTk5OWU2NzZhMzc1Yjg3MWM4N2FlN2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3ZDdkNzZhMzQyMDA0NzJjYjI3MWFiZWY1NTkyMDFiODUzZTgzNWZhZGIyODJmNDkwMmI0NmI2NDIyYmUxY2NmIiwic2VsZWN0ZWQiOiI3ZDdkNzZhMzQyMDA0NzJjYjI3MWFiZWY1NTkyMDFiODUzZTgzNWZhZGIyODJmNDkwMmI0NmI2NDIyYmUxY2NmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTRlMWNlYThhYWU3NmRlOGMzNTE2NWNkNmM3NmYwNzNkOWMwNGMyOTQ4OWVjNzRmYmRjY2UzMmRkZjBiZjZiIiwic2VsZWN0ZWQiOiIzOTRlMWNlYThhYWU3NmRlOGMzNTE2NWNkNmM3NmYwNzNkOWMwNGMyOTQ4OWVjNzRmYmRjY2UzMmRkZjBiZjZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI0YTEzMWE1OGUwYTgyNDY3OTQwZGFjYjBkNWExODEzZTEwYTk1MTdhOWQ5NmQzMDFmMWUyYzE5MGUzZGUyMWUxIiwic2VsZWN0ZWQiOiI0YTEzMWE1OGUwYTgyNDY3OTQwZGFjYjBkNWExODEzZTEwYTk1MTdhOWQ5NmQzMDFmMWUyYzE5MGUzZGUyMWUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZjJkZDAxNWZjZGZhNTU5ZGM4YzQzMDI1YTM5MzZiY2ZlZTVjYzhkNGU3MjY4N2ZjYjllYWUwNTQwMjViMGFjIiwic2VsZWN0ZWQiOiI4ZjJkZDAxNWZjZGZhNTU5ZGM4YzQzMDI1YTM5MzZiY2ZlZTVjYzhkNGU3MjY4N2ZjYjllYWUwNTQwMjViMGFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNWIzZDI2Y2Y5MWI3Yzc2MGVkMmVlMzdlMmQwYjk0MDkyNjc1N2FhMjZiOTAyNjEwMzVlMTVjNGNhY2Y0Iiwic2VsZWN0ZWQiOiIyN2RhNWIzZDI2Y2Y5MWI3Yzc2MGVkMmVlMzdlMmQwYjk0MDkyNjc1N2FhMjZiOTAyNjEwMzVlMTVjNGNhY2Y0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTdkMWJlNTI5OWEyYjE2NDE4YWE4YWNkZjE1ZWQ3MjNjYzE5NjRmMDA2OTFiMmJkZmU1MjY5MTIyMmJmMjZkZiIsInNlbGVjdGVkIjoiNTdkMWJlNTI5OWEyYjE2NDE4YWE4YWNkZjE1ZWQ3MjNjYzE5NjRmMDA2OTFiMmJkZmU1MjY5MTIyMmJmMjZkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiODYyOWM2OGU2YzNmOWMzMDA4ZGU2MzEwZjZlZjNjNmU5MmJjNmIwZjllMTUzZjVkNDFkMzllMmZhMDNkOGNkZSIsInNlbGVjdGVkIjoiODYyOWM2OGU2YzNmOWMzMDA4ZGU2MzEwZjZlZjNjNmU5MmJjNmIwZjllMTUzZjVkNDFkMzllMmZhMDNkOGNkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiIsInNlbGVjdGVkIjoiZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxNGM0NjJmYzBkYjljY2Y4MTQwNGFhMDY3MjQ0NmI4MjdjZTU0YWJmMDFhOWU3ZmY1NThhZTQ2N2Q0MTIxZDQyIiwic2VsZWN0ZWQiOiIxNGM0NjJmYzBkYjljY2Y4MTQwNGFhMDY3MjQ0NmI4MjdjZTU0YWJmMDFhOWU3ZmY1NThhZTQ2N2Q0MTIxZDQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNTQzY2JhNWQ1NGY1NDE4NDYzNWQxMmE5MTc1YjAyYjk0YTlmNDM1MWY4ODkxYjNiMGJlNDczNTlhOWU5NTVmIiwic2VsZWN0ZWQiOiJlNTQzY2JhNWQ1NGY1NDE4NDYzNWQxMmE5MTc1YjAyYjk0YTlmNDM1MWY4ODkxYjNiMGJlNDczNTlhOWU5NTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjlhMzIzZDllODE1Y2Y1ZTI0YzE3NDVkZWEyOGViN2QxOWRlYWZhMmFmYzRjY2UxZmM0NDljZWI3MGEwMTZkM2MiLCJzZWxlY3RlZCI6IjlhMzIzZDllODE1Y2Y1ZTI0YzE3NDVkZWEyOGViN2QxOWRlYWZhMmFmYzRjY2UxZmM0NDljZWI3MGEwMTZkM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTlkYzNiMmM5Mzc4OGU2ZGIxZmU3NDhlNGRiMzc0ZjNkZjI4MGE1MWZkNTkxOWMwZjk3MDA0NTFiOTZmNGRjNyIsInNlbGVjdGVkIjoiMTlkYzNiMmM5Mzc4OGU2ZGIxZmU3NDhlNGRiMzc0ZjNkZjI4MGE1MWZkNTkxOWMwZjk3MDA0NTFiOTZmNGRjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImY0MDEyNDIyZDc1MGQwOWQ1NmY3MjA0MmFlOTQ0MWI5OWVkMTZjNGI0Y2UxNmMzNmUzODNjYWFlZTUyMjg2YWUiLCJzZWxlY3RlZCI6ImY0MDEyNDIyZDc1MGQwOWQ1NmY3MjA0MmFlOTQ0MWI5OWVkMTZjNGI0Y2UxNmMzNmUzODNjYWFlZTUyMjg2YWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTM1NjczNDI4YzMzNmQ2NjJiNmYzZjExZjM1MzY1ODAyZjc0NTE4ZmY4YmJkYTY1YTRhN2EzZmZjMTRhODkxOSIsInNlbGVjdGVkIjoiNTM1NjczNDI4YzMzNmQ2NjJiNmYzZjExZjM1MzY1ODAyZjc0NTE4ZmY4YmJkYTY1YTRhN2EzZmZjMTRhODkxOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0NTRlMzBkZjU4MWUzOWZjOWRiMTBjZjRjMDlkMjNkYTZiYmFlM2FhNDhlN2Q4ZmI2YjU5MzAxNjZjMDQ4Njc4Iiwic2VsZWN0ZWQiOiI0NTRlMzBkZjU4MWUzOWZjOWRiMTBjZjRjMDlkMjNkYTZiYmFlM2FhNDhlN2Q4ZmI2YjU5MzAxNjZjMDQ4Njc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGUzYmU3ZjcxYmM2NGQwYjUwNzcwMGY1OTlmYjk3MzU3MmIzOGZkMzM0MmI0MmI1OGYzODVjZGQyZWI1YmYzNSIsInNlbGVjdGVkIjoiOGUzYmU3ZjcxYmM2NGQwYjUwNzcwMGY1OTlmYjk3MzU3MmIzOGZkMzM0MmI0MmI1OGYzODVjZGQyZWI1YmYzNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCIsInNlbGVjdGVkIjoiNjc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI4ZTdhYzNhODIwZmEwNjY3NWI3ZDg5NTVmZDg5NjNlNmRlNDIwZDY0Nzk1NDA1NTdhMmU4MTBmMTI1MGE5NTQiLCJzZWxlY3RlZCI6ImI4ZTdhYzNhODIwZmEwNjY3NWI3ZDg5NTVmZDg5NjNlNmRlNDIwZDY0Nzk1NDA1NTdhMmU4MTBmMTI1MGE5NTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYjVjYjVmZWVjOTY2MDRmNDE0YTg5ZjBjMDdkMTBkOWY5NjgxOTc5YjVhYWZmOGRhYzliNWRhNDFmNjAzYTExIiwic2VsZWN0ZWQiOiJlYjVjYjVmZWVjOTY2MDRmNDE0YTg5ZjBjMDdkMTBkOWY5NjgxOTc5YjVhYWZmOGRhYzliNWRhNDFmNjAzYTExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjcwZGZlM2RhYWE1ZDdiZjVmMzViNDhjYjc3YmJlMmFlMTg4MGFjZTY1ODU1MzkyOWVmMmI2N2UwM2NiZDMxNyIsInNlbGVjdGVkIjoiNjcwZGZlM2RhYWE1ZDdiZjVmMzViNDhjYjc3YmJlMmFlMTg4MGFjZTY1ODU1MzkyOWVmMmI2N2UwM2NiZDMxNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkNjQyYzBkMzc2OGEyOTc0OTM2YjFmOWE4NzQ5NDg4M2QxZWYwOWNmMjUwZGU5NjQ0NDU2YWJkMThlZjI4M2VlIiwic2VsZWN0ZWQiOiJkNjQyYzBkMzc2OGEyOTc0OTM2YjFmOWE4NzQ5NDg4M2QxZWYwOWNmMjUwZGU5NjQ0NDU2YWJkMThlZjI4M2VlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkiLCJzZWxlY3RlZCI6IjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjllN2YxYjg1NTMxZWI0ZGExZTEwMGE2ZDVlZWRkYjQ1YmZmYWVlNDZmMDliMTgyMTA2ZWY4MWIyZWIxYjhkYiIsInNlbGVjdGVkIjoiZjllN2YxYjg1NTMxZWI0ZGExZTEwMGE2ZDVlZWRkYjQ1YmZmYWVlNDZmMDliMTgyMTA2ZWY4MWIyZWIxYjhkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU1OWQ4Mzc4YjQ4NjkyMGQ5MjkwNzJiNWMzZTFhY2VjODU0OGRjYzUyMzhjM2QyZWI4MGY1M2YwODIwNmQyYzMiLCJzZWxlY3RlZCI6ImU1OWQ4Mzc4YjQ4NjkyMGQ5MjkwNzJiNWMzZTFhY2VjODU0OGRjYzUyMzhjM2QyZWI4MGY1M2YwODIwNmQyYzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjE4NjliNGQ3Y2U0Nzg0YTM1ZWVlZDFhZjc0NGM1YTI2YzE5Nzc2ZjNhM2IzNGJhNWQyZjBiN2VlOWM5NDBkYzAiLCJzZWxlY3RlZCI6IjE4NjliNGQ3Y2U0Nzg0YTM1ZWVlZDFhZjc0NGM1YTI2YzE5Nzc2ZjNhM2IzNGJhNWQyZjBiN2VlOWM5NDBkYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI4ZTdhYzNhODIwZmEwNjY3NWI3ZDg5NTVmZDg5NjNlNmRlNDIwZDY0Nzk1NDA1NTdhMmU4MTBmMTI1MGE5NTQiLCJzZWxlY3RlZCI6ImI4ZTdhYzNhODIwZmEwNjY3NWI3ZDg5NTVmZDg5NjNlNmRlNDIwZDY0Nzk1NDA1NTdhMmU4MTBmMTI1MGE5NTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJzZWxlY3RlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjdmODI4MjExM2Q3OWRhMGU3NzdlYjI5NTBhOTZhMzFmMGJlYjUxNTM1YzcxOGRlNjdlOTFjOGZiNGFiZWJlM2IiLCJzZWxlY3RlZCI6IjdmODI4MjExM2Q3OWRhMGU3NzdlYjI5NTBhOTZhMzFmMGJlYjUxNTM1YzcxOGRlNjdlOTFjOGZiNGFiZWJlM2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlODMzOWQ0NjljZjg2YTcwMzQ1OTczOWJkZWZiMGEyNDYwOWFiYmEzZTdkOTMwOTA4NzY1YWJjOWM2MmFmMjZkIiwic2VsZWN0ZWQiOiJlODMzOWQ0NjljZjg2YTcwMzQ1OTczOWJkZWZiMGEyNDYwOWFiYmEzZTdkOTMwOTA4NzY1YWJjOWM2MmFmMjZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0YWMzYzg5M2FhOTcyNzFjMDc2N2YzNzNlMDY1MDFkZTllZjBlN2FlZTIzOTdkOTI5YWJjYjJkYzQ5MGFkMDk5Iiwic2VsZWN0ZWQiOiI0YWMzYzg5M2FhOTcyNzFjMDc2N2YzNzNlMDY1MDFkZTllZjBlN2FlZTIzOTdkOTI5YWJjYjJkYzQ5MGFkMDk5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4N2JkNjJiYzdiNGMzMzNkOTU1YjJkZDJmMDQ5OGM3NGJhYzY0MzA1YmMyNDU1OGRkZjFiNTRjYmVhMDMzYTlmIiwic2VsZWN0ZWQiOiI4N2JkNjJiYzdiNGMzMzNkOTU1YjJkZDJmMDQ5OGM3NGJhYzY0MzA1YmMyNDU1OGRkZjFiNTRjYmVhMDMzYTlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjEyMTMyNGI2ZWM1ZmU2ZmVhZTEyZWU0NDM4N2FjNjBmMGVhMWUzODE2ZTVlZTYwZTZjMzc1YmUyODlhOTk1NSIsInNlbGVjdGVkIjoiZjEyMTMyNGI2ZWM1ZmU2ZmVhZTEyZWU0NDM4N2FjNjBmMGVhMWUzODE2ZTVlZTYwZTZjMzc1YmUyODlhOTk1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDU1MWYwNzllZDBjNmY1ZTY5YTg4YzgyZDAzZGY2N2Q3MDZjNjg0NmFiZTdiMGRmODIxY2QyMmVlM2EzNDMwOCIsInNlbGVjdGVkIjoiNDU1MWYwNzllZDBjNmY1ZTY5YTg4YzgyZDAzZGY2N2Q3MDZjNjg0NmFiZTdiMGRmODIxY2QyMmVlM2EzNDMwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYjhlN2FjM2E4MjBmYTA2Njc1YjdkODk1NWZkODk2M2U2ZGU0MjBkNjQ3OTU0MDU1N2EyZTgxMGYxMjUwYTk1NCIsInNlbGVjdGVkIjoiYjhlN2FjM2E4MjBmYTA2Njc1YjdkODk1NWZkODk2M2U2ZGU0MjBkNjQ3OTU0MDU1N2EyZTgxMGYxMjUwYTk1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTE1OGQ1OTg3ZjcwMGIyYWZiM2NhYTBiMzMzNWUwZWI1MTlkZDU5YzVlOTBkNTJiY2ZlZmZhZjA1MjA5MDQ1NCIsInNlbGVjdGVkIjoiMTE1OGQ1OTg3ZjcwMGIyYWZiM2NhYTBiMzMzNWUwZWI1MTlkZDU5YzVlOTBkNTJiY2ZlZmZhZjA1MjA5MDQ1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYWRjOGYyYzYxMmE1ZjhkMGEzZmJkMWFlZWIxNzNiMjRkYTdiZDRkNTVkYzBiYzRjMGYwYzQ3MWU0MmRiOTA4MiIsInNlbGVjdGVkIjoiYWRjOGYyYzYxMmE1ZjhkMGEzZmJkMWFlZWIxNzNiMjRkYTdiZDRkNTVkYzBiYzRjMGYwYzQ3MWU0MmRiOTA4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImY2YWUyM2IwZTljYmNlYzcxOWM3MmRiM2ViMjNhZGY5YzM0MWFhNDg0NWU4N2RiNWIxOWVkMTIzY2MzYjMxZjgiLCJzZWxlY3RlZCI6ImY2YWUyM2IwZTljYmNlYzcxOWM3MmRiM2ViMjNhZGY5YzM0MWFhNDg0NWU4N2RiNWIxOWVkMTIzY2MzYjMxZjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYiLCJzZWxlY3RlZCI6IjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
