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
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->

<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
initialize();
```
<!-- /id:example -->


# eventRouter
---
<!-- id:functionDescription -->
Routes a source event to rename handling, directory creation, or file synchronization.
<!-- /id:functionDescription -->
## Props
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
eventRouter(targetPath, stats, detectCopies);
```
<!-- /id:example -->


# queueWatchedFile
---
<!-- id:functionDescription -->
Queues an eligible watched file unless its event was suppressed.
<!-- /id:functionDescription -->
## Props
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
queueWatchedFile(filePath, stats, isInitialScanEvent);
```
<!-- /id:example -->


# queueFileEvent
---
<!-- id:functionDescription -->
Queues or coalesces a source file event for serialized processing.
<!-- /id:functionDescription -->
## Props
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
queueFileEvent(targetPath, stats, detectCopies, attempt, force);
```
<!-- /id:example -->


# getPendingFileEvents
---
<!-- id:functionDescription -->
Lists queued and deferred source file events.
<!-- /id:functionDescription -->
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->

<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getPendingFileEvents();
```
<!-- /id:example -->


# setDeferredFileEvents
---
<!-- id:functionDescription -->
Replaces the list of deferred file events.
<!-- /id:functionDescription -->
## Props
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
setDeferredFileEvents(files);
```
<!-- /id:example -->


# getCurrentFileEvent
---
<!-- id:functionDescription -->
Gets the file currently being processed by the scheduler.
<!-- /id:functionDescription -->
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->

<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
getCurrentFileEvent();
```
<!-- /id:example -->


# onDidChangeFileEvents
---
<!-- id:functionDescription -->
Subscribes to changes in pending and current file events.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
onDidChangeFileEvents(listener);
```
<!-- /id:example -->


# setBeforeFilesystemTask
---
<!-- id:functionDescription -->
Sets a callback to run before scheduled filesystem tasks.
<!-- /id:functionDescription -->
## Props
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
setBeforeFilesystemTask(callback);
```
<!-- /id:example -->


# onDidFinishFilesystemTask
---
<!-- id:functionDescription -->
Subscribes to filesystem task completion events.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
onDidFinishFilesystemTask(listener);
```
<!-- /id:example -->


# serializeFilesystemTask
---
<!-- id:functionDescription -->
Queues a filesystem task after previously scheduled work.
<!-- /id:functionDescription -->
## Props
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
<!-- id:example -->
### Usage example

```ts
serializeFilesystemTask(task);
```
<!-- /id:example -->


# queueFilesystemCheckpoint
---
<!-- id:functionDescription -->
Queues a filesystem checkpoint after previously scheduled work.
<!-- /id:functionDescription -->
## Props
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
queueFilesystemCheckpoint(task);
```
<!-- /id:example -->


# shutdownScheduling
---
<!-- id:functionDescription -->
Stops accepting events, clears deletion timers, and waits for queued work.
<!-- /id:functionDescription -->
## Props
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->

<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
shutdownScheduling();
```
<!-- /id:example -->

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoyLCJ0aXRsZSI6IkJlaGF2aW9yIGNvbnRyYWN0Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZGFjNDgzODJjMGNhMjhlMWExNjVjZjU5MzE0MjdhZmYzMGZlYTIzODllNzIzNTJhMDJhNjNiNDFhZjA0NzIyMiIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjIsInRpdGxlIjoiRXhhbXBsZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImVmNDI5ODFmYjk2NDIzYjJmNWNjZGI5NzFkNzU5ZmU3NjI5NDYzYTk2NmNhYmUzYzM4Mzk2MGFmNDZlMTgzNjgiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMi4gQmVoYXZpb3IgYW5kIHJlbGlhYmlsaXR5Iiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZTdjNGI1NTA5MzVlZDM0NTRlYmQ5ZGM2OWMwODJlZWYwMjA0YjkyODU3ODE1Yjc4MWRkMDFjNmJiNWM1NTQ5MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjMuIEludGVncmF0aW9uIGFuZCBwZXJmb3JtYW5jZSIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImQ1M2E5OWE3MGVhNTE3MDE0NWI4MTI0NGJkZjUxNTc5MzQxMGRhMDIwYjUyNDJlMGYzMTY2YmM2NWUzMWI5MTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiI0LiBUZXN0aW5nIGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiNDg0YjQyZTFiNTkzYzYwMmNhNTAyODQyOGNjMGEyM2U1MGUyODY4ZDU3ZTcxMDdjYmE2YTdkNGNiMWZiZDYyMCIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Behavior contract

---

- **Purpose:** [Responsibility and intended callers]
- **Inputs and outputs:** [Accepted values, defaults, and return values]
- **Side effects:** [State changes, I/O, or none]
- **Failure behavior:** [Errors, recovery, and caller responsibilities]
- **Environment:** [Supported runtime and required setup]

## Example

---

[Add a representative usage example.]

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
