---
fileName: "[healthFindingEditor.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/healthFindingEditor.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[healthIssueEditorPanel](src/views/healthIssueEditorPanel.md)"
---
# prepareHealthFinding
---
<!-- id:functionDescription -->
Rechecks a finding against current files and captures its trusted edit range.
<!-- /id:functionDescription -->
<!-- odm:description-hash:87c959b1c1e53f89f3ea04f3e214cd40a9d3bffed44bfd1f89d44fa733ccc588 -->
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
<!-- id:propsTable.finding -->
<tr>
<!-- id:propsTable.finding.name -->
<td style="vertical-align: middle;"><code>finding</code></td>
<!-- /id:propsTable.finding.name -->
<!-- id:propsTable.finding.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthFinding</code></td>
<!-- /id:propsTable.finding.type -->
<!-- id:propsTable.finding.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.finding.req -->
<!-- id:propsTable.finding.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.finding.default -->
<!-- id:propsTable.finding.desciption -->
<td style="vertical-align: middle;">The health finding to prepare for editing.</td>
<!-- /id:propsTable.finding.desciption -->
</tr>
<!-- /id:propsTable.finding -->
<!-- id:propsTable.expectedMarkdownPath -->
<tr>
<!-- id:propsTable.expectedMarkdownPath.name -->
<td style="vertical-align: middle;"><code>expectedMarkdownPath</code></td>
<!-- /id:propsTable.expectedMarkdownPath.name -->
<!-- id:propsTable.expectedMarkdownPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.expectedMarkdownPath.type -->
<!-- id:propsTable.expectedMarkdownPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.expectedMarkdownPath.req -->
<!-- id:propsTable.expectedMarkdownPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.expectedMarkdownPath.default -->
<!-- id:propsTable.expectedMarkdownPath.desciption -->
<td style="vertical-align: middle;">The expected path of the markdown file associated with the finding.</td>
<!-- /id:propsTable.expectedMarkdownPath.desciption -->
</tr>
<!-- /id:propsTable.expectedMarkdownPath -->
<!-- id:propsTable.audit -->
<tr>
<!-- id:propsTable.audit.name -->
<td style="vertical-align: middle;"><code>audit</code></td>
<!-- /id:propsTable.audit.name -->
<!-- id:propsTable.audit.type -->
<td style="vertical-align: middle; text-align: center;"><code>(source: string, markdown: string, content: string | undefined) => Promise<DocumentationHealthReport></code></td>
<!-- /id:propsTable.audit.type -->
<!-- id:propsTable.audit.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.audit.req -->
<!-- id:propsTable.audit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.audit.default -->
<!-- id:propsTable.audit.desciption -->
<td style="vertical-align: middle;">A function to re-audit the source and markdown content.</td>
<!-- /id:propsTable.audit.desciption -->
</tr>
<!-- /id:propsTable.audit -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;PreparedHealthFinding&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The prepared health finding with its edit session and related metadata.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c3a5093f39aebca178205fb06ddf0cc91c40b5a1870d83d8e064452810e5af91 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// finding: DocumentationHealthFinding (required) - The health finding to prepare for editing.
// expectedMarkdownPath: string (required) - The expected path of the markdown file associated with the finding.
// audit: (source: string, markdown: string, content: string | undefined) => Promise<DocumentationHealthReport> (required) - A function to re-audit the source and markdown content.
const result = await prepareHealthFinding(finding, expectedMarkdownPath, audit);
// result: PreparedHealthFinding
```
<!-- /id:example -->
<!-- odm:example-hash:6a1a0429e55729bdce909b15fe09b56840b15e2e7138a928468ff52a5a9da33b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentPair`, `fs.readFile`, `audit`, `fresh.findings.some`, `getSourceFile`, `sourceFile.getFullText`, `getHealthFindingGuidance`, `getFunctionAtOffset`, `(getFunctionJsDocDeclaration(node) ?? node).getText`, `getFunctionJsDocDeclaration`, `resolveJsDocFindingEdit`, `resolveMarkdownFindingRange`, `markdown.slice`, `resolveDocumentationLinkRange`, `prepareHealthIssueEdit`, `/\.(?:[cm]?js|jsx)$/i.test`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:dae026b51f9a944801b1e7a7545ef4ce63879706f199c948c4fe046a75eb4b30 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The active document changed. Refresh the health report.`, `The missing document cannot be edited.`, `The health issue does not belong to the active document.`, `The health issue changed. Refresh the health report.`, `The source changed. Refresh the health report.`, `The function changed. Refresh the health report.`, `The documentation changed. Refresh the health report.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:5f8272aa2f477e7b32faf5c310752e5daa776b208d70acf0474cd57a818264e2 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./documentActions`, `node:fs/promises`, `../fileSync/tsParsing/files`, `../fileSync/tsParsing/healthIssueJsDoc`, `../fileSync/tsParsing/functionDeclarations`, `../fileSync/markdown/healthIssueRanges`, `../fileSync/markdown/documentationHealth`, `./healthIssueEdits`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b73c2c9393269f0df46549ea3e50528e5c4d960ff4ae56a5d8993bd59ae4c353 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg5NWUzY2RjNGFkZDUyYzE1MmZhZjllYzlhODZlMDU3Yjc4ZWExODlhNzViMmI1OWFhZmU0NTBhYzBmY2EyZTIiLCJzZWxlY3RlZCI6Ijg5NWUzY2RjNGFkZDUyYzE1MmZhZjllYzlhODZlMDU3Yjc4ZWExODlhNzViMmI1OWFhZmU0NTBhYzBmY2EyZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4N2M5NTliMWMxZTUzZjg5ZjNlYTA0ZjNlMjE0Y2Q0MGE5ZDNiZmZlZDQ0YmZkMWY4OWQ0NGZhNzMzY2NjNTg4Iiwic2VsZWN0ZWQiOiI4N2M5NTliMWMxZTUzZjg5ZjNlYTA0ZjNlMjE0Y2Q0MGE5ZDNiZmZlZDQ0YmZkMWY4OWQ0NGZhNzMzY2NjNTg4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aEZpbmRpbmdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aEZpbmRpbmdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlOTBiMDYyOTM4MzE4NTA3Mzk4ZTgwMjkwNzBkMGM2ZjE1YTVkYWRiZjhmOTk4Yjc5NDM4MzdlMmUzMDUxY2E1Iiwic2VsZWN0ZWQiOiJlOTBiMDYyOTM4MzE4NTA3Mzk4ZTgwMjkwNzBkMGM2ZjE1YTVkYWRiZjhmOTk4Yjc5NDM4MzdlMmUzMDUxY2E1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aEZpbmRpbmdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MzEzMzA0ODkxYjZiYjk0OTgzMTRhYTMxODc1YzU3MTA0NjAyYzQwOTg3MGFiMjAxMDVhNmEzZTdlNmNjOThjIiwic2VsZWN0ZWQiOiI2MzEzMzA0ODkxYjZiYjk0OTgzMTRhYTMxODc1YzU3MTA0NjAyYzQwOTg3MGFiMjAxMDVhNmEzZTdlNmNjOThjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aEZpbmRpbmdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjM2E1MDkzZjM5YWViY2ExNzgyMDVmYjA2ZGRmMGNjOTFjNDBiNWExODcwZDgzZDhlMDY0NDUyODEwZTVhZjkxIiwic2VsZWN0ZWQiOiJjM2E1MDkzZjM5YWViY2ExNzgyMDVmYjA2ZGRmMGNjOTFjNDBiNWExODcwZDgzZDhlMDY0NDUyODEwZTVhZjkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aEZpbmRpbmdcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YTFhMDQyOWU1NTcyOWJkY2U5MDliMTVmZTA5YjU2ODQwYjE1ZTJlNzEzOGE5Mjg0NjhmZjUyYTVhOWRhMzNiIiwic2VsZWN0ZWQiOiI2YTFhMDQyOWU1NTcyOWJkY2U5MDliMTVmZTA5YjU2ODQwYjE1ZTJlNzEzOGE5Mjg0NjhmZjUyYTVhOWRhMzNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aEZpbmRpbmdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGFlMDI2YjUxZjlhOTQ0ODAxYjFlN2E3NTQ1ZWY0Y2U2Mzg3OTcwNmYxOTljOTQ4YzRmZTA0NmE3NWViNGIzMCIsInNlbGVjdGVkIjoiZGFlMDI2YjUxZjlhOTQ0ODAxYjFlN2E3NTQ1ZWY0Y2U2Mzg3OTcwNmYxOTljOTQ4YzRmZTA0NmE3NWViNGIzMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhGaW5kaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhGaW5kaW5nXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNWY4MjcyYWEyZjQ3N2U3YjMyZmFmNWMzMTA3NTJlNWRhYTc3NmIyMDhkNzBhY2YwNDc0Y2Q1N2E4MTgyNjRlMiIsInNlbGVjdGVkIjoiNWY4MjcyYWEyZjQ3N2U3YjMyZmFmNWMzMTA3NTJlNWRhYTc3NmIyMDhkNzBhY2YwNDc0Y2Q1N2E4MTgyNjRlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhGaW5kaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoRmluZGluZ1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjczYzJjOTM5MzI2OWYwZGY0NjU0OWVhM2U1MDUyOGU1YzRkOTYwZmY0YWU1NmE1ZDg5OTNiZDU5YWU0YzM1MyIsInNlbGVjdGVkIjoiYjczYzJjOTM5MzI2OWYwZGY0NjU0OWVhM2U1MDUyOGU1YzRkOTYwZmY0YWU1NmE1ZDg5OTNiZDU5YWU0YzM1MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhGaW5kaW5nXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
