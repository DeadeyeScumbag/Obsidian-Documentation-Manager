---
fileName: "[composedTemplate.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/composedTemplate.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[crud](src/fileSync/markdown/crud.md)"
---
# readComposedTemplate
---
<!-- id:functionDescription -->
Reads a component template and combines it with included framework and universal fragments.
<!-- /id:functionDescription -->
<!-- odm:description-hash:29bd44c06fa521a85df2f4ba8eb8b82acebfe53ad70ae4a8cc0ef2567163f0f3 -->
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
<!-- id:propsTable.templatePath -->
<tr>
<!-- id:propsTable.templatePath.name -->
<td style="vertical-align: middle;"><code>templatePath</code></td>
<!-- /id:propsTable.templatePath.name -->
<!-- id:propsTable.templatePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.templatePath.type -->
<!-- id:propsTable.templatePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.templatePath.req -->
<!-- id:propsTable.templatePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.templatePath.default -->
<!-- id:propsTable.templatePath.desciption -->
<td style="vertical-align: middle;">The component template path.</td>
<!-- /id:propsTable.templatePath.desciption -->
</tr>
<!-- /id:propsTable.templatePath -->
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
<td style="vertical-align: middle;">The template root containing shared fragments.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.frameworks -->
<tr>
<!-- id:propsTable.frameworks.name -->
<td style="vertical-align: middle;"><code>frameworks</code></td>
<!-- /id:propsTable.frameworks.name -->
<!-- id:propsTable.frameworks.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.frameworks.type -->
<!-- id:propsTable.frameworks.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.frameworks.req -->
<!-- id:propsTable.frameworks.default -->
<td style="vertical-align: middle; text-align: center;"><code>[]</code></td>
<!-- /id:propsTable.frameworks.default -->
<!-- id:propsTable.frameworks.desciption -->
<td style="vertical-align: middle;">The framework fragment names to include.</td>
<!-- /id:propsTable.frameworks.desciption -->
</tr>
<!-- /id:propsTable.frameworks -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The composed template Markdown.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:13c7a0b6d5e6793f02d0df3922211874b88c05243ad46d433a8a75678e5b6e6a -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// templatePath: string (required) - The component template path.
// root: string (required) - The template root containing shared fragments.
// frameworks: string[] (optional; default: []) - The framework fragment names to include.
const result = await readComposedTemplate(templatePath, root, frameworks);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:9fd39eb2d7f88935450937d3253b79d83c882d25aa0f55d8f782e66c679c47ba -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readFile`, `component.startsWith`, `/^<!-- odm:include:([A-Za-z0-9_-]+) -->[ \t]*(?:\r\n|\r|\n|$)/.exec`, `includes.includes`, `frameworks.includes`, `includes.push`, `component.slice`, `Promise.all`, `fragments.map`, `shared.some`, `contents[0].includes`, `contents
      .map((content) =>
        content.replace(/(?:\r\n|\r|\n)+$/g, "").replace(/\r\n|\r|\n/g, ending),
      )
      .filter((content) => content.trim().length > 0)
      .join`, `contents
      .map((content) =>
        content.replace(/(?:\r\n|\r|\n)+$/g, "").replace(/\r\n|\r|\n/g, ending),
      )
      .filter`, `contents
      .map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ce0d7523fb848e0294ae8d3d18116671d29e610d5c09b022a35611a4d64cd4e2 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Shared template fragments cannot include other fragments.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:435999c71322322473d8107f076082ae7bc144a3c8b2ad7cdc7bb69462ba8836 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSystem`, `node:path`, `../templateFiles`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:d4eec9e0ffd32ad267cc8297522459a59010fecb3cde21b7fecf0e2f1443d9a6 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI1NTNlZDQ3MjhhNzZmNTA4OGRhNTFkOTA2MjgzOGUxNjY5ZGVmYzlhZDA2NGUzNWQ4ZDM2NmYzN2QzZWU3NDQiLCJzZWxlY3RlZCI6ImI1NTNlZDQ3MjhhNzZmNTA4OGRhNTFkOTA2MjgzOGUxNjY5ZGVmYzlhZDA2NGUzNWQ4ZDM2NmYzN2QzZWU3NDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyOWJkNDRjMDZmYTUyMWE4NWRmMmY0YmE4ZWI4YjgyYWNlYmZlNTNhZDcwYWU0YThjYzBlZjI1NjcxNjNmMGYzIiwic2VsZWN0ZWQiOiIyOWJkNDRjMDZmYTUyMWE4NWRmMmY0YmE4ZWI4YjgyYWNlYmZlNTNhZDcwYWU0YThjYzBlZjI1NjcxNjNmMGYzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBvc2VkVGVtcGxhdGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBvc2VkVGVtcGxhdGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ODRmZjc3MTVhZDVlODllYzJiYzg3OTJkNjA4OWQ1OTFjMjIzODlhMmQwZTZmZmJiM2RmOTFmMTMyODNmNzJjIiwic2VsZWN0ZWQiOiI3ODRmZjc3MTVhZDVlODllYzJiYzg3OTJkNjA4OWQ1OTFjMjIzODlhMmQwZTZmZmJiM2RmOTFmMTMyODNmNzJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBvc2VkVGVtcGxhdGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI0YTEzMWE1OGUwYTgyNDY3OTQwZGFjYjBkNWExODEzZTEwYTk1MTdhOWQ5NmQzMDFmMWUyYzE5MGUzZGUyMWUxIiwic2VsZWN0ZWQiOiI0YTEzMWE1OGUwYTgyNDY3OTQwZGFjYjBkNWExODEzZTEwYTk1MTdhOWQ5NmQzMDFmMWUyYzE5MGUzZGUyMWUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBvc2VkVGVtcGxhdGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxM2M3YTBiNmQ1ZTY3OTNmMDJkMGRmMzkyMjIxMTg3NGI4OGMwNTI0M2FkNDZkNDMzYThhNzU2NzhlNWI2ZTZhIiwic2VsZWN0ZWQiOiIxM2M3YTBiNmQ1ZTY3OTNmMDJkMGRmMzkyMjIxMTg3NGI4OGMwNTI0M2FkNDZkNDMzYThhNzU2NzhlNWI2ZTZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBvc2VkVGVtcGxhdGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5ZmQzOWViMmQ3Zjg4OTM1NDUwOTM3ZDMyNTNiNzlkODNjODgyZDI1YWEwZjU1ZDhmNzgyZTY2YzY3OWM0N2JhIiwic2VsZWN0ZWQiOiI5ZmQzOWViMmQ3Zjg4OTM1NDUwOTM3ZDMyNTNiNzlkODNjODgyZDI1YWEwZjU1ZDhmNzgyZTY2YzY3OWM0N2JhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZENvbXBvc2VkVGVtcGxhdGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2UwZDc1MjNmYjg0OGUwMjk0YWU4ZDNkMTgxMTY2NzFkMjllNjEwZDVjMDliMDIyYTM1NjExYTRkNjRjZDRlMiIsInNlbGVjdGVkIjoiY2UwZDc1MjNmYjg0OGUwMjk0YWU4ZDNkMTgxMTY2NzFkMjllNjEwZDVjMDliMDIyYTM1NjExYTRkNjRjZDRlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wb3NlZFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wb3NlZFRlbXBsYXRlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNDM1OTk5YzcxMzIyMzIyNDczZDgxMDdmMDc2MDgyYWU3YmMxNDRhM2M4YjJhZDdjZGM3YmI2OTQ2MmJhODgzNiIsInNlbGVjdGVkIjoiNDM1OTk5YzcxMzIyMzIyNDczZDgxMDdmMDc2MDgyYWU3YmMxNDRhM2M4YjJhZDdjZGM3YmI2OTQ2MmJhODgzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wb3NlZFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkQ29tcG9zZWRUZW1wbGF0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDRlZWM5ZTBmZmQzMmFkMjY3Y2M4Mjk3NTIyNDU5YTU5MDEwZmVjYjNjZGUyMWI3ZmVjZjBlMmYxNDQzZDlhNiIsInNlbGVjdGVkIjoiZDRlZWM5ZTBmZmQzMmFkMjY3Y2M4Mjk3NTIyNDU5YTU5MDEwZmVjYjNjZGUyMWI3ZmVjZjBlMmYxNDQzZDlhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRDb21wb3NlZFRlbXBsYXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
