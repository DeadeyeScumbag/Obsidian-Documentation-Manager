---
fileName: "[functionBugDependencies.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileParsing/functionBugDependencies.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-12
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
# setFunctionBugDependencies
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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
setFunctionBugDependencies(sourcePath, dependencies);
```
<!-- /id:example -->
<!-- odm:example-hash:5c4c470d59f3841c644e22754dcd4efd89822ba7fa5b183b9b79a0fdb6d3fe4e -->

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
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>


# getFunctionBugState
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
const result = getFunctionBugState(sourcePath);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:6f84718b9deac8349273d6dbab8dd6b4c5d6118df18ce55d3245dc3006a20bc4 -->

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
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# setFunctionBugState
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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
setFunctionBugState(sourcePath, state);
```
<!-- /id:example -->
<!-- odm:example-hash:30e166a25212dd828de1f92b1781114b4f579c2bfd528a6730d0f2c6fd370d2d -->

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
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# getFunctionBugDependents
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
const result = getFunctionBugDependents(sourcePaths);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:4a71e83b5cc7dabd5d8aac79092d2608b743a6207dffd1e74ff39d03b673eb71 -->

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
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# removeFunctionBugDependencies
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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
removeFunctionBugDependencies(sourcePaths);
```
<!-- /id:example -->
<!-- odm:example-hash:64256fd28a4bc3847b76fd0b080d69d5f3bec2f3a71765964f881cd33b5dc18a -->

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
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# getFunctionBugDependencySnapshot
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
const result = getFunctionBugDependencySnapshot();
// result: [string, string[]][]
```
<!-- /id:example -->
<!-- odm:example-hash:9037b64d79bfb56a5b701e65168ddbd5762b47a227f791b9a9fde33d6b8cfb0b -->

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
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# restoreFunctionBugDependencies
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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
restoreFunctionBugDependencies(entries);
```
<!-- /id:example -->
<!-- odm:example-hash:7a12ccf4c9e384e3b3187096c05f6bd9399360007e6998691c717a590b539a27 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `currentDependencies`, `dependencies.clear`, `callersByDependency.clear`, `orderedCallers.clear`, `sourceOrder.clear`, `stateByFile.clear`, `setFunctionBugDependencies`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8a21e703d742574f95e6c46ab5d2352b5455fec925a937f3ddbe42badb22ada5 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjIzNDYyZDg3ZTg5Y2Q5YWU3MzFlMzRmNWRkMjc1ZWJlMmU2YjFmMGQ5MDZhNTcyOWM0MzU2ZDk1NjJjYWVmMTgiLCJzZWxlY3RlZCI6IjIzNDYyZDg3ZTg5Y2Q5YWU3MzFlMzRmNWRkMjc1ZWJlMmU2YjFmMGQ5MDZhNTcyOWM0MzU2ZDk1NjJjYWVmMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YmI2NDViZGJlOGQyNmIyNzJjYTUxMDU1YWRiYWIzMTI4NmM3MzAzZTY1MTM5NTIwZTM1NGZmNzhiOTA3YzA5Iiwic2VsZWN0ZWQiOiI1YmI2NDViZGJlOGQyNmIyNzJjYTUxMDU1YWRiYWIzMTI4NmM3MzAzZTY1MTM5NTIwZTM1NGZmNzhiOTA3YzA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZTBmMTdlNmYzMDNlZmQ0NDA2NDYwMDBlYzQ5ZGEzZTg5ZDZjNWMzNzBjNTc4NDY4YzQ3NDNiYzY4YjZmMzA1Iiwic2VsZWN0ZWQiOiI4ZTBmMTdlNmYzMDNlZmQ0NDA2NDYwMDBlYzQ5ZGEzZTg5ZDZjNWMzNzBjNTc4NDY4YzQ3NDNiYzY4YjZmMzA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1YzRjNDcwZDU5ZjM4NDFjNjQ0ZTIyNzU0ZGNkNGVmZDg5ODIyYmE3ZmE1YjE4M2I5Yjc5YTBmZGI2ZDNmZTRlIiwic2VsZWN0ZWQiOiI1YzRjNDcwZDU5ZjM4NDFjNjQ0ZTIyNzU0ZGNkNGVmZDg5ODIyYmE3ZmE1YjE4M2I5Yjc5YTBmZGI2ZDNmZTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGNlMzdhMWU3YzRjNmY1NjA0OWE3Y2JlOTkyMjlkMzUzNmU0YmY3OTdiZjA1ZTZlYzhjZmFhY2I3NDJiNDRlZSIsInNlbGVjdGVkIjoiMGNlMzdhMWU3YzRjNmY1NjA0OWE3Y2JlOTkyMjlkMzUzNmU0YmY3OTdiZjA1ZTZlYzhjZmFhY2I3NDJiNDRlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjEwZDYwMDE3MzM1YjI4MThhMDU2MzExNjkxZDkyNjgyNmUwZWZiYmE4YWFmOWRlOGI3ZjRlMGE5MGQ0OTNkNGMiLCJzZWxlY3RlZCI6IjEwZDYwMDE3MzM1YjI4MThhMDU2MzExNjkxZDkyNjgyNmUwZWZiYmE4YWFmOWRlOGI3ZjRlMGE5MGQ0OTNkNGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVudHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzM4NWFmMzhlOWM4OWQ0M2QzMjM5ODBiZDQ4NjQyZDYxMjBiOTk0ZjcxZDQ5YzhlYmNkOGJkMmJkMzcyZDliMiIsInNlbGVjdGVkIjoiNzM4NWFmMzhlOWM4OWQ0M2QzMjM5ODBiZDQ4NjQyZDYxMjBiOTk0ZjcxZDQ5YzhlYmNkOGJkMmJkMzcyZDliMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ5MTAwYzA5YmM2MzUxMDIwNzBlM2EzM2VhZjAwZWQ5NWFiMGU5ZjZkYmMzM2ZmZDU3ZmRiYWY0NDIxOGQxOGMiLCJzZWxlY3RlZCI6IjQ5MTAwYzA5YmM2MzUxMDIwNzBlM2EzM2VhZjAwZWQ5NWFiMGU5ZjZkYmMzM2ZmZDU3ZmRiYWY0NDIxOGQxOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVudHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVudHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDIxOGIxY2I0Njg2NDdlODRkNGVkOTFjNmZhOWYzOWJjOWMxMWQxNzFmYmI4ZDE3YWViOTk3NDQ1NjlkMDI1Iiwic2VsZWN0ZWQiOiJhMDIxOGIxY2I0Njg2NDdlODRkNGVkOTFjNmZhOWYzOWJjOWMxMWQxNzFmYmI4ZDE3YWViOTk3NDQ1NjlkMDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjRhNzFlODNiNWNjN2RhYmQ1ZDhhYWM3OTA5MmQyNjA4Yjc0M2E2MjA3ZGZmZDFlNzRmZjM5ZDAzYjY3M2ViNzEiLCJzZWxlY3RlZCI6IjRhNzFlODNiNWNjN2RhYmQ1ZDhhYWM3OTA5MmQyNjA4Yjc0M2E2MjA3ZGZmZDFlNzRmZjM5ZDAzYjY3M2ViNzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVudHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVudHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU2YmFjYzlkZTNhZDRjYzM3YTQwZDlkYTA0NjE3NDZhYWU3ODMwOTNmYzhmNWYxNWVkNjczZDBjZDk0MzgzMGYiLCJzZWxlY3RlZCI6IjU2YmFjYzlkZTNhZDRjYzM3YTQwZDlkYTA0NjE3NDZhYWU3ODMwOTNmYzhmNWYxNWVkNjczZDBjZDk0MzgzMGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVudHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTMzNDY2YTg4ZDc4NGJhNmIzMWZkZWVlZmYwMmE2NmQ4ODk2YjU1ZTg3NWE3MWM2Y2Q3YzBkZWFiMjdmYjZjNCIsInNlbGVjdGVkIjoiYTMzNDY2YTg4ZDc4NGJhNmIzMWZkZWVlZmYwMmE2NmQ4ODk2YjU1ZTg3NWE3MWM2Y2Q3YzBkZWFiMjdmYjZjNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU0ODQzOWExYjUwNTVhODIwOTA5OTFjZWZhZjNkMGVlZTQ5MmQwMmIxYTM1Nzg1MTk0NTRmYjJkNmJiMzNhYzMiLCJzZWxlY3RlZCI6IjU0ODQzOWExYjUwNTVhODIwOTA5OTFjZWZhZjNkMGVlZTQ5MmQwMmIxYTM1Nzg1MTk0NTRmYjJkNmJiMzNhYzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImI4YTM5NmRkNjc3Y2ViYTljMDVkZjU1MGZkZDQzZTRmODBlYTNlNzQ5MDk1Yzc0MDc3YTkyYjJmYTM3ZGZhODUiLCJzZWxlY3RlZCI6ImI4YTM5NmRkNjc3Y2ViYTljMDVkZjU1MGZkZDQzZTRmODBlYTNlNzQ5MDk1Yzc0MDc3YTkyYjJmYTM3ZGZhODUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjY0MjU2ZmQyOGE0YmMzODQ3Yjc2ZmQwYjA4MGQ2OWQ1ZjNiZWMyZjNhNzE3NjU5NjRmODgxY2QzM2I1ZGMxOGEiLCJzZWxlY3RlZCI6IjY0MjU2ZmQyOGE0YmMzODQ3Yjc2ZmQwYjA4MGQ2OWQ1ZjNiZWMyZjNhNzE3NjU5NjRmODgxY2QzM2I1ZGMxOGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3Njg5NDQxYzRhOTViMDY2ODJmOGI4MzU4MWU2MWY0YjkwNGQyNzJjOWY5NTFjODY4M2E3YmU5NDI5NzQxMzZmIiwic2VsZWN0ZWQiOiI3Njg5NDQxYzRhOTViMDY2ODJmOGI4MzU4MWU2MWY0YjkwNGQyNzJjOWY5NTFjODY4M2E3YmU5NDI5NzQxMzZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5MjFlOWVlZDZiNmZhYWYzYmE1OWI3Nzg1N2VhOTMwODBhYzZhNDI5ODg5YjFhZjk1ZTE2MTdhNDUzNzAxNGYwIiwic2VsZWN0ZWQiOiI5MjFlOWVlZDZiNmZhYWYzYmE1OWI3Nzg1N2VhOTMwODBhYzZhNDI5ODg5YjFhZjk1ZTE2MTdhNDUzNzAxNGYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjJmMTgzNDNlMTFiODM4NGQ5NzAwMzYyNDk0NWY1MjZlODM2NDBhMTgwNzBjNzA0MWJkZDcxZjNlMzNiNjYxZiIsInNlbGVjdGVkIjoiYjJmMTgzNDNlMTFiODM4NGQ5NzAwMzYyNDk0NWY1MjZlODM2NDBhMTgwNzBjNzA0MWJkZDcxZjNlMzNiNjYxZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzZiM2VjOWEyMDNhYWIzMGY0NjUxZWU1NWY5MjIyZjBiODBiZDJiOWY0ZTEwMzc1ZTYwODFhNTcwMWU5MzJhYiIsInNlbGVjdGVkIjoiMzZiM2VjOWEyMDNhYWIzMGY0NjUxZWU1NWY5MjIyZjBiODBiZDJiOWY0ZTEwMzc1ZTYwODFhNTcwMWU5MzJhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiODRhZTY5ZDZmNmRlYjgxYWVlMmUwYzI0OGZlOTBmMGIzN2IzZDUwODQ1NTUxMTM1ZTE2N2JmZDVmODJhNjEyYyIsInNlbGVjdGVkIjoiODRhZTY5ZDZmNmRlYjgxYWVlMmUwYzI0OGZlOTBmMGIzN2IzZDUwODQ1NTUxMTM1ZTE2N2JmZDVmODJhNjEyYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTAzN2I2NGQ3OWJmYjU2YTViNzAxZTY1MTY4ZGRiZDU3NjJiNDdhMjI3Zjc5MWI5YTlmZGUzM2Q2YjhjZmIwYiIsInNlbGVjdGVkIjoiOTAzN2I2NGQ3OWJmYjU2YTViNzAxZTY1MTY4ZGRiZDU3NjJiNDdhMjI3Zjc5MWI5YTlmZGUzM2Q2YjhjZmIwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnRGVwZW5kZW5jeVNuYXBzaG90XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE1ZTNjNWY1Zjg2NDNmMjZlYzVkM2E5NjE2NmRkNDU1ZWE5MjE5YWVkOWFjZTAwZjJkNmVjYmY1OWViOTc1NTMiLCJzZWxlY3RlZCI6IjE1ZTNjNWY1Zjg2NDNmMjZlYzVkM2E5NjE2NmRkNDU1ZWE5MjE5YWVkOWFjZTAwZjJkNmVjYmY1OWViOTc1NTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdEZXBlbmRlbmN5U25hcHNob3RcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z0RlcGVuZGVuY3lTbmFwc2hvdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiOTQ2Y2JkNTc3OWZmMjhlYjMxOGIyYmExYTJkOGM5Yzg1YjBhZDNkZDUyMjdjYTliYjlhMTIzZGUwYzhjYjFhIiwic2VsZWN0ZWQiOiJiOTQ2Y2JkNTc3OWZmMjhlYjMxOGIyYmExYTJkOGM5Yzg1YjBhZDNkZDUyMjdjYTliYjlhMTIzZGUwYzhjYjFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQwNzBlMjAxNjk2NDg2M2Q5NWEzOTEyMDczNDJhYjYzZjE5MmM1ZjMwNjU4MzdkODk4ZTRjZmI3YzA2YmZjNDAiLCJzZWxlY3RlZCI6ImQwNzBlMjAxNjk2NDg2M2Q5NWEzOTEyMDczNDJhYjYzZjE5MmM1ZjMwNjU4MzdkODk4ZTRjZmI3YzA2YmZjNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1OGZkMGJiNGNmZjU4ZWE4ZjYxODA2OWY2OWZhNWM1ODQxZjIzMTIxOTk2N2Q0MTI0MjA4NDdlOTIwZDc1ZGZkIiwic2VsZWN0ZWQiOiI1OGZkMGJiNGNmZjU4ZWE4ZjYxODA2OWY2OWZhNWM1ODQxZjIzMTIxOTk2N2Q0MTI0MjA4NDdlOTIwZDc1ZGZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3YTEyY2NmNGM5ZTM4NGUzYjMxODcwOTZjMDVmNmJkOTM5OTM2MDAwN2U2OTk4NjkxYzcxN2E1OTBiNTM5YTI3Iiwic2VsZWN0ZWQiOiI3YTEyY2NmNGM5ZTM4NGUzYjMxODcwOTZjMDVmNmJkOTM5OTM2MDAwN2U2OTk4NjkxYzcxN2E1OTBiNTM5YTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4YTIxZTcwM2Q3NDI1NzRmOTVlNmM0NmFiNWQyMzUyYjU0NTVmZWM5MjVhOTM3ZjNkZGJlNDJiYWRiMjJhZGE1Iiwic2VsZWN0ZWQiOiI4YTIxZTcwM2Q3NDI1NzRmOTVlNmM0NmFiNWQyMzUyYjU0NTVmZWM5MjVhOTM3ZjNkZGJlNDJiYWRiMjJhZGE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzdG9yZUZ1bmN0aW9uQnVnRGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXN0b3JlRnVuY3Rpb25CdWdEZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsInNlbGVjdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc3RvcmVGdW5jdGlvbkJ1Z0RlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzgyZTg4NGU1ODgxNThhZjM3ZDc2OWZiYzMyZGU5ZDliM2YyNmRjZjQwMWNiODM5Y2Y2NjNjNTkxYWFhYzJkNiIsInNlbGVjdGVkIjoiYzgyZTg4NGU1ODgxNThhZjM3ZDc2OWZiYzMyZGU5ZDliM2YyNmRjZjQwMWNiODM5Y2Y2NjNjNTkxYWFhYzJkNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzk2ZGRhMjNkMGQyYWE2ZGQwMjlhYjEwNGU2Y2JjOTQ2ZDljMDM4ZjRhMDg4ZjkyYmRmZDU1NDJkYjhkZmZlMiIsInNlbGVjdGVkIjoiNzk2ZGRhMjNkMGQyYWE2ZGQwMjlhYjEwNGU2Y2JjOTQ2ZDljMDM4ZjRhMDg4ZjkyYmRmZDU1NDJkYjhkZmZlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OTMwMTJlMGU3NGM3ZDJlNzEyN2JlODllZTE4MWQ1NmU4ODA5ZWVlZGQ2MjBjMjhmZWExYmMyMjAwYzdkNjhkIiwic2VsZWN0ZWQiOiI3OTMwMTJlMGU3NGM3ZDJlNzEyN2JlODllZTE4MWQ1NmU4ODA5ZWVlZGQ2MjBjMjhmZWExYmMyMjAwYzdkNjhkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsInNlbGVjdGVkIjoiYTA2ZTFhNmViMDc5ZWVjYjA4MjVhYTIxMjFjZTE5ZGFjNDRjYWFjOTE5MmFkM2I0MWE1ZWI3ZGMyZWMyYjE0ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI1MTVmNDVkY2QwZTQ1MGU1MzkwMDlmNWUxMWI1NzYwNWIxMWI4ZWU3ZGYwZDExZmJlZTU2NDFjMzUxMzg1MTkiLCJzZWxlY3RlZCI6IjI1MTVmNDVkY2QwZTQ1MGU1MzkwMDlmNWUxMWI1NzYwNWIxMWI4ZWU3ZGYwZDExZmJlZTU2NDFjMzUxMzg1MTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2Zjg0NzE4YjlkZWFjODM0OTI3M2Q2ZGJhYjhkZDZiNGM1ZDYxMThkZjE4Y2U1NWQzMjQ1ZGMzMDA2YTIwYmM0Iiwic2VsZWN0ZWQiOiI2Zjg0NzE4YjlkZWFjODM0OTI3M2Q2ZGJhYjhkZDZiNGM1ZDYxMThkZjE4Y2U1NWQzMjQ1ZGMzMDA2YTIwYmM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNkMDI2OTdkMjQ3Y2RkNjc3OGJjNWY2YzliYWQ1YzYzNmJmZWUzNThiZDI2YWZhZGJkYTYzZjUyZDg3YmIwMDYiLCJzZWxlY3RlZCI6ImNkMDI2OTdkMjQ3Y2RkNjc3OGJjNWY2YzliYWQ1YzYzNmJmZWUzNThiZDI2YWZhZGJkYTYzZjUyZDg3YmIwMDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsInNlbGVjdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjFkY2FkNjY4NTE3YTk5OGYwNzFkOTU3YzIyZGMzZjJhODU4NDEwMjgxMzFkZjYwZTAzOGE3ZGU4NzRiMjk1NzEiLCJzZWxlY3RlZCI6IjFkY2FkNjY4NTE3YTk5OGYwNzFkOTU3YzIyZGMzZjJhODU4NDEwMjgxMzFkZjYwZTAzOGE3ZGU4NzRiMjk1NzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc5NmRkYTIzZDBkMmFhNmRkMDI5YWIxMDRlNmNiYzk0NmQ5YzAzOGY0YTA4OGY5MmJkZmQ1NTQyZGI4ZGZmZTIiLCJzZWxlY3RlZCI6Ijc5NmRkYTIzZDBkMmFhNmRkMDI5YWIxMDRlNmNiYzk0NmQ5YzAzOGY0YTA4OGY5MmJkZmQ1NTQyZGI4ZGZmZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnU3RhdGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTIzZDQ0NTU2MDkwMmQ4OGJmYTNkNGJjYTlhNjA4OTJlMzcyMzM3MTVkNmMzOTUyOTUxZmM5MWVjOWIwYmE2NiIsInNlbGVjdGVkIjoiNTIzZDQ0NTU2MDkwMmQ4OGJmYTNkNGJjYTlhNjA4OTJlMzcyMzM3MTVkNmMzOTUyOTUxZmM5MWVjOWIwYmE2NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnU3RhdGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnU3RhdGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzBlMTY2YTI1MjEyZGQ4MjhkZTFmOTJiMTc4MTExNGI0ZjU3OWMyYmZkNTI4YTY3MzBkMGYyYzZmZDM3MGQyZCIsInNlbGVjdGVkIjoiMzBlMTY2YTI1MjEyZGQ4MjhkZTFmOTJiMTc4MTExNGI0ZjU3OWMyYmZkNTI4YTY3MzBkMGYyYzZmZDM3MGQyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnU3RhdGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjYmNmMzhhYjZiOWQ1ZDQzOTlmZTYxNDlmNmU1YjUxZTdlMzVlMDJkMDcyYmNiMzg5YzE5MzA0OWM1YzBjMjg3Iiwic2VsZWN0ZWQiOiJjYmNmMzhhYjZiOWQ1ZDQzOTlmZTYxNDlmNmU1YjUxZTdlMzVlMDJkMDcyYmNiMzg5YzE5MzA0OWM1YzBjMjg3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2V0RnVuY3Rpb25CdWdTdGF0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnU3RhdGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNldEZ1bmN0aW9uQnVnU3RhdGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzZXRGdW5jdGlvbkJ1Z1N0YXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
