---
fileName: "[docWatcher.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileWatchers/docWatcher.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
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
<!-- id:function-returnDetails -->
A promise that resolves after the state change and any replay.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:21608c41653bcc6e45b4a31da280c103419940ff6bf148642e3374215f52fe6d -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
      if (docWatcherStatus === "starting")
        updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on("unlink", (filePath) => {
      const cancelled = writes.cancel(filePath);
      if (
        !cancelled ||
        path.dirname(filePath) ===
          path.join(templateRoot, TEMPLATE_FRAGMENTS_DIRECTORY)
      ) {
        receiveMDEvent(filePath, false, true, true);
      }
    })
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting")
        updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting")
        updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (docWatcherStatus === "starting")
        updateDocWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on`, `watcher
    .on`, `context.subscriptions.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c77461dc02fbb9c4b32c5217d95cde7433e6f9565a293d704bdcd1b4edc36802 -->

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
<!-- id:function-returnDetails -->
A promise that resolves after watch paths are updated.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8bbe759ffe926a55a255cfc80900b822da672e456d9f5d185f85aa58a0667180 -->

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
Needs review. Observed calls: `initialize`, `getDocWatchPaths`, `clearPendingWrites`, `docWatcher.unwatch`, `docWatcher.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5304af6f0a97c5df91e55df3bb6a589813a51eb97ea5d16bc9d14f35f73c0649 -->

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

<!-- odm:excluded-functions:W1siZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXMiLCIjIGdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkdldHMgdGhlIGN1cnJlbnQgZG9jdW1lbnRhdGlvbiB3YXRjaGVyIHN0YXRlLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6YWI3NWI0N2Y3MjFhY2Q2YmY1ZDQ5ZTkxYzAxMTc2ZTJjZTllNzVhOTliZThkOTAzMjhhYjRmOWZiZThjNjJlOSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IHsgc3RhdHVzOiBEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1czsgZXJyb3I_OiBzdHJpbmc7IH1cbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgc3RhdHVzIGFuZCBvcHRpb25hbCBlcnJvci5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOjA4MDJmMzczNWU1MTc5MTIwNjI4NjBmYTEzNGE5YzAzZTUwZDY4NDFiZDhkZWU3OWQ2NDk4ODg4YzBkZmJlMGYgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG5jb25zdCByZXN1bHQgPSBnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1cygpO1xuLy8gcmVzdWx0OiB7IHN0YXR1czogRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXM7IGVycm9yPzogc3RyaW5nOyB9XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6Mzc1ZjMyODQ1M2JlYTA0ZmQ5MTFmMDEzNGMxOWE3N2EyYjg0OTUxMGU1ZmNiNzJkMGNkMjQwMDRhYzBlMzk5YiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXMiLCIjIG9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDplM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxpc3RlbmVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxpc3RlbmVyLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmxpc3RlbmVyPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxpc3RlbmVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlzdGVuZXIudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4oc3RhdHVzOiBSZXR1cm5UeXBlPHR5cGVvZiBnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1cz4pID0-IHZvaWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGlzdGVuZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5saXN0ZW5lci5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saXN0ZW5lci5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlzdGVuZXIuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxpc3RlbmVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlzdGVuZXIuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGlzdGVuZXIuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxpc3RlbmVyIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiAoKSA9Jmd0OyB2b2lkXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IG9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXMobGlzdGVuZXIpO1xuLy8gcmVzdWx0OiAoKSA9PiB2b2lkXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6YjY4ZjY4YzE5ODk1MjQ0ZmRlYzJmODNhZDM0OGY5MzdjZWEwYTNkOGRlNjIyYTA0NGJhZGI3Yzk5MDQ2ZWE4OSAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYHN0YXR1c0V2ZW50cy5vbmAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjAwMDg1NzEzOGE4MGFkODliZDRkOWY2ZmZjODJiYTk2NTRhM2U2NmJmNjRiNDZmZDNhNjJiYWE5N2U2YzNiNGIgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWQiLCIjIHNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblBhdXNlcyBkb2N1bWVudGF0aW9uIGV2ZW50IHByb2Nlc3Npbmcgb3IgcmVwbGF5cyBxdWV1ZWQgZXZlbnRzIHdoZW4gcmVzdW1lZC5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzcgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dmFsdWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmJvb2xlYW48L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmFsdWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmFsdWUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-V2hldGhlciB0aGUgd2F0Y2hlciBzaG91bGQgYmUgcGF1c2VkLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhbHVlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YWx1ZSAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogUHJvbWlzZSZsdDt2b2lkJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbkEgcHJvbWlzZSB0aGF0IHJlc29sdmVzIGFmdGVyIHRoZSBzdGF0ZSBjaGFuZ2UgYW5kIGFueSByZXBsYXkuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczoyMTYwOGM0MTY1M2JjYzZlNDViNGEzMWRhMjgwYzEwMzQxOTk0MGZmNmJmMTQ4NjQyZTMzNzQyMTVmNTJmZTZkIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmF3YWl0IHNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkKHZhbHVlKTtcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDphN2MyNmViZDI3ZjZkZGQxMmU2OWRmZjlmMGY0NzcxNzQ0NzlmNWFjZWE3YWI4YmY5MzhlOTM1Njc0NGQ1ZWVmIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgdXBkYXRlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNgLCBgaXNUZW1wbGF0ZUZpbGVgLCBgZnNTdGF0YCwgYGdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzYCwgYHN0YXRzPy5pc0ZpbGVgLCBgaGFuZGxlTWFya2Rvd25FdmVudGAsIGBwYXVzZWRFdmVudHMuc3BsaWNlYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6YjZjYzFhMWI4YWM1NzVmZjE1ZWVjODg2MzM2OGRiMGNkZjdlMTQ0ZDhhMGMzMzg1NDhkMWE5NjgzOTAyYWM4MyAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIHRocm93IG1lc3NhZ2VzOiBgVGhlIGRvY3VtZW50YXRpb24gd2F0Y2hlciBpcyBub3QgYXZhaWxhYmxlLmAsIGBUaGUgZG9jdW1lbnRhdGlvbiB3YXRjaGVyIGlzIGFscmVhZHkgcmVzdW1pbmcuYCwgYFRoZSBkb2N1bWVudGF0aW9uIHdhdGNoZXIgc3RvcHBlZCB3aGlsZSByZXN1bWluZy5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOjQ0OTVkMTNhM2ZmMmRkMWZlZjAxMDlmZGU1OGM5ZDBhZmZhZWI1ODQ5ZmY5MTVkYzk1NGE4MGFiMTc5MzNjMDcgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vLi4vY29uZmlnYCwgYC4uL21hcmtkb3duYCwgYC4uL2ZpbGVTeXN0ZW1gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpkMzE5YWNjMzFiNWE5MTIwZDU0NmQ2MGRjYmUxYThkMTNiMDk5MjcyMmEyMzRkNmMyZjJjNmIzNDk4ZjA4NTFlIC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlciIsIiMgc3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5TdGFydHMgd2F0Y2hpbmcgZG9jdW1lbnRhdGlvbiBhbmQgdGVtcGxhdGUgZmlsZXMuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDpiMjdmNTNhMDEwMWYwOTUwNmFhNjllNmEyMmViOWJiNGRmNGE4Mzg5ZmIxODkyMjA1NDk2ZWNhNTQ5M2VkZGY1IC0tPlxuIyMgQXJndW1lbnRzXG4tLS1cbjwhLS0gaWQ6ZXh0ZW5kcyAtLT5cblxuPCEtLSAvaWQ6ZXh0ZW5kcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZSAtLT5cbjx0YWJsZT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk5hbWU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5UeXBlPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlJlcXVpcmVkPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLnJlcXVpcmVkIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPkRlZmF1bHQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkRlc2NyaXB0aW9uPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbnRleHQgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuY29udGV4dC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5jb250ZXh0PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmNvbnRleHQubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5jb250ZXh0LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dnNjb2RlLkV4dGVuc2lvbkNvbnRleHQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29udGV4dC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbnRleHQucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29udGV4dC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuY29udGV4dC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuY29udGV4dC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmNvbnRleHQuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGV4dGVuc2lvbiBjb250ZXh0IHVzZWQgdG8gcmVnaXN0ZXIgY2xlYW51cC48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb250ZXh0LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5jb250ZXh0IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiB2b2lkXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbnN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXIoY29udGV4dCk7XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6Mzc0ZWZmMzg4MWZjOTM1NTJmMTJlNWFkMDUzZDZhY2UxNzVmZTY1NzljZGM3MmEzYjEyOTkxNjMxOGFlMGUwYyAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGdldERvY3VtZW50YXRpb25XYXRjaFBhdGhzYCwgYHVwZGF0ZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzYCwgYGNob2tpZGFyLndhdGNoYCwgYFN0cmluZ2AsIGB3YXRjaGVyXG4gICAgLm9uKFwicmVhZHlcIiwgKCkgPT4ge1xuICAgICAgcmVhZHkgPSB0cnVlO1xuICAgICAgaWYgKGRvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzID09PSBcInN0YXJ0aW5nXCIpXG4gICAgICAgIHVwZGF0ZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzKFwid2F0Y2hpbmdcIik7XG4gICAgICByZXF1ZXN0Um9vdEluZGV4UmVmcmVzaCgpO1xuICAgIH0pXG4gICAgLm9uKFwiYWRkXCIsIChmaWxlUGF0aCkgPT4gcXVldWVXcml0ZShcImFkZFwiLCBmaWxlUGF0aCkpXG4gICAgLm9uKFwiY2hhbmdlXCIsIChmaWxlUGF0aCkgPT4gcXVldWVXcml0ZShcImNoYW5nZVwiLCBmaWxlUGF0aCkpXG4gICAgLm9uKFwidW5saW5rXCIsIChmaWxlUGF0aCkgPT4ge1xuICAgICAgY29uc3QgY2FuY2VsbGVkID0gd3JpdGVzLmNhbmNlbChmaWxlUGF0aCk7XG4gICAgICBpZiAoXG4gICAgICAgICFjYW5jZWxsZWQgfHxcbiAgICAgICAgcGF0aC5kaXJuYW1lKGZpbGVQYXRoKSA9PT1cbiAgICAgICAgICBwYXRoLmpvaW4odGVtcGxhdGVSb290LCBURU1QTEFURV9GUkFHTUVOVFNfRElSRUNUT1JZKVxuICAgICAgKSB7XG4gICAgICAgIHJlY2VpdmVNYXJrZG93bkV2ZW50KGZpbGVQYXRoLCBmYWxzZSwgdHJ1ZSwgdHJ1ZSk7XG4gICAgICB9XG4gICAgfSlcbiAgICAub25gLCBgd2F0Y2hlclxuICAgIC5vbihcInJlYWR5XCIsICgpID0-IHtcbiAgICAgIHJlYWR5ID0gdHJ1ZTtcbiAgICAgIGlmIChkb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1cyA9PT0gXCJzdGFydGluZ1wiKVxuICAgICAgICB1cGRhdGVEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1cyhcIndhdGNoaW5nXCIpO1xuICAgICAgcmVxdWVzdFJvb3RJbmRleFJlZnJlc2goKTtcbiAgICB9KVxuICAgIC5vbihcImFkZFwiLCAoZmlsZVBhdGgpID0-IHF1ZXVlV3JpdGUoXCJhZGRcIiwgZmlsZVBhdGgpKVxuICAgIC5vbihcImNoYW5nZVwiLCAoZmlsZVBhdGgpID0-IHF1ZXVlV3JpdGUoXCJjaGFuZ2VcIiwgZmlsZVBhdGgpKVxuICAgIC5vbmAsIGB3YXRjaGVyXG4gICAgLm9uKFwicmVhZHlcIiwgKCkgPT4ge1xuICAgICAgcmVhZHkgPSB0cnVlO1xuICAgICAgaWYgKGRvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzID09PSBcInN0YXJ0aW5nXCIpXG4gICAgICAgIHVwZGF0ZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzKFwid2F0Y2hpbmdcIik7XG4gICAgICByZXF1ZXN0Um9vdEluZGV4UmVmcmVzaCgpO1xuICAgIH0pXG4gICAgLm9uKFwiYWRkXCIsIChmaWxlUGF0aCkgPT4gcXVldWVXcml0ZShcImFkZFwiLCBmaWxlUGF0aCkpXG4gICAgLm9uYCwgYHdhdGNoZXJcbiAgICAub24oXCJyZWFkeVwiLCAoKSA9PiB7XG4gICAgICByZWFkeSA9IHRydWU7XG4gICAgICBpZiAoZG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXMgPT09IFwic3RhcnRpbmdcIilcbiAgICAgICAgdXBkYXRlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXMoXCJ3YXRjaGluZ1wiKTtcbiAgICAgIHJlcXVlc3RSb290SW5kZXhSZWZyZXNoKCk7XG4gICAgfSlcbiAgICAub25gLCBgd2F0Y2hlclxuICAgIC5vbmAsIGBjb250ZXh0LnN1YnNjcmlwdGlvbnMucHVzaGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjA3NDEyMmFkNDBmNTg1MjI4OTYxYTUzZmIwOWIyYWY0YmVlMGFiYmVjZmU0MTQxOWUwYmZmYTllYzg0MTk4NDYgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgY2hva2lkYXJgLCBgLi4vcGF0aHNgLCBgLi4vbWFya2Rvd25gLCBgbm9kZTpwYXRoYCwgYC4uLy4uL2NvbmZpZ2AsIGAuLi90ZW1wbGF0ZUZpbGVzYCwgYHZzY29kZWAsIGAuLi8uLi9lZGl0b3JGZWF0dXJlc2AsIGAuL3dyaXRlU3RhYmlsaXR5YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6Y2MxNzgzMzQyZTdjYmVhMmNjY2Q1ZmE5NDhhYmZmMjViYWYyNjQ1MmU5YzQyNDYwOWUxZTk4OWRjNjU0ZjVjMSAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXSxbInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXIiLCIjIHJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuVXBkYXRlcyBhbiBhY3RpdmUgZG9jdW1lbnRhdGlvbiB3YXRjaGVyIHRvIHVzZSB0aGUgY3VycmVudCBwYXRocy5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOmUxNmM2OTMzNjc2MTMyZWE4YmE3OWU2M2IzZjQ3MWE1ZjQ0MTJlYzQ3OWYwZjIxOTU5NTdjN2ZiM2U1YWI1NzMgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O3ZvaWQmZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuQSBwcm9taXNlIHRoYXQgcmVzb2x2ZXMgYWZ0ZXIgd2F0Y2ggcGF0aHMgYXJlIHVwZGF0ZWQuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo4YmJlNzU5ZmZlOTI2YTU1YTI1NWNmYzgwOTAwYjgyMmRhNjcyZTQ1NmQ5ZjVkMTg1Zjg1YWE1OGEwNjY3MTgwIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUnVuIGluc2lkZSBhbiBhc3luYyBmdW5jdGlvbi5cbmF3YWl0IHJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXIoKTtcbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDplNTQyYjljNWRiZDgzMWUwNDJiMmVlMmI0YTM1OGRlODI0NGJhNmMyOWE4YmFhMWE0OTNjNGU4ZmM4MTA1YmFkIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgaW5pdGlhbGl6ZWAsIGBnZXREb2N1bWVudGF0aW9uV2F0Y2hQYXRoc2AsIGBjbGVhclBlbmRpbmdXcml0ZXNgLCBgZG9jdW1lbnRhdGlvbldhdGNoZXIudW53YXRjaGAsIGBkb2N1bWVudGF0aW9uV2F0Y2hlci5hZGRgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpiMWE1YTFlZGIzNDRjOGIyMTA5MDYzMTIxNDFmZGU1MjdhZWViZWU0MzlmYzViZjIyMjA4NGY0ZWY0MWQ5MzA4IC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYC4uL3NjaGVkdWxpbmdgLCBgLi4vLi4vY29uZmlnYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImM0NjA2MGIzNTNhYTQ2YTU2Njk0MjUxMTg5YWRmMGIwY2FiZGUyNTNmYmFjYTJlNTJkM2Q0MDFjNWY4NmJlOTMiLCJzZWxlY3RlZCI6ImM0NjA2MGIzNTNhYTQ2YTU2Njk0MjUxMTg5YWRmMGIwY2FiZGUyNTNmYmFjYTJlNTJkM2Q0MDFjNWY4NmJlOTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhYjc1YjQ3ZjcyMWFjZDZiZjVkNDllOTFjMDExNzZlMmNlOWU3NWE5OWJlOGQ5MDMyOGFiNGY5ZmJlOGM2MmU5Iiwic2VsZWN0ZWQiOiJhYjc1YjQ3ZjcyMWFjZDZiZjVkNDllOTFjMDExNzZlMmNlOWU3NWE5OWJlOGQ5MDMyOGFiNGY5ZmJlOGM2MmU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOTUxM2FjYjk5OTFkZGEwZjU2NGQ0MDA4YWNiMWYyZGMwMjAwMzMzZDhlYzNkNjJjZWI4OGZiY2U5Y2Q4NTA1Iiwic2VsZWN0ZWQiOiJiOTUxM2FjYjk5OTFkZGEwZjU2NGQ0MDA4YWNiMWYyZGMwMjAwMzMzZDhlYzNkNjJjZWI4OGZiY2U5Y2Q4NTA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwic2VsZWN0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzNzVmMzI4NDUzYmVhMDRmZDkxMWYwMTM0YzE5YTc3YTJiODQ5NTEwZTVmY2I3MmQwY2QyNDAwNGFjMGUzOTliIiwic2VsZWN0ZWQiOiIzNzVmMzI4NDUzYmVhMDRmZDkxMWYwMTM0YzE5YTc3YTJiODQ5NTEwZTVmY2I3MmQwY2QyNDAwNGFjMGUzOTliIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjA1MzU4YTZjMTFjNjZlZThjODQ2NThlZWNiZmQ1MGYzMWU2MTE0ZTA3ZDIwMWQxNWEzOTg4OTlhNWFkNTM0YiIsInNlbGVjdGVkIjoiMjA1MzU4YTZjMTFjNjZlZThjODQ2NThlZWNiZmQ1MGYzMWU2MTE0ZTA3ZDIwMWQxNWEzOTg4OTlhNWFkNTM0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzciLCJzZWxlY3RlZCI6IjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNkZDk2NmIyYzNmNGVkMzgzZmRkNTMyYTBiYWRhYmUxZDEwYWNiZDJkODY0N2Q2MTZmM2RhZDI1N2QxNDg3N2IiLCJzZWxlY3RlZCI6IjNkZDk2NmIyYzNmNGVkMzgzZmRkNTMyYTBiYWRhYmUxZDEwYWNiZDJkODY0N2Q2MTZmM2RhZDI1N2QxNDg3N2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIxNjA4YzQxNjUzYmNjNmU0NWI0YTMxZGEyODBjMTAzNDE5OTQwZmY2YmYxNDg2NDJlMzM3NDIxNWY1MmZlNmQiLCJzZWxlY3RlZCI6IjIxNjA4YzQxNjUzYmNjNmU0NWI0YTMxZGEyODBjMTAzNDE5OTQwZmY2YmYxNDg2NDJlMzM3NDIxNWY1MmZlNmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImE3YzI2ZWJkMjdmNmRkZDEyZTY5ZGZmOWYwZjQ3NzE3NDQ3OWY1YWNlYTdhYjhiZjkzOGU5MzU2NzQ0ZDVlZWYiLCJzZWxlY3RlZCI6ImE3YzI2ZWJkMjdmNmRkZDEyZTY5ZGZmOWYwZjQ3NzE3NDQ3OWY1YWNlYTdhYjhiZjkzOGU5MzU2NzQ0ZDVlZWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNmNjMWExYjhhYzU3NWZmMTVlZWM4ODYzMzY4ZGIwY2RmN2UxNDRkOGEwYzMzODU0OGQxYTk2ODM5MDJhYzgzIiwic2VsZWN0ZWQiOiJiNmNjMWExYjhhYzU3NWZmMTVlZWM4ODYzMzY4ZGIwY2RmN2UxNDRkOGEwYzMzODU0OGQxYTk2ODM5MDJhYzgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI0NDk1ZDEzYTNmZjJkZDFmZWYwMTA5ZmRlNThjOWQwYWZmYWViNTg0OWZmOTE1ZGM5NTRhODBhYjE3OTMzYzA3Iiwic2VsZWN0ZWQiOiI0NDk1ZDEzYTNmZjJkZDFmZWYwMTA5ZmRlNThjOWQwYWZmYWViNTg0OWZmOTE1ZGM5NTRhODBhYjE3OTMzYzA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJkMzE5YWNjMzFiNWE5MTIwZDU0NmQ2MGRjYmUxYThkMTNiMDk5MjcyMmEyMzRkNmMyZjJjNmIzNDk4ZjA4NTFlIiwic2VsZWN0ZWQiOiJkMzE5YWNjMzFiNWE5MTIwZDU0NmQ2MGRjYmUxYThkMTNiMDk5MjcyMmEyMzRkNmMyZjJjNmIzNDk4ZjA4NTFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjIyMTc1ZmZiMGU3ZjlmZmRkYjI2MWNlMWI2MjU1ZTY1ZGJjODA4YTI4MmZmNzQwNzBmZTdkMDY2ZGIzYWZkZTkiLCJzZWxlY3RlZCI6IjIyMTc1ZmZiMGU3ZjlmZmRkYjI2MWNlMWI2MjU1ZTY1ZGJjODA4YTI4MmZmNzQwNzBmZTdkMDY2ZGIzYWZkZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImIyN2Y1M2EwMTAxZjA5NTA2YWE2OWU2YTIyZWI5YmI0ZGY0YTgzODlmYjE4OTIyMDU0OTZlY2E1NDkzZWRkZjUiLCJzZWxlY3RlZCI6ImIyN2Y1M2EwMTAxZjA5NTA2YWE2OWU2YTIyZWI5YmI0ZGY0YTgzODlmYjE4OTIyMDU0OTZlY2E1NDkzZWRkZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmU0ZGFiOTZlMmQxZWNhY2ZhMTJhNGNiZjk0YTljY2FjMjFjZWMyMDdlYzllYTczMTU3Y2MxZTMxMTkxNmRkNSIsInNlbGVjdGVkIjoiMmU0ZGFiOTZlMmQxZWNhY2ZhMTJhNGNiZjk0YTljY2FjMjFjZWMyMDdlYzllYTczMTU3Y2MxZTMxMTkxNmRkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzc0ZWZmMzg4MWZjOTM1NTJmMTJlNWFkMDUzZDZhY2UxNzVmZTY1NzljZGM3MmEzYjEyOTkxNjMxOGFlMGUwYyIsInNlbGVjdGVkIjoiMzc0ZWZmMzg4MWZjOTM1NTJmMTJlNWFkMDUzZDZhY2UxNzVmZTY1NzljZGM3MmEzYjEyOTkxNjMxOGFlMGUwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwNzQxMjJhZDQwZjU4NTIyODk2MWE1M2ZiMDliMmFmNGJlZTBhYmJlY2ZlNDE0MTllMGJmZmE5ZWM4NDE5ODQ2Iiwic2VsZWN0ZWQiOiIwNzQxMjJhZDQwZjU4NTIyODk2MWE1M2ZiMDliMmFmNGJlZTBhYmJlY2ZlNDE0MTllMGJmZmE5ZWM4NDE5ODQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMTc4MzM0MmU3Y2JlYTJjY2NkNWZhOTQ4YWJmZjI1YmFmMjY0NTJlOWM0MjQ2MDllMWU5ODlkYzY1NGY1YzEiLCJzZWxlY3RlZCI6ImNjMTc4MzM0MmU3Y2JlYTJjY2NkNWZhOTQ4YWJmZjI1YmFmMjY0NTJlOWM0MjQ2MDllMWU5ODlkYzY1NGY1YzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjY2E3ZTY1NDg0ODZmMmRlNjg3MzJhMDkzYWU3ZTY2N2M4Yzk2M2EyOWE4MDgzZjYyNWU5ZTM1MmY2NTc5NTAzIiwic2VsZWN0ZWQiOiJjY2E3ZTY1NDg0ODZmMmRlNjg3MzJhMDkzYWU3ZTY2N2M4Yzk2M2EyOWE4MDgzZjYyNWU5ZTM1MmY2NTc5NTAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlMTZjNjkzMzY3NjEzMmVhOGJhNzllNjNiM2Y0NzFhNWY0NDEyZWM0NzlmMGYyMTk1OTU3YzdmYjNlNWFiNTczIiwic2VsZWN0ZWQiOiJlMTZjNjkzMzY3NjEzMmVhOGJhNzllNjNiM2Y0NzFhNWY0NDEyZWM0NzlmMGYyMTk1OTU3YzdmYjNlNWFiNTczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhiYmU3NTlmZmU5MjZhNTVhMjU1Y2ZjODA5MDBiODIyZGE2NzJlNDU2ZDlmNWQxODVmODVhYTU4YTA2NjcxODAiLCJzZWxlY3RlZCI6IjhiYmU3NTlmZmU5MjZhNTVhMjU1Y2ZjODA5MDBiODIyZGE2NzJlNDU2ZDlmNWQxODVmODVhYTU4YTA2NjcxODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNTQyYjljNWRiZDgzMWUwNDJiMmVlMmI0YTM1OGRlODI0NGJhNmMyOWE4YmFhMWE0OTNjNGU4ZmM4MTA1YmFkIiwic2VsZWN0ZWQiOiJlNTQyYjljNWRiZDgzMWUwNDJiMmVlMmI0YTM1OGRlODI0NGJhNmMyOWE4YmFhMWE0OTNjNGU4ZmM4MTA1YmFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIxYTVhMWVkYjM0NGM4YjIxMDkwNjMxMjE0MWZkZTUyN2FlZWJlZTQzOWZjNWJmMjIyMDg0ZjRlZjQxZDkzMDgiLCJzZWxlY3RlZCI6ImIxYTVhMWVkYjM0NGM4YjIxMDkwNjMxMjE0MWZkZTUyN2FlZWJlZTQzOWZjNWJmMjIyMDg0ZjRlZjQxZDkzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCIsInNlbGVjdGVkIjoiZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjcwNTk0N2Y5Zjc3MDgyNGEyZGU2MDkwZTU4ZDgzMjdmNGFlMTgzOWZkMTUzY2I0MjBiZTA2ODBjMWI3MGNjOTEiLCJzZWxlY3RlZCI6IjcwNTk0N2Y5Zjc3MDgyNGEyZGU2MDkwZTU4ZDgzMjdmNGFlMTgzOWZkMTUzY2I0MjBiZTA2ODBjMWI3MGNjOTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNmQzNjY0NTA2YTk2MGM4MTI5MDcxMjAwNWQ3NzY4NmNkMTM1YjBjYTM4MzA1Nzk4M2UzZTZhMmY2ODYyNTQ5OSIsInNlbGVjdGVkIjoiNmQzNjY0NTA2YTk2MGM4MTI5MDcxMjAwNWQ3NzY4NmNkMTM1YjBjYTM4MzA1Nzk4M2UzZTZhMmY2ODYyNTQ5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJzZWxlY3RlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjY4ZjY4YzE5ODk1MjQ0ZmRlYzJmODNhZDM0OGY5MzdjZWEwYTNkOGRlNjIyYTA0NGJhZGI3Yzk5MDQ2ZWE4OSIsInNlbGVjdGVkIjoiYjY4ZjY4YzE5ODk1MjQ0ZmRlYzJmODNhZDM0OGY5MzdjZWEwYTNkOGRlNjIyYTA0NGJhZGI3Yzk5MDQ2ZWE4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMDA4NTcxMzhhODBhZDg5YmQ0ZDlmNmZmYzgyYmE5NjU0YTNlNjZiZjY0YjQ2ZmQzYTYyYmFhOTdlNmMzYjRiIiwic2VsZWN0ZWQiOiIwMDA4NTcxMzhhODBhZDg5YmQ0ZDlmNmZmYzgyYmE5NjU0YTNlNjZiZjY0YjQ2ZmQzYTYyYmFhOTdlNmMzYjRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxOTEzOTJiM2ExYTBjODgyYzhlMjlmZWJiNjE3ZjcyZDlhZmYwOWJhOTEyMDhmNGViYTVjNzllMjcxNWMzZDhjIiwic2VsZWN0ZWQiOiIxOTEzOTJiM2ExYTBjODgyYzhlMjlmZWJiNjE3ZjcyZDlhZmYwOWJhOTEyMDhmNGViYTVjNzllMjcxNWMzZDhjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhYjc1YjQ3ZjcyMWFjZDZiZjVkNDllOTFjMDExNzZlMmNlOWU3NWE5OWJlOGQ5MDMyOGFiNGY5ZmJlOGM2MmU5Iiwic2VsZWN0ZWQiOiJhYjc1YjQ3ZjcyMWFjZDZiZjVkNDllOTFjMDExNzZlMmNlOWU3NWE5OWJlOGQ5MDMyOGFiNGY5ZmJlOGM2MmU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYjk1MTNhY2I5OTkxZGRhMGY1NjRkNDAwOGFjYjFmMmRjMDIwMDMzM2Q4ZWMzZDYyY2ViODhmYmNlOWNkODUwNSIsInNlbGVjdGVkIjoiYjk1MTNhY2I5OTkxZGRhMGY1NjRkNDAwOGFjYjFmMmRjMDIwMDMzM2Q4ZWMzZDYyY2ViODhmYmNlOWNkODUwNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjA4MDJmMzczNWU1MTc5MTIwNjI4NjBmYTEzNGE5YzAzZTUwZDY4NDFiZDhkZWU3OWQ2NDk4ODg4YzBkZmJlMGYiLCJzZWxlY3RlZCI6IjA4MDJmMzczNWU1MTc5MTIwNjI4NjBmYTEzNGE5YzAzZTUwZDY4NDFiZDhkZWU3OWQ2NDk4ODg4YzBkZmJlMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkMGM1NzUxM2YyYmI0NThkZjRjZjE2YzI4Y2Q4ZGRjYWQ3MjljODljNzYwMzA2YjIzZWI2ODhmZTM4YTc2NmJjIiwic2VsZWN0ZWQiOiJkMGM1NzUxM2YyYmI0NThkZjRjZjE2YzI4Y2Q4ZGRjYWQ3MjljODljNzYwMzA2YjIzZWI2ODhmZTM4YTc2NmJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsInNlbGVjdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmYwOWMxNGJkNjg4YzkwODUwNmEzMGJiNjg1MzMyY2JkZmY4NGI1ZTdkZDA1ZmJjMDE1MzUwNGY1ZjgwMDc4ZSIsInNlbGVjdGVkIjoiNmYwOWMxNGJkNjg4YzkwODUwNmEzMGJiNjg1MzMyY2JkZmY4NGI1ZTdkZDA1ZmJjMDE1MzUwNGY1ZjgwMDc4ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxYzBhNjUyYTlmMjYwZWUyMGQ5MjI0YjA1YWVkN2MxZDRmZDJmNmUxMTRlNGRmYjBiNGZlM2VlZGQ5MTZjMjAwIiwic2VsZWN0ZWQiOiIxYzBhNjUyYTlmMjYwZWUyMGQ5MjI0YjA1YWVkN2MxZDRmZDJmNmUxMTRlNGRmYjBiNGZlM2VlZGQ5MTZjMjAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDJlMzMzOTVlMGIyNzJiZjQyMTAzZmJiYjJhMWIzNmY2NTRiMDExMmZhNjM5MjQ1NjcwZTc2MDE0MzM1YmYxOCIsInNlbGVjdGVkIjoiNDJlMzMzOTVlMGIyNzJiZjQyMTAzZmJiYjJhMWIzNmY2NTRiMDExMmZhNjM5MjQ1NjcwZTc2MDE0MzM1YmYxOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMTViYzQ0YmZlZGRkN2VlNmIyYzE1MzM0MTM1NDE3ZTZiODBjNGNmNDFlNzAxYjU0OTlkZTYzNDJkYTM2NDVmIiwic2VsZWN0ZWQiOiJkMTViYzQ0YmZlZGRkN2VlNmIyYzE1MzM0MTM1NDE3ZTZiODBjNGNmNDFlNzAxYjU0OTlkZTYzNDJkYTM2NDVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU2MjZmNjcwZThkYjIzNTZjNzgzMDRjY2IzZTA4ZWQzN2ZkNzJhNWEyYTQ0MDRiZTNhMGMyNTVmYzY2ZTlkZTEiLCJzZWxlY3RlZCI6ImU2MjZmNjcwZThkYjIzNTZjNzgzMDRjY2IzZTA4ZWQzN2ZkNzJhNWEyYTQ0MDRiZTNhMGMyNTVmYzY2ZTlkZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTczYzZhOGRjMThjMTBkOTFiMzk0MjZiMzhlOGQ2MzJiNmZjOWQzMjMwMTBmZDA5MGM2MmJhZmU0YTAxMmU0MSIsInNlbGVjdGVkIjoiOTczYzZhOGRjMThjMTBkOTFiMzk0MjZiMzhlOGQ2MzJiNmZjOWQzMjMwMTBmZDA5MGM2MmJhZmU0YTAxMmU0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDAwODU3MTM4YTgwYWQ4OWJkNGQ5ZjZmZmM4MmJhOTY1NGEzZTY2YmY2NGI0NmZkM2E2MmJhYTk3ZTZjM2I0YiIsInNlbGVjdGVkIjoiMDAwODU3MTM4YTgwYWQ4OWJkNGQ5ZjZmZmM4MmJhOTY1NGEzZTY2YmY2NGI0NmZkM2E2MmJhYTk3ZTZjM2I0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2NXYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjFmYzBjNzg1MzMyZTgwZmI5MzFjN2ExMTMyM2YyN2FiYjQ3YTBhN2Y4YmJkZjIzZmZjYTNjYWM0NjQ5N2IyMWMiLCJzZWxlY3RlZCI6IjFmYzBjNzg1MzMyZTgwZmI5MzFjN2ExMTMyM2YyN2FiYjQ3YTBhN2Y4YmJkZjIzZmZjYTNjYWM0NjQ5N2IyMWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY1dhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjNkZTQ2MGVmZTE3Y2Q4MGJiYzIyNWY1Y2Q3NzA0NzI1MDIxOTgxNjk4MDM3NDk4NjNiMmQzYmU2MTMzZWFlZDQiLCJzZWxlY3RlZCI6IjNkZTQ2MGVmZTE3Y2Q4MGJiYzIyNWY1Y2Q3NzA0NzI1MDIxOTgxNjk4MDM3NDk4NjNiMmQzYmU2MTMzZWFlZDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzciLCJzZWxlY3RlZCI6IjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2RkOTY2YjJjM2Y0ZWQzODNmZGQ1MzJhMGJhZGFiZTFkMTBhY2JkMmQ4NjQ3ZDYxNmYzZGFkMjU3ZDE0ODc3YiIsInNlbGVjdGVkIjoiM2RkOTY2YjJjM2Y0ZWQzODNmZGQ1MzJhMGJhZGFiZTFkMTBhY2JkMmQ4NjQ3ZDYxNmYzZGFkMjU3ZDE0ODc3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyMTYwOGM0MTY1M2JjYzZlNDViNGEzMWRhMjgwYzEwMzQxOTk0MGZmNmJmMTQ4NjQyZTMzNzQyMTVmNTJmZTZkIiwic2VsZWN0ZWQiOiIyMTYwOGM0MTY1M2JjYzZlNDViNGEzMWRhMjgwYzEwMzQxOTk0MGZmNmJmMTQ4NjQyZTMzNzQyMTVmNTJmZTZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzFkNzRiNDIwZGI3MWJmOWI4NzM0YTI3Y2FkNDdjNjA2ZTNiMzJlMTU4ZDdiMGVhYWY4ODc1ZjQ2N2IwM2ZhYiIsInNlbGVjdGVkIjoiNzFkNzRiNDIwZGI3MWJmOWI4NzM0YTI3Y2FkNDdjNjA2ZTNiMzJlMTU4ZDdiMGVhYWY4ODc1ZjQ2N2IwM2ZhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjZDFmMmU4MTJlMjFjMmI2Y2UwNjcwMzJlYTdlNDlmYWM2YWJjMTU4NGVkOGRjMWI1ZGMxMGRiYmExOWM2YzVkIiwic2VsZWN0ZWQiOiJjZDFmMmU4MTJlMjFjMmI2Y2UwNjcwMzJlYTdlNDlmYWM2YWJjMTU4NGVkOGRjMWI1ZGMxMGRiYmExOWM2YzVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNDQ5NWQxM2EzZmYyZGQxZmVmMDEwOWZkZTU4YzlkMGFmZmFlYjU4NDlmZjkxNWRjOTU0YTgwYWIxNzkzM2MwNyIsInNlbGVjdGVkIjoiNDQ5NWQxM2EzZmYyZGQxZmVmMDEwOWZkZTU4YzlkMGFmZmFlYjU4NDlmZjkxNWRjOTU0YTgwYWIxNzkzM2MwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY1dhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImQzMTlhY2MzMWI1YTkxMjBkNTQ2ZDYwZGNiZTFhOGQxM2IwOTkyNzIyYTIzNGQ2YzJmMmM2YjM0OThmMDg1MWUiLCJzZWxlY3RlZCI6ImQzMTlhY2MzMWI1YTkxMjBkNTQ2ZDYwZGNiZTFhOGQxM2IwOTkyNzIyYTIzNGQ2YzJmMmM2YjM0OThmMDg1MWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2NXYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQyY2FiYzQxNjk2NDAzMzQ2NzhiM2FkNzE5MzY5N2Q4Y2Q0NmNkNDA0NjI4M2IwMGI3NGI5ZDIyZWYxY2FkMDUiLCJzZWxlY3RlZCI6IjQyY2FiYzQxNjk2NDAzMzQ2NzhiM2FkNzE5MzY5N2Q4Y2Q0NmNkNDA0NjI4M2IwMGI3NGI5ZDIyZWYxY2FkMDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjI3ZjUzYTAxMDFmMDk1MDZhYTY5ZTZhMjJlYjliYjRkZjRhODM4OWZiMTg5MjIwNTQ5NmVjYTU0OTNlZGRmNSIsInNlbGVjdGVkIjoiYjI3ZjUzYTAxMDFmMDk1MDZhYTY5ZTZhMjJlYjliYjRkZjRhODM4OWZiMTg5MjIwNTQ5NmVjYTU0OTNlZGRmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjJlNGRhYjk2ZTJkMWVjYWNmYTEyYTRjYmY5NGE5Y2NhYzIxY2VjMjA3ZWM5ZWE3MzE1N2NjMWUzMTE5MTZkZDUiLCJzZWxlY3RlZCI6IjJlNGRhYjk2ZTJkMWVjYWNmYTEyYTRjYmY5NGE5Y2NhYzIxY2VjMjA3ZWM5ZWE3MzE1N2NjMWUzMTE5MTZkZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImNiNzhiNGIwOWQ1MTkwNWY3Mjg4MDIwMTNhZTI4MWNlNTdkZjhlMzI3OWU3ZGQ3MDM5YjkwNzk5NDBjZTc0NGYiLCJzZWxlY3RlZCI6ImNiNzhiNGIwOWQ1MTkwNWY3Mjg4MDIwMTNhZTI4MWNlNTdkZjhlMzI3OWU3ZGQ3MDM5YjkwNzk5NDBjZTc0NGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImM3NzQ2MWRjMDJmYmI5YzRiMzJjNTIxN2Q5NWNkZTc0MzNlNmY5NTY1YTI5M2Q3MDRiZGNkMWI0ZWRjMzY4MDIiLCJzZWxlY3RlZCI6IjliODJlN2VlMDlmODBlZGNiZTM5ODM4OTYwY2U2MzJjOGZiMmFjNzY4N2E1M2RkZGU2NmJjODBiMDM2YmE1NWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY1dhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzE3ODMzNDJlN2NiZWEyY2NjZDVmYTk0OGFiZmYyNWJhZjI2NDUyZTljNDI0NjA5ZTFlOTg5ZGM2NTRmNWMxIiwic2VsZWN0ZWQiOiJjYzE3ODMzNDJlN2NiZWEyY2NjZDVmYTk0OGFiZmYyNWJhZjI2NDUyZTljNDI0NjA5ZTFlOTg5ZGM2NTRmNWMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc0MDIxNmM0YzdmY2IzMmZhYzI3MDI0YWUwYjgzNDlmZGNjY2EzZGQ2ZjE1YjU5OTIwOGJiOWE2OGI5MWIwZjAiLCJzZWxlY3RlZCI6Ijc0MDIxNmM0YzdmY2IzMmZhYzI3MDI0YWUwYjgzNDlmZGNjY2EzZGQ2ZjE1YjU5OTIwOGJiOWE2OGI5MWIwZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTE2YzY5MzM2NzYxMzJlYThiYTc5ZTYzYjNmNDcxYTVmNDQxMmVjNDc5ZjBmMjE5NTk1N2M3ZmIzZTVhYjU3MyIsInNlbGVjdGVkIjoiZTE2YzY5MzM2NzYxMzJlYThiYTc5ZTYzYjNmNDcxYTVmNDQxMmVjNDc5ZjBmMjE5NTk1N2M3ZmIzZTVhYjU3MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhiYmU3NTlmZmU5MjZhNTVhMjU1Y2ZjODA5MDBiODIyZGE2NzJlNDU2ZDlmNWQxODVmODVhYTU4YTA2NjcxODAiLCJzZWxlY3RlZCI6IjhiYmU3NTlmZmU5MjZhNTVhMjU1Y2ZjODA5MDBiODIyZGE2NzJlNDU2ZDlmNWQxODVmODVhYTU4YTA2NjcxODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzk4Y2EzMzQxOGYyNGIxYzYwNjcwOWI3YjExN2IwMzNiNmZlNzUxMmQ2MDQxZjY2OTI1NDNjYTc1ZGY5OGNlMCIsInNlbGVjdGVkIjoiNzk4Y2EzMzQxOGYyNGIxYzYwNjcwOWI3YjExN2IwMzNiNmZlNzUxMmQ2MDQxZjY2OTI1NDNjYTc1ZGY5OGNlMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTMwNGFmNmYwYTk3YzVkZjkxZTU1ZGYzYmI2YTU4OTgxM2E1MWViOTdlYTVkMTZiYzlkMTRmMzVmNzNjMDY0OSIsInNlbGVjdGVkIjoiNTMwNGFmNmYwYTk3YzVkZjkxZTU1ZGYzYmI2YTU4OTgxM2E1MWViOTdlYTVkMTZiYzlkMTRmMzVmNzNjMDY0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2NXYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImZjODM5MmY3ZmNkNTM1YmE2ZDEzMDA4N2FlMzU4YjIyZmY3NTY0M2IwZGMwMzBkMjBlODQxOTdmMDQ1MTQ1YTAiLCJzZWxlY3RlZCI6ImZjODM5MmY3ZmNkNTM1YmE2ZDEzMDA4N2FlMzU4YjIyZmY3NTY0M2IwZGMwMzBkMjBlODQxOTdmMDQ1MTQ1YTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY1dhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
