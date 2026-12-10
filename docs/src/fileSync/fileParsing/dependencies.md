---
fileName: "[dependencies.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileParsing/dependencies.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# getDirectDependencies
---
<!-- id:functionDescription -->
Finds resolved imports and re-exports within the project.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b4f9f649d86ab107c653c674f4747ae1c97377d070591b5f903d977e02b29973 -->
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
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Set&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The project-relative dependency paths.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:dad428d00898205f31dd6f5e5d6492bfdcd187e00b50739ed2c2275fa3657124 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The source file path.
const result = getDirectDependencies(targetPath);
// result: Set<string>
```
<!-- /id:example -->
<!-- odm:example-hash:3e589079f6a2b81667733324e0aaf4848ab2652242e55bbbc1d42adcb13f7208 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getAbsPath`, `getSourceProjects()
    .map((project) => project.getSourceFile(absolutePath))
    .find`, `getSourceProjects()
    .map`, `getSourceProjects`, `sourceFile.getImportDeclarations`, `sourceFile.getExportDeclarations`, `declaration.getModuleSpecifierSourceFile`, `resolvedFile.getFilePath`, `getRelPath`, `depRelativePath.startsWith`, `isAbsolute`, `dependencies.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:00e5497dcb518755e6108c794507f3151b7c4f5753d22af75128cd9ee14a9a91 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2fb3eb834544b8da0448bbf0e5f6278a0424359f7779b1ddda9b68efe2042c2 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXREaXJlY3REZXBlbmRlbmNpZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxZWIwZjFmYWI4ZTE2MmY2MzdkMmQ2MTE3MGM5ZWZkZTIxZDEzNzhhMjFiNjA4NGRkMzhmYWY4MGU3Yzk1MzA4Iiwic2VsZWN0ZWQiOiIxZWIwZjFmYWI4ZTE2MmY2MzdkMmQ2MTE3MGM5ZWZkZTIxZDEzNzhhMjFiNjA4NGRkMzhmYWY4MGU3Yzk1MzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGlyZWN0RGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImI0ZjlmNjQ5ZDg2YWIxMDdjNjUzYzY3NGY0NzQ3YWUxYzk3Mzc3ZDA3MDU5MWI1ZjkwM2Q5NzdlMDJiMjk5NzMiLCJzZWxlY3RlZCI6ImI0ZjlmNjQ5ZDg2YWIxMDdjNjUzYzY3NGY0NzQ3YWUxYzk3Mzc3ZDA3MDU5MWI1ZjkwM2Q5NzdlMDJiMjk5NzMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREaXJlY3REZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREaXJlY3REZXBlbmRlbmNpZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3Iiwic2VsZWN0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGlyZWN0RGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGlyZWN0RGVwZW5kZW5jaWVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjI5NDE5NTYyOGUwN2JiMWRhMzkyNTM3OTdiYzFkYzYzM2QyN2ZjMWM0ZDcwZmQ5MDlhMjFiNmVlZjkxMGI3MzQiLCJzZWxlY3RlZCI6IjI5NDE5NTYyOGUwN2JiMWRhMzkyNTM3OTdiYzFkYzYzM2QyN2ZjMWM0ZDcwZmQ5MDlhMjFiNmVlZjkxMGI3MzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREaXJlY3REZXBlbmRlbmNpZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREaXJlY3REZXBlbmRlbmNpZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGFkNDI4ZDAwODk4MjA1ZjMxZGQ2ZjVlNWQ2NDkyYmZkY2QxODdlMDBiNTA3MzllZDJjMjI3NWZhMzY1NzEyNCIsInNlbGVjdGVkIjoiZGFkNDI4ZDAwODk4MjA1ZjMxZGQ2ZjVlNWQ2NDkyYmZkY2QxODdlMDBiNTA3MzllZDJjMjI3NWZhMzY1NzEyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZTU4OTA3OWY2YTJiODE2Njc3MzMzMjRlMGFhZjQ4NDhhYjI2NTIyNDJlNTViYmJjMWQ0MmFkY2IxM2Y3MjA4Iiwic2VsZWN0ZWQiOiIzZTU4OTA3OWY2YTJiODE2Njc3MzMzMjRlMGFhZjQ4NDhhYjI2NTIyNDJlNTViYmJjMWQ0MmFkY2IxM2Y3MjA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGlyZWN0RGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGlyZWN0RGVwZW5kZW5jaWVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMGU1NDk3ZGNiNTE4NzU1ZTYxMDhjNzk0NTA3ZjMxNTFiN2M0ZjU3NTNkMjJhZjc1MTI4Y2Q5ZWUxNGE5YTkxIiwic2VsZWN0ZWQiOiIwMGU1NDk3ZGNiNTE4NzU1ZTYxMDhjNzk0NTA3ZjMxNTFiN2M0ZjU3NTNkMjJhZjc1MTI4Y2Q5ZWUxNGE5YTkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGlyZWN0RGVwZW5kZW5jaWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREaXJlY3REZXBlbmRlbmNpZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJmYjNlYjgzNDU0NGI4ZGEwNDQ4YmJmMGU1ZjYyNzhhMDQyNDM1OWY3Nzc5YjFkZGRhOWI2OGVmZTIwNDJjMiIsInNlbGVjdGVkIjoiYzJmYjNlYjgzNDU0NGI4ZGEwNDQ4YmJmMGU1ZjYyNzhhMDQyNDM1OWY3Nzc5YjFkZGRhOWI2OGVmZTIwNDJjMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERpcmVjdERlcGVuZGVuY2llc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
