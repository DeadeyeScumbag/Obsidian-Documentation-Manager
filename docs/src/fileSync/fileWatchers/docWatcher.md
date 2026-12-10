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
# getDocumentationWatcherStatus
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
const result = getDocumentationWatcherStatus();
// result: { status: DocumentationWatcherStatus; error?: string; }
```
<!-- /id:example -->
<!-- odm:example-hash:375f328453bea04fd911f0134c19a77a2b849510e5fcb72d0cd24004ac0e399b -->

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


# onDidChangeDocumentationWatcherStatus
---
<!-- id:functionDescription -->

<!-- /id:functionDescription -->
<!-- odm:description-hash:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 -->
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
<td style="vertical-align: middle; text-align: center;"><code>(status: ReturnType<typeof getDocumentationWatcherStatus>) => void</code></td>
<!-- /id:propsTable.listener.type -->
<!-- id:propsTable.listener.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.listener.req -->
<!-- id:propsTable.listener.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.listener.default -->
<!-- id:propsTable.listener.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.listener.desciption -->
</tr>
<!-- /id:propsTable.listener -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// listener: (status: ReturnType<typeof getDocumentationWatcherStatus>) => void (required)
const result = onDidChangeDocumentationWatcherStatus(listener);
// result: () => void
```
<!-- /id:example -->
<!-- odm:example-hash:f176e0e72df3b32a9545ea25db31d31d75a6af50aadef02f18f31633f5c71acf -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->


---
<br>
<br>


# setDocumentationWatcherPaused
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
// value: boolean (required) - Whether the watcher should be paused.
await setDocumentationWatcherPaused(value);
```
<!-- /id:example -->
<!-- odm:example-hash:77d444ddbaf8a38388437b8bf733f628af533b87abc969cff6239f3bb3965612 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `updateDocumentationWatcherStatus`, `isTemplateFile`, `fsStat`, `getDocumentationWatcherStatus`, `stats?.isFile`, `handleMarkdownEvent`, `pausedEvents.splice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b6cc1a1b8ac575ff15eec8863368db0cdf7e144d8a0c338548d1a9683902ac83 -->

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


# startDocumentationWatcher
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
// context: vscode.ExtensionContext (required) - The extension context used to register cleanup.
startDocumentationWatcher(context);
```
<!-- /id:example -->
<!-- odm:example-hash:01078a3a44c6f0cad95f98416591b54c87e7a42cd7e1344297c3ad06cf7a3739 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDocumentationWatchPaths`, `updateDocumentationWatcherStatus`, `chokidar.watch`, `String`, `watcher
    .on("ready", () => {
      ready = true;
      if (documentationWatcherStatus === "starting")
        updateDocumentationWatcherStatus("watching");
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
        receiveMarkdownEvent(filePath, false, true, true);
      }
    })
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (documentationWatcherStatus === "starting")
        updateDocumentationWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on("change", (filePath) => queueWrite("change", filePath))
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (documentationWatcherStatus === "starting")
        updateDocumentationWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on("add", (filePath) => queueWrite("add", filePath))
    .on`, `watcher
    .on("ready", () => {
      ready = true;
      if (documentationWatcherStatus === "starting")
        updateDocumentationWatcherStatus("watching");
      requestRootIndexRefresh();
    })
    .on`, `watcher
    .on`, `context.subscriptions.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:074122ad40f585228961a53fb09b2af4bee0abbecfe41419e0bffa9ec8419846 -->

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


# reconfigureDocumentationWatcher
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
await reconfigureDocumentationWatcher();
```
<!-- /id:example -->
<!-- odm:example-hash:e542b9c5dbd831e042b2ee2b4a358de8244ba6c29a8baa1a493c4e8fc8105bad -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initialize`, `getDocumentationWatchPaths`, `clearPendingWrites`, `documentationWatcher.unwatch`, `documentationWatcher.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b1a5a1edb344c8b210906312141fde527aeebee439fc5bf222084f4ef41d9308 -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImM0NjA2MGIzNTNhYTQ2YTU2Njk0MjUxMTg5YWRmMGIwY2FiZGUyNTNmYmFjYTJlNTJkM2Q0MDFjNWY4NmJlOTMiLCJzZWxlY3RlZCI6ImM0NjA2MGIzNTNhYTQ2YTU2Njk0MjUxMTg5YWRmMGIwY2FiZGUyNTNmYmFjYTJlNTJkM2Q0MDFjNWY4NmJlOTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhYjc1YjQ3ZjcyMWFjZDZiZjVkNDllOTFjMDExNzZlMmNlOWU3NWE5OWJlOGQ5MDMyOGFiNGY5ZmJlOGM2MmU5Iiwic2VsZWN0ZWQiOiJhYjc1YjQ3ZjcyMWFjZDZiZjVkNDllOTFjMDExNzZlMmNlOWU3NWE5OWJlOGQ5MDMyOGFiNGY5ZmJlOGM2MmU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJiOTUxM2FjYjk5OTFkZGEwZjU2NGQ0MDA4YWNiMWYyZGMwMjAwMzMzZDhlYzNkNjJjZWI4OGZiY2U5Y2Q4NTA1Iiwic2VsZWN0ZWQiOiJiOTUxM2FjYjk5OTFkZGEwZjU2NGQ0MDA4YWNiMWYyZGMwMjAwMzMzZDhlYzNkNjJjZWI4OGZiY2U5Y2Q4NTA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwic2VsZWN0ZWQiOiIwODAyZjM3MzVlNTE3OTEyMDYyODYwZmExMzRhOWMwM2U1MGQ2ODQxYmQ4ZGVlNzlkNjQ5ODg4OGMwZGZiZTBmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzNzVmMzI4NDUzYmVhMDRmZDkxMWYwMTM0YzE5YTc3YTJiODQ5NTEwZTVmY2I3MmQwY2QyNDAwNGFjMGUzOTliIiwic2VsZWN0ZWQiOiIzNzVmMzI4NDUzYmVhMDRmZDkxMWYwMTM0YzE5YTc3YTJiODQ5NTEwZTVmY2I3MmQwY2QyNDAwNGFjMGUzOTliIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjA1MzU4YTZjMTFjNjZlZThjODQ2NThlZWNiZmQ1MGYzMWU2MTE0ZTA3ZDIwMWQxNWEzOTg4OTlhNWFkNTM0YiIsInNlbGVjdGVkIjoiMjA1MzU4YTZjMTFjNjZlZThjODQ2NThlZWNiZmQ1MGYzMWU2MTE0ZTA3ZDIwMWQxNWEzOTg4OTlhNWFkNTM0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzciLCJzZWxlY3RlZCI6IjIxNmFmY2E4ZTM3YzQ2MDFhYTFkODBhMTkxZGRjZGRlM2IxNWVkNzA5NjFjMjNmNDdiNjhlOWIzY2Y1Mjg3MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjNkZDk2NmIyYzNmNGVkMzgzZmRkNTMyYTBiYWRhYmUxZDEwYWNiZDJkODY0N2Q2MTZmM2RhZDI1N2QxNDg3N2IiLCJzZWxlY3RlZCI6IjNkZDk2NmIyYzNmNGVkMzgzZmRkNTMyYTBiYWRhYmUxZDEwYWNiZDJkODY0N2Q2MTZmM2RhZDI1N2QxNDg3N2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIxNjA4YzQxNjUzYmNjNmU0NWI0YTMxZGEyODBjMTAzNDE5OTQwZmY2YmYxNDg2NDJlMzM3NDIxNWY1MmZlNmQiLCJzZWxlY3RlZCI6IjIxNjA4YzQxNjUzYmNjNmU0NWI0YTMxZGEyODBjMTAzNDE5OTQwZmY2YmYxNDg2NDJlMzM3NDIxNWY1MmZlNmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc3ZDQ0NGRkYmFmOGEzODM4ODQzN2I4YmY3MzNmNjI4YWY1MzNiODdhYmM5NjljZmY2MjM5ZjNiYjM5NjU2MTIiLCJzZWxlY3RlZCI6Ijc3ZDQ0NGRkYmFmOGEzODM4ODQzN2I4YmY3MzNmNjI4YWY1MzNiODdhYmM5NjljZmY2MjM5ZjNiYjM5NjU2MTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXREb2N1bWVudGF0aW9uV2F0Y2hlclBhdXNlZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNmNjMWExYjhhYzU3NWZmMTVlZWM4ODYzMzY4ZGIwY2RmN2UxNDRkOGEwYzMzODU0OGQxYTk2ODM5MDJhYzgzIiwic2VsZWN0ZWQiOiJiNmNjMWExYjhhYzU3NWZmMTVlZWM4ODYzMzY4ZGIwY2RmN2UxNDRkOGEwYzMzODU0OGQxYTk2ODM5MDJhYzgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI0NDk1ZDEzYTNmZjJkZDFmZWYwMTA5ZmRlNThjOWQwYWZmYWViNTg0OWZmOTE1ZGM5NTRhODBhYjE3OTMzYzA3Iiwic2VsZWN0ZWQiOiI0NDk1ZDEzYTNmZjJkZDFmZWYwMTA5ZmRlNThjOWQwYWZmYWViNTg0OWZmOTE1ZGM5NTRhODBhYjE3OTMzYzA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldERvY3VtZW50YXRpb25XYXRjaGVyUGF1c2VkXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJkMzE5YWNjMzFiNWE5MTIwZDU0NmQ2MGRjYmUxYThkMTNiMDk5MjcyMmEyMzRkNmMyZjJjNmIzNDk4ZjA4NTFlIiwic2VsZWN0ZWQiOiJkMzE5YWNjMzFiNWE5MTIwZDU0NmQ2MGRjYmUxYThkMTNiMDk5MjcyMmEyMzRkNmMyZjJjNmIzNDk4ZjA4NTFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RG9jdW1lbnRhdGlvbldhdGNoZXJQYXVzZWRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjIyMTc1ZmZiMGU3ZjlmZmRkYjI2MWNlMWI2MjU1ZTY1ZGJjODA4YTI4MmZmNzQwNzBmZTdkMDY2ZGIzYWZkZTkiLCJzZWxlY3RlZCI6IjIyMTc1ZmZiMGU3ZjlmZmRkYjI2MWNlMWI2MjU1ZTY1ZGJjODA4YTI4MmZmNzQwNzBmZTdkMDY2ZGIzYWZkZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImIyN2Y1M2EwMTAxZjA5NTA2YWE2OWU2YTIyZWI5YmI0ZGY0YTgzODlmYjE4OTIyMDU0OTZlY2E1NDkzZWRkZjUiLCJzZWxlY3RlZCI6ImIyN2Y1M2EwMTAxZjA5NTA2YWE2OWU2YTIyZWI5YmI0ZGY0YTgzODlmYjE4OTIyMDU0OTZlY2E1NDkzZWRkZjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmU0ZGFiOTZlMmQxZWNhY2ZhMTJhNGNiZjk0YTljY2FjMjFjZWMyMDdlYzllYTczMTU3Y2MxZTMxMTkxNmRkNSIsInNlbGVjdGVkIjoiMmU0ZGFiOTZlMmQxZWNhY2ZhMTJhNGNiZjk0YTljY2FjMjFjZWMyMDdlYzllYTczMTU3Y2MxZTMxMTkxNmRkNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDEwNzhhM2E0NGM2ZjBjYWQ5NWY5ODQxNjU5MWI1NGM4N2U3YTQyY2Q3ZTEzNDQyOTdjM2FkMDZjZjdhMzczOSIsInNlbGVjdGVkIjoiMDEwNzhhM2E0NGM2ZjBjYWQ5NWY5ODQxNjU5MWI1NGM4N2U3YTQyY2Q3ZTEzNDQyOTdjM2FkMDZjZjdhMzczOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwNzQxMjJhZDQwZjU4NTIyODk2MWE1M2ZiMDliMmFmNGJlZTBhYmJlY2ZlNDE0MTllMGJmZmE5ZWM4NDE5ODQ2Iiwic2VsZWN0ZWQiOiIwNzQxMjJhZDQwZjU4NTIyODk2MWE1M2ZiMDliMmFmNGJlZTBhYmJlY2ZlNDE0MTllMGJmZmE5ZWM4NDE5ODQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RhcnREb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0YXJ0RG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMTc4MzM0MmU3Y2JlYTJjY2NkNWZhOTQ4YWJmZjI1YmFmMjY0NTJlOWM0MjQ2MDllMWU5ODlkYzY1NGY1YzEiLCJzZWxlY3RlZCI6ImNjMTc4MzM0MmU3Y2JlYTJjY2NkNWZhOTQ4YWJmZjI1YmFmMjY0NTJlOWM0MjQ2MDllMWU5ODlkYzY1NGY1YzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdGFydERvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJjY2E3ZTY1NDg0ODZmMmRlNjg3MzJhMDkzYWU3ZTY2N2M4Yzk2M2EyOWE4MDgzZjYyNWU5ZTM1MmY2NTc5NTAzIiwic2VsZWN0ZWQiOiJjY2E3ZTY1NDg0ODZmMmRlNjg3MzJhMDkzYWU3ZTY2N2M4Yzk2M2EyOWE4MDgzZjYyNWU5ZTM1MmY2NTc5NTAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlMTZjNjkzMzY3NjEzMmVhOGJhNzllNjNiM2Y0NzFhNWY0NDEyZWM0NzlmMGYyMTk1OTU3YzdmYjNlNWFiNTczIiwic2VsZWN0ZWQiOiJlMTZjNjkzMzY3NjEzMmVhOGJhNzllNjNiM2Y0NzFhNWY0NDEyZWM0NzlmMGYyMTk1OTU3YzdmYjNlNWFiNTczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhiYmU3NTlmZmU5MjZhNTVhMjU1Y2ZjODA5MDBiODIyZGE2NzJlNDU2ZDlmNWQxODVmODVhYTU4YTA2NjcxODAiLCJzZWxlY3RlZCI6IjhiYmU3NTlmZmU5MjZhNTVhMjU1Y2ZjODA5MDBiODIyZGE2NzJlNDU2ZDlmNWQxODVmODVhYTU4YTA2NjcxODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlNTQyYjljNWRiZDgzMWUwNDJiMmVlMmI0YTM1OGRlODI0NGJhNmMyOWE4YmFhMWE0OTNjNGU4ZmM4MTA1YmFkIiwic2VsZWN0ZWQiOiJlNTQyYjljNWRiZDgzMWUwNDJiMmVlMmI0YTM1OGRlODI0NGJhNmMyOWE4YmFhMWE0OTNjNGU4ZmM4MTA1YmFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIxYTVhMWVkYjM0NGM4YjIxMDkwNjMxMjE0MWZkZTUyN2FlZWJlZTQzOWZjNWJmMjIyMDg0ZjRlZjQxZDkzMDgiLCJzZWxlY3RlZCI6ImIxYTVhMWVkYjM0NGM4YjIxMDkwNjMxMjE0MWZkZTUyN2FlZWJlZTQzOWZjNWJmMjIyMDg0ZjRlZjQxZDkzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWNvbmZpZ3VyZURvY3VtZW50YXRpb25XYXRjaGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVjb25maWd1cmVEb2N1bWVudGF0aW9uV2F0Y2hlclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCIsInNlbGVjdGVkIjoiZmM4MzkyZjdmY2Q1MzViYTZkMTMwMDg3YWUzNThiMjJmZjc1NjQzYjBkYzAzMGQyMGU4NDE5N2YwNDUxNDVhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlY29uZmlndXJlRG9jdW1lbnRhdGlvbldhdGNoZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjcwNTk0N2Y5Zjc3MDgyNGEyZGU2MDkwZTU4ZDgzMjdmNGFlMTgzOWZkMTUzY2I0MjBiZTA2ODBjMWI3MGNjOTEiLCJzZWxlY3RlZCI6IjcwNTk0N2Y5Zjc3MDgyNGEyZGU2MDkwZTU4ZDgzMjdmNGFlMTgzOWZkMTUzY2I0MjBiZTA2ODBjMWI3MGNjOTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNmQzNjY0NTA2YTk2MGM4MTI5MDcxMjAwNWQ3NzY4NmNkMTM1YjBjYTM4MzA1Nzk4M2UzZTZhMmY2ODYyNTQ5OSIsInNlbGVjdGVkIjoiNmQzNjY0NTA2YTk2MGM4MTI5MDcxMjAwNWQ3NzY4NmNkMTM1YjBjYTM4MzA1Nzk4M2UzZTZhMmY2ODYyNTQ5OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJzZWxlY3RlZCI6ImQxNWJjNDRiZmVkZGQ3ZWU2YjJjMTUzMzQxMzU0MTdlNmI4MGM0Y2Y0MWU3MDFiNTQ5OWRlNjM0MmRhMzY0NWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjE3NmUwZTcyZGYzYjMyYTk1NDVlYTI1ZGIzMWQzMWQ3NWE2YWY1MGFhZGVmMDJmMThmMzE2MzNmNWM3MWFjZiIsInNlbGVjdGVkIjoiZjE3NmUwZTcyZGYzYjMyYTk1NDVlYTI1ZGIzMWQzMWQ3NWE2YWY1MGFhZGVmMDJmMThmMzE2MzNmNWM3MWFjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMDA4NTcxMzhhODBhZDg5YmQ0ZDlmNmZmYzgyYmE5NjU0YTNlNjZiZjY0YjQ2ZmQzYTYyYmFhOTdlNmMzYjRiIiwic2VsZWN0ZWQiOiIwMDA4NTcxMzhhODBhZDg5YmQ0ZDlmNmZmYzgyYmE5NjU0YTNlNjZiZjY0YjQ2ZmQzYTYyYmFhOTdlNmMzYjRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib25EaWRDaGFuZ2VEb2N1bWVudGF0aW9uV2F0Y2hlclN0YXR1c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9uRGlkQ2hhbmdlRG9jdW1lbnRhdGlvbldhdGNoZXJTdGF0dXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvbkRpZENoYW5nZURvY3VtZW50YXRpb25XYXRjaGVyU3RhdHVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
