---
fileName: "[functionBugSections.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/functionBugSections.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-12
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[crud](src/fileSync/markdown/crud.md)"
---
# stripFunctionBugBlocks
---
<!-- id:functionDescription -->
Removes verified generated bug blocks before resolving function collisions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c7ebecdb342415f2b7bc079c45ffda717f42f0ff5b2b344a046d023206cf6209 -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The header without generated function bug entries.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e73d9e4dec8e7c01767eb01ef568b5cb16ee934cd50a75f6e8885301295c53b4 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// header: string (required) - The Markdown header.
const result = stripFunctionBugBlocks(header);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:b7375a4f79e5905f2244a5bd44f805ead767799457711e0eeee186a7f80313a0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `bugMarkerPositions`, `/^<!-- odm:function-bugs:([a-f0-9]{64}) -->\r?\n([\s\S]*?)\r?\n<!-- \/odm:function-bugs -->$/.exec`, `header.slice`, `hash`, `header.slice(0, start).replace`, `getFunctionSections(header).reverse`, `getFunctionSections`, `/^### Bugs[ \t]*\r?$/m.test`, `/\r?\n(?=(?:\r?\n){2}---[ \t]*\r?\n<br>\r?\n<br>)/.exec`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f78658aad357f38226c3aa20431ec3fd5fa7ffd4f8188a99396c041935abd223 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Invalid function bug markers. Restore or remove both markers before syncing.`, `Generated function bugs were edited. Move manual notes outside their markers or restore the generated entries before syncing.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:abaa0ef119a5976d4e9d1d4b5b57c8475d7ba2f590ac499ff57b43915367fd2d -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./jsDocBugs`, `./blocks/propTables`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:6f647c6349acca899fe0411fac5ea07e47a3506609487cb9f1aaf144ee593281 -->



---
<br>
<br>


# updateFunctionBugSections
---
<!-- id:functionDescription -->
Adds source and called-function bugs to their function sections.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7c30410d5e433da1fc9d3a2006cfd00496d42bfe0631ab50207037504c73ef2d -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header without generated function bug blocks.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.bugs -->
<tr>
<!-- id:propsTable.bugs.name -->
<td style="vertical-align: middle;"><code>bugs</code></td>
<!-- /id:propsTable.bugs.name -->
<!-- id:propsTable.bugs.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReadonlyMap<string, readonly FunctionBugEntry[]></code></td>
<!-- /id:propsTable.bugs.type -->
<!-- id:propsTable.bugs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.bugs.req -->
<!-- id:propsTable.bugs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.bugs.default -->
<!-- id:propsTable.bugs.desciption -->
<td style="vertical-align: middle;">Bugs keyed by documented function name.</td>
<!-- /id:propsTable.bugs.desciption -->
</tr>
<!-- /id:propsTable.bugs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The header with generated function bug blocks.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:579178595adfba4f4f2c1740601b838896401fddef13682629bb21533dff5923 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// header: string (required) - The Markdown header without generated function bug blocks.
// bugs: ReadonlyMap<string, readonly FunctionBugEntry[]> (required) - Bugs keyed by documented function name.
const result = updateFunctionBugSections(header, bugs);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:90c51d3bc64083edbae73122688e98263472a375b50196831a5dbe28474b885f -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionSections`, `sections.reverse`, `bugs.get`, `section.content.matchAll`, `section.content.slice`, `/^(?:\r?\n)*---[ \t]*\r?\n<br>\r?\n<br>/.test`, `header.slice`, `header.slice(end).replace`, `getLineEnding`, ``entries
      .map(
        (bug) =>
          `${renderJsDocBug(bug.description)}${bug.sourceLink ? ` - ${bug.sourceLink}` : ""}`,
      )
      .join``, `entries
      .map`, `` `${opening}${hash(rendered)} -->\n${rendered}\n${closing}`.replace ``, `hash`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:de199dcf8f215a654a993861dd5b03b7fb9ab902ff11e2d4a390f677d92635a4 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./blocks/propTables`, `./jsDocBugs`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:e3d3e3b1094b911f5555147a86b09a9d2fd783a1663a25fece7aff383ac70c22 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzdHJpcEZ1bmN0aW9uQnVnQmxvY2tzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTMzZDU1MWJlMDc0NWRkNjY1N2U1MGFkNDM5ZDY1ODEwZTg2MGJiMjM1MTQ0MDgyZTQ3NjJlYzYxYzRlZmY1NCIsInNlbGVjdGVkIjoiMTMzZDU1MWJlMDc0NWRkNjY1N2U1MGFkNDM5ZDY1ODEwZTg2MGJiMjM1MTQ0MDgyZTQ3NjJlYzYxYzRlZmY1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzdlYmVjZGIzNDI0MTVmMmI3YmMwNzljNDVmZmRhNzE3ZjQyZjBmZjViMmIzNDRhMDQ2ZDAyMzIwNmNmNjIwOSIsInNlbGVjdGVkIjoiYzdlYmVjZGIzNDI0MTVmMmI3YmMwNzljNDVmZmRhNzE3ZjQyZjBmZjViMmIzNDRhMDQ2ZDAyMzIwNmNmNjIwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdHJpcEZ1bmN0aW9uQnVnQmxvY2tzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdHJpcEZ1bmN0aW9uQnVnQmxvY2tzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RyaXBGdW5jdGlvbkJ1Z0Jsb2Nrc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZjJlODE0YzM5NmQ0MDRjZjdlNjAxMmEwYjRlYTY5Y2I4YzY2YjIyYWJkMzI5MDc4NmViOTExMzkyMmE2YjNlIiwic2VsZWN0ZWQiOiI1ZjJlODE0YzM5NmQ0MDRjZjdlNjAxMmEwYjRlYTY5Y2I4YzY2YjIyYWJkMzI5MDc4NmViOTExMzkyMmE2YjNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RyaXBGdW5jdGlvbkJ1Z0Jsb2Nrc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdHJpcEZ1bmN0aW9uQnVnQmxvY2tzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImU3M2Q5ZTRkZWM4ZTdjMDE3NjdlYjAxZWY1NjhiNWNiMTZlZTkzNGNkNTBhNzVmNmU4ODg1MzAxMjk1YzUzYjQiLCJzZWxlY3RlZCI6ImU3M2Q5ZTRkZWM4ZTdjMDE3NjdlYjAxZWY1NjhiNWNiMTZlZTkzNGNkNTBhNzVmNmU4ODg1MzAxMjk1YzUzYjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdHJpcEZ1bmN0aW9uQnVnQmxvY2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RyaXBGdW5jdGlvbkJ1Z0Jsb2Nrc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNzM3NWE0Zjc5ZTU5MDVmMjI0NGE1YmQ0NGY4MDVlYWQ3Njc3OTk0NTc3MTFlMGVlZWUxODZhN2Y4MDMxM2EwIiwic2VsZWN0ZWQiOiJiNzM3NWE0Zjc5ZTU5MDVmMjI0NGE1YmQ0NGY4MDVlYWQ3Njc3OTk0NTc3MTFlMGVlZWUxODZhN2Y4MDMxM2EwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RyaXBGdW5jdGlvbkJ1Z0Jsb2Nrc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImY3ODY1OGFhZDM1N2YzODIyNmMzYWEyMDQzMWVjM2ZkNWZhN2ZmZDRmODE4OGE5OTM5NmMwNDE5MzVhYmQyMjMiLCJzZWxlY3RlZCI6ImY3ODY1OGFhZDM1N2YzODIyNmMzYWEyMDQzMWVjM2ZkNWZhN2ZmZDRmODE4OGE5OTM5NmMwNDE5MzVhYmQyMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdHJpcEZ1bmN0aW9uQnVnQmxvY2tzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJhYmFhMGVmMTE5YTU5NzZkNGU5ZDFkNGI1YjU3Yzg0NzVkN2JhMmY1OTBhYzQ5OWZmNTdiNDM5MTUzNjdmZDJkIiwic2VsZWN0ZWQiOiJhYmFhMGVmMTE5YTU5NzZkNGU5ZDFkNGI1YjU3Yzg0NzVkN2JhMmY1OTBhYzQ5OWZmNTdiNDM5MTUzNjdmZDJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RyaXBGdW5jdGlvbkJ1Z0Jsb2Nrc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3RyaXBGdW5jdGlvbkJ1Z0Jsb2Nrc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmY2NDdjNjM0OWFjY2E4OTlmZTA0MTFmYWM1ZWEwN2U0N2EzNTA2NjA5NDg3Y2I5ZjFhYWYxNDRlZTU5MzI4MSIsInNlbGVjdGVkIjoiNmY2NDdjNjM0OWFjY2E4OTlmZTA0MTFmYWM1ZWEwN2U0N2EzNTA2NjA5NDg3Y2I5ZjFhYWYxNDRlZTU5MzI4MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN0cmlwRnVuY3Rpb25CdWdCbG9ja3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVmNDhhMDMwZTcyMTE0ZjUzNzFjZTE1Y2IzYzFkNjcwYWU3ZWJiMWFjMTk4OGYyZjc3YzQ1NzMzYmE0YTg4MzIiLCJzZWxlY3RlZCI6IjVmNDhhMDMwZTcyMTE0ZjUzNzFjZTE1Y2IzYzFkNjcwYWU3ZWJiMWFjMTk4OGYyZjc3YzQ1NzMzYmE0YTg4MzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdjMzA0MTBkNWU0MzNkYTFmYzlkM2EyMDA2Y2ZkMDA0OTZkNDJiZmUwNjMxYWI1MDIwNzAzNzUwNGM3M2VmMmQiLCJzZWxlY3RlZCI6IjdjMzA0MTBkNWU0MzNkYTFmYzlkM2EyMDA2Y2ZkMDA0OTZkNDJiZmUwNjMxYWI1MDIwNzAzNzUwNGM3M2VmMmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZ1bmN0aW9uQnVnU2VjdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTA4NDg0MGYzMmRkN2IwY2E3MWE3YzBhZDAzMDRlYjY4ZWQwNDYxYTIzZGEwMDJhNzg1NmI4ZWI4ZDFjYWI1NyIsInNlbGVjdGVkIjoiNTA4NDg0MGYzMmRkN2IwY2E3MWE3YzBhZDAzMDRlYjY4ZWQwNDYxYTIzZGEwMDJhNzg1NmI4ZWI4ZDFjYWI1NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZ1bmN0aW9uQnVnU2VjdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NzkxNzg1OTVhZGZiYTRmNGYyYzE3NDA2MDFiODM4ODk2NDAxZmRkZWYxMzY4MjYyOWJiMjE1MzNkZmY1OTIzIiwic2VsZWN0ZWQiOiI1NzkxNzg1OTVhZGZiYTRmNGYyYzE3NDA2MDFiODM4ODk2NDAxZmRkZWYxMzY4MjYyOWJiMjE1MzNkZmY1OTIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZ1bmN0aW9uQnVnU2VjdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTBjNTFkM2JjNjQwODNlZGJhZTczMTIyNjg4ZTk4MjYzNDcyYTM3NWI1MDE5NjgzMWE1ZGJlMjg0NzRiODg1ZiIsInNlbGVjdGVkIjoiOTBjNTFkM2JjNjQwODNlZGJhZTczMTIyNjg4ZTk4MjYzNDcyYTM3NWI1MDE5NjgzMWE1ZGJlMjg0NzRiODg1ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZ1bmN0aW9uQnVnU2VjdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkZTE5OWRjZjhmMjE1YTY1NGE5OTM4NjFkZDViMDNiN2ZiOWFiOTAyZmYxMWUyZDRhMzkwZjY3N2Q5MjYzNWE0Iiwic2VsZWN0ZWQiOiJkZTE5OWRjZjhmMjE1YTY1NGE5OTM4NjFkZDViMDNiN2ZiOWFiOTAyZmYxMWUyZDRhMzkwZjY3N2Q5MjYzNWE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlRnVuY3Rpb25CdWdTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZ1bmN0aW9uQnVnU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUZ1bmN0aW9uQnVnU2VjdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImUzZDNlM2IxMDk0YjkxMWY1NTU1MTQ3YTg2YjA5YTlkMmZkNzgzYTE2NjNhMjVmZWNlN2FmZjM4M2FjNzBjMjIiLCJzZWxlY3RlZCI6ImUzZDNlM2IxMDk0YjkxMWY1NTU1MTQ3YTg2YjA5YTlkMmZkNzgzYTE2NjNhMjVmZWNlN2FmZjM4M2FjNzBjMjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVGdW5jdGlvbkJ1Z1NlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
