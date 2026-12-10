---
fileName: "[docRelative.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/paths/docRelative.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[mutations](src/fileSync/paths/mutations.md)"
---
# mapSourcePathToDocumentationPath
---
<!-- id:functionDescription -->
Maps a source path to its documentation path using the most specific source root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8bc9e3471d28c4258ffcc5058028d66bdb9f657dfb399934c1708e3cbfa61485 -->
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
<td style="vertical-align: middle;">The source path to map.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The project root used to resolve relative paths.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.sourceRoots -->
<tr>
<!-- id:propsTable.sourceRoots.name -->
<td style="vertical-align: middle;"><code>sourceRoots</code></td>
<!-- /id:propsTable.sourceRoots.name -->
<!-- id:propsTable.sourceRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.sourceRoots.type -->
<!-- id:propsTable.sourceRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceRoots.req -->
<!-- id:propsTable.sourceRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceRoots.default -->
<!-- id:propsTable.sourceRoots.desciption -->
<td style="vertical-align: middle;">The absolute source roots to consider.</td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The path relative to the documentation root, without changing its extension.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f321e844695d4d50844ab28649a7d2758d71c91d1a7a4d9e19445129c310d4e7 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourcePath: string (required) - The source path to map.
// projectRoot: string (required) - The project root used to resolve relative paths.
// sourceRoots: string[] (required) - The absolute source roots to consider.
const result = mapSourcePathToDocumentationPath(sourcePath, projectRoot, sourceRoots);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:964472c9e57aa7780206ec5ef4ebd5d02da3b250f4881281beeeef1c0b00bbcc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `[...sourceRoots]
    .filter((root) => isPathInside(root, absolutePath))
    .sort`, `[...sourceRoots]
    .filter`, `path.relative`, `path.extname`, `rootRelativePath.split(path.sep).filter`, `rootRelativePath.split`, `rootSegments.at(-1)?.toLowerCase`, `rootSegments.at`, `SOURCE_DIRECTORY_NAMES.has`, `rootSegments.slice(0, -1).join`, `rootSegments.slice`, `path.join`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bf06020efce75321d1dc0cfd37f47a2bd3559a68054d83b5cdb6bb922bb53414 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `./constants`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:968d86195b15935cbc4ae10363390352e7b79fd49dbaf26cbe143e83b7d504bf -->


---
<br>
<br>


# remapSourceRootsForDirectoryRename
---
<!-- id:functionDescription -->
Updates source roots contained in a renamed directory.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0163ac88d0916ea792165eac54dcaa2df42c5a0280fbb37bba516259ab6f48af -->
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
<!-- id:propsTable.sourceRoots -->
<tr>
<!-- id:propsTable.sourceRoots.name -->
<td style="vertical-align: middle;"><code>sourceRoots</code></td>
<!-- /id:propsTable.sourceRoots.name -->
<!-- id:propsTable.sourceRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.sourceRoots.type -->
<!-- id:propsTable.sourceRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceRoots.req -->
<!-- id:propsTable.sourceRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceRoots.default -->
<!-- id:propsTable.sourceRoots.desciption -->
<td style="vertical-align: middle;">The configured source roots.</td>
<!-- /id:propsTable.sourceRoots.desciption -->
</tr>
<!-- /id:propsTable.sourceRoots -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The project root used to resolve source roots.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
<!-- id:propsTable.oldDirectory -->
<tr>
<!-- id:propsTable.oldDirectory.name -->
<td style="vertical-align: middle;"><code>oldDirectory</code></td>
<!-- /id:propsTable.oldDirectory.name -->
<!-- id:propsTable.oldDirectory.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.oldDirectory.type -->
<!-- id:propsTable.oldDirectory.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.oldDirectory.req -->
<!-- id:propsTable.oldDirectory.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.oldDirectory.default -->
<!-- id:propsTable.oldDirectory.desciption -->
<td style="vertical-align: middle;">The directory's previous path.</td>
<!-- /id:propsTable.oldDirectory.desciption -->
</tr>
<!-- /id:propsTable.oldDirectory -->
<!-- id:propsTable.newDirectory -->
<tr>
<!-- id:propsTable.newDirectory.name -->
<td style="vertical-align: middle;"><code>newDirectory</code></td>
<!-- /id:propsTable.newDirectory.name -->
<!-- id:propsTable.newDirectory.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.newDirectory.type -->
<!-- id:propsTable.newDirectory.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.newDirectory.req -->
<!-- id:propsTable.newDirectory.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.newDirectory.default -->
<!-- id:propsTable.newDirectory.desciption -->
<td style="vertical-align: middle;">The directory's new path.</td>
<!-- /id:propsTable.newDirectory.desciption -->
</tr>
<!-- /id:propsTable.newDirectory -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The source roots with affected paths remapped.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:48edb1756190257c86e9ae351fbeaff8e92f72acdf350e723af051b21c5ff358 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourceRoots: string[] (required) - The configured source roots.
// projectRoot: string (required) - The project root used to resolve source roots.
// oldDirectory: string (required) - The directory's previous path.
// newDirectory: string (required) - The directory's new path.
const result = remapSourceRootsForDirectoryRename(sourceRoots, projectRoot, oldDirectory, newDirectory);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:97abfb372286d3d4afb5f672cf1e7bdf54a33c0b290cca41d46286b9e27acb15 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `sourceRoots.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9ee2bf25b0ce4ae50f97aae3bfb633888f57c05604e1638123f392ed24f345f9 -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImNhMTdiMWM0ZWNlZGZhODVkMzY4NDM3ZjIxYTRiOTBiMWM4ZTYxOGNiYWVjMTM2MjUxYzFjZGEyMWQwMjhhMmIiLCJzZWxlY3RlZCI6ImNhMTdiMWM0ZWNlZGZhODVkMzY4NDM3ZjIxYTRiOTBiMWM4ZTYxOGNiYWVjMTM2MjUxYzFjZGEyMWQwMjhhMmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4YmM5ZTM0NzFkMjhjNDI1OGZmY2M1MDU4MDI4ZDY2YmRiOWY2NTdkZmIzOTk5MzRjMTcwOGUzY2JmYTYxNDg1Iiwic2VsZWN0ZWQiOiI4YmM5ZTM0NzFkMjhjNDI1OGZmY2M1MDU4MDI4ZDY2YmRiOWY2NTdkZmIzOTk5MzRjMTcwOGUzY2JmYTYxNDg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFwU291cmNlUGF0aFRvRG9jdW1lbnRhdGlvblBhdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFwU291cmNlUGF0aFRvRG9jdW1lbnRhdGlvblBhdGhcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ODA0ZTk5MmEyMGE0ZjA2MDE1Nzc1ZGFhOTI5YzJlZTE3MDdkNmVhM2E5ZTNlODQ1YjVkZmM2MDE5YTI2ZWZlIiwic2VsZWN0ZWQiOiI3ODA0ZTk5MmEyMGE0ZjA2MDE1Nzc1ZGFhOTI5YzJlZTE3MDdkNmVhM2E5ZTNlODQ1YjVkZmM2MDE5YTI2ZWZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFwU291cmNlUGF0aFRvRG9jdW1lbnRhdGlvblBhdGhcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFwU291cmNlUGF0aFRvRG9jdW1lbnRhdGlvblBhdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmMzIxZTg0NDY5NWQ0ZDUwODQ0YWIyODY0OWE3ZDI3NThkNzFjOTFkMWE3YTRkOWUxOTQ0NTEyOWMzMTBkNGU3Iiwic2VsZWN0ZWQiOiJmMzIxZTg0NDY5NWQ0ZDUwODQ0YWIyODY0OWE3ZDI3NThkNzFjOTFkMWE3YTRkOWUxOTQ0NTEyOWMzMTBkNGU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFwU291cmNlUGF0aFRvRG9jdW1lbnRhdGlvblBhdGhcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NjQ0NzJjOWU1N2FhNzc4MDIwNmVjNWVmNGViZDVkMDJkYTNiMjUwZjQ4ODEyODFiZWVlZWYxYzBiMDBiYmNjIiwic2VsZWN0ZWQiOiI5NjQ0NzJjOWU1N2FhNzc4MDIwNmVjNWVmNGViZDVkMDJkYTNiMjUwZjQ4ODEyODFiZWVlZWYxYzBiMDBiYmNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFwU291cmNlUGF0aFRvRG9jdW1lbnRhdGlvblBhdGhcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmYwNjAyMGVmY2U3NTMyMWQxZGMwY2ZkMzdmNDdhMmJkMzU1OWE2ODA1NGQ4M2I1Y2RiNmJiOTIyYmI1MzQxNCIsInNlbGVjdGVkIjoiYmYwNjAyMGVmY2U3NTMyMWQxZGMwY2ZkMzdmNDdhMmJkMzU1OWE2ODA1NGQ4M2I1Y2RiNmJiOTIyYmI1MzQxNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcFNvdXJjZVBhdGhUb0RvY3VtZW50YXRpb25QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcFNvdXJjZVBhdGhUb0RvY3VtZW50YXRpb25QYXRoXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcFNvdXJjZVBhdGhUb0RvY3VtZW50YXRpb25QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXBTb3VyY2VQYXRoVG9Eb2N1bWVudGF0aW9uUGF0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTY4ZDg2MTk1YjE1OTM1Y2JjNGFlMTAzNjMzOTAzNTJlN2I3OWZkNDlkYmFmMjZjYmUxNDNlODNiN2Q1MDRiZiIsInNlbGVjdGVkIjoiOTY4ZDg2MTk1YjE1OTM1Y2JjNGFlMTAzNjMzOTAzNTJlN2I3OWZkNDlkYmFmMjZjYmUxNDNlODNiN2Q1MDRiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcFNvdXJjZVBhdGhUb0RvY3VtZW50YXRpb25QYXRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwU291cmNlUm9vdHNGb3JEaXJlY3RvcnlSZW5hbWVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3NmFhOGU5MzYxNmU5ZmM0MmMwODgyMDg4NjU5NjU0YmNlZTVjZDYzMDYxMThmNDc3Mzc2NDZlOGFkNDIzYWNiIiwic2VsZWN0ZWQiOiI3NmFhOGU5MzYxNmU5ZmM0MmMwODgyMDg4NjU5NjU0YmNlZTVjZDYzMDYxMThmNDc3Mzc2NDZlOGFkNDIzYWNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIwMTYzYWM4OGQwOTE2ZWE3OTIxNjVlYWM1NGRjYWEyZGY0MmM1YTAyODBmYmIzN2JiYTUxNjI1OWFiNmY0OGFmIiwic2VsZWN0ZWQiOiIwMTYzYWM4OGQwOTE2ZWE3OTIxNjVlYWM1NGRjYWEyZGY0MmM1YTAyODBmYmIzN2JiYTUxNjI1OWFiNmY0OGFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwU291cmNlUm9vdHNGb3JEaXJlY3RvcnlSZW5hbWVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwU291cmNlUm9vdHNGb3JEaXJlY3RvcnlSZW5hbWVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcFNvdXJjZVJvb3RzRm9yRGlyZWN0b3J5UmVuYW1lXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjY3ZTBjYWI2ZWMzYjNmYWI2NmEyMjk1NjM1YTc4NTc5Mzk5YjFiMDM1Mzk1Njg5OGE0MzU2MmVkZjdmODBmZjciLCJzZWxlY3RlZCI6IjY3ZTBjYWI2ZWMzYjNmYWI2NmEyMjk1NjM1YTc4NTc5Mzk5YjFiMDM1Mzk1Njg5OGE0MzU2MmVkZjdmODBmZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcFNvdXJjZVJvb3RzRm9yRGlyZWN0b3J5UmVuYW1lXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwic2VsZWN0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwU291cmNlUm9vdHNGb3JEaXJlY3RvcnlSZW5hbWVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDhlZGIxNzU2MTkwMjU3Yzg2ZTlhZTM1MWZiZWFmZjhlOTJmNzJhY2RmMzUwZTcyM2FmMDUxYjIxYzVmZjM1OCIsInNlbGVjdGVkIjoiNDhlZGIxNzU2MTkwMjU3Yzg2ZTlhZTM1MWZiZWFmZjhlOTJmNzJhY2RmMzUwZTcyM2FmMDUxYjIxYzVmZjM1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwU291cmNlUm9vdHNGb3JEaXJlY3RvcnlSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcFNvdXJjZVJvb3RzRm9yRGlyZWN0b3J5UmVuYW1lXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk3YWJmYjM3MjI4NmQzZDRhZmI1ZjY3MmNmMWU3YmRmNTRhMzNjMGIyOTBjY2E0MWQ0NjI4NmI5ZTI3YWNiMTUiLCJzZWxlY3RlZCI6Ijk3YWJmYjM3MjI4NmQzZDRhZmI1ZjY3MmNmMWU3YmRmNTRhMzNjMGIyOTBjY2E0MWQ0NjI4NmI5ZTI3YWNiMTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcFNvdXJjZVJvb3RzRm9yRGlyZWN0b3J5UmVuYW1lXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWVlMmJmMjViMGNlNGFlNTBmOTdhYWUzYmZiNjMzODg4ZjU3YzA1NjA0ZTE2MzgxMjNmMzkyZWQyNGYzNDVmOSIsInNlbGVjdGVkIjoiOWVlMmJmMjViMGNlNGFlNTBmOTdhYWUzYmZiNjMzODg4ZjU3YzA1NjA0ZTE2MzgxMjNmMzkyZWQyNGYzNDVmOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwU291cmNlUm9vdHNGb3JEaXJlY3RvcnlSZW5hbWVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcFNvdXJjZVJvb3RzRm9yRGlyZWN0b3J5UmVuYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcFNvdXJjZVJvb3RzRm9yRGlyZWN0b3J5UmVuYW1lXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4Iiwic2VsZWN0ZWQiOiJmZDNiOTI1NGY2YjE5MGRiYjZlZDhlOTk3OWE5YTNmMjkwZGY3OGFkZWQ3NGZhZjVmYzQwODk3OTJiNTU1MmI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBTb3VyY2VSb290c0ZvckRpcmVjdG9yeVJlbmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
