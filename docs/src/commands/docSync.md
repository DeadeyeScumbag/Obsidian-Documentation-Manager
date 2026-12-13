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
Needs review. Observed calls: `syncAllDoc`, `initialize`, `queueFilesystemCheckpoint`, `restoreFunctionBugDependencies`, `previousDependencies.set`, `directImportsByFile.clear`, `directImportsByFile.set`, `walkWatchedFiles`, `pending.push`, `processBatch`, `currentDependencies.set`, `getDirectDependencies`, `files.has`, `directImportsByFile.delete`, `affected.add`, `previousDependencies.get`, `[...dependencies].some`, `[...previousBugDependencies.keys()].filter`, `previousBugDependencies.keys`, `expandAffectedDependents`, `getFunctionBugDependents`, `removeFunctionBugDependencies`, `createBackpressuredFileEventQueue`, `affected.has`, `deleteKnownHash`, `enqueueFileEvent`, `setKnownFile`, `knownHashes.has`, `setKnownHash`, `refreshDocRootIndexes`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a36298f4828fff96488732c2087b5f2c50b0df80c05c070e0f1c4ed5b9865366 -->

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

<!-- odm:excluded-functions:W1sic3luY0ZpbGVEb2N1bWVudGF0aW9uIiwiIyBzeW5jRmlsZURvY3VtZW50YXRpb25cbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuU3luY2hyb25pemVzIHRoZSBkb2N1bWVudGF0aW9uIGZvciBhIHNpbmdsZSBzb3VyY2UgZmlsZS5cbkNvbXBsZXRlcyBtaXNzaW5nIEpTRG9jIGFuZCBxdWV1ZXMgdGhlIHNhdmVkIHNvdXJjZSBmaWxlIGZvciBzeW5jaHJvbml6YXRpb24uXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDo3ZDdkNzZhMzQyMDA0NzJjYjI3MWFiZWY1NTkyMDFiODUzZTgzNWZhZGIyODJmNDkwMmI0NmI2NDIyYmUxY2NmIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmRvY3VtZW50PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5UZXh0RG9jdW1lbnQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50LmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnQuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHRleHQgZG9jdW1lbnQgcmVwcmVzZW50aW5nIHRoZSBzb3VyY2UgZmlsZSB0byBzeW5jaHJvbml6ZS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnQgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7c3RyaW5nJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSByZWxhdGl2ZSBwYXRoIG9mIHRoZSBzeW5jaHJvbml6ZWQgc291cmNlIGZpbGUuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo4ZjJkZDAxNWZjZGZhNTU5ZGM4YzQzMDI1YTM5MzZiY2ZlZTVjYzhkNGU3MjY4N2ZjYjllYWUwNTQwMjViMGFjIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IHN5bmNGaWxlRG9jdW1lbnRhdGlvbihkb2N1bWVudCk7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjdmY2E3MGM3Nzg5M2JkM2E4MWU5ZjU5NmJkM2YwMDNlOTNhOGViM2M2ZGIwZTY3Mzc5ZjZmYjIyNTExNjZkZDggLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBzcmNSb290cy5zb21lYCwgYGlzV2F0Y2hlZEZpbGVgLCBgc2hvdWxkSWdub3JlUGF0aGAsIGBjb21wbGV0ZVNvdXJjZUpzRG9jYCwgYGRvY3VtZW50LnNhdmVgLCBgaW5pdGlhbGl6ZWAsIGBmc1N0YXRgLCBgc3RhdHM_LmlzRmlsZWAsIGBnZXRSZWxQYXRoYCwgYGRlbGV0ZUtub3duSGFzaGAsIGBxdWV1ZUZpbGVFdmVudGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjU3ZDFiZTUyOTlhMmIxNjQxOGFhOGFjZGYxNWVkNzIzY2MxOTY0ZjAwNjkxYjJiZGZlNTI2OTEyMjJiZjI2ZGYgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCB0aHJvdyBtZXNzYWdlczogYFRoZSBhY3RpdmUgZmlsZSBtdXN0IGJlIGEgbm9uLWlnbm9yZWQgc291cmNlIGZpbGUgdW5kZXIgYSBjb25maWd1cmVkIHNvdXJjZSByb290LmAsIGBUaGUgYWN0aXZlIHNvdXJjZSBmaWxlIGNvdWxkIG5vdCBiZSBzYXZlZC5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOjg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vY29uZmlnYCwgYC4uL2ZpbGVTeW5jL3BhdGhzYCwgYC4uL2ZpbGVTeW5jL2ZpbGVXYXRjaGVyc2AsIGAuL2pzRG9jRWRpdHNgLCBgLi4vZmlsZVN5bmMvc2NoZWR1bGluZ2AsIGAuLi9maWxlU3luYy9maWxlU3lzdGVtYCwgYC4uL2ZpbGVTeW5jL2luZGV4aW5nYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbInN5bmNBbGxEb2N1bWVudGF0aW9uIiwiIyBzeW5jQWxsRG9jdW1lbnRhdGlvblxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5TeW5jaHJvbml6ZXMgdGhlIGRvY3VtZW50YXRpb24gZm9yIGFsbCB3YXRjaGVkIHNvdXJjZSBmaWxlcy5cbk9wdGlvbmFsbHkgZ2VuZXJhdGVzIEpTRG9jIGNvbW1lbnRzIGJlZm9yZSBxdWV1ZWluZyBzeW5jaHJvbml6YXRpb24gYW5kIHVwZGF0ZXMgdGhlIGRvY3VtZW50YXRpb24gaW5kZXhlcy5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmU1NDNjYmE1ZDU0ZjU0MTg0NjM1ZDEyYTkxNzViMDJiOTRhOWY0MzUxZjg4OTFiM2IwYmU0NzM1OWE5ZTk1NWYgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZ2VuZXJhdGVKc0RvYyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5nZW5lcmF0ZUpzRG9jLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmdlbmVyYXRlSnNEb2M8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZ2VuZXJhdGVKc0RvYy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmdlbmVyYXRlSnNEb2MudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5ib29sZWFuPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmdlbmVyYXRlSnNEb2MudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5nZW5lcmF0ZUpzRG9jLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5nZW5lcmF0ZUpzRG9jLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5nZW5lcmF0ZUpzRG9jLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZ2VuZXJhdGVKc0RvYy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmdlbmVyYXRlSnNEb2MuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-V2hldGhlciB0byBnZW5lcmF0ZSBKU0RvYyBjb21tZW50cyBmb3IgdGhlIHNvdXJjZSBmaWxlcyBiZWZvcmUgc3luY2hyb25pemF0aW9uLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmdlbmVyYXRlSnNEb2MuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmdlbmVyYXRlSnNEb2MgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7bnVtYmVyJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBudW1iZXIgb2Ygc291cmNlIGZpbGVzIHRoYXQgd2VyZSBzeW5jaHJvbml6ZWQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczoxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3IC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IHN5bmNBbGxEb2N1bWVudGF0aW9uKGdlbmVyYXRlSnNEb2MpO1xuLy8gcmVzdWx0OiBudW1iZXJcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDo0NzhiZGEyZDljYjdmOGYxY2I5MmU5ZjQ0NTg2ZjhjZTk2YWMyMGY1N2ZiMjZhZTZiMjE5NGI4NmQ1NmRiMDI1IC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgaW5pdGlhbGl6ZWAsIGBxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50YCwgYGNsZWFyS25vd25IYXNoZXNgLCBgY3JlYXRlQmFja3ByZXNzdXJlZEZpbGVFdmVudFF1ZXVlYCwgYHdhbGtXYXRjaGVkRmlsZXNgLCBgcHJlcGFyaW5nUGF0aHMuaGFzYCwgYGVucXVldWVOZXh0YCwgYHByZXBhcmluZ1BhdGhzLmFkZGAsIGBgKGFzeW5jICgpID0-IHtcbiAgICAgICAgICBsZXQgc3RhdHMgPSBhd2FpdCBmc1N0YXQoYWJzb2x1dGVQYXRoKTtcbiAgICAgICAgICBpZiAoIXN0YXRzPy5pc0ZpbGUoKSkgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgICAgICBpZiAoZ2VuZXJhdGVKc0RvYykge1xuICAgICAgICAgICAgY29uc3QgdnNjb2RlID0gYXdhaXQgaW1wb3J0KFwidnNjb2RlXCIpO1xuICAgICAgICAgICAgY29uc3QgeyBjb21wbGV0ZVNvdXJjZUpzRG9jIH0gPSBhd2FpdCBpbXBvcnQoXCIuL2pzRG9jRWRpdHNcIik7XG4gICAgICAgICAgICBjb25zdCBkb2N1bWVudCA9IGF3YWl0IHZzY29kZS53b3Jrc3BhY2Uub3BlblRleHREb2N1bWVudChcbiAgICAgICAgICAgICAgdnNjb2RlLlVyaS5maWxlKGFic29sdXRlUGF0aCksXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgaWYgKGRvY3VtZW50LmlzRGlydHkpIHtcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICAgICAgICAgIGBTYXZlIHRoZSBzb3VyY2UgZmlsZSBiZWZvcmUgc3luY2luZyBhbGwgZG9jdW1lbnRhdGlvbjogJHthYnNvbHV0ZVBhdGh9YCxcbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChmYWlsdXJlKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgICAgICAgYXdhaXQgY29tcGxldGVTb3VyY2VKc0RvYyhkb2N1bWVudCk7XG4gICAgICAgICAgICBzdGF0cyA9IGF3YWl0IGZzU3RhdChhYnNvbHV0ZVBhdGgpO1xuICAgICAgICAgICAgaWYgKCFzdGF0cz8uaXNGaWxlKCkpXG4gICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU291cmNlIGZpbGUgaXMgdW5hdmFpbGFibGU6ICR7YWJzb2x1dGVQYXRofWApO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcmVsYXRpdmVQYXRoOiBnZXRSZWxQYXRoKHByb2plY3RSb290LCBhYnNvbHV0ZVBhdGgpLFxuICAgICAgICAgICAgc3RhdHMsXG4gICAgICAgICAgfTtcbiAgICAgICAgfSkoKS5jYXRjaGBgLCBgcHJlcGFyYXRpb25zLmF0YCwgYFByb21pc2UucmVzb2x2ZWAsIGBwcmV2aW91c1xuICAgICAgICAgIC50aGVuKGFzeW5jICgpID0-IHtcbiAgICAgICAgICAgIGNvbnN0IHByZXBhcmVkID0gYXdhaXQgcmVzdWx0O1xuICAgICAgICAgICAgaWYgKGZhaWx1cmUgfHwgIXByZXBhcmVkKSByZXR1cm47XG4gICAgICAgICAgICBhd2FpdCBlbnF1ZXVlRmlsZUV2ZW50KFxuICAgICAgICAgICAgICBwcmVwYXJlZC5yZWxhdGl2ZVBhdGgsXG4gICAgICAgICAgICAgIHByZXBhcmVkLnN0YXRzLFxuICAgICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBjb3VudCsrO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgLmNhdGNoYCwgYHByZXZpb3VzXG4gICAgICAgICAgLnRoZW5gLCBgcHJlcGFyYXRpb25zLnB1c2hgLCBgUHJvbWlzZS5hbGxgLCBgcHJlcGFyYXRpb25zLm1hcGAsIGByZWZyZXNoRG9jdW1lbnRhdGlvblJvb3RJbmRleGVzYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NmFjZjM5YjcyNWZhMDc2ZGZiNzBjYWNiMWI1ZmNjNDUyNTQ3MmYzNjkyZWQ4YmU1YzJmNDY5YmNlNzRlMmEwZCAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9maWxlU3luYy9zY2hlZHVsaW5nYCwgYC4vaWdub3JlZERvY3VtZW50YXRpb25gLCBgLi4vZmlsZVN5bmMvaW5kZXhpbmdgLCBgdnNjb2RlYCwgYC4vanNEb2NFZGl0c2AsIGAuLi9maWxlU3luYy9maWxlU3lzdGVtYCwgYC4uL2ZpbGVTeW5jL21hcmtkb3duYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6NDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luYyIsIiMgZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkRlZmVycyBkb2N1bWVudGF0aW9uIHN5bmNocm9uaXphdGlvbiBmb3IgYWxsIHdhdGNoZWQgc291cmNlIGZpbGVzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6Njc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7bnVtYmVyJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBudW1iZXIgb2Ygc291cmNlIGZpbGVzIGRlZmVycmVkIGZvciBzeW5jaHJvbml6YXRpb24uXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczplYjVjYjVmZWVjOTY2MDRmNDE0YTg5ZjBjMDdkMTBkOWY5NjgxOTc5YjVhYWZmOGRhYzliNWRhNDFmNjAzYTExIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IGRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luYygpO1xuLy8gcmVzdWx0OiBudW1iZXJcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDpjNjIwMjBmNzQ1ZDBiNDEyOTA5OWI0MmFjNTRhNTdmYzljOTQzYjhkODU5YjU0OTVkNWZhZDk3ZjVkNzMwNmZmIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgZm9yRWFjaFdhdGNoZWRTb3VyY2VGaWxlYCwgYHNldERlZmVycmVkRmlsZUV2ZW50c2AuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmQ2NDJjMGQzNzY4YTI5NzQ5MzZiMWY5YTg3NDk0ODgzZDFlZjA5Y2YyNTBkZTk2NDQ0NTZhYmQxOGVmMjgzZWUgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vZmlsZVN5bmMvc2NoZWR1bGluZ2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb24iLCIjIHN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5RdWV1ZXMgc3luY2hyb25pemF0aW9uIGZvciBzb3VyY2UgZmlsZXMgYWZmZWN0ZWQgYnkgY2hhbmdlcyBzaW5jZSB0aGUgbGFzdCBzbmFwc2hvdCBhbmQgcmVmcmVzaGVzIHRoZSBkb2N1bWVudGF0aW9uIGluZGV4ZXMuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDplNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNuYXBzaG90IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNuYXBzaG90Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnNuYXBzaG90PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNuYXBzaG90Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc25hcHNob3QudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5TeW5jU25hcHNob3QgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc25hcHNob3QudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zbmFwc2hvdC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zbmFwc2hvdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc25hcHNob3QuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNuYXBzaG90LmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc25hcHNob3QuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHNuYXBzaG90IGNvbnRhaW5pbmcgdGhlIHByZXZpb3VzIHN0YXRlIG9mIHRoZSBzb3VyY2UgZmlsZXMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc25hcHNob3QuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNuYXBzaG90IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O251bWJlciZndDtcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgbnVtYmVyIG9mIHNvdXJjZSBmaWxlcyB0aGF0IHdlcmUgc3luY2hyb25pemVkLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6MTlkYzNiMmM5Mzc4OGU2ZGIxZmU3NDhlNGRiMzc0ZjNkZjI4MGE1MWZkNTkxOWMwZjk3MDA0NTFiOTZmNGRjNyAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJ1biBpbnNpZGUgYW4gYXN5bmMgZnVuY3Rpb24uXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG5jb25zdCByZXN1bHQgPSBhd2FpdCBzeW5jQ2hhbmdlZERvY3VtZW50YXRpb24oc25hcHNob3QpO1xuLy8gcmVzdWx0OiBudW1iZXJcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDpiNTM3ZjJhNTAxYTA4MzY3Y2QzZTkzNmQ4N2NjYTFmZjFlODhlMTBjODk5YmJiMmExNzU3ZWUxYzVlNGY2ZWQ2IC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgc3luY0FsbERvY3VtZW50YXRpb25gLCBgaW5pdGlhbGl6ZWAsIGBxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50YCwgYHJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc2AsIGBwcmV2aW91c0RlcGVuZGVuY2llcy5zZXRgLCBgZGlyZWN0SW1wb3J0c0J5RmlsZS5jbGVhcmAsIGBkaXJlY3RJbXBvcnRzQnlGaWxlLnNldGAsIGB3YWxrV2F0Y2hlZEZpbGVzYCwgYHBlbmRpbmcucHVzaGAsIGBwcm9jZXNzQmF0Y2hgLCBgY3VycmVudERlcGVuZGVuY2llcy5zZXRgLCBgZ2V0RGlyZWN0RGVwZW5kZW5jaWVzYCwgYGZpbGVzLmhhc2AsIGBkaXJlY3RJbXBvcnRzQnlGaWxlLmRlbGV0ZWAsIGBhZmZlY3RlZC5hZGRgLCBgcHJldmlvdXNEZXBlbmRlbmNpZXMuZ2V0YCwgYFsuLi5kZXBlbmRlbmNpZXNdLnNvbWVgLCBgWy4uLnByZXZpb3VzQnVnRGVwZW5kZW5jaWVzLmtleXMoKV0uZmlsdGVyYCwgYHByZXZpb3VzQnVnRGVwZW5kZW5jaWVzLmtleXNgLCBgZXhwYW5kQWZmZWN0ZWREZXBlbmRlbnRzYCwgYGdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c2AsIGByZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc2AsIGBjcmVhdGVCYWNrcHJlc3N1cmVkRmlsZUV2ZW50UXVldWVgLCBgYWZmZWN0ZWQuaGFzYCwgYGRlbGV0ZUtub3duSGFzaGAsIGBlbnF1ZXVlRmlsZUV2ZW50YCwgYHNldEtub3duRmlsZWAsIGBrbm93bkhhc2hlcy5oYXNgLCBgc2V0S25vd25IYXNoYCwgYHJlZnJlc2hEb2N1bWVudGF0aW9uUm9vdEluZGV4ZXNgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpmYmE5YmU1MzQwMWQyNGZjZDUyMDdjNDBmMmRjN2QwMjQ0NzJkNTQ2NzdlYjE0NTI2NGJiM2UxNWZkYTc1NGYyIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uL2ZpbGVTeW5jL3NjaGVkdWxpbmdgLCBgLi9pZ25vcmVkRG9jdW1lbnRhdGlvbmAsIGAuLi9jb25maWdgLCBgLi4vZmlsZVN5bmMvdHNQYXJzaW5nYCwgYC4uL2ZpbGVTeW5jL3BhdGhzYCwgYC4uL2ZpbGVTeW5jL2ZpbGVTeXN0ZW1gLCBgLi4vZmlsZVN5bmMvZXJyb3JIYW5kbGluZ2AsIGAuLi9maWxlU3luYy9maWxlUGFyc2luZ2AsIGAuL3N5bmNEZXBlbmRlbmNpZXNgLCBgLi4vZmlsZVN5bmMvaW5kZXhpbmdgLCBgLi4vZmlsZVN5bmMvbWFya2Rvd25gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo0YWMzYzg5M2FhOTcyNzFjMDc2N2YzNzNlMDY1MDFkZTllZjBlN2FlZTIzOTdkOTI5YWJjYjJkYzQ5MGFkMDk5IC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlIiwiIyBzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuU3luY2hyb25pemVzIHRoZSBkb2N1bWVudGF0aW9uIGZvciBhbGwgc291cmNlIGZpbGVzIG9mIGEgc3BlY2lmaWMgY29tcG9uZW50IHR5cGUuXG5RdWV1ZXMgZmlsZXMgd2hvc2UgcGFpcmVkIGRvY3VtZW50YXRpb24gdXNlcyB0aGUgc3BlY2lmaWVkIGNvbXBvbmVudCB0eXBlLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6ZjEyMTMyNGI2ZWM1ZmU2ZmVhZTEyZWU0NDM4N2FjNjBmMGVhMWUzODE2ZTVlZTYwZTZjMzc1YmUyODlhOTk1NSAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-Y29tcG9uZW50VHlwZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY29tcG9uZW50VHlwZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY29tcG9uZW50VHlwZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb21wb25lbnRUeXBlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY29tcG9uZW50VHlwZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgdHlwZSBvZiBjb21wb25lbnQgd2hvc2UgZG9jdW1lbnRhdGlvbiBzaG91bGQgYmUgc3luY2hyb25pemVkLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbXBvbmVudFR5cGUgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IFByb21pc2UmbHQ7bnVtYmVyJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBudW1iZXIgb2Ygc291cmNlIGZpbGVzIHRoYXQgd2VyZSBzeW5jaHJvbml6ZWQgZm9yIHRoZSBzcGVjaWZpZWQgY29tcG9uZW50IHR5cGUuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczoxMTU4ZDU5ODdmNzAwYjJhZmIzY2FhMGIzMzM1ZTBlYjUxOWRkNTljNWU5MGQ1MmJjZmVmZmFmMDUyMDkwNDU0IC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IHN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZShjb21wb25lbnRUeXBlKTtcbi8vIHJlc3VsdDogbnVtYmVyXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6MjI4Mjg3YmQxMzM4YjNkNDNhYTkxMDIwOWRkNTZkYjI3Yjg2ZWU5NzYyNDcxNTY5MzI2MTBhYjdhN2ZjZDI1ZiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGluaXRpYWxpemVgLCBgY3JlYXRlQmFja3ByZXNzdXJlZEZpbGVFdmVudFF1ZXVlYCwgYGZvckVhY2hXYXRjaGVkU291cmNlRmlsZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmY2YWUyM2IwZTljYmNlYzcxOWM3MmRiM2ViMjNhZGY5YzM0MWFhNDg0NWU4N2RiNWIxOWVkMTIzY2MzYjMxZjggLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vZmlsZVN5bmMvc2NoZWR1bGluZ2AsIGAuLi9maWxlU3luYy9wYXRoc2AsIGAuLi9jb25maWdgLCBgLi4vZmlsZVN5bmMvZmlsZVN5c3RlbWAsIGAuLi9maWxlU3luYy9tYXJrZG93bmAsIGAuLi9maWxlU3luYy9pbmRleGluZ2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxODQ4ZTcyZTNmNDQ1NTJkZTNhZmU3ZjUyMzM5MGU0MzMxNmZmOWVkY2Q1MGUzNmRjOTgxY2YwMDQ1MGVmNWIyIiwic2VsZWN0ZWQiOiIxODQ4ZTcyZTNmNDQ1NTJkZTNhZmU3ZjUyMzM5MGU0MzMxNmZmOWVkY2Q1MGUzNmRjOTgxY2YwMDQ1MGVmNWIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdkN2Q3NmEzNDIwMDQ3MmNiMjcxYWJlZjU1OTIwMWI4NTNlODM1ZmFkYjI4MmY0OTAyYjQ2YjY0MjJiZTFjY2YiLCJzZWxlY3RlZCI6IjdkN2Q3NmEzNDIwMDQ3MmNiMjcxYWJlZjU1OTIwMWI4NTNlODM1ZmFkYjI4MmY0OTAyYjQ2YjY0MjJiZTFjY2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTRlMWNlYThhYWU3NmRlOGMzNTE2NWNkNmM3NmYwNzNkOWMwNGMyOTQ4OWVjNzRmYmRjY2UzMmRkZjBiZjZiIiwic2VsZWN0ZWQiOiIzOTRlMWNlYThhYWU3NmRlOGMzNTE2NWNkNmM3NmYwNzNkOWMwNGMyOTQ4OWVjNzRmYmRjY2UzMmRkZjBiZjZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGYyZGQwMTVmY2RmYTU1OWRjOGM0MzAyNWEzOTM2YmNmZWU1Y2M4ZDRlNzI2ODdmY2I5ZWFlMDU0MDI1YjBhYyIsInNlbGVjdGVkIjoiOGYyZGQwMTVmY2RmYTU1OWRjOGM0MzAyNWEzOTM2YmNmZWU1Y2M4ZDRlNzI2ODdmY2I5ZWFlMDU0MDI1YjBhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZmNhNzBjNzc4OTNiZDNhODFlOWY1OTZiZDNmMDAzZTkzYThlYjNjNmRiMGU2NzM3OWY2ZmIyMjUxMTY2ZGQ4Iiwic2VsZWN0ZWQiOiI3ZmNhNzBjNzc4OTNiZDNhODFlOWY1OTZiZDNmMDAzZTkzYThlYjNjNmRiMGU2NzM3OWY2ZmIyMjUxMTY2ZGQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1N2QxYmU1Mjk5YTJiMTY0MThhYThhY2RmMTVlZDcyM2NjMTk2NGYwMDY5MWIyYmRmZTUyNjkxMjIyYmYyNmRmIiwic2VsZWN0ZWQiOiI1N2QxYmU1Mjk5YTJiMTY0MThhYThhY2RmMTVlZDcyM2NjMTk2NGYwMDY5MWIyYmRmZTUyNjkxMjIyYmYyNmRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6Ijg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUiLCJzZWxlY3RlZCI6Ijg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiIsInNlbGVjdGVkIjoiZWRhODE5ZDEzOGM1ZDE3NWM4NWU5NGZhMTcwZTQ2YzEzNjcyMTg0N2VhMThlNTNiNWRiMWQ3MmNhMjBkNWFhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjMzYmU1NTUxM2E1N2M3NjQ4MDc0ZmI0NDU1ZWQzNzFlMmVkMjIwOGRhNmE4N2JkMmI5ZGRkNGU2OTQ0YmI0Y2QiLCJzZWxlY3RlZCI6IjMzYmU1NTUxM2E1N2M3NjQ4MDc0ZmI0NDU1ZWQzNzFlMmVkMjIwOGRhNmE4N2JkMmI5ZGRkNGU2OTQ0YmI0Y2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNTQzY2JhNWQ1NGY1NDE4NDYzNWQxMmE5MTc1YjAyYjk0YTlmNDM1MWY4ODkxYjNiMGJlNDczNTlhOWU5NTVmIiwic2VsZWN0ZWQiOiJlNTQzY2JhNWQ1NGY1NDE4NDYzNWQxMmE5MTc1YjAyYjk0YTlmNDM1MWY4ODkxYjNiMGJlNDczNTlhOWU5NTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YTMyM2Q5ZTgxNWNmNWUyNGMxNzQ1ZGVhMjhlYjdkMTlkZWFmYTJhZmM0Y2NlMWZjNDQ5Y2ViNzBhMDE2ZDNjIiwic2VsZWN0ZWQiOiI5YTMyM2Q5ZTgxNWNmNWUyNGMxNzQ1ZGVhMjhlYjdkMTlkZWFmYTJhZmM0Y2NlMWZjNDQ5Y2ViNzBhMDE2ZDNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3Iiwic2VsZWN0ZWQiOiIxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NzhiZGEyZDljYjdmOGYxY2I5MmU5ZjQ0NTg2ZjhjZTk2YWMyMGY1N2ZiMjZhZTZiMjE5NGI4NmQ1NmRiMDI1Iiwic2VsZWN0ZWQiOiI0NzhiZGEyZDljYjdmOGYxY2I5MmU5ZjQ0NTg2ZjhjZTk2YWMyMGY1N2ZiMjZhZTZiMjE5NGI4NmQ1NmRiMDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY3VtZW50YXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmFjZjM5YjcyNWZhMDc2ZGZiNzBjYWNiMWI1ZmNjNDUyNTQ3MmYzNjkyZWQ4YmU1YzJmNDY5YmNlNzRlMmEwZCIsInNlbGVjdGVkIjoiNmFjZjM5YjcyNWZhMDc2ZGZiNzBjYWNiMWI1ZmNjNDUyNTQ3MmYzNjkyZWQ4YmU1YzJmNDY5YmNlNzRlMmEwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCIsInNlbGVjdGVkIjoiNDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjBmNGFhNjMyNWRhZTM2ZTNmZjA5ODU5NzY2ODVmYzhhYjVjZmY2YTAyZThlMzExMzBkNDExZDI0MmEyY2YzOTMiLCJzZWxlY3RlZCI6IjBmNGFhNjMyNWRhZTM2ZTNmZjA5ODU5NzY2ODVmYzhhYjVjZmY2YTAyZThlMzExMzBkNDExZDI0MmEyY2YzOTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCIsInNlbGVjdGVkIjoiNjc3YmVjOTRhYTM3ZTgyOTY3MDIzZTA3ZmVkYjczMzQ5YjMzODdhM2IwZWRkNjNmODFlZGI1MTM3ZDIxZjBlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImViNWNiNWZlZWM5NjYwNGY0MTRhODlmMGMwN2QxMGQ5Zjk2ODE5NzliNWFhZmY4ZGFjOWI1ZGE0MWY2MDNhMTEiLCJzZWxlY3RlZCI6ImViNWNiNWZlZWM5NjYwNGY0MTRhODlmMGMwN2QxMGQ5Zjk2ODE5NzliNWFhZmY4ZGFjOWI1ZGE0MWY2MDNhMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzYyMDIwZjc0NWQwYjQxMjkwOTliNDJhYzU0YTU3ZmM5Yzk0M2I4ZDg1OWI1NDk1ZDVmYWQ5N2Y1ZDczMDZmZiIsInNlbGVjdGVkIjoiYzYyMDIwZjc0NWQwYjQxMjkwOTliNDJhYzU0YTU3ZmM5Yzk0M2I4ZDg1OWI1NDk1ZDVmYWQ5N2Y1ZDczMDZmZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDY0MmMwZDM3NjhhMjk3NDkzNmIxZjlhODc0OTQ4ODNkMWVmMDljZjI1MGRlOTY0NDQ1NmFiZDE4ZWYyODNlZSIsInNlbGVjdGVkIjoiZDY0MmMwZDM3NjhhMjk3NDkzNmIxZjlhODc0OTQ4ODNkMWVmMDljZjI1MGRlOTY0NDQ1NmFiZDE4ZWYyODNlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jdW1lbnRQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2N1bWVudFByb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkiLCJzZWxlY3RlZCI6IjNiMzljMTgyMTE5N2I2MmNlMmUyNDQ3NzZjMzM0NmQ4NDZkYjM2NTMzOTdkN2E3NTQ3NTg2Nzc2ZWVhMzQxYTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY3VtZW50UHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjAxZTczZGIzZDBiYzQ2MjU3OGIzMWU1MTljZjNmYTIyN2U5MjU4NGJiOWE2YmY1NzI1ODA1YjI4ZDU0ODI2YyIsInNlbGVjdGVkIjoiNjAxZTczZGIzZDBiYzQ2MjU3OGIzMWU1MTljZjNmYTIyN2U5MjU4NGJiOWE2YmY1NzI1ODA1YjI4ZDU0ODI2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIiwic2VsZWN0ZWQiOiJlNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTg2OWI0ZDdjZTQ3ODRhMzVlZWVkMWFmNzQ0YzVhMjZjMTk3NzZmM2EzYjM0YmE1ZDJmMGI3ZWU5Yzk0MGRjMCIsInNlbGVjdGVkIjoiMTg2OWI0ZDdjZTQ3ODRhMzVlZWVkMWFmNzQ0YzVhMjZjMTk3NzZmM2EzYjM0YmE1ZDJmMGI3ZWU5Yzk0MGRjMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJzZWxlY3RlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjUzN2YyYTUwMWEwODM2N2NkM2U5MzZkODdjY2ExZmYxZTg4ZTEwYzg5OWJiYjJhMTc1N2VlMWM1ZTRmNmVkNiIsInNlbGVjdGVkIjoiYjUzN2YyYTUwMWEwODM2N2NkM2U5MzZkODdjY2ExZmYxZTg4ZTEwYzg5OWJiYjJhMTc1N2VlMWM1ZTRmNmVkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmJhOWJlNTM0MDFkMjRmY2Q1MjA3YzQwZjJkYzdkMDI0NDcyZDU0Njc3ZWIxNDUyNjRiYjNlMTVmZGE3NTRmMiIsInNlbGVjdGVkIjoiZmJhOWJlNTM0MDFkMjRmY2Q1MjA3YzQwZjJkYzdkMDI0NDcyZDU0Njc3ZWIxNDUyNjRiYjNlMTVmZGE3NTRmMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRhYzNjODkzYWE5NzI3MWMwNzY3ZjM3M2UwNjUwMWRlOWVmMGU3YWVlMjM5N2Q5MjlhYmNiMmRjNDkwYWQwOTkiLCJzZWxlY3RlZCI6IjRhYzNjODkzYWE5NzI3MWMwNzY3ZjM3M2UwNjUwMWRlOWVmMGU3YWVlMjM5N2Q5MjlhYmNiMmRjNDkwYWQwOTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2M2ZjliM2EyNmJjMjVmYzJlMGJiODc4ZmYwN2JiNjk2YWM3ZDdjNDgwZTgzZTQ3ZTZlMmYzMWMzYjg2OWU4ZSIsInNlbGVjdGVkIjoiM2M2ZjliM2EyNmJjMjVmYzJlMGJiODc4ZmYwN2JiNjk2YWM3ZDdjNDgwZTgzZTQ3ZTZlMmYzMWMzYjg2OWU4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmMTIxMzI0YjZlYzVmZTZmZWFlMTJlZTQ0Mzg3YWM2MGYwZWExZTM4MTZlNWVlNjBlNmMzNzViZTI4OWE5OTU1Iiwic2VsZWN0ZWQiOiJmMTIxMzI0YjZlYzVmZTZmZWFlMTJlZTQ0Mzg3YWM2MGYwZWExZTM4MTZlNWVlNjBlNmMzNzViZTI4OWE5OTU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDU1MWYwNzllZDBjNmY1ZTY5YTg4YzgyZDAzZGY2N2Q3MDZjNjg0NmFiZTdiMGRmODIxY2QyMmVlM2EzNDMwOCIsInNlbGVjdGVkIjoiNDU1MWYwNzllZDBjNmY1ZTY5YTg4YzgyZDAzZGY2N2Q3MDZjNjg0NmFiZTdiMGRmODIxY2QyMmVlM2EzNDMwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjExNThkNTk4N2Y3MDBiMmFmYjNjYWEwYjMzMzVlMGViNTE5ZGQ1OWM1ZTkwZDUyYmNmZWZmYWYwNTIwOTA0NTQiLCJzZWxlY3RlZCI6IjExNThkNTk4N2Y3MDBiMmFmYjNjYWEwYjMzMzVlMGViNTE5ZGQ1OWM1ZTkwZDUyYmNmZWZmYWYwNTIwOTA0NTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjI4Mjg3YmQxMzM4YjNkNDNhYTkxMDIwOWRkNTZkYjI3Yjg2ZWU5NzYyNDcxNTY5MzI2MTBhYjdhN2ZjZDI1ZiIsInNlbGVjdGVkIjoiMjI4Mjg3YmQxMzM4YjNkNDNhYTkxMDIwOWRkNTZkYjI3Yjg2ZWU5NzYyNDcxNTY5MzI2MTBhYjdhN2ZjZDI1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjZhZTIzYjBlOWNiY2VjNzE5YzcyZGIzZWIyM2FkZjljMzQxYWE0ODQ1ZTg3ZGI1YjE5ZWQxMjNjYzNiMzFmOCIsInNlbGVjdGVkIjoiZjZhZTIzYjBlOWNiY2VjNzE5YzcyZGIzZWIyM2FkZjljMzQxYWE0ODQ1ZTg3ZGI1YjE5ZWQxMjNjYzNiMzFmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2N1bWVudGF0aW9uRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY3VtZW50YXRpb25Gb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYiLCJzZWxlY3RlZCI6IjU1Y2E4MzBmMjAyMmI4M2Y5NzQ5M2Y5NTgzMGNmMjQyNDliNmI5OWI2Y2ViMzg5Y2ZmNzZjNjRiOWZiYjM0MjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jdW1lbnRhdGlvbkZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzMTUxMjVlNzg3NmJmNzk5OWFkZmNmZGI3YWRhYTExZGY1ODM0ZGE1Y2E5OTllNjc2YTM3NWI4NzFjODdhZTdiIiwic2VsZWN0ZWQiOiIzMTUxMjVlNzg3NmJmNzk5OWFkZmNmZGI3YWRhYTExZGY1ODM0ZGE1Y2E5OTllNjc2YTM3NWI4NzFjODdhZTdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiN2Q3ZDc2YTM0MjAwNDcyY2IyNzFhYmVmNTU5MjAxYjg1M2U4MzVmYWRiMjgyZjQ5MDJiNDZiNjQyMmJlMWNjZiIsInNlbGVjdGVkIjoiN2Q3ZDc2YTM0MjAwNDcyY2IyNzFhYmVmNTU5MjAxYjg1M2U4MzVmYWRiMjgyZjQ5MDJiNDZiNjQyMmJlMWNjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzk0ZTFjZWE4YWFlNzZkZThjMzUxNjVjZDZjNzZmMDczZDljMDRjMjk0ODllYzc0ZmJkY2NlMzJkZGYwYmY2YiIsInNlbGVjdGVkIjoiMzk0ZTFjZWE4YWFlNzZkZThjMzUxNjVjZDZjNzZmMDczZDljMDRjMjk0ODllYzc0ZmJkY2NlMzJkZGYwYmY2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGExMzFhNThlMGE4MjQ2Nzk0MGRhY2IwZDVhMTgxM2UxMGE5NTE3YTlkOTZkMzAxZjFlMmMxOTBlM2RlMjFlMSIsInNlbGVjdGVkIjoiNGExMzFhNThlMGE4MjQ2Nzk0MGRhY2IwZDVhMTgxM2UxMGE5NTE3YTlkOTZkMzAxZjFlMmMxOTBlM2RlMjFlMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGYyZGQwMTVmY2RmYTU1OWRjOGM0MzAyNWEzOTM2YmNmZWU1Y2M4ZDRlNzI2ODdmY2I5ZWFlMDU0MDI1YjBhYyIsInNlbGVjdGVkIjoiOGYyZGQwMTVmY2RmYTU1OWRjOGM0MzAyNWEzOTM2YmNmZWU1Y2M4ZDRlNzI2ODdmY2I5ZWFlMDU0MDI1YjBhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTViM2QyNmNmOTFiN2M3NjBlZDJlZTM3ZTJkMGI5NDA5MjY3NTdhYTI2YjkwMjYxMDM1ZTE1YzRjYWNmNCIsInNlbGVjdGVkIjoiMjdkYTViM2QyNmNmOTFiN2M3NjBlZDJlZTM3ZTJkMGI5NDA5MjY3NTdhYTI2YjkwMjYxMDM1ZTE1YzRjYWNmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNGaWxlRG9jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU3ZDFiZTUyOTlhMmIxNjQxOGFhOGFjZGYxNWVkNzIzY2MxOTY0ZjAwNjkxYjJiZGZlNTI2OTEyMjJiZjI2ZGYiLCJzZWxlY3RlZCI6IjU3ZDFiZTUyOTlhMmIxNjQxOGFhOGFjZGYxNWVkNzIzY2MxOTY0ZjAwNjkxYjJiZGZlNTI2OTEyMjJiZjI2ZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6Ijg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUiLCJzZWxlY3RlZCI6Ijg2MjljNjhlNmMzZjljMzAwOGRlNjMxMGY2ZWYzYzZlOTJiYzZiMGY5ZTE1M2Y1ZDQxZDM5ZTJmYTAzZDhjZGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0ZpbGVEb2NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImVkYTgxOWQxMzhjNWQxNzVjODVlOTRmYTE3MGU0NmMxMzY3MjE4NDdlYTE4ZTUzYjVkYjFkNzJjYTIwZDVhYTYiLCJzZWxlY3RlZCI6ImVkYTgxOWQxMzhjNWQxNzVjODVlOTRmYTE3MGU0NmMxMzY3MjE4NDdlYTE4ZTUzYjVkYjFkNzJjYTIwZDVhYTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRmlsZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTRjNDYyZmMwZGI5Y2NmODE0MDRhYTA2NzI0NDZiODI3Y2U1NGFiZjAxYTllN2ZmNTU4YWU0NjdkNDEyMWQ0MiIsInNlbGVjdGVkIjoiMTRjNDYyZmMwZGI5Y2NmODE0MDRhYTA2NzI0NDZiODI3Y2U1NGFiZjAxYTllN2ZmNTU4YWU0NjdkNDEyMWQ0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTU0M2NiYTVkNTRmNTQxODQ2MzVkMTJhOTE3NWIwMmI5NGE5ZjQzNTFmODg5MWIzYjBiZTQ3MzU5YTllOTU1ZiIsInNlbGVjdGVkIjoiZTU0M2NiYTVkNTRmNTQxODQ2MzVkMTJhOTE3NWIwMmI5NGE5ZjQzNTFmODg5MWIzYjBiZTQ3MzU5YTllOTU1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YTMyM2Q5ZTgxNWNmNWUyNGMxNzQ1ZGVhMjhlYjdkMTlkZWFmYTJhZmM0Y2NlMWZjNDQ5Y2ViNzBhMDE2ZDNjIiwic2VsZWN0ZWQiOiI5YTMyM2Q5ZTgxNWNmNWUyNGMxNzQ1ZGVhMjhlYjdkMTlkZWFmYTJhZmM0Y2NlMWZjNDQ5Y2ViNzBhMDE2ZDNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYjhlN2FjM2E4MjBmYTA2Njc1YjdkODk1NWZkODk2M2U2ZGU0MjBkNjQ3OTU0MDU1N2EyZTgxMGYxMjUwYTk1NCIsInNlbGVjdGVkIjoiYjhlN2FjM2E4MjBmYTA2Njc1YjdkODk1NWZkODk2M2U2ZGU0MjBkNjQ3OTU0MDU1N2EyZTgxMGYxMjUwYTk1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJzZWxlY3RlZCI6IjE5ZGMzYjJjOTM3ODhlNmRiMWZlNzQ4ZTRkYjM3NGYzZGYyODBhNTFmZDU5MTljMGY5NzAwNDUxYjk2ZjRkYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmNDAxMjQyMmQ3NTBkMDlkNTZmNzIwNDJhZTk0NDFiOTllZDE2YzRiNGNlMTZjMzZlMzgzY2FhZWU1MjI4NmFlIiwic2VsZWN0ZWQiOiJmNDAxMjQyMmQ3NTBkMDlkNTZmNzIwNDJhZTk0NDFiOTllZDE2YzRiNGNlMTZjMzZlMzgzY2FhZWU1MjI4NmFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUzNTY3MzQyOGMzMzZkNjYyYjZmM2YxMWYzNTM2NTgwMmY3NDUxOGZmOGJiZGE2NWE0YTdhM2ZmYzE0YTg5MTkiLCJzZWxlY3RlZCI6IjUzNTY3MzQyOGMzMzZkNjYyYjZmM2YxMWYzNTM2NTgwMmY3NDUxOGZmOGJiZGE2NWE0YTdhM2ZmYzE0YTg5MTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQWxsRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0FsbERvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCIsInNlbGVjdGVkIjoiNDU0ZTMwZGY1ODFlMzlmYzlkYjEwY2Y0YzA5ZDIzZGE2YmJhZTNhYTQ4ZTdkOGZiNmI1OTMwMTY2YzA0ODY3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNBbGxEb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhlM2JlN2Y3MWJjNjRkMGI1MDc3MDBmNTk5ZmI5NzM1NzJiMzhmZDMzNDJiNDJiNThmMzg1Y2RkMmViNWJmMzUiLCJzZWxlY3RlZCI6IjhlM2JlN2Y3MWJjNjRkMGI1MDc3MDBmNTk5ZmI5NzM1NzJiMzhmZDMzNDJiNDJiNThmMzg1Y2RkMmViNWJmMzUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY3N2JlYzk0YWEzN2U4Mjk2NzAyM2UwN2ZlZGI3MzM0OWIzMzg3YTNiMGVkZDYzZjgxZWRiNTEzN2QyMWYwZTgiLCJzZWxlY3RlZCI6IjY3N2JlYzk0YWEzN2U4Mjk2NzAyM2UwN2ZlZGI3MzM0OWIzMzg3YTNiMGVkZDYzZjgxZWRiNTEzN2QyMWYwZTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWI1Y2I1ZmVlYzk2NjA0ZjQxNGE4OWYwYzA3ZDEwZDlmOTY4MTk3OWI1YWFmZjhkYWM5YjVkYTQxZjYwM2ExMSIsInNlbGVjdGVkIjoiZWI1Y2I1ZmVlYzk2NjA0ZjQxNGE4OWYwYzA3ZDEwZDlmOTY4MTk3OWI1YWFmZjhkYWM5YjVkYTQxZjYwM2ExMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjY3MGRmZTNkYWFhNWQ3YmY1ZjM1YjQ4Y2I3N2JiZTJhZTE4ODBhY2U2NTg1NTM5MjllZjJiNjdlMDNjYmQzMTciLCJzZWxlY3RlZCI6IjY3MGRmZTNkYWFhNWQ3YmY1ZjM1YjQ4Y2I3N2JiZTJhZTE4ODBhY2U2NTg1NTM5MjllZjJiNjdlMDNjYmQzMTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDY0MmMwZDM3NjhhMjk3NDkzNmIxZjlhODc0OTQ4ODNkMWVmMDljZjI1MGRlOTY0NDQ1NmFiZDE4ZWYyODNlZSIsInNlbGVjdGVkIjoiZDY0MmMwZDM3NjhhMjk3NDkzNmIxZjlhODc0OTQ4ODNkMWVmMDljZjI1MGRlOTY0NDQ1NmFiZDE4ZWYyODNlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImRlZmVyRG9jUHJvcGVydGllc1N5bmNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJkZWZlckRvY1Byb3BlcnRpZXNTeW5jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzYjM5YzE4MjExOTdiNjJjZTJlMjQ0Nzc2YzMzNDZkODQ2ZGIzNjUzMzk3ZDdhNzU0NzU4Njc3NmVlYTM0MWE5Iiwic2VsZWN0ZWQiOiIzYjM5YzE4MjExOTdiNjJjZTJlMjQ0Nzc2YzMzNDZkODQ2ZGIzNjUzMzk3ZDdhNzU0NzU4Njc3NmVlYTM0MWE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZGVmZXJEb2NQcm9wZXJ0aWVzU3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImY5ZTdmMWI4NTUzMWViNGRhMWUxMDBhNmQ1ZWVkZGI0NWJmZmFlZTQ2ZjA5YjE4MjEwNmVmODFiMmViMWI4ZGIiLCJzZWxlY3RlZCI6ImY5ZTdmMWI4NTUzMWViNGRhMWUxMDBhNmQ1ZWVkZGI0NWJmZmFlZTQ2ZjA5YjE4MjEwNmVmODFiMmViMWI4ZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIiwic2VsZWN0ZWQiOiJlNTlkODM3OGI0ODY5MjBkOTI5MDcyYjVjM2UxYWNlYzg1NDhkY2M1MjM4YzNkMmViODBmNTNmMDgyMDZkMmMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxODY5YjRkN2NlNDc4NGEzNWVlZWQxYWY3NDRjNWEyNmMxOTc3NmYzYTNiMzRiYTVkMmYwYjdlZTljOTQwZGMwIiwic2VsZWN0ZWQiOiIxODY5YjRkN2NlNDc4NGEzNWVlZWQxYWY3NDRjNWEyNmMxOTc3NmYzYTNiMzRiYTVkMmYwYjdlZTljOTQwZGMwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0Iiwic2VsZWN0ZWQiOiJiOGU3YWMzYTgyMGZhMDY2NzViN2Q4OTU1ZmQ4OTYzZTZkZTQyMGQ2NDc5NTQwNTU3YTJlODEwZjEyNTBhOTU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3Iiwic2VsZWN0ZWQiOiIxOWRjM2IyYzkzNzg4ZTZkYjFmZTc0OGU0ZGIzNzRmM2RmMjgwYTUxZmQ1OTE5YzBmOTcwMDQ1MWI5NmY0ZGM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZjgyODIxMTNkNzlkYTBlNzc3ZWIyOTUwYTk2YTMxZjBiZWI1MTUzNWM3MThkZTY3ZTkxYzhmYjRhYmViZTNiIiwic2VsZWN0ZWQiOiI3ZjgyODIxMTNkNzlkYTBlNzc3ZWIyOTUwYTk2YTMxZjBiZWI1MTUzNWM3MThkZTY3ZTkxYzhmYjRhYmViZTNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0NoYW5nZWREb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTM2Mjk4ZjQ4MjhmZmY5NjQ4ODczMmMyMDg3YjVmMmM1MGIwZGY4MGMwNWMwNzBlMGYxYzRlZDViOTg2NTM2NiIsInNlbGVjdGVkIjoiYTM2Mjk4ZjQ4MjhmZmY5NjQ4ODczMmMyMDg3YjVmMmM1MGIwZGY4MGMwNWMwNzBlMGYxYzRlZDViOTg2NTM2NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jQ2hhbmdlZERvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGFjM2M4OTNhYTk3MjcxYzA3NjdmMzczZTA2NTAxZGU5ZWYwZTdhZWUyMzk3ZDkyOWFiY2IyZGM0OTBhZDA5OSIsInNlbGVjdGVkIjoiNGFjM2M4OTNhYTk3MjcxYzA3NjdmMzczZTA2NTAxZGU5ZWYwZTdhZWUyMzk3ZDkyOWFiY2IyZGM0OTBhZDA5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNDaGFuZ2VkRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODdiZDYyYmM3YjRjMzMzZDk1NWIyZGQyZjA0OThjNzRiYWM2NDMwNWJjMjQ1NThkZGYxYjU0Y2JlYTAzM2E5ZiIsInNlbGVjdGVkIjoiODdiZDYyYmM3YjRjMzMzZDk1NWIyZGQyZjA0OThjNzRiYWM2NDMwNWJjMjQ1NThkZGYxYjU0Y2JlYTAzM2E5ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImYxMjEzMjRiNmVjNWZlNmZlYWUxMmVlNDQzODdhYzYwZjBlYTFlMzgxNmU1ZWU2MGU2YzM3NWJlMjg5YTk5NTUiLCJzZWxlY3RlZCI6ImYxMjEzMjRiNmVjNWZlNmZlYWUxMmVlNDQzODdhYzYwZjBlYTFlMzgxNmU1ZWU2MGU2YzM3NWJlMjg5YTk5NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ1NTFmMDc5ZWQwYzZmNWU2OWE4OGM4MmQwM2RmNjdkNzA2YzY4NDZhYmU3YjBkZjgyMWNkMjJlZTNhMzQzMDgiLCJzZWxlY3RlZCI6IjQ1NTFmMDc5ZWQwYzZmNWU2OWE4OGM4MmQwM2RmNjdkNzA2YzY4NDZhYmU3YjBkZjgyMWNkMjJlZTNhMzQzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI4ZTdhYzNhODIwZmEwNjY3NWI3ZDg5NTVmZDg5NjNlNmRlNDIwZDY0Nzk1NDA1NTdhMmU4MTBmMTI1MGE5NTQiLCJzZWxlY3RlZCI6ImI4ZTdhYzNhODIwZmEwNjY3NWI3ZDg5NTVmZDg5NjNlNmRlNDIwZDY0Nzk1NDA1NTdhMmU4MTBmMTI1MGE5NTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjExNThkNTk4N2Y3MDBiMmFmYjNjYWEwYjMzMzVlMGViNTE5ZGQ1OWM1ZTkwZDUyYmNmZWZmYWYwNTIwOTA0NTQiLCJzZWxlY3RlZCI6IjExNThkNTk4N2Y3MDBiMmFmYjNjYWEwYjMzMzVlMGViNTE5ZGQ1OWM1ZTkwZDUyYmNmZWZmYWYwNTIwOTA0NTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFkYzhmMmM2MTJhNWY4ZDBhM2ZiZDFhZWViMTczYjI0ZGE3YmQ0ZDU1ZGMwYmM0YzBmMGM0NzFlNDJkYjkwODIiLCJzZWxlY3RlZCI6ImFkYzhmMmM2MTJhNWY4ZDBhM2ZiZDFhZWViMTczYjI0ZGE3YmQ0ZDU1ZGMwYmM0YzBmMGM0NzFlNDJkYjkwODIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRG9jRm9yQ29tcG9uZW50VHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmNmFlMjNiMGU5Y2JjZWM3MTljNzJkYjNlYjIzYWRmOWMzNDFhYTQ4NDVlODdkYjViMTllZDEyM2NjM2IzMWY4Iiwic2VsZWN0ZWQiOiJmNmFlMjNiMGU5Y2JjZWM3MTljNzJkYjNlYjIzYWRmOWMzNDFhYTQ4NDVlODdkYjViMTllZDEyM2NjM2IzMWY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEb2NGb3JDb21wb25lbnRUeXBlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NWNhODMwZjIwMjJiODNmOTc0OTNmOTU4MzBjZjI0MjQ5YjZiOTliNmNlYjM4OWNmZjc2YzY0YjlmYmIzNDI2Iiwic2VsZWN0ZWQiOiI1NWNhODMwZjIwMjJiODNmOTc0OTNmOTU4MzBjZjI0MjQ5YjZiOTliNmNlYjM4OWNmZjc2YzY0YjlmYmIzNDI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RvY0ZvckNvbXBvbmVudFR5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
