---
fileName: "[fileTracking.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileWatchers/fileTracking.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# collectWatchedFiles
---
<!-- id:functionDescription -->
Collects watched source files under a directory or at a single file path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:406399cffe2744115b66c2483abae7752ab5757696d75be39967251f9a53296a -->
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
<td style="vertical-align: middle;">The source directory or file to inspect.</td>
<!-- /id:propsTable.dirPath.desciption -->
</tr>
<!-- /id:propsTable.dirPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The paths of matching, non-ignored files.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:36c15a0f1e16e93260e0187b9add2cfbde5151540746c252e57c0cded6918d32 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// dirPath: string (required) - The source directory or file to inspect.
const result = await collectWatchedFiles(dirPath);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:4d4babe0a33c00d9f1c101348dbe6a6a74400f5240894df54eb2b12da4141c71 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `walkWatchedFiles`, `files.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a9d5705c039b3dbd064c754e90f245fe95a23cd157cfe0ec955761a635066671 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`, `./validation`, `../fileSystem`, `../paths`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:11a2de7a7e39f1a9876b9d6cb976c92b490b98412f3bd9424e44fba1281f07e0 -->


---
<br>
<br>


# walkWatchedFiles
---
<!-- id:functionDescription -->
Visits matching source files as their directories are read.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e1e1cd3cc00875325b50546c802cd9fd974c55483dbfb471d1aafddc2d09b828 -->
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
<td style="vertical-align: middle;">The source directory or file to inspect.</td>
<!-- /id:propsTable.dirPath.desciption -->
</tr>
<!-- /id:propsTable.dirPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: AsyncGenerator&lt;string, any, any&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The matching, non-ignored paths.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:07684e5a10ffcf1bfb8ffd5058ef6bc51d6b02866b4ca5ec441b31ca898d59cb -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// dirPath: string (required) - The source directory or file to inspect.
const result = await walkWatchedFiles(dirPath);
// result: AsyncGenerator<string, any, any>
```
<!-- /id:example -->
<!-- odm:example-hash:d3b77ea81d4e677b12394082eb0c9ed8fa135c242b4ca6e6e1c46a13e87bf497 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `stat(dirPath).catch`, `stat`, `stats?.isFile`, `isWatchedFile`, `shouldIgnorePath`, `readDir`, `joinPath`, `entry.isDirectory`, `IGNORED_DIRECTORIES.has`, `walkWatchedFiles`, `entry.isFile`, `WATCHED_FILE_PATTERN.test`, `IGNORED_FILES.has`, `[...IGNORE_FILE_EXTENSIONS].some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b1437d765ded8e70ac3a4b0efcc4aa6a8f2b964b1d1995710e2df3a70fc2467b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`, `./validation`, `../fileSystem`, `../paths`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:11a2de7a7e39f1a9876b9d6cb976c92b490b98412f3bd9424e44fba1281f07e0 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJjb2xsZWN0V2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjg4MGIyZGRlYTVmNzM2YjUwNDI1OWFlOTJkZTA5MmM3ZDk4M2Y1Mjg4YzVkZjI0ZmM0YzJlMmM1MTViOWQxNyIsInNlbGVjdGVkIjoiMjg4MGIyZGRlYTVmNzM2YjUwNDI1OWFlOTJkZTA5MmM3ZDk4M2Y1Mjg4YzVkZjI0ZmM0YzJlMmM1MTViOWQxNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDA2Mzk5Y2ZmZTI3NDQxMTViNjZjMjQ4M2FiYWU3NzUyYWI1NzU3Njk2ZDc1YmUzOTk2NzI1MWY5YTUzMjk2YSIsInNlbGVjdGVkIjoiNDA2Mzk5Y2ZmZTI3NDQxMTViNjZjMjQ4M2FiYWU3NzUyYWI1NzU3Njk2ZDc1YmUzOTk2NzI1MWY5YTUzMjk2YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb2xsZWN0V2F0Y2hlZEZpbGVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb2xsZWN0V2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29sbGVjdFdhdGNoZWRGaWxlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNWRiMzI0Y2RjMjc4MGUyMmM2N2VhYTljZTJiMTk1MGQ1OTBhOTU0YzNmNDNjODg5NjQzOWY2Y2IzYWFkNGY2Iiwic2VsZWN0ZWQiOiJkNWRiMzI0Y2RjMjc4MGUyMmM2N2VhYTljZTJiMTk1MGQ1OTBhOTU0YzNmNDNjODg5NjQzOWY2Y2IzYWFkNGY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29sbGVjdFdhdGNoZWRGaWxlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsInNlbGVjdGVkIjoiY2YzOTNhNWQ3OTAwMjFjYzY5ODk3MGI2YmJlZTgyOTNlYzc0MWU3YmFiYmQxZTRkOThhMjM2YjhmMWNhYjE2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb2xsZWN0V2F0Y2hlZEZpbGVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjM2YzE1YTBmMWUxNmU5MzI2MGUwMTg3YjlhZGQyY2ZiZGU1MTUxNTQwNzQ2YzI1MmU1N2MwY2RlZDY5MThkMzIiLCJzZWxlY3RlZCI6IjM2YzE1YTBmMWUxNmU5MzI2MGUwMTg3YjlhZGQyY2ZiZGU1MTUxNTQwNzQ2YzI1MmU1N2MwY2RlZDY5MThkMzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb2xsZWN0V2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29sbGVjdFdhdGNoZWRGaWxlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ZDRiYWJlMGEzM2MwMGQ5ZjFjMTAxMzQ4ZGJlNmE2YTc0NDAwZjUyNDA4OTRkZjU0ZWIyYjEyZGE0MTQxYzcxIiwic2VsZWN0ZWQiOiI0ZDRiYWJlMGEzM2MwMGQ5ZjFjMTAxMzQ4ZGJlNmE2YTc0NDAwZjUyNDA4OTRkZjU0ZWIyYjEyZGE0MTQxYzcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29sbGVjdFdhdGNoZWRGaWxlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImE5ZDU3MDVjMDM5YjNkYmQwNjRjNzU0ZTkwZjI0NWZlOTVhMjNjZDE1N2NmZTBlYzk1NTc2MWE2MzUwNjY2NzEiLCJzZWxlY3RlZCI6ImE5ZDU3MDVjMDM5YjNkYmQwNjRjNzU0ZTkwZjI0NWZlOTVhMjNjZDE1N2NmZTBlYzk1NTc2MWE2MzUwNjY2NzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb2xsZWN0V2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29sbGVjdFdhdGNoZWRGaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29sbGVjdFdhdGNoZWRGaWxlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTFhMmRlN2E3ZTM5ZjFhOTg3NmI5ZDZjYjk3NmM5MmI0OTBiOTg0MTJmM2JkOTQyNGU0NGZiYTEyODFmMDdlMCIsInNlbGVjdGVkIjoiMTFhMmRlN2E3ZTM5ZjFhOTg3NmI5ZDZjYjk3NmM5MmI0OTBiOTg0MTJmM2JkOTQyNGU0NGZiYTEyODFmMDdlMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbGxlY3RXYXRjaGVkRmlsZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid2Fsa1dhdGNoZWRGaWxlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc2ZDNjYTdhZTI1Yzc4NzhjZjRjNWRhNTAzZjJkNzM2NWJkODRlNjJlZGNmZDU5ZDI0ZWU3Y2UxMDE5NDgyOGIiLCJzZWxlY3RlZCI6Ijc2ZDNjYTdhZTI1Yzc4NzhjZjRjNWRhNTAzZjJkNzM2NWJkODRlNjJlZGNmZDU5ZDI0ZWU3Y2UxMDE5NDgyOGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUxZTFjZDNjYzAwODc1MzI1YjUwNTQ2YzgwMmNkOWZkOTc0YzU1NDgzZGJmYjQ3MWQxYWFmZGRjMmQwOWI4MjgiLCJzZWxlY3RlZCI6ImUxZTFjZDNjYzAwODc1MzI1YjUwNTQ2YzgwMmNkOWZkOTc0YzU1NDgzZGJmYjQ3MWQxYWFmZGRjMmQwOWI4MjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid2Fsa1dhdGNoZWRGaWxlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid2Fsa1dhdGNoZWRGaWxlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndhbGtXYXRjaGVkRmlsZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDVkYjMyNGNkYzI3ODBlMjJjNjdlYWE5Y2UyYjE5NTBkNTkwYTk1NGMzZjQzYzg4OTY0MzlmNmNiM2FhZDRmNiIsInNlbGVjdGVkIjoiZDVkYjMyNGNkYzI3ODBlMjJjNjdlYWE5Y2UyYjE5NTBkNTkwYTk1NGMzZjQzYzg4OTY0MzlmNmNiM2FhZDRmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndhbGtXYXRjaGVkRmlsZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRlOWQ5YWYyNjE5MWFmYTIzZTdiMTQyY2ViMGQ4ODczNDlkNDBmMWNmOGMzMGEzZDgxZmJkZmZmMjNhMzE3MmEiLCJzZWxlY3RlZCI6ImRlOWQ5YWYyNjE5MWFmYTIzZTdiMTQyY2ViMGQ4ODczNDlkNDBmMWNmOGMzMGEzZDgxZmJkZmZmMjNhMzE3MmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid2Fsa1dhdGNoZWRGaWxlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNzY4NGU1YTEwZmZjZjFiZmI4ZmZkNTA1OGVmNmJjNTFkNmIwMjg2NmI0Y2E1ZWM0NDFiMzFjYTg5OGQ1OWNiIiwic2VsZWN0ZWQiOiIwNzY4NGU1YTEwZmZjZjFiZmI4ZmZkNTA1OGVmNmJjNTFkNmIwMjg2NmI0Y2E1ZWM0NDFiMzFjYTg5OGQ1OWNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid2Fsa1dhdGNoZWRGaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndhbGtXYXRjaGVkRmlsZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDNiNzdlYTgxZDRlNjc3YjEyMzk0MDgyZWIwYzllZDhmYTEzNWMyNDJiNGNhNmU2ZTFjNDZhMTNlODdiZjQ5NyIsInNlbGVjdGVkIjoiZDNiNzdlYTgxZDRlNjc3YjEyMzk0MDgyZWIwYzllZDhmYTEzNWMyNDJiNGNhNmU2ZTFjNDZhMTNlODdiZjQ5NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndhbGtXYXRjaGVkRmlsZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiMTQzN2Q3NjVkZWQ4ZTcwYWMzYTRiMGVmY2M0YWE2YThmMmI5NjRiMWQxOTk1NzEwZTJkZjNhNzBmYzI0NjdiIiwic2VsZWN0ZWQiOiJiMTQzN2Q3NjVkZWQ4ZTcwYWMzYTRiMGVmY2M0YWE2YThmMmI5NjRiMWQxOTk1NzEwZTJkZjNhNzBmYzI0NjdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid2Fsa1dhdGNoZWRGaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndhbGtXYXRjaGVkRmlsZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndhbGtXYXRjaGVkRmlsZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjExYTJkZTdhN2UzOWYxYTk4NzZiOWQ2Y2I5NzZjOTJiNDkwYjk4NDEyZjNiZDk0MjRlNDRmYmExMjgxZjA3ZTAiLCJzZWxlY3RlZCI6IjExYTJkZTdhN2UzOWYxYTk4NzZiOWQ2Y2I5NzZjOTJiNDkwYjk4NDEyZjNiZDk0MjRlNDRmYmExMjgxZjA3ZTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3YWxrV2F0Y2hlZEZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
