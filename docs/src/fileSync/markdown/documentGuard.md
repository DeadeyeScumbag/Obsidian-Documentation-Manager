---
fileName: "[documentGuard.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/documentGuard.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[obsidianLinkRepair](src/commands/obsidianLinkRepair.md)"
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[restoreDocument](src/views/restoreDocument.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[obsidianLinkUpdates](src/fileSync/markdown/obsidianLinkUpdates.md)"
---
# guardDocumentation
---
<!-- id:functionDescription -->
Guards a Markdown document against editor or disk changes during sync.
<!-- /id:functionDescription -->
<!-- odm:description-hash:7c3e4172cebb006db516b37edae421717cd6e017e646d049e6354562e38e4017 -->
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
<!-- id:propsTable.path -->
<tr>
<!-- id:propsTable.path.name -->
<td style="vertical-align: middle;"><code>path</code></td>
<!-- /id:propsTable.path.name -->
<!-- id:propsTable.path.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.path.type -->
<!-- id:propsTable.path.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.path.req -->
<!-- id:propsTable.path.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.path.default -->
<!-- id:propsTable.path.desciption -->
<td style="vertical-align: middle;">The document path.</td>
<!-- /id:propsTable.path.desciption -->
</tr>
<!-- /id:propsTable.path -->
<!-- id:propsTable.original -->
<tr>
<!-- id:propsTable.original.name -->
<td style="vertical-align: middle;"><code>original</code></td>
<!-- /id:propsTable.original.name -->
<!-- id:propsTable.original.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.original.type -->
<!-- id:propsTable.original.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.original.req -->
<!-- id:propsTable.original.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.original.default -->
<!-- id:propsTable.original.desciption -->
<td style="vertical-align: middle;">The content expected to remain unchanged.</td>
<!-- /id:propsTable.original.desciption -->
</tr>
<!-- /id:propsTable.original -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: () =&gt; Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An asynchronous verification function to call before writing.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:408a1aedf4e2bf20e2ea2543db3d3c494fed617d3665e8214ddd1ef5817dba7a -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// path: string (required) - The document path.
// original: string (required) - The content expected to remain unchanged.
const result = guardDocumentation(path, original);
// result: () => Promise<void>
```
<!-- /id:example -->
<!-- odm:example-hash:f81218ae32d6dfa7baf2b5abf3727dc7460609cfd0c68cb66f8b73d43ae247c7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `findDocument`, `checkDocument`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:271323eb616db0149f8a3dc9b7ae779cfe9283d9f7b6657ee5da103f54882c05 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `node:fs/promises`, `../errorHandling/checks`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:415fa7b61a421c52c75871611407ab8fab3264642ea3337408a2c7593caa4617 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJndWFyZERvY3VtZW50YXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0ZDA5ZDA5MmEzNDU3ZTE5Yjg2OTY0ZjI0ZTFkYTExZWQ3ZTA1MTE0MzM2ZDNjOTczMDQ5MzRlN2E5MWNjODk5Iiwic2VsZWN0ZWQiOiI0ZDA5ZDA5MmEzNDU3ZTE5Yjg2OTY0ZjI0ZTFkYTExZWQ3ZTA1MTE0MzM2ZDNjOTczMDQ5MzRlN2E5MWNjODk5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ3VhcmREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjdjM2U0MTcyY2ViYjAwNmRiNTE2YjM3ZWRhZTQyMTcxN2NkNmUwMTdlNjQ2ZDA0OWU2MzU0NTYyZTM4ZTQwMTciLCJzZWxlY3RlZCI6IjdjM2U0MTcyY2ViYjAwNmRiNTE2YjM3ZWRhZTQyMTcxN2NkNmUwMTdlNjQ2ZDA0OWU2MzU0NTYyZTM4ZTQwMTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJndWFyZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJndWFyZERvY3VtZW50YXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZjM4ZTE2NTI5ZWZhYmZlNzQ0MmIyNjI5MTQxMjNiNzFhZWIxODRiOTdkYjYwMjlkZjJmNDZmM2E1NzkwYjY5Iiwic2VsZWN0ZWQiOiI2ZjM4ZTE2NTI5ZWZhYmZlNzQ0MmIyNjI5MTQxMjNiNzFhZWIxODRiOTdkYjYwMjlkZjJmNDZmM2E1NzkwYjY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ3VhcmREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ3VhcmREb2N1bWVudGF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjQ4NzY3OGZhZmYxNmZjZjI4MDI1MTQ4ZmVkZDUwYzUxMTg4ODhkZjI1ZDAwZDMxMjBmYTkzZGJkMzUwMzI1N2QiLCJzZWxlY3RlZCI6IjQ4NzY3OGZhZmYxNmZjZjI4MDI1MTQ4ZmVkZDUwYzUxMTg4ODhkZjI1ZDAwZDMxMjBmYTkzZGJkMzUwMzI1N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJndWFyZERvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJndWFyZERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDA4YTFhZWRmNGUyYmYyMGUyZWEyNTQzZGIzZDNjNDk0ZmVkNjE3ZDM2NjVlODIxNGRkZDFlZjU4MTdkYmE3YSIsInNlbGVjdGVkIjoiNDA4YTFhZWRmNGUyYmYyMGUyZWEyNTQzZGIzZDNjNDk0ZmVkNjE3ZDM2NjVlODIxNGRkZDFlZjU4MTdkYmE3YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmODEyMThhZTMyZDZkZmE3YmFmMmI1YWJmMzcyN2RjNzQ2MDYwOWNmZDBjNjhjYjY2ZjhiNzNkNDNhZTI0N2M3Iiwic2VsZWN0ZWQiOiJmODEyMThhZTMyZDZkZmE3YmFmMmI1YWJmMzcyN2RjNzQ2MDYwOWNmZDBjNjhjYjY2ZjhiNzNkNDNhZTI0N2M3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ3VhcmREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ3VhcmREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyNzEzMjNlYjYxNmRiMDE0OWY4YTNkYzliN2FlNzc5Y2ZlOTI4M2Q5ZjdiNjY1N2VlNWRhMTAzZjU0ODgyYzA1Iiwic2VsZWN0ZWQiOiIyNzEzMjNlYjYxNmRiMDE0OWY4YTNkYzliN2FlNzc5Y2ZlOTI4M2Q5ZjdiNjY1N2VlNWRhMTAzZjU0ODgyYzA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ3VhcmREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJndWFyZERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNDE1ZmE3YjYxYTQyMWM1MmM3NTg3MTYxMTQwN2FiOGZhYjMyNjQ2NDJlYTMzMzc0MDhhMmM3NTkzY2FhNDYxNyIsInNlbGVjdGVkIjoiNDE1ZmE3YjYxYTQyMWM1MmM3NTg3MTYxMTQwN2FiOGZhYjMyNjQ2NDJlYTMzMzc0MDhhMmM3NTkzY2FhNDYxNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImd1YXJkRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
