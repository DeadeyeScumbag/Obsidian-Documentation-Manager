---
fileName: "[validation.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileSystem/validation.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# safeLstat
---
<!-- id:functionDescription -->
Reads file information without following symbolic links.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b5377b3f04b15c213ed616b83d2cc917c26143938443d3be1cd2f54479a3a2ba -->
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
<td style="vertical-align: middle;">The path to inspect.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Stats | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The file statistics, or undefined if the path is missing.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:75814cf4c6a07f1c77a9649fdd2bd8efc00b3cb8528455532f8c6e6e5db9bbf1 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await safeLstat(targetPath);
// result: Stats | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:9afb8d22379542a30344efe36ca326e0dec8904c6f86fe7ccfe1cf4b12aacd05 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.lstat`, `isMissingPathError`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0a5af39fc3790f22cc21efdabc98dd8e0e55cd8a5340936c7553fb6fb0311535 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `fs/promises`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c47275d95400074e4de7debd29d6ecada3fed49f310e9398265c474f5d176bd4 -->



---
<br>
<br>


# isSymLink
---
<!-- id:functionDescription -->
Checks whether a path is a symbolic link.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7e3fe5033171116feb5d7a706fa25da0136689f56047c53976046a0e92ad6de4 -->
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
<!-- id:propsTable.path -->
<tr>
<!-- id:propsTable.path.name -->
<td style="vertical-align: middle;"><code>path</code></td>
<!-- /id:propsTable.path.name -->
<!-- id:propsTable.path.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.path.type -->
<!-- id:propsTable.path.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.path.req -->
<!-- id:propsTable.path.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.path.default -->
<!-- id:propsTable.path.desciption -->
<td style="vertical-align: middle;">The path to inspect.</td>
<!-- /id:propsTable.path.desciption -->
</tr>
<!-- /id:propsTable.path -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the path is a symbolic link.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:be1d1d09afac1e3b7d1df21a8ac1393df8adabd53407950f072b6542db5638e8 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await isSymLink(path);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:a07479a988fb6ccb6b6fb4c8e3051970230e98565b71d97d11dd143d1cdfeb5f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `(await fs.lstat(path)).isSymbolicLink`, `fs.lstat`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a6d52e2d71031dce5fb3d7e522867446f45c70ad5f49f33e41298a75ca2361d6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:06511cea21fc7d51583462043fbd8f8adf30b0019d3d8ba7ad776208f1f39788 -->



---
<br>
<br>


# containsMatchingFile
---
<!-- id:functionDescription -->
Searches a directory tree for a file with a supported source extension.
<!-- /id:functionDescription -->
<!-- odm:description-hash:20bf72d920b3c0c6b545585e588613bb8690273ba32e6b466ce6f5b941eab817 -->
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
<!-- id:propsTable.dirPath -->
<tr>
<!-- id:propsTable.dirPath.name -->
<td style="vertical-align: middle;"><code>dirPath</code></td>
<!-- /id:propsTable.dirPath.name -->
<!-- id:propsTable.dirPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.dirPath.type -->
<!-- id:propsTable.dirPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.dirPath.req -->
<!-- id:propsTable.dirPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.dirPath.default -->
<!-- id:propsTable.dirPath.desciption -->
<td style="vertical-align: middle;">The directory to search.</td>
<!-- /id:propsTable.dirPath.desciption -->
</tr>
<!-- /id:propsTable.dirPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether a matching file was found.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:40e8bbd5390b8fe7557244f8f6176324c9ecc0e3cddaccb9bf68a59a95f1fa5f -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await containsMatchingFile(dirPath);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:fe6740eba8c20cab5948ea1bd6445efe321d5128b640176c3e58960a4f0b97d1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.readdir`, `isMissingPathError`, `joinPath`, `entry.isDirectory`, `containsMatchingFile`, `entry.isFile`, `isSupportedExt`, `getExt`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5869c00bf332699d57a163dba05ebd57e989ae67e0c2726d9923d9ca28cc9ddf -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs`, `fs/promises`, `../errorHandling`, `../paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:99f726f72608a734f9797e26e2ef4da4dea19ad183aade5e563f1497fa4df716 -->



---
<br>
<br>


# targType
---
<!-- id:functionDescription -->
Determines whether a path refers to a file or directory.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7fb210ded5ed4dfc5f69de90ffbf792e4368a6489c393b5477b754fb697997aa -->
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
<td style="vertical-align: middle;">The path to inspect.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;TargetType | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The target type, or undefined if it is missing or neither type.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f549f2644933f16b2882497236aea8600e1973edfe3b2eb478a48d1220c7ebc1 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await targType(targetPath);
// result: TargetType | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:254da012360ec234a394a33e00a2b3704f60d3178acf7ab70a33682aa0484515 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `safeLstat`, `stats?.isDirectory`, `stats?.isFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:14ad5a16507b69126f9277cdce181f5141d5e7d507e3d19d9d6bdde7b157e039 -->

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


# isUnderRecentlyRenamedDir
---
<!-- id:functionDescription -->
Checks whether a path lies within a recently renamed directory.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1005caaae5d8839f12abfe82b0e6e0322f861ed0d62d83c6c20b3fce5cb52d67 -->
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
<td style="vertical-align: middle;">The path to check.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Whether the path is inside a recently renamed directory.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:02d8fd20142bf53141279f2df40543947d93048277daab6ccf3fdfa040ac0f6c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = isUnderRecentlyRenamedDir(filePath);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:193b93a69e43160bce0de8e4f752448198aa4841acb7e5669519f87a5cf60aac -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[...recentlyRenamedDirs].some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8f5ca191d7ac9e3ef7ae62201d792a6e1f79e42a6cf365996a1acd1b664ccb76 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../paths`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2360348387717e66614620908aa1744f077d9491b4b80fbfe11d3984b69fd6d2 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzYWZlTHN0YXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwOTliZDA3MmIzZDEwZGM5YzkxZTJkNjQ5OWIxMWM2NThmZTE2ZmQ2ZDljZGNjNTk5Nzc2M2E4NGQwYWIwNDYwIiwic2VsZWN0ZWQiOiIwOTliZDA3MmIzZDEwZGM5YzkxZTJkNjQ5OWIxMWM2NThmZTE2ZmQ2ZDljZGNjNTk5Nzc2M2E4NGQwYWIwNDYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImI1Mzc3YjNmMDRiMTVjMjEzZWQ2MTZiODNkMmNjOTE3YzI2MTQzOTM4NDQzZDNiZTFjZDJmNTQ0NzlhM2EyYmEiLCJzZWxlY3RlZCI6ImI1Mzc3YjNmMDRiMTVjMjEzZWQ2MTZiODNkMmNjOTE3YzI2MTQzOTM4NDQzZDNiZTFjZDJmNTQ0NzlhM2EyYmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZDgzNTQ3MTI4ZjFkYzY2YjY3MDE5NjdmZTY4YmMzYTI0ZDA0MGI1N2ZiYmQ4NjM4NWZmMWY5YTJhOGRmYjU4Iiwic2VsZWN0ZWQiOiI2ZDgzNTQ3MTI4ZjFkYzY2YjY3MDE5NjdmZTY4YmMzYTI0ZDA0MGI1N2ZiYmQ4NjM4NWZmMWY5YTJhOGRmYjU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjViMDkxZjZmZjJkYjY2NTA0NDBmYjRiZTkyOTk3ZTI3MmVmOTJjMzVkNzJlZjY3MzRjMWE1Yjk0YzViMGJmZjgiLCJzZWxlY3RlZCI6IjViMDkxZjZmZjJkYjY2NTA0NDBmYjRiZTkyOTk3ZTI3MmVmOTJjMzVkNzJlZjY3MzRjMWE1Yjk0YzViMGJmZjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzU4MTRjZjRjNmEwN2YxYzc3YTk2NDlmZGQyYmQ4ZWZjMDBiM2NiODUyODQ1NTUzMmY4YzZlNmU1ZGI5YmJmMSIsInNlbGVjdGVkIjoiNzU4MTRjZjRjNmEwN2YxYzc3YTk2NDlmZGQyYmQ4ZWZjMDBiM2NiODUyODQ1NTUzMmY4YzZlNmU1ZGI5YmJmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YWZiOGQyMjM3OTU0MmEzMDM0NGVmZTM2Y2EzMjZlMGRlYzg5MDRjNmY4NmZlN2NjZmUxY2Y0YjEyYWFjZDA1Iiwic2VsZWN0ZWQiOiI5YWZiOGQyMjM3OTU0MmEzMDM0NGVmZTM2Y2EzMjZlMGRlYzg5MDRjNmY4NmZlN2NjZmUxY2Y0YjEyYWFjZDA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwYTVhZjM5ZmMzNzkwZjIyY2MyMWVmZGFiYzk4ZGQ4ZTBlNTVjZDhhNTM0MDkzNmM3NTUzZmI2ZmIwMzExNTM1Iiwic2VsZWN0ZWQiOiIwYTVhZjM5ZmMzNzkwZjIyY2MyMWVmZGFiYzk4ZGQ4ZTBlNTVjZDhhNTM0MDkzNmM3NTUzZmI2ZmIwMzExNTM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsInNlbGVjdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZWNmYmZiM2U5YTE0ZWEyMjdmYTdjMTQ2OTFkYjA3ZDUzYzkxOGQwZGFlODAyZWI2N2Y4Nzc1NTcwZjQzNGEyIiwic2VsZWN0ZWQiOiI5ZWNmYmZiM2U5YTE0ZWEyMjdmYTdjMTQ2OTFkYjA3ZDUzYzkxOGQwZGFlODAyZWI2N2Y4Nzc1NTcwZjQzNGEyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdlM2ZlNTAzMzE3MTExNmZlYjVkN2E3MDZmYTI1ZGEwMTM2Njg5ZjU2MDQ3YzUzOTc2MDQ2YTBlOTJhZDZkZTQiLCJzZWxlY3RlZCI6IjdlM2ZlNTAzMzE3MTExNmZlYjVkN2E3MDZmYTI1ZGEwMTM2Njg5ZjU2MDQ3YzUzOTc2MDQ2YTBlOTJhZDZkZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NDQyZDcxM2Q3YmEyZTU3ZjI5OTU5NDIxMzM4MGY1Njk5M2ZlNjU4YTIwNmI0OTY1ZjQyNTdmYzVmZDI4YmQ2Iiwic2VsZWN0ZWQiOiI4NDQyZDcxM2Q3YmEyZTU3ZjI5OTU5NDIxMzM4MGY1Njk5M2ZlNjU4YTIwNmI0OTY1ZjQyNTdmYzVmZDI4YmQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJzZWxlY3RlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmUxZDFkMDlhZmFjMWUzYjdkMWRmMjFhOGFjMTM5M2RmOGFkYWJkNTM0MDc5NTBmMDcyYjY1NDJkYjU2MzhlOCIsInNlbGVjdGVkIjoiYmUxZDFkMDlhZmFjMWUzYjdkMWRmMjFhOGFjMTM5M2RmOGFkYWJkNTM0MDc5NTBmMDcyYjY1NDJkYjU2MzhlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMDc0NzlhOTg4ZmI2Y2NiNmI2ZmI0YzhlMzA1MTk3MDIzMGU5ODU2NWI3MWQ5N2QxMWRkMTQzZDFjZGZlYjVmIiwic2VsZWN0ZWQiOiJhMDc0NzlhOTg4ZmI2Y2NiNmI2ZmI0YzhlMzA1MTk3MDIzMGU5ODU2NWI3MWQ5N2QxMWRkMTQzZDFjZGZlYjVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhNmQ1MmUyZDcxMDMxZGNlNWZiM2Q3ZTUyMjg2NzQ0NmY0NWM3MGFkNWY0OWYzM2U0MTI5OGE3NWNhMjM2MWQ2Iiwic2VsZWN0ZWQiOiJhNmQ1MmUyZDcxMDMxZGNlNWZiM2Q3ZTUyMjg2NzQ0NmY0NWM3MGFkNWY0OWYzM2U0MTI5OGE3NWNhMjM2MWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsInNlbGVjdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImIxNzY2ZmQ2YTNjNTUxMWU5OWM5OWUxNmM5NzgxOGI0ZWNhMmFmMDQyMWI1OTA4YzFjN2Q2MjM0MzgyMTgzOGQiLCJzZWxlY3RlZCI6ImIxNzY2ZmQ2YTNjNTUxMWU5OWM5OWUxNmM5NzgxOGI0ZWNhMmFmMDQyMWI1OTA4YzFjN2Q2MjM0MzgyMTgzOGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyMGJmNzJkOTIwYjNjMGM2YjU0NTU4NWU1ODg2MTNiYjg2OTAyNzNiYTMyZTZiNDY2Y2U2ZjViOTQxZWFiODE3Iiwic2VsZWN0ZWQiOiIyMGJmNzJkOTIwYjNjMGM2YjU0NTU4NWU1ODg2MTNiYjg2OTAyNzNiYTMyZTZiNDY2Y2U2ZjViOTQxZWFiODE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5MTUyM2FmMDM5Mzc5NjI2NTc0ZjVjNTliZmNjYWJmM2E0ODMyZTJkNmQ1OGI4YzM2ZjVmNjI4MDYxOTBlNTFjIiwic2VsZWN0ZWQiOiI5MTUyM2FmMDM5Mzc5NjI2NTc0ZjVjNTliZmNjYWJmM2E0ODMyZTJkNmQ1OGI4YzM2ZjVmNjI4MDYxOTBlNTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwic2VsZWN0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0MGU4YmJkNTM5MGI4ZmU3NTU3MjQ0ZjhmNjE3NjMyNGM5ZWNjMGUzY2RkYWNjYjliZjY4YTU5YTk1ZjFmYTVmIiwic2VsZWN0ZWQiOiI0MGU4YmJkNTM5MGI4ZmU3NTU3MjQ0ZjhmNjE3NjMyNGM5ZWNjMGUzY2RkYWNjYjliZjY4YTU5YTk1ZjFmYTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZTY3NDBlYmE4YzIwY2FiNTk0OGVhMWJkNjQ0NWVmZTMyMWQ1MTI4YjY0MDE3NmMzZTU4OTYwYTRmMGI5N2QxIiwic2VsZWN0ZWQiOiJmZTY3NDBlYmE4YzIwY2FiNTk0OGVhMWJkNjQ0NWVmZTMyMWQ1MTI4YjY0MDE3NmMzZTU4OTYwYTRmMGI5N2QxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTg2OWMwMGJmMzMyNjk5ZDU3YTE2M2RiYTA1ZWJkNTdlOTg5YWU2N2UwYzI3MjZkOTkyM2Q5Y2EyOGNjOWRkZiIsInNlbGVjdGVkIjoiNTg2OWMwMGJmMzMyNjk5ZDU3YTE2M2RiYTA1ZWJkNTdlOTg5YWU2N2UwYzI3MjZkOTkyM2Q5Y2EyOGNjOWRkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTlmNzI2ZjcyNjA4YTczNGY5Nzk3ZTI2ZTJlZjRkYTRkZWExOWFkMTgzYWFkZTVlNTYzZjE0OTdmYTRkZjcxNiIsInNlbGVjdGVkIjoiOTlmNzI2ZjcyNjA4YTczNGY5Nzk3ZTI2ZTJlZjRkYTRkZWExOWFkMTgzYWFkZTVlNTYzZjE0OTdmYTRkZjcxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDAyYjkxZDA3Y2EyOGU2YjUxOTg4NTA5OWYzM2JlYmYyNDFiZjEwMTUxZGU3NzIzNDMwYTk4YTlkNzFlNzFjYiIsInNlbGVjdGVkIjoiZDAyYjkxZDA3Y2EyOGU2YjUxOTg4NTA5OWYzM2JlYmYyNDFiZjEwMTUxZGU3NzIzNDMwYTk4YTlkNzFlNzFjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdmYjIxMGRlZDVlZDRkZmM1ZjY5ZGU5MGZmYmY3OTJlNDM2OGE2NDg5YzM5M2I1NDc3Yjc1NGZiNjk3OTk3YWEiLCJzZWxlY3RlZCI6IjdmYjIxMGRlZDVlZDRkZmM1ZjY5ZGU5MGZmYmY3OTJlNDM2OGE2NDg5YzM5M2I1NDc3Yjc1NGZiNjk3OTk3YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZkODM1NDcxMjhmMWRjNjZiNjcwMTk2N2ZlNjhiYzNhMjRkMDQwYjU3ZmJiZDg2Mzg1ZmYxZjlhMmE4ZGZiNTgiLCJzZWxlY3RlZCI6IjZkODM1NDcxMjhmMWRjNjZiNjcwMTk2N2ZlNjhiYzNhMjRkMDQwYjU3ZmJiZDg2Mzg1ZmYxZjlhMmE4ZGZiNTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjQ5ZTE0MmExNzgwMTViNTVlMzRhNTUzYTBmZmU4YTg1MDZiYWQxZDg4MDNiMDEwMzZiODM2YmJiN2UyZTlkMzAiLCJzZWxlY3RlZCI6IjQ5ZTE0MmExNzgwMTViNTVlMzRhNTUzYTBmZmU4YTg1MDZiYWQxZDg4MDNiMDEwMzZiODM2YmJiN2UyZTlkMzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY1NDlmMjY0NDkzM2YxNmIyODgyNDk3MjM2YWVhODYwMGUxOTczZWRmZTNiMmViNDc4YTQ4ZDEyMjBjN2ViYzEiLCJzZWxlY3RlZCI6ImY1NDlmMjY0NDkzM2YxNmIyODgyNDk3MjM2YWVhODYwMGUxOTczZWRmZTNiMmViNDc4YTQ4ZDEyMjBjN2ViYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjI1NGRhMDEyMzYwZWMyMzRhMzk0YTMzZTAwYTJiMzcwNGY2MGQzMTc4YWNmN2FiNzBhMzM2ODJhYTA0ODQ1MTUiLCJzZWxlY3RlZCI6IjI1NGRhMDEyMzYwZWMyMzRhMzk0YTMzZTAwYTJiMzcwNGY2MGQzMTc4YWNmN2FiNzBhMzM2ODJhYTA0ODQ1MTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxNGFkNWExNjUwN2I2OTEyNmY5Mjc3Y2RjZTE4MWY1MTQxZDVlN2Q1MDdlM2QxOWQ5ZDZiZGRlN2IxNTdlMDM5Iiwic2VsZWN0ZWQiOiIxNGFkNWExNjUwN2I2OTEyNmY5Mjc3Y2RjZTE4MWY1MTQxZDVlN2Q1MDdlM2QxOWQ5ZDZiZGRlN2IxNTdlMDM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM4YzE3MjEwMDI5OTQ1NWNkMmNlMzlmOGY5OWM5NjJmZWJmNWZmNWFkOGJlODFkMzYzYTk2NjBlOWU2ZDkyZGEiLCJzZWxlY3RlZCI6IjM4YzE3MjEwMDI5OTQ1NWNkMmNlMzlmOGY5OWM5NjJmZWJmNWZmNWFkOGJlODFkMzYzYTk2NjBlOWU2ZDkyZGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjEwMDVjYWFhZTVkODgzOWYxMmFiZmU4MmIwZTZlMDMyMmY4NjFlZDBkNjJkODNjNmMyMGIzZmNlNWNiNTJkNjciLCJzZWxlY3RlZCI6IjEwMDVjYWFhZTVkODgzOWYxMmFiZmU4MmIwZTZlMDMyMmY4NjFlZDBkNjJkODNjNmMyMGIzZmNlNWNiNTJkNjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjE1YTViNWYyMjhiODIwZDVmMWJmMDQzMTY2Mzc0Yjk3MmQ0OGU2YmM2NzNkMjkwZGIyZDM1MjdlNTE1MDE5YyIsInNlbGVjdGVkIjoiZjE1YTViNWYyMjhiODIwZDVmMWJmMDQzMTY2Mzc0Yjk3MmQ0OGU2YmM2NzNkMjkwZGIyZDM1MjdlNTE1MDE5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMmQ4ZmQyMDE0MmJmNTMxNDEyNzlmMmRmNDA1NDM5NDdkOTMwNDgyNzdkYWFiNmNjZjNmZGZhMDQwYWMwZjZjIiwic2VsZWN0ZWQiOiIwMmQ4ZmQyMDE0MmJmNTMxNDEyNzlmMmRmNDA1NDM5NDdkOTMwNDgyNzdkYWFiNmNjZjNmZGZhMDQwYWMwZjZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTkzYjkzYTY5ZTQzMTYwYmNlMGRlOGU0Zjc1MjQ0ODE5OGFhNDg0MWFjYjdlNTY2OTUxOWY4N2E1Y2Y2MGFhYyIsInNlbGVjdGVkIjoiMTkzYjkzYTY5ZTQzMTYwYmNlMGRlOGU0Zjc1MjQ0ODE5OGFhNDg0MWFjYjdlNTY2OTUxOWY4N2E1Y2Y2MGFhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZjVjYTE5MWQ3YWM5ZTNlZjdhZTYyMjAxZDc5MmE2ZTFmNzllNDJhNmNmMzY1OTk2YTFhY2QxYjY2NGNjYjc2Iiwic2VsZWN0ZWQiOiI4ZjVjYTE5MWQ3YWM5ZTNlZjdhZTYyMjAxZDc5MmE2ZTFmNzllNDJhNmNmMzY1OTk2YTFhY2QxYjY2NGNjYjc2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjIzNjAzNDgzODc3MTdlNjY2MTQ2MjA5MDhhYTE3NDRmMDc3ZDk0OTFiNGI4MGZiZmUxMWQzOTg0YjY5ZmQ2ZDIiLCJzZWxlY3RlZCI6IjIzNjAzNDgzODc3MTdlNjY2MTQ2MjA5MDhhYTE3NDRmMDc3ZDk0OTFiNGI4MGZiZmUxMWQzOTg0YjY5ZmQ2ZDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
