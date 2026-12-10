---
fileName: "[tables.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/blocks/tables.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# createLeftCell
---
<!-- id:functionDescription -->
Creates a table cell using the configured left-aligned style.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d7f2e227052bda7668903c480d3a298c43569a3770a1be1eed1da770ad5f7a20 -->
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
<!-- id:propsTable.id -->
<tr>
<!-- id:propsTable.id.name -->
<td style="vertical-align: middle;"><code>id</code></td>
<!-- /id:propsTable.id.name -->
<!-- id:propsTable.id.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.id.type -->
<!-- id:propsTable.id.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.id.req -->
<!-- id:propsTable.id.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.id.default -->
<!-- id:propsTable.id.desciption -->
<td style="vertical-align: middle;">The cell identifier.</td>
<!-- /id:propsTable.id.desciption -->
</tr>
<!-- /id:propsTable.id -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The cell content.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: TableCell
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The table cell.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:138b4023309a05faaa7010ac20c8524c1a2e66a3cbe3df51dcd5a0d48e853b5d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// id: string (required) - The cell identifier.
// value: string (required) - The cell content.
const result = createLeftCell(id, value);
// result: TableCell
```
<!-- /id:example -->
<!-- odm:example-hash:29b17bc6393ef7dfc867e23392847691ad047bf5ab243d8cd67c130154350564 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:259ec3133ef16d05f8058a8a8ea7f9ab890792750dbf13e6de1ada7d3a38d5b1 -->


---
<br>
<br>


# createCenteredCell
---
<!-- id:functionDescription -->
Creates a table cell using the configured centered style.
<!-- /id:functionDescription -->
<!-- odm:description-hash:0a89e6b9dee4580d2e394b602c57c9b52e81c9e24b8a10a4672d01001dfa5995 -->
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
<!-- id:propsTable.id -->
<tr>
<!-- id:propsTable.id.name -->
<td style="vertical-align: middle;"><code>id</code></td>
<!-- /id:propsTable.id.name -->
<!-- id:propsTable.id.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.id.type -->
<!-- id:propsTable.id.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.id.req -->
<!-- id:propsTable.id.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.id.default -->
<!-- id:propsTable.id.desciption -->
<td style="vertical-align: middle;">The cell identifier.</td>
<!-- /id:propsTable.id.desciption -->
</tr>
<!-- /id:propsTable.id -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The cell content.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: TableCell
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The table cell.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:138b4023309a05faaa7010ac20c8524c1a2e66a3cbe3df51dcd5a0d48e853b5d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// id: string (required) - The cell identifier.
// value: string (required) - The cell content.
const result = createCenteredCell(id, value);
// result: TableCell
```
<!-- /id:example -->
<!-- odm:example-hash:4116d014860141b9e1168864fad4e8bf6e3f1012861bf6b00b803de4fb9daced -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:259ec3133ef16d05f8058a8a8ea7f9ab890792750dbf13e6de1ada7d3a38d5b1 -->


---
<br>
<br>


# mdTable
---
<!-- id:functionDescription -->
Renders a table as marked HTML rows and cells.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d271b8cf4529d3f23ee3a925a4b37accc4fcb77d27dd7104b7e976619bd8a9a0 -->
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
<!-- id:propsTable.table -->
<tr>
<!-- id:propsTable.table.name -->
<td style="vertical-align: middle;"><code>table</code></td>
<!-- /id:propsTable.table.name -->
<!-- id:propsTable.table.type -->
<td style="vertical-align: middle; text-align: center;"><code>Table</code></td>
<!-- /id:propsTable.table.type -->
<!-- id:propsTable.table.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.table.req -->
<!-- id:propsTable.table.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.table.default -->
<!-- id:propsTable.table.desciption -->
<td style="vertical-align: middle;">The table to render.</td>
<!-- /id:propsTable.table.desciption -->
</tr>
<!-- /id:propsTable.table -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The marked HTML table.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0b9ddd57885423063343d31a0b2ce161c5295cc2844ac5da307adbac3e50a1c2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// table: Table (required) - The table to render.
const result = mdTable(table);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:14de82e33e83df71b1bfc8fb9361b7ff009f4b7d8f2a9e46ebc0bbd31c695f4c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `mdIDMarker`, `table.content.map((row) => mdTableRow(table.id, row)).join`, `table.content.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fead32efbfb29c6c48e1bf3fed169d5aa06bd308459f624625bdea7794b21e88 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `..`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:74353a23927130c274a26d06edc07e639d3745e3d2df0bb3e39460579389083f -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImE4ZDAwYjYxNWVmNTBkOTk4NGIxZjJiOWUwMjZiNWM5NTBlNDk3MGNjMjI3ODQyMGExZTViODU4YzUxYmYxMDgiLCJzZWxlY3RlZCI6ImE4ZDAwYjYxNWVmNTBkOTk4NGIxZjJiOWUwMjZiNWM5NTBlNDk3MGNjMjI3ODQyMGExZTViODU4YzUxYmYxMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkN2YyZTIyNzA1MmJkYTc2Njg5MDNjNDgwZDNhMjk4YzQzNTY5YTM3NzBhMWJlMWVlZDFkYTc3MGFkNWY3YTIwIiwic2VsZWN0ZWQiOiJkN2YyZTIyNzA1MmJkYTc2Njg5MDNjNDgwZDNhMjk4YzQzNTY5YTM3NzBhMWJlMWVlZDFkYTc3MGFkNWY3YTIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTGVmdENlbGxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTGVmdENlbGxcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ODM2YTU3MzE2N2ZiZmI1YWZiMTUyZTM4YzQyZjM2NDRhMzRjM2FkOTNmOWQ1NmVkZTBmMTIwNzQ2NDEzY2JmIiwic2VsZWN0ZWQiOiI4ODM2YTU3MzE2N2ZiZmI1YWZiMTUyZTM4YzQyZjM2NDRhMzRjM2FkOTNmOWQ1NmVkZTBmMTIwNzQ2NDEzY2JmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTGVmdENlbGxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYTZmMGJkMDIxYmRmMjk5MDE5ZDg0NGE5NTFhMzg0OTVkNzk2ZWZjYjEwZTg5YjNiZDY4ZmNkMGEzNTc1MWYzIiwic2VsZWN0ZWQiOiIxYTZmMGJkMDIxYmRmMjk5MDE5ZDg0NGE5NTFhMzg0OTVkNzk2ZWZjYjEwZTg5YjNiZDY4ZmNkMGEzNTc1MWYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTGVmdENlbGxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMzhiNDAyMzMwOWEwNWZhYWE3MDEwYWMyMGM4NTI0YzFhMmU2NmEzY2JlM2RmNTFkY2Q1YTBkNDhlODUzYjVkIiwic2VsZWN0ZWQiOiIxMzhiNDAyMzMwOWEwNWZhYWE3MDEwYWMyMGM4NTI0YzFhMmU2NmEzY2JlM2RmNTFkY2Q1YTBkNDhlODUzYjVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTGVmdENlbGxcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyOWIxN2JjNjM5M2VmN2RmYzg2N2UyMzM5Mjg0NzY5MWFkMDQ3YmY1YWIyNDNkOGNkNjdjMTMwMTU0MzUwNTY0Iiwic2VsZWN0ZWQiOiIyOWIxN2JjNjM5M2VmN2RmYzg2N2UyMzM5Mjg0NzY5MWFkMDQ3YmY1YWIyNDNkOGNkNjdjMTMwMTU0MzUwNTY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTGVmdENlbGxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUxlZnRDZWxsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUxlZnRDZWxsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUxlZnRDZWxsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVMZWZ0Q2VsbFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjU5ZWMzMTMzZWYxNmQwNWY4MDU4YThhOGVhN2Y5YWI4OTA3OTI3NTBkYmYxM2U2ZGUxYWRhN2QzYTM4ZDViMSIsInNlbGVjdGVkIjoiMjU5ZWMzMTMzZWYxNmQwNWY4MDU4YThhOGVhN2Y5YWI4OTA3OTI3NTBkYmYxM2U2ZGUxYWRhN2QzYTM4ZDViMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUxlZnRDZWxsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUNlbnRlcmVkQ2VsbFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImY2OTJmMjUzMTAwZWI2YTI3NzMzNTNhNjVmNDUyZmQ2NDVmYzZhZTg4Y2IyMDEwZGJlZTU2NjNlMGI1MTViNjkiLCJzZWxlY3RlZCI6ImY2OTJmMjUzMTAwZWI2YTI3NzMzNTNhNjVmNDUyZmQ2NDVmYzZhZTg4Y2IyMDEwZGJlZTU2NjNlMGI1MTViNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVDZW50ZXJlZENlbGxcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMGE4OWU2YjlkZWU0NTgwZDJlMzk0YjYwMmM1N2M5YjUyZTgxYzllMjRiOGExMGE0NjcyZDAxMDAxZGZhNTk5NSIsInNlbGVjdGVkIjoiMGE4OWU2YjlkZWU0NTgwZDJlMzk0YjYwMmM1N2M5YjUyZTgxYzllMjRiOGExMGE0NjcyZDAxMDAxZGZhNTk5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUNlbnRlcmVkQ2VsbFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUNlbnRlcmVkQ2VsbFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg4MzZhNTczMTY3ZmJmYjVhZmIxNTJlMzhjNDJmMzY0NGEzNGMzYWQ5M2Y5ZDU2ZWRlMGYxMjA3NDY0MTNjYmYiLCJzZWxlY3RlZCI6Ijg4MzZhNTczMTY3ZmJmYjVhZmIxNTJlMzhjNDJmMzY0NGEzNGMzYWQ5M2Y5ZDU2ZWRlMGYxMjA3NDY0MTNjYmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVDZW50ZXJlZENlbGxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVDZW50ZXJlZENlbGxcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMWE2ZjBiZDAyMWJkZjI5OTAxOWQ4NDRhOTUxYTM4NDk1ZDc5NmVmY2IxMGU4OWIzYmQ2OGZjZDBhMzU3NTFmMyIsInNlbGVjdGVkIjoiMWE2ZjBiZDAyMWJkZjI5OTAxOWQ4NDRhOTUxYTM4NDk1ZDc5NmVmY2IxMGU4OWIzYmQ2OGZjZDBhMzU3NTFmMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUNlbnRlcmVkQ2VsbFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUNlbnRlcmVkQ2VsbFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMzhiNDAyMzMwOWEwNWZhYWE3MDEwYWMyMGM4NTI0YzFhMmU2NmEzY2JlM2RmNTFkY2Q1YTBkNDhlODUzYjVkIiwic2VsZWN0ZWQiOiIxMzhiNDAyMzMwOWEwNWZhYWE3MDEwYWMyMGM4NTI0YzFhMmU2NmEzY2JlM2RmNTFkY2Q1YTBkNDhlODUzYjVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQxMTZkMDE0ODYwMTQxYjllMTE2ODg2NGZhZDRlOGJmNmUzZjEwMTI4NjFiZjZiMDBiODAzZGU0ZmI5ZGFjZWQiLCJzZWxlY3RlZCI6IjQxMTZkMDE0ODYwMTQxYjllMTE2ODg2NGZhZDRlOGJmNmUzZjEwMTI4NjFiZjZiMDBiODAzZGU0ZmI5ZGFjZWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVDZW50ZXJlZENlbGxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVDZW50ZXJlZENlbGxcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVDZW50ZXJlZENlbGxcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZUNlbnRlcmVkQ2VsbFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyNTllYzMxMzNlZjE2ZDA1ZjgwNThhOGE4ZWE3ZjlhYjg5MDc5Mjc1MGRiZjEzZTZkZTFhZGE3ZDNhMzhkNWIxIiwic2VsZWN0ZWQiOiIyNTllYzMxMzNlZjE2ZDA1ZjgwNThhOGE4ZWE3ZjlhYjg5MDc5Mjc1MGRiZjEzZTZkZTFhZGE3ZDNhMzhkNWIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlQ2VudGVyZWRDZWxsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kVGFibGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzYTcxZDM5YzIwOGJjOWJmMDYwNzNmYTc0ZTUxMzY0MWIxMWE1OWIzZjNjM2IyMTg3YjM5ZDY5YTBmMzE5NGYzIiwic2VsZWN0ZWQiOiIzYTcxZDM5YzIwOGJjOWJmMDYwNzNmYTc0ZTUxMzY0MWIxMWE1OWIzZjNjM2IyMTg3YjM5ZDY5YTBmMzE5NGYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkMjcxYjhjZjQ1MjlkM2YyM2VlM2E5MjVhNGIzN2FjY2M0ZmNiNzdkMjdkZDcxMDRiN2U5NzY2MTliZDhhOWEwIiwic2VsZWN0ZWQiOiJkMjcxYjhjZjQ1MjlkM2YyM2VlM2E5MjVhNGIzN2FjY2M0ZmNiNzdkMjdkZDcxMDRiN2U5NzY2MTliZDhhOWEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kVGFibGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kVGFibGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFRhYmxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjZkNzNjNzgzOTViNDk2N2VhNGNjMDkwM2EzNjIyZDE4YjE4Zjc1NjVhZTQ1NGYxODRjYmZjNWYyNmQ1MzA1YTEiLCJzZWxlY3RlZCI6IjZkNzNjNzgzOTViNDk2N2VhNGNjMDkwM2EzNjIyZDE4YjE4Zjc1NjVhZTQ1NGYxODRjYmZjNWYyNmQ1MzA1YTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFRhYmxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kVGFibGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5ZGRkNTc4ODU0MjMwNjMzNDNkMzFhMGIyY2UxNjFjNTI5NWNjMjg0NGFjNWRhMzA3YWRiYWMzZTUwYTFjMiIsInNlbGVjdGVkIjoiMGI5ZGRkNTc4ODU0MjMwNjMzNDNkMzFhMGIyY2UxNjFjNTI5NWNjMjg0NGFjNWRhMzA3YWRiYWMzZTUwYTFjMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFRhYmxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjE0ZGU4MmUzM2U4M2RmNzFiMWJmYzhmYjkzNjFiN2ZmMDA5ZjRiN2Q4ZjJhOWU0NmViYzBiYmQzMWM2OTVmNGMiLCJzZWxlY3RlZCI6IjE0ZGU4MmUzM2U4M2RmNzFiMWJmYzhmYjkzNjFiN2ZmMDA5ZjRiN2Q4ZjJhOWU0NmViYzBiYmQzMWM2OTVmNGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFRhYmxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmVhZDMyZWZiZmIyOWM2YzQ4ZTFiZjNmZWQxNjlkNWFhMDZiZDMwODQ1OWY2MjQ2MjViZGVhNzc5NGIyMWU4OCIsInNlbGVjdGVkIjoiZmVhZDMyZWZiZmIyOWM2YzQ4ZTFiZjNmZWQxNjlkNWFhMDZiZDMwODQ1OWY2MjQ2MjViZGVhNzc5NGIyMWU4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kVGFibGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFRhYmxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZFRhYmxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI3NDM1M2EyMzkyNzEzMGMyNzRhMjZkMDZlZGMwN2U2MzlkMzc0NWUzZDJkZjBiYjNlMzk0NjA1NzkzODkwODNmIiwic2VsZWN0ZWQiOiI3NDM1M2EyMzkyNzEzMGMyNzRhMjZkMDZlZGMwN2U2MzlkMzc0NWUzZDJkZjBiYjNlMzk0NjA1NzkzODkwODNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRUYWJsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
