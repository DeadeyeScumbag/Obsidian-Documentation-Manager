---
fileName: "[templateFiles.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/templateFiles.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[defaultTemplates](src/commands/defaultTemplates.md)"
  - "[startupSync](src/commands/startupSync.md)"
  - "[resolution](src/fileSync/fileSystem/resolution.md)"
  - "[docWatcher](src/fileSync/fileWatchers/docWatcher.md)"
  - "[composedTemplate](src/fileSync/markdown/composedTemplate.md)"
---
# scanTemplateFiles
---
<!-- id:functionDescription -->
Scans a template directory for component template files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a084388391f773767cbe7e6e60b37efbd74366478f99533131c30120c36a8732 -->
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
<td style="vertical-align: middle;">The template root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Map&lt;string, string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Template paths keyed by component name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e6cb9a306ffbe5be7a2dc8b779d306a8279862fc21bd9d961cdf69b45eac55b3 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// root: string (required) - The template root directory.
const result = scanTemplateFiles(root);
// result: Map<string, string>
```
<!-- /id:example -->
<!-- odm:example-hash:b5c22cf72b018e9a03af55298f79bfbfa398d639cc1feb96c2437730ab16e869 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `scan`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5f2f295cf9c7c2878de88f6ec0c03fdf00959ccd92d064ad568a6d19832fd8e7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:97a196f035e9dbf9ae79a616841ee0357b34c42c54233514c48a8fc495d278e7 -->


---
<br>
<br>


# scanTemplateFilesAsync
---
<!-- id:functionDescription -->
Asynchronously scans a template directory for template files.
<!-- /id:functionDescription -->
<!-- odm:description-hash:dbaf8cf18df496b9d5dec25b3719c45b171305c6fe5459fa2613fecef37604ce -->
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
<td style="vertical-align: middle;">The template root directory.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.includeFragments -->
<tr>
<!-- id:propsTable.includeFragments.name -->
<td style="vertical-align: middle;"><code>includeFragments</code></td>
<!-- /id:propsTable.includeFragments.name -->
<!-- id:propsTable.includeFragments.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.includeFragments.type -->
<!-- id:propsTable.includeFragments.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeFragments.req -->
<!-- id:propsTable.includeFragments.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeFragments.default -->
<!-- id:propsTable.includeFragments.desciption -->
<td style="vertical-align: middle;">Whether to include shared fragment templates.</td>
<!-- /id:propsTable.includeFragments.desciption -->
</tr>
<!-- /id:propsTable.includeFragments -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;Map&lt;string, string&gt;&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Template paths keyed by name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e38fd459fa5bbe48f3cd30581ae4067ad4985ec96788cd37567df4b265f3ea44 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// root: string (required) - The template root directory.
// includeFragments: boolean (optional; default: false) - Whether to include shared fragment templates.
const result = await scanTemplateFilesAsync(root, includeFragments);
// result: Map<string, string>
```
<!-- /id:example -->
<!-- odm:example-hash:0c7b4cbc24fe0cde52a380b521c314b48b5124a77e0ce373d75f9439e9e55e4e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `scan`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5f2f295cf9c7c2878de88f6ec0c03fdf00959ccd92d064ad568a6d19832fd8e7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9fde1f793c80ee5cf8b991b3da54f1bc2d0cfca3bcb79f84149ad5f765f3f2ae -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjA4ZjdmNzQ0MmI0NTNiNDQ3NThkYThiM2Y4ZmZhZGI3ZWZhZjc0MzE0MWZhZDljZTdlNmMxNGM1M2QzMTQ3NmEiLCJzZWxlY3RlZCI6IjA4ZjdmNzQ0MmI0NTNiNDQ3NThkYThiM2Y4ZmZhZGI3ZWZhZjc0MzE0MWZhZDljZTdlNmMxNGM1M2QzMTQ3NmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMDg0Mzg4MzkxZjc3Mzc2N2NiZTdlNmU2MGIzN2VmYmQ3NDM2NjQ3OGY5OTUzMzEzMWMzMDEyMGMzNmE4NzMyIiwic2VsZWN0ZWQiOiJhMDg0Mzg4MzkxZjc3Mzc2N2NiZTdlNmU2MGIzN2VmYmQ3NDM2NjQ3OGY5OTUzMzEzMWMzMDEyMGMzNmE4NzMyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzNmQzYmVhNDcwMmNiNzllZDk4NDA4OGM3MzcwNDE3YTU0MGY2YTk5ODUxNzRiNGNiMDRjMDViYTUxZDM2MTljIiwic2VsZWN0ZWQiOiIzNmQzYmVhNDcwMmNiNzllZDk4NDA4OGM3MzcwNDE3YTU0MGY2YTk5ODUxNzRiNGNiMDRjMDViYTUxZDM2MTljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1YmY4YWNmZDQ4ZTZjZGNlMTczZTQ5ZTQzNzc4Mzk2OTUxODg1Mjg2ODA4ODQ5NDI2YjI1YmU1ZDNhMDZkNDQ2Iiwic2VsZWN0ZWQiOiI1YmY4YWNmZDQ4ZTZjZGNlMTczZTQ5ZTQzNzc4Mzk2OTUxODg1Mjg2ODA4ODQ5NDI2YjI1YmU1ZDNhMDZkNDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlNmNiOWEzMDZmZmJlNWJlN2EyZGM4Yjc3OWQzMDZhODI3OTg2MmZjMjFiZDlkOTYxY2RmNjliNDVlYWM1NWIzIiwic2VsZWN0ZWQiOiJlNmNiOWEzMDZmZmJlNWJlN2EyZGM4Yjc3OWQzMDZhODI3OTg2MmZjMjFiZDlkOTYxY2RmNjliNDVlYWM1NWIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNWMyMmNmNzJiMDE4ZTlhMDNhZjU1Mjk4Zjc5YmZiZmEzOThkNjM5Y2MxZmViOTZjMjQzNzczMGFiMTZlODY5Iiwic2VsZWN0ZWQiOiJiNWMyMmNmNzJiMDE4ZTlhMDNhZjU1Mjk4Zjc5YmZiZmEzOThkNjM5Y2MxZmViOTZjMjQzNzczMGFiMTZlODY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNWYyZjI5NWNmOWM3YzI4NzhkZTg4ZjZlYzBjMDNmZGYwMDk1OWNjZDkyZDA2NGFkNTY4YTZkMTk4MzJmZDhlNyIsInNlbGVjdGVkIjoiNWYyZjI5NWNmOWM3YzI4NzhkZTg4ZjZlYzBjMDNmZGYwMDk1OWNjZDkyZDA2NGFkNTY4YTZkMTk4MzJmZDhlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdhMTk2ZjAzNWU5ZGJmOWFlNzlhNjE2ODQxZWUwMzU3YjM0YzQyYzU0MjMzNTE0YzQ4YThmYzQ5NWQyNzhlNyIsInNlbGVjdGVkIjoiOTdhMTk2ZjAzNWU5ZGJmOWFlNzlhNjE2ODQxZWUwMzU3YjM0YzQyYzU0MjMzNTE0YzQ4YThmYzQ5NWQyNzhlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzQXN5bmNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4MjUwY2E5MzExYWQ2MjgyMDZmYzI4NWQ4ZWE4MDMwNzcyYWY2MDk4M2U5MjUzZDc4M2RlMDgwMjZjODc5YjUxIiwic2VsZWN0ZWQiOiI4MjUwY2E5MzExYWQ2MjgyMDZmYzI4NWQ4ZWE4MDMwNzcyYWY2MDk4M2U5MjUzZDc4M2RlMDgwMjZjODc5YjUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkYmFmOGNmMThkZjQ5NmI5ZDVkZWMyNWIzNzE5YzQ1YjE3MTMwNWM2ZmU1NDU5ZmEyNjEzZmVjZWYzNzYwNGNlIiwic2VsZWN0ZWQiOiJkYmFmOGNmMThkZjQ5NmI5ZDVkZWMyNWIzNzE5YzQ1YjE3MTMwNWM2ZmU1NDU5ZmEyNjEzZmVjZWYzNzYwNGNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzQXN5bmNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzQXN5bmNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc0FzeW5jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjYyMzYzMjMyZWQ0NmExMTNjZmM5MmFlNGM5ZDJhYzkyMzdmYjAzOGEyOTgyM2RjNjJiOWM2MTBiMzQ1N2QwOTciLCJzZWxlY3RlZCI6IjYyMzYzMjMyZWQ0NmExMTNjZmM5MmFlNGM5ZDJhYzkyMzdmYjAzOGEyOTgyM2RjNjJiOWM2MTBiMzQ1N2QwOTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc0FzeW5jXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJmOGE5OTgxYzczMDQ5MDQyMWMxNWNjMjk4NzMxOWZjNjU2MWIxYzg2YTQ4MWRmMTMyNzY4NmUwZTg2MjdlNzY0Iiwic2VsZWN0ZWQiOiJmOGE5OTgxYzczMDQ5MDQyMWMxNWNjMjk4NzMxOWZjNjU2MWIxYzg2YTQ4MWRmMTMyNzY4NmUwZTg2MjdlNzY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzQXN5bmNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTM4ZmQ0NTlmYTViYmU0OGYzY2QzMDU4MWFlNDA2N2FkNDk4NWVjOTY3ODhjZDM3NTY3ZGY0YjI2NWYzZWE0NCIsInNlbGVjdGVkIjoiZTM4ZmQ0NTlmYTViYmU0OGYzY2QzMDU4MWFlNDA2N2FkNDk4NWVjOTY3ODhjZDM3NTY3ZGY0YjI2NWYzZWE0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzQXN5bmNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc0FzeW5jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBjN2I0Y2JjMjRmZTBjZGU1MmEzODBiNTIxYzMxNGI0OGI1MTI0YTc3ZTBjZTM3M2Q3NWY5NDM5ZTllNTVlNGUiLCJzZWxlY3RlZCI6IjBjN2I0Y2JjMjRmZTBjZGU1MmEzODBiNTIxYzMxNGI0OGI1MTI0YTc3ZTBjZTM3M2Q3NWY5NDM5ZTllNTVlNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc0FzeW5jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNWYyZjI5NWNmOWM3YzI4NzhkZTg4ZjZlYzBjMDNmZGYwMDk1OWNjZDkyZDA2NGFkNTY4YTZkMTk4MzJmZDhlNyIsInNlbGVjdGVkIjoiNWYyZjI5NWNmOWM3YzI4NzhkZTg4ZjZlYzBjMDNmZGYwMDk1OWNjZDkyZDA2NGFkNTY4YTZkMTk4MzJmZDhlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjYW5UZW1wbGF0ZUZpbGVzQXN5bmNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc0FzeW5jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2FuVGVtcGxhdGVGaWxlc0FzeW5jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZmRlMWY3OTNjODBlZTVjZjhiOTkxYjNkYTU0ZjFiYzJkMGNmY2EzYmNiNzlmODQxNDlhZDVmNzY1ZjNmMmFlIiwic2VsZWN0ZWQiOiI5ZmRlMWY3OTNjODBlZTVjZjhiOTkxYjNkYTU0ZjFiYzJkMGNmY2EzYmNiNzlmODQxNDlhZDVmNzY1ZjNmMmFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NhblRlbXBsYXRlRmlsZXNBc3luY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
