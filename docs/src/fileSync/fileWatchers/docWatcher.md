---
fileName: "[docWatcher.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileWatchers/docWatcher.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# getDocWatcherStatus
---
<!-- id:functionDescription -->
Gets the current documentation watcher state.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ab75b47f721acd6bf5d49e91c01176e2ce9e75a99be8d90328ab4f9fbe8c62e9 -->

<!-- id:returns -->
### Returns: { status: DocumentationWatcherStatus; error?: string; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The status and optional error.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0802f3735e517912062860fa134a9c03e50d6841bd8dee79d6498888c0dfbe0f -->

<!-- id:example -->
### Usage example

```ts
const result = getDocWatcherStatus();
// result: { status: DocumentationWatcherStatus; error?: string; }
```
<!-- /id:example -->
<!-- odm:example-hash:d0c57513f2bb458df4cf16c28cd8ddcad729c89c760306b23eb688fe38a766bc -->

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
Node.js
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1fc0c785332e80fb931c7a11323f27abb47a0a7f8bbdf23ffca3cac46497b21c -->



---
<br>
<br>


# onDidChangeDocWatcherStatus
---
<!-- id:functionDescription -->
Registers a listener for changes to the documentation watcher status.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1c0a652a9f260ee20d9224b05aed7c1d4fd2f6e114e4dfb0b4fe3eedd916c200 -->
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
<td style="vertical-align: middle; text-align: center;"><code>(status: ReturnType<typeof getDocWatcherStatus>) => void</code></td>
<!-- /id:propsTable.listener.type -->
<!-- id:propsTable.listener.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.listener.req -->
<!-- id:propsTable.listener.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.listener.default -->
<!-- id:propsTable.listener.desciption -->
<td style="vertical-align: middle;">The callback function to invoke when the documentation watcher status changes.</td>
<!-- /id:propsTable.listener.desciption -->
</tr>
<!-- /id:propsTable.listener -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A function to unregister the listener.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e626f670e8db2356c78304ccb3e08ed37fd72a5a2a4404be3a0c255fc66e9de1 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = onDidChangeDocWatcherStatus(listener);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:973c6a8dc18c10d91b39426b38e8d632b6fc9d323010fd090c62bafe4a012e41 -->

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
Node.js
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1fc0c785332e80fb931c7a11323f27abb47a0a7f8bbdf23ffca3cac46497b21c -->



---
<br>
<br>


# setDocWatcherPaused
---
<!-- id:functionDescription -->
Pauses documentation event processing or replays queued events when resumed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:216afca8e37c4601aa1d80a191ddcdde3b15ed70961c23f47b68e9b3cf528737 -->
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
await setDocWatcherPaused(value);
```
<!-- /id:example -->
<!-- odm:example-hash:71d74b420db71bf9b8734a27cad47c606e3b32e158d7b0eaaf8875f467b03fab -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `updateDocWatcherStatus`, `isTemplateFile`, `fsStat`, `getDocWatcherStatus`, `stats?.isFile`, `handleMDEvent`, `pausedEvents.splice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cd1f2e812e21c2b6ce067032ea7e49fac6abc1584ed8dc1b5dc10dbba19c6c5d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The documentation watcher is not available.`, `The documentation watcher is already resuming.`, `The documentation watcher stopped while resuming.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:4495d13a3ff2dd1fef0109fde58c9d0affaeb5849ff915dc954a80ab17933c07 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../markdown`, `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:d319acc31b5a9120d546d60dcbe1a8d13b0992722a234d6c2f2c6b3498f0851e -->



---
<br>
<br>


# startDocWatcher
---
<!-- id:functionDescription -->
Starts watching documentation and template files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b27f53a0101f09506aa69e6a22eb9bb4df4a8389fb1892205496eca5493eddf5 -->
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
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
startDocWatcher(context);
```
<!-- /id:example -->
<!-- odm:example-hash:cb78b4b09d51905f728802013ae281ce57df8e3279e7dd7039b9079940ce744f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDocWatchPaths`, `updateDocWatcherStatus`, `chokidar.watch`, `String`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting") updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on("unlink", (filePath) => {
      const cancelled = writes.cancel(filePath);
      if (
        !cancelled ||
        isTemplateFile(filePath) ||
        path.dirname(filePath) ===
          path.join(templateRoot, TEMPLATE_FRAGMENTS_DIRECTORY)
      ) {
        receiveMDEvent(filePath, false, true, true);
      }
    })
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting") updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting") updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting") updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on`, `watcher
    .on`, `context.subscriptions.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6e3a04cc73bbbba54a7289163655c366620ea7ba20f6acfe41030846c14c7cb6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `chokidar`, `../paths`, `../markdown`, `node:path`, `../../config`, `../templateFiles`, `vscode`, `../../editorFeatures`, `./writeStability`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:cc1783342e7cbea2cccd5fa948abff25baf26452e9c424609e1e989dc654f5c1 -->



---
<br>
<br>


# reconfigureDocWatcher
---
<!-- id:functionDescription -->
Updates an active documentation watcher to use the current paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e16c6933676132ea8ba79e63b3f471a5f4412ec479f0f2195957c7fb3e5ab573 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await reconfigureDocWatcher();
```
<!-- /id:example -->
<!-- odm:example-hash:798ca33418f24b1c606709b7b117b033b6fe7512d6041f6692543ca75df98ce0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initialize`, `getDocWatchPaths`, `clearPendingWrites`, `clearTemplateRecovery`, `docWatcher.unwatch`, `docWatcher.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:83587dad774714cf917a7404d98f6424174076424c5b487d9d14388c50e8c957 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../scheduling`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fc8392f7fcd535ba6d130087ae358b22ff75643b0dc030d20e84197f045145a0 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTkxMzkyYjNhMWEwYzg4MmM4ZTI5ZmViYjYxN2Y3MmQ5YWZmMDliYTkxMjA4ZjRlYmE1Yzc5ZTI3MTVjM2Q4YyIsInNlbGVjdGVkIjoiMTkxMzkyYjNhMWEwYzg4MmM4ZTI5ZmViYjYxN2Y3MmQ5YWZmMDliYTkxMjA4ZjRlYmE1Yzc5ZTI3MTVjM2Q4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWI3NWI0N2Y3MjFhY2Q2YmY1ZDQ5ZTkxYzAxMTc2ZTJjZTllNzVhOTliZThkOTAzMjhhYjRmOWZiZThjNjJlOSIsInNlbGVjdGVkIjoiYWI3NWI0N2Y3MjFhY2Q2YmY1ZDQ5ZTkxYzAxMTc2ZTJjZTllNzVhOTliZThkOTAzMjhhYjRmOWZiZThjNjJlOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI5NTEzYWNiOTk5MWRkYTBmNTY0ZDQwMDhhY2IxZjJkYzAyMDAzMzNkOGVjM2Q2MmNlYjg4ZmJjZTljZDg1MDUiLCJzZWxlY3RlZCI6ImI5NTEzYWNiOTk5MWRkYTBmNTY0ZDQwMDhhY2IxZjJkYzAyMDAzMzNkOGVjM2Q2MmNlYjg4ZmJjZTljZDg1MDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwic2VsZWN0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDBjNTc1MTNmMmJiNDU4ZGY0Y2YxNmMyOGNkOGRkY2FkNzI5Yzg5Yzc2MDMwNmIyM2ViNjg4ZmUzOGE3NjZiYyIsInNlbGVjdGVkIjoiZDBjNTc1MTNmMmJiNDU4ZGY0Y2YxNmMyOGNkOGRkY2FkNzI5Yzg5Yzc2MDMwNmIyM2ViNjg4ZmUzOGE3NjZiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjFmYzBjNzg1MzMyZTgwZmI5MzFjN2ExMTMyM2YyN2FiYjQ3YTBhN2Y4YmJkZjIzZmZjYTNjYWM0NjQ5N2IyMWMiLCJzZWxlY3RlZCI6IjFmYzBjNzg1MzMyZTgwZmI5MzFjN2ExMTMyM2YyN2FiYjQ3YTBhN2Y4YmJkZjIzZmZjYTNjYWM0NjQ5N2IyMWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjZmMDljMTRiZDY4OGM5MDg1MDZhMzBiYjY4NTMzMmNiZGZmODRiNWU3ZGQwNWZiYzAxNTM1MDRmNWY4MDA3OGUiLCJzZWxlY3RlZCI6IjZmMDljMTRiZDY4OGM5MDg1MDZhMzBiYjY4NTMzMmNiZGZmODRiNWU3ZGQwNWZiYzAxNTM1MDRmNWY4MDA3OGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWMwYTY1MmE5ZjI2MGVlMjBkOTIyNGIwNWFlZDdjMWQ0ZmQyZjZlMTE0ZTRkZmIwYjRmZTNlZWRkOTE2YzIwMCIsInNlbGVjdGVkIjoiMWMwYTY1MmE5ZjI2MGVlMjBkOTIyNGIwNWFlZDdjMWQ0ZmQyZjZlMTE0ZTRkZmIwYjRmZTNlZWRkOTE2YzIwMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQyZTMzMzk1ZTBiMjcyYmY0MjEwM2ZiYmIyYTFiMzZmNjU0YjAxMTJmYTYzOTI0NTY3MGU3NjAxNDMzNWJmMTgiLCJzZWxlY3RlZCI6IjQyZTMzMzk1ZTBiMjcyYmY0MjEwM2ZiYmIyYTFiMzZmNjU0YjAxMTJmYTYzOTI0NTY3MGU3NjAxNDMzNWJmMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsInNlbGVjdGVkIjoiZDE1YmM0NGJmZWRkZDdlZTZiMmMxNTMzNDEzNTQxN2U2YjgwYzRjZjQxZTcwMWI1NDk5ZGU2MzQyZGEzNjQ1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlNjI2ZjY3MGU4ZGIyMzU2Yzc4MzA0Y2NiM2UwOGVkMzdmZDcyYTVhMmE0NDA0YmUzYTBjMjU1ZmM2NmU5ZGUxIiwic2VsZWN0ZWQiOiJlNjI2ZjY3MGU4ZGIyMzU2Yzc4MzA0Y2NiM2UwOGVkMzdmZDcyYTVhMmE0NDA0YmUzYTBjMjU1ZmM2NmU5ZGUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk3M2M2YThkYzE4YzEwZDkxYjM5NDI2YjM4ZThkNjMyYjZmYzlkMzIzMDEwZmQwOTBjNjJiYWZlNGEwMTJlNDEiLCJzZWxlY3RlZCI6Ijk3M2M2YThkYzE4YzEwZDkxYjM5NDI2YjM4ZThkNjMyYjZmYzlkMzIzMDEwZmQwOTBjNjJiYWZlNGEwMTJlNDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAwMDg1NzEzOGE4MGFkODliZDRkOWY2ZmZjODJiYTk2NTRhM2U2NmJmNjRiNDZmZDNhNjJiYWE5N2U2YzNiNGIiLCJzZWxlY3RlZCI6IjAwMDg1NzEzOGE4MGFkODliZDRkOWY2ZmZjODJiYTk2NTRhM2U2NmJmNjRiNDZmZDNhNjJiYWE5N2U2YzNiNGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxZmMwYzc4NTMzMmU4MGZiOTMxYzdhMTEzMjNmMjdhYmI0N2EwYTdmOGJiZGYyM2ZmY2EzY2FjNDY0OTdiMjFjIiwic2VsZWN0ZWQiOiIxZmMwYzc4NTMzMmU4MGZiOTMxYzdhMTEzMjNmMjdhYmI0N2EwYTdmOGJiZGYyM2ZmY2EzY2FjNDY0OTdiMjFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzZGU0NjBlZmUxN2NkODBiYmMyMjVmNWNkNzcwNDcyNTAyMTk4MTY5ODAzNzQ5ODYzYjJkM2JlNjEzM2VhZWQ0Iiwic2VsZWN0ZWQiOiIzZGU0NjBlZmUxN2NkODBiYmMyMjVmNWNkNzcwNDcyNTAyMTk4MTY5ODAzNzQ5ODYzYjJkM2JlNjEzM2VhZWQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyMTZhZmNhOGUzN2M0NjAxYWExZDgwYTE5MWRkY2RkZTNiMTVlZDcwOTYxYzIzZjQ3YjY4ZTliM2NmNTI4NzM3Iiwic2VsZWN0ZWQiOiIyMTZhZmNhOGUzN2M0NjAxYWExZDgwYTE5MWRkY2RkZTNiMTVlZDcwOTYxYzIzZjQ3YjY4ZTliM2NmNTI4NzM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNkZDk2NmIyYzNmNGVkMzgzZmRkNTMyYTBiYWRhYmUxZDEwYWNiZDJkODY0N2Q2MTZmM2RhZDI1N2QxNDg3N2IiLCJzZWxlY3RlZCI6IjNkZDk2NmIyYzNmNGVkMzgzZmRkNTMyYTBiYWRhYmUxZDEwYWNiZDJkODY0N2Q2MTZmM2RhZDI1N2QxNDg3N2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzFkNzRiNDIwZGI3MWJmOWI4NzM0YTI3Y2FkNDdjNjA2ZTNiMzJlMTU4ZDdiMGVhYWY4ODc1ZjQ2N2IwM2ZhYiIsInNlbGVjdGVkIjoiNzFkNzRiNDIwZGI3MWJmOWI4NzM0YTI3Y2FkNDdjNjA2ZTNiMzJlMTU4ZDdiMGVhYWY4ODc1ZjQ2N2IwM2ZhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjZDFmMmU4MTJlMjFjMmI2Y2UwNjcwMzJlYTdlNDlmYWM2YWJjMTU4NGVkOGRjMWI1ZGMxMGRiYmExOWM2YzVkIiwic2VsZWN0ZWQiOiJjZDFmMmU4MTJlMjFjMmI2Y2UwNjcwMzJlYTdlNDlmYWM2YWJjMTU4NGVkOGRjMWI1ZGMxMGRiYmExOWM2YzVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNDQ5NWQxM2EzZmYyZGQxZmVmMDEwOWZkZTU4YzlkMGFmZmFlYjU4NDlmZjkxNWRjOTU0YTgwYWIxNzkzM2MwNyIsInNlbGVjdGVkIjoiNDQ5NWQxM2EzZmYyZGQxZmVmMDEwOWZkZTU4YzlkMGFmZmFlYjU4NDlmZjkxNWRjOTU0YTgwYWIxNzkzM2MwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImQzMTlhY2MzMWI1YTkxMjBkNTQ2ZDYwZGNiZTFhOGQxM2IwOTkyNzIyYTIzNGQ2YzJmMmM2YjM0OThmMDg1MWUiLCJzZWxlY3RlZCI6ImQzMTlhY2MzMWI1YTkxMjBkNTQ2ZDYwZGNiZTFhOGQxM2IwOTkyNzIyYTIzNGQ2YzJmMmM2YjM0OThmMDg1MWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQyY2FiYzQxNjk2NDAzMzQ2NzhiM2FkNzE5MzY5N2Q4Y2Q0NmNkNDA0NjI4M2IwMGI3NGI5ZDIyZWYxY2FkMDUiLCJzZWxlY3RlZCI6IjQyY2FiYzQxNjk2NDAzMzQ2NzhiM2FkNzE5MzY5N2Q4Y2Q0NmNkNDA0NjI4M2IwMGI3NGI5ZDIyZWYxY2FkMDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjI3ZjUzYTAxMDFmMDk1MDZhYTY5ZTZhMjJlYjliYjRkZjRhODM4OWZiMTg5MjIwNTQ5NmVjYTU0OTNlZGRmNSIsInNlbGVjdGVkIjoiYjI3ZjUzYTAxMDFmMDk1MDZhYTY5ZTZhMjJlYjliYjRkZjRhODM4OWZiMTg5MjIwNTQ5NmVjYTU0OTNlZGRmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjJlNGRhYjk2ZTJkMWVjYWNmYTEyYTRjYmY5NGE5Y2NhYzIxY2VjMjA3ZWM5ZWE3MzE1N2NjMWUzMTE5MTZkZDUiLCJzZWxlY3RlZCI6IjJlNGRhYjk2ZTJkMWVjYWNmYTEyYTRjYmY5NGE5Y2NhYzIxY2VjMjA3ZWM5ZWE3MzE1N2NjMWUzMTE5MTZkZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYjc4YjRiMDlkNTE5MDVmNzI4ODAyMDEzYWUyODFjZTU3ZGY4ZTMyNzllN2RkNzAzOWI5MDc5OTQwY2U3NDRmIiwic2VsZWN0ZWQiOiJjYjc4YjRiMDlkNTE5MDVmNzI4ODAyMDEzYWUyODFjZTU3ZGY4ZTMyNzllN2RkNzAzOWI5MDc5OTQwY2U3NDRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZTNhMDRjYzczYmJiYmE1NGE3Mjg5MTYzNjU1YzM2NjYyMGVhN2JhMjBmNmFjZmU0MTAzMDg0NmMxNGM3Y2I2Iiwic2VsZWN0ZWQiOiI2ZTNhMDRjYzczYmJiYmE1NGE3Mjg5MTYzNjU1YzM2NjYyMGVhN2JhMjBmNmFjZmU0MTAzMDg0NmMxNGM3Y2I2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MxNzgzMzQyZTdjYmVhMmNjY2Q1ZmE5NDhhYmZmMjViYWYyNjQ1MmU5YzQyNDYwOWUxZTk4OWRjNjU0ZjVjMSIsInNlbGVjdGVkIjoiY2MxNzgzMzQyZTdjYmVhMmNjY2Q1ZmE5NDhhYmZmMjViYWYyNjQ1MmU5YzQyNDYwOWUxZTk4OWRjNjU0ZjVjMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3NDAyMTZjNGM3ZmNiMzJmYWMyNzAyNGFlMGI4MzQ5ZmRjY2NhM2RkNmYxNWI1OTkyMDhiYjlhNjhiOTFiMGYwIiwic2VsZWN0ZWQiOiI3NDAyMTZjNGM3ZmNiMzJmYWMyNzAyNGFlMGI4MzQ5ZmRjY2NhM2RkNmYxNWI1OTkyMDhiYjlhNjhiOTFiMGYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUxNmM2OTMzNjc2MTMyZWE4YmE3OWU2M2IzZjQ3MWE1ZjQ0MTJlYzQ3OWYwZjIxOTU5NTdjN2ZiM2U1YWI1NzMiLCJzZWxlY3RlZCI6ImUxNmM2OTMzNjc2MTMyZWE4YmE3OWU2M2IzZjQ3MWE1ZjQ0MTJlYzQ3OWYwZjIxOTU5NTdjN2ZiM2U1YWI1NzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OThjYTMzNDE4ZjI0YjFjNjA2NzA5YjdiMTE3YjAzM2I2ZmU3NTEyZDYwNDFmNjY5MjU0M2NhNzVkZjk4Y2UwIiwic2VsZWN0ZWQiOiI3OThjYTMzNDE4ZjI0YjFjNjA2NzA5YjdiMTE3YjAzM2I2ZmU3NTEyZDYwNDFmNjY5MjU0M2NhNzVkZjk4Y2UwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4MzU4N2RhZDc3NDcxNGNmOTE3YTc0MDRkOThmNjQyNDE3NDA3NjQyNGM1YjQ4N2Q5ZDE0Mzg4YzUwZThjOTU3Iiwic2VsZWN0ZWQiOiI4MzU4N2RhZDc3NDcxNGNmOTE3YTc0MDRkOThmNjQyNDE3NDA3NjQyNGM1YjQ4N2Q5ZDE0Mzg4YzUwZThjOTU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCIsInNlbGVjdGVkIjoiZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
