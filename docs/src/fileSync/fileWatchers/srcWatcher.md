---
fileName: "[srcWatcher.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileWatchers/srcWatcher.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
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
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await setSourceWatcherPaused(value);
```
<!-- /id:example -->
<!-- odm:example-hash:2b5e685c591f034aa4aaab83bd12cbc3d5f9574c36e032ad5437ac5afa4bbde4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `updateSourceWatcherStatus`, `fsStat`, `stats?.isDirectory`, `stats?.isFile`, `processSourceEvent`, `getSourceWatcherStatus`, `pausedEvents.splice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ad51262d108f1bc5c373d3835554bbae8c521b03b37006754f13e3df508e3922 -->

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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# onDidChangeSourceWatcherStatus
---
<!-- id:functionDescription -->
Subscribes to source watcher status changes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:64fd7f0c68574461f84ceb65fcd8d960e89f69b2eb6ea7e5990b9e64b8139f74 -->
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
<td style="vertical-align: middle; text-align: center;"><code>(status: ReturnType<typeof getSourceWatcherStatus>) => void</code></td>
<!-- /id:propsTable.listener.type -->
<!-- id:propsTable.listener.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.listener.req -->
<!-- id:propsTable.listener.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.listener.default -->
<!-- id:propsTable.listener.desciption -->
<td style="vertical-align: middle;">Receives the updated status.</td>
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
const result = onDidChangeSourceWatcherStatus(listener);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:6949d161637a400f6c763a8e61db3b64b90561c553f98840806510b3ef5f790e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `statusEvents.on`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:000857138a80ad89bd4d9f6ffc82ba9654a3e66bf64b46fd3a62baa97e6c3b4b -->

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
const result = registerWatcherListeners(fsWatcher);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:9c75b311f30b27ca39dd2553fa1ce236571d928178488f747fad5da1c8e69698 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      updateSourceWatcherStatus("watching");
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
      updateSourceWatcherStatus("watching");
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
      updateSourceWatcherStatus("watching");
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
      updateSourceWatcherStatus("watching");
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
      updateSourceWatcherStatus("watching");
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on("add", (path, stats) => queueWrite("add", path, stats))
    .on``, ``fsWatcher
    .on("ready", () => {
      isInitialScanComplete = true;
      updateSourceWatcherStatus("watching");
      const watchedLabels = srcRoots
        .map((root) => `@/${getRelPath(projectRoot, root)}/*`)
        .join(" & ");
      console.log(`Watching ${watchedLabels}`);
    })
    .on``, `fsWatcher
    .on`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:19052a9b17356fe44a643e3a37613b5595e61e81b626ed3da51c2ed171dd68b9 -->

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
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await startSourceWatcher(context);
```
<!-- /id:example -->
<!-- odm:example-hash:1e75677480b3ff65b0285e8ffea551e79a53830f2d1269dff340245631922244 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `updateSourceWatcherStatus`, `refreshSourceDetection`, `initialize`, `String`, `getFrameworkManifestPaths`, `chokidar.watch`, `registerWatcherListeners`, `context.subscriptions.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a1a3d0b3ceee4ad508c7f1b64c7e3eaf9902f85fcd4524fa3c1454616286e7b0 -->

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
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await refreshSourceDetection(resource);
```
<!-- /id:example -->
<!-- odm:example-hash:987ced5e765e194647c73f0ba6cb5980428afd16722bbd2454b24b4e3c201448 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `detectSourceConfig`, `persistDetectedSourceExtensions`, `setDetectedSourceConfig`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9896c31afcb372224075fc712ba0c2ecc3a4f5e6b3513aa5fb0954ee3c58ca80 -->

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


# reconfigureSourceWatcher
---
<!-- id:functionDescription -->
Updates an active source watcher to use the current roots and manifests.
<!-- /id:functionDescription -->
<!-- odm:description-hash:43fc8e80cd9fab79b973ea0e3aff9b188c5cbb383104753690b578e4d61bc0a3 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzEwOTAyNDZhZWNkN2ZiZGIzYmFlM2JhMmM4YmMxOWQwZmQ2YTYzZGYzMGQzODc2YTI5NzExMjM0ZTgyNTVlZCIsInNlbGVjdGVkIjoiMzEwOTAyNDZhZWNkN2ZiZGIzYmFlM2JhMmM4YmMxOWQwZmQ2YTYzZGYzMGQzODc2YTI5NzExMjM0ZTgyNTVlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZjRiOWE2MzVkZjY0OGYxOTdlM2NmMGE3NDMxMjdkYzJiNzllNTdmZTc2ZTE3ZjZkMzlhNDk4MzkxMDllMjE3MiIsInNlbGVjdGVkIjoiZjRiOWE2MzVkZjY0OGYxOTdlM2NmMGE3NDMxMjdkYzJiNzllNTdmZTc2ZTE3ZjZkMzlhNDk4MzkxMDllMjE3MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZGQ5NjZiMmMzZjRlZDM4M2ZkZDUzMmEwYmFkYWJlMWQxMGFjYmQyZDg2NDdkNjE2ZjNkYWQyNTdkMTQ4NzdiIiwic2VsZWN0ZWQiOiIzZGQ5NjZiMmMzZjRlZDM4M2ZkZDUzMmEwYmFkYWJlMWQxMGFjYmQyZDg2NDdkNjE2ZjNkYWQyNTdkMTQ4NzdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjJiNWU2ODVjNTkxZjAzNGFhNGFhYWI4M2JkMTJjYmMzZDVmOTU3NGMzNmUwMzJhZDU0MzdhYzVhZmE0YmJkZTQiLCJzZWxlY3RlZCI6IjJiNWU2ODVjNTkxZjAzNGFhNGFhYWI4M2JkMTJjYmMzZDVmOTU3NGMzNmUwMzJhZDU0MzdhYzVhZmE0YmJkZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWQ1MTI2MmQxMDhmMWJjNWMzNzNkMzgzNTU1NGJiYWU4YzUyMWIwM2IzNzAwNjc1NGYxM2UzZGY1MDhlMzkyMiIsInNlbGVjdGVkIjoiYWQ1MTI2MmQxMDhmMWJjNWMzNzNkMzgzNTU1NGJiYWU4YzUyMWIwM2IzNzAwNjc1NGYxM2UzZGY1MDhlMzkyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldFNvdXJjZVdhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImEwNDUzNWFlOTBhMzQyMmI5MTdiZjM5MGE1YzAzYzYwZGQ4MjJhOWE1MTI1MDcxZTA0NzY5YzBhMDc5NzUxZGYiLCJzZWxlY3RlZCI6ImEwNDUzNWFlOTBhMzQyMmI5MTdiZjM5MGE1YzAzYzYwZGQ4MjJhOWE1MTI1MDcxZTA0NzY5YzBhMDc5NzUxZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRTb3VyY2VXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzNDRmYmY3ZjQxNmEyNmY2YTM4NTQxMzZhZWMxZDI5OGRmMDg0OGUzZWFiNmRiNjY4NDIxMWIzYmEyNGQzMDczIiwic2VsZWN0ZWQiOiIzNDRmYmY3ZjQxNmEyNmY2YTM4NTQxMzZhZWMxZDI5OGRmMDg0OGUzZWFiNmRiNjY4NDIxMWIzYmEyNGQzMDczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0U291cmNlV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZGM4ZTBjMmI1YmM3NmViNWFhOTRlM2FmNzRhYmEyZTMwMjFkOTdkNWI2OGE5NzA3NDA4YmI0Y2Y2ZTJkNGNmNyIsInNlbGVjdGVkIjoiZGM4ZTBjMmI1YmM3NmViNWFhOTRlM2FmNzRhYmEyZTMwMjFkOTdkNWI2OGE5NzA3NDA4YmI0Y2Y2ZTJkNGNmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDRmNGMxNGJjY2MyY2UxNzE2YzZkYTY2ZDE3OWUyZDkxYjNiOTdkNGI2MjQ3NDg2N2E1OWNiMGI4YjZkODY2YiIsInNlbGVjdGVkIjoiMDRmNGMxNGJjY2MyY2UxNzE2YzZkYTY2ZDE3OWUyZDkxYjNiOTdkNGI2MjQ3NDg2N2E1OWNiMGI4YjZkODY2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUwZWZlNGM3OTQyYzViMzgwZDBlYWMxOTVkODA3NDUzZDkxYWM4MGU0YzFhNTU4MDBjZDgzN2Y1MThkMWVjZDgiLCJzZWxlY3RlZCI6IjUwZWZlNGM3OTQyYzViMzgwZDBlYWMxOTVkODA3NDUzZDkxYWM4MGU0YzFhNTU4MDBjZDgzN2Y1MThkMWVjZDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwic2VsZWN0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzYWQ5ODUzMjM5MWE4NTRiMzEwY2ZiMjNjZjMzMjk3MmRmYzBkMjE3MTgzZGFmY2ZlYjBkNTJlNmZhNzY3ZSIsInNlbGVjdGVkIjoiNGEzYWQ5ODUzMjM5MWE4NTRiMzEwY2ZiMjNjZjMzMjk3MmRmYzBkMjE3MTgzZGFmY2ZlYjBkNTJlNmZhNzY3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0U291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlU291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg2Y2RlMzExZTViOWZkZWI4ZTE0NTdkYmNiNjc4MDRkMmU3MWUyNGMwN2IxNTFkNzRlMTFiZDNhNjA5ODVlYjkiLCJzZWxlY3RlZCI6Ijg2Y2RlMzExZTViOWZkZWI4ZTE0NTdkYmNiNjc4MDRkMmU3MWUyNGMwN2IxNTFkNzRlMTFiZDNhNjA5ODVlYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZVNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNjRmZDdmMGM2ODU3NDQ2MWY4NGNlYjY1ZmNkOGQ5NjBlODlmNjliMmViNmVhN2U1OTkwYjllNjRiODEzOWY3NCIsInNlbGVjdGVkIjoiNjRmZDdmMGM2ODU3NDQ2MWY4NGNlYjY1ZmNkOGQ5NjBlODlmNjliMmViNmVhN2U1OTkwYjllNjRiODEzOWY3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlU291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlU291cmNlV2F0Y2hlclN0YXR1c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgwNDljMDhlMTE4ODQxMzE4ZDRiZjAwNTVlZjViMWYzODU0NDYxOThhYzk2ZDMxM2QxOWNhM2VhZWI3NTAwNDUiLCJzZWxlY3RlZCI6IjgwNDljMDhlMTE4ODQxMzE4ZDRiZjAwNTVlZjViMWYzODU0NDYxOThhYzk2ZDMxM2QxOWNhM2VhZWI3NTAwNDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZVNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZVNvdXJjZVdhdGNoZXJTdGF0dXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsInNlbGVjdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlU291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlU291cmNlV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MmZlODEzNTNmMGIxYTlhZjg5N2ZjYzU5OWFhNjBiOGM5ZjVlNGRkNzg5Y2NkMTU0MmJjMjY1MWQ0M2Q3ZmE1Iiwic2VsZWN0ZWQiOiI2MmZlODEzNTNmMGIxYTlhZjg5N2ZjYzU5OWFhNjBiOGM5ZjVlNGRkNzg5Y2NkMTU0MmJjMjY1MWQ0M2Q3ZmE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjY5NDlkMTYxNjM3YTQwMGY2Yzc2M2E4ZTYxZGIzYjY0YjkwNTYxYzU1M2Y5ODg0MDgwNjUxMGIzZWY1Zjc5MGUiLCJzZWxlY3RlZCI6IjY5NDlkMTYxNjM3YTQwMGY2Yzc2M2E4ZTYxZGIzYjY0YjkwNTYxYzU1M2Y5ODg0MDgwNjUxMGIzZWY1Zjc5MGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZVNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZVNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAwMDg1NzEzOGE4MGFkODliZDRkOWY2ZmZjODJiYTk2NTRhM2U2NmJmNjRiNDZmZDNhNjJiYWE5N2U2YzNiNGIiLCJzZWxlY3RlZCI6IjAwMDg1NzEzOGE4MGFkODliZDRkOWY2ZmZjODJiYTk2NTRhM2U2NmJmNjRiNDZmZDNhNjJiYWE5N2U2YzNiNGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZVNvdXJjZVdhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlU291cmNlV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VTb3VyY2VXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImZkMGVlYjdjMGIzZjFmMGE4YjJiNDVkY2NlYTgxN2MyZWMwMzkxNzFmMWI0YjQyODQ2ZjFkNThhZmZlZWVkZmMiLCJzZWxlY3RlZCI6ImZkMGVlYjdjMGIzZjFmMGE4YjJiNDVkY2NlYTgxN2MyZWMwMzkxNzFmMWI0YjQyODQ2ZjFkNThhZmZlZWVkZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGM0MjllM2ExN2U4MWQwMTZmMjFlZjgyMWJkYTUzNmQ2ODBmODE1ZTg1ODE5YzcxMzMzNjUzODUxODZiNDBjYiIsInNlbGVjdGVkIjoiZGM0MjllM2ExN2U4MWQwMTZmMjFlZjgyMWJkYTUzNmQ2ODBmODE1ZTg1ODE5YzcxMzMzNjUzODUxODZiNDBjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZlNGFjNGQxMDYyZGRlNmViZTkwNTliMWE0OWFlMmU2M2VlZmE5OGE3ZjQ2MDc5ZDQ5MGQzYTIxM2NkOWE2YWQiLCJzZWxlY3RlZCI6IjZlNGFjNGQxMDYyZGRlNmViZTkwNTliMWE0OWFlMmU2M2VlZmE5OGE3ZjQ2MDc5ZDQ5MGQzYTIxM2NkOWE2YWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsInNlbGVjdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0MDhhMmE1NWRjMmNkMTI5MzJhMWI1MzQyNTYzMWExYjBlN2RiOGIyMTk1MGM0M2I5YmRhMzE2OGJiZjc0OTJkIiwic2VsZWN0ZWQiOiI0MDhhMmE1NWRjMmNkMTI5MzJhMWI1MzQyNTYzMWExYjBlN2RiOGIyMTk1MGM0M2I5YmRhMzE2OGJiZjc0OTJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjljNzViMzExZjMwYjI3Y2EzOWRkMjU1M2ZhMWNlMjM2NTcxZDkyODE3ODQ4OGY3NDdmYWQ1ZGExYzhlNjk2OTgiLCJzZWxlY3RlZCI6IjljNzViMzExZjMwYjI3Y2EzOWRkMjU1M2ZhMWNlMjM2NTcxZDkyODE3ODQ4OGY3NDdmYWQ1ZGExYzhlNjk2OTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE5MDUyYTliMTczNTZmZTQ0YTY0M2UzYTM3NjEzYjU1OTVlNjFlODFiNjI2ZWQzZGE1MWMyZWQxNzFkZDY4YjkiLCJzZWxlY3RlZCI6IjE5MDUyYTliMTczNTZmZTQ0YTY0M2UzYTM3NjEzYjU1OTVlNjFlODFiNjI2ZWQzZGE1MWMyZWQxNzFkZDY4YjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWdpc3RlcldhdGNoZXJMaXN0ZW5lcnNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZ2lzdGVyV2F0Y2hlckxpc3RlbmVyc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVnaXN0ZXJXYXRjaGVyTGlzdGVuZXJzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjgzYmQzOWFmZjYyOTBhMWU3MTEzZTRjMDA4ODIxM2JiZTZjMDA3OGU0YzhiYTA5MzgyMDU4MmE0MWYwNzg2NmYiLCJzZWxlY3RlZCI6IjgzYmQzOWFmZjYyOTBhMWU3MTEzZTRjMDA4ODIxM2JiZTZjMDA3OGU0YzhiYTA5MzgyMDU4MmE0MWYwNzg2NmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNGU2MWFkMTVjY2ZhOTU0ZWYyNDZjNDliZTFkNzdlYzY3NWQ4MjZlYjM4NDdhODc5ZGE1Nzc4NzYyNDBhZmI1ZCIsInNlbGVjdGVkIjoiNGU2MWFkMTVjY2ZhOTU0ZWYyNDZjNDliZTFkNzdlYzY3NWQ4MjZlYjM4NDdhODc5ZGE1Nzc4NzYyNDBhZmI1ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjJlNGRhYjk2ZTJkMWVjYWNmYTEyYTRjYmY5NGE5Y2NhYzIxY2VjMjA3ZWM5ZWE3MzE1N2NjMWUzMTE5MTZkZDUiLCJzZWxlY3RlZCI6IjJlNGRhYjk2ZTJkMWVjYWNmYTEyYTRjYmY5NGE5Y2NhYzIxY2VjMjA3ZWM5ZWE3MzE1N2NjMWUzMTE5MTZkZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxZTc1Njc3NDgwYjNmZjY1YjAyODVlOGZmZWE1NTFlNzlhNTM4MzBmMmQxMjY5ZGZmMzQwMjQ1NjMxOTIyMjQ0Iiwic2VsZWN0ZWQiOiIxZTc1Njc3NDgwYjNmZjY1YjAyODVlOGZmZWE1NTFlNzlhNTM4MzBmMmQxMjY5ZGZmMzQwMjQ1NjMxOTIyMjQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhMWEzZDBiM2NlZWU0YWQ1MDhjN2YxYjY0YzdlM2VhZjk5MDJmODVmY2Q0NTI0ZmEzYzE0NTQ2MTYyODZlN2IwIiwic2VsZWN0ZWQiOiJhMWEzZDBiM2NlZWU0YWQ1MDhjN2YxYjY0YzdlM2VhZjk5MDJmODVmY2Q0NTI0ZmEzYzE0NTQ2MTYyODZlN2IwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnRTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydFNvdXJjZVdhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0U291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDY4NzNiYjM1MTE0ODM0YWZmMDgwMTg3YzU1ODM1Mzg4YmNmNmEyMDk3MTg0YzI1OWQwYTU0MTI5MjMxZWRhMyIsInNlbGVjdGVkIjoiNDY4NzNiYjM1MTE0ODM0YWZmMDgwMTg3YzU1ODM1Mzg4YmNmNmEyMDk3MTg0YzI1OWQwYTU0MTI5MjMxZWRhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzQ0MzIzOTE4NWVkYmViMzcwZjFjMjdmZjllYTJmNTY2ZTUyNzA0ZTQzZWI2OTFlMzVkMGNlYjYwNWFiMmM2ZCIsInNlbGVjdGVkIjoiMzQ0MzIzOTE4NWVkYmViMzcwZjFjMjdmZjllYTJmNTY2ZTUyNzA0ZTQzZWI2OTFlMzVkMGNlYjYwNWFiMmM2ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZTgwMTkwNmFlNDllMTMxY2UwOTc5NDA3M2NhZDljNmE0N2Q5N2UxYjc2YzkwZjJmZDQwNTE5ZDcyM2JmMTMzIiwic2VsZWN0ZWQiOiJiZTgwMTkwNmFlNDllMTMxY2UwOTc5NDA3M2NhZDljNmE0N2Q5N2UxYjc2YzkwZjJmZDQwNTE5ZDcyM2JmMTMzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk4N2NlZDVlNzY1ZTE5NDY0N2M3M2YwYmE2Y2I1OTgwNDI4YWZkMTY3MjJiYmQyNDU0YjI0YjRlM2MyMDE0NDgiLCJzZWxlY3RlZCI6Ijk4N2NlZDVlNzY1ZTE5NDY0N2M3M2YwYmE2Y2I1OTgwNDI4YWZkMTY3MjJiYmQyNDU0YjI0YjRlM2MyMDE0NDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTg5NmMzMWFmY2IzNzIyMjQwNzVmYzcxMmJhMGMyZWNjM2E0ZjVlNmIzNTEzYWE1ZmIwOTU0ZWUzYzU4Y2E4MCIsInNlbGVjdGVkIjoiOTg5NmMzMWFmY2IzNzIyMjQwNzVmYzcxMmJhMGMyZWNjM2E0ZjVlNmIzNTEzYWE1ZmIwOTU0ZWUzYzU4Y2E4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hTb3VyY2VEZXRlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoU291cmNlRGV0ZWN0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFNvdXJjZURldGVjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlNzhmYTdkODFiNzcxNTEzZDI0MDAzNzk5NjRiODRkM2QzMzRkNTQ5MjUzNzU5YTdiM2MwMDY5NTA4ZDFlYmM1Iiwic2VsZWN0ZWQiOiJlNzhmYTdkODFiNzcxNTEzZDI0MDAzNzk5NjRiODRkM2QzMzRkNTQ5MjUzNzU5YTdiM2MwMDY5NTA4ZDFlYmM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjQzZmM4ZTgwY2Q5ZmFiNzliOTczZWEwZTNhZmY5YjE4OGM1Y2JiMzgzMTA0NzUzNjkwYjU3OGU0ZDYxYmMwYTMiLCJzZWxlY3RlZCI6IjQzZmM4ZTgwY2Q5ZmFiNzliOTczZWEwZTNhZmY5YjE4OGM1Y2JiMzgzMTA0NzUzNjkwYjU3OGU0ZDYxYmMwYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwZjRlYjVlNzA1NjYxNWY3MGQ0YmQ0NjMwNDE1YzBiZTk1YWUzYjQyZGYxYmQxOThhMDM4MzE1ZTM3ZTcwYTAxIiwic2VsZWN0ZWQiOiIwZjRlYjVlNzA1NjYxNWY3MGQ0YmQ0NjMwNDE1YzBiZTk1YWUzYjQyZGYxYmQxOThhMDM4MzE1ZTM3ZTcwYTAxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmYjQzMGRlNjdiMTY5ZmI3NmEyMWZiMjE4M2E2NzA1ODc3OWEyMzg5NTFlZmFiNzg4MjdkNTM2M2NlOGIxMjFjIiwic2VsZWN0ZWQiOiJmYjQzMGRlNjdiMTY5ZmI3NmEyMWZiMjE4M2E2NzA1ODc3OWEyMzg5NTFlZmFiNzg4MjdkNTM2M2NlOGIxMjFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVTb3VyY2VXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZVNvdXJjZVdhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlU291cmNlV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
