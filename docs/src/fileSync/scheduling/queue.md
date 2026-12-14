---
fileName: "[queue.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/scheduling/queue.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# initialize
---
<!-- id:functionDescription -->
Ensures the current documentation root exists before processing events.
<!-- /id:functionDescription -->
<!-- odm:description-hash:56137cc97afb9000dc3b311c9d8be37c6859b6c0b2d96f2e33c3cc73ce15e27f -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after initialization.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2cc44bf168d708e8d2b4db10f126db8a904482f884ad0f017c19a6f052888fc2 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await initialize();
```
<!-- /id:example -->
<!-- odm:example-hash:842d6ff9f57cd1c79b54a8962ddcdb9123bdead1fd89a103b0cc59bbdcbb0894 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.resolve`, `initializationPromise.then`, `createDir(root, ".")
    .then(() => {
      initializedRoot = root;
    })
    .finally`, `createDir(root, ".")
    .then`, `createDir`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e7569b3b42a074a991983e37a79a38a2d619dea1481394c2c16ce5b9b1e6d685 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:344fbf7f416a26f6a3854136aec1d298df0848e3eab6db6684211b3ba24d3073 -->



---
<br>
<br>


# eventRouter
---
<!-- id:functionDescription -->
Routes a source event to rename handling, directory creation, or file synchronization.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d8391358968cc14d92bcc0887ac05b1adf2b62948ad016477c3b6e0203b7905a -->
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
<td style="vertical-align: middle;">The project-relative source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.stats -->
<tr>
<!-- id:propsTable.stats.name -->
<td style="vertical-align: middle;"><code>stats</code></td>
<!-- /id:propsTable.stats.name -->
<!-- id:propsTable.stats.type -->
<td style="vertical-align: middle; text-align: center;"><code>Stats</code></td>
<!-- /id:propsTable.stats.type -->
<!-- id:propsTable.stats.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.stats.req -->
<!-- id:propsTable.stats.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.stats.default -->
<!-- id:propsTable.stats.desciption -->
<td style="vertical-align: middle;">The source file or directory statistics.</td>
<!-- /id:propsTable.stats.desciption -->
</tr>
<!-- /id:propsTable.stats -->
<!-- id:propsTable.detectCopies -->
<tr>
<!-- id:propsTable.detectCopies.name -->
<td style="vertical-align: middle;"><code>detectCopies</code></td>
<!-- /id:propsTable.detectCopies.name -->
<!-- id:propsTable.detectCopies.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.detectCopies.type -->
<!-- id:propsTable.detectCopies.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.detectCopies.req -->
<!-- id:propsTable.detectCopies.default -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.detectCopies.default -->
<!-- id:propsTable.detectCopies.desciption -->
<td style="vertical-align: middle;">Whether to check for copied files.</td>
<!-- /id:propsTable.detectCopies.desciption -->
</tr>
<!-- /id:propsTable.detectCopies -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the event is processed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:4581d15a72c080882a1b2a8c8429a1623f69213999815d024fca55b8901ddb25 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await eventRouter(targetPath, stats, detectCopies);
```
<!-- /id:example -->
<!-- odm:example-hash:40067dd4cd50331ac579b43af2bc9f3ebf8c31d3e424e4581c1c769793fc7022 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initialize`, `clearPendingDelete`, `tryHandleRename`, `setKnownFile`, `stats.isDirectory`, `createDir`, `getDocRelativePath`, `stats.isFile`, `handleFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3f7529cec0b7caeb0bc4c0e6750fca0de7acc781706741992a3daa35edad47d4 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`, `../fileSystem`, `../indexing`, `../../config`, `../paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f94923af055ac52d98e71a95be16cdaedc450beec7b7cb7d7838249592fd24fb -->



---
<br>
<br>


# queueWatchedFile
---
<!-- id:functionDescription -->
Queues an eligible watched file unless its event was suppressed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e06e67f1be802d2863a86e39517721f867f933fd3a9aea91f62fbfb2cc75c936 -->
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
<td style="vertical-align: middle;">The watched file path.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.stats -->
<tr>
<!-- id:propsTable.stats.name -->
<td style="vertical-align: middle;"><code>stats</code></td>
<!-- /id:propsTable.stats.name -->
<!-- id:propsTable.stats.type -->
<td style="vertical-align: middle; text-align: center;"><code>Stats | undefined</code></td>
<!-- /id:propsTable.stats.type -->
<!-- id:propsTable.stats.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.stats.req -->
<!-- id:propsTable.stats.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.stats.default -->
<!-- id:propsTable.stats.desciption -->
<td style="vertical-align: middle;">The file statistics, if available.</td>
<!-- /id:propsTable.stats.desciption -->
</tr>
<!-- /id:propsTable.stats -->
<!-- id:propsTable.isInitialScanEvent -->
<tr>
<!-- id:propsTable.isInitialScanEvent.name -->
<td style="vertical-align: middle;"><code>isInitialScanEvent</code></td>
<!-- /id:propsTable.isInitialScanEvent.name -->
<!-- id:propsTable.isInitialScanEvent.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.isInitialScanEvent.type -->
<!-- id:propsTable.isInitialScanEvent.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.isInitialScanEvent.req -->
<!-- id:propsTable.isInitialScanEvent.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.isInitialScanEvent.default -->
<!-- id:propsTable.isInitialScanEvent.desciption -->
<td style="vertical-align: middle;">Whether the event came from the initial scan.</td>
<!-- /id:propsTable.isInitialScanEvent.desciption -->
</tr>
<!-- /id:propsTable.isInitialScanEvent -->
</table>
<!-- /id:propsTable -->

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
// Replace argument placeholders with values from your application.
queueWatchedFile(filePath, stats, isInitialScanEvent);
```
<!-- /id:example -->
<!-- odm:example-hash:801f226ccb1501a46e48b3f5a37af2cd2157a319dd3f2cf936b38597105da2e7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `isWatchedFile`, `isSuppressedWrite`, `queueFileEvent`, `toRelPath`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fe1753f7eef6874683340bf492a09f0579e679135b3fb1d84212d74ccfdb563b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileWatchers`, `.`, `../paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ff4fa1383761ce9f41f1ab0df71165d153867af67c59ce1e171b59478b259651 -->



---
<br>
<br>


# queueFileEvent
---
<!-- id:functionDescription -->
Queues or coalesces a source file event for serialized processing.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e009860bb03bca23f732faef87fb989bbb5bf496dec366326c1ff61228960965 -->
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
<td style="vertical-align: middle;">The project-relative source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.stats -->
<tr>
<!-- id:propsTable.stats.name -->
<td style="vertical-align: middle;"><code>stats</code></td>
<!-- /id:propsTable.stats.name -->
<!-- id:propsTable.stats.type -->
<td style="vertical-align: middle; text-align: center;"><code>Stats</code></td>
<!-- /id:propsTable.stats.type -->
<!-- id:propsTable.stats.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.stats.req -->
<!-- id:propsTable.stats.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.stats.default -->
<!-- id:propsTable.stats.desciption -->
<td style="vertical-align: middle;">The latest file statistics.</td>
<!-- /id:propsTable.stats.desciption -->
</tr>
<!-- /id:propsTable.stats -->
<!-- id:propsTable.detectCopies -->
<tr>
<!-- id:propsTable.detectCopies.name -->
<td style="vertical-align: middle;"><code>detectCopies</code></td>
<!-- /id:propsTable.detectCopies.name -->
<!-- id:propsTable.detectCopies.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.detectCopies.type -->
<!-- id:propsTable.detectCopies.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.detectCopies.req -->
<!-- id:propsTable.detectCopies.default -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.detectCopies.default -->
<!-- id:propsTable.detectCopies.desciption -->
<td style="vertical-align: middle;">Whether to check for copied files.</td>
<!-- /id:propsTable.detectCopies.desciption -->
</tr>
<!-- /id:propsTable.detectCopies -->
<!-- id:propsTable.attempt -->
<tr>
<!-- id:propsTable.attempt.name -->
<td style="vertical-align: middle;"><code>attempt</code></td>
<!-- /id:propsTable.attempt.name -->
<!-- id:propsTable.attempt.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.attempt.type -->
<!-- id:propsTable.attempt.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.attempt.req -->
<!-- id:propsTable.attempt.default -->
<td style="vertical-align: middle; text-align: center;"><code>0</code></td>
<!-- /id:propsTable.attempt.default -->
<!-- id:propsTable.attempt.desciption -->
<td style="vertical-align: middle;">The current retry attempt.</td>
<!-- /id:propsTable.attempt.desciption -->
</tr>
<!-- /id:propsTable.attempt -->
<!-- id:propsTable.force -->
<tr>
<!-- id:propsTable.force.name -->
<td style="vertical-align: middle;"><code>force</code></td>
<!-- /id:propsTable.force.name -->
<!-- id:propsTable.force.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.force.type -->
<!-- id:propsTable.force.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.force.req -->
<!-- id:propsTable.force.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.force.default -->
<!-- id:propsTable.force.desciption -->
<td style="vertical-align: middle;">Whether to clear the known hash before processing.</td>
<!-- /id:propsTable.force.desciption -->
</tr>
<!-- /id:propsTable.force -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after the event has been processed or handled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e63b2245d283898473240827dccc8c3b606a149d8c67c756a9aeb1024b43d04c -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await queueFileEvent(targetPath, stats, detectCopies, attempt, force);
```
<!-- /id:example -->
<!-- odm:example-hash:ef24336f2e78f6338726a24ff0b1d82a0f49fcbe1101aa796e768ec8dc044a42 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.resolve`, `pendingFileEvents.get`, `existing.stats.isFile`, `stats.isFile`, `updateQueuedFileCount`, `Math.min`, `fileEvents.emit`, `enqueueFilesystemTask(async () => {
    queuedFileEvents.delete(pending);
    if (pending.stats.isFile()) updateQueuedFileCount(targetPath, -1);
    if (pendingFileEvents.get(targetPath) === pending) {
      pendingFileEvents.delete(targetPath);
    }

    currentFileEvent = pending.stats.isFile() ? targetPath : undefined;
    fileEvents.emit("change");
    try {
      await beforeFilesystemTask?.();
      if (pending.force) deleteKnownHash(targetPath);
      await eventRouter(targetPath, pending.stats, pending.detectCopies);
    } finally {
      currentFileEvent = undefined;
      fileEvents.emit("change");
    }
  }).catch`, `enqueueFilesystemTask`, `pendingFileEvents.set`, `queuedFileEvents.add`, `pending.stats.isFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:45c4c6142fa23e89f09f180c509f135df5a9e982e9b520977ba3bff03ce6fb6e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:677cfff37e3c3f50ccd11d0bbe45c866b000c8fad99b0b286c3eec7b04582560 -->



---
<br>
<br>


# forcePendingFileEvent
---
<!-- id:functionDescription -->
Marks an already queued source for a forced refresh.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c6ccbe2bb30992feae5a597d692fcd0ca485311a3d12a381982f9b0b323b62b2 -->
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
<td style="vertical-align: middle;">The project-relative source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether a pending event will refresh the source.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:62c6adbcf64cc9cc1889cd808d02fdb99a694891bda7d9bae430a0f0cefc87ef -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = forcePendingFileEvent(targetPath);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:c9e11d55f5131251b4347c27f7ee8d5df7712d19f9ea2d7c2e4ba1a2fd731c42 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `pendingFileEvents.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e229ee5d97f8ceab68841005b0750988e5d0f8b45ccccbf29f5f3e72bf59391d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# getPendingFileEvents
---
<!-- id:functionDescription -->
Lists queued and deferred source file events.
<!-- /id:functionDescription -->
<!-- odm:description-hash:959d82d84851dff98c9d03e1a47587a79d1acddbc0ecae20cf262da567459dfa -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The pending file paths.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:00cd98e2178c7c37dda57e393182c57204d764ae37d9980f50746fb3ddb36c7c -->

<!-- id:example -->
### Usage example

```ts
const result = getPendingFileEvents();
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:2e9984f00b15dfc737dd8f40b7d2b6be0c85c85dcef918444d5c7edc6e981a6a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `event.stats.isFile`, `pending.push`, `queuedPaths.add`, `queuedPaths.has`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6331b0d07c40b93e0b80b39dab242f52390592b16515ecb3461876c42f6ca610 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# getPendingFileEventCount
---
<!-- id:functionDescription -->
Counts queued and deferred file events without building a path list.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f58ba138d0b57058755f647e83ecaefda838a12f3963952cfd18bb6145b332fc -->

<!-- id:returns -->
### Returns: number
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The number of pending file events.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:dad32f4f878055785d9f8f147d9771ccd85a20351540c810d39501ddf8670c2a -->

<!-- id:example -->
### Usage example

```ts
const result = getPendingFileEventCount();
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:41c1a45a9a108118a5110dee4750672abc2e9ede159876e84085da34671c748c -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# setDeferredFileEvents
---
<!-- id:functionDescription -->
Replaces the list of deferred file events.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3dfe143fbca9815a33884abec458bd75d4d508d30ab03ebf3c31e6b62c3ff524 -->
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
<!-- id:propsTable.files -->
<tr>
<!-- id:propsTable.files.name -->
<td style="vertical-align: middle;"><code>files</code></td>
<!-- /id:propsTable.files.name -->
<!-- id:propsTable.files.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.files.type -->
<!-- id:propsTable.files.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.files.req -->
<!-- id:propsTable.files.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.files.default -->
<!-- id:propsTable.files.desciption -->
<td style="vertical-align: middle;">The file paths awaiting deferred synchronization.</td>
<!-- /id:propsTable.files.desciption -->
</tr>
<!-- /id:propsTable.files -->
</table>
<!-- /id:propsTable -->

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
// Replace argument placeholders with values from your application.
setDeferredFileEvents(files);
```
<!-- /id:example -->
<!-- odm:example-hash:2c1b261ba740f49b0ae2a96ddef8195445e438bcb4f784b74519c77efa14a42d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deferredFileEvents.clear`, `deferredFileEvents.add`, `queuedFileCounts.has`, `fileEvents.emit`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:48cd901090e876f4f0193a02e33ae361779134958a1cc30669ffa2343a2f25b9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# getCurrentFileEvent
---
<!-- id:functionDescription -->
Gets the file currently being processed by the scheduler.
<!-- /id:functionDescription -->
<!-- odm:description-hash:98804896954556ddd2bdea4f25ddc2bbe250a456204645ee5771ebf8740eaadb -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The current file path, or undefined if no file is active.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1adccbcecbfc6905e083093b70448bb738c00120ee8d46b7bba83ca935f20322 -->

<!-- id:example -->
### Usage example

```ts
const result = getCurrentFileEvent();
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:0ed0b35ad0853ef5ef5724cbbfee57a161bf3adb041aab0ad48aa2f3f8465c89 -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# hasActiveFileEvents
---
<!-- id:functionDescription -->
Checks whether source events are queued or being processed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9444ef0f85910414d52dd7a7c0b6f8b356d2a4351ad3b06982a9b8e55e045dff -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether source synchronization is active.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c785230e9c699b5e7b99339299ab4bd71caf08fcfac3b5b575f34eed7e240937 -->

<!-- id:example -->
### Usage example

```ts
const result = hasActiveFileEvents();
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:20a13ab33c26dfc49cbb394de28b6fcb27c134eca4eeb5b076496e5b6c6f8723 -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# onDidChangeFileEvents
---
<!-- id:functionDescription -->
Subscribes to changes in pending and current file events.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9e338794ce6f79b4707e28c7f206fa0ca81b9e979667db4a55a3023d4e9e2ef5 -->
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
<!-- id:propsTable.listener -->
<tr>
<!-- id:propsTable.listener.name -->
<td style="vertical-align: middle;"><code>listener</code></td>
<!-- /id:propsTable.listener.name -->
<!-- id:propsTable.listener.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.listener.type -->
<!-- id:propsTable.listener.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.listener.req -->
<!-- id:propsTable.listener.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.listener.default -->
<!-- id:propsTable.listener.desciption -->
<td style="vertical-align: middle;">The callback invoked when event state changes.</td>
<!-- /id:propsTable.listener.desciption -->
</tr>
<!-- /id:propsTable.listener -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A function that removes the listener.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:62fe81353f0b1a9af897fcc599aa60b8c9f5e4dd789ccd1542bc2651d43d7fa5 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = onDidChangeFileEvents(listener);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:5534e6279d7b9958da04c1b415ab831f911d1908e94cb85cdf5f548cd0165cee -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fileEvents.on`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0a6f0dde99c15f12b74f916813b5001ad12d90ed4bd1384449d527fe8ad1fd78 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# setBeforeFilesystemTask
---
<!-- id:functionDescription -->
Sets a callback to run before scheduled filesystem tasks.
<!-- /id:functionDescription -->
<!-- odm:description-hash:37e1c75629f714c01e62fb141d366f95c24282dcf009f7ffa739b7db5d20268f -->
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
<!-- id:propsTable.callback -->
<tr>
<!-- id:propsTable.callback.name -->
<td style="vertical-align: middle;"><code>callback</code></td>
<!-- /id:propsTable.callback.name -->
<!-- id:propsTable.callback.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => Promise<void>) | undefined</code></td>
<!-- /id:propsTable.callback.type -->
<!-- id:propsTable.callback.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.callback.req -->
<!-- id:propsTable.callback.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.callback.default -->
<!-- id:propsTable.callback.desciption -->
<td style="vertical-align: middle;">The callback, or undefined to remove it.</td>
<!-- /id:propsTable.callback.desciption -->
</tr>
<!-- /id:propsTable.callback -->
</table>
<!-- /id:propsTable -->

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
// Replace argument placeholders with values from your application.
setBeforeFilesystemTask(callback);
```
<!-- /id:example -->
<!-- odm:example-hash:975119a678f9be6240c8210160a8128da7c63c3305afc549c9b7f66eb0af2099 -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# onDidFinishFilesystemTask
---
<!-- id:functionDescription -->
Subscribes to filesystem task completion events.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a95391f0bdbeb3ee669482dfbf1b6897bccee56dab77bc11654c9f7bf1559be9 -->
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
<!-- id:propsTable.listener -->
<tr>
<!-- id:propsTable.listener.name -->
<td style="vertical-align: middle;"><code>listener</code></td>
<!-- /id:propsTable.listener.name -->
<!-- id:propsTable.listener.type -->
<td style="vertical-align: middle; text-align: center;"><code>(success: boolean) => void</code></td>
<!-- /id:propsTable.listener.type -->
<!-- id:propsTable.listener.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.listener.req -->
<!-- id:propsTable.listener.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.listener.default -->
<!-- id:propsTable.listener.desciption -->
<td style="vertical-align: middle;">The callback receiving whether each task succeeded.</td>
<!-- /id:propsTable.listener.desciption -->
</tr>
<!-- /id:propsTable.listener -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A function that removes the listener.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:62fe81353f0b1a9af897fcc599aa60b8c9f5e4dd789ccd1542bc2651d43d7fa5 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = onDidFinishFilesystemTask(listener);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:2abe4c27cb748c63f51b45ac3c6a0250d41d06748f2f8dd0da792ab75e8cc3cb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fileEvents.on`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0a6f0dde99c15f12b74f916813b5001ad12d90ed4bd1384449d527fe8ad1fd78 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# serializeFilesystemTask
---
<!-- id:functionDescription -->
Queues a filesystem task after previously scheduled work.
<!-- /id:functionDescription -->
<!-- odm:description-hash:17eada78781316655e985c9520d35c6cec6410a0964849f64f461e16f36ba934 -->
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
<!-- id:propsTable.task -->
<tr>
<!-- id:propsTable.task.name -->
<td style="vertical-align: middle;"><code>task</code></td>
<!-- /id:propsTable.task.name -->
<!-- id:propsTable.task.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => Promise<T></code></td>
<!-- /id:propsTable.task.type -->
<!-- id:propsTable.task.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.task.req -->
<!-- id:propsTable.task.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.task.default -->
<!-- id:propsTable.task.desciption -->
<td style="vertical-align: middle;">The asynchronous task to run.</td>
<!-- /id:propsTable.task.desciption -->
</tr>
<!-- /id:propsTable.task -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;T&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The task's result.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1268215698f52cecb3d6b8b485529e6a6f6b43e9a0e84c2327ca2aae373d0106 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await serializeFilesystemTask(task);
// result: Awaited<T>
```
<!-- /id:example -->
<!-- odm:example-hash:e49c1af1678127de7d42ed4997d69bbca79af08dcb4a95af49b5cb34c46465af -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.reject`, `pendingFileEvents.clear`, `enqueueFilesystemTask`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8039afcf3704806c8aa43ea0be591732149834dbec0d2c25fac7dd51bcfa0dca -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# queueFilesystemCheckpoint
---
<!-- id:functionDescription -->
Queues a filesystem checkpoint after previously scheduled work.
<!-- /id:functionDescription -->
<!-- odm:description-hash:20d0def71f5feead1fbfbc2427f923d6e6ee0dc42a85b4ac1114b8049a072ca2 -->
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
<!-- id:propsTable.task -->
<tr>
<!-- id:propsTable.task.name -->
<td style="vertical-align: middle;"><code>task</code></td>
<!-- /id:propsTable.task.name -->
<!-- id:propsTable.task.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => Promise<void></code></td>
<!-- /id:propsTable.task.type -->
<!-- id:propsTable.task.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.task.req -->
<!-- id:propsTable.task.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.task.default -->
<!-- id:propsTable.task.desciption -->
<td style="vertical-align: middle;">The asynchronous checkpoint to run.</td>
<!-- /id:propsTable.task.desciption -->
</tr>
<!-- /id:propsTable.task -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that settles with the checkpoint.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ee4572fe21984d6289e698ca60447cbd8b14bd44e46e1f7f948312df0ed6a222 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await queueFilesystemCheckpoint(task);
```
<!-- /id:example -->
<!-- odm:example-hash:71d4715aac323fcc2cde54f82421cf2cf932b8b9b4bf1114ab02d52f5b71687c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.reject`, `enqueueFilesystemTask`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:95d42f59381af79a05a5fb99f7e7730f4d7e485b79f9a1a9c71a2d020f9fcb5a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# shutdownScheduling
---
<!-- id:functionDescription -->
Stops accepting events, clears deletion timers, and waits for queued work.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5b8a2377ba9b9d05dd1eae86ddac8692b6e3b1ad5c04595bca451505506231a5 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the queue drains.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e22e111dc3b8d0e8ace2bbc6f0b763fde4edaed86f93e208552b9b7f503e7d4c -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await shutdownScheduling();
```
<!-- /id:example -->
<!-- odm:example-hash:0f12bc9e516563c074497c89dfbfdd57bf1bd189eb012867846df57f07b5bf52 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deleteTimers.values`, `clearTimeout`, `deleteTimers.clear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8f11f757d98a295085da87a315d03edf5f6f2c4aa1dfdda9f8729dfd84465200 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9db0fd6a4abccde2859ba96fbe3bb1c2109f9b629d556d5fad91f5cd0d53607b -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJpbml0aWFsaXplXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzM5OGU5NmVlNTEyMDFmYzFlMGEzOTI5ZjIyN2JhNzA3ZWE2ZTQxNDMxNzdkNTFlNjExMmVmZjBhMDdiZTRiYyIsInNlbGVjdGVkIjoiYzM5OGU5NmVlNTEyMDFmYzFlMGEzOTI5ZjIyN2JhNzA3ZWE2ZTQxNDMxNzdkNTFlNjExMmVmZjBhMDdiZTRiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTYxMzdjYzk3YWZiOTAwMGRjM2IzMTFjOWQ4YmUzN2M2ODU5YjZjMGIyZDk2ZjJlMzNjM2NjNzNjZTE1ZTI3ZiIsInNlbGVjdGVkIjoiNTYxMzdjYzk3YWZiOTAwMGRjM2IzMTFjOWQ4YmUzN2M2ODU5YjZjMGIyZDk2ZjJlMzNjM2NjNzNjZTE1ZTI3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyY2M0NGJmMTY4ZDcwOGU4ZDJiNGRiMTBmMTI2ZGI4YTkwNDQ4MmY4ODRhZDBmMDE3YzE5YTZmMDUyODg4ZmMyIiwic2VsZWN0ZWQiOiIyY2M0NGJmMTY4ZDcwOGU4ZDJiNGRiMTBmMTI2ZGI4YTkwNDQ4MmY4ODRhZDBmMDE3YzE5YTZmMDUyODg4ZmMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiODQyZDZmZjlmNTdjZDFjNzliNTRhODk2MmRkY2RiOTEyM2JkZWFkMWZkODlhMTAzYjBjYzU5YmJkY2JiMDg5NCIsInNlbGVjdGVkIjoiODQyZDZmZjlmNTdjZDFjNzliNTRhODk2MmRkY2RiOTEyM2JkZWFkMWZkODlhMTAzYjBjYzU5YmJkY2JiMDg5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlNzU2OWIzYjQyYTA3NGE5OTE5ODNlMzdhNzlhMzhhMmQ2MTlkZWExNDgxMzk0YzJjMTZjZTViOWIxZTZkNjg1Iiwic2VsZWN0ZWQiOiJlNzU2OWIzYjQyYTA3NGE5OTE5ODNlMzdhNzlhMzhhMmQ2MTlkZWExNDgxMzk0YzJjMTZjZTViOWIxZTZkNjg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjM0NGZiZjdmNDE2YTI2ZjZhMzg1NDEzNmFlYzFkMjk4ZGYwODQ4ZTNlYWI2ZGI2Njg0MjExYjNiYTI0ZDMwNzMiLCJzZWxlY3RlZCI6IjM0NGZiZjdmNDE2YTI2ZjZhMzg1NDEzNmFlYzFkMjk4ZGYwODQ4ZTNlYWI2ZGI2Njg0MjExYjNiYTI0ZDMwNzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjI2MDljNDQ2N2NmYzY3MTBkNjYwMGQ4OGQ3NzhmMWVhZTdjOTkwMTI4OWRkMmJjOWZlZjc0ZTYzMmUzYWIwMyIsInNlbGVjdGVkIjoiZjI2MDljNDQ2N2NmYzY3MTBkNjYwMGQ4OGQ3NzhmMWVhZTdjOTkwMTI4OWRkMmJjOWZlZjc0ZTYzMmUzYWIwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQ4MzkxMzU4OTY4Y2MxNGQ5MmJjYzA4ODdhYzA1YjFhZGYyYjYyOTQ4YWQwMTY0NzdjM2I2ZTAyMDNiNzkwNWEiLCJzZWxlY3RlZCI6ImQ4MzkxMzU4OTY4Y2MxNGQ5MmJjYzA4ODdhYzA1YjFhZGYyYjYyOTQ4YWQwMTY0NzdjM2I2ZTAyMDNiNzkwNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQwNGIyOWZkZTI4OWNkZDUzMzc2YmNmMWI3NzcxZTFiZGRjZDdiMzljYWJmOGQ4NTVkNDIxYTI5MGY1YmQ5NDYiLCJzZWxlY3RlZCI6IjQwNGIyOWZkZTI4OWNkZDUzMzc2YmNmMWI3NzcxZTFiZGRjZDdiMzljYWJmOGQ4NTVkNDIxYTI5MGY1YmQ5NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjQ1ODFkMTVhNzJjMDgwODgyYTFiMmE4Yzg0MjlhMTYyM2Y2OTIxMzk5OTgxNWQwMjRmY2E1NWI4OTAxZGRiMjUiLCJzZWxlY3RlZCI6IjQ1ODFkMTVhNzJjMDgwODgyYTFiMmE4Yzg0MjlhMTYyM2Y2OTIxMzk5OTgxNWQwMjRmY2E1NWI4OTAxZGRiMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQwMDY3ZGQ0Y2Q1MDMzMWFjNTc5YjQzYWYyYmM5ZjNlYmY4YzMxZDNlNDI0ZTQ1ODFjMWM3Njk3OTNmYzcwMjIiLCJzZWxlY3RlZCI6IjQwMDY3ZGQ0Y2Q1MDMzMWFjNTc5YjQzYWYyYmM5ZjNlYmY4YzMxZDNlNDI0ZTQ1ODFjMWM3Njk3OTNmYzcwMjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIzZjc1MjljZWMwYjdjYWViMGJjNGMwZTY3NTBmY2EwZGU3YWNjNzgxNzA2NzQxOTkyYTNkYWEzNWVkYWQ0N2Q0Iiwic2VsZWN0ZWQiOiIzZjc1MjljZWMwYjdjYWViMGJjNGMwZTY3NTBmY2EwZGU3YWNjNzgxNzA2NzQxOTkyYTNkYWEzNWVkYWQ0N2Q0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTQ5MjNhZjA1NWFjNTJkOThlNzFhOTViZTE2Y2RhZWRjNDUwYmVlYzdiN2NiN2Q3ODM4MjQ5NTkyZmQyNGZiIiwic2VsZWN0ZWQiOiJmOTQ5MjNhZjA1NWFjNTJkOThlNzFhOTViZTE2Y2RhZWRjNDUwYmVlYzdiN2NiN2Q3ODM4MjQ5NTkyZmQyNGZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ1OTFkOGZmZjhlOWJiNDBiNDAxNGE4NzI5ZDA5ZGI0NDU3NTViNTIxYWQ1ZDEzNzJkYTU2ODkwMDkwNDlmOTIiLCJzZWxlY3RlZCI6IjQ1OTFkOGZmZjhlOWJiNDBiNDAxNGE4NzI5ZDA5ZGI0NDU3NTViNTIxYWQ1ZDEzNzJkYTU2ODkwMDkwNDlmOTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUwNmU2N2YxYmU4MDJkMjg2M2E4NmUzOTUxNzcyMWY4NjdmOTMzZmQzYTlhZWE5MWY2MmZiZmIyY2M3NWM5MzYiLCJzZWxlY3RlZCI6ImUwNmU2N2YxYmU4MDJkMjg2M2E4NmUzOTUxNzcyMWY4NjdmOTMzZmQzYTlhZWE5MWY2MmZiZmIyY2M3NWM5MzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZWQ3OTY3NTRlZjAzODRkMjE1YjRlZDVjYzIyZmMzNzczNWVjYWU2ZDUwNDljN2I3ZWU5ZmExZDY3M2Q2MGRmZiIsInNlbGVjdGVkIjoiZWQ3OTY3NTRlZjAzODRkMjE1YjRlZDVjYzIyZmMzNzczNWVjYWU2ZDUwNDljN2I3ZWU5ZmExZDY3M2Q2MGRmZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiODAxZjIyNmNjYjE1MDFhNDZlNDhiM2Y1YTM3YWYyY2QyMTU3YTMxOWRkM2YyY2Y5MzZiMzg1OTcxMDVkYTJlNyIsInNlbGVjdGVkIjoiODAxZjIyNmNjYjE1MDFhNDZlNDhiM2Y1YTM3YWYyY2QyMTU3YTMxOWRkM2YyY2Y5MzZiMzg1OTcxMDVkYTJlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmZTE3NTNmN2VlZjY4NzQ2ODMzNDBiZjQ5MmEwOWYwNTc5ZTY3OTEzNWIzZmIxZDg0MjEyZDc0Y2NmZGI1NjNiIiwic2VsZWN0ZWQiOiJmZTE3NTNmN2VlZjY4NzQ2ODMzNDBiZjQ5MmEwOWYwNTc5ZTY3OTEzNWIzZmIxZDg0MjEyZDc0Y2NmZGI1NjNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImZmNGZhMTM4Mzc2MWNlOWY0MWYxYWIwZGY3MTE2NWQxNTM4NjdhZjY3YzU5Y2UxZTE3MWI1OTQ3OGIyNTk2NTEiLCJzZWxlY3RlZCI6ImZmNGZhMTM4Mzc2MWNlOWY0MWYxYWIwZGY3MTE2NWQxNTM4NjdhZjY3YzU5Y2UxZTE3MWI1OTQ3OGIyNTk2NTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmJjOTRkMmU4OGM5ODcyNTk1YWVjMWU1ODlmYTVmOTJhMDI4NWYzYTUzZjllNzQxYWRjMjBhNmQwZjg3OWMxOSIsInNlbGVjdGVkIjoiNmJjOTRkMmU4OGM5ODcyNTk1YWVjMWU1ODlmYTVmOTJhMDI4NWYzYTUzZjllNzQxYWRjMjBhNmQwZjg3OWMxOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUwMDk4NjBiYjAzYmNhMjNmNzMyZmFlZjg3ZmI5ODliYmI1YmY0OTZkZWMzNjYzMjZjMWZmNjEyMjg5NjA5NjUiLCJzZWxlY3RlZCI6ImUwMDk4NjBiYjAzYmNhMjNmNzMyZmFlZjg3ZmI5ODliYmI1YmY0OTZkZWMzNjYzMjZjMWZmNjEyMjg5NjA5NjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjEyN2MwOTkzZTllNDk3MjZiZGRjYjM4ZGRiZmFmMzdkYjk5ZWUwYzYzMDUxMmVhZDcwMDUyMjY0NzU3ZDZhMTEiLCJzZWxlY3RlZCI6IjEyN2MwOTkzZTllNDk3MjZiZGRjYjM4ZGRiZmFmMzdkYjk5ZWUwYzYzMDUxMmVhZDcwMDUyMjY0NzU3ZDZhMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU2M2IyMjQ1ZDI4Mzg5ODQ3MzI0MDgyN2RjY2M4YzNiNjA2YTE0OWQ4YzY3Yzc1NmE5YWViMTAyNGI0M2QwNGMiLCJzZWxlY3RlZCI6ImU2M2IyMjQ1ZDI4Mzg5ODQ3MzI0MDgyN2RjY2M4YzNiNjA2YTE0OWQ4YzY3Yzc1NmE5YWViMTAyNGI0M2QwNGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImVmMjQzMzZmMmU3OGY2MzM4NzI2YTI0ZmYwYjFkODJhMGY0OWZjYmUxMTAxYWE3OTZlNzY4ZWM4ZGMwNDRhNDIiLCJzZWxlY3RlZCI6ImVmMjQzMzZmMmU3OGY2MzM4NzI2YTI0ZmYwYjFkODJhMGY0OWZjYmUxMTAxYWE3OTZlNzY4ZWM4ZGMwNDRhNDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0NWM0YzYxNDJmYTIzZTg5ZjA5ZjE4MGM1MDlmMTM1ZGY1YTllOTgyZTliNTIwOTc3YmEzYmZmMDNjZTZmYjZlIiwic2VsZWN0ZWQiOiI0NWM0YzYxNDJmYTIzZTg5ZjA5ZjE4MGM1MDlmMTM1ZGY1YTllOTgyZTliNTIwOTc3YmEzYmZmMDNjZTZmYjZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2NzdjZmZmMzdlM2MzZjUwY2NkMTFkMGJiZTQ1Yzg2NmIwMDBjOGZhZDk5YjBiMjg2YzNlZWM3YjA0NTgyNTYwIiwic2VsZWN0ZWQiOiI2NzdjZmZmMzdlM2MzZjUwY2NkMTFkMGJiZTQ1Yzg2NmIwMDBjOGZhZDk5YjBiMjg2YzNlZWM3YjA0NTgyNTYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMTc5M2M2NTNmYjc2ZTUxMmQwMmViOGNkYjc2NGY5NGM5ZWFiNmZhNmZkZWVkZmI3YTJiMDhhODJlMzZhMzBmIiwic2VsZWN0ZWQiOiJhMTc5M2M2NTNmYjc2ZTUxMmQwMmViOGNkYjc2NGY5NGM5ZWFiNmZhNmZkZWVkZmI3YTJiMDhhODJlMzZhMzBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTU5ZDgyZDg0ODUxZGZmOThjOWQwM2UxYTQ3NTg3YTc5ZDFhY2RkYmMwZWNhZTIwY2YyNjJkYTU2NzQ1OWRmYSIsInNlbGVjdGVkIjoiOTU5ZDgyZDg0ODUxZGZmOThjOWQwM2UxYTQ3NTg3YTc5ZDFhY2RkYmMwZWNhZTIwY2YyNjJkYTU2NzQ1OWRmYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDBjZDk4ZTIxNzhjN2MzN2RkYTU3ZTM5MzE4MmM1NzIwNGQ3NjRhZTM3ZDk5ODBmNTA3NDZmYjNkZGIzNmM3YyIsInNlbGVjdGVkIjoiMDBjZDk4ZTIxNzhjN2MzN2RkYTU3ZTM5MzE4MmM1NzIwNGQ3NjRhZTM3ZDk5ODBmNTA3NDZmYjNkZGIzNmM3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmU5OTg0ZjAwYjE1ZGZjNzM3ZGQ4ZjQwYjdkMmI2YmUwYzg1Yzg1ZGNlZjkxODQ0NGQ1YzdlZGM2ZTk4MWE2YSIsInNlbGVjdGVkIjoiMmU5OTg0ZjAwYjE1ZGZjNzM3ZGQ4ZjQwYjdkMmI2YmUwYzg1Yzg1ZGNlZjkxODQ0NGQ1YzdlZGM2ZTk4MWE2YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjYzMzFiMGQwN2M0MGI5M2UwYjgwYjM5ZGFiMjQyZjUyMzkwNTkyYjE2NTE1ZWNiMzQ2MTg3NmM0MmY2Y2E2MTAiLCJzZWxlY3RlZCI6IjYzMzFiMGQwN2M0MGI5M2UwYjgwYjM5ZGFiMjQyZjUyMzkwNTkyYjE2NTE1ZWNiMzQ2MTg3NmM0MmY2Y2E2MTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2MGZiYzQyZjkzYTkxMDRlNzc1YjNjNjY4MjM2NzFmZTQyODNjY2M2MGM3NDYyYTI2MTllZTYyZGE3MjA1MmYwIiwic2VsZWN0ZWQiOiI2MGZiYzQyZjkzYTkxMDRlNzc1YjNjNjY4MjM2NzFmZTQyODNjY2M2MGM3NDYyYTI2MTllZTYyZGE3MjA1MmYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjNkZmUxNDNmYmNhOTgxNWEzMzg4NGFiZWM0NThiZDc1ZDRkNTA4ZDMwYWIwM2ViZjNjMzFlNmI2MmMzZmY1MjQiLCJzZWxlY3RlZCI6IjNkZmUxNDNmYmNhOTgxNWEzMzg4NGFiZWM0NThiZDc1ZDRkNTA4ZDMwYWIwM2ViZjNjMzFlNmI2MmMzZmY1MjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYmQxZGM2MzE2ZmE2YTJlOTcxMWYwYzZiOTc5NGFiODhhM2Q0NTQyOTE2ZGYyMjUwYTkzZWRhZmQ3MDAwYTI5Iiwic2VsZWN0ZWQiOiIzYmQxZGM2MzE2ZmE2YTJlOTcxMWYwYzZiOTc5NGFiODhhM2Q0NTQyOTE2ZGYyMjUwYTkzZWRhZmQ3MDAwYTI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyYzFiMjYxYmE3NDBmNDliMGFlMmE5NmRkZWY4MTk1NDQ1ZTQzOGJjYjRmNzg0Yjc0NTE5Yzc3ZWZhMTRhNDJkIiwic2VsZWN0ZWQiOiIyYzFiMjYxYmE3NDBmNDliMGFlMmE5NmRkZWY4MTk1NDQ1ZTQzOGJjYjRmNzg0Yjc0NTE5Yzc3ZWZhMTRhNDJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0OGNkOTAxMDkwZTg3NmY0ZjAxOTNhMDJlMzNhZTM2MTc3OTEzNDk1OGExY2MzMDY2OWZmYTIzNDNhMmYyNWI5Iiwic2VsZWN0ZWQiOiI0OGNkOTAxMDkwZTg3NmY0ZjAxOTNhMDJlMzNhZTM2MTc3OTEzNDk1OGExY2MzMDY2OWZmYTIzNDNhMmYyNWI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTkwMTRlMzlmY2QzMzkzMzk4OTcwZDMyMmM3NzNkN2JjZmZiZDNjOGUxZTNhODUwOGViNzQ4NmE1MzUxYmUzYyIsInNlbGVjdGVkIjoiZTkwMTRlMzlmY2QzMzkzMzk4OTcwZDMyMmM3NzNkN2JjZmZiZDNjOGUxZTNhODUwOGViNzQ4NmE1MzUxYmUzYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTg4MDQ4OTY5NTQ1NTZkZGQyYmRlYTRmMjVkZGMyYmJlMjUwYTQ1NjIwNDY0NWVlNTc3MWViZjg3NDBlYWFkYiIsInNlbGVjdGVkIjoiOTg4MDQ4OTY5NTQ1NTZkZGQyYmRlYTRmMjVkZGMyYmJlMjUwYTQ1NjIwNDY0NWVlNTc3MWViZjg3NDBlYWFkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYWRjY2JjZWNiZmM2OTA1ZTA4MzA5M2I3MDQ0OGJiNzM4YzAwMTIwZWU4ZDQ2YjdiYmE4M2NhOTM1ZjIwMzIyIiwic2VsZWN0ZWQiOiIxYWRjY2JjZWNiZmM2OTA1ZTA4MzA5M2I3MDQ0OGJiNzM4YzAwMTIwZWU4ZDQ2YjdiYmE4M2NhOTM1ZjIwMzIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMGVkMGIzNWFkMDg1M2VmNWVmNTcyNGNiYmZlZTU3YTE2MWJmM2FkYjA0MWFhYjBhZDQ4YWEyZjNmODQ2NWM4OSIsInNlbGVjdGVkIjoiMGVkMGIzNWFkMDg1M2VmNWVmNTcyNGNiYmZlZTU3YTE2MWJmM2FkYjA0MWFhYjBhZDQ4YWEyZjNmODQ2NWM4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2ODlmODE3MDc2Mjc3MTcwNzUwYzM4ZGE2NTNhM2ViYzIyOWZhYzIyYzM4ODNhYzhiMGM4OGU5MGNmMGFhZDMzIiwic2VsZWN0ZWQiOiI2ODlmODE3MDc2Mjc3MTcwNzUwYzM4ZGE2NTNhM2ViYzIyOWZhYzIyYzM4ODNhYzhiMGM4OGU5MGNmMGFhZDMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5NDQ0ZWYwZjg1OTEwNDE0ZDUyZGQ3YTdjMGI2ZjhiMzU2ZDJhNDM1MWFkM2IwNjk4MmE5YjhlNTVlMDQ1ZGZmIiwic2VsZWN0ZWQiOiI5NDQ0ZWYwZjg1OTEwNDE0ZDUyZGQ3YTdjMGI2ZjhiMzU2ZDJhNDM1MWFkM2IwNjk4MmE5YjhlNTVlMDQ1ZGZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImM3ODUyMzBlOWM2OTliNWU3Yjk5MzM5Mjk5YWI0YmQ3MWNhZjA4ZmNmYWMzYjViNTc1ZjM0ZWVkN2UyNDA5MzciLCJzZWxlY3RlZCI6ImM3ODUyMzBlOWM2OTliNWU3Yjk5MzM5Mjk5YWI0YmQ3MWNhZjA4ZmNmYWMzYjViNTc1ZjM0ZWVkN2UyNDA5MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMGExM2FiMzNjMjZkZmM0OWNiYjM5NGRlMjhiNmZjYjI3YzEzNGVjYTRlZWI1YjA3NjQ5NmU1YjZjNmY4NzIzIiwic2VsZWN0ZWQiOiIyMGExM2FiMzNjMjZkZmM0OWNiYjM5NGRlMjhiNmZjYjI3YzEzNGVjYTRlZWI1YjA3NjQ5NmU1YjZjNmY4NzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjcwODk3YTU0Mjg3MzQ3ZWJhYjc2NGZmOWVlOWY5MjFjMzU3NzU5YjgwZTBmOWJjNDlmZTQyYTM5NjQ5NjIzMCIsInNlbGVjdGVkIjoiMjcwODk3YTU0Mjg3MzQ3ZWJhYjc2NGZmOWVlOWY5MjFjMzU3NzU5YjgwZTBmOWJjNDlmZTQyYTM5NjQ5NjIzMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5ZTMzODc5NGNlNmY3OWI0NzA3ZTI4YzdmMjA2ZmEwY2E4MWI5ZTk3OTY2N2RiNGE1NWEzMDIzZDRlOWUyZWY1Iiwic2VsZWN0ZWQiOiI5ZTMzODc5NGNlNmY3OWI0NzA3ZTI4YzdmMjA2ZmEwY2E4MWI5ZTk3OTY2N2RiNGE1NWEzMDIzZDRlOWUyZWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjQ4YzI2NjkxY2I2YzNmZWJhZjk1OThlZDBmMWNlNGNkMDIyNWQyZDMxMWNiMDI1Mjg1MjIwOGE2MjZmZTY1YiIsInNlbGVjdGVkIjoiNjQ4YzI2NjkxY2I2YzNmZWJhZjk1OThlZDBmMWNlNGNkMDIyNWQyZDMxMWNiMDI1Mjg1MjIwOGE2MjZmZTY1YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMTViYzQ0YmZlZGRkN2VlNmIyYzE1MzM0MTM1NDE3ZTZiODBjNGNmNDFlNzAxYjU0OTlkZTYzNDJkYTM2NDVmIiwic2VsZWN0ZWQiOiJkMTViYzQ0YmZlZGRkN2VlNmIyYzE1MzM0MTM1NDE3ZTZiODBjNGNmNDFlNzAxYjU0OTlkZTYzNDJkYTM2NDVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjYyZmU4MTM1M2YwYjFhOWFmODk3ZmNjNTk5YWE2MGI4YzlmNWU0ZGQ3ODljY2QxNTQyYmMyNjUxZDQzZDdmYTUiLCJzZWxlY3RlZCI6IjYyZmU4MTM1M2YwYjFhOWFmODk3ZmNjNTk5YWE2MGI4YzlmNWU0ZGQ3ODljY2QxNTQyYmMyNjUxZDQzZDdmYTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTUzNGU2Mjc5ZDdiOTk1OGRhMDRjMWI0MTVhYjgzMWY5MTFkMTkwOGU5NGNiODVjZGY1ZjU0OGNkMDE2NWNlZSIsInNlbGVjdGVkIjoiNTUzNGU2Mjc5ZDdiOTk1OGRhMDRjMWI0MTVhYjgzMWY5MTFkMTkwOGU5NGNiODVjZGY1ZjU0OGNkMDE2NWNlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGE2ZjBkZGU5OWMxNWYxMmI3NGY5MTY4MTNiNTAwMWFkMTJkOTBlZDRiZDEzODQ0NDlkNTI3ZmU4YWQxZmQ3OCIsInNlbGVjdGVkIjoiMGE2ZjBkZGU5OWMxNWYxMmI3NGY5MTY4MTNiNTAwMWFkMTJkOTBlZDRiZDEzODQ0NDlkNTI3ZmU4YWQxZmQ3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2OGFkODc4Y2U0ODM3MjM3MzdiNmE1YmExYTVkMjgyMzE2ZDUwMjE4MTc4ZDI2OGZiNDM0MTkwNWNjMjg4NDQwIiwic2VsZWN0ZWQiOiI2OGFkODc4Y2U0ODM3MjM3MzdiNmE1YmExYTVkMjgyMzE2ZDUwMjE4MTc4ZDI2OGZiNDM0MTkwNWNjMjg4NDQwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzdlMWM3NTYyOWY3MTRjMDFlNjJmYjE0MWQzNjZmOTVjMjQyODJkY2YwMDlmN2ZmYTczOWI3ZGI1ZDIwMjY4ZiIsInNlbGVjdGVkIjoiMzdlMWM3NTYyOWY3MTRjMDFlNjJmYjE0MWQzNjZmOTVjMjQyODJkY2YwMDlmN2ZmYTczOWI3ZGI1ZDIwMjY4ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzZmYWM4YmU3N2UyYWRmMTdjNDlmMDJjZDcxNTM2ZjBhODZhOTdkYzE3ZWZmYjE4ODMxYTk2NDZlMWJjMzQwZSIsInNlbGVjdGVkIjoiMzZmYWM4YmU3N2UyYWRmMTdjNDlmMDJjZDcxNTM2ZjBhODZhOTdkYzE3ZWZmYjE4ODMxYTk2NDZlMWJjMzQwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTc1MTE5YTY3OGY5YmU2MjQwYzgyMTAxNjBhODEyOGRhN2M2M2MzMzA1YWZjNTQ5YzliN2Y2NmViMGFmMjA5OSIsInNlbGVjdGVkIjoiOTc1MTE5YTY3OGY5YmU2MjQwYzgyMTAxNjBhODEyOGRhN2M2M2MzMzA1YWZjNTQ5YzliN2Y2NmViMGFmMjA5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjQwN2E3N2U3ZmJlN2M5YzNmYzNiNjkwZTQ2MjE0OTAwMzY5ZGI2ZmNlMDk2ZDRjNDAyYmEyYzFhOTA3ZWJhYSIsInNlbGVjdGVkIjoiZjQwN2E3N2U3ZmJlN2M5YzNmYzNiNjkwZTQ2MjE0OTAwMzY5ZGI2ZmNlMDk2ZDRjNDAyYmEyYzFhOTA3ZWJhYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYTk1MzkxZjBiZGJlYjNlZTY2OTQ4MmRmYmYxYjY4OTdiY2NlZTU2ZGFiNzdiYzExNjU0YzlmN2JmMTU1OWJlOSIsInNlbGVjdGVkIjoiYTk1MzkxZjBiZGJlYjNlZTY2OTQ4MmRmYmYxYjY4OTdiY2NlZTU2ZGFiNzdiYzExNjU0YzlmN2JmMTU1OWJlOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NjJkYjYzZjE0MjVkZmE1OTE4OGM0MTQ1YjhhZDI3N2E4MDY4ODQzMGYyY2NlY2UxYjU5OTYzMjFkOWZhZWFkIiwic2VsZWN0ZWQiOiI1NjJkYjYzZjE0MjVkZmE1OTE4OGM0MTQ1YjhhZDI3N2E4MDY4ODQzMGYyY2NlY2UxYjU5OTYzMjFkOWZhZWFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsInNlbGVjdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjYyZmU4MTM1M2YwYjFhOWFmODk3ZmNjNTk5YWE2MGI4YzlmNWU0ZGQ3ODljY2QxNTQyYmMyNjUxZDQzZDdmYTUiLCJzZWxlY3RlZCI6IjYyZmU4MTM1M2YwYjFhOWFmODk3ZmNjNTk5YWE2MGI4YzlmNWU0ZGQ3ODljY2QxNTQyYmMyNjUxZDQzZDdmYTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyYWJlNGMyN2NiNzQ4YzYzZjUxYjQ1YWMzYzZhMDI1MGQ0MWQwNjc0OGYyZjhkZDBkYTc5MmFiNzVlOGNjM2NiIiwic2VsZWN0ZWQiOiIyYWJlNGMyN2NiNzQ4YzYzZjUxYjQ1YWMzYzZhMDI1MGQ0MWQwNjc0OGYyZjhkZDBkYTc5MmFiNzVlOGNjM2NiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjBhNmYwZGRlOTljMTVmMTJiNzRmOTE2ODEzYjUwMDFhZDEyZDkwZWQ0YmQxMzg0NDQ5ZDUyN2ZlOGFkMWZkNzgiLCJzZWxlY3RlZCI6IjBhNmYwZGRlOTljMTVmMTJiNzRmOTE2ODEzYjUwMDFhZDEyZDkwZWQ0YmQxMzg0NDQ5ZDUyN2ZlOGFkMWZkNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlZjA2MjE2YzM1MTRmNzU3ZDg2Yzg1OGE2MjYxMDVmNmM3MzE2ZGQ3ZDk1MDdmZWJjMDYxZWM0YWE0ZWVlZTc4Iiwic2VsZWN0ZWQiOiJlZjA2MjE2YzM1MTRmNzU3ZDg2Yzg1OGE2MjYxMDVmNmM3MzE2ZGQ3ZDk1MDdmZWJjMDYxZWM0YWE0ZWVlZTc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTdlYWRhNzg3ODEzMTY2NTVlOTg1Yzk1MjBkMzVjNmNlYzY0MTBhMDk2NDg0OWY2NGY0NjFlMTZmMzZiYTkzNCIsInNlbGVjdGVkIjoiMTdlYWRhNzg3ODEzMTY2NTVlOTg1Yzk1MjBkMzVjNmNlYzY0MTBhMDk2NDg0OWY2NGY0NjFlMTZmMzZiYTkzNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDkwNjlmNjc3Y2ZiZWNiMmM2MjQzMDRmYjEwY2NmNzhiM2JlOWUyNGE0MmIwNTAyNWEzODA3ODBmMWYyY2YyYSIsInNlbGVjdGVkIjoiZDkwNjlmNjc3Y2ZiZWNiMmM2MjQzMDRmYjEwY2NmNzhiM2JlOWUyNGE0MmIwNTAyNWEzODA3ODBmMWYyY2YyYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZmU5YjVmMGM0MjY1YjBjZjlkZjAzYzY0NzIwOTJkZjkxYjk4NTA1YTIyY2Y2NWI0MGFmNDE0MTM4Zjc1ODEwNCIsInNlbGVjdGVkIjoiZmU5YjVmMGM0MjY1YjBjZjlkZjAzYzY0NzIwOTJkZjkxYjk4NTA1YTIyY2Y2NWI0MGFmNDE0MTM4Zjc1ODEwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTI2ODIxNTY5OGY1MmNlY2IzZDZiOGI0ODU1MjllNmE2ZjZiNDNlOWEwZTg0YzIzMjdjYTJhYWUzNzNkMDEwNiIsInNlbGVjdGVkIjoiMTI2ODIxNTY5OGY1MmNlY2IzZDZiOGI0ODU1MjllNmE2ZjZiNDNlOWEwZTg0YzIzMjdjYTJhYWUzNzNkMDEwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTQ5YzFhZjE2NzgxMjdkZTdkNDJlZDQ5OTdkNjliYmNhNzlhZjA4ZGNiNGE5NWFmNDliNWNiMzRjNDY0NjVhZiIsInNlbGVjdGVkIjoiZTQ5YzFhZjE2NzgxMjdkZTdkNDJlZDQ5OTdkNjliYmNhNzlhZjA4ZGNiNGE5NWFmNDliNWNiMzRjNDY0NjVhZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjgwMzlhZmNmMzcwNDgwNmM4YWE0M2VhMGJlNTkxNzMyMTQ5ODM0ZGJlYzBkMmMyNWZhYzdkZDUxYmNmYTBkY2EiLCJzZWxlY3RlZCI6IjgwMzlhZmNmMzcwNDgwNmM4YWE0M2VhMGJlNTkxNzMyMTQ5ODM0ZGJlYzBkMmMyNWZhYzdkZDUxYmNmYTBkY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzYxOWYwNDY0MDE0NmE4NTUxYmI3NDk5N2U0N2QxNzdhZDljMzNiODU5ODgxMWNiY2NhMjYxMTYyOTllN2Y4MSIsInNlbGVjdGVkIjoiMzYxOWYwNDY0MDE0NmE4NTUxYmI3NDk5N2U0N2QxNzdhZDljMzNiODU5ODgxMWNiY2NhMjYxMTYyOTllN2Y4MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMjBkMGRlZjcxZjVmZWVhZDFmYmZiYzI0MjdmOTIzZDZlNmVlMGRjNDJhODViNGFjMTExNGI4MDQ5YTA3MmNhMiIsInNlbGVjdGVkIjoiMjBkMGRlZjcxZjVmZWVhZDFmYmZiYzI0MjdmOTIzZDZlNmVlMGRjNDJhODViNGFjMTExNGI4MDQ5YTA3MmNhMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMGZkYmQ4ODdlNTRlYjI5N2ZjODQ3ZWY4NmMwMjhmNDc0ZTdiYmYxMjE3NjY3NjdjODcyNGQ5OGZjNmNkZmZiIiwic2VsZWN0ZWQiOiJkMGZkYmQ4ODdlNTRlYjI5N2ZjODQ3ZWY4NmMwMjhmNDc0ZTdiYmYxMjE3NjY3NjdjODcyNGQ5OGZjNmNkZmZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImVlNDU3MmZlMjE5ODRkNjI4OWU2OThjYTYwNDQ3Y2JkOGIxNGJkNDRlNDZlMWY3Zjk0ODMxMmRmMGVkNmEyMjIiLCJzZWxlY3RlZCI6ImVlNDU3MmZlMjE5ODRkNjI4OWU2OThjYTYwNDQ3Y2JkOGIxNGJkNDRlNDZlMWY3Zjk0ODMxMmRmMGVkNmEyMjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MWQ0NzE1YWFjMzIzZmNjMmNkZTU0ZjgyNDIxY2YyY2Y5MzJiOGI5YjRiZjExMTRhYjAyZDUyZjViNzE2ODdjIiwic2VsZWN0ZWQiOiI3MWQ0NzE1YWFjMzIzZmNjMmNkZTU0ZjgyNDIxY2YyY2Y5MzJiOGI5YjRiZjExMTRhYjAyZDUyZjViNzE2ODdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijk1ZDQyZjU5MzgxYWY3OWEwNWE1ZmI5OWY3ZTc3MzBmNGQ3ZTQ4NWI3OWY5YTFhOWM3MWEyZDAyMGY5ZmNiNWEiLCJzZWxlY3RlZCI6Ijk1ZDQyZjU5MzgxYWY3OWEwNWE1ZmI5OWY3ZTc3MzBmNGQ3ZTQ4NWI3OWY5YTFhOWM3MWEyZDAyMGY5ZmNiNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODA1NDFhMDI5MzU0NjQzMDMwNzViZmEzZWRiZmJlYTU0ZTgxMjA2ZTMyMWI5MjUyNGJkYTMyMGVhNzQ1OTNmZSIsInNlbGVjdGVkIjoiODA1NDFhMDI5MzU0NjQzMDMwNzViZmEzZWRiZmJlYTU0ZTgxMjA2ZTMyMWI5MjUyNGJkYTMyMGVhNzQ1OTNmZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YjhhMjM3N2JhOWI5ZDA1ZGQxZWFlODZkZGFjODY5MmI2ZTNiMWFkNWMwNDU5NWJjYTQ1MTUwNTUwNjIzMWE1Iiwic2VsZWN0ZWQiOiI1YjhhMjM3N2JhOWI5ZDA1ZGQxZWFlODZkZGFjODY5MmI2ZTNiMWFkNWMwNDU5NWJjYTQ1MTUwNTUwNjIzMWE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTIyZTExMWRjM2I4ZDBlOGFjZTJiYmM2ZjBiNzYzZmRlNGVkYWVkODZmOTNlMjA4NTUyYjliN2Y1MDNlN2Q0YyIsInNlbGVjdGVkIjoiZTIyZTExMWRjM2I4ZDBlOGFjZTJiYmM2ZjBiNzYzZmRlNGVkYWVkODZmOTNlMjA4NTUyYjliN2Y1MDNlN2Q0YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwZjEyYmM5ZTUxNjU2M2MwNzQ0OTdjODlkZmJmZGQ1N2JmMWJkMTg5ZWIwMTI4Njc4NDZkZjU3ZjA3YjViZjUyIiwic2VsZWN0ZWQiOiIwZjEyYmM5ZTUxNjU2M2MwNzQ0OTdjODlkZmJmZGQ1N2JmMWJkMTg5ZWIwMTI4Njc4NDZkZjU3ZjA3YjViZjUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZjExZjc1N2Q5OGEyOTUwODVkYTg3YTMxNWQwM2VkZjVmNmYyYzRhYTFkZmRkYTlmODcyOWRmZDg0NDY1MjAwIiwic2VsZWN0ZWQiOiI4ZjExZjc1N2Q5OGEyOTUwODVkYTg3YTMxNWQwM2VkZjVmNmYyYzRhYTFkZmRkYTlmODcyOWRmZDg0NDY1MjAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsInNlbGVjdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0MTJkODVlODE2ODFjM2VmYmJkNjA0MTMzYzI2NWM4YmJkODczYzYyOWFlMWU5Y2NhOTgyM2ZkZDBiZDk2MTY0Iiwic2VsZWN0ZWQiOiI0MTJkODVlODE2ODFjM2VmYmJkNjA0MTMzYzI2NWM4YmJkODczYzYyOWFlMWU5Y2NhOTgyM2ZkZDBiZDk2MTY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImM2Y2NiZTJiYjMwOTkyZmVhZTVhNTk3ZDY5MmZjZDBjYTQ4NTMxMWEzZDEyYTM4MTk4MmY5YjBiMzIzYjYyYjIiLCJzZWxlY3RlZCI6ImM2Y2NiZTJiYjMwOTkyZmVhZTVhNTk3ZDY5MmZjZDBjYTQ4NTMxMWEzZDEyYTM4MTk4MmY5YjBiMzIzYjYyYjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NDIwYmNmODg4NmViYzQ1ZGE1YmQzZjg1ZTg2ZjE1YWFiN2VhODk1MWQ3NTNmNTlhNDAzYjc5MjEzODgzNjIwIiwic2VsZWN0ZWQiOiI0NDIwYmNmODg4NmViYzQ1ZGE1YmQzZjg1ZTg2ZjE1YWFiN2VhODk1MWQ3NTNmNTlhNDAzYjc5MjEzODgzNjIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjJjNmFkYmNmNjRjYzljYzE4ODljZDgwOGQwMmZkYjk5YTY5NDg5MWJkYTdkOWJhZTQzMGEwZjBjZWZjODdlZiIsInNlbGVjdGVkIjoiNjJjNmFkYmNmNjRjYzljYzE4ODljZDgwOGQwMmZkYjk5YTY5NDg5MWJkYTdkOWJhZTQzMGEwZjBjZWZjODdlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjOWUxMWQ1NWY1MTMxMjUxYjQzNDdjMjdmN2VlOGQ1ZGY3NzEyZDE5ZjllYTJkN2MyZTRiYTFhMmZkNzMxYzQyIiwic2VsZWN0ZWQiOiJjOWUxMWQ1NWY1MTMxMjUxYjQzNDdjMjdmN2VlOGQ1ZGY3NzEyZDE5ZjllYTJkN2MyZTRiYTFhMmZkNzMxYzQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlMjI5ZWU1ZDk3ZjhjZWFiNjg4NDEwMDViMDc1MDk4OGU1ZDBmOGI0NWNjY2NiZjI5ZjVmM2U3MmJmNTkzOTFkIiwic2VsZWN0ZWQiOiJlMjI5ZWU1ZDk3ZjhjZWFiNjg4NDEwMDViMDc1MDk4OGU1ZDBmOGI0NWNjY2NiZjI5ZjVmM2U3MmJmNTkzOTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1MGRmODIxYmFhZjU2YTQzNjg3MjEzMGY4ZmRhZTM4ZTVhOGU5NjViYWU4N2FmNDRkYmU4NGIzNjQ1Njc0OTg1Iiwic2VsZWN0ZWQiOiI1MGRmODIxYmFhZjU2YTQzNjg3MjEzMGY4ZmRhZTM4ZTVhOGU5NjViYWU4N2FmNDRkYmU4NGIzNjQ1Njc0OTg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImY1OGJhMTM4ZDBiNTcwNTg3NTVmNjQ3ZTgzZWNhZWZkYTgzOGExMmYzOTYzOTUyY2ZkMThiYjYxNDViMzMyZmMiLCJzZWxlY3RlZCI6ImY1OGJhMTM4ZDBiNTcwNTg3NTVmNjQ3ZTgzZWNhZWZkYTgzOGExMmYzOTYzOTUyY2ZkMThiYjYxNDViMzMyZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsInNlbGVjdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkYWQzMmY0Zjg3ODA1NTc4NWQ5ZjhmMTQ3ZDk3NzFjY2Q4NWEyMDM1MTU0MGM4MTBkMzk1MDFkZGY4NjcwYzJhIiwic2VsZWN0ZWQiOiJkYWQzMmY0Zjg3ODA1NTc4NWQ5ZjhmMTQ3ZDk3NzFjY2Q4NWEyMDM1MTU0MGM4MTBkMzk1MDFkZGY4NjcwYzJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQxYzFhNDVhOWExMDgxMThhNTExMGRlZTQ3NTA2NzJhYmMyZTllZGUxNTk4NzZlODQwODVkYTM0NjcxYzc0OGMiLCJzZWxlY3RlZCI6IjQxYzFhNDVhOWExMDgxMThhNTExMGRlZTQ3NTA2NzJhYmMyZTllZGUxNTk4NzZlODQwODVkYTM0NjcxYzc0OGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
