---
fileName: "[functionBugDependencies.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileParsing/functionBugDependencies.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[docSync](src/commands/docSync.md)"
  - "[startupSync](src/commands/startupSync.md)"
  - "[crud](src/fileSync/fileSystem/crud.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[cleanup](src/fileSync/scheduling/cleanup.md)"
---
# setFuncBugDependencies
---
<!-- id:functionDescription -->
Records source dependencies used to calculate a document's function bugs.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5bb645bdbe8d26b272ca51055adbab31286c7303e65139520e354ff78b907c09 -->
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">The project-relative source path.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.dependencies -->
<tr>
<!-- id:propsTable.dependencies.name -->
<td style="vertical-align: middle;"><code>dependencies</code></td>
<!-- /id:propsTable.dependencies.name -->
<!-- id:propsTable.dependencies.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.dependencies.type -->
<!-- id:propsTable.dependencies.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.dependencies.req -->
<!-- id:propsTable.dependencies.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.dependencies.default -->
<!-- id:propsTable.dependencies.desciption -->
<td style="vertical-align: middle;">Project-relative dependency paths.</td>
<!-- /id:propsTable.dependencies.desciption -->
</tr>
<!-- /id:propsTable.dependencies -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
setFuncBugDependencies(sourcePath, dependencies);
```
<!-- /id:example -->
<!-- odm:example-hash:f66a582d4cf7e184a79f8c234a6467ab2d44a95f295315284100504419423422 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `files.get`, `sourceOrder.set`, `next.has`, `callersByDependency.get`, `callers?.delete`, `callersByDependency.delete`, `invalidateOrderedCallers`, `previous?.has`, `callers.add`, `callersByDependency.set`, `files.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0ce37a1e7c4c6f56049a7cbe99229d3536e4bf797bf05e6ec8cfaacb742b44ee -->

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


# getFuncBugState
---
<!-- id:functionDescription -->
Retrieves the current function bug state for the specified source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:796dda23d0d2aa6dd029ab104e6cbc946d9c038f4a088f92bdfd5542db8dffe2 -->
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">The project-relative source path.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The current function bug state for the specified source file, or `undefined` if not set.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2515f45dcd0e450e539009f5e11b57605b11b8ee7df0d11fbee5641c35138519 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncBugState(sourcePath);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:8ee79828d43424feefeed0df98fd07b9584d302cf08a76cec074825973945ff2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `stateByFile.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cd02697d247cdd6778bc5f6c9bad5c636bfee358bd26afadbda63f52d87bb006 -->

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


# setFuncBugState
---
<!-- id:functionDescription -->
Retrieves the current function bug state for the specified source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:796dda23d0d2aa6dd029ab104e6cbc946d9c038f4a088f92bdfd5542db8dffe2 -->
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">The project-relative source path.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.state -->
<tr>
<!-- id:propsTable.state.name -->
<td style="vertical-align: middle;"><code>state</code></td>
<!-- /id:propsTable.state.name -->
<!-- id:propsTable.state.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.state.type -->
<!-- id:propsTable.state.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.state.req -->
<!-- id:propsTable.state.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.state.default -->
<!-- id:propsTable.state.desciption -->
<td style="vertical-align: middle;">The function bug state to set for the source file.</td>
<!-- /id:propsTable.state.desciption -->
</tr>
<!-- /id:propsTable.state -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
setFuncBugState(sourcePath, state);
```
<!-- /id:example -->
<!-- odm:example-hash:e6765b929d6e3b1b40cf117743768192e0bf02f015bb1864456901b2a11a9d4f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `stateByFile.delete`, `stateByFile.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cbcf38ab6b9d5d4399fe6149f6e5b51e7e35e02d072bcb389c193049c5c0c287 -->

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


# getFuncBugDependents
---
<!-- id:functionDescription -->
Finds all known documents affected by a source change.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7385af38e9c89d43d323980bd48642d6120b994f71d49c8ebcd8bd2bd372d9b2 -->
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
<!-- id:propsTable.sourcePaths -->
<tr>
<!-- id:propsTable.sourcePaths.name -->
<td style="vertical-align: middle;"><code>sourcePaths</code></td>
<!-- /id:propsTable.sourcePaths.name -->
<!-- id:propsTable.sourcePaths.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.sourcePaths.type -->
<!-- id:propsTable.sourcePaths.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePaths.req -->
<!-- id:propsTable.sourcePaths.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePaths.default -->
<!-- id:propsTable.sourcePaths.desciption -->
<td style="vertical-align: middle;">Project-relative changed source paths.</td>
<!-- /id:propsTable.sourcePaths.desciption -->
</tr>
<!-- /id:propsTable.sourcePaths -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Project-relative caller paths.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:a0218b1cb468647e84d4ed91c6fa9f39bc9c11d171fbb8d17aeb99744569d025 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncBugDependents(sourcePaths);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:39ab065b95da2608ce85608799f9cc9186b4f4cc1d798088fafd68a75ba8e690 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `getOrderedCallers`, `seen.has`, `seen.add`, `queue.push`, `result.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:56bacc9de3ad4cc37a40d9da0461746aae783093fc8f5f15ed673d0cd943830f -->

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


# removeFuncBugDependencies
---
<!-- id:functionDescription -->
Removes dependency information for source files no longer tracked.
<!-- /id:functionDescription -->
<!-- odm:description-hash:548439a1b5055a82090991cefaf3d0eee492d02b1a3578519454fb2d6bb33ac3 -->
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
<!-- id:propsTable.sourcePaths -->
<tr>
<!-- id:propsTable.sourcePaths.name -->
<td style="vertical-align: middle;"><code>sourcePaths</code></td>
<!-- /id:propsTable.sourcePaths.name -->
<!-- id:propsTable.sourcePaths.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.sourcePaths.type -->
<!-- id:propsTable.sourcePaths.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePaths.req -->
<!-- id:propsTable.sourcePaths.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePaths.default -->
<!-- id:propsTable.sourcePaths.desciption -->
<td style="vertical-align: middle;">Project-relative source paths.</td>
<!-- /id:propsTable.sourcePaths.desciption -->
</tr>
<!-- /id:propsTable.sourcePaths -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
removeFuncBugDependencies(sourcePaths);
```
<!-- /id:example -->
<!-- odm:example-hash:855a149292a74f4b1e289da6f7b89ccc415229d58dccc9f9436946dedcb51aed -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `dependencies.get`, `callersByDependency.get`, `callers?.delete`, `callersByDependency.delete`, `invalidateOrderedCallers`, `dependencies.delete`, `sourceOrder.delete`, `stateByFile.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7689441c4a95b06682f8b83581e61f4b904d272c9f951c8683a7be942974136f -->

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


# getFuncBugDependencySnapshot
---
<!-- id:functionDescription -->
Captures the dependency graph for a later incremental sync.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b2f18343e11b8384d97003624945f526e83640a18070c7041bdd71f3e33b661f -->

<!-- id:returns -->
### Returns: [string, string[]][]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Project-relative callers and their dependencies.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:84ae69d6f6deb81aee2e0c248fe90f0b37b3d50845551135e167bfd5f82a612c -->

<!-- id:example -->
### Usage example

```ts
const result = getFuncBugDependencySnapshot();
// result: [string, string[]][]
```
<!-- /id:example -->
<!-- odm:example-hash:3f6e529731ac0d586250127889757335c081deb95bd3033da4a83c7fe0b99a93 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `targets.push`, `snapshot.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:15e3c5f5f8643f26ec5d3a96166dd455ea9219aed9ace00f2d6ecbf59eb97553 -->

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


# restoreFuncBugDependencies
---
<!-- id:functionDescription -->
Restores the dependency graph for the active workspace.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d070e2016964863d95a391207342ab63f192c5f3065837d898e4cfb7c06bfc40 -->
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
<!-- id:propsTable.entries -->
<tr>
<!-- id:propsTable.entries.name -->
<td style="vertical-align: middle;"><code>entries</code></td>
<!-- /id:propsTable.entries.name -->
<!-- id:propsTable.entries.type -->
<td style="vertical-align: middle; text-align: center;"><code>readonly (readonly [string, readonly string[]])[]</code></td>
<!-- /id:propsTable.entries.type -->
<!-- id:propsTable.entries.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.entries.req -->
<!-- id:propsTable.entries.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.entries.default -->
<!-- id:propsTable.entries.desciption -->
<td style="vertical-align: middle;">Project-relative callers and their dependencies.</td>
<!-- /id:propsTable.entries.desciption -->
</tr>
<!-- /id:propsTable.entries -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
restoreFuncBugDependencies(entries);
```
<!-- /id:example -->
<!-- odm:example-hash:aa5c52d6a5976c7a230f7172d61623dcd626f99a0a8ece3d1444f17d5dccb8e1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `dependencies.clear`, `callersByDependency.clear`, `orderedCallers.clear`, `sourceOrder.clear`, `stateByFile.clear`, `setFuncBugDependencies`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bc5c7c480ca4aacabd657d04d188b455f06cb0b6a251c8a6f645fc6b324f4567 -->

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

<!-- odm:generated-baseline:eyJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWVlODI4ZmExYmQ0YmQ1ZmM3OWI0NGFlMzJmMTU5NjFmZjYyNDYyZjU5OTJiODg1NDg2NmI0Yzk1NWQ3Y2I1ZSIsInNlbGVjdGVkIjoiNWVlODI4ZmExYmQ0YmQ1ZmM3OWI0NGFlMzJmMTU5NjFmZjYyNDYyZjU5OTJiODg1NDg2NmI0Yzk1NWQ3Y2I1ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWJiNjQ1YmRiZThkMjZiMjcyY2E1MTA1NWFkYmFiMzEyODZjNzMwM2U2NTEzOTUyMGUzNTRmZjc4YjkwN2MwOSIsInNlbGVjdGVkIjoiNWJiNjQ1YmRiZThkMjZiMjcyY2E1MTA1NWFkYmFiMzEyODZjNzMwM2U2NTEzOTUyMGUzNTRmZjc4YjkwN2MwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZTBmMTdlNmYzMDNlZmQ0NDA2NDYwMDBlYzQ5ZGEzZTg5ZDZjNWMzNzBjNTc4NDY4YzQ3NDNiYzY4YjZmMzA1Iiwic2VsZWN0ZWQiOiI4ZTBmMTdlNmYzMDNlZmQ0NDA2NDYwMDBlYzQ5ZGEzZTg5ZDZjNWMzNzBjNTc4NDY4YzQ3NDNiYzY4YjZmMzA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImY2NmE1ODJkNGNmN2UxODRhNzlmOGMyMzRhNjQ2N2FiMmQ0NGE5NWYyOTUzMTUyODQxMDA1MDQ0MTk0MjM0MjIiLCJzZWxlY3RlZCI6ImY2NmE1ODJkNGNmN2UxODRhNzlmOGMyMzRhNjQ2N2FiMmQ0NGE5NWYyOTUzMTUyODQxMDA1MDQ0MTk0MjM0MjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGNlMzdhMWU3YzRjNmY1NjA0OWE3Y2JlOTkyMjlkMzUzNmU0YmY3OTdiZjA1ZTZlYzhjZmFhY2I3NDJiNDRlZSIsInNlbGVjdGVkIjoiMGNlMzdhMWU3YzRjNmY1NjA0OWE3Y2JlOTkyMjlkMzUzNmU0YmY3OTdiZjA1ZTZlYzhjZmFhY2I3NDJiNDRlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiNzdlNWY2NjI4NDc1YzEwZWM0NTc2YWIwODMzMDU4MmE0ZThmZWE3MzVlN2UyYTNjYzBlOTk4ODQxMmY1MGIxIiwic2VsZWN0ZWQiOiJiNzdlNWY2NjI4NDc1YzEwZWM0NTc2YWIwODMzMDU4MmE0ZThmZWE3MzVlN2UyYTNjYzBlOTk4ODQxMmY1MGIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z1N0YXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc5NmRkYTIzZDBkMmFhNmRkMDI5YWIxMDRlNmNiYzk0NmQ5YzAzOGY0YTA4OGY5MmJkZmQ1NTQyZGI4ZGZmZTIiLCJzZWxlY3RlZCI6Ijc5NmRkYTIzZDBkMmFhNmRkMDI5YWIxMDRlNmNiYzk0NmQ5YzAzOGY0YTA4OGY5MmJkZmQ1NTQyZGI4ZGZmZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OTMwMTJlMGU3NGM3ZDJlNzEyN2JlODllZTE4MWQ1NmU4ODA5ZWVlZGQ2MjBjMjhmZWExYmMyMjAwYzdkNjhkIiwic2VsZWN0ZWQiOiI3OTMwMTJlMGU3NGM3ZDJlNzEyN2JlODllZTE4MWQ1NmU4ODA5ZWVlZGQ2MjBjMjhmZWExYmMyMjAwYzdkNjhkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z1N0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z1N0YXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJzZWxlY3RlZCI6ImEwNmUxYTZlYjA3OWVlY2IwODI1YWEyMTIxY2UxOWRhYzQ0Y2FhYzkxOTJhZDNiNDFhNWViN2RjMmVjMmIxNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnU3RhdGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjUxNWY0NWRjZDBlNDUwZTUzOTAwOWY1ZTExYjU3NjA1YjExYjhlZTdkZjBkMTFmYmVlNTY0MWMzNTEzODUxOSIsInNlbGVjdGVkIjoiMjUxNWY0NWRjZDBlNDUwZTUzOTAwOWY1ZTExYjU3NjA1YjExYjhlZTdkZjBkMTFmYmVlNTY0MWMzNTEzODUxOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZWU3OTgyOGQ0MzQyNGZlZWZlZWQwZGY5OGZkMDdiOTU4NGQzMDJjZjA4YTc2Y2VjMDc0ODI1OTczOTQ1ZmYyIiwic2VsZWN0ZWQiOiI4ZWU3OTgyOGQ0MzQyNGZlZWZlZWQwZGY5OGZkMDdiOTU4NGQzMDJjZjA4YTc2Y2VjMDc0ODI1OTczOTQ1ZmYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z1N0YXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z1N0YXRlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjZDAyNjk3ZDI0N2NkZDY3NzhiYzVmNmM5YmFkNWM2MzZiZmVlMzU4YmQyNmFmYWRiZGE2M2Y1MmQ4N2JiMDA2Iiwic2VsZWN0ZWQiOiJjZDAyNjk3ZDI0N2NkZDY3NzhiYzVmNmM5YmFkNWM2MzZiZmVlMzU4YmQyNmFmYWRiZGE2M2Y1MmQ4N2JiMDA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiYjhlY2VhMWMxYjVmMDZlOTA5NjMwNWIwY2NlYWQ4Yzg1NDYxNWViOTQyYjIxNjg3ZjQwNWUyNmRlYWJiZGFlIiwic2VsZWN0ZWQiOiJiYjhlY2VhMWMxYjVmMDZlOTA5NjMwNWIwY2NlYWQ4Yzg1NDYxNWViOTQyYjIxNjg3ZjQwNWUyNmRlYWJiZGFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z1N0YXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc5NmRkYTIzZDBkMmFhNmRkMDI5YWIxMDRlNmNiYzk0NmQ5YzAzOGY0YTA4OGY5MmJkZmQ1NTQyZGI4ZGZmZTIiLCJzZWxlY3RlZCI6Ijc5NmRkYTIzZDBkMmFhNmRkMDI5YWIxMDRlNmNiYzk0NmQ5YzAzOGY0YTA4OGY5MmJkZmQ1NTQyZGI4ZGZmZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdTdGF0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdTdGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1MjNkNDQ1NTYwOTAyZDg4YmZhM2Q0YmNhOWE2MDg5MmUzNzIzMzcxNWQ2YzM5NTI5NTFmYzkxZWM5YjBiYTY2Iiwic2VsZWN0ZWQiOiI1MjNkNDQ1NTYwOTAyZDg4YmZhM2Q0YmNhOWE2MDg5MmUzNzIzMzcxNWQ2YzM5NTI5NTFmYzkxZWM5YjBiYTY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z1N0YXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z1N0YXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTY3NjViOTI5ZDZlM2IxYjQwY2YxMTc3NDM3NjgxOTJlMGJmMDJmMDE1YmIxODY0NDU2OTAxYjJhMTFhOWQ0ZiIsInNlbGVjdGVkIjoiZTY3NjViOTI5ZDZlM2IxYjQwY2YxMTc3NDM3NjgxOTJlMGJmMDJmMDE1YmIxODY0NDU2OTAxYjJhMTFhOWQ0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdTdGF0ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdTdGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2JjZjM4YWI2YjlkNWQ0Mzk5ZmU2MTQ5ZjZlNWI1MWU3ZTM1ZTAyZDA3MmJjYjM4OWMxOTMwNDljNWMwYzI4NyIsInNlbGVjdGVkIjoiY2JjZjM4YWI2YjlkNWQ0Mzk5ZmU2MTQ5ZjZlNWI1MWU3ZTM1ZTAyZDA3MmJjYjM4OWMxOTMwNDljNWMwYzI4NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmNCdWdTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY0J1Z1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwMzBmZTgxMTM5MzliYTFlYWQ2YTIyZTIzMDY1N2MzODY5MGVlZDUwYWQ4MTNlYzNmN2UzYTM0OGZjOTUwMGI3Iiwic2VsZWN0ZWQiOiIwMzBmZTgxMTM5MzliYTFlYWQ2YTIyZTIzMDY1N2MzODY5MGVlZDUwYWQ4MTNlYzNmN2UzYTM0OGZjOTUwMGI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzM4NWFmMzhlOWM4OWQ0M2QzMjM5ODBiZDQ4NjQyZDYxMjBiOTk0ZjcxZDQ5YzhlYmNkOGJkMmJkMzcyZDliMiIsInNlbGVjdGVkIjoiNzM4NWFmMzhlOWM4OWQ0M2QzMjM5ODBiZDQ4NjQyZDYxMjBiOTk0ZjcxZDQ5YzhlYmNkOGJkMmJkMzcyZDliMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDkxMDBjMDliYzYzNTEwMjA3MGUzYTMzZWFmMDBlZDk1YWIwZTlmNmRiYzMzZmZkNTdmZGJhZjQ0MjE4ZDE4YyIsInNlbGVjdGVkIjoiNDkxMDBjMDliYzYzNTEwMjA3MGUzYTMzZWFmMDBlZDk1YWIwZTlmNmRiYzMzZmZkNTdmZGJhZjQ0MjE4ZDE4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMThiMWNiNDY4NjQ3ZTg0ZDRlZDkxYzZmYTlmMzliYzljMTFkMTcxZmJiOGQxN2FlYjk5NzQ0NTY5ZDAyNSIsInNlbGVjdGVkIjoiYTAyMThiMWNiNDY4NjQ3ZTg0ZDRlZDkxYzZmYTlmMzliYzljMTFkMTcxZmJiOGQxN2FlYjk5NzQ0NTY5ZDAyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzlhYjA2NWI5NWRhMjYwOGNlODU2MDg3OTlmOWNjOTE4NmI0ZjRjYzFkNzk4MDg4ZmFmZDY4YTc1YmE4ZTY5MCIsInNlbGVjdGVkIjoiMzlhYjA2NWI5NWRhMjYwOGNlODU2MDg3OTlmOWNjOTE4NmI0ZjRjYzFkNzk4MDg4ZmFmZDY4YTc1YmE4ZTY5MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU2YmFjYzlkZTNhZDRjYzM3YTQwZDlkYTA0NjE3NDZhYWU3ODMwOTNmYzhmNWYxNWVkNjczZDBjZDk0MzgzMGYiLCJzZWxlY3RlZCI6IjU2YmFjYzlkZTNhZDRjYzM3YTQwZDlkYTA0NjE3NDZhYWU3ODMwOTNmYzhmNWYxNWVkNjczZDBjZDk0MzgzMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVudHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiN2U0ZWQwZTRjZTQ2NmNiNGI0NmI3ZTAwNGUxMmIwMzg2OWMwMzlkZDI2ZGFiZmRkMzE1ODAwNGU2ZjRiZjI5MyIsInNlbGVjdGVkIjoiN2U0ZWQwZTRjZTQ2NmNiNGI0NmI3ZTAwNGUxMmIwMzg2OWMwMzlkZDI2ZGFiZmRkMzE1ODAwNGU2ZjRiZjI5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTQ4NDM5YTFiNTA1NWE4MjA5MDk5MWNlZmFmM2QwZWVlNDkyZDAyYjFhMzU3ODUxOTQ1NGZiMmQ2YmIzM2FjMyIsInNlbGVjdGVkIjoiNTQ4NDM5YTFiNTA1NWE4MjA5MDk5MWNlZmFmM2QwZWVlNDkyZDAyYjFhMzU3ODUxOTQ1NGZiMmQ2YmIzM2FjMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiOGEzOTZkZDY3N2NlYmE5YzA1ZGY1NTBmZGQ0M2U0ZjgwZWEzZTc0OTA5NWM3NDA3N2E5MmIyZmEzN2RmYTg1Iiwic2VsZWN0ZWQiOiJiOGEzOTZkZDY3N2NlYmE5YzA1ZGY1NTBmZGQ0M2U0ZjgwZWEzZTc0OTA5NWM3NDA3N2E5MmIyZmEzN2RmYTg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg1NWExNDkyOTJhNzRmNGIxZTI4OWRhNmY3Yjg5Y2NjNDE1MjI5ZDU4ZGNjYzlmOTQzNjk0NmRlZGNiNTFhZWQiLCJzZWxlY3RlZCI6Ijg1NWExNDkyOTJhNzRmNGIxZTI4OWRhNmY3Yjg5Y2NjNDE1MjI5ZDU4ZGNjYzlmOTQzNjk0NmRlZGNiNTFhZWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzY4OTQ0MWM0YTk1YjA2NjgyZjhiODM1ODFlNjFmNGI5MDRkMjcyYzlmOTUxYzg2ODNhN2JlOTQyOTc0MTM2ZiIsInNlbGVjdGVkIjoiNzY4OTQ0MWM0YTk1YjA2NjgyZjhiODM1ODFlNjFmNGI5MDRkMjcyYzlmOTUxYzg2ODNhN2JlOTQyOTc0MTM2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTZjYTA5YTY2NzYwYjQ3NGJjMjI4MTNiMTI0NmU3Y2M3NzdkYzRjOWZhZTQxNjM1ZDZiZmMyOTQ0Y2NmZDhlMiIsInNlbGVjdGVkIjoiOTZjYTA5YTY2NzYwYjQ3NGJjMjI4MTNiMTI0NmU3Y2M3NzdkYzRjOWZhZTQxNjM1ZDZiZmMyOTQ0Y2NmZDhlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjJmMTgzNDNlMTFiODM4NGQ5NzAwMzYyNDk0NWY1MjZlODM2NDBhMTgwNzBjNzA0MWJkZDcxZjNlMzNiNjYxZiIsInNlbGVjdGVkIjoiYjJmMTgzNDNlMTFiODM4NGQ5NzAwMzYyNDk0NWY1MjZlODM2NDBhMTgwNzBjNzA0MWJkZDcxZjNlMzNiNjYxZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2YjNlYzlhMjAzYWFiMzBmNDY1MWVlNTVmOTIyMmYwYjgwYmQyYjlmNGUxMDM3NWU2MDgxYTU3MDFlOTMyYWIiLCJzZWxlY3RlZCI6IjM2YjNlYzlhMjAzYWFiMzBmNDY1MWVlNTVmOTIyMmYwYjgwYmQyYjlmNGUxMDM3NWU2MDgxYTU3MDFlOTMyYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4NGFlNjlkNmY2ZGViODFhZWUyZTBjMjQ4ZmU5MGYwYjM3YjNkNTA4NDU1NTExMzVlMTY3YmZkNWY4MmE2MTJjIiwic2VsZWN0ZWQiOiI4NGFlNjlkNmY2ZGViODFhZWUyZTBjMjQ4ZmU5MGYwYjM3YjNkNTA4NDU1NTExMzVlMTY3YmZkNWY4MmE2MTJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiM2Y2ZTUyOTczMWFjMGQ1ODYyNTAxMjc4ODk3NTczMzVjMDgxZGViOTViZDMwMzNkYTRhODNjN2ZlMGI5OWE5MyIsInNlbGVjdGVkIjoiM2Y2ZTUyOTczMWFjMGQ1ODYyNTAxMjc4ODk3NTczMzVjMDgxZGViOTViZDMwMzNkYTRhODNjN2ZlMGI5OWE5MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxNWUzYzVmNWY4NjQzZjI2ZWM1ZDNhOTYxNjZkZDQ1NWVhOTIxOWFlZDlhY2UwMGYyZDZlY2JmNTllYjk3NTUzIiwic2VsZWN0ZWQiOiIxNWUzYzVmNWY4NjQzZjI2ZWM1ZDNhOTYxNjZkZDQ1NWVhOTIxOWFlZDlhY2UwMGYyZDZlY2JmNTllYjk3NTUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0J1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNCdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjUxMGIwMWExNjg5OThhYTY5ZGUxNTQxMmQwYTQxYzQ1NjYyMmY3NzA4YWM1OTU0NmUyNjA3MzgyMWVjMzU4OCIsInNlbGVjdGVkIjoiNjUxMGIwMWExNjg5OThhYTY5ZGUxNTQxMmQwYTQxYzQ1NjYyMmY3NzA4YWM1OTU0NmUyNjA3MzgyMWVjMzU4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQwNzBlMjAxNjk2NDg2M2Q5NWEzOTEyMDczNDJhYjYzZjE5MmM1ZjMwNjU4MzdkODk4ZTRjZmI3YzA2YmZjNDAiLCJzZWxlY3RlZCI6ImQwNzBlMjAxNjk2NDg2M2Q5NWEzOTEyMDczNDJhYjYzZjE5MmM1ZjMwNjU4MzdkODk4ZTRjZmI3YzA2YmZjNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjU4ZmQwYmI0Y2ZmNThlYThmNjE4MDY5ZjY5ZmE1YzU4NDFmMjMxMjE5OTY3ZDQxMjQyMDg0N2U5MjBkNzVkZmQiLCJzZWxlY3RlZCI6IjU4ZmQwYmI0Y2ZmNThlYThmNjE4MDY5ZjY5ZmE1YzU4NDFmMjMxMjE5OTY3ZDQxMjQyMDg0N2U5MjBkNzVkZmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFhNWM1MmQ2YTU5NzZjN2EyMzBmNzE3MmQ2MTYyM2RjZDYyNmY5OWEwYThlY2UzZDE0NDRmMTdkNWRjY2I4ZTEiLCJzZWxlY3RlZCI6ImFhNWM1MmQ2YTU5NzZjN2EyMzBmNzE3MmQ2MTYyM2RjZDYyNmY5OWEwYThlY2UzZDE0NDRmMTdkNWRjY2I4ZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY0J1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiYzVjN2M0ODBjYTRhYWNhYmQ2NTdkMDRkMTg4YjQ1NWYwNmNiMGI2YTI1MWM4YTZmNjQ1ZmM2YjMyNGY0NTY3Iiwic2VsZWN0ZWQiOiJiYzVjN2M0ODBjYTRhYWNhYmQ2NTdkMDRkMTg4YjQ1NWYwNmNiMGI2YTI1MWM4YTZmNjQ1ZmM2YjMyNGY0NTY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmNCdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
