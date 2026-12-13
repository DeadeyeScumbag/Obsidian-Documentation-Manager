---
fileName: "[resolution.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileSystem/resolution.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# getRealPath
---
<!-- id:functionDescription -->
Resolves a path to its filesystem real path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:beb6b953c1be1fd1313431647698efa826212433e99891eab9df823bfb7f9782 -->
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
<td style="vertical-align: middle;">The path to resolve.</td>
<!-- /id:propsTable.path.desciption -->
</tr>
<!-- /id:propsTable.path -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The resolved real path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1d998231bdbe54b4be9cac12283dc1807bec43cb51a7cff16a01396fe61dd410 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await getRealPath(path);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:b0100aba28694f7c28f309ed44cb6f60b0a4fde5774b675708d1cc8cd4591be9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fs.realpath`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:36de2590d5b9a77e0f0b04b657d7e07145c48ee9a23e4788d4c4e6ff4ba3dcb5 -->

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


# resolveTsConfigPath
---
<!-- id:functionDescription -->
Finds a TypeScript configuration in a source root or the project root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e3a93972779452502596514c1b4841e6d36827ef5578d0d361cb43fdb5407acc -->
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
<td style="vertical-align: middle;">The source root to check first.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The configuration path, or undefined if neither exists.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:00d2fc41b8ec972acb5a70a1ded1986737b697df0ded8483e5b21ba218a792b1 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = resolveTsConfigPath(root);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:5d6da9cf5bdbc88d4157a43d891ca20772e6299e243668e8e708f030278d8947 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `joinPath`, `existsSync`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:70fccf54b4e23e1afe051fbd04c6a608f2292cba92ad6c0530fa3e8ea3ed51c7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `fs`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fb0d51b5cee89533153bdf1d204f1e2fd7562c1b4517cdccf6b1b0d5e5ec91c5 -->



---
<br>
<br>


# refreshComponentKinds
---
<!-- id:functionDescription -->
Rescans templates and refreshes the available component kinds.
<!-- /id:functionDescription -->
<!-- odm:description-hash:29f0afcdf030608c829283923f40f3bf3536cd62d937343326ec5cebd234e047 -->

<!-- id:returns -->
### Returns: Set&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The component kinds found in the template directory.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e6dfae1b215bc094770566d20964e49427b70fdb84b8295aa57ae7df85bff5e6 -->

<!-- id:example -->
### Usage example

```ts
const result = refreshComponentKinds();
// result: Set<string>
```
<!-- /id:example -->
<!-- odm:example-hash:3cbdf0b19c3c8fb03dc93dd9c58cb72b644d39657a970e63fefe5cd18f90d023 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `scanTemplateFiles`, `templatePaths.keys`, `isMissingPathError`, `console.warn`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cb299a172f507ea989ef8e605afbc15cbeae0a0c24e947f91e0ad32d509dbc8c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../templateFiles`, `../../config`, `../errorHandling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9d4f40209d276ce90bdaab3787d28b8ed84cc65d6f7c4104ca01e95265c9bc3f -->



---
<br>
<br>


# resolveComponentTemplatePath
---
<!-- id:functionDescription -->
Resolves a component kind to its cached template path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:986911155e4d085a89b07aa0329787061a2cac82d6e73ed86eaf2b3c363e1b88 -->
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
<!-- id:propsTable.componentType -->
<tr>
<!-- id:propsTable.componentType.name -->
<td style="vertical-align: middle;"><code>componentType</code></td>
<!-- /id:propsTable.componentType.name -->
<!-- id:propsTable.componentType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentType.type -->
<!-- id:propsTable.componentType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentType.req -->
<!-- id:propsTable.componentType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentType.default -->
<!-- id:propsTable.componentType.desciption -->
<td style="vertical-align: middle;">The component kind to look up.</td>
<!-- /id:propsTable.componentType.desciption -->
</tr>
<!-- /id:propsTable.componentType -->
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
<td style="vertical-align: middle;">The expected template root.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The template file path.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ae5c74753dbfde06464da1a36d988d669e154670adebd16cd18e8f7412d61606 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = resolveComponentTemplatePath(componentType, root);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:bf43ebc539bd635577e49519d0597e61f4343ceb34de83d6ff228f527a85532f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `templatePaths.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3fefe784f514063246b70bf2485acfb759cc9a9b259af22a2e451482df3036f1 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The template directory changed during sync.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:391e31493973566009c1fd626a0e9ffa6ea8c427f3d075fa5e6e0ad059943aaf -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# findRenameSource
---
<!-- id:functionDescription -->
Finds a previous path for a file using its inode and pending deletions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5d0f01660916321f825accb8a0c85c5826ab5369fe0468dd6d004389efc464a5 -->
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
<td style="vertical-align: middle;">The file's new path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.inodeId -->
<tr>
<!-- id:propsTable.inodeId.name -->
<td style="vertical-align: middle;"><code>inodeId</code></td>
<!-- /id:propsTable.inodeId.name -->
<!-- id:propsTable.inodeId.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.inodeId.type -->
<!-- id:propsTable.inodeId.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.inodeId.req -->
<!-- id:propsTable.inodeId.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.inodeId.default -->
<!-- id:propsTable.inodeId.desciption -->
<td style="vertical-align: middle;">The file's inode identifier.</td>
<!-- /id:propsTable.inodeId.desciption -->
</tr>
<!-- /id:propsTable.inodeId -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The previous path, or undefined if it cannot be identified.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:aaa458d3392dcaf92ea71983025c804239e39be5ec88599f1971a744b4f4a0e1 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await findRenameSource(targetPath, inodeId);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:c6ea4a1d5ce8e575434eb8e061ed69f39883dffbd1b600225bb9f7db04166c86 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `findPathsById(inodeId).filter`, `findPathsById`, `candidates.find`, `targType`, `getAbsPath`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0d8a7830f3fbb1aa8711d2c6b289ec3c6a550b8467ee9ea50f49778b512fe743 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`, `.`, `../paths`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:d8e166685a770e9a56e111528fc31784262d419e9ce8feeeec7ecb8522387b2a -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRSZWFsUGF0aFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjY3OTE2YjQyZTA3ODZiNWY3YzYyODYyMzM0YWJmOWQ0OWI3YjVmYmZmMzFmMjgzNzFhYmIxMWM5MWYwNzE3NDIiLCJzZWxlY3RlZCI6IjY3OTE2YjQyZTA3ODZiNWY3YzYyODYyMzM0YWJmOWQ0OWI3YjVmYmZmMzFmMjgzNzFhYmIxMWM5MWYwNzE3NDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiZWI2Yjk1M2MxYmUxZmQxMzEzNDMxNjQ3Njk4ZWZhODI2MjEyNDMzZTk5ODkxZWFiOWRmODIzYmZiN2Y5NzgyIiwic2VsZWN0ZWQiOiJiZWI2Yjk1M2MxYmUxZmQxMzEzNDMxNjQ3Njk4ZWZhODI2MjEyNDMzZTk5ODkxZWFiOWRmODIzYmZiN2Y5NzgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UmVhbFBhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UmVhbFBhdGhcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYzlkNThlYTQ2ZGFmNGM4ZGY2ZmZiZWUzODdiODcwMjQyZjFkZGVhNDM3NTAyZWJiZDc4YWJmYzY1MjMxMDg0Iiwic2VsZWN0ZWQiOiIzYzlkNThlYTQ2ZGFmNGM4ZGY2ZmZiZWUzODdiODcwMjQyZjFkZGVhNDM3NTAyZWJiZDc4YWJmYzY1MjMxMDg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UmVhbFBhdGhcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI0YTEzMWE1OGUwYTgyNDY3OTQwZGFjYjBkNWExODEzZTEwYTk1MTdhOWQ5NmQzMDFmMWUyYzE5MGUzZGUyMWUxIiwic2VsZWN0ZWQiOiI0YTEzMWE1OGUwYTgyNDY3OTQwZGFjYjBkNWExODEzZTEwYTk1MTdhOWQ5NmQzMDFmMWUyYzE5MGUzZGUyMWUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UmVhbFBhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxZDk5ODIzMWJkYmU1NGI0YmU5Y2FjMTIyODNkYzE4MDdiZWM0M2NiNTFhN2NmZjE2YTAxMzk2ZmU2MWRkNDEwIiwic2VsZWN0ZWQiOiIxZDk5ODIzMWJkYmU1NGI0YmU5Y2FjMTIyODNkYzE4MDdiZWM0M2NiNTFhN2NmZjE2YTAxMzk2ZmU2MWRkNDEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UmVhbFBhdGhcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMDEwMGFiYTI4Njk0ZjdjMjhmMzA5ZWQ0NGNiNmY2MGIwYTRmZGU1Nzc0YjY3NTcwOGQxY2M4Y2Q0NTkxYmU5Iiwic2VsZWN0ZWQiOiJiMDEwMGFiYTI4Njk0ZjdjMjhmMzA5ZWQ0NGNiNmY2MGIwYTRmZGU1Nzc0YjY3NTcwOGQxY2M4Y2Q0NTkxYmU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0UmVhbFBhdGhcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzZkZTI1OTBkNWI5YTc3ZTBmMGIwNGI2NTdkN2UwNzE0NWM0OGVlOWEyM2U0Nzg4ZDRjNGU2ZmY0YmEzZGNiNSIsInNlbGVjdGVkIjoiMzZkZTI1OTBkNWI5YTc3ZTBmMGIwNGI2NTdkN2UwNzE0NWM0OGVlOWEyM2U0Nzg4ZDRjNGU2ZmY0YmEzZGNiNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJlYWxQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJlYWxQYXRoXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJlYWxQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRSZWFsUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsInNlbGVjdGVkIjoiMDY1MTFjZWEyMWZjN2Q1MTU4MzQ2MjA0M2ZiZDhmOGFkZjMwYjAwMTlkM2Q4YmE3YWQ3NzYyMDhmMWYzOTc4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFJlYWxQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVUc0NvbmZpZ1BhdGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI2OWY2YmRlNDJhNDA4M2Y2ZTlmOWQ3MzNkNzk1MzRkYWMxODFlZTQzZDM3Njg2N2EwODI3ODMxODg1YjFlYzM1Iiwic2VsZWN0ZWQiOiI2OWY2YmRlNDJhNDA4M2Y2ZTlmOWQ3MzNkNzk1MzRkYWMxODFlZTQzZDM3Njg2N2EwODI3ODMxODg1YjFlYzM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2E5Mzk3Mjc3OTQ1MjUwMjU5NjUxNGMxYjQ4NDFlNmQzNjgyN2VmNTU3OGQwZDM2MWNiNDNmZGI1NDA3YWNjIiwic2VsZWN0ZWQiOiJlM2E5Mzk3Mjc3OTQ1MjUwMjU5NjUxNGMxYjQ4NDFlNmQzNjgyN2VmNTU3OGQwZDM2MWNiNDNmZGI1NDA3YWNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVUc0NvbmZpZ1BhdGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVUc0NvbmZpZ1BhdGhcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlVHNDb25maWdQYXRoXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjY5MzVkYmRkZjViNzBkYWJlYWUzODFlZTg3YzYxM2JlNTI5MzE2NmMyOTIzNDk3MjAyNjI1ZDk2N2FkMmE0YTIiLCJzZWxlY3RlZCI6IjY5MzVkYmRkZjViNzBkYWJlYWUzODFlZTg3YzYxM2JlNTI5MzE2NmMyOTIzNDk3MjAyNjI1ZDk2N2FkMmE0YTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlVHNDb25maWdQYXRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwic2VsZWN0ZWQiOiJhMDZlMWE2ZWIwNzllZWNiMDgyNWFhMjEyMWNlMTlkYWM0NGNhYWM5MTkyYWQzYjQxYTVlYjdkYzJlYzJiMTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVUc0NvbmZpZ1BhdGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDBkMmZjNDFiOGVjOTcyYWNiNWE3MGExZGVkMTk4NjczN2I2OTdkZjBkZWQ4NDgzZTViMjFiYTIxOGE3OTJiMSIsInNlbGVjdGVkIjoiMDBkMmZjNDFiOGVjOTcyYWNiNWE3MGExZGVkMTk4NjczN2I2OTdkZjBkZWQ4NDgzZTViMjFiYTIxOGE3OTJiMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVUc0NvbmZpZ1BhdGhcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlVHNDb25maWdQYXRoXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjVkNmRhOWNmNWJkYmM4OGQ0MTU3YTQzZDg5MWNhMjA3NzJlNjI5OWUyNDM2NjhlOGU3MDhmMDMwMjc4ZDg5NDciLCJzZWxlY3RlZCI6IjVkNmRhOWNmNWJkYmM4OGQ0MTU3YTQzZDg5MWNhMjA3NzJlNjI5OWUyNDM2NjhlOGU3MDhmMDMwMjc4ZDg5NDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlVHNDb25maWdQYXRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzBmY2NmNTRiNGUyM2UxYWZlMDUxZmJkMDRjNmE2MDhmMjI5MmNiYTkyYWQ2YzA1MzBmYTNlOGVhM2VkNTFjNyIsInNlbGVjdGVkIjoiNzBmY2NmNTRiNGUyM2UxYWZlMDUxZmJkMDRjNmE2MDhmMjI5MmNiYTkyYWQ2YzA1MzBmYTNlOGVhM2VkNTFjNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVUc0NvbmZpZ1BhdGhcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlVHNDb25maWdQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlVHNDb25maWdQYXRoXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmYjBkNTFiNWNlZTg5NTMzMTUzYmRmMWQyMDRmMWUyZmQ3NTYyYzFiNDUxN2NkY2NmNmIxYjBkNWU1ZWM5MWM1Iiwic2VsZWN0ZWQiOiJmYjBkNTFiNWNlZTg5NTMzMTUzYmRmMWQyMDRmMWUyZmQ3NTYyYzFiNDUxN2NkY2NmNmIxYjBkNWU1ZWM5MWM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZVRzQ29uZmlnUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoQ29tcG9uZW50S2luZHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiYzA4YmEzMjU0MzUyMmM5ZmU1Nzc4MzFkZTAwYjEwZDM2MmZhMjVjNzZiNmYxY2NmNjRmMzY2MjgzZTAzMjgzIiwic2VsZWN0ZWQiOiJiYzA4YmEzMjU0MzUyMmM5ZmU1Nzc4MzFkZTAwYjEwZDM2MmZhMjVjNzZiNmYxY2NmNjRmMzY2MjgzZTAzMjgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaENvbXBvbmVudEtpbmRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjI5ZjBhZmNkZjAzMDYwOGM4MjkyODM5MjNmNDBmM2JmMzUzNmNkNjJkOTM3MzQzMzI2ZWM1Y2ViZDIzNGUwNDciLCJzZWxlY3RlZCI6IjI5ZjBhZmNkZjAzMDYwOGM4MjkyODM5MjNmNDBmM2JmMzUzNmNkNjJkOTM3MzQzMzI2ZWM1Y2ViZDIzNGUwNDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoQ29tcG9uZW50S2luZHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjk0MTk1NjI4ZTA3YmIxZGEzOTI1Mzc5N2JjMWRjNjMzZDI3ZmMxYzRkNzBmZDkwOWEyMWI2ZWVmOTEwYjczNCIsInNlbGVjdGVkIjoiMjk0MTk1NjI4ZTA3YmIxZGEzOTI1Mzc5N2JjMWRjNjMzZDI3ZmMxYzRkNzBmZDkwOWEyMWI2ZWVmOTEwYjczNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hDb21wb25lbnRLaW5kc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hDb21wb25lbnRLaW5kc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlNmRmYWUxYjIxNWJjMDk0NzcwNTY2ZDIwOTY0ZTQ5NDI3YjcwZmRiODRiODI5NWFhNTdhZTdkZjg1YmZmNWU2Iiwic2VsZWN0ZWQiOiJlNmRmYWUxYjIxNWJjMDk0NzcwNTY2ZDIwOTY0ZTQ5NDI3YjcwZmRiODRiODI5NWFhNTdhZTdkZjg1YmZmNWU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaENvbXBvbmVudEtpbmRzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjNjYmRmMGIxOWMzYzhmYjAzZGM5M2RkOWM1OGNiNzJiNjQ0ZDM5NjU3YTk3MGU2M2ZlZmU1Y2QxOGY5MGQwMjMiLCJzZWxlY3RlZCI6IjNjYmRmMGIxOWMzYzhmYjAzZGM5M2RkOWM1OGNiNzJiNjQ0ZDM5NjU3YTk3MGU2M2ZlZmU1Y2QxOGY5MGQwMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoQ29tcG9uZW50S2luZHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoQ29tcG9uZW50S2luZHNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNiMjk5YTE3MmY1MDdlYTk4OWVmOGU2MDVhZmJjMTVjYmVhZTBhMGMyNGU5NDdmOTFlMGFkMzJkNTA5ZGJjOGMiLCJzZWxlY3RlZCI6ImNiMjk5YTE3MmY1MDdlYTk4OWVmOGU2MDVhZmJjMTVjYmVhZTBhMGMyNGU5NDdmOTFlMGFkMzJkNTA5ZGJjOGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoQ29tcG9uZW50S2luZHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaENvbXBvbmVudEtpbmRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hDb21wb25lbnRLaW5kc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaENvbXBvbmVudEtpbmRzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZDRmNDAyMDlkMjc2Y2U5MGJkYWFiMzc4N2QyOGI4ZWQ4NGNjNjVkNmY3YzQxMDRjYTAxZTk1MjY1YzliYzNmIiwic2VsZWN0ZWQiOiI5ZDRmNDAyMDlkMjc2Y2U5MGJkYWFiMzc4N2QyOGI4ZWQ4NGNjNjVkNmY3YzQxMDRjYTAxZTk1MjY1YzliYzNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaENvbXBvbmVudEtpbmRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRUZW1wbGF0ZVBhdGhcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwZDBhMzdkYmRlNjFlZGYxODcwNDBmMDdmYmFmZTEzNjg5NDdjOTM3YjRhYzA4Y2Q2OTYzZjZjZTFhOTU4ODE2Iiwic2VsZWN0ZWQiOiIwZDBhMzdkYmRlNjFlZGYxODcwNDBmMDdmYmFmZTEzNjg5NDdjOTM3YjRhYzA4Y2Q2OTYzZjZjZTFhOTU4ODE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5ODY5MTExNTVlNGQwODVhODliMDdhYTAzMjk3ODcwNjFhMmNhYzgyZDZlNzNlZDg2ZWFmMmIzYzM2M2UxYjg4Iiwic2VsZWN0ZWQiOiI5ODY5MTExNTVlNGQwODVhODliMDdhYTAzMjk3ODcwNjFhMmNhYzgyZDZlNzNlZDg2ZWFmMmIzYzM2M2UxYjg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRUZW1wbGF0ZVBhdGhcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRUZW1wbGF0ZVBhdGhcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50VGVtcGxhdGVQYXRoXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjJhMGE5ZjdiNDU2ZjA0YWY5YmFhNWVjYjVjOTA0NWQxOTk0YzljZWFjNjMxMmI3MWU2MTYwY2ZhNWI4YTIzNWYiLCJzZWxlY3RlZCI6IjJhMGE5ZjdiNDU2ZjA0YWY5YmFhNWVjYjVjOTA0NWQxOTk0YzljZWFjNjMxMmI3MWU2MTYwY2ZhNWI4YTIzNWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50VGVtcGxhdGVQYXRoXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRUZW1wbGF0ZVBhdGhcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWU1Yzc0NzUzZGJmZGUwNjQ2NGRhMWEzNmQ5ODhkNjY5ZTE1NDY3MGFkZWJkMTZjZDE4ZThmNzQxMmQ2MTYwNiIsInNlbGVjdGVkIjoiYWU1Yzc0NzUzZGJmZGUwNjQ2NGRhMWEzNmQ5ODhkNjY5ZTE1NDY3MGFkZWJkMTZjZDE4ZThmNzQxMmQ2MTYwNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRUZW1wbGF0ZVBhdGhcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50VGVtcGxhdGVQYXRoXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImJmNDNlYmM1MzliZDYzNTU3N2U0OTUxOWQwNTk3ZTYxZjQzNDNjZWIzNGRlODNkNmZmMjI4ZjUyN2E4NTUzMmYiLCJzZWxlY3RlZCI6ImJmNDNlYmM1MzliZDYzNTU3N2U0OTUxOWQwNTk3ZTYxZjQzNDNjZWIzNGRlODNkNmZmMjI4ZjUyN2E4NTUzMmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50VGVtcGxhdGVQYXRoXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiM2ZlZmU3ODRmNTE0MDYzMjQ2YjcwYmYyNDg1YWNmYjc1OWNjOWE5YjI1OWFmMjJhMmU0NTE0ODJkZjMwMzZmMSIsInNlbGVjdGVkIjoiM2ZlZmU3ODRmNTE0MDYzMjQ2YjcwYmYyNDg1YWNmYjc1OWNjOWE5YjI1OWFmMjJhMmU0NTE0ODJkZjMwMzZmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVDb21wb25lbnRUZW1wbGF0ZVBhdGhcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjM5MWUzMTQ5Mzk3MzU2NjAwOWMxZmQ2MjZhMGU5ZmZhNmVhOGM0MjdmM2QwNzVmYTVlNmUwYWQwNTk5NDNhYWYiLCJzZWxlY3RlZCI6IjM5MWUzMTQ5Mzk3MzU2NjAwOWMxZmQ2MjZhMGU5ZmZhNmVhOGM0MjdmM2QwNzVmYTVlNmUwYWQwNTk5NDNhYWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50VGVtcGxhdGVQYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlQ29tcG9uZW50VGVtcGxhdGVQYXRoXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1Iiwic2VsZWN0ZWQiOiIyNTExYzFjMmI2MTc3MTMyOWJjZDkwMjI1MGI4MTE0MTcwMDU3NTQ4ODAxZjY2ZTM2MGNkMzJhNDg4MzMwMmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUNvbXBvbmVudFRlbXBsYXRlUGF0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kUmVuYW1lU291cmNlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDhjZDNiZWUyNzc1OGYzMTYwOGM1NmRlNzMyNmY3MWJjYTU1NzY3M2JmZDBjMDk1NWZlMDY5ZThiYzYxZjI0MSIsInNlbGVjdGVkIjoiMDhjZDNiZWUyNzc1OGYzMTYwOGM1NmRlNzMyNmY3MWJjYTU1NzY3M2JmZDBjMDk1NWZlMDY5ZThiYzYxZjI0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWQwZjAxNjYwOTE2MzIxZjgyNWFjY2I4YTBjODVjNTgyNmFiNTM2OWZlMDQ2OGRkNmQwMDQzODllZmM0NjRhNSIsInNlbGVjdGVkIjoiNWQwZjAxNjYwOTE2MzIxZjgyNWFjY2I4YTBjODVjNTgyNmFiNTM2OWZlMDQ2OGRkNmQwMDQzODllZmM0NjRhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kUmVuYW1lU291cmNlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kUmVuYW1lU291cmNlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFJlbmFtZVNvdXJjZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMjRjNDczMjI3NjRmZWY0N2U2MzQ0YjJkMjk0M2I2OWZiMjgzYTdkZmY1Y2NlNmE3MzkyYjQ1YTFmMTAxZmY0Iiwic2VsZWN0ZWQiOiJmMjRjNDczMjI3NjRmZWY0N2U2MzQ0YjJkMjk0M2I2OWZiMjgzYTdkZmY1Y2NlNmE3MzkyYjQ1YTFmMTAxZmY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFJlbmFtZVNvdXJjZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsInNlbGVjdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kUmVuYW1lU291cmNlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImFhYTQ1OGQzMzkyZGNhZjkyZWE3MTk4MzAyNWM4MDQyMzllMzliZTVlYzg4NTk5ZjE5NzFhNzQ0YjRmNGEwZTEiLCJzZWxlY3RlZCI6ImFhYTQ1OGQzMzkyZGNhZjkyZWE3MTk4MzAyNWM4MDQyMzllMzliZTVlYzg4NTk5ZjE5NzFhNzQ0YjRmNGEwZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kUmVuYW1lU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFJlbmFtZVNvdXJjZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjNmVhNGExZDVjZThlNTc1NDM0ZWI4ZTA2MWVkNjlmMzk4ODNkZmZiZDFiNjAwMjI1YmI5ZjdkYjA0MTY2Yzg2Iiwic2VsZWN0ZWQiOiJjNmVhNGExZDVjZThlNTc1NDM0ZWI4ZTA2MWVkNjlmMzk4ODNkZmZiZDFiNjAwMjI1YmI5ZjdkYjA0MTY2Yzg2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFJlbmFtZVNvdXJjZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjBkOGE3ODMwZjNmYmIxYWE4NzExZDJjNmIyODllYzNjNmE1NTBiODQ2N2VlOWVhNTBmNDk3NzhiNTEyZmU3NDMiLCJzZWxlY3RlZCI6IjBkOGE3ODMwZjNmYmIxYWE4NzExZDJjNmIyODllYzNjNmE1NTBiODQ2N2VlOWVhNTBmNDk3NzhiNTEyZmU3NDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kUmVuYW1lU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFJlbmFtZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFJlbmFtZVNvdXJjZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDhlMTY2Njg1YTc3MGU5YTU2ZTExMTUyOGZjMzE3ODQyNjJkNDE5ZTljZThmZWVlZWM3ZWNiODUyMjM4N2IyYSIsInNlbGVjdGVkIjoiZDhlMTY2Njg1YTc3MGU5YTU2ZTExMTUyOGZjMzE3ODQyNjJkNDE5ZTljZThmZWVlZWM3ZWNiODUyMjM4N2IyYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRSZW5hbWVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
