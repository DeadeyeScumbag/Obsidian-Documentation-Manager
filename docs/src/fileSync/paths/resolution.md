---
fileName: "[resolution.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/paths/resolution.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# resInRoot
---
<!-- id:functionDescription -->
Resolves a relative path within a root, rejecting escapes and symbolic links.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fd1ae7dc79e2ec043f0640000dc1b5d423f79272c7dea9eb7c2142776c71c1dd -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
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
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The resolved absolute path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:a078acf052a05779e968fadc0fc507048bfaa16ab2209a67f1588693af22c637 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// root: string (required) - The managed root directory.
// relativePath: string (required) - The path relative to the root.
const result = await resInRoot(root, relativePath);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:62af07f767b321933ff64a2d0cb93e01e31858d83ed7dc7b01a3b1ea64f6713d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.isAbsolute`, `getRealPath`, `path.resolve`, `path.relative`, `isOutsideRoot`, `noSymlinksInPath`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e3c071db624c871afefe5a0f6c7069b1782d715052ca98a96f85c6783c0fa238 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Path must be relative to root`, `Path must stay inside root`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:cadaf519d60662e5db9eea7628680c22789565f9024c7ab665959e8c4b8a580f -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `../fileSystem`, `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:23314773fd2cdd33b1bcc173ae29834ca0e7b70927a47063af39d744cc162eca -->


---
<br>
<br>


# resPath
---
<!-- id:functionDescription -->
Resolves a managed file or directory path within a root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:4ad617e08cd5c4167bc9fae95c3a288c3f742275d040ade17de5c4cf7f714938 -->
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
<td style="vertical-align: middle;">The managed root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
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
<td style="vertical-align: middle;">The relative target path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>TargetType</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;">Whether the target is a file or directory; files use the Markdown extension.</td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The resolved absolute path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:a078acf052a05779e968fadc0fc507048bfaa16ab2209a67f1588693af22c637 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// root: string (required) - The managed root directory.
// targetPath: string (required) - The relative target path.
// kind: TargetType (required) - Whether the target is a file or directory; files use the Markdown extension.
const result = await resPath(root, targetPath, kind);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:622e0b9c00d69d800af4be8d85879b130c88ec89e12006de855cc5884ccac378 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `repExt`, `resInRoot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2e8f6351a1464c25f47e3c98629a634d1ca25588225128f3073f4c6e7f44c38a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18722d36a6e4ee83a4279ef352a7a9dd8bc89a67f3e2cbf4d14c3adc4832fb87 -->


---
<br>
<br>


# createSiblingTempPath
---
<!-- id:functionDescription -->
Creates a unique temporary path alongside a target.
<!-- /id:functionDescription -->
<!-- odm:description-hash:26e003806e4a1be523ca437b524512300bcb029e37bb0168877034fd527edb00 -->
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
<td style="vertical-align: middle;">The path whose directory will contain the temporary file.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.suffix -->
<tr>
<!-- id:propsTable.suffix.name -->
<td style="vertical-align: middle;"><code>suffix</code></td>
<!-- /id:propsTable.suffix.name -->
<!-- id:propsTable.suffix.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.suffix.type -->
<!-- id:propsTable.suffix.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.suffix.req -->
<!-- id:propsTable.suffix.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.suffix.default -->
<!-- id:propsTable.suffix.desciption -->
<td style="vertical-align: middle;">The suffix to append to the temporary filename.</td>
<!-- /id:propsTable.suffix.desciption -->
</tr>
<!-- /id:propsTable.suffix -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The temporary sibling path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f52fbccde9e2e4fceaedc823a3cf174dc85568e3e90f5332b5dfb061137b38ac -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The path whose directory will contain the temporary file.
// suffix: string (required) - The suffix to append to the temporary filename.
const result = createSiblingTempPath(targetPath, suffix);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:b962a6ac017c044f351772e8a2f0fb29ccc97276a94c5d62d8942998cf843445 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `joinPath`, `getDirName`, `getBaseName`, `randomUUID`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:37b235849c22677a7537857f75d785085dbb124da1fa71fe237928a12ae47149 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`, `node:crypto`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4c7b88076552ade943b07ea7c6078b49288bc5353a41a756db32e6f405114cca -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZXNJblJvb3RcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4YzUxNTYzMmNlZjY2MjdmYzA4OGM1ODI2OTAyMmQ2MDNhMWVhZmYyMmYwZjhhYjA2MzQwZjMzYTI1ZWFkNTgyIiwic2VsZWN0ZWQiOiI4YzUxNTYzMmNlZjY2MjdmYzA4OGM1ODI2OTAyMmQ2MDNhMWVhZmYyMmYwZjhhYjA2MzQwZjMzYTI1ZWFkNTgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzSW5Sb290XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZkMWFlN2RjNzllMmVjMDQzZjA2NDAwMDBkYzFiNWQ0MjNmNzkyNzJjN2RlYTllYjdjMjE0Mjc3NmM3MWMxZGQiLCJzZWxlY3RlZCI6ImZkMWFlN2RjNzllMmVjMDQzZjA2NDAwMDBkYzFiNWQ0MjNmNzkyNzJjN2RlYTllYjdjMjE0Mjc3NmM3MWMxZGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNJblJvb3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNJblJvb3RcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1OTA3NmE0ODU0ZTUxMzk1OTczY2U3ZDU0Y2I4Nzg5YjhjYmRlOGJiYjg1YjYxMDBlZGM3NzE5NWNjMzU3NzJhIiwic2VsZWN0ZWQiOiI1OTA3NmE0ODU0ZTUxMzk1OTczY2U3ZDU0Y2I4Nzg5YjhjYmRlOGJiYjg1YjYxMDBlZGM3NzE5NWNjMzU3NzJhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzSW5Sb290XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzSW5Sb290XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJzZWxlY3RlZCI6IjRhMTMxYTU4ZTBhODI0Njc5NDBkYWNiMGQ1YTE4MTNlMTBhOTUxN2E5ZDk2ZDMwMWYxZTJjMTkwZTNkZTIxZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNJblJvb3RcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNJblJvb3RcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTA3OGFjZjA1MmEwNTc3OWU5NjhmYWRjMGZjNTA3MDQ4YmZhYTE2YWIyMjA5YTY3ZjE1ODg2OTNhZjIyYzYzNyIsInNlbGVjdGVkIjoiYTA3OGFjZjA1MmEwNTc3OWU5NjhmYWRjMGZjNTA3MDQ4YmZhYTE2YWIyMjA5YTY3ZjE1ODg2OTNhZjIyYzYzNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MmFmMDdmNzY3YjMyMTkzM2ZmNjRhMmQwY2I5M2UwMWUzMTg1OGQ4M2VkN2RjN2IwMWEzYjFlYTY0ZjY3MTNkIiwic2VsZWN0ZWQiOiI2MmFmMDdmNzY3YjMyMTkzM2ZmNjRhMmQwY2I5M2UwMWUzMTg1OGQ4M2VkN2RjN2IwMWEzYjFlYTY0ZjY3MTNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzSW5Sb290XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzSW5Sb290XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2MwNzFkYjYyNGM4NzFhZmVmZTVhMGY2YzcwNjliMTc4MmQ3MTUwNTJjYTk4YTk2Zjg1YzY3ODNjMGZhMjM4Iiwic2VsZWN0ZWQiOiJlM2MwNzFkYjYyNGM4NzFhZmVmZTVhMGY2YzcwNjliMTc4MmQ3MTUwNTJjYTk4YTk2Zjg1YzY3ODNjMGZhMjM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzSW5Sb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImNhZGFmNTE5ZDYwNjYyZTVkYjllZWE3NjI4NjgwYzIyNzg5NTY1ZjkwMjRjN2FiNjY1OTU5ZThjNGI4YTU4MGYiLCJzZWxlY3RlZCI6ImNhZGFmNTE5ZDYwNjYyZTVkYjllZWE3NjI4NjgwYzIyNzg5NTY1ZjkwMjRjN2FiNjY1OTU5ZThjNGI4YTU4MGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNJblJvb3RcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjMzMTQ3NzNmZDJjZGQzM2IxYmNjMTczYWUyOTgzNGNhMGU3YjcwOTI3YTQ3MDYzYWYzOWQ3NDRjYzE2MmVjYSIsInNlbGVjdGVkIjoiMjMzMTQ3NzNmZDJjZGQzM2IxYmNjMTczYWUyOTgzNGNhMGU3YjcwOTI3YTQ3MDYzYWYzOWQ3NDRjYzE2MmVjYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc0luUm9vdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNQYXRoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGQ1MmZmYzE1MTdhNmUwY2YzMjAzOGQ3OGYyY2E5Yjk3MDA2YzRiM2Y3YWViZWZkMDE0ZjFjY2JlMjYyYTM0OSIsInNlbGVjdGVkIjoiOGQ1MmZmYzE1MTdhNmUwY2YzMjAzOGQ3OGYyY2E5Yjk3MDA2YzRiM2Y3YWViZWZkMDE0ZjFjY2JlMjYyYTM0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNGFkNjE3ZTA4Y2Q1YzQxNjdiYzlmYWU5NWMzYTI4OGMzZjc0MjI3NWQwNDBhZGUxN2RlNWM0Y2Y3ZjcxNDkzOCIsInNlbGVjdGVkIjoiNGFkNjE3ZTA4Y2Q1YzQxNjdiYzlmYWU5NWMzYTI4OGMzZjc0MjI3NWQwNDBhZGUxN2RlNWM0Y2Y3ZjcxNDkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNQYXRoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNQYXRoXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwYWFiYjNhOGU3YTAwMWQxNTk3Y2I1ZWQ0ZDA4ODFhYzA5MzYwMjQxMWFhMWQ4MzNkYWQ3NGQ3ZjhlNjBhNTdjIiwic2VsZWN0ZWQiOiIwYWFiYjNhOGU3YTAwMWQxNTk3Y2I1ZWQ0ZDA4ODFhYzA5MzYwMjQxMWFhMWQ4MzNkYWQ3NGQ3ZjhlNjBhNTdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzUGF0aFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGExMzFhNThlMGE4MjQ2Nzk0MGRhY2IwZDVhMTgxM2UxMGE5NTE3YTlkOTZkMzAxZjFlMmMxOTBlM2RlMjFlMSIsInNlbGVjdGVkIjoiNGExMzFhNThlMGE4MjQ2Nzk0MGRhY2IwZDVhMTgxM2UxMGE5NTE3YTlkOTZkMzAxZjFlMmMxOTBlM2RlMjFlMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNQYXRoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImEwNzhhY2YwNTJhMDU3NzllOTY4ZmFkYzBmYzUwNzA0OGJmYWExNmFiMjIwOWE2N2YxNTg4NjkzYWYyMmM2MzciLCJzZWxlY3RlZCI6ImEwNzhhY2YwNTJhMDU3NzllOTY4ZmFkYzBmYzUwNzA0OGJmYWExNmFiMjIwOWE2N2YxNTg4NjkzYWYyMmM2MzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MjJlMGI5YzAwZDY5ZDgwMGFmNGJlOGQ4NTg3OWIxMzBjODhlYzg5ZTEyMDA2ZGU4NTVjYzU4ODRjY2FjMzc4Iiwic2VsZWN0ZWQiOiI2MjJlMGI5YzAwZDY5ZDgwMGFmNGJlOGQ4NTg3OWIxMzBjODhlYzg5ZTEyMDA2ZGU4NTVjYzU4ODRjY2FjMzc4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzUGF0aFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJlOGY2MzUxYTE0NjRjMjVmNDdlM2M5ODYyOWE2MzRkMWNhMjU1ODgyMjUxMjhmMzA3M2Y0YzZlN2Y0NGMzOGEiLCJzZWxlY3RlZCI6IjJlOGY2MzUxYTE0NjRjMjVmNDdlM2M5ODYyOWE2MzRkMWNhMjU1ODgyMjUxMjhmMzA3M2Y0YzZlN2Y0NGMzOGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsInNlbGVjdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc1BhdGhcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlU2libGluZ1RlbXBQYXRoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODJhODAyZjUzYjMyYzQxNTI4ZGU2ZGZkOGJkMGRlOGUyM2FkZDNiNTI5NzAwYjllYzJhODUzYjNlMDg1NjUxYSIsInNlbGVjdGVkIjoiODJhODAyZjUzYjMyYzQxNTI4ZGU2ZGZkOGJkMGRlOGUyM2FkZDNiNTI5NzAwYjllYzJhODUzYjNlMDg1NjUxYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVNpYmxpbmdUZW1wUGF0aFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyNmUwMDM4MDZlNGExYmU1MjNjYTQzN2I1MjQ1MTIzMDBiY2IwMjllMzdiYjAxNjg4NzcwMzRmZDUyN2VkYjAwIiwic2VsZWN0ZWQiOiIyNmUwMDM4MDZlNGExYmU1MjNjYTQzN2I1MjQ1MTIzMDBiY2IwMjllMzdiYjAxNjg4NzcwMzRmZDUyN2VkYjAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlU2libGluZ1RlbXBQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlU2libGluZ1RlbXBQYXRoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjk3OWZjNGQ4MmJlZDMxNWIzYmQyN2EwMjA1NTIyNGIwYmVhYzM4YzMyYTc1OTk2ZWNiZWE0NTMwNzg0N2VjNiIsInNlbGVjdGVkIjoiZjk3OWZjNGQ4MmJlZDMxNWIzYmQyN2EwMjA1NTIyNGIwYmVhYzM4YzMyYTc1OTk2ZWNiZWE0NTMwNzg0N2VjNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVNpYmxpbmdUZW1wUGF0aFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVNpYmxpbmdUZW1wUGF0aFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlU2libGluZ1RlbXBQYXRoXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlU2libGluZ1RlbXBQYXRoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY1MmZiY2NkZTllMmU0ZmNlYWVkYzgyM2EzY2YxNzRkYzg1NTY4ZTNlOTBmNTMzMmI1ZGZiMDYxMTM3YjM4YWMiLCJzZWxlY3RlZCI6ImY1MmZiY2NkZTllMmU0ZmNlYWVkYzgyM2EzY2YxNzRkYzg1NTY4ZTNlOTBmNTMzMmI1ZGZiMDYxMTM3YjM4YWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjk2MmE2YWMwMTdjMDQ0ZjM1MTc3MmU4YTJmMGZiMjljY2M5NzI3NmE5NGM1ZDYyZDg5NDI5OThjZjg0MzQ0NSIsInNlbGVjdGVkIjoiYjk2MmE2YWMwMTdjMDQ0ZjM1MTc3MmU4YTJmMGZiMjljY2M5NzI3NmE5NGM1ZDYyZDg5NDI5OThjZjg0MzQ0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVNpYmxpbmdUZW1wUGF0aFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVNpYmxpbmdUZW1wUGF0aFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzdiMjM1ODQ5YzIyNjc3YTc1Mzc4NTdmNzVkNzg1MDg1ZGJiMTI0ZGExZmE3MWZlMjM3OTI4YTEyYWU0NzE0OSIsInNlbGVjdGVkIjoiMzdiMjM1ODQ5YzIyNjc3YTc1Mzc4NTdmNzVkNzg1MDg1ZGJiMTI0ZGExZmE3MWZlMjM3OTI4YTEyYWU0NzE0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZVNpYmxpbmdUZW1wUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlU2libGluZ1RlbXBQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjRjN2I4ODA3NjU1MmFkZTk0M2IwN2VhN2M2MDc4YjQ5Mjg4YmM1MzUzYTQxYTc1NmRiMzJlNmY0MDUxMTRjY2EiLCJzZWxlY3RlZCI6IjRjN2I4ODA3NjU1MmFkZTk0M2IwN2VhN2M2MDc4YjQ5Mjg4YmM1MzUzYTQxYTc1NmRiMzJlNmY0MDUxMTRjY2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVTaWJsaW5nVGVtcFBhdGhcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
