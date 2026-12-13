---
fileName: "[ProgressSummaryLayout.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/display/ProgressSummaryLayout.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[CompletionSummary](src/views/components/display/CompletionSummary.md)"
  - "[HealthSummary](src/views/components/display/HealthSummary.md)"
---
# ProgressSummaryLayout
---
<!-- id:functionDescription -->
Renders a progress summary layout with a label, progress bar, value, and optional children and footer.
<!-- /id:functionDescription -->
<!-- odm:description-hash:94d5eee8245af19a37053163328d189720b59fb1b9fa7ff3ffc2bb276e0b5993 -->
## Properties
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
<!-- id:propsTable.label -->
<tr>
<!-- id:propsTable.label.name -->
<td style="vertical-align: middle;"><code>label</code></td>
<!-- /id:propsTable.label.name -->
<!-- id:propsTable.label.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReactNode</code></td>
<!-- /id:propsTable.label.type -->
<!-- id:propsTable.label.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.label.req -->
<!-- id:propsTable.label.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.label.default -->
<!-- id:propsTable.label.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.label.desciption -->
</tr>
<!-- /id:propsTable.label -->
<!-- id:propsTable.progressLabel -->
<tr>
<!-- id:propsTable.progressLabel.name -->
<td style="vertical-align: middle;"><code>progressLabel</code></td>
<!-- /id:propsTable.progressLabel.name -->
<!-- id:propsTable.progressLabel.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.progressLabel.type -->
<!-- id:propsTable.progressLabel.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.progressLabel.req -->
<!-- id:propsTable.progressLabel.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.progressLabel.default -->
<!-- id:propsTable.progressLabel.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.progressLabel.desciption -->
</tr>
<!-- /id:propsTable.progressLabel -->
<!-- id:propsTable.valueLabel -->
<tr>
<!-- id:propsTable.valueLabel.name -->
<td style="vertical-align: middle;"><code>valueLabel</code></td>
<!-- /id:propsTable.valueLabel.name -->
<!-- id:propsTable.valueLabel.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.valueLabel.type -->
<!-- id:propsTable.valueLabel.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.valueLabel.req -->
<!-- id:propsTable.valueLabel.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.valueLabel.default -->
<!-- id:propsTable.valueLabel.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.valueLabel.desciption -->
</tr>
<!-- /id:propsTable.valueLabel -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
<!-- id:propsTable.compact -->
<tr>
<!-- id:propsTable.compact.name -->
<td style="vertical-align: middle;"><code>compact</code></td>
<!-- /id:propsTable.compact.name -->
<!-- id:propsTable.compact.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.compact.type -->
<!-- id:propsTable.compact.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.compact.req -->
<!-- id:propsTable.compact.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.compact.default -->
<!-- id:propsTable.compact.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.compact.desciption -->
</tr>
<!-- /id:propsTable.compact -->
<!-- id:propsTable.busy -->
<tr>
<!-- id:propsTable.busy.name -->
<td style="vertical-align: middle;"><code>busy</code></td>
<!-- /id:propsTable.busy.name -->
<!-- id:propsTable.busy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.busy.type -->
<!-- id:propsTable.busy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.busy.req -->
<!-- id:propsTable.busy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.busy.default -->
<!-- id:propsTable.busy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.busy.desciption -->
</tr>
<!-- /id:propsTable.busy -->
<!-- id:propsTable.tone -->
<tr>
<!-- id:propsTable.tone.name -->
<td style="vertical-align: middle;"><code>tone</code></td>
<!-- /id:propsTable.tone.name -->
<!-- id:propsTable.tone.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.tone.type -->
<!-- id:propsTable.tone.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.tone.req -->
<!-- id:propsTable.tone.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.tone.default -->
<!-- id:propsTable.tone.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.tone.desciption -->
</tr>
<!-- /id:propsTable.tone -->
<!-- id:propsTable.health -->
<tr>
<!-- id:propsTable.health.name -->
<td style="vertical-align: middle;"><code>health</code></td>
<!-- /id:propsTable.health.name -->
<!-- id:propsTable.health.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.health.type -->
<!-- id:propsTable.health.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.health.req -->
<!-- id:propsTable.health.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.health.default -->
<!-- id:propsTable.health.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.health.desciption -->
</tr>
<!-- /id:propsTable.health -->
<!-- id:propsTable.children -->
<tr>
<!-- id:propsTable.children.name -->
<td style="vertical-align: middle;"><code>children</code></td>
<!-- /id:propsTable.children.name -->
<!-- id:propsTable.children.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReactNode</code></td>
<!-- /id:propsTable.children.type -->
<!-- id:propsTable.children.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.children.req -->
<!-- id:propsTable.children.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.children.default -->
<!-- id:propsTable.children.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.children.desciption -->
</tr>
<!-- /id:propsTable.children -->
<!-- id:propsTable.footer -->
<tr>
<!-- id:propsTable.footer.name -->
<td style="vertical-align: middle;"><code>footer</code></td>
<!-- /id:propsTable.footer.name -->
<!-- id:propsTable.footer.type -->
<td style="vertical-align: middle; text-align: center;"><code>ReactNode</code></td>
<!-- /id:propsTable.footer.type -->
<!-- id:propsTable.footer.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.footer.req -->
<!-- id:propsTable.footer.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.footer.default -->
<!-- id:propsTable.footer.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.footer.desciption -->
</tr>
<!-- /id:propsTable.footer -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The rendered progress summary layout component.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:3d16f10cbaf3ecd28d537cb2801023dd5d3f10edb2a814b39081ac5e0fae1da2 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
<ProgressSummaryLayout label={label} progressLabel={progressLabel} valueLabel={valueLabel} value={value} compact={compact} busy={busy} tone={tone} health={health} children={children} footer={footer} />;
```
<!-- /id:example -->
<!-- odm:example-hash:ec47d23c1bca0c3aa36e4fb33c34c409304ca30819f1f28d6afbe3e2b62277b4 -->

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
Needs review. Observed imports: `react`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8de7d01ab1c3223d62b58c9b45c920ab2fe3b2161de0ced5dd0f0ecd9e6d3b67 -->



---
<br>
<br>

<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJQcm9ncmVzc1N1bW1hcnlMYXlvdXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3ODdiMWNmOTM1ZDIzMTBkOWRlODcxMmQ0ODc0ZmRlMWE1NTM4M2ZjYWU5YjFlZGJlMDY0NzUzZDM1MDcxOTc5Iiwic2VsZWN0ZWQiOiI3ODdiMWNmOTM1ZDIzMTBkOWRlODcxMmQ0ODc0ZmRlMWE1NTM4M2ZjYWU5YjFlZGJlMDY0NzUzZDM1MDcxOTc5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvZ3Jlc3NTdW1tYXJ5TGF5b3V0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijk0ZDVlZWU4MjQ1YWYxOWEzNzA1MzE2MzMyOGQxODk3MjBiNTlmYjFiOWZhN2ZmM2ZmYzJiYjI3NmUwYjU5OTMiLCJzZWxlY3RlZCI6Ijk0ZDVlZWU4MjQ1YWYxOWEzNzA1MzE2MzMyOGQxODk3MjBiNTlmYjFiOWZhN2ZmM2ZmYzJiYjI3NmUwYjU5OTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9ncmVzc1N1bW1hcnlMYXlvdXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9ncmVzc1N1bW1hcnlMYXlvdXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZTFjMTAyZTJlMjkyZTU0Zjk1NjU2ZWVkMjZiMmNiN2UyZGYzZmFiZTcwZjBjZWZlYTQ4YTFjYjRkNjQzZjVkIiwic2VsZWN0ZWQiOiJmZTFjMTAyZTJlMjkyZTU0Zjk1NjU2ZWVkMjZiMmNiN2UyZGYzZmFiZTcwZjBjZWZlYTQ4YTFjYjRkNjQzZjVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvZ3Jlc3NTdW1tYXJ5TGF5b3V0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvZ3Jlc3NTdW1tYXJ5TGF5b3V0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9ncmVzc1N1bW1hcnlMYXlvdXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9ncmVzc1N1bW1hcnlMYXlvdXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiM2QxNmYxMGNiYWYzZWNkMjhkNTM3Y2IyODAxMDIzZGQ1ZDNmMTBlZGIyYTgxNGIzOTA4MWFjNWUwZmFlMWRhMiIsInNlbGVjdGVkIjoiM2QxNmYxMGNiYWYzZWNkMjhkNTM3Y2IyODAxMDIzZGQ1ZDNmMTBlZGIyYTgxNGIzOTA4MWFjNWUwZmFlMWRhMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlYzQ3ZDIzYzFiY2EwYzNhYTM2ZTRmYjMzYzM0YzQwOTMwNGNhMzA4MTlmMWYyOGQ2YWZiZTNlMmI2MjI3N2I0Iiwic2VsZWN0ZWQiOiJlYzQ3ZDIzYzFiY2EwYzNhYTM2ZTRmYjMzYzM0YzQwOTMwNGNhMzA4MTlmMWYyOGQ2YWZiZTNlMmI2MjI3N2I0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvZ3Jlc3NTdW1tYXJ5TGF5b3V0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvZ3Jlc3NTdW1tYXJ5TGF5b3V0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvZ3Jlc3NTdW1tYXJ5TGF5b3V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9ncmVzc1N1bW1hcnlMYXlvdXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGRlN2QwMWFiMWMzMjIzZDYyYjU4YzliNDVjOTIwYWIyZmUzYjIxNjFkZTBjZWQ1ZGQwZjBlY2Q5ZTZkM2I2NyIsInNlbGVjdGVkIjoiOGRlN2QwMWFiMWMzMjIzZDYyYjU4YzliNDVjOTIwYWIyZmUzYjIxNjFkZTBjZWQ1ZGQwZjBlY2Q5ZTZkM2I2NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2dyZXNzU3VtbWFyeUxheW91dFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUHJvcHMgYW5kIHN1cHBvcnRlZCBjaGlsZHJlbiBhcmUgdHlwZWQgd2l0aG91dCBsZWFraW5nIGludmFsaWQgYXR0cmlidXRlcyBpbnRvIHRoZSBET00uIiwiLSBbIF0gTmF0aXZlIEhUTUwgc2VtYW50aWNzIGFyZSB1c2VkIGJlZm9yZSBhZGRpbmcgY3VzdG9tIEFSSUEgcm9sZXMuIiwiLSBbIF0gQ29udHJvbGxlZCB2YWx1ZXMgYW5kIGluaXRpYWwvZGVmYXVsdCB2YWx1ZXMgYXJlIG5vdCBtaXhlZCB1bmludGVudGlvbmFsbHkuIiwiLSBbIF0gUmVuZGVyIHJlbWFpbnMgcHVyZTsgZWZmZWN0cyBjbGVhbiB1cCBsaXN0ZW5lcnMsIHRpbWVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIG5vdCBhY2Nlc3NlZCBkdXJpbmcgc2VydmVyIHJlbmRlci4iLCItIFsgXSBJRHMgYW5kIGluaXRpYWwgY29udGVudCByZW1haW4gY29uc2lzdGVudCBhY3Jvc3Mgc2VydmVyIHJlbmRlciBhbmQgaHlkcmF0aW9uLiIsIi0gWyBdIFJhdyBIVE1MIGlzIGF2b2lkZWQgb3Igc2FuaXRpemVkIHRocm91Z2ggYSB0cnVzdGVkLCBkb2N1bWVudGVkIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIEludGVyYWN0aXZlIGVsZW1lbnRzIGhhdmUgbmFtZXMsIGtleWJvYXJkIHN1cHBvcnQsIHZpc2libGUgZm9jdXMsIGFuZCBhcHByb3ByaWF0ZSBzdGF0ZS4iLCItIFsgXSBMaW5rcyBuYXZpZ2F0ZSBhbmQgYnV0dG9ucyBwZXJmb3JtIGFjdGlvbnM7IGZvcm0gYnV0dG9uIHR5cGVzIGFyZSBpbnRlbnRpb25hbC4iLCItIFsgXSBMb2FkaW5nLCBlbXB0eSwgZXJyb3IsIGFuZCBkaXNhYmxlZCBzdGF0ZXMgYXJlIGNoZWNrZWQgb25seSBpZiBpbXBsZW1lbnRlZC4iLCItIFsgXSBab29tLCBuYXJyb3cgdmlld3BvcnRzLCBsb25nIGNvbnRlbnQsIHRoZW1lcywgYW5kIHJlZHVjZWQgbW90aW9uIHJlbWFpbiB1c2FibGUuIiwiLSBbIF0gRXZlbnQvcmVmIGZvcndhcmRpbmcgcHJlc2VydmVzIGNvbnN1bWVyIGJlaGF2aW9yIGFuZCBkb2N1bWVudGVkIGNvbXBvc2l0aW9uLiIsIi0gWyBdIE1lbW9pemF0aW9uIGFuZCBleHBlbnNpdmUgcmVuZGVyaW5nIG9wdGltaXphdGlvbnMgYXJlIGJhc2VkIG9uIGV2aWRlbmNlLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBWZXJpZmljYXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIyOWEzZmI4OGE2OTQxZGUyZGYwNGE5NWIyOThmYTE2MmM1YTZmNjVlOTljYWJkZjgzYWVhZTllZWE2ODM0NTgxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlYWN0IFRlc3RpbmcgTGlicmFyeSB0ZXN0cyBleGVyY2lzZSByZW5kZXJlZCByb2xlcywgY29udGVudCwgYW5kIHVzZXItdmlzaWJsZSBvdXRjb21lcy4iLCItIFsgXSBCcm93c2VyIGNoZWNrcyBjb3ZlciBsYXlvdXQsIGZvY3VzLCBrZXlib2FyZCBpbnB1dCwgYW5kIGh5ZHJhdGlvbiB3aGVyZSByZWxldmFudC4iLCItIFsgXSBFeGFtcGxlcyBzaG93IHN1cHBvcnRlZCB2YXJpYW50cyBhbmQgc3RhdGUgb3duZXJzaGlwLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZW5kZXJpbmcgYW5kIGludGVyYWN0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOWUzNDAyOGZiYWI5NmZiMzcyZjRiYzMwZDExNDE5NWQxOWEyZDMzM2FmNTcwZTM2ZTA3MmY2ZmRhZTg2ODJlOCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBSZW5kZXJpbmcgcmVtYWlucyBwdXJlIGFuZCBlZmZlY3RzIGNsZWFuIHVwIHRoZWlyIHdvcmsgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBIb29rcyBmb2xsb3cgdGhlIFJ1bGVzIG9mIEhvb2tzIHdoZXJlIHVzZWQuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIGFjY2Vzc2VkIG9ubHkgaW4gYSBjb21wYXRpYmxlIHJ1bnRpbWUuIiwiLSBbIF0gSW50ZXJhY3RpdmUgY29udGVudCBoYXMgYXBwcm9wcmlhdGUgc2VtYW50aWNzLCBhY2Nlc3NpYmxlIG5hbWVzLCBhbmQga2V5Ym9hcmQgYmVoYXZpb3IuIiwiLSBbIF0gVGVzdHMgY292ZXIgdXNlci12aXNpYmxlIGJlaGF2aW9yIGFuZCBsaWZlY3ljbGUgY2hhbmdlcyB3aGVyZSByZWxldmFudC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBTb2x2ZXMgYSBjbGVhcmx5IGRlZmluZWQgdXNlciBvciBwcm9kdWN0IG5lZWQuIiwiLSBbIF0gSGFzIGEgZm9jdXNlZCByZXNwb25zaWJpbGl0eTsgdW5yZWxhdGVkIGJlaGF2aW9yIGxpdmVzIGVsc2V3aGVyZS4iLCItIFsgXSBBUEkgaXMgdW5kZXJzdGFuZGFibGUgYW5kIGFwcHJvcHJpYXRlbHkgc21hbGwuIiwiLSBbIF0gTmFtZXMgZGVzY3JpYmUgaW50ZW50LCBhbmQgcmVxdWlyZWQsIG9wdGlvbmFsLCBhbmQgbXV0dWFsbHkgZXhjbHVzaXZlIGlucHV0cyBhcmUgY2xlYXIuIiwiLSBbIF0gVGhlIHB1YmxpYyBBUEkgYXZvaWRzIGV4cG9zaW5nIGludGVybmFsIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gRGVmYXVsdHMgYXJlIGludGVudGlvbmFsIGFuZCBkb2N1bWVudGVkLiIsIi0gWyBdIFB1YmxpYyB0eXBlcyBhcmUgZXhwb3J0ZWQgd2hlcmUgY29uc3VtZXJzIG5lZWQgdGhlbS4iLCItIFsgXSBUeXBlcyByZWplY3QgaW52YWxpZCBjb21iaW5hdGlvbnMgd2hlcmUgcHJhY3RpY2FsLiIsIi0gWyBdIE5vIHVubmVjZXNzYXJ5IGBhbnlgOyBleHRlcm5hbCBkYXRhIGlzIHZhbGlkYXRlZCBhdCB0aGUgYm91bmRhcnkuIiwiLSBbIF0gQXZvaWRzIHVubmVjZXNzYXJ5IGRlcGVuZGVuY2llcyBhbmQgYWJzdHJhY3Rpb25zLiIsIi0gWyBdIE5vIGF2b2lkYWJsZSBkdXBsaWNhdGlvbiBvciBvdmVyZW5naW5lZXJpbmcuIiwiLSBbIF0gRG9lcyBub3Qgc2lsZW50bHkgc3dhbGxvdyBlcnJvcnMgdGhhdCBuZWVkIHRvIGJlIGhhbmRsZWQuIiwiLSBbIF0gSW52YWxpZCwgbWlzc2luZywgZGVsYXllZCwgb3IgdW5hdmFpbGFibGUgaW5wdXRzIGFuZCByZWNvdmVyYWJsZSBmYWlsdXJlcyBoYXZlIGRlZmluZWQgb3V0Y29tZXMsIGluY2x1ZGluZyB1bmF2YWlsYWJsZSBwZXJtaXNzaW9ucyBvciBuZXR3b3JrIGFjY2VzcyB3aGVyZSByZWxldmFudC4iLCItIFsgXSBSZXBlYXRlZCBhY3Rpb25zIGFuZCBjb25jdXJyZW50IHdvcmsgYXJlIGhhbmRsZWQgc2FmZWx5IHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gTG9ncyB1c2VmdWwgZGlhZ25vc3RpYyBpbmZvcm1hdGlvbiB3aXRob3V0IGxlYWtpbmcgc2Vuc2l0aXZlIGRhdGEuIiwiLSBbIF0gQ2xlYW5zIHVwIHN1YnNjcmlwdGlvbnMsIHRpbWVycywgbGlzdGVuZXJzLCBhbmQgYXN5bmMgd29yay4iLCItIFsgXSBTdGFsZSBhc3luY2hyb25vdXMgcmVzdWx0cyBjYW5ub3QgdXBkYXRlIGludmFsaWQgb3IgdW5tb3VudGVkIHN0YXRlLiIsIi0gWyBdIEFueSBvcHRpbWl6YXRpb24gaXMgYmFzZWQgb24gZXZpZGVuY2UsIG5vdCBhc3N1bXB0aW9uLiIsIi0gWyBdIFBlcmZvcm1hbmNlIGlzIGFjY2VwdGFibGUgZm9yIHRoZSBpbnRlbmRlZCB1c2UuIiwiLSBbIF0gVGVzdHMgY292ZXIgaW1wb3J0YW50IGJlaGF2aW9yLCBpbmNsdWRpbmcgcmVwZWF0ZWQgYWN0aW9ucyB3aGVyZSByZWxldmFudCwgbm90IGp1c3QgaW1wbGVtZW50YXRpb24uIiwiLSBbIF0gTW9ja3MgZXh0ZXJuYWwgZGVwZW5kZW5jaWVzIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gVXNlcyB1c2VyLWZhY2luZyBxdWVyaWVzIHdoZXJlIHBvc3NpYmxlLiIsIi0gWyBdIEF2b2lkcyB0ZXN0aW5nIGludGVybmFsIHN0YXRlIG9yIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gTmFtaW5nIGFuZCBmaWxlIG9yZ2FuaXphdGlvbiBmb2xsb3cgcHJvamVjdCBjb252ZW50aW9ucy4iLCItIFsgXSBObyBkZWFkIGNvZGUsIGRlYnVnIGxvZ2dpbmcsIG9yIHVucmVsYXRlZCBjaGFuZ2VzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGlzIGNvbXBsZXRlIGFuZCByZXZpZXdlZC4iLCItIFsgXSBUeXBlIGNoZWNraW5nLCBsaW50aW5nLCBhbmQgcmVsZXZhbnQgdGVzdHMgcGFzcy4iLCItIFsgXSBEb2N1bWVudGF0aW9uIGlzIGN1cnJlbnQuIiwiLSBbIF0gUmVxdWlyZW1lbnRzLCByZWxldmFudCBzdGF0ZXMsIGNhbGxiYWNrcywgYW5kIGVkZ2UgY2FzZXMgYXJlIGRvY3VtZW50ZWQgd2l0aCBleGFtcGxlcyB3aGVyZSB1c2VmdWwuIiwiLSBbIF0gRG9jdW1lbnRzIHJlcXVpcmVkIHNldHVwLCBkZXBlbmRlbmNpZXMsIGFuZCBwbGF0Zm9ybSBsaW1pdGF0aW9ucy4iLCItIFsgXSBJbmNsdWRlcyBtaWdyYXRpb24gbm90ZXMgaWYgdGhlIEFQSSBjaGFuZ2VzLiIsIi0gWyBdIENoYW5nZXMgYXJlIGNvbXBhdGlibGUgd2l0aCB0aGUgcHJvamVjdOKAmXMgcmVsZWFzZSBwcm9jZXNzLiJdfV19 -->

<!-- DOC-BODY -->
## Component contract

---

- **Purpose and markup:** [Semantic HTML, children, and composition rules]
- **Props and events:** [Controlled state, defaults, refs, and event forwarding]
- **Runtime:** [Client-only behavior, server rendering, or both]
- **Interaction:** [Keyboard, pointer, focus, and disabled behavior if interactive]

# To Do

---

## 1. API and rendering

---

- [ ] Props and supported children are typed without leaking invalid attributes into the DOM.
- [ ] Native HTML semantics are used before adding custom ARIA roles.
- [ ] Controlled values and initial/default values are not mixed unintentionally.
- [ ] Render remains pure; effects clean up listeners, timers, and async work.
- [ ] Browser-only APIs are not accessed during server render.
- [ ] IDs and initial content remain consistent across server render and hydration.
- [ ] Raw HTML is avoided or sanitized through a trusted, documented boundary.

## 2. Accessibility and presentation

---

- [ ] Interactive elements have names, keyboard support, visible focus, and appropriate state.
- [ ] Links navigate and buttons perform actions; form button types are intentional.
- [ ] Loading, empty, error, and disabled states are checked only if implemented.
- [ ] Zoom, narrow viewports, long content, themes, and reduced motion remain usable.
- [ ] Event/ref forwarding preserves consumer behavior and documented composition.
- [ ] Memoization and expensive rendering optimizations are based on evidence.

## 3. Verification

---

- [ ] React Testing Library tests exercise rendered roles, content, and user-visible outcomes.
- [ ] Browser checks cover layout, focus, keyboard input, and hydration where relevant.
- [ ] Examples show supported variants and state ownership.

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
