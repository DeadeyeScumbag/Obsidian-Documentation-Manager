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
// targetPath: string (required) - The path to inspect.
const result = await safeLstat(targetPath);
// result: Stats | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:33290f6f6516e5604c2852d4a375ff55fd56b5422773b351e3ceaa0518e7b5b2 -->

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
// path: string (required) - The path to inspect.
const result = await isSymLink(path);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:399f715e64b3a8f972ccd43da80f2b9fdcd4a9547739a13025cc1c3a4a667810 -->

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
// dirPath: string (required) - The directory to search.
const result = await containsMatchingFile(dirPath);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:f59210d7d33be94ba2acb37ad2400d52cf1663110bf4fdfbee8438aed547a226 -->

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
// targetPath: string (required) - The path to inspect.
const result = await targType(targetPath);
// result: TargetType | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:4a34e351be94d844e1df54c0c9aa6633f99ad13d4c7d0acd00f1b8a9bdac377c -->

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
// filePath: string (required) - The path to check.
const result = isUnderRecentlyRenamedDir(filePath);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:e60dbb717f560de112d431ea7f322e663e8781b674241f88d2f1bb71e9ab6702 -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzYWZlTHN0YXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwOTliZDA3MmIzZDEwZGM5YzkxZTJkNjQ5OWIxMWM2NThmZTE2ZmQ2ZDljZGNjNTk5Nzc2M2E4NGQwYWIwNDYwIiwic2VsZWN0ZWQiOiIwOTliZDA3MmIzZDEwZGM5YzkxZTJkNjQ5OWIxMWM2NThmZTE2ZmQ2ZDljZGNjNTk5Nzc2M2E4NGQwYWIwNDYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImI1Mzc3YjNmMDRiMTVjMjEzZWQ2MTZiODNkMmNjOTE3YzI2MTQzOTM4NDQzZDNiZTFjZDJmNTQ0NzlhM2EyYmEiLCJzZWxlY3RlZCI6ImI1Mzc3YjNmMDRiMTVjMjEzZWQ2MTZiODNkMmNjOTE3YzI2MTQzOTM4NDQzZDNiZTFjZDJmNTQ0NzlhM2EyYmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZDgzNTQ3MTI4ZjFkYzY2YjY3MDE5NjdmZTY4YmMzYTI0ZDA0MGI1N2ZiYmQ4NjM4NWZmMWY5YTJhOGRmYjU4Iiwic2VsZWN0ZWQiOiI2ZDgzNTQ3MTI4ZjFkYzY2YjY3MDE5NjdmZTY4YmMzYTI0ZDA0MGI1N2ZiYmQ4NjM4NWZmMWY5YTJhOGRmYjU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjViMDkxZjZmZjJkYjY2NTA0NDBmYjRiZTkyOTk3ZTI3MmVmOTJjMzVkNzJlZjY3MzRjMWE1Yjk0YzViMGJmZjgiLCJzZWxlY3RlZCI6IjViMDkxZjZmZjJkYjY2NTA0NDBmYjRiZTkyOTk3ZTI3MmVmOTJjMzVkNzJlZjY3MzRjMWE1Yjk0YzViMGJmZjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzU4MTRjZjRjNmEwN2YxYzc3YTk2NDlmZGQyYmQ4ZWZjMDBiM2NiODUyODQ1NTUzMmY4YzZlNmU1ZGI5YmJmMSIsInNlbGVjdGVkIjoiNzU4MTRjZjRjNmEwN2YxYzc3YTk2NDlmZGQyYmQ4ZWZjMDBiM2NiODUyODQ1NTUzMmY4YzZlNmU1ZGI5YmJmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMzI5MGY2ZjY1MTZlNTYwNGMyODUyZDRhMzc1ZmY1NWZkNTZiNTQyMjc3M2IzNTFlM2NlYWEwNTE4ZTdiNWIyIiwic2VsZWN0ZWQiOiIzMzI5MGY2ZjY1MTZlNTYwNGMyODUyZDRhMzc1ZmY1NWZkNTZiNTQyMjc3M2IzNTFlM2NlYWEwNTE4ZTdiNWIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwYTVhZjM5ZmMzNzkwZjIyY2MyMWVmZGFiYzk4ZGQ4ZTBlNTVjZDhhNTM0MDkzNmM3NTUzZmI2ZmIwMzExNTM1Iiwic2VsZWN0ZWQiOiIwYTVhZjM5ZmMzNzkwZjIyY2MyMWVmZGFiYzk4ZGQ4ZTBlNTVjZDhhNTM0MDkzNmM3NTUzZmI2ZmIwMzExNTM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2FmZUxzdGF0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYWZlTHN0YXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsInNlbGVjdGVkIjoiYzQ3Mjc1ZDk1NDAwMDc0ZTRkZTdkZWJkMjlkNmVjYWRhM2ZlZDQ5ZjMxMGU5Mzk4MjY1YzQ3NGY1ZDE3NmJkNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhZmVMc3RhdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZWNmYmZiM2U5YTE0ZWEyMjdmYTdjMTQ2OTFkYjA3ZDUzYzkxOGQwZGFlODAyZWI2N2Y4Nzc1NTcwZjQzNGEyIiwic2VsZWN0ZWQiOiI5ZWNmYmZiM2U5YTE0ZWEyMjdmYTdjMTQ2OTFkYjA3ZDUzYzkxOGQwZGFlODAyZWI2N2Y4Nzc1NTcwZjQzNGEyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdlM2ZlNTAzMzE3MTExNmZlYjVkN2E3MDZmYTI1ZGEwMTM2Njg5ZjU2MDQ3YzUzOTc2MDQ2YTBlOTJhZDZkZTQiLCJzZWxlY3RlZCI6IjdlM2ZlNTAzMzE3MTExNmZlYjVkN2E3MDZmYTI1ZGEwMTM2Njg5ZjU2MDQ3YzUzOTc2MDQ2YTBlOTJhZDZkZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NDQyZDcxM2Q3YmEyZTU3ZjI5OTU5NDIxMzM4MGY1Njk5M2ZlNjU4YTIwNmI0OTY1ZjQyNTdmYzVmZDI4YmQ2Iiwic2VsZWN0ZWQiOiI4NDQyZDcxM2Q3YmEyZTU3ZjI5OTU5NDIxMzM4MGY1Njk5M2ZlNjU4YTIwNmI0OTY1ZjQyNTdmYzVmZDI4YmQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJzZWxlY3RlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmUxZDFkMDlhZmFjMWUzYjdkMWRmMjFhOGFjMTM5M2RmOGFkYWJkNTM0MDc5NTBmMDcyYjY1NDJkYjU2MzhlOCIsInNlbGVjdGVkIjoiYmUxZDFkMDlhZmFjMWUzYjdkMWRmMjFhOGFjMTM5M2RmOGFkYWJkNTM0MDc5NTBmMDcyYjY1NDJkYjU2MzhlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzOTlmNzE1ZTY0YjNhOGY5NzJjY2Q0M2RhODBmMmI5ZmRjZDRhOTU0NzczOWExMzAyNWNjMWMzYTRhNjY3ODEwIiwic2VsZWN0ZWQiOiIzOTlmNzE1ZTY0YjNhOGY5NzJjY2Q0M2RhODBmMmI5ZmRjZDRhOTU0NzczOWExMzAyNWNjMWMzYTRhNjY3ODEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhNmQ1MmUyZDcxMDMxZGNlNWZiM2Q3ZTUyMjg2NzQ0NmY0NWM3MGFkNWY0OWYzM2U0MTI5OGE3NWNhMjM2MWQ2Iiwic2VsZWN0ZWQiOiJhNmQ1MmUyZDcxMDMxZGNlNWZiM2Q3ZTUyMjg2NzQ0NmY0NWM3MGFkNWY0OWYzM2U0MTI5OGE3NWNhMjM2MWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNTeW1MaW5rXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1N5bUxpbmtcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsInNlbGVjdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzU3ltTGlua1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImIxNzY2ZmQ2YTNjNTUxMWU5OWM5OWUxNmM5NzgxOGI0ZWNhMmFmMDQyMWI1OTA4YzFjN2Q2MjM0MzgyMTgzOGQiLCJzZWxlY3RlZCI6ImIxNzY2ZmQ2YTNjNTUxMWU5OWM5OWUxNmM5NzgxOGI0ZWNhMmFmMDQyMWI1OTA4YzFjN2Q2MjM0MzgyMTgzOGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyMGJmNzJkOTIwYjNjMGM2YjU0NTU4NWU1ODg2MTNiYjg2OTAyNzNiYTMyZTZiNDY2Y2U2ZjViOTQxZWFiODE3Iiwic2VsZWN0ZWQiOiIyMGJmNzJkOTIwYjNjMGM2YjU0NTU4NWU1ODg2MTNiYjg2OTAyNzNiYTMyZTZiNDY2Y2U2ZjViOTQxZWFiODE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5MTUyM2FmMDM5Mzc5NjI2NTc0ZjVjNTliZmNjYWJmM2E0ODMyZTJkNmQ1OGI4YzM2ZjVmNjI4MDYxOTBlNTFjIiwic2VsZWN0ZWQiOiI5MTUyM2FmMDM5Mzc5NjI2NTc0ZjVjNTliZmNjYWJmM2E0ODMyZTJkNmQ1OGI4YzM2ZjVmNjI4MDYxOTBlNTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwic2VsZWN0ZWQiOiI5MmE5YThmMGEzNTk0ZTBjNDMzYTEzNGQyZTI0Y2UwYTg4M2RmOTE4N2ZhOWQxNDlmYjhkNGYzZmE0Njc5MDRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI0MGU4YmJkNTM5MGI4ZmU3NTU3MjQ0ZjhmNjE3NjMyNGM5ZWNjMGUzY2RkYWNjYjliZjY4YTU5YTk1ZjFmYTVmIiwic2VsZWN0ZWQiOiI0MGU4YmJkNTM5MGI4ZmU3NTU3MjQ0ZjhmNjE3NjMyNGM5ZWNjMGUzY2RkYWNjYjliZjY4YTU5YTk1ZjFmYTVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmNTkyMTBkN2QzM2JlOTRiYTJhY2IzN2FkMjQwMGQ1MmNmMTY2MzExMGJmNGZkZmJlZTg0MzhhZWQ1NDdhMjI2Iiwic2VsZWN0ZWQiOiJmNTkyMTBkN2QzM2JlOTRiYTJhY2IzN2FkMjQwMGQ1MmNmMTY2MzExMGJmNGZkZmJlZTg0MzhhZWQ1NDdhMjI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29udGFpbnNNYXRjaGluZ0ZpbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTg2OWMwMGJmMzMyNjk5ZDU3YTE2M2RiYTA1ZWJkNTdlOTg5YWU2N2UwYzI3MjZkOTkyM2Q5Y2EyOGNjOWRkZiIsInNlbGVjdGVkIjoiNTg2OWMwMGJmMzMyNjk5ZDU3YTE2M2RiYTA1ZWJkNTdlOTg5YWU2N2UwYzI3MjZkOTkyM2Q5Y2EyOGNjOWRkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb250YWluc01hdGNoaW5nRmlsZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTlmNzI2ZjcyNjA4YTczNGY5Nzk3ZTI2ZTJlZjRkYTRkZWExOWFkMTgzYWFkZTVlNTYzZjE0OTdmYTRkZjcxNiIsInNlbGVjdGVkIjoiOTlmNzI2ZjcyNjA4YTczNGY5Nzk3ZTI2ZTJlZjRkYTRkZWExOWFkMTgzYWFkZTVlNTYzZjE0OTdmYTRkZjcxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbnRhaW5zTWF0Y2hpbmdGaWxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDAyYjkxZDA3Y2EyOGU2YjUxOTg4NTA5OWYzM2JlYmYyNDFiZjEwMTUxZGU3NzIzNDMwYTk4YTlkNzFlNzFjYiIsInNlbGVjdGVkIjoiZDAyYjkxZDA3Y2EyOGU2YjUxOTg4NTA5OWYzM2JlYmYyNDFiZjEwMTUxZGU3NzIzNDMwYTk4YTlkNzFlNzFjYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdmYjIxMGRlZDVlZDRkZmM1ZjY5ZGU5MGZmYmY3OTJlNDM2OGE2NDg5YzM5M2I1NDc3Yjc1NGZiNjk3OTk3YWEiLCJzZWxlY3RlZCI6IjdmYjIxMGRlZDVlZDRkZmM1ZjY5ZGU5MGZmYmY3OTJlNDM2OGE2NDg5YzM5M2I1NDc3Yjc1NGZiNjk3OTk3YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZkODM1NDcxMjhmMWRjNjZiNjcwMTk2N2ZlNjhiYzNhMjRkMDQwYjU3ZmJiZDg2Mzg1ZmYxZjlhMmE4ZGZiNTgiLCJzZWxlY3RlZCI6IjZkODM1NDcxMjhmMWRjNjZiNjcwMTk2N2ZlNjhiYzNhMjRkMDQwYjU3ZmJiZDg2Mzg1ZmYxZjlhMmE4ZGZiNTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjQ5ZTE0MmExNzgwMTViNTVlMzRhNTUzYTBmZmU4YTg1MDZiYWQxZDg4MDNiMDEwMzZiODM2YmJiN2UyZTlkMzAiLCJzZWxlY3RlZCI6IjQ5ZTE0MmExNzgwMTViNTVlMzRhNTUzYTBmZmU4YTg1MDZiYWQxZDg4MDNiMDEwMzZiODM2YmJiN2UyZTlkMzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY1NDlmMjY0NDkzM2YxNmIyODgyNDk3MjM2YWVhODYwMGUxOTczZWRmZTNiMmViNDc4YTQ4ZDEyMjBjN2ViYzEiLCJzZWxlY3RlZCI6ImY1NDlmMjY0NDkzM2YxNmIyODgyNDk3MjM2YWVhODYwMGUxOTczZWRmZTNiMmViNDc4YTQ4ZDEyMjBjN2ViYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjRhMzRlMzUxYmU5NGQ4NDRlMWRmNTRjMGM5YWE2NjMzZjk5YWQxM2Q0YzdkMGFjZDAwZjFiOGE5YmRhYzM3N2MiLCJzZWxlY3RlZCI6IjRhMzRlMzUxYmU5NGQ4NDRlMWRmNTRjMGM5YWE2NjMzZjk5YWQxM2Q0YzdkMGFjZDAwZjFiOGE5YmRhYzM3N2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ0YXJnVHlwZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxNGFkNWExNjUwN2I2OTEyNmY5Mjc3Y2RjZTE4MWY1MTQxZDVlN2Q1MDdlM2QxOWQ5ZDZiZGRlN2IxNTdlMDM5Iiwic2VsZWN0ZWQiOiIxNGFkNWExNjUwN2I2OTEyNmY5Mjc3Y2RjZTE4MWY1MTQxZDVlN2Q1MDdlM2QxOWQ5ZDZiZGRlN2IxNTdlMDM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInRhcmdUeXBlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1widGFyZ1R5cGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjM4YzE3MjEwMDI5OTQ1NWNkMmNlMzlmOGY5OWM5NjJmZWJmNWZmNWFkOGJlODFkMzYzYTk2NjBlOWU2ZDkyZGEiLCJzZWxlY3RlZCI6IjM4YzE3MjEwMDI5OTQ1NWNkMmNlMzlmOGY5OWM5NjJmZWJmNWZmNWFkOGJlODFkMzYzYTk2NjBlOWU2ZDkyZGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjEwMDVjYWFhZTVkODgzOWYxMmFiZmU4MmIwZTZlMDMyMmY4NjFlZDBkNjJkODNjNmMyMGIzZmNlNWNiNTJkNjciLCJzZWxlY3RlZCI6IjEwMDVjYWFhZTVkODgzOWYxMmFiZmU4MmIwZTZlMDMyMmY4NjFlZDBkNjJkODNjNmMyMGIzZmNlNWNiNTJkNjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjE1YTViNWYyMjhiODIwZDVmMWJmMDQzMTY2Mzc0Yjk3MmQ0OGU2YmM2NzNkMjkwZGIyZDM1MjdlNTE1MDE5YyIsInNlbGVjdGVkIjoiZjE1YTViNWYyMjhiODIwZDVmMWJmMDQzMTY2Mzc0Yjk3MmQ0OGU2YmM2NzNkMjkwZGIyZDM1MjdlNTE1MDE5YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMmQ4ZmQyMDE0MmJmNTMxNDEyNzlmMmRmNDA1NDM5NDdkOTMwNDgyNzdkYWFiNmNjZjNmZGZhMDQwYWMwZjZjIiwic2VsZWN0ZWQiOiIwMmQ4ZmQyMDE0MmJmNTMxNDEyNzlmMmRmNDA1NDM5NDdkOTMwNDgyNzdkYWFiNmNjZjNmZGZhMDQwYWMwZjZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTYwZGJiNzE3ZjU2MGRlMTEyZDQzMWVhN2YzMjJlNjYzZTg3ODFiNjc0MjQxZjg4ZDJmMWJiNzFlOWFiNjcwMiIsInNlbGVjdGVkIjoiZTYwZGJiNzE3ZjU2MGRlMTEyZDQzMWVhN2YzMjJlNjYzZTg3ODFiNjc0MjQxZjg4ZDJmMWJiNzFlOWFiNjcwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZjVjYTE5MWQ3YWM5ZTNlZjdhZTYyMjAxZDc5MmE2ZTFmNzllNDJhNmNmMzY1OTk2YTFhY2QxYjY2NGNjYjc2Iiwic2VsZWN0ZWQiOiI4ZjVjYTE5MWQ3YWM5ZTNlZjdhZTYyMjAxZDc5MmE2ZTFmNzllNDJhNmNmMzY1OTk2YTFhY2QxYjY2NGNjYjc2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaXNVbmRlclJlY2VudGx5UmVuYW1lZERpclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImlzVW5kZXJSZWNlbnRseVJlbmFtZWREaXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjIzNjAzNDgzODc3MTdlNjY2MTQ2MjA5MDhhYTE3NDRmMDc3ZDk0OTFiNGI4MGZiZmUxMWQzOTg0YjY5ZmQ2ZDIiLCJzZWxlY3RlZCI6IjIzNjAzNDgzODc3MTdlNjY2MTQ2MjA5MDhhYTE3NDRmMDc3ZDk0OTFiNGI4MGZiZmUxMWQzOTg0YjY5ZmQ2ZDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpc1VuZGVyUmVjZW50bHlSZW5hbWVkRGlyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
