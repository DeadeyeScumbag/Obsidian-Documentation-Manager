---
fileName: "[validation.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/paths/validation.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# isOutsideRoot
---
<!-- id:functionDescription -->
Checks whether a relative path escapes its root or is absolute.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6d150247af2453a585c0b5ab715b900f7a328da9a35f4ba9ebe6cbcfc391d76f -->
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
<!-- id:propsTable.relativePath -->
<tr>
<!-- id:propsTable.relativePath.name -->
<td style="vertical-align: middle;"><code>relativePath</code></td>
<!-- /id:propsTable.relativePath.name -->
<!-- id:propsTable.relativePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.relativePath.type -->
<!-- id:propsTable.relativePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.relativePath.req -->
<!-- id:propsTable.relativePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.relativePath.default -->
<!-- id:propsTable.relativePath.desciption -->
<td style="vertical-align: middle;">The path relative to the root.</td>
<!-- /id:propsTable.relativePath.desciption -->
</tr>
<!-- /id:propsTable.relativePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the path is outside the root.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:aae810c9a3b721032b43fa490c7a158702f574f5305338c5dee0abecba341b48 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// relativePath: string (required) - The path relative to the root.
const result = isOutsideRoot(relativePath);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:8533cecc8781f5c636d4e138c388d74273619b5f03f7ba173adaa5b8886a04f7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `relativePath.startsWith`, `path.isAbsolute`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:215bf78b8d3d801ae7ac129bf395365b8d9e8868f5b0b5b960640a63bc60a3ea -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->


---
<br>
<br>


# noSymlinksInPath
---
<!-- id:functionDescription -->
Rejects symbolic links in existing components of a managed path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6549c35b7643c1762c5c369ad5c8b73e1117b6197b780305f941c74a995c7ca2 -->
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
<!-- id:propsTable.rootPath -->
<tr>
<!-- id:propsTable.rootPath.name -->
<td style="vertical-align: middle;"><code>rootPath</code></td>
<!-- /id:propsTable.rootPath.name -->
<!-- id:propsTable.rootPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.rootPath.type -->
<!-- id:propsTable.rootPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.rootPath.req -->
<!-- id:propsTable.rootPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.rootPath.default -->
<!-- id:propsTable.rootPath.desciption -->
<td style="vertical-align: middle;">The root from which to check.</td>
<!-- /id:propsTable.rootPath.desciption -->
</tr>
<!-- /id:propsTable.rootPath -->
<!-- id:propsTable.relativePath -->
<tr>
<!-- id:propsTable.relativePath.name -->
<td style="vertical-align: middle;"><code>relativePath</code></td>
<!-- /id:propsTable.relativePath.name -->
<!-- id:propsTable.relativePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.relativePath.type -->
<!-- id:propsTable.relativePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.relativePath.req -->
<!-- id:propsTable.relativePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.relativePath.default -->
<!-- id:propsTable.relativePath.desciption -->
<td style="vertical-align: middle;">The path to check beneath the root.</td>
<!-- /id:propsTable.relativePath.desciption -->
</tr>
<!-- /id:propsTable.relativePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the path has been checked.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0432fc86655010d3e9edd5ade12ca2189b48255ddb7ae3a77184348c1e25bba0 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// rootPath: string (required) - The root from which to check.
// relativePath: string (required) - The path to check beneath the root.
await noSymlinksInPath(rootPath, relativePath);
```
<!-- /id:example -->
<!-- odm:example-hash:da5adb7e71ce0006549fb8d92672ce4d005ae405a8684469ca405d33aeedba42 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `relativePath.split(path.sep).filter`, `relativePath.split`, `path.join`, `isSymLink`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fbadd4f06a24b7bebbda9cc2b9ebf9e82213bb55151d6cb55ab350279bddc8c4 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:d6a9e080cb66efe1f1762046c06e1101de532019ea541df358db7c6caad1e47f -->


---
<br>
<br>


# isInsideRoot
---
<!-- id:functionDescription -->
Checks whether a target is the root or lies beneath it.
<!-- /id:functionDescription -->
<!-- odm:description-hash:77274e8e932a6600f18a958e72f1aa28cb8f66008752e3faa392ca0544ed7b2d -->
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
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;">The root path.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The target path to check.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the target is inside the root.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:fd175920b9802bf7469f397909d48259df39446a80cf839695251eb0f74917e6 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// root: string (required) - The root path.
// target: string (required) - The target path to check.
const result = isInsideRoot(root, target);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:7fd857afaf6d52b54191677ec39651c952676c468449ae12ae6d4d68be007af4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.relative`, `relative.startsWith`, `path.isAbsolute`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5abe3206422cbc7e390d1783187fdd6188e3d0c08bff7c39faf39912a7c68509 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->


---
<br>
<br>


# ensureRegFileDest
---
<!-- id:functionDescription -->
Rejects an existing destination unless it is a regular file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6d1da8a2c5ebc657672acacf67cbf62555f93493a059eb3e344bdb9c509017a2 -->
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
<td style="vertical-align: middle;">The destination path to check.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the destination is acceptable.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:66787f53a29157894122c3239369ddd1cb4b38c5ef56dc77334f8260642ff828 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The destination path to check.
await ensureRegFileDest(targetPath);
```
<!-- /id:example -->
<!-- odm:example-hash:e68edfc427378b2a914052a3f2e7427670a28833f7b95b7b8f4baed833223f72 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `safeLstat`, `stats.isFile`, `stats.isSymbolicLink`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8b41eee9ed6004ab6e728528c35021a4bd0b8465dc1dd107572a7e505fc81517 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:523099d95bb36be1a8958235f7d51556436aad7ef4c4487a9d663a5b334689ba -->


---
<br>
<br>


# ensurePathDoesNotExist
---
<!-- id:functionDescription -->
Rejects a destination that already exists.
<!-- /id:functionDescription -->
<!-- odm:description-hash:55e929187dcdcdb2c4f604d68bae921d2939c4c1638fd3ffe03692025929d92f -->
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
<td style="vertical-align: middle;">The destination path to check.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves if the path does not exist.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:289f958dbb88f9734451ecd943e2fe1e8e4c0c90569844ca025d66435cd295ff -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The destination path to check.
await ensurePathDoesNotExist(targetPath);
```
<!-- /id:example -->
<!-- odm:example-hash:e60ec92d7c342acecca446d07b1b50c4a5f47e59af8c170664eca9af77b0893f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `safeLstat`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e0cfd9ac9b552d91ce52cfd146e3f16670b360094ff59370eb56058e507713ab -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSystem`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:523099d95bb36be1a8958235f7d51556436aad7ef4c4487a9d663a5b334689ba -->


---
<br>
<br>


# isAbsolute
---
<!-- id:functionDescription -->
Checks whether a path is absolute.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f03b3040637abe74963fd2e8f16cddf364000f928559796839a67a8f0f1086c5 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The path to check.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the path is absolute.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b5aab2216679b7df865413ff5c14b2e7a111e477c78d6a4d1865d3d1c4bf1c96 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// target: string (required) - The path to check.
const result = isAbsolute(target);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:14acc1729480f522b37b09a631ea08018c9ff1e2888e4b5d09ce6dc3827cd5c1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.isAbsolute`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4793e9a1e6a1729cb530da9ed0883d8bcdbb7f060e50e3bb2d40211bbb978649 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->


---
<br>
<br>


# isSupportedExt
---
<!-- id:functionDescription -->
Checks whether an extension is configured for source files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:67b2f9392c6678f2f3eb850f509df148fb8349f3767fad53b359224c8e8a059a -->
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
<!-- id:propsTable.ext -->
<tr>
<!-- id:propsTable.ext.name -->
<td style="vertical-align: middle;"><code>ext</code></td>
<!-- /id:propsTable.ext.name -->
<!-- id:propsTable.ext.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.ext.type -->
<!-- id:propsTable.ext.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.ext.req -->
<!-- id:propsTable.ext.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.ext.default -->
<!-- id:propsTable.ext.desciption -->
<td style="vertical-align: middle;">The extension to check.</td>
<!-- /id:propsTable.ext.desciption -->
</tr>
<!-- /id:propsTable.ext -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the extension is supported.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b833b16a8d618edf64b48cd04df582a3dd0dfb8e3cb159f2094c5b0e8405d12e -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// ext: string (required) - The extension to check.
const result = isSupportedExt(ext);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:d9aa9ea9a8483218ebda17f8db4f9ad6b7991127f1f4475577376473e6a330e4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `SOURCE_FILE_EXTENSIONS.has`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1ab2ded6fe6b6b0661c87b5bb2a36145047614a0a47d9a531de17c6915dc9176 -->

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


# isSrcFileType
---
<!-- id:functionDescription -->
Checks whether a filename ends with a configured source extension.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f7f64c57389dbda95b38f42350017347514f205be6b763e53b8a7f96a9a07d1b -->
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
<!-- id:propsTable.fileName -->
<tr>
<!-- id:propsTable.fileName.name -->
<td style="vertical-align: middle;"><code>fileName</code></td>
<!-- /id:propsTable.fileName.name -->
<!-- id:propsTable.fileName.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fileName.type -->
<!-- id:propsTable.fileName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fileName.req -->
<!-- id:propsTable.fileName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fileName.default -->
<!-- id:propsTable.fileName.desciption -->
<td style="vertical-align: middle;">The filename to check.</td>
<!-- /id:propsTable.fileName.desciption -->
</tr>
<!-- /id:propsTable.fileName -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the filename has a supported source extension.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:20609fdcb32a1c577662fd699d123dfedb6532fa522d9d4374496e48b5ced605 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// fileName: string (required) - The filename to check.
const result = isSrcFileType(fileName);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:6d5986f545ddd1e2f32dc76f8afdd6b256256bb79e51f22c643e4677f4874213 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `SOURCE_FILE_EXTENSIONS.entries().some`, `SOURCE_FILE_EXTENSIONS.entries`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3d8e0c6eb29409ad92a50bb11cddcf9a656a5c42b92ba24910aa3e443595da32 -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJpc091dHNpZGVSb290XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWNiMmFkYTQ5MjhmYTBiYjc5MjUzYzM3NzFlNWQ5MGM0NmRhNzIzMjJjMjUwNWVkN2Y3MzQ1MGU2MGQ5YmFkOSIsInNlbGVjdGVkIjoiOWNiMmFkYTQ5MjhmYTBiYjc5MjUzYzM3NzFlNWQ5MGM0NmRhNzIzMjJjMjUwNWVkN2Y3MzQ1MGU2MGQ5YmFkOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNmQxNTAyNDdhZjI0NTNhNTg1YzBiNWFiNzE1YjkwMGY3YTMyOGRhOWEzNWY0YmE5ZWJlNmNiY2ZjMzkxZDc2ZiIsInNlbGVjdGVkIjoiNmQxNTAyNDdhZjI0NTNhNTg1YzBiNWFiNzE1YjkwMGY3YTMyOGRhOWEzNWY0YmE5ZWJlNmNiY2ZjMzkxZDc2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc091dHNpZGVSb290XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc091dHNpZGVSb290XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNPdXRzaWRlUm9vdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxMTAzOTUxOGFmZjc2M2Y0Mzk4M2JmNDFiNzQ0MWRiYTNiMGI0OWQxMjg1MjBjMTA5ODRjYjAwYWFkMjVjM2Y2Iiwic2VsZWN0ZWQiOiIxMTAzOTUxOGFmZjc2M2Y0Mzk4M2JmNDFiNzQ0MWRiYTNiMGI0OWQxMjg1MjBjMTA5ODRjYjAwYWFkMjVjM2Y2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNPdXRzaWRlUm9vdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc091dHNpZGVSb290XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImFhZTgxMGM5YTNiNzIxMDMyYjQzZmE0OTBjN2ExNTg3MDJmNTc0ZjUzMDUzMzhjNWRlZTBhYmVjYmEzNDFiNDgiLCJzZWxlY3RlZCI6ImFhZTgxMGM5YTNiNzIxMDMyYjQzZmE0OTBjN2ExNTg3MDJmNTc0ZjUzMDUzMzhjNWRlZTBhYmVjYmEzNDFiNDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc091dHNpZGVSb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNPdXRzaWRlUm9vdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NTMzY2VjYzg3ODFmNWM2MzZkNGUxMzhjMzg4ZDc0MjczNjE5YjVmMDNmN2JhMTczYWRhYTViODg4NmEwNGY3Iiwic2VsZWN0ZWQiOiI4NTMzY2VjYzg3ODFmNWM2MzZkNGUxMzhjMzg4ZDc0MjczNjE5YjVmMDNmN2JhMTczYWRhYTViODg4NmEwNGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNPdXRzaWRlUm9vdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjIxNWJmNzhiOGQzZDgwMWFlN2FjMTI5YmYzOTUzNjViOGQ5ZTg4NjhmNWIwYjViOTYwNjQwYTYzYmM2MGEzZWEiLCJzZWxlY3RlZCI6IjIxNWJmNzhiOGQzZDgwMWFlN2FjMTI5YmYzOTUzNjViOGQ5ZTg4NjhmNWIwYjViOTYwNjQwYTYzYmM2MGEzZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc091dHNpZGVSb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNPdXRzaWRlUm9vdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNPdXRzaWRlUm9vdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsInNlbGVjdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzT3V0c2lkZVJvb3RcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9TeW1saW5rc0luUGF0aFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImM5ZGM1M2E4ZGI3ODRlMDg0OGYyMjA4N2JmMWI2MWVjZTEwNWNkNjE4YTVlZDg0NDI2NjVhMjVjNjFjMDA3NGQiLCJzZWxlY3RlZCI6ImM5ZGM1M2E4ZGI3ODRlMDg0OGYyMjA4N2JmMWI2MWVjZTEwNWNkNjE4YTVlZDg0NDI2NjVhMjVjNjFjMDA3NGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjY1NDljMzViNzY0M2MxNzYyYzVjMzY5YWQ1YzhiNzNlMTExN2I2MTk3Yjc4MDMwNWY5NDFjNzRhOTk1YzdjYTIiLCJzZWxlY3RlZCI6IjY1NDljMzViNzY0M2MxNzYyYzVjMzY5YWQ1YzhiNzNlMTExN2I2MTk3Yjc4MDMwNWY5NDFjNzRhOTk1YzdjYTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9TeW1saW5rc0luUGF0aFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9TeW1saW5rc0luUGF0aFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vU3ltbGlua3NJblBhdGhcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDM3YTBhZDViZTI2YWMxY2VkNGQxMjMxMWQwMjVmNzI5Yjc1NGRjMmE1OThiY2Q1OWJmYTg1ZDAxODk2ZGZjNCIsInNlbGVjdGVkIjoiMDM3YTBhZDViZTI2YWMxY2VkNGQxMjMxMWQwMjVmNzI5Yjc1NGRjMmE1OThiY2Q1OWJmYTg1ZDAxODk2ZGZjNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vU3ltbGlua3NJblBhdGhcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9TeW1saW5rc0luUGF0aFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNDMyZmM4NjY1NTAxMGQzZTllZGQ1YWRlMTJjYTIxODliNDgyNTVkZGI3YWUzYTc3MTg0MzQ4YzFlMjViYmEwIiwic2VsZWN0ZWQiOiIwNDMyZmM4NjY1NTAxMGQzZTllZGQ1YWRlMTJjYTIxODliNDgyNTVkZGI3YWUzYTc3MTg0MzQ4YzFlMjViYmEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9TeW1saW5rc0luUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vU3ltbGlua3NJblBhdGhcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZGE1YWRiN2U3MWNlMDAwNjU0OWZiOGQ5MjY3MmNlNGQwMDVhZTQwNWE4Njg0NDY5Y2E0MDVkMzNhZWVkYmE0MiIsInNlbGVjdGVkIjoiZGE1YWRiN2U3MWNlMDAwNjU0OWZiOGQ5MjY3MmNlNGQwMDVhZTQwNWE4Njg0NDY5Y2E0MDVkMzNhZWVkYmE0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vU3ltbGlua3NJblBhdGhcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmYmFkZDRmMDZhMjRiN2JlYmJkYTljYzJiOWViZjllODIyMTNiYjU1MTUxZDZjYjU1YWIzNTAyNzliZGRjOGM0Iiwic2VsZWN0ZWQiOiJmYmFkZDRmMDZhMjRiN2JlYmJkYTljYzJiOWViZjllODIyMTNiYjU1MTUxZDZjYjU1YWIzNTAyNzliZGRjOGM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9TeW1saW5rc0luUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vU3ltbGlua3NJblBhdGhcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vU3ltbGlua3NJblBhdGhcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImQ2YTllMDgwY2I2NmVmZTFmMTc2MjA0NmMwNmUxMTAxZGU1MzIwMTllYTU0MWRmMzU4ZGI3YzZjYWFkMWU0N2YiLCJzZWxlY3RlZCI6ImQ2YTllMDgwY2I2NmVmZTFmMTc2MjA0NmMwNmUxMTAxZGU1MzIwMTllYTU0MWRmMzU4ZGI3YzZjYWFkMWU0N2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub1N5bWxpbmtzSW5QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSW5zaWRlUm9vdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQxOGE0YjMzNTI2NTNhNDJkOTZjNDQ3OTBlNjJhNWE4Njc2MGIxNzQyYzU5ODZkMDFhYmRjYzU4NzUyZGFjN2QiLCJzZWxlY3RlZCI6ImQxOGE0YjMzNTI2NTNhNDJkOTZjNDQ3OTBlNjJhNWE4Njc2MGIxNzQyYzU5ODZkMDFhYmRjYzU4NzUyZGFjN2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0luc2lkZVJvb3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzcyNzRlOGU5MzJhNjYwMGYxOGE5NThlNzJmMWFhMjhjYjhmNjYwMDg3NTJlM2ZhYTM5MmNhMDU0NGVkN2IyZCIsInNlbGVjdGVkIjoiNzcyNzRlOGU5MzJhNjYwMGYxOGE5NThlNzJmMWFhMjhjYjhmNjYwMDg3NTJlM2ZhYTM5MmNhMDU0NGVkN2IyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSW5zaWRlUm9vdFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSW5zaWRlUm9vdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjJmNTQ5NWI3MTc1ZWMwNTM3YTI4NDhmOTZhNmY1MmZjNDM3MzQwYzg2ODM5YzRiYTI5NTNmYTBjMmY5MTFjY2MiLCJzZWxlY3RlZCI6IjJmNTQ5NWI3MTc1ZWMwNTM3YTI4NDhmOTZhNmY1MmZjNDM3MzQwYzg2ODM5YzRiYTI5NTNmYTBjMmY5MTFjY2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0luc2lkZVJvb3RcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0luc2lkZVJvb3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSW5zaWRlUm9vdFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSW5zaWRlUm9vdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmZDE3NTkyMGI5ODAyYmY3NDY5ZjM5NzkwOWQ0ODI1OWRmMzk0NDZhODBjZjgzOTY5NTI1MWViMGY3NDkxN2U2Iiwic2VsZWN0ZWQiOiJmZDE3NTkyMGI5ODAyYmY3NDY5ZjM5NzkwOWQ0ODI1OWRmMzk0NDZhODBjZjgzOTY5NTI1MWViMGY3NDkxN2U2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjdmZDg1N2FmYWY2ZDUyYjU0MTkxNjc3ZWMzOTY1MWM5NTI2NzZjNDY4NDQ5YWUxMmFlNmQ0ZDY4YmUwMDdhZjQiLCJzZWxlY3RlZCI6IjdmZDg1N2FmYWY2ZDUyYjU0MTkxNjc3ZWMzOTY1MWM5NTI2NzZjNDY4NDQ5YWUxMmFlNmQ0ZDY4YmUwMDdhZjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0luc2lkZVJvb3RcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0luc2lkZVJvb3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjVhYmUzMjA2NDIyY2JjN2UzOTBkMTc4MzE4N2ZkZDYxODhlM2QwYzA4YmZmN2MzOWZhZjM5OTEyYTdjNjg1MDkiLCJzZWxlY3RlZCI6IjVhYmUzMjA2NDIyY2JjN2UzOTBkMTc4MzE4N2ZkZDYxODhlM2QwYzA4YmZmN2MzOWZhZjM5OTEyYTdjNjg1MDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0luc2lkZVJvb3RcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzSW5zaWRlUm9vdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4Iiwic2VsZWN0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNJbnNpZGVSb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODg4MTgwNDU2MDhlZDNjOGM4OTU0YTM2MTBiNWQ5OWUzODNhMGVlNjFmMmNlODYwM2I3NjE4YzgxMjhkM2FhOCIsInNlbGVjdGVkIjoiODg4MTgwNDU2MDhlZDNjOGM4OTU0YTM2MTBiNWQ5OWUzODNhMGVlNjFmMmNlODYwM2I3NjE4YzgxMjhkM2FhOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjZkMWRhOGEyYzVlYmM2NTc2NzJhY2FjZjY3Y2JmNjI1NTVmOTM0OTNhMDU5ZWIzZTM0NGJkYjljNTA5MDE3YTIiLCJzZWxlY3RlZCI6IjZkMWRhOGEyYzVlYmM2NTc2NzJhY2FjZjY3Y2JmNjI1NTVmOTM0OTNhMDU5ZWIzZTM0NGJkYjljNTA5MDE3YTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVSZWdGaWxlRGVzdFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVSZWdGaWxlRGVzdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjkwMDdkYjMxYzY4MTFjZTJjMjVkN2VmNjc1ZGE4NjMxYjBlZTVhM2Y2NTZkMWFlOGY0ZjUxODFmZjcxOGUwZWYiLCJzZWxlY3RlZCI6IjkwMDdkYjMxYzY4MTFjZTJjMjVkN2VmNjc1ZGE4NjMxYjBlZTVhM2Y2NTZkMWFlOGY0ZjUxODFmZjcxOGUwZWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVSZWdGaWxlRGVzdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVSZWdGaWxlRGVzdFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjY2Nzg3ZjUzYTI5MTU3ODk0MTIyYzMyMzkzNjlkZGQxY2I0YjM4YzVlZjU2ZGM3NzMzNGY4MjYwNjQyZmY4MjgiLCJzZWxlY3RlZCI6IjY2Nzg3ZjUzYTI5MTU3ODk0MTIyYzMyMzkzNjlkZGQxY2I0YjM4YzVlZjU2ZGM3NzMzNGY4MjYwNjQyZmY4MjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVSZWdGaWxlRGVzdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU2OGVkZmM0MjczNzhiMmE5MTQwNTJhM2YyZTc0Mjc2NzBhMjg4MzNmN2I5NWI3YjhmNGJhZWQ4MzMyMjNmNzIiLCJzZWxlY3RlZCI6ImU2OGVkZmM0MjczNzhiMmE5MTQwNTJhM2YyZTc0Mjc2NzBhMjg4MzNmN2I5NWI3YjhmNGJhZWQ4MzMyMjNmNzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVSZWdGaWxlRGVzdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4YjQxZWVlOWVkNjAwNGFiNmU3Mjg1MjhjMzUwMjFhNGJkMGI4NDY1ZGMxZGQxMDc1NzJhN2U1MDVmYzgxNTE3Iiwic2VsZWN0ZWQiOiI4YjQxZWVlOWVkNjAwNGFiNmU3Mjg1MjhjMzUwMjFhNGJkMGI4NDY1ZGMxZGQxMDc1NzJhN2U1MDVmYzgxNTE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUmVnRmlsZURlc3RcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUmVnRmlsZURlc3RcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUmVnRmlsZURlc3RcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVJlZ0ZpbGVEZXN0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1MjMwOTlkOTViYjM2YmUxYTg5NTgyMzVmN2Q1MTU1NjQzNmFhZDdlZjRjNDQ4N2E5ZDY2M2E1YjMzNDY4OWJhIiwic2VsZWN0ZWQiOiI1MjMwOTlkOTViYjM2YmUxYTg5NTgyMzVmN2Q1MTU1NjQzNmFhZDdlZjRjNDQ4N2E5ZDY2M2E1YjMzNDY4OWJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUmVnRmlsZURlc3RcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUGF0aERvZXNOb3RFeGlzdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijk3YTIzMjM4NzdmYjFmMGFlMzU4YjYzMTdmYzNjYWFmNTQyZDVhOWYzNmJiYThjMTg2MGRkMWIyZWZhNWJiNWQiLCJzZWxlY3RlZCI6Ijk3YTIzMjM4NzdmYjFmMGFlMzU4YjYzMTdmYzNjYWFmNTQyZDVhOWYzNmJiYThjMTg2MGRkMWIyZWZhNWJiNWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU1ZTkyOTE4N2RjZGNkYjJjNGY2MDRkNjhiYWU5MjFkMjkzOWM0YzE2MzhmZDNmZmUwMzY5MjAyNTkyOWQ5MmYiLCJzZWxlY3RlZCI6IjU1ZTkyOTE4N2RjZGNkYjJjNGY2MDRkNjhiYWU5MjFkMjkzOWM0YzE2MzhmZDNmZmUwMzY5MjAyNTkyOWQ5MmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUGF0aERvZXNOb3RFeGlzdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUGF0aERvZXNOb3RFeGlzdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVBhdGhEb2VzTm90RXhpc3RcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTAwN2RiMzFjNjgxMWNlMmMyNWQ3ZWY2NzVkYTg2MzFiMGVlNWEzZjY1NmQxYWU4ZjRmNTE4MWZmNzE4ZTBlZiIsInNlbGVjdGVkIjoiOTAwN2RiMzFjNjgxMWNlMmMyNWQ3ZWY2NzVkYTg2MzFiMGVlNWEzZjY1NmQxYWU4ZjRmNTE4MWZmNzE4ZTBlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVBhdGhEb2VzTm90RXhpc3RcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUGF0aERvZXNOb3RFeGlzdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyODlmOTU4ZGJiODhmOTczNDQ1MWVjZDk0M2UyZmUxZThlNGMwYzkwNTY5ODQ0Y2EwMjVkNjY0MzVjZDI5NWZmIiwic2VsZWN0ZWQiOiIyODlmOTU4ZGJiODhmOTczNDQ1MWVjZDk0M2UyZmUxZThlNGMwYzkwNTY5ODQ0Y2EwMjVkNjY0MzVjZDI5NWZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUGF0aERvZXNOb3RFeGlzdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVBhdGhEb2VzTm90RXhpc3RcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTYwZWM5MmQ3YzM0MmFjZWNjYTQ0NmQwN2IxYjUwYzRhNWY0N2U1OWFmOGMxNzA2NjRlY2E5YWY3N2IwODkzZiIsInNlbGVjdGVkIjoiZTYwZWM5MmQ3YzM0MmFjZWNjYTQ0NmQwN2IxYjUwYzRhNWY0N2U1OWFmOGMxNzA2NjRlY2E5YWY3N2IwODkzZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVBhdGhEb2VzTm90RXhpc3RcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlMGNmZDlhYzliNTUyZDkxY2U1MmNmZDE0NmUzZjE2NjcwYjM2MDA5NGZmNTkzNzBlYjU2MDU4ZTUwNzcxM2FiIiwic2VsZWN0ZWQiOiJlMGNmZDlhYzliNTUyZDkxY2U1MmNmZDE0NmUzZjE2NjcwYjM2MDA5NGZmNTkzNzBlYjU2MDU4ZTUwNzcxM2FiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlUGF0aERvZXNOb3RFeGlzdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVBhdGhEb2VzTm90RXhpc3RcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZVBhdGhEb2VzTm90RXhpc3RcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjUyMzA5OWQ5NWJiMzZiZTFhODk1ODIzNWY3ZDUxNTU2NDM2YWFkN2VmNGM0NDg3YTlkNjYzYTViMzM0Njg5YmEiLCJzZWxlY3RlZCI6IjUyMzA5OWQ5NWJiMzZiZTFhODk1ODIzNWY3ZDUxNTU2NDM2YWFkN2VmNGM0NDg3YTlkNjYzYTViMzM0Njg5YmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVQYXRoRG9lc05vdEV4aXN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzQWJzb2x1dGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwZjk1MTViNjM1ZWFlNDdlNGY4ZjBmYTE3OWI4NWQ0ZDkzYjc0YWU1MWU1MGVmNGM1ODFhYjNjMzU2YTA2NTQ0Iiwic2VsZWN0ZWQiOiIwZjk1MTViNjM1ZWFlNDdlNGY4ZjBmYTE3OWI4NWQ0ZDkzYjc0YWU1MWU1MGVmNGM1ODFhYjNjMzU2YTA2NTQ0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmMDNiMzA0MDYzN2FiZTc0OTYzZmQyZThmMTZjZGRmMzY0MDAwZjkyODU1OTc5NjgzOWE2N2E4ZjBmMTA4NmM1Iiwic2VsZWN0ZWQiOiJmMDNiMzA0MDYzN2FiZTc0OTYzZmQyZThmMTZjZGRmMzY0MDAwZjkyODU1OTc5NjgzOWE2N2E4ZjBmMTA4NmM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzQWJzb2x1dGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzQWJzb2x1dGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0Fic29sdXRlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjI3Zjk2MWQ4ODJmMjc3NTMzYTU0MjcwNDYxOWJmZTY5NWE0YzcwYTllMDI3ZmQyMjU5NDZhOTFmY2NhYzY3ZmIiLCJzZWxlY3RlZCI6IjI3Zjk2MWQ4ODJmMjc3NTMzYTU0MjcwNDYxOWJmZTY5NWE0YzcwYTllMDI3ZmQyMjU5NDZhOTFmY2NhYzY3ZmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0Fic29sdXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzQWJzb2x1dGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjVhYWIyMjE2Njc5YjdkZjg2NTQxM2ZmNWMxNGIyZTdhMTExZTQ3N2M3OGQ2YTRkMTg2NWQzZDFjNGJmMWM5NiIsInNlbGVjdGVkIjoiYjVhYWIyMjE2Njc5YjdkZjg2NTQxM2ZmNWMxNGIyZTdhMTExZTQ3N2M3OGQ2YTRkMTg2NWQzZDFjNGJmMWM5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzQWJzb2x1dGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0Fic29sdXRlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjE0YWNjMTcyOTQ4MGY1MjJiMzdiMDlhNjMxZWEwODAxOGM5ZmYxZTI4ODhlNGI1ZDA5Y2U2ZGMzODI3Y2Q1YzEiLCJzZWxlY3RlZCI6IjE0YWNjMTcyOTQ4MGY1MjJiMzdiMDlhNjMxZWEwODAxOGM5ZmYxZTI4ODhlNGI1ZDA5Y2U2ZGMzODI3Y2Q1YzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0Fic29sdXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDc5M2U5YTFlNmExNzI5Y2I1MzBkYTllZDA4ODNkOGJjZGJiN2YwNjBlNTBlM2JiMmQ0MDIxMWJiYjk3ODY0OSIsInNlbGVjdGVkIjoiNDc5M2U5YTFlNmExNzI5Y2I1MzBkYTllZDA4ODNkOGJjZGJiN2YwNjBlNTBlM2JiMmQ0MDIxMWJiYjk3ODY0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzQWJzb2x1dGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0Fic29sdXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc0Fic29sdXRlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4Iiwic2VsZWN0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNBYnNvbHV0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQwM2Y0OGUxZTc5OWYxYWViZjZkZjhlODNlZmJiMzcyYTZjOTUzMmZmMjc2MjdhMjcxZGZlZGNlNzNkNDlmMWMiLCJzZWxlY3RlZCI6ImQwM2Y0OGUxZTc5OWYxYWViZjZkZjhlODNlZmJiMzcyYTZjOTUzMmZmMjc2MjdhMjcxZGZlZGNlNzNkNDlmMWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2N2IyZjkzOTJjNjY3OGYyZjNlYjg1MGY1MDlkZjE0OGZiODM0OWYzNzY3ZmFkNTNiMzU5MjI0YzhlOGEwNTlhIiwic2VsZWN0ZWQiOiI2N2IyZjkzOTJjNjY3OGYyZjNlYjg1MGY1MDlkZjE0OGZiODM0OWYzNzY3ZmFkNTNiMzU5MjI0YzhlOGEwNTlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTdXBwb3J0ZWRFeHRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTdXBwb3J0ZWRFeHRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NmJkYzc4YzMwNDI3MjQwNGE2MGE2MzAxZWU3N2Q0NjY2NzFjZGFkNDE0NjYyYTliMmJkYzNkM2JlNGQ2NzY1Iiwic2VsZWN0ZWQiOiI1NmJkYzc4YzMwNDI3MjQwNGE2MGE2MzAxZWU3N2Q0NjY2NzFjZGFkNDE0NjYyYTliMmJkYzNkM2JlNGQ2NzY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTdXBwb3J0ZWRFeHRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTdXBwb3J0ZWRFeHRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJiODMzYjE2YThkNjE4ZWRmNjRiNDhjZDA0ZGY1ODJhM2RkMGRmYjhlM2NiMTU5ZjIwOTRjNWIwZTg0MDVkMTJlIiwic2VsZWN0ZWQiOiJiODMzYjE2YThkNjE4ZWRmNjRiNDhjZDA0ZGY1ODJhM2RkMGRmYjhlM2NiMTU5ZjIwOTRjNWIwZTg0MDVkMTJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTdXBwb3J0ZWRFeHRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkOWFhOWVhOWE4NDgzMjE4ZWJkYTE3ZjhkYjRmOWFkNmI3OTkxMTI3ZjFmNDQ3NTU3NzM3NjQ3M2U2YTMzMGU0Iiwic2VsZWN0ZWQiOiJkOWFhOWVhOWE4NDgzMjE4ZWJkYTE3ZjhkYjRmOWFkNmI3OTkxMTI3ZjFmNDQ3NTU3NzM3NjQ3M2U2YTMzMGU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTdXBwb3J0ZWRFeHRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWFiMmRlZDZmZTZiNmIwNjYxYzg3YjViYjJhMzYxNDUwNDc2MTRhMGE0N2Q5YTUzMWRlMTdjNjkxNWRjOTE3NiIsInNlbGVjdGVkIjoiMWFiMmRlZDZmZTZiNmIwNjYxYzg3YjViYjJhMzYxNDUwNDc2MTRhMGE0N2Q5YTUzMWRlMTdjNjkxNWRjOTE3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3VwcG9ydGVkRXh0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3VwcG9ydGVkRXh0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3VwcG9ydGVkRXh0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N1cHBvcnRlZEV4dFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsInNlbGVjdGVkIjoiMjUxMWMxYzJiNjE3NzEzMjliY2Q5MDIyNTBiODExNDE3MDA1NzU0ODgwMWY2NmUzNjBjZDMyYTQ4ODMzMDJiNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3VwcG9ydGVkRXh0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3JjRmlsZVR5cGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwZjMzNWRhNTE5MDA5MWYxMGM5ZWVkMWY1NDMyZTMyOGNmOTRlMjg0MTg2MTMxOTU5NTMyNDNkMDRhZmIxOWM4Iiwic2VsZWN0ZWQiOiIwZjMzNWRhNTE5MDA5MWYxMGM5ZWVkMWY1NDMyZTMyOGNmOTRlMjg0MTg2MTMxOTU5NTMyNDNkMDRhZmIxOWM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmN2Y2NGM1NzM4OWRiZGE5NWIzOGY0MjM1MDAxNzM0NzUxNGYyMDViZTZiNzYzZTUzYjhhN2Y5NmE5YTA3ZDFiIiwic2VsZWN0ZWQiOiJmN2Y2NGM1NzM4OWRiZGE5NWIzOGY0MjM1MDAxNzM0NzUxNGYyMDViZTZiNzYzZTUzYjhhN2Y5NmE5YTA3ZDFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3JjRmlsZVR5cGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3JjRmlsZVR5cGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1NyY0ZpbGVUeXBlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZjNzE3NDQ1ODJmYjY5OTE4YzQzODQxYTczZDU3NGNjZjE2MmIwYTAxNjk5NDAyMTFlYmY1NjJmNWJlYTVmYjIiLCJzZWxlY3RlZCI6IjZjNzE3NDQ1ODJmYjY5OTE4YzQzODQxYTczZDU3NGNjZjE2MmIwYTAxNjk5NDAyMTFlYmY1NjJmNWJlYTVmYjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1NyY0ZpbGVUeXBlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3JjRmlsZVR5cGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjA2MDlmZGNiMzJhMWM1Nzc2NjJmZDY5OWQxMjNkZmVkYjY1MzJmYTUyMmQ5ZDQzNzQ0OTZlNDhiNWNlZDYwNSIsInNlbGVjdGVkIjoiMjA2MDlmZGNiMzJhMWM1Nzc2NjJmZDY5OWQxMjNkZmVkYjY1MzJmYTUyMmQ5ZDQzNzQ0OTZlNDhiNWNlZDYwNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3JjRmlsZVR5cGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1NyY0ZpbGVUeXBlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjZkNTk4NmY1NDVkZGQxZTJmMzJkYzc2ZjhhZmRkNmIyNTYyNTZiYjc5ZTUxZjIyYzY0M2U0Njc3ZjQ4NzQyMTMiLCJzZWxlY3RlZCI6IjZkNTk4NmY1NDVkZGQxZTJmMzJkYzc2ZjhhZmRkNmIyNTYyNTZiYjc5ZTUxZjIyYzY0M2U0Njc3ZjQ4NzQyMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1NyY0ZpbGVUeXBlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiM2Q4ZTBjNmViMjk0MDlhZDkyYTUwYmIxMWNkZGNmOWE2NTZhNWM0MmI5MmJhMjQ5MTBhYTNlNDQzNTk1ZGEzMiIsInNlbGVjdGVkIjoiM2Q4ZTBjNmViMjk0MDlhZDkyYTUwYmIxMWNkZGNmOWE2NTZhNWM0MmI5MmJhMjQ5MTBhYTNlNDQzNTk1ZGEzMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3JjRmlsZVR5cGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1NyY0ZpbGVUeXBlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1NyY0ZpbGVUeXBlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTcmNGaWxlVHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
