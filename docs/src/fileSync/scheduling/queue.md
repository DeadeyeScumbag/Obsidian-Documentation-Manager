---
fileName: "[queue.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/scheduling/queue.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJpbml0aWFsaXplXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzM5OGU5NmVlNTEyMDFmYzFlMGEzOTI5ZjIyN2JhNzA3ZWE2ZTQxNDMxNzdkNTFlNjExMmVmZjBhMDdiZTRiYyIsInNlbGVjdGVkIjoiYzM5OGU5NmVlNTEyMDFmYzFlMGEzOTI5ZjIyN2JhNzA3ZWE2ZTQxNDMxNzdkNTFlNjExMmVmZjBhMDdiZTRiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTYxMzdjYzk3YWZiOTAwMGRjM2IzMTFjOWQ4YmUzN2M2ODU5YjZjMGIyZDk2ZjJlMzNjM2NjNzNjZTE1ZTI3ZiIsInNlbGVjdGVkIjoiNTYxMzdjYzk3YWZiOTAwMGRjM2IzMTFjOWQ4YmUzN2M2ODU5YjZjMGIyZDk2ZjJlMzNjM2NjNzNjZTE1ZTI3ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NDJkNmZmOWY1N2NkMWM3OWI1NGE4OTYyZGRjZGI5MTIzYmRlYWQxZmQ4OWExMDNiMGNjNTliYmRjYmIwODk0Iiwic2VsZWN0ZWQiOiI4NDJkNmZmOWY1N2NkMWM3OWI1NGE4OTYyZGRjZGI5MTIzYmRlYWQxZmQ4OWExMDNiMGNjNTliYmRjYmIwODk0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImU3NTY5YjNiNDJhMDc0YTk5MTk4M2UzN2E3OWEzOGEyZDYxOWRlYTE0ODEzOTRjMmMxNmNlNWI5YjFlNmQ2ODUiLCJzZWxlY3RlZCI6ImU3NTY5YjNiNDJhMDc0YTk5MTk4M2UzN2E3OWEzOGEyZDYxOWRlYTE0ODEzOTRjMmMxNmNlNWI5YjFlNmQ2ODUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzQ0ZmJmN2Y0MTZhMjZmNmEzODU0MTM2YWVjMWQyOThkZjA4NDhlM2VhYjZkYjY2ODQyMTFiM2JhMjRkMzA3MyIsInNlbGVjdGVkIjoiMzQ0ZmJmN2Y0MTZhMjZmNmEzODU0MTM2YWVjMWQyOThkZjA4NDhlM2VhYjZkYjY2ODQyMTFiM2JhMjRkMzA3MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmMjYwOWM0NDY3Y2ZjNjcxMGQ2NjAwZDg4ZDc3OGYxZWFlN2M5OTAxMjg5ZGQyYmM5ZmVmNzRlNjMyZTNhYjAzIiwic2VsZWN0ZWQiOiJmMjYwOWM0NDY3Y2ZjNjcxMGQ2NjAwZDg4ZDc3OGYxZWFlN2M5OTAxMjg5ZGQyYmM5ZmVmNzRlNjMyZTNhYjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZDgzOTEzNTg5NjhjYzE0ZDkyYmNjMDg4N2FjMDViMWFkZjJiNjI5NDhhZDAxNjQ3N2MzYjZlMDIwM2I3OTA1YSIsInNlbGVjdGVkIjoiZDgzOTEzNTg5NjhjYzE0ZDkyYmNjMDg4N2FjMDViMWFkZjJiNjI5NDhhZDAxNjQ3N2MzYjZlMDIwM2I3OTA1YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDA0YjI5ZmRlMjg5Y2RkNTMzNzZiY2YxYjc3NzFlMWJkZGNkN2IzOWNhYmY4ZDg1NWQ0MjFhMjkwZjViZDk0NiIsInNlbGVjdGVkIjoiNDA0YjI5ZmRlMjg5Y2RkNTMzNzZiY2YxYjc3NzFlMWJkZGNkN2IzOWNhYmY4ZDg1NWQ0MjFhMjkwZjViZDk0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDAwNjdkZDRjZDUwMzMxYWM1NzliNDNhZjJiYzlmM2ViZjhjMzFkM2U0MjRlNDU4MWMxYzc2OTc5M2ZjNzAyMiIsInNlbGVjdGVkIjoiNDAwNjdkZDRjZDUwMzMxYWM1NzliNDNhZjJiYzlmM2ViZjhjMzFkM2U0MjRlNDU4MWMxYzc2OTc5M2ZjNzAyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV2ZW50Um91dGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjNmNzUyOWNlYzBiN2NhZWIwYmM0YzBlNjc1MGZjYTBkZTdhY2M3ODE3MDY3NDE5OTJhM2RhYTM1ZWRhZDQ3ZDQiLCJzZWxlY3RlZCI6IjNmNzUyOWNlYzBiN2NhZWIwYmM0YzBlNjc1MGZjYTBkZTdhY2M3ODE3MDY3NDE5OTJhM2RhYTM1ZWRhZDQ3ZDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXZlbnRSb3V0ZXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5NDkyM2FmMDU1YWM1MmQ5OGU3MWE5NWJlMTZjZGFlZGM0NTBiZWVjN2I3Y2I3ZDc4MzgyNDk1OTJmZDI0ZmIiLCJzZWxlY3RlZCI6ImY5NDkyM2FmMDU1YWM1MmQ5OGU3MWE5NWJlMTZjZGFlZGM0NTBiZWVjN2I3Y2I3ZDc4MzgyNDk1OTJmZDI0ZmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJldmVudFJvdXRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDU5MWQ4ZmZmOGU5YmI0MGI0MDE0YTg3MjlkMDlkYjQ0NTc1NWI1MjFhZDVkMTM3MmRhNTY4OTAwOTA0OWY5MiIsInNlbGVjdGVkIjoiNDU5MWQ4ZmZmOGU5YmI0MGI0MDE0YTg3MjlkMDlkYjQ0NTc1NWI1MjFhZDVkMTM3MmRhNTY4OTAwOTA0OWY5MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTA2ZTY3ZjFiZTgwMmQyODYzYTg2ZTM5NTE3NzIxZjg2N2Y5MzNmZDNhOWFlYTkxZjYyZmJmYjJjYzc1YzkzNiIsInNlbGVjdGVkIjoiZTA2ZTY3ZjFiZTgwMmQyODYzYTg2ZTM5NTE3NzIxZjg2N2Y5MzNmZDNhOWFlYTkxZjYyZmJmYjJjYzc1YzkzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlZDc5Njc1NGVmMDM4NGQyMTViNGVkNWNjMjJmYzM3NzM1ZWNhZTZkNTA0OWM3YjdlZTlmYTFkNjczZDYwZGZmIiwic2VsZWN0ZWQiOiJlZDc5Njc1NGVmMDM4NGQyMTViNGVkNWNjMjJmYzM3NzM1ZWNhZTZkNTA0OWM3YjdlZTlmYTFkNjczZDYwZGZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjgwMWYyMjZjY2IxNTAxYTQ2ZTQ4YjNmNWEzN2FmMmNkMjE1N2EzMTlkZDNmMmNmOTM2YjM4NTk3MTA1ZGEyZTciLCJzZWxlY3RlZCI6IjgwMWYyMjZjY2IxNTAxYTQ2ZTQ4YjNmNWEzN2FmMmNkMjE1N2EzMTlkZDNmMmNmOTM2YjM4NTk3MTA1ZGEyZTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmUxNzUzZjdlZWY2ODc0NjgzMzQwYmY0OTJhMDlmMDU3OWU2NzkxMzViM2ZiMWQ4NDIxMmQ3NGNjZmRiNTYzYiIsInNlbGVjdGVkIjoiZmUxNzUzZjdlZWY2ODc0NjgzMzQwYmY0OTJhMDlmMDU3OWU2NzkxMzViM2ZiMWQ4NDIxMmQ3NGNjZmRiNTYzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlV2F0Y2hlZEZpbGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZVdhdGNoZWRGaWxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZjRmYTEzODM3NjFjZTlmNDFmMWFiMGRmNzExNjVkMTUzODY3YWY2N2M1OWNlMWUxNzFiNTk0NzhiMjU5NjUxIiwic2VsZWN0ZWQiOiJmZjRmYTEzODM3NjFjZTlmNDFmMWFiMGRmNzExNjVkMTUzODY3YWY2N2M1OWNlMWUxNzFiNTk0NzhiMjU5NjUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVXYXRjaGVkRmlsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjZiYzk0ZDJlODhjOTg3MjU5NWFlYzFlNTg5ZmE1ZjkyYTAyODVmM2E1M2Y5ZTc0MWFkYzIwYTZkMGY4NzljMTkiLCJzZWxlY3RlZCI6IjZiYzk0ZDJlODhjOTg3MjU5NWFlYzFlNTg5ZmE1ZjkyYTAyODVmM2E1M2Y5ZTc0MWFkYzIwYTZkMGY4NzljMTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlMDA5ODYwYmIwM2JjYTIzZjczMmZhZWY4N2ZiOTg5YmJiNWJmNDk2ZGVjMzY2MzI2YzFmZjYxMjI4OTYwOTY1Iiwic2VsZWN0ZWQiOiJlMDA5ODYwYmIwM2JjYTIzZjczMmZhZWY4N2ZiOTg5YmJiNWJmNDk2ZGVjMzY2MzI2YzFmZjYxMjI4OTYwOTY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMjdjMDk5M2U5ZTQ5NzI2YmRkY2IzOGRkYmZhZjM3ZGI5OWVlMGM2MzA1MTJlYWQ3MDA1MjI2NDc1N2Q2YTExIiwic2VsZWN0ZWQiOiIxMjdjMDk5M2U5ZTQ5NzI2YmRkY2IzOGRkYmZhZjM3ZGI5OWVlMGM2MzA1MTJlYWQ3MDA1MjI2NDc1N2Q2YTExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlZjI0MzM2ZjJlNzhmNjMzODcyNmEyNGZmMGIxZDgyYTBmNDlmY2JlMTEwMWFhNzk2ZTc2OGVjOGRjMDQ0YTQyIiwic2VsZWN0ZWQiOiJlZjI0MzM2ZjJlNzhmNjMzODcyNmEyNGZmMGIxZDgyYTBmNDlmY2JlMTEwMWFhNzk2ZTc2OGVjOGRjMDQ0YTQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlRXZlbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDVjNGM2MTQyZmEyM2U4OWYwOWYxODBjNTA5ZjEzNWRmNWE5ZTk4MmU5YjUyMDk3N2JhM2JmZjAzY2U2ZmI2ZSIsInNlbGVjdGVkIjoiNDVjNGM2MTQyZmEyM2U4OWYwOWYxODBjNTA5ZjEzNWRmNWE5ZTk4MmU5YjUyMDk3N2JhM2JmZjAzY2U2ZmI2ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVFdmVudFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjc3Y2ZmZjM3ZTNjM2Y1MGNjZDExZDBiYmU0NWM4NjZiMDAwYzhmYWQ5OWIwYjI4NmMzZWVjN2IwNDU4MjU2MCIsInNlbGVjdGVkIjoiNjc3Y2ZmZjM3ZTNjM2Y1MGNjZDExZDBiYmU0NWM4NjZiMDAwYzhmYWQ5OWIwYjI4NmMzZWVjN2IwNDU4MjU2MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQxMmQ4NWU4MTY4MWMzZWZiYmQ2MDQxMzNjMjY1YzhiYmQ4NzNjNjI5YWUxZTljY2E5ODIzZmRkMGJkOTYxNjQiLCJzZWxlY3RlZCI6IjQxMmQ4NWU4MTY4MWMzZWZiYmQ2MDQxMzNjMjY1YzhiYmQ4NzNjNjI5YWUxZTljY2E5ODIzZmRkMGJkOTYxNjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzZjY2JlMmJiMzA5OTJmZWFlNWE1OTdkNjkyZmNkMGNhNDg1MzExYTNkMTJhMzgxOTgyZjliMGIzMjNiNjJiMiIsInNlbGVjdGVkIjoiYzZjY2JlMmJiMzA5OTJmZWFlNWE1OTdkNjkyZmNkMGNhNDg1MzExYTNkMTJhMzgxOTgyZjliMGIzMjNiNjJiMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ0MjBiY2Y4ODg2ZWJjNDVkYTViZDNmODVlODZmMTVhYWI3ZWE4OTUxZDc1M2Y1OWE0MDNiNzkyMTM4ODM2MjAiLCJzZWxlY3RlZCI6IjQ0MjBiY2Y4ODg2ZWJjNDVkYTViZDNmODVlODZmMTVhYWI3ZWE4OTUxZDc1M2Y1OWE0MDNiNzkyMTM4ODM2MjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MmM2YWRiY2Y2NGNjOWNjMTg4OWNkODA4ZDAyZmRiOTlhNjk0ODkxYmRhN2Q5YmFlNDMwYTBmMGNlZmM4N2VmIiwic2VsZWN0ZWQiOiI2MmM2YWRiY2Y2NGNjOWNjMTg4OWNkODA4ZDAyZmRiOTlhNjk0ODkxYmRhN2Q5YmFlNDMwYTBmMGNlZmM4N2VmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImM5ZTExZDU1ZjUxMzEyNTFiNDM0N2MyN2Y3ZWU4ZDVkZjc3MTJkMTlmOWVhMmQ3YzJlNGJhMWEyZmQ3MzFjNDIiLCJzZWxlY3RlZCI6ImM5ZTExZDU1ZjUxMzEyNTFiNDM0N2MyN2Y3ZWU4ZDVkZjc3MTJkMTlmOWVhMmQ3YzJlNGJhMWEyZmQ3MzFjNDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImUyMjllZTVkOTdmOGNlYWI2ODg0MTAwNWIwNzUwOTg4ZTVkMGY4YjQ1Y2NjY2JmMjlmNWYzZTcyYmY1OTM5MWQiLCJzZWxlY3RlZCI6ImUyMjllZTVkOTdmOGNlYWI2ODg0MTAwNWIwNzUwOTg4ZTVkMGY4YjQ1Y2NjY2JmMjlmNWYzZTcyYmY1OTM5MWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmb3JjZVBlbmRpbmdGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZvcmNlUGVuZGluZ0ZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZm9yY2VQZW5kaW5nRmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTE3OTNjNjUzZmI3NmU1MTJkMDJlYjhjZGI3NjRmOTRjOWVhYjZmYTZmZGVlZGZiN2EyYjA4YTgyZTM2YTMwZiIsInNlbGVjdGVkIjoiYTE3OTNjNjUzZmI3NmU1MTJkMDJlYjhjZGI3NjRmOTRjOWVhYjZmYTZmZGVlZGZiN2EyYjA4YTgyZTM2YTMwZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijk1OWQ4MmQ4NDg1MWRmZjk4YzlkMDNlMWE0NzU4N2E3OWQxYWNkZGJjMGVjYWUyMGNmMjYyZGE1Njc0NTlkZmEiLCJzZWxlY3RlZCI6Ijk1OWQ4MmQ4NDg1MWRmZjk4YzlkMDNlMWE0NzU4N2E3OWQxYWNkZGJjMGVjYWUyMGNmMjYyZGE1Njc0NTlkZmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjAwY2Q5OGUyMTc4YzdjMzdkZGE1N2UzOTMxODJjNTcyMDRkNzY0YWUzN2Q5OTgwZjUwNzQ2ZmIzZGRiMzZjN2MiLCJzZWxlY3RlZCI6IjAwY2Q5OGUyMTc4YzdjMzdkZGE1N2UzOTMxODJjNTcyMDRkNzY0YWUzN2Q5OTgwZjUwNzQ2ZmIzZGRiMzZjN2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjJlOTk4NGYwMGIxNWRmYzczN2RkOGY0MGI3ZDJiNmJlMGM4NWM4NWRjZWY5MTg0NDRkNWM3ZWRjNmU5ODFhNmEiLCJzZWxlY3RlZCI6IjJlOTk4NGYwMGIxNWRmYzczN2RkOGY0MGI3ZDJiNmJlMGM4NWM4NWRjZWY5MTg0NDRkNWM3ZWRjNmU5ODFhNmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2MzMxYjBkMDdjNDBiOTNlMGI4MGIzOWRhYjI0MmY1MjM5MDU5MmIxNjUxNWVjYjM0NjE4NzZjNDJmNmNhNjEwIiwic2VsZWN0ZWQiOiI2MzMxYjBkMDdjNDBiOTNlMGI4MGIzOWRhYjI0MmY1MjM5MDU5MmIxNjUxNWVjYjM0NjE4NzZjNDJmNmNhNjEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTBkZjgyMWJhYWY1NmE0MzY4NzIxMzBmOGZkYWUzOGU1YThlOTY1YmFlODdhZjQ0ZGJlODRiMzY0NTY3NDk4NSIsInNlbGVjdGVkIjoiNTBkZjgyMWJhYWY1NmE0MzY4NzIxMzBmOGZkYWUzOGU1YThlOTY1YmFlODdhZjQ0ZGJlODRiMzY0NTY3NDk4NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmNThiYTEzOGQwYjU3MDU4NzU1ZjY0N2U4M2VjYWVmZGE4MzhhMTJmMzk2Mzk1MmNmZDE4YmI2MTQ1YjMzMmZjIiwic2VsZWN0ZWQiOiJmNThiYTEzOGQwYjU3MDU4NzU1ZjY0N2U4M2VjYWVmZGE4MzhhMTJmMzk2Mzk1MmNmZDE4YmI2MTQ1YjMzMmZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjlmM2U5MjJkMTY3NDcyNDkzZjIzODMxMGE4ZmYwZDFhZjhiYmJkODRmMzBiYWU1Nzk4YWYzZjU4Y2NhNzBjYTMiLCJzZWxlY3RlZCI6IjlmM2U5MjJkMTY3NDcyNDkzZjIzODMxMGE4ZmYwZDFhZjhiYmJkODRmMzBiYWU1Nzk4YWYzZjU4Y2NhNzBjYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGFkMzJmNGY4NzgwNTU3ODVkOWY4ZjE0N2Q5NzcxY2NkODVhMjAzNTE1NDBjODEwZDM5NTAxZGRmODY3MGMyYSIsInNlbGVjdGVkIjoiZGFkMzJmNGY4NzgwNTU3ODVkOWY4ZjE0N2Q5NzcxY2NkODVhMjAzNTE1NDBjODEwZDM5NTAxZGRmODY3MGMyYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0MWMxYTQ1YTlhMTA4MTE4YTUxMTBkZWU0NzUwNjcyYWJjMmU5ZWRlMTU5ODc2ZTg0MDg1ZGEzNDY3MWM3NDhjIiwic2VsZWN0ZWQiOiI0MWMxYTQ1YTlhMTA4MTE4YTUxMTBkZWU0NzUwNjcyYWJjMmU5ZWRlMTU5ODc2ZTg0MDg1ZGEzNDY3MWM3NDhjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UGVuZGluZ0ZpbGVFdmVudENvdW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRQZW5kaW5nRmlsZUV2ZW50Q291bnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFBlbmRpbmdGaWxlRXZlbnRDb3VudFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2MGZiYzQyZjkzYTkxMDRlNzc1YjNjNjY4MjM2NzFmZTQyODNjY2M2MGM3NDYyYTI2MTllZTYyZGE3MjA1MmYwIiwic2VsZWN0ZWQiOiI2MGZiYzQyZjkzYTkxMDRlNzc1YjNjNjY4MjM2NzFmZTQyODNjY2M2MGM3NDYyYTI2MTllZTYyZGE3MjA1MmYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjNkZmUxNDNmYmNhOTgxNWEzMzg4NGFiZWM0NThiZDc1ZDRkNTA4ZDMwYWIwM2ViZjNjMzFlNmI2MmMzZmY1MjQiLCJzZWxlY3RlZCI6IjNkZmUxNDNmYmNhOTgxNWEzMzg4NGFiZWM0NThiZDc1ZDRkNTA4ZDMwYWIwM2ViZjNjMzFlNmI2MmMzZmY1MjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYmQxZGM2MzE2ZmE2YTJlOTcxMWYwYzZiOTc5NGFiODhhM2Q0NTQyOTE2ZGYyMjUwYTkzZWRhZmQ3MDAwYTI5Iiwic2VsZWN0ZWQiOiIzYmQxZGM2MzE2ZmE2YTJlOTcxMWYwYzZiOTc5NGFiODhhM2Q0NTQyOTE2ZGYyMjUwYTkzZWRhZmQ3MDAwYTI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmMxYjI2MWJhNzQwZjQ5YjBhZTJhOTZkZGVmODE5NTQ0NWU0MzhiY2I0Zjc4NGI3NDUxOWM3N2VmYTE0YTQyZCIsInNlbGVjdGVkIjoiMmMxYjI2MWJhNzQwZjQ5YjBhZTJhOTZkZGVmODE5NTQ0NWU0MzhiY2I0Zjc4NGI3NDUxOWM3N2VmYTE0YTQyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDhjZDkwMTA5MGU4NzZmNGYwMTkzYTAyZTMzYWUzNjE3NzkxMzQ5NThhMWNjMzA2NjlmZmEyMzQzYTJmMjViOSIsInNlbGVjdGVkIjoiNDhjZDkwMTA5MGU4NzZmNGYwMTkzYTAyZTMzYWUzNjE3NzkxMzQ5NThhMWNjMzA2NjlmZmEyMzQzYTJmMjViOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERlZmVycmVkRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RGVmZXJyZWRGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREZWZlcnJlZEZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImU5MDE0ZTM5ZmNkMzM5MzM5ODk3MGQzMjJjNzczZDdiY2ZmYmQzYzhlMWUzYTg1MDhlYjc0ODZhNTM1MWJlM2MiLCJzZWxlY3RlZCI6ImU5MDE0ZTM5ZmNkMzM5MzM5ODk3MGQzMjJjNzczZDdiY2ZmYmQzYzhlMWUzYTg1MDhlYjc0ODZhNTM1MWJlM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijk4ODA0ODk2OTU0NTU2ZGRkMmJkZWE0ZjI1ZGRjMmJiZTI1MGE0NTYyMDQ2NDVlZTU3NzFlYmY4NzQwZWFhZGIiLCJzZWxlY3RlZCI6Ijk4ODA0ODk2OTU0NTU2ZGRkMmJkZWE0ZjI1ZGRjMmJiZTI1MGE0NTYyMDQ2NDVlZTU3NzFlYmY4NzQwZWFhZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWFkY2NiY2VjYmZjNjkwNWUwODMwOTNiNzA0NDhiYjczOGMwMDEyMGVlOGQ0NmI3YmJhODNjYTkzNWYyMDMyMiIsInNlbGVjdGVkIjoiMWFkY2NiY2VjYmZjNjkwNWUwODMwOTNiNzA0NDhiYjczOGMwMDEyMGVlOGQ0NmI3YmJhODNjYTkzNWYyMDMyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBlZDBiMzVhZDA4NTNlZjVlZjU3MjRjYmJmZWU1N2ExNjFiZjNhZGIwNDFhYWIwYWQ0OGFhMmYzZjg0NjVjODkiLCJzZWxlY3RlZCI6IjBlZDBiMzVhZDA4NTNlZjVlZjU3MjRjYmJmZWU1N2ExNjFiZjNhZGIwNDFhYWIwYWQ0OGFhMmYzZjg0NjVjODkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEN1cnJlbnRGaWxlRXZlbnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRDdXJyZW50RmlsZUV2ZW50XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0Q3VycmVudEZpbGVFdmVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjg5ZjgxNzA3NjI3NzE3MDc1MGMzOGRhNjUzYTNlYmMyMjlmYWMyMmMzODgzYWM4YjBjODhlOTBjZjBhYWQzMyIsInNlbGVjdGVkIjoiNjg5ZjgxNzA3NjI3NzE3MDc1MGMzOGRhNjUzYTNlYmMyMjlmYWMyMmMzODgzYWM4YjBjODhlOTBjZjBhYWQzMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTQ0NGVmMGY4NTkxMDQxNGQ1MmRkN2E3YzBiNmY4YjM1NmQyYTQzNTFhZDNiMDY5ODJhOWI4ZTU1ZTA0NWRmZiIsInNlbGVjdGVkIjoiOTQ0NGVmMGY4NTkxMDQxNGQ1MmRkN2E3YzBiNmY4YjM1NmQyYTQzNTFhZDNiMDY5ODJhOWI4ZTU1ZTA0NWRmZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjNzg1MjMwZTljNjk5YjVlN2I5OTMzOTI5OWFiNGJkNzFjYWYwOGZjZmFjM2I1YjU3NWYzNGVlZDdlMjQwOTM3Iiwic2VsZWN0ZWQiOiJjNzg1MjMwZTljNjk5YjVlN2I5OTMzOTI5OWFiNGJkNzFjYWYwOGZjZmFjM2I1YjU3NWYzNGVlZDdlMjQwOTM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMjBhMTNhYjMzYzI2ZGZjNDljYmIzOTRkZTI4YjZmY2IyN2MxMzRlY2E0ZWViNWIwNzY0OTZlNWI2YzZmODcyMyIsInNlbGVjdGVkIjoiMjBhMTNhYjMzYzI2ZGZjNDljYmIzOTRkZTI4YjZmY2IyN2MxMzRlY2E0ZWViNWIwNzY0OTZlNWI2YzZmODcyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaGFzQWN0aXZlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImhhc0FjdGl2ZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJoYXNBY3RpdmVGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjI3MDg5N2E1NDI4NzM0N2ViYWI3NjRmZjllZTlmOTIxYzM1Nzc1OWI4MGUwZjliYzQ5ZmU0MmEzOTY0OTYyMzAiLCJzZWxlY3RlZCI6IjI3MDg5N2E1NDI4NzM0N2ViYWI3NjRmZjllZTlmOTIxYzM1Nzc1OWI4MGUwZjliYzQ5ZmU0MmEzOTY0OTYyMzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOWUzMzg3OTRjZTZmNzliNDcwN2UyOGM3ZjIwNmZhMGNhODFiOWU5Nzk2NjdkYjRhNTVhMzAyM2Q0ZTllMmVmNSIsInNlbGVjdGVkIjoiOWUzMzg3OTRjZTZmNzliNDcwN2UyOGM3ZjIwNmZhMGNhODFiOWU5Nzk2NjdkYjRhNTVhMzAyM2Q0ZTllMmVmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjY0OGMyNjY5MWNiNmMzZmViYWY5NTk4ZWQwZjFjZTRjZDAyMjVkMmQzMTFjYjAyNTI4NTIyMDhhNjI2ZmU2NWIiLCJzZWxlY3RlZCI6IjY0OGMyNjY5MWNiNmMzZmViYWY5NTk4ZWQwZjFjZTRjZDAyMjVkMmQzMTFjYjAyNTI4NTIyMDhhNjI2ZmU2NWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsInNlbGVjdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MmZlODEzNTNmMGIxYTlhZjg5N2ZjYzU5OWFhNjBiOGM5ZjVlNGRkNzg5Y2NkMTU0MmJjMjY1MWQ0M2Q3ZmE1Iiwic2VsZWN0ZWQiOiI2MmZlODEzNTNmMGIxYTlhZjg5N2ZjYzU5OWFhNjBiOGM5ZjVlNGRkNzg5Y2NkMTU0MmJjMjY1MWQ0M2Q3ZmE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjU1MzRlNjI3OWQ3Yjk5NThkYTA0YzFiNDE1YWI4MzFmOTExZDE5MDhlOTRjYjg1Y2RmNWY1NDhjZDAxNjVjZWUiLCJzZWxlY3RlZCI6IjU1MzRlNjI3OWQ3Yjk5NThkYTA0YzFiNDE1YWI4MzFmOTExZDE5MDhlOTRjYjg1Y2RmNWY1NDhjZDAxNjVjZWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjBhNmYwZGRlOTljMTVmMTJiNzRmOTE2ODEzYjUwMDFhZDEyZDkwZWQ0YmQxMzg0NDQ5ZDUyN2ZlOGFkMWZkNzgiLCJzZWxlY3RlZCI6IjBhNmYwZGRlOTljMTVmMTJiNzRmOTE2ODEzYjUwMDFhZDEyZDkwZWQ0YmQxMzg0NDQ5ZDUyN2ZlOGFkMWZkNzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZUZpbGVFdmVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRmlsZUV2ZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VGaWxlRXZlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjhhZDg3OGNlNDgzNzIzNzM3YjZhNWJhMWE1ZDI4MjMxNmQ1MDIxODE3OGQyNjhmYjQzNDE5MDVjYzI4ODQ0MCIsInNlbGVjdGVkIjoiNjhhZDg3OGNlNDgzNzIzNzM3YjZhNWJhMWE1ZDI4MjMxNmQ1MDIxODE3OGQyNjhmYjQzNDE5MDVjYzI4ODQ0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjM3ZTFjNzU2MjlmNzE0YzAxZTYyZmIxNDFkMzY2Zjk1YzI0MjgyZGNmMDA5ZjdmZmE3MzliN2RiNWQyMDI2OGYiLCJzZWxlY3RlZCI6IjM3ZTFjNzU2MjlmNzE0YzAxZTYyZmIxNDFkMzY2Zjk1YzI0MjgyZGNmMDA5ZjdmZmE3MzliN2RiNWQyMDI2OGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjM2ZmFjOGJlNzdlMmFkZjE3YzQ5ZjAyY2Q3MTUzNmYwYTg2YTk3ZGMxN2VmZmIxODgzMWE5NjQ2ZTFiYzM0MGUiLCJzZWxlY3RlZCI6IjM2ZmFjOGJlNzdlMmFkZjE3YzQ5ZjAyY2Q3MTUzNmYwYTg2YTk3ZGMxN2VmZmIxODgzMWE5NjQ2ZTFiYzM0MGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk3NTExOWE2NzhmOWJlNjI0MGM4MjEwMTYwYTgxMjhkYTdjNjNjMzMwNWFmYzU0OWM5YjdmNjZlYjBhZjIwOTkiLCJzZWxlY3RlZCI6Ijk3NTExOWE2NzhmOWJlNjI0MGM4MjEwMTYwYTgxMjhkYTdjNjNjMzMwNWFmYzU0OWM5YjdmNjZlYjBhZjIwOTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRCZWZvcmVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEJlZm9yZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0QmVmb3JlRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImY0MDdhNzdlN2ZiZTdjOWMzZmMzYjY5MGU0NjIxNDkwMDM2OWRiNmZjZTA5NmQ0YzQwMmJhMmMxYTkwN2ViYWEiLCJzZWxlY3RlZCI6ImY0MDdhNzdlN2ZiZTdjOWMzZmMzYjY5MGU0NjIxNDkwMDM2OWRiNmZjZTA5NmQ0YzQwMmJhMmMxYTkwN2ViYWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImE5NTM5MWYwYmRiZWIzZWU2Njk0ODJkZmJmMWI2ODk3YmNjZWU1NmRhYjc3YmMxMTY1NGM5ZjdiZjE1NTliZTkiLCJzZWxlY3RlZCI6ImE5NTM5MWYwYmRiZWIzZWU2Njk0ODJkZmJmMWI2ODk3YmNjZWU1NmRhYjc3YmMxMTY1NGM5ZjdiZjE1NTliZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTYyZGI2M2YxNDI1ZGZhNTkxODhjNDE0NWI4YWQyNzdhODA2ODg0MzBmMmNjZWNlMWI1OTk2MzIxZDlmYWVhZCIsInNlbGVjdGVkIjoiNTYyZGI2M2YxNDI1ZGZhNTkxODhjNDE0NWI4YWQyNzdhODA2ODg0MzBmMmNjZWNlMWI1OTk2MzIxZDlmYWVhZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJzZWxlY3RlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MmZlODEzNTNmMGIxYTlhZjg5N2ZjYzU5OWFhNjBiOGM5ZjVlNGRkNzg5Y2NkMTU0MmJjMjY1MWQ0M2Q3ZmE1Iiwic2VsZWN0ZWQiOiI2MmZlODEzNTNmMGIxYTlhZjg5N2ZjYzU5OWFhNjBiOGM5ZjVlNGRkNzg5Y2NkMTU0MmJjMjY1MWQ0M2Q3ZmE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmFiZTRjMjdjYjc0OGM2M2Y1MWI0NWFjM2M2YTAyNTBkNDFkMDY3NDhmMmY4ZGQwZGE3OTJhYjc1ZThjYzNjYiIsInNlbGVjdGVkIjoiMmFiZTRjMjdjYjc0OGM2M2Y1MWI0NWFjM2M2YTAyNTBkNDFkMDY3NDhmMmY4ZGQwZGE3OTJhYjc1ZThjYzNjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwYTZmMGRkZTk5YzE1ZjEyYjc0ZjkxNjgxM2I1MDAxYWQxMmQ5MGVkNGJkMTM4NDQ0OWQ1MjdmZThhZDFmZDc4Iiwic2VsZWN0ZWQiOiIwYTZmMGRkZTk5YzE1ZjEyYjc0ZjkxNjgxM2I1MDAxYWQxMmQ5MGVkNGJkMTM4NDQ0OWQ1MjdmZThhZDFmZDc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRGaW5pc2hGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkRmluaXNoRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZEZpbmlzaEZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZWYwNjIxNmMzNTE0Zjc1N2Q4NmM4NThhNjI2MTA1ZjZjNzMxNmRkN2Q5NTA3ZmViYzA2MWVjNGFhNGVlZWU3OCIsInNlbGVjdGVkIjoiZWYwNjIxNmMzNTE0Zjc1N2Q4NmM4NThhNjI2MTA1ZjZjNzMxNmRkN2Q5NTA3ZmViYzA2MWVjNGFhNGVlZWU3OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE3ZWFkYTc4NzgxMzE2NjU1ZTk4NWM5NTIwZDM1YzZjZWM2NDEwYTA5NjQ4NDlmNjRmNDYxZTE2ZjM2YmE5MzQiLCJzZWxlY3RlZCI6IjE3ZWFkYTc4NzgxMzE2NjU1ZTk4NWM5NTIwZDM1YzZjZWM2NDEwYTA5NjQ4NDlmNjRmNDYxZTE2ZjM2YmE5MzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImQ5MDY5ZjY3N2NmYmVjYjJjNjI0MzA0ZmIxMGNjZjc4YjNiZTllMjRhNDJiMDUwMjVhMzgwNzgwZjFmMmNmMmEiLCJzZWxlY3RlZCI6ImQ5MDY5ZjY3N2NmYmVjYjJjNjI0MzA0ZmIxMGNjZjc4YjNiZTllMjRhNDJiMDUwMjVhMzgwNzgwZjFmMmNmMmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImZlOWI1ZjBjNDI2NWIwY2Y5ZGYwM2M2NDcyMDkyZGY5MWI5ODUwNWEyMmNmNjViNDBhZjQxNDEzOGY3NTgxMDQiLCJzZWxlY3RlZCI6ImZlOWI1ZjBjNDI2NWIwY2Y5ZGYwM2M2NDcyMDkyZGY5MWI5ODUwNWEyMmNmNjViNDBhZjQxNDEzOGY3NTgxMDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjEyNjgyMTU2OThmNTJjZWNiM2Q2YjhiNDg1NTI5ZTZhNmY2YjQzZTlhMGU4NGMyMzI3Y2EyYWFlMzczZDAxMDYiLCJzZWxlY3RlZCI6IjEyNjgyMTU2OThmNTJjZWNiM2Q2YjhiNDg1NTI5ZTZhNmY2YjQzZTlhMGU4NGMyMzI3Y2EyYWFlMzczZDAxMDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU0OWMxYWYxNjc4MTI3ZGU3ZDQyZWQ0OTk3ZDY5YmJjYTc5YWYwOGRjYjRhOTVhZjQ5YjVjYjM0YzQ2NDY1YWYiLCJzZWxlY3RlZCI6ImU0OWMxYWYxNjc4MTI3ZGU3ZDQyZWQ0OTk3ZDY5YmJjYTc5YWYwOGRjYjRhOTVhZjQ5YjVjYjM0YzQ2NDY1YWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXJpYWxpemVGaWxlc3lzdGVtVGFza1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MDM5YWZjZjM3MDQ4MDZjOGFhNDNlYTBiZTU5MTczMjE0OTgzNGRiZWMwZDJjMjVmYWM3ZGQ1MWJjZmEwZGNhIiwic2VsZWN0ZWQiOiI4MDM5YWZjZjM3MDQ4MDZjOGFhNDNlYTBiZTU5MTczMjE0OTgzNGRiZWMwZDJjMjVmYWM3ZGQ1MWJjZmEwZGNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNlcmlhbGl6ZUZpbGVzeXN0ZW1UYXNrXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2VyaWFsaXplRmlsZXN5c3RlbVRhc2tcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM2MTlmMDQ2NDAxNDZhODU1MWJiNzQ5OTdlNDdkMTc3YWQ5YzMzYjg1OTg4MTFjYmNjYTI2MTE2Mjk5ZTdmODEiLCJzZWxlY3RlZCI6IjM2MTlmMDQ2NDAxNDZhODU1MWJiNzQ5OTdlNDdkMTc3YWQ5YzMzYjg1OTg4MTFjYmNjYTI2MTE2Mjk5ZTdmODEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIwZDBkZWY3MWY1ZmVlYWQxZmJmYmMyNDI3ZjkyM2Q2ZTZlZTBkYzQyYTg1YjRhYzExMTRiODA0OWEwNzJjYTIiLCJzZWxlY3RlZCI6IjIwZDBkZWY3MWY1ZmVlYWQxZmJmYmMyNDI3ZjkyM2Q2ZTZlZTBkYzQyYTg1YjRhYzExMTRiODA0OWEwNzJjYTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDBmZGJkODg3ZTU0ZWIyOTdmYzg0N2VmODZjMDI4ZjQ3NGU3YmJmMTIxNzY2NzY3Yzg3MjRkOThmYzZjZGZmYiIsInNlbGVjdGVkIjoiZDBmZGJkODg3ZTU0ZWIyOTdmYzg0N2VmODZjMDI4ZjQ3NGU3YmJmMTIxNzY2NzY3Yzg3MjRkOThmYzZjZGZmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3MWQ0NzE1YWFjMzIzZmNjMmNkZTU0ZjgyNDIxY2YyY2Y5MzJiOGI5YjRiZjExMTRhYjAyZDUyZjViNzE2ODdjIiwic2VsZWN0ZWQiOiI3MWQ0NzE1YWFjMzIzZmNjMmNkZTU0ZjgyNDIxY2YyY2Y5MzJiOGI5YjRiZjExMTRhYjAyZDUyZjViNzE2ODdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijk1ZDQyZjU5MzgxYWY3OWEwNWE1ZmI5OWY3ZTc3MzBmNGQ3ZTQ4NWI3OWY5YTFhOWM3MWEyZDAyMGY5ZmNiNWEiLCJzZWxlY3RlZCI6Ijk1ZDQyZjU5MzgxYWY3OWEwNWE1ZmI5OWY3ZTc3MzBmNGQ3ZTQ4NWI3OWY5YTFhOWM3MWEyZDAyMGY5ZmNiNWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJxdWV1ZUZpbGVzeXN0ZW1DaGVja3BvaW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicXVldWVGaWxlc3lzdGVtQ2hlY2twb2ludFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInF1ZXVlRmlsZXN5c3RlbUNoZWNrcG9pbnRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODA1NDFhMDI5MzU0NjQzMDMwNzViZmEzZWRiZmJlYTU0ZTgxMjA2ZTMyMWI5MjUyNGJkYTMyMGVhNzQ1OTNmZSIsInNlbGVjdGVkIjoiODA1NDFhMDI5MzU0NjQzMDMwNzViZmEzZWRiZmJlYTU0ZTgxMjA2ZTMyMWI5MjUyNGJkYTMyMGVhNzQ1OTNmZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YjhhMjM3N2JhOWI5ZDA1ZGQxZWFlODZkZGFjODY5MmI2ZTNiMWFkNWMwNDU5NWJjYTQ1MTUwNTUwNjIzMWE1Iiwic2VsZWN0ZWQiOiI1YjhhMjM3N2JhOWI5ZDA1ZGQxZWFlODZkZGFjODY5MmI2ZTNiMWFkNWMwNDU5NWJjYTQ1MTUwNTUwNjIzMWE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMGYxMmJjOWU1MTY1NjNjMDc0NDk3Yzg5ZGZiZmRkNTdiZjFiZDE4OWViMDEyODY3ODQ2ZGY1N2YwN2I1YmY1MiIsInNlbGVjdGVkIjoiMGYxMmJjOWU1MTY1NjNjMDc0NDk3Yzg5ZGZiZmRkNTdiZjFiZDE4OWViMDEyODY3ODQ2ZGY1N2YwN2I1YmY1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGYxMWY3NTdkOThhMjk1MDg1ZGE4N2EzMTVkMDNlZGY1ZjZmMmM0YWExZGZkZGE5Zjg3MjlkZmQ4NDQ2NTIwMCIsInNlbGVjdGVkIjoiOGYxMWY3NTdkOThhMjk1MDg1ZGE4N2EzMTVkMDNlZGY1ZjZmMmM0YWExZGZkZGE5Zjg3MjlkZmQ4NDQ2NTIwMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNodXRkb3duU2NoZWR1bGluZ1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2h1dGRvd25TY2hlZHVsaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzaHV0ZG93blNjaGVkdWxpbmdcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
