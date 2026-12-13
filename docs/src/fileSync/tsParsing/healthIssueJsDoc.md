---
fileName: "[healthIssueJsDoc.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/healthIssueJsDoc.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
---
# resolveJsDocFindingEdit
---
<!-- id:functionDescription -->
Resolves a missing JSDoc field to a safe insertion in the audited source.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5b5771358b44fe662878f0e3c41d93139284b04a95eb1a8e549519ee4cbdaaf5 -->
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
<!-- id:propsTable.sourceFile -->
<tr>
<!-- id:propsTable.sourceFile.name -->
<td style="vertical-align: middle;"><code>sourceFile</code></td>
<!-- /id:propsTable.sourceFile.name -->
<!-- id:propsTable.sourceFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>SourceFile</code></td>
<!-- /id:propsTable.sourceFile.type -->
<!-- id:propsTable.sourceFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceFile.req -->
<!-- id:propsTable.sourceFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceFile.default -->
<!-- id:propsTable.sourceFile.desciption -->
<td style="vertical-align: middle;">The source file containing the function to analyze.</td>
<!-- /id:propsTable.sourceFile.desciption -->
</tr>
<!-- /id:propsTable.sourceFile -->
<!-- id:propsTable.content -->
<tr>
<!-- id:propsTable.content.name -->
<td style="vertical-align: middle;"><code>content</code></td>
<!-- /id:propsTable.content.name -->
<!-- id:propsTable.content.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.content.type -->
<!-- id:propsTable.content.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.content.req -->
<!-- id:propsTable.content.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.content.default -->
<!-- id:propsTable.content.desciption -->
<td style="vertical-align: middle;">The full text content of the source file.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>JsDocFindingTarget</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The specific JSDoc finding target to resolve.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JsDocFindingEdit
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The edit information to safely insert the missing JSDoc field.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ff69e468276f01aef05ddd014d01a3794cf71421ef7adb73a8d5929177d83e69 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourceFile: SourceFile (required) - The source file containing the function to analyze.
// content: string (required) - The full text content of the source file.
// target: JsDocFindingTarget (required) - The specific JSDoc finding target to resolve.
const result = resolveJsDocFindingEdit(sourceFile, content, target);
// result: JsDocFindingEdit
```
<!-- /id:example -->
<!-- odm:example-hash:bcdc01da4b0871144d58230be025308e4f25ca34e8a846f1a0b9506f755fe68e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `sourceFile.getFullText`, `getFunctionAtOffset`, `getFunctionJsDocs`, `docs.at(-1)?.getDescription().trim`, `docs.at(-1)?.getDescription`, `docs.at`, `getParameterDescriptionChecks(node).find`, `getParameterDescriptionChecks`, `docs
      .flatMap((doc) => doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag))
      .filter`, `docs
      .flatMap`, `hasReturnDescription`, `docs.flatMap`, `getLineEnding`, `tag?.getFirstAncestorByKind`, `indentationAt`, `doc?.getStart`, `node.getStart`, `content.slice`, `tag.getStart`, `tag.getEnd`, `text
      .replace(/(?:[ \t]*\r?\n[ \t]*\*?[ \t]*)+$/, "")
      .replace`, `text
      .replace`, `doc.getStart`, `doc.getTags`, `content.slice(start, firstTag.getStart()).includes`, `firstTag.getStart`, `insertTag`, `getFunctionJsDocDeclaration`, `declaration.getStart`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:96e27780712b0f68859f70e9b7147f5ffe58854c3f7e452256bd9131a8500f62 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The source changed. Refresh the health report.`, `The function changed. Refresh the health report.`, `The JSDoc description changed. Refresh the health report.`, `The JSDoc parameter changed. Refresh the health report.`, `The JSDoc parameter tags are ambiguous.`, `The JSDoc return changed. Refresh the health report.`, `The JSDoc return tags are ambiguous.`, `The function cannot be safely documented.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:d94c17e86ef8855619e18ab9689406a228128c30fbadce5a7429927dba3d8486 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDeclarations`, `./jsDocHealth`, `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:87a12338e9b84157f41cda16b8c49aba3bc8434a4e6657de2699a75cd632cc76 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImRhNjA0ZGM4YWM5MDcyODkyM2FkNWVmMGJiOWYxNzhjMWM0ZDkxNzQzNGE2NjY3ZjFlMWZkYTM1ZWQ2MWMwZWMiLCJzZWxlY3RlZCI6ImRhNjA0ZGM4YWM5MDcyODkyM2FkNWVmMGJiOWYxNzhjMWM0ZDkxNzQzNGE2NjY3ZjFlMWZkYTM1ZWQ2MWMwZWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1YjU3NzEzNThiNDRmZTY2Mjg3OGYwZTNjNDFkOTMxMzkyODRiMDRhOTVlYjFhOGU1NDk1MTllZTRjYmRhYWY1Iiwic2VsZWN0ZWQiOiI1YjU3NzEzNThiNDRmZTY2Mjg3OGYwZTNjNDFkOTMxMzkyODRiMDRhOTVlYjFhOGU1NDk1MTllZTRjYmRhYWY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUpzRG9jRmluZGluZ0VkaXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUpzRG9jRmluZGluZ0VkaXRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ZTkyN2YyY2UxNTZjNTNlNWM2MWVjN2IyMzJkZDYyYzM2Mjk1ZWM2ZjdjZmE4NGI2OTVkNDc0ZDU5MTE5MjBhIiwic2VsZWN0ZWQiOiI0ZTkyN2YyY2UxNTZjNTNlNWM2MWVjN2IyMzJkZDYyYzM2Mjk1ZWM2ZjdjZmE4NGI2OTVkNDc0ZDU5MTE5MjBhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUpzRG9jRmluZGluZ0VkaXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI0OGQ3NTMyYzM0YjRhYWY4MzUwOTY3YWY5NTQzZGI1ZjQ0Y2RiYzAyN2NlOWZlYTBmZGM2NWU2MjMwYTRiMWEzIiwic2VsZWN0ZWQiOiI0OGQ3NTMyYzM0YjRhYWY4MzUwOTY3YWY5NTQzZGI1ZjQ0Y2RiYzAyN2NlOWZlYTBmZGM2NWU2MjMwYTRiMWEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUpzRG9jRmluZGluZ0VkaXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmZjY5ZTQ2ODI3NmYwMWFlZjA1ZGRkMDE0ZDAxYTM3OTRjZjcxNDIxZWY3YWRiNzNhOGQ1OTI5MTc3ZDgzZTY5Iiwic2VsZWN0ZWQiOiJmZjY5ZTQ2ODI3NmYwMWFlZjA1ZGRkMDE0ZDAxYTM3OTRjZjcxNDIxZWY3YWRiNzNhOGQ1OTI5MTc3ZDgzZTY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUpzRG9jRmluZGluZ0VkaXRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiY2RjMDFkYTRiMDg3MTE0NGQ1ODIzMGJlMDI1MzA4ZTRmMjVjYTM0ZThhODQ2ZjFhMGI5NTA2Zjc1NWZlNjhlIiwic2VsZWN0ZWQiOiJiY2RjMDFkYTRiMDg3MTE0NGQ1ODIzMGJlMDI1MzA4ZTRmMjVjYTM0ZThhODQ2ZjFhMGI5NTA2Zjc1NWZlNjhlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZUpzRG9jRmluZGluZ0VkaXRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTZlMjc3ODA3MTJiMGY2ODg1OWY3MGU5YjcxNDdmNWZmZTU4ODU0YzNmN2U0NTIyNTZiZDkxMzFhODUwMGY2MiIsInNlbGVjdGVkIjoiOTZlMjc3ODA3MTJiMGY2ODg1OWY3MGU5YjcxNDdmNWZmZTU4ODU0YzNmN2U0NTIyNTZiZDkxMzFhODUwMGY2MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVKc0RvY0ZpbmRpbmdFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVKc0RvY0ZpbmRpbmdFZGl0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiZDk0YzE3ZTg2ZWY4ODU1NjE5ZTE4YWI5Njg5NDA2YTIyODEyOGMzMGZiYWRjZTVhNzQyOTkyN2RiYTNkODQ4NiIsInNlbGVjdGVkIjoiZDk0YzE3ZTg2ZWY4ODU1NjE5ZTE4YWI5Njg5NDA2YTIyODEyOGMzMGZiYWRjZTVhNzQyOTkyN2RiYTNkODQ4NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVKc0RvY0ZpbmRpbmdFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlSnNEb2NGaW5kaW5nRWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODdhMTIzMzhlOWI4NDE1N2Y0MWNkYTE2YjhjNDlhYmEzYmM4NDM0YTRlNjY1N2RlMjY5OWE3NWNkNjMyY2M3NiIsInNlbGVjdGVkIjoiODdhMTIzMzhlOWI4NDE1N2Y0MWNkYTE2YjhjNDlhYmEzYmM4NDM0YTRlNjY1N2RlMjY5OWE3NWNkNjMyY2M3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVKc0RvY0ZpbmRpbmdFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
