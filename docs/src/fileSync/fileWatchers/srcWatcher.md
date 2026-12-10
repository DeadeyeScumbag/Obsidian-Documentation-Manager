---
fileName: "[srcWatcher.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileWatchers/srcWatcher.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# setSourceWatcherPaused
---
<!-- id:functionDescription -->
Pauses source event processing or replays queued events when resumed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f4b9a635df648f197e3cf0a743127dc2b79e57fe76e17f6d39a49839109e2172 -->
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
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">Whether the watcher should be paused.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after the state change and any replay.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:21608c41653bcc6e45b4a31da280c103419940ff6bf148642e3374215f52fe6d -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// value: boolean (required) - Whether the watcher should be paused.
await setSourceWatcherPaused(value);
```
<!-- /id:example -->
<!-- odm:example-hash:8ca8e8a73e51c419677e71d4cb52d7ab13ffaffaf17a58e1e9af8a70717231e3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fsStat`, `stats?.isDirectory`, `stats?.isFile`, `processSourceEvent`, `getSourceWatcherStatus`, `pausedEvents.splice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ee2e241aae7865de55596da177ffbf5f805aa4118431d2863c009964b5c01212 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The source watcher is not available.`, `The source watcher is already resuming.`, `The source watcher stopped while resuming.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:a04535ae90a3422b917bf390a5c03c60dd822a9a5125071e04769c0a079751df -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:344fbf7f416a26f6a3854136aec1d298df0848e3eab6db6684211b3ba24d3073 -->


---
<br>
<br>


# getSourceWatcherStatus
---
<!-- id:functionDescription -->
Gets the current source watcher state.
<!-- /id:functionDescription -->
<!-- odm:description-hash:04f4c14bccc2ce1716c6da66d179e2d91b3b97d4b62474867a59cb0b8b6d866b -->

<!-- id:returns -->
### Returns: { status: SourceWatcherStatus; error?: string; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The status and optional error.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0802f3735e517912062860fa134a9c03e50d6841bd8dee79d6498888c0dfbe0f -->

<!-- id:example -->
### Usage example

```ts
const result = getSourceWatcherStatus();
// result: { status: SourceWatcherStatus; error?: string; }
```
<!-- /id:example -->
<!-- odm:example-hash:4a3ad98532391a854b310cfb23cf332972dfc0d217183dafcfeb0d52e6fa767e -->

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


# registerWatcherListeners
---
<!-- id:functionDescription -->
Registers source watcher listeners and write-stability handling.
<!-- /id:functionDescription -->
<!-- odm:description-hash:dc429e3a17e81d016f21ef821bda536d680f815e85819c7133365385186b40cb -->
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
<!-- id:propsTable.fsWatcher -->
<tr>
<!-- id:propsTable.fsWatcher.name -->
<td style="vertical-align: middle;"><code>fsWatcher</code></td>
<!-- /id:propsTable.fsWatcher.name -->
<!-- id:propsTable.fsWatcher.type -->
<td style="vertical-align: middle; text-align: center;"><code>FSWatcher</code></td>
<!-- /id:propsTable.fsWatcher.type -->
<!-- id:propsTable.fsWatcher.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fsWatcher.req -->
<!-- id:propsTable.fsWatcher.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fsWatcher.default -->
<!-- id:propsTable.fsWatcher.desciption -->
<td style="vertical-align: middle;">The filesystem watcher to attach to.</td>
<!-- /id:propsTable.fsWatcher.desciption -->
</tr>
<!-- /id:propsTable.fsWatcher -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A function that clears pending write timers.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:408a2a55dc2cd12932a1b53425631a1b0e7db8b21950c43b9bda3168bbf7492d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// fsWatcher: FSWatcher (required) - The filesystem watcher to attach to.
const result = registerWatcherListeners(fsWatcher);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:dcfcf0967eb9750e37a83c7d4a2bb2d6fc59aba34aedd4a7e97ef655648407e3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      sourceWatcherStatus = "watching";
      sourceWatcherError = undefined;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on("unlink", (path) => {
      if (!writes.cancel(path)) receiveSourceEvent({ type: "unlink", path });
    })
    .on("addDir", (path, stats) =>
      receiveSourceEvent({ type: "addDir", path, stats }),
    )
    .on("unlinkDir", (path) => receiveSourceEvent({ type: "unlinkDir", path }))
    .on("change", (path, stats) => queueWrite("change", path, stats))
    .on``, ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      sourceWatcherStatus = "watching";
      sourceWatcherError = undefined;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on("unlink", (path) => {
      if (!writes.cancel(path)) receiveSourceEvent({ type: "unlink", path });
    })
    .on("addDir", (path, stats) =>
      receiveSourceEvent({ type: "addDir", path, stats }),
    )
    .on("unlinkDir", (path) => receiveSourceEvent({ type: "unlinkDir", path }))
    .on``, ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      sourceWatcherStatus = "watching";
      sourceWatcherError = undefined;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on("unlink", (path) => {
      if (!writes.cancel(path)) receiveSourceEvent({ type: "unlink", path });
    })
    .on("addDir", (path, stats) =>
      receiveSourceEvent({ type: "addDir", path, stats }),
    )
    .on``, ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      sourceWatcherStatus = "watching";
      sourceWatcherError = undefined;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on("unlink", (path) => {
      if (!writes.cancel(path)) receiveSourceEvent({ type: "unlink", path });
    })
    .on``, ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      sourceWatcherStatus = "watching";
      sourceWatcherError = undefined;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on``, ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      sourceWatcherStatus = "watching";
      sourceWatcherError = undefined;
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on``, `fsWatcher
    .on`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:80b1fb40bdedf0dd6894620deae9dd8b51e0ca5202cc6efb2697b19fa3f5e202 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./writeStability`, `../../config`, `../paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b77a1e9ef712b444579213d39435ac2a119ffa1190f0391236d5ea0bc174e29c -->


---
<br>
<br>


# startSourceWatcher
---
<!-- id:functionDescription -->
Starts watching source roots and framework manifests.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4e61ad15ccfa954ef246c49be1d77ec675d826eb3847a879da577876240afb5d -->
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
<!-- id:propsTable.context -->
<tr>
<!-- id:propsTable.context.name -->
<td style="vertical-align: middle;"><code>context</code></td>
<!-- /id:propsTable.context.name -->
<!-- id:propsTable.context.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.ExtensionContext</code></td>
<!-- /id:propsTable.context.type -->
<!-- id:propsTable.context.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.context.req -->
<!-- id:propsTable.context.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.context.default -->
<!-- id:propsTable.context.desciption -->
<td style="vertical-align: middle;">The extension context used to register cleanup.</td>
<!-- /id:propsTable.context.desciption -->
</tr>
<!-- /id:propsTable.context -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after the watcher is started.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:deb01ccd2b2ab52a6812a893905f208b6f489ef856cca5154066f3a65f4eca93 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// context: vscode.ExtensionContext (required) - The extension context used to register cleanup.
await startSourceWatcher(context);
```
<!-- /id:example -->
<!-- odm:example-hash:9c413e49f96d91e05e5d2e2c0bb18088686ab22fe05bdaaf67020e53911a209f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `refreshSourceDetection`, `initialize`, `String`, `getFrameworkManifestPaths`, `chokidar.watch`, `registerWatcherListeners`, `context.subscriptions.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:aebc066d6cd4973b2ff2fe32a7452404220962f2d029c1ba984d977973ff7476 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../scheduling`, `../../config/frameworks`, `../../config`, `chokidar`, `.`, `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ce8cfa23ca0f6db9a4a5b25f49ff8e7dbf0b43fb3050b2dd147bdbbe16f141a2 -->


---
<br>
<br>


# refreshSourceDetection
---
<!-- id:functionDescription -->
Detects and applies the current source language and extension configuration.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3443239185edbeb370f1c27ff9ea2f566e52704e43eb691e35d0ceb605ab2c6d -->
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
<!-- id:propsTable.resource -->
<tr>
<!-- id:propsTable.resource.name -->
<td style="vertical-align: middle;"><code>resource</code></td>
<!-- /id:propsTable.resource.name -->
<!-- id:propsTable.resource.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri | undefined</code></td>
<!-- /id:propsTable.resource.type -->
<!-- id:propsTable.resource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resource.req -->
<!-- id:propsTable.resource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resource.default -->
<!-- id:propsTable.resource.desciption -->
<td style="vertical-align: middle;">The optional workspace resource.</td>
<!-- /id:propsTable.resource.desciption -->
</tr>
<!-- /id:propsTable.resource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after detected extensions are persisted.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:69f9bee0bb9914fa3a1d551620bf203a26c68781d7b29e2469b02ace561bc120 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// resource: vscode.Uri | undefined (optional) - The optional workspace resource.
await refreshSourceDetection(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:31dee4cb7c32eacbebf5788ec93c99010063d40a3cfae51a37309938bba5785d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `detectSourceConfiguration`, `persistDetectedSourceExtensions`, `setDetectedSourceConfiguration`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e4b8bb43946e633c0e9855531a37d63a67c36587be46f6d6daad632f2ddb7209 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->


---
<br>
<br>


# reconfigureSourceWatcher
---
<!-- id:functionDescription -->
Updates an active source watcher to use the current roots and manifests.
<!-- /id:functionDescription -->
<!-- odm:description-hash:43fc8e80cd9fab79b973ea0e3aff9b188c5cbb383104753690b578e4d61bc0a3 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after watch paths are updated.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8bbe759ffe926a55a255cfc80900b822da672e456d9f5d185f85aa58a0667180 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await reconfigureSourceWatcher();
```
<!-- /id:example -->
<!-- odm:example-hash:0f4eb5e7056615f70d4bd4630415c0be95ae3b42df1bd198a038315e37e70a01 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `refreshSourceDetection`, `getFrameworkManifestPaths`, `clearPendingWrites`, `sourceWatcher.unwatch`, `sourceWatcher.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fb430de67b169fb76a21fb2183a67058779a238951efab78827d5363ce8b121c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config/frameworks`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:541ec39c428fa0d1be1f3cabe977ea3ef71be46d556a932d9c511eb97c2ae925 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzEwOTAyNDZhZWNkN2ZiZGIzYmFlM2JhMmM4YmMxOWQwZmQ2YTYzZGYzMGQzODc2YTI5NzExMjM0ZTgyNTVlZCIsInNlbGVjdGVkIjoiMzEwOTAyNDZhZWNkN2ZiZGIzYmFlM2JhMmM4YmMxOWQwZmQ2YTYzZGYzMGQzODc2YTI5NzExMjM0ZTgyNTVlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjRiOWE2MzVkZjY0OGYxOTdlM2NmMGE3NDMxMjdkYzJiNzllNTdmZTc2ZTE3ZjZkMzlhNDk4MzkxMDllMjE3MiIsInNlbGVjdGVkIjoiZjRiOWE2MzVkZjY0OGYxOTdlM2NmMGE3NDMxMjdkYzJiNzllNTdmZTc2ZTE3ZjZkMzlhNDk4MzkxMDllMjE3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZGQ5NjZiMmMzZjRlZDM4M2ZkZDUzMmEwYmFkYWJlMWQxMGFjYmQyZDg2NDdkNjE2ZjNkYWQyNTdkMTQ4NzdiIiwic2VsZWN0ZWQiOiIzZGQ5NjZiMmMzZjRlZDM4M2ZkZDUzMmEwYmFkYWJlMWQxMGFjYmQyZDg2NDdkNjE2ZjNkYWQyNTdkMTQ4NzdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIxNjA4YzQxNjUzYmNjNmU0NWI0YTMxZGEyODBjMTAzNDE5OTQwZmY2YmYxNDg2NDJlMzM3NDIxNWY1MmZlNmQiLCJzZWxlY3RlZCI6IjIxNjA4YzQxNjUzYmNjNmU0NWI0YTMxZGEyODBjMTAzNDE5OTQwZmY2YmYxNDg2NDJlMzM3NDIxNWY1MmZlNmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4Y2E4ZThhNzNlNTFjNDE5Njc3ZTcxZDRjYjUyZDdhYjEzZmZhZmZhZjE3YTU4ZTFlOWFmOGE3MDcxNzIzMWUzIiwic2VsZWN0ZWQiOiI4Y2E4ZThhNzNlNTFjNDE5Njc3ZTcxZDRjYjUyZDdhYjEzZmZhZmZhZjE3YTU4ZTFlOWFmOGE3MDcxNzIzMWUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImVlMmUyNDFhYWU3ODY1ZGU1NTU5NmRhMTc3ZmZiZjVmODA1YWE0MTE4NDMxZDI4NjNjMDA5OTY0YjVjMDEyMTIiLCJzZWxlY3RlZCI6ImVlMmUyNDFhYWU3ODY1ZGU1NTU5NmRhMTc3ZmZiZjVmODA1YWE0MTE4NDMxZDI4NjNjMDA5OTY0YjVjMDEyMTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJhMDQ1MzVhZTkwYTM0MjJiOTE3YmYzOTBhNWMwM2M2MGRkODIyYTlhNTEyNTA3MWUwNDc2OWMwYTA3OTc1MWRmIiwic2VsZWN0ZWQiOiJhMDQ1MzVhZTkwYTM0MjJiOTE3YmYzOTBhNWMwM2M2MGRkODIyYTlhNTEyNTA3MWUwNDc2OWMwYTA3OTc1MWRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzQ0ZmJmN2Y0MTZhMjZmNmEzODU0MTM2YWVjMWQyOThkZjA4NDhlM2VhYjZkYjY2ODQyMTFiM2JhMjRkMzA3MyIsInNlbGVjdGVkIjoiMzQ0ZmJmN2Y0MTZhMjZmNmEzODU0MTM2YWVjMWQyOThkZjA4NDhlM2VhYjZkYjY2ODQyMTFiM2JhMjRkMzA3MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImRjOGUwYzJiNWJjNzZlYjVhYTk0ZTNhZjc0YWJhMmUzMDIxZDk3ZDViNjhhOTcwNzQwOGJiNGNmNmUyZDRjZjciLCJzZWxlY3RlZCI6ImRjOGUwYzJiNWJjNzZlYjVhYTk0ZTNhZjc0YWJhMmUzMDIxZDk3ZDViNjhhOTcwNzQwOGJiNGNmNmUyZDRjZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA0ZjRjMTRiY2NjMmNlMTcxNmM2ZGE2NmQxNzllMmQ5MWIzYjk3ZDRiNjI0NzQ4NjdhNTljYjBiOGI2ZDg2NmIiLCJzZWxlY3RlZCI6IjA0ZjRjMTRiY2NjMmNlMTcxNmM2ZGE2NmQxNzllMmQ5MWIzYjk3ZDRiNjI0NzQ4NjdhNTljYjBiOGI2ZDg2NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1MGVmZTRjNzk0MmM1YjM4MGQwZWFjMTk1ZDgwNzQ1M2Q5MWFjODBlNGMxYTU1ODAwY2Q4MzdmNTE4ZDFlY2Q4Iiwic2VsZWN0ZWQiOiI1MGVmZTRjNzk0MmM1YjM4MGQwZWFjMTk1ZDgwNzQ1M2Q5MWFjODBlNGMxYTU1ODAwY2Q4MzdmNTE4ZDFlY2Q4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDgwMmYzNzM1ZTUxNzkxMjA2Mjg2MGZhMTM0YTljMDNlNTBkNjg0MWJkOGRlZTc5ZDY0OTg4ODhjMGRmYmUwZiIsInNlbGVjdGVkIjoiMDgwMmYzNzM1ZTUxNzkxMjA2Mjg2MGZhMTM0YTljMDNlNTBkNjg0MWJkOGRlZTc5ZDY0OTg4ODhjMGRmYmUwZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjRhM2FkOTg1MzIzOTFhODU0YjMxMGNmYjIzY2YzMzI5NzJkZmMwZDIxNzE4M2RhZmNmZWIwZDUyZTZmYTc2N2UiLCJzZWxlY3RlZCI6IjRhM2FkOTg1MzIzOTFhODU0YjMxMGNmYjIzY2YzMzI5NzJkZmMwZDIxNzE4M2RhZmNmZWIwZDUyZTZmYTc2N2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmZDBlZWI3YzBiM2YxZjBhOGIyYjQ1ZGNjZWE4MTdjMmVjMDM5MTcxZjFiNGI0Mjg0NmYxZDU4YWZmZWVlZGZjIiwic2VsZWN0ZWQiOiJmZDBlZWI3YzBiM2YxZjBhOGIyYjQ1ZGNjZWE4MTdjMmVjMDM5MTcxZjFiNGI0Mjg0NmYxZDU4YWZmZWVlZGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImRjNDI5ZTNhMTdlODFkMDE2ZjIxZWY4MjFiZGE1MzZkNjgwZjgxNWU4NTgxOWM3MTMzMzY1Mzg1MTg2YjQwY2IiLCJzZWxlY3RlZCI6ImRjNDI5ZTNhMTdlODFkMDE2ZjIxZWY4MjFiZGE1MzZkNjgwZjgxNWU4NTgxOWM3MTMzMzY1Mzg1MTg2YjQwY2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZTRhYzRkMTA2MmRkZTZlYmU5MDU5YjFhNDlhZTJlNjNlZWZhOThhN2Y0NjA3OWQ0OTBkM2EyMTNjZDlhNmFkIiwic2VsZWN0ZWQiOiI2ZTRhYzRkMTA2MmRkZTZlYmU5MDU5YjFhNDlhZTJlNjNlZWZhOThhN2Y0NjA3OWQ0OTBkM2EyMTNjZDlhNmFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJzZWxlY3RlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDA4YTJhNTVkYzJjZDEyOTMyYTFiNTM0MjU2MzFhMWIwZTdkYjhiMjE5NTBjNDNiOWJkYTMxNjhiYmY3NDkyZCIsInNlbGVjdGVkIjoiNDA4YTJhNTVkYzJjZDEyOTMyYTFiNTM0MjU2MzFhMWIwZTdkYjhiMjE5NTBjNDNiOWJkYTMxNjhiYmY3NDkyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkY2ZjZjA5NjdlYjk3NTBlMzdhODNjN2Q0YTJiYjJkNmZjNTlhYmEzNGFlZGQ0YTdlOTdlZjY1NTY0ODQwN2UzIiwic2VsZWN0ZWQiOiJkY2ZjZjA5NjdlYjk3NTBlMzdhODNjN2Q0YTJiYjJkNmZjNTlhYmEzNGFlZGQ0YTdlOTdlZjY1NTY0ODQwN2UzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MGIxZmI0MGJkZWRmMGRkNjg5NDYyMGRlYWU5ZGQ4YjUxZTBjYTUyMDJjYzZlZmIyNjk3YjE5ZmEzZjVlMjAyIiwic2VsZWN0ZWQiOiI4MGIxZmI0MGJkZWRmMGRkNjg5NDYyMGRlYWU5ZGQ4YjUxZTBjYTUyMDJjYzZlZmIyNjk3YjE5ZmEzZjVlMjAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjc3YTFlOWVmNzEyYjQ0NDU3OTIxM2QzOTQzNWFjMmExMTlmZmExMTkwZjAzOTEyMzZkNWVhMGJjMTc0ZTI5YyIsInNlbGVjdGVkIjoiYjc3YTFlOWVmNzEyYjQ0NDU3OTIxM2QzOTQzNWFjMmExMTlmZmExMTkwZjAzOTEyMzZkNWVhMGJjMTc0ZTI5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4M2JkMzlhZmY2MjkwYTFlNzExM2U0YzAwODgyMTNiYmU2YzAwNzhlNGM4YmEwOTM4MjA1ODJhNDFmMDc4NjZmIiwic2VsZWN0ZWQiOiI4M2JkMzlhZmY2MjkwYTFlNzExM2U0YzAwODgyMTNiYmU2YzAwNzhlNGM4YmEwOTM4MjA1ODJhNDFmMDc4NjZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjRlNjFhZDE1Y2NmYTk1NGVmMjQ2YzQ5YmUxZDc3ZWM2NzVkODI2ZWIzODQ3YTg3OWRhNTc3ODc2MjQwYWZiNWQiLCJzZWxlY3RlZCI6IjRlNjFhZDE1Y2NmYTk1NGVmMjQ2YzQ5YmUxZDc3ZWM2NzVkODI2ZWIzODQ3YTg3OWRhNTc3ODc2MjQwYWZiNWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyZTRkYWI5NmUyZDFlY2FjZmExMmE0Y2JmOTRhOWNjYWMyMWNlYzIwN2VjOWVhNzMxNTdjYzFlMzExOTE2ZGQ1Iiwic2VsZWN0ZWQiOiIyZTRkYWI5NmUyZDFlY2FjZmExMmE0Y2JmOTRhOWNjYWMyMWNlYzIwN2VjOWVhNzMxNTdjYzFlMzExOTE2ZGQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGViMDFjY2QyYjJhYjUyYTY4MTJhODkzOTA1ZjIwOGI2ZjQ4OWVmODU2Y2NhNTE1NDA2NmYzYTY1ZjRlY2E5MyIsInNlbGVjdGVkIjoiZGViMDFjY2QyYjJhYjUyYTY4MTJhODkzOTA1ZjIwOGI2ZjQ4OWVmODU2Y2NhNTE1NDA2NmYzYTY1ZjRlY2E5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YzQxM2U0OWY5NmQ5MWUwNWU1ZDJlMmMwYmIxODA4ODY4NmFiMjJmZTA1YmRhYWY2NzAyMGU1MzkxMWEyMDlmIiwic2VsZWN0ZWQiOiI5YzQxM2U0OWY5NmQ5MWUwNWU1ZDJlMmMwYmIxODA4ODY4NmFiMjJmZTA1YmRhYWY2NzAyMGU1MzkxMWEyMDlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhZWJjMDY2ZDZjZDQ5NzNiMmZmMmZlMzJhNzQ1MjQwNDIyMDk2MmYyZDAyOWMxYmE5ODRkOTc3OTczZmY3NDc2Iiwic2VsZWN0ZWQiOiJhZWJjMDY2ZDZjZDQ5NzNiMmZmMmZlMzJhNzQ1MjQwNDIyMDk2MmYyZDAyOWMxYmE5ODRkOTc3OTczZmY3NDc2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2U4Y2ZhMjNjYTBmNmRiOWE0YTViMjVmNDlmZjhlN2RiZjBiNDNmYjMwNTBiMmRkMTQ3YmRiYmUxNmYxNDFhMiIsInNlbGVjdGVkIjoiY2U4Y2ZhMjNjYTBmNmRiOWE0YTViMjVmNDlmZjhlN2RiZjBiNDNmYjMwNTBiMmRkMTQ3YmRiYmUxNmYxNDFhMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDY4NzNiYjM1MTE0ODM0YWZmMDgwMTg3YzU1ODM1Mzg4YmNmNmEyMDk3MTg0YzI1OWQwYTU0MTI5MjMxZWRhMyIsInNlbGVjdGVkIjoiNDY4NzNiYjM1MTE0ODM0YWZmMDgwMTg3YzU1ODM1Mzg4YmNmNmEyMDk3MTg0YzI1OWQwYTU0MTI5MjMxZWRhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzQ0MzIzOTE4NWVkYmViMzcwZjFjMjdmZjllYTJmNTY2ZTUyNzA0ZTQzZWI2OTFlMzVkMGNlYjYwNWFiMmM2ZCIsInNlbGVjdGVkIjoiMzQ0MzIzOTE4NWVkYmViMzcwZjFjMjdmZjllYTJmNTY2ZTUyNzA0ZTQzZWI2OTFlMzVkMGNlYjYwNWFiMmM2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZTgwMTkwNmFlNDllMTMxY2UwOTc5NDA3M2NhZDljNmE0N2Q5N2UxYjc2YzkwZjJmZDQwNTE5ZDcyM2JmMTMzIiwic2VsZWN0ZWQiOiJiZTgwMTkwNmFlNDllMTMxY2UwOTc5NDA3M2NhZDljNmE0N2Q5N2UxYjc2YzkwZjJmZDQwNTE5ZDcyM2JmMTMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjY5ZjliZWUwYmI5OTE0ZmEzYTFkNTUxNjIwYmYyMDNhMjZjNjg3ODFkN2IyOWUyNDY5YjAyYWNlNTYxYmMxMjAiLCJzZWxlY3RlZCI6IjY5ZjliZWUwYmI5OTE0ZmEzYTFkNTUxNjIwYmYyMDNhMjZjNjg3ODFkN2IyOWUyNDY5YjAyYWNlNTYxYmMxMjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMWRlZTRjYjdjMzJlYWNiZWJmNTc4OGVjOTNjOTkwMTAwNjNkNDBhM2NmYWU1MWEzNzMwOTkzOGJiYTU3ODVkIiwic2VsZWN0ZWQiOiIzMWRlZTRjYjdjMzJlYWNiZWJmNTc4OGVjOTNjOTkwMTAwNjNkNDBhM2NmYWU1MWEzNzMwOTkzOGJiYTU3ODVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImU0YjhiYjQzOTQ2ZTYzM2MwZTk4NTU1MzFhMzdkNjNhNjdjMzY1ODdiZTQ2ZjZkNmRhYWQ2MzJmMmRkYjcyMDkiLCJzZWxlY3RlZCI6ImU0YjhiYjQzOTQ2ZTYzM2MwZTk4NTU1MzFhMzdkNjNhNjdjMzY1ODdiZTQ2ZjZkNmRhYWQ2MzJmMmRkYjcyMDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsInNlbGVjdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTc4ZmE3ZDgxYjc3MTUxM2QyNDAwMzc5OTY0Yjg0ZDNkMzM0ZDU0OTI1Mzc1OWE3YjNjMDA2OTUwOGQxZWJjNSIsInNlbGVjdGVkIjoiZTc4ZmE3ZDgxYjc3MTUxM2QyNDAwMzc5OTY0Yjg0ZDNkMzM0ZDU0OTI1Mzc1OWE3YjNjMDA2OTUwOGQxZWJjNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0M2ZjOGU4MGNkOWZhYjc5Yjk3M2VhMGUzYWZmOWIxODhjNWNiYjM4MzEwNDc1MzY5MGI1NzhlNGQ2MWJjMGEzIiwic2VsZWN0ZWQiOiI0M2ZjOGU4MGNkOWZhYjc5Yjk3M2VhMGUzYWZmOWIxODhjNWNiYjM4MzEwNDc1MzY5MGI1NzhlNGQ2MWJjMGEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOGJiZTc1OWZmZTkyNmE1NWEyNTVjZmM4MDkwMGI4MjJkYTY3MmU0NTZkOWY1ZDE4NWY4NWFhNThhMDY2NzE4MCIsInNlbGVjdGVkIjoiOGJiZTc1OWZmZTkyNmE1NWEyNTVjZmM4MDkwMGI4MjJkYTY3MmU0NTZkOWY1ZDE4NWY4NWFhNThhMDY2NzE4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwZjRlYjVlNzA1NjYxNWY3MGQ0YmQ0NjMwNDE1YzBiZTk1YWUzYjQyZGYxYmQxOThhMDM4MzE1ZTM3ZTcwYTAxIiwic2VsZWN0ZWQiOiIwZjRlYjVlNzA1NjYxNWY3MGQ0YmQ0NjMwNDE1YzBiZTk1YWUzYjQyZGYxYmQxOThhMDM4MzE1ZTM3ZTcwYTAxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmYjQzMGRlNjdiMTY5ZmI3NmEyMWZiMjE4M2E2NzA1ODc3OWEyMzg5NTFlZmFiNzg4MjdkNTM2M2NlOGIxMjFjIiwic2VsZWN0ZWQiOiJmYjQzMGRlNjdiMTY5ZmI3NmEyMWZiMjE4M2E2NzA1ODc3OWEyMzg5NTFlZmFiNzg4MjdkNTM2M2NlOGIxMjFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQxZWMzOWM0MjhmYTBkMWJlMWYzY2FiZTk3N2VhM2VmNzFiZTQ2ZDU1NmE5MzJkOWM1MTFlYjk3YzJhZTkyNSIsInNlbGVjdGVkIjoiNTQxZWMzOWM0MjhmYTBkMWJlMWYzY2FiZTk3N2VhM2VmNzFiZTQ2ZDU1NmE5MzJkOWM1MTFlYjk3YzJhZTkyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
