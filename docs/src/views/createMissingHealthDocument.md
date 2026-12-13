---
fileName: "[createMissingHealthDocument.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/createMissingHealthDocument.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# createMissingHealthDocument
---
<!-- id:functionDescription -->
Creates a missing paired document without modifying its source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c5dc9451e3f0e1e2577b769819c371e19d49d592ad74da8c91baf271ebc19bf3 -->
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
<td style="vertical-align: middle;">The path to the source file for which documentation is being created.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.markdownPath -->
<tr>
<!-- id:propsTable.markdownPath.name -->
<td style="vertical-align: middle;"><code>markdownPath</code></td>
<!-- /id:propsTable.markdownPath.name -->
<!-- id:propsTable.markdownPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdownPath.type -->
<!-- id:propsTable.markdownPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdownPath.req -->
<!-- id:propsTable.markdownPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdownPath.default -->
<!-- id:propsTable.markdownPath.desciption -->
<td style="vertical-align: middle;">The path to the Markdown documentation file to be created.</td>
<!-- /id:propsTable.markdownPath.desciption -->
</tr>
<!-- /id:propsTable.markdownPath -->
<!-- id:propsTable.verifyReport -->
<tr>
<!-- id:propsTable.verifyReport.name -->
<td style="vertical-align: middle;"><code>verifyReport</code></td>
<!-- /id:propsTable.verifyReport.name -->
<!-- id:propsTable.verifyReport.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.verifyReport.type -->
<!-- id:propsTable.verifyReport.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.verifyReport.req -->
<!-- id:propsTable.verifyReport.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.verifyReport.default -->
<!-- id:propsTable.verifyReport.desciption -->
<td style="vertical-align: middle;">A callback function to verify the current health report before proceeding.</td>
<!-- /id:propsTable.verifyReport.desciption -->
</tr>
<!-- /id:propsTable.verifyReport -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;boolean&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to `true` if the documentation was created, otherwise `false`.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:76ea3913e04a697448556c26ce5d9024e227ff7eacef0e029ce9d87cb02a6f45 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// sourcePath: string (required) - The path to the source file for which documentation is being created.
// markdownPath: string (required) - The path to the Markdown documentation file to be created.
// verifyReport: () => void (required) - A callback function to verify the current health report before proceeding.
const result = await createMissingHealthDocument(sourcePath, markdownPath, verifyReport);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:e32a43cd0a6bf75478b87b939a0ab4ab8417e97785f143b1e0d8e0e98804b773 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `queueFilesystemCheckpoint`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fcb4bb1457e48b57e782d790c20eec8c4fc933e2b416a535063c2a114e9ee32c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/scheduling`, `./documentActions`, `node:path`, `../config`, `../fileSync/paths`, `node:fs/promises`, `../fileSync/errorHandling`, `vscode`, `../fileSync/tsParsing`, `../fileSync/markdown`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a7e540702a690c48b9e8fd4704a45c9352901b3fde37a7c1b9794ed665ee1e94 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJjcmVhdGVNaXNzaW5nSGVhbHRoRG9jdW1lbnRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4MmU2NzRkY2JhOTc4Mzk5MDI5ZWQ1MTc2NjU3MTFiMGQ3NmM1MWY1NGNkYzU5YzI4MzQ2NDdiNGQzYzBjZWU5Iiwic2VsZWN0ZWQiOiI4MmU2NzRkY2JhOTc4Mzk5MDI5ZWQ1MTc2NjU3MTFiMGQ3NmM1MWY1NGNkYzU5YzI4MzQ2NDdiNGQzYzBjZWU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTWlzc2luZ0hlYWx0aERvY3VtZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImM1ZGM5NDUxZTNmMGUxZTI1NzdiNzY5ODE5YzM3MWUxOWQ0OWQ1OTJhZDc0ZGE4YzkxYmFmMjcxZWJjMTliZjMiLCJzZWxlY3RlZCI6ImM1ZGM5NDUxZTNmMGUxZTI1NzdiNzY5ODE5YzM3MWUxOWQ0OWQ1OTJhZDc0ZGE4YzkxYmFmMjcxZWJjMTliZjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNaXNzaW5nSGVhbHRoRG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNaXNzaW5nSGVhbHRoRG9jdW1lbnRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhM2FkNzFjZGRkMDE0NmYxMzg5ZWRiNGY5N2M1ODY0ZDc5YjExZDhjMGY2NTM5OWQ1M2RiMTgzNjYxYzNjNDNmIiwic2VsZWN0ZWQiOiJhM2FkNzFjZGRkMDE0NmYxMzg5ZWRiNGY5N2M1ODY0ZDc5YjExZDhjMGY2NTM5OWQ1M2RiMTgzNjYxYzNjNDNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTWlzc2luZ0hlYWx0aERvY3VtZW50XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTWlzc2luZ0hlYWx0aERvY3VtZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJzZWxlY3RlZCI6IjkyYTlhOGYwYTM1OTRlMGM0MzNhMTM0ZDJlMjRjZTBhODgzZGY5MTg3ZmE5ZDE0OWZiOGQ0ZjNmYTQ2NzkwNGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNaXNzaW5nSGVhbHRoRG9jdW1lbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNaXNzaW5nSGVhbHRoRG9jdW1lbnRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzZlYTM5MTNlMDRhNjk3NDQ4NTU2YzI2Y2U1ZDkwMjRlMjI3ZmY3ZWFjZWYwZTAyOWNlOWQ4N2NiMDJhNmY0NSIsInNlbGVjdGVkIjoiNzZlYTM5MTNlMDRhNjk3NDQ4NTU2YzI2Y2U1ZDkwMjRlMjI3ZmY3ZWFjZWYwZTAyOWNlOWQ4N2NiMDJhNmY0NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMzJhNDNjZDBhNmJmNzU0NzhiODdiOTM5YTBhYjRhYjg0MTdlOTc3ODVmMTQzYjFlMGQ4ZTBlOTg4MDRiNzczIiwic2VsZWN0ZWQiOiJlMzJhNDNjZDBhNmJmNzU0NzhiODdiOTM5YTBhYjRhYjg0MTdlOTc3ODVmMTQzYjFlMGQ4ZTBlOTg4MDRiNzczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTWlzc2luZ0hlYWx0aERvY3VtZW50XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTWlzc2luZ0hlYWx0aERvY3VtZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmY2I0YmIxNDU3ZTQ4YjU3ZTc4MmQ3OTBjMjBlZWM4YzRmYzkzM2UyYjQxNmE1MzUwNjNjMmExMTRlOWVlMzJjIiwic2VsZWN0ZWQiOiJmY2I0YmIxNDU3ZTQ4YjU3ZTc4MmQ3OTBjMjBlZWM4YzRmYzkzM2UyYjQxNmE1MzUwNjNjMmExMTRlOWVlMzJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlTWlzc2luZ0hlYWx0aERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVNaXNzaW5nSGVhbHRoRG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTdlNTQwNzAyYTY5MGM0OGI5ZThmZDQ3MDRhNDVjOTM1MjkwMWIzZmRlMzdhN2MxYjk3OTRlZDY2NWVlMWU5NCIsInNlbGVjdGVkIjoiYTdlNTQwNzAyYTY5MGM0OGI5ZThmZDQ3MDRhNDVjOTM1MjkwMWIzZmRlMzdhN2MxYjk3OTRlZDY2NWVlMWU5NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZU1pc3NpbmdIZWFsdGhEb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
