---
fileName: "[dashboardCache.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/config/dashboardCache.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentationVaultCache](src/fileSync/markdown/documentationVaultCache.md)"
---
# getDashboardCacheRefreshMs
---
<!-- id:functionDescription -->
Converts a dashboard cache refresh interval from seconds to milliseconds.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a54372d98495e76d6b6f7da4e5b1c8191851d96c341dce85a9ef356f7590fcc9 -->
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
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The dashboard cache refresh interval in seconds.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: number
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The dashboard cache refresh interval in milliseconds.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9cf73c587f9f79cf9fa8e8f2c54543ea573af68b5db0d54dfe4e9c9e02a3dfa6 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getDashboardCacheRefreshMs(value);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:f8cac2b51140cbff651c5d6512c5501f2b2e97420a9dce10dc0f95d82fbaa903 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Number.isSafeInteger`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a22cb13b501e75c1ef550e3edce4aed5089b008388c19bed64fc1a9a91b804b8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Dashboard cache refresh interval must be a positive whole number of seconds within the supported range.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:5a26fffa98f9bd49e50281129947cd4aafd5b35d5819cde2d55be7416efaa95c -->

### Environment

<!-- id:function-environment -->
Node.js
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1fc0c785332e80fb931c7a11323f27abb47a0a7f8bbdf23ffca3cac46497b21c -->



---
<br>
<br>


# getDashboardMDCacheBytes
---
<!-- id:functionDescription -->
Converts a dashboard Markdown cache limit from MiB to bytes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5e919848959821613c2bea0b59f37505d34f61e32054bc6f32199760037c9e7a -->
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
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;">The dashboard Markdown cache limit in MiB.</td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: number
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The dashboard Markdown cache limit in bytes.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6780b4c05d2ff53d430e23aa4562859a209adec1c23ca26f7019425276e88c92 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getDashboardMDCacheBytes(value);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:50a3030ffa7ec315ee2ac1d01adb99a299da86b2c59f2e632568737a838bf217 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Number.isSafeInteger`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a22cb13b501e75c1ef550e3edce4aed5089b008388c19bed64fc1a9a91b804b8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Dashboard Markdown cache limit must be a non-negative whole number of MiB within the supported range.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:15998dcb613dbfcf9ab6f1111a606c7bb2a0c98d825ed7da44fe170d519ca877 -->

### Environment

<!-- id:function-environment -->
Node.js
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1fc0c785332e80fb931c7a11323f27abb47a0a7f8bbdf23ffca3cac46497b21c -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImM5NTY4MTc3MzMzYmNjN2YwNjhiODg0NzhjYWVlN2U5NWYxZjgzMzI0YTdlZGQ4OTgyN2Y3NmUwMWMxZTE5ZDkiLCJzZWxlY3RlZCI6ImM5NTY4MTc3MzMzYmNjN2YwNjhiODg0NzhjYWVlN2U5NWYxZjgzMzI0YTdlZGQ4OTgyN2Y3NmUwMWMxZTE5ZDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhNTQzNzJkOTg0OTVlNzZkNmI2ZjdkYTRlNWIxYzgxOTE4NTFkOTZjMzQxZGNlODVhOWVmMzU2Zjc1OTBmY2M5Iiwic2VsZWN0ZWQiOiJhNTQzNzJkOTg0OTVlNzZkNmI2ZjdkYTRlNWIxYzgxOTE4NTFkOTZjMzQxZGNlODVhOWVmMzU2Zjc1OTBmY2M5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkQ2FjaGVSZWZyZXNoTXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkQ2FjaGVSZWZyZXNoTXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYmRmOTRjMDcwY2E5Zjk5N2Y5YjJjNGQwZjkyOTlkNWRiMzc2MWRiZDNlMmZlYWI5OGE0NzNhZTIxZThlYmI1Iiwic2VsZWN0ZWQiOiJiYmRmOTRjMDcwY2E5Zjk5N2Y5YjJjNGQwZjkyOTlkNWRiMzc2MWRiZDNlMmZlYWI5OGE0NzNhZTIxZThlYmI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkQ2FjaGVSZWZyZXNoTXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI5ZjNlOTIyZDE2NzQ3MjQ5M2YyMzgzMTBhOGZmMGQxYWY4YmJiZDg0ZjMwYmFlNTc5OGFmM2Y1OGNjYTcwY2EzIiwic2VsZWN0ZWQiOiI5ZjNlOTIyZDE2NzQ3MjQ5M2YyMzgzMTBhOGZmMGQxYWY4YmJiZDg0ZjMwYmFlNTc5OGFmM2Y1OGNjYTcwY2EzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkQ2FjaGVSZWZyZXNoTXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5Y2Y3M2M1ODdmOWY3OWNmOWZhOGU4ZjJjNTQ1NDNlYTU3M2FmNjhiNWRiMGQ1NGRmZTRlOWM5ZTAyYTNkZmE2Iiwic2VsZWN0ZWQiOiI5Y2Y3M2M1ODdmOWY3OWNmOWZhOGU4ZjJjNTQ1NDNlYTU3M2FmNjhiNWRiMGQ1NGRmZTRlOWM5ZTAyYTNkZmE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkQ2FjaGVSZWZyZXNoTXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmOGNhYzJiNTExNDBjYmZmNjUxYzVkNjUxMmM1NTAxZjJiMmU5NzQyMGE5ZGNlMTBkYzBmOTVkODJmYmFhOTAzIiwic2VsZWN0ZWQiOiJmOGNhYzJiNTExNDBjYmZmNjUxYzVkNjUxMmM1NTAxZjJiMmU5NzQyMGE5ZGNlMTBkYzBmOTVkODJmYmFhOTAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkQ2FjaGVSZWZyZXNoTXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTIyY2IxM2I1MDFlNzVjMWVmNTUwZTNlZGNlNGFlZDUwODliMDA4Mzg4YzE5YmVkNjRmYzFhOWE5MWI4MDRiOCIsInNlbGVjdGVkIjoiYTIyY2IxM2I1MDFlNzVjMWVmNTUwZTNlZGNlNGFlZDUwODliMDA4Mzg4YzE5YmVkNjRmYzFhOWE5MWI4MDRiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZENhY2hlUmVmcmVzaE1zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZENhY2hlUmVmcmVzaE1zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNWEyNmZmZmE5OGY5YmQ0OWU1MDI4MTEyOTk0N2NkNGFhZmQ1YjM1ZDU4MTljZGUyZDU1YmU3NDE2ZWZhYTk1YyIsInNlbGVjdGVkIjoiNWEyNmZmZmE5OGY5YmQ0OWU1MDI4MTEyOTk0N2NkNGFhZmQ1YjM1ZDU4MTljZGUyZDU1YmU3NDE2ZWZhYTk1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZENhY2hlUmVmcmVzaE1zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRDYWNoZVJlZnJlc2hNc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsInNlbGVjdGVkIjoiMWZjMGM3ODUzMzJlODBmYjkzMWM3YTExMzIzZjI3YWJiNDdhMGE3ZjhiYmRmMjNmZmNhM2NhYzQ2NDk3YjIxYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZENhY2hlUmVmcmVzaE1zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZE1EQ2FjaGVCeXRlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVjNjBmNzc0NjE0OWI5MjI4YjAxM2JjOTFlYzBhYTNlYzJkOTQyMDA3NzU3N2JhMTFmZjA1OTdlNGYxMmU1MDYiLCJzZWxlY3RlZCI6IjVjNjBmNzc0NjE0OWI5MjI4YjAxM2JjOTFlYzBhYTNlYzJkOTQyMDA3NzU3N2JhMTFmZjA1OTdlNGYxMmU1MDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRNRENhY2hlQnl0ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWU5MTk4NDg5NTk4MjE2MTNjMmJlYTBiNTlmMzc1MDVkMzRmNjFlMzIwNTRiYzZmMzIxOTk3NjAwMzdjOWU3YSIsInNlbGVjdGVkIjoiNWU5MTk4NDg5NTk4MjE2MTNjMmJlYTBiNTlmMzc1MDVkMzRmNjFlMzIwNTRiYzZmMzIxOTk3NjAwMzdjOWU3YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZE1EQ2FjaGVCeXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZE1EQ2FjaGVCeXRlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjMzM2E5ZGQzNzBiZTU4NDdkZDJiNzNmMjc0ZDI2N2RiNjQ3M2Q5Y2UwMjEwNDUzMjEwMTc5YTcwMzhjNGJkMjAiLCJzZWxlY3RlZCI6IjMzM2E5ZGQzNzBiZTU4NDdkZDJiNzNmMjc0ZDI2N2RiNjQ3M2Q5Y2UwMjEwNDUzMjEwMTc5YTcwMzhjNGJkMjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRNRENhY2hlQnl0ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRNRENhY2hlQnl0ZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsInNlbGVjdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZE1EQ2FjaGVCeXRlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZE1EQ2FjaGVCeXRlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2NzgwYjRjMDVkMmZmNTNkNDMwZTIzYWE0NTYyODU5YTIwOWFkZWMxYzIzY2EyNmY3MDE5NDI1Mjc2ZTg4YzkyIiwic2VsZWN0ZWQiOiI2NzgwYjRjMDVkMmZmNTNkNDMwZTIzYWE0NTYyODU5YTIwOWFkZWMxYzIzY2EyNmY3MDE5NDI1Mjc2ZTg4YzkyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjUwYTMwMzBmZmE3ZWMzMTVlZTJhYzFkMDFhZGI5OWEyOTlkYTg2YjJjNTlmMmU2MzI1Njg3MzdhODM4YmYyMTciLCJzZWxlY3RlZCI6IjUwYTMwMzBmZmE3ZWMzMTVlZTJhYzFkMDFhZGI5OWEyOTlkYTg2YjJjNTlmMmU2MzI1Njg3MzdhODM4YmYyMTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRNRENhY2hlQnl0ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRNRENhY2hlQnl0ZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImEyMmNiMTNiNTAxZTc1YzFlZjU1MGUzZWRjZTRhZWQ1MDg5YjAwODM4OGMxOWJlZDY0ZmMxYTlhOTFiODA0YjgiLCJzZWxlY3RlZCI6ImEyMmNiMTNiNTAxZTc1YzFlZjU1MGUzZWRjZTRhZWQ1MDg5YjAwODM4OGMxOWJlZDY0ZmMxYTlhOTFiODA0YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREYXNoYm9hcmRNRENhY2hlQnl0ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMTU5OThkY2I2MTNkYmZjZjlhYjZmMTExMWE2MDZjN2JiMmEwYzk4ZDgyNWVkN2RhNDRmZTE3MGQ1MTljYTg3NyIsInNlbGVjdGVkIjoiMTU5OThkY2I2MTNkYmZjZjlhYjZmMTExMWE2MDZjN2JiMmEwYzk4ZDgyNWVkN2RhNDRmZTE3MGQ1MTljYTg3NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERhc2hib2FyZE1EQ2FjaGVCeXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxZmMwYzc4NTMzMmU4MGZiOTMxYzdhMTEzMjNmMjdhYmI0N2EwYTdmOGJiZGYyM2ZmY2EzY2FjNDY0OTdiMjFjIiwic2VsZWN0ZWQiOiIxZmMwYzc4NTMzMmU4MGZiOTMxYzdhMTEzMjNmMjdhYmI0N2EwYTdmOGJiZGYyM2ZmY2EzY2FjNDY0OTdiMjFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGFzaGJvYXJkTURDYWNoZUJ5dGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI0ODRiNDJlMWI1OTNjNjAyY2E1MDI4NDI4Y2MwYTIzZTUwZTI4NjhkNTdlNzEwN2NiYTZhN2Q0Y2IxZmJkNjIwIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmVuZGVyaW5nIGFuZCBpbnRlcmFjdGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjllMzQwMjhmYmFiOTZmYjM3MmY0YmMzMGQxMTQxOTVkMTlhMmQzMzNhZjU3MGUzNmUwNzJmNmZkYWU4NjgyZTgiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUmVuZGVyaW5nIHJlbWFpbnMgcHVyZSBhbmQgZWZmZWN0cyBjbGVhbiB1cCB0aGVpciB3b3JrIHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gSG9va3MgZm9sbG93IHRoZSBSdWxlcyBvZiBIb29rcyB3aGVyZSB1c2VkLiIsIi0gWyBdIEJyb3dzZXItb25seSBBUElzIGFyZSBhY2Nlc3NlZCBvbmx5IGluIGEgY29tcGF0aWJsZSBydW50aW1lLiIsIi0gWyBdIEludGVyYWN0aXZlIGNvbnRlbnQgaGFzIGFwcHJvcHJpYXRlIHNlbWFudGljcywgYWNjZXNzaWJsZSBuYW1lcywgYW5kIGtleWJvYXJkIGJlaGF2aW9yLiIsIi0gWyBdIFRlc3RzIGNvdmVyIHVzZXItdmlzaWJsZSBiZWhhdmlvciBhbmQgbGlmZWN5Y2xlIGNoYW5nZXMgd2hlcmUgcmVsZXZhbnQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJldmlldyBhbmQgY29tcGxldGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImYzZDgwODFlMWQ0ODliNmRlNWUzODdmNzc5Y2Q1MDExYTMxNDljYzUxY2EyM2MwZmJmYWFmZjYwYTI5MjMyMGQiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gU29sdmVzIGEgY2xlYXJseSBkZWZpbmVkIHVzZXIgb3IgcHJvZHVjdCBuZWVkLiIsIi0gWyBdIEhhcyBhIGZvY3VzZWQgcmVzcG9uc2liaWxpdHk7IHVucmVsYXRlZCBiZWhhdmlvciBsaXZlcyBlbHNld2hlcmUuIiwiLSBbIF0gQVBJIGlzIHVuZGVyc3RhbmRhYmxlIGFuZCBhcHByb3ByaWF0ZWx5IHNtYWxsLiIsIi0gWyBdIE5hbWVzIGRlc2NyaWJlIGludGVudCwgYW5kIHJlcXVpcmVkLCBvcHRpb25hbCwgYW5kIG11dHVhbGx5IGV4Y2x1c2l2ZSBpbnB1dHMgYXJlIGNsZWFyLiIsIi0gWyBdIFRoZSBwdWJsaWMgQVBJIGF2b2lkcyBleHBvc2luZyBpbnRlcm5hbCBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIERlZmF1bHRzIGFyZSBpbnRlbnRpb25hbCBhbmQgZG9jdW1lbnRlZC4iLCItIFsgXSBQdWJsaWMgdHlwZXMgYXJlIGV4cG9ydGVkIHdoZXJlIGNvbnN1bWVycyBuZWVkIHRoZW0uIiwiLSBbIF0gVHlwZXMgcmVqZWN0IGludmFsaWQgY29tYmluYXRpb25zIHdoZXJlIHByYWN0aWNhbC4iLCItIFsgXSBObyB1bm5lY2Vzc2FyeSBgYW55YDsgZXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgdGhlIGJvdW5kYXJ5LiIsIi0gWyBdIEF2b2lkcyB1bm5lY2Vzc2FyeSBkZXBlbmRlbmNpZXMgYW5kIGFic3RyYWN0aW9ucy4iLCItIFsgXSBObyBhdm9pZGFibGUgZHVwbGljYXRpb24gb3Igb3ZlcmVuZ2luZWVyaW5nLiIsIi0gWyBdIERvZXMgbm90IHNpbGVudGx5IHN3YWxsb3cgZXJyb3JzIHRoYXQgbmVlZCB0byBiZSBoYW5kbGVkLiIsIi0gWyBdIEludmFsaWQsIG1pc3NpbmcsIGRlbGF5ZWQsIG9yIHVuYXZhaWxhYmxlIGlucHV0cyBhbmQgcmVjb3ZlcmFibGUgZmFpbHVyZXMgaGF2ZSBkZWZpbmVkIG91dGNvbWVzLCBpbmNsdWRpbmcgdW5hdmFpbGFibGUgcGVybWlzc2lvbnMgb3IgbmV0d29yayBhY2Nlc3Mgd2hlcmUgcmVsZXZhbnQuIiwiLSBbIF0gUmVwZWF0ZWQgYWN0aW9ucyBhbmQgY29uY3VycmVudCB3b3JrIGFyZSBoYW5kbGVkIHNhZmVseSB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIExvZ3MgdXNlZnVsIGRpYWdub3N0aWMgaW5mb3JtYXRpb24gd2l0aG91dCBsZWFraW5nIHNlbnNpdGl2ZSBkYXRhLiIsIi0gWyBdIENsZWFucyB1cCBzdWJzY3JpcHRpb25zLCB0aW1lcnMsIGxpc3RlbmVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gU3RhbGUgYXN5bmNocm9ub3VzIHJlc3VsdHMgY2Fubm90IHVwZGF0ZSBpbnZhbGlkIG9yIHVubW91bnRlZCBzdGF0ZS4iLCItIFsgXSBBbnkgb3B0aW1pemF0aW9uIGlzIGJhc2VkIG9uIGV2aWRlbmNlLCBub3QgYXNzdW1wdGlvbi4iLCItIFsgXSBQZXJmb3JtYW5jZSBpcyBhY2NlcHRhYmxlIGZvciB0aGUgaW50ZW5kZWQgdXNlLiIsIi0gWyBdIFRlc3RzIGNvdmVyIGltcG9ydGFudCBiZWhhdmlvciwgaW5jbHVkaW5nIHJlcGVhdGVkIGFjdGlvbnMgd2hlcmUgcmVsZXZhbnQsIG5vdCBqdXN0IGltcGxlbWVudGF0aW9uLiIsIi0gWyBdIE1vY2tzIGV4dGVybmFsIGRlcGVuZGVuY2llcyBhdCBhIGNsZWFyIGJvdW5kYXJ5LiIsIi0gWyBdIFVzZXMgdXNlci1mYWNpbmcgcXVlcmllcyB3aGVyZSBwb3NzaWJsZS4iLCItIFsgXSBBdm9pZHMgdGVzdGluZyBpbnRlcm5hbCBzdGF0ZSBvciBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIE5hbWluZyBhbmQgZmlsZSBvcmdhbml6YXRpb24gZm9sbG93IHByb2plY3QgY29udmVudGlvbnMuIiwiLSBbIF0gTm8gZGVhZCBjb2RlLCBkZWJ1ZyBsb2dnaW5nLCBvciB1bnJlbGF0ZWQgY2hhbmdlcy4iLCItIFsgXSBJbXBsZW1lbnRhdGlvbiBpcyBjb21wbGV0ZSBhbmQgcmV2aWV3ZWQuIiwiLSBbIF0gVHlwZSBjaGVja2luZywgbGludGluZywgYW5kIHJlbGV2YW50IHRlc3RzIHBhc3MuIiwiLSBbIF0gRG9jdW1lbnRhdGlvbiBpcyBjdXJyZW50LiIsIi0gWyBdIFJlcXVpcmVtZW50cywgcmVsZXZhbnQgc3RhdGVzLCBjYWxsYmFja3MsIGFuZCBlZGdlIGNhc2VzIGFyZSBkb2N1bWVudGVkIHdpdGggZXhhbXBsZXMgd2hlcmUgdXNlZnVsLiIsIi0gWyBdIERvY3VtZW50cyByZXF1aXJlZCBzZXR1cCwgZGVwZW5kZW5jaWVzLCBhbmQgcGxhdGZvcm0gbGltaXRhdGlvbnMuIiwiLSBbIF0gSW5jbHVkZXMgbWlncmF0aW9uIG5vdGVzIGlmIHRoZSBBUEkgY2hhbmdlcy4iLCItIFsgXSBDaGFuZ2VzIGFyZSBjb21wYXRpYmxlIHdpdGggdGhlIHByb2plY3TigJlzIHJlbGVhc2UgcHJvY2Vzcy4iXX1dfQ -->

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
- [ ] Implementation and documentation are reviewed.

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
