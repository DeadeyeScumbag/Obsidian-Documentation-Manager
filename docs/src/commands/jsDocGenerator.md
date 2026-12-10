---
fileName: "[jsDocGenerator.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/jsDocGenerator.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[jsDocEdits](src/commands/jsDocEdits.md)"
---
# getMissingJsDocInsertions
---
<!-- id:functionDescription -->
Generates the necessary JSDoc insertions for a given TypeScript source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:949bee2d284a24fbf4e21197b1273dde372e8cb0485cb2f9ec8aa2f321667a82 -->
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
<!-- id:propsTable.sourceText -->
<tr>
<!-- id:propsTable.sourceText.name -->
<td style="vertical-align: middle;"><code>sourceText</code></td>
<!-- /id:propsTable.sourceText.name -->
<!-- id:propsTable.sourceText.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourceText.type -->
<!-- id:propsTable.sourceText.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourceText.req -->
<!-- id:propsTable.sourceText.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourceText.default -->
<!-- id:propsTable.sourceText.desciption -->
<td style="vertical-align: middle;">The source code of the TypeScript file.</td>
<!-- /id:propsTable.sourceText.desciption -->
</tr>
<!-- /id:propsTable.sourceText -->
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>"source.ts"</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The file path of the TypeScript source file.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.includeNonExported -->
<tr>
<!-- id:propsTable.includeNonExported.name -->
<td style="vertical-align: middle;"><code>includeNonExported</code></td>
<!-- /id:propsTable.includeNonExported.name -->
<!-- id:propsTable.includeNonExported.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.includeNonExported.type -->
<!-- id:propsTable.includeNonExported.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeNonExported.req -->
<!-- id:propsTable.includeNonExported.default -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.includeNonExported.default -->
<!-- id:propsTable.includeNonExported.desciption -->
<td style="vertical-align: middle;">Whether to include non-exported functions. t</td>
<!-- /id:propsTable.includeNonExported.desciption -->
</tr>
<!-- /id:propsTable.includeNonExported -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JsDocInsertion[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An array of JSDoc insertions needed for the source file.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9fdaf6f75894ff7f5b10e18d6d7db6bd65915c3d7c99f9682e2bac499b4fe7e2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourceText: string (required) - The source code of the TypeScript file.
// filePath: string (optional; default: "source.ts") - The file path of the TypeScript source file.
// includeNonExported: boolean (optional; default: true) - Whether to include non-exported functions. t
const result = getMissingJsDocInsertions(sourceText, filePath, includeNonExported);
// result: JsDocInsertion[]
```
<!-- /id:example -->
<!-- odm:example-hash:e94c6c3dad9f85a14796983a479f4b578ae7aa269914ec0353676b10d6a9a9b0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `project.createSourceFile`, `sourceText.includes`, `sourceFile.getImportDeclarations`, `declaration.getModuleSpecifierValue`, `declaration.isTypeOnly`, `isSafeModuleName`, `declaration.getDefaultImport`, `declaration.getNamespaceImport`, `declaration
          .getNamedImports()
          .filter((entry) => !entry.isTypeOnly())
          .map`, `declaration
          .getNamedImports()
          .filter`, `declaration
          .getNamedImports`, `binding?.getSymbol`, `imports.set`, `binding.getText`, `getExportedFunctions(
      sourceFile,
      includeNonExported,
    ).flatMap`, `getExportedFunctions`, `functions.flatMap`, `project.removeSourceFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8a857f894c8af61d708fb2c1a84e96fa221d43d918a17a384a86e6ddecf654a2 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/tsParsing/functionDeclarations`, `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9eb60955f3e531e56ea9c10566f939e47d58478356481602d66b9b90b969eada -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRNaXNzaW5nSnNEb2NJbnNlcnRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTk2MjNmOTMyOWQ2NTUyMTQwMTcxY2QyYzBkZDhmNWNiNzRhYTBhYmZhMjNkMzgzYTMxNDNhM2Q0OTU4ZTc1MiIsInNlbGVjdGVkIjoiNTk2MjNmOTMyOWQ2NTUyMTQwMTcxY2QyYzBkZDhmNWNiNzRhYTBhYmZhMjNkMzgzYTMxNDNhM2Q0OTU4ZTc1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTQ5YmVlMmQyODRhMjRmYmY0ZTIxMTk3YjEyNzNkZGUzNzJlOGNiMDQ4NWNiMmY5ZWM4YWEyZjMyMTY2N2E4MiIsInNlbGVjdGVkIjoiOTQ5YmVlMmQyODRhMjRmYmY0ZTIxMTk3YjEyNzNkZGUzNzJlOGNiMDQ4NWNiMmY5ZWM4YWEyZjMyMTY2N2E4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRNaXNzaW5nSnNEb2NJbnNlcnRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRNaXNzaW5nSnNEb2NJbnNlcnRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0TWlzc2luZ0pzRG9jSW5zZXJ0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5NDY5MWQ2M2ZiZmExMDEyNTEyMmIzNDZhNGI2MjIwNWIyMzE5YzdjNTJlYzAxOGQzYjhhMTk1MDY4OThjYzk0Iiwic2VsZWN0ZWQiOiI5NDY5MWQ2M2ZiZmExMDEyNTEyMmIzNDZhNGI2MjIwNWIyMzE5YzdjNTJlYzAxOGQzYjhhMTk1MDY4OThjYzk0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0TWlzc2luZ0pzRG9jSW5zZXJ0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjVhODdkOTZmZDhhZTM2OGQ1ZmNhNTg2NGNiZjJmYWI5NjIxMDNjYTIyMTgxNWM4OTc3ZmFjODZhYWVhNjdiOCIsInNlbGVjdGVkIjoiMjVhODdkOTZmZDhhZTM2OGQ1ZmNhNTg2NGNiZjJmYWI5NjIxMDNjYTIyMTgxNWM4OTc3ZmFjODZhYWVhNjdiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRNaXNzaW5nSnNEb2NJbnNlcnRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjlmZGFmNmY3NTg5NGZmN2Y1YjEwZTE4ZDZkN2RiNmJkNjU5MTVjM2Q3Yzk5Zjk2ODJlMmJhYzQ5OWI0ZmU3ZTIiLCJzZWxlY3RlZCI6IjlmZGFmNmY3NTg5NGZmN2Y1YjEwZTE4ZDZkN2RiNmJkNjU5MTVjM2Q3Yzk5Zjk2ODJlMmJhYzQ5OWI0ZmU3ZTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRNaXNzaW5nSnNEb2NJbnNlcnRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0TWlzc2luZ0pzRG9jSW5zZXJ0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlOTRjNmMzZGFkOWY4NWExNDc5Njk4M2E0NzlmNGI1NzhhZTdhYTI2OTkxNGVjMDM1MzY3NmIxMGQ2YTlhOWIwIiwic2VsZWN0ZWQiOiJlOTRjNmMzZGFkOWY4NWExNDc5Njk4M2E0NzlmNGI1NzhhZTdhYTI2OTkxNGVjMDM1MzY3NmIxMGQ2YTlhOWIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0TWlzc2luZ0pzRG9jSW5zZXJ0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhhODU3Zjg5NGM4YWY2MWQ3MDhmYjJjMWE4NGU5NmZhMjIxZDQzZDkxOGExN2EzODRhODZlNmRkZWNmNjU0YTIiLCJzZWxlY3RlZCI6IjhhODU3Zjg5NGM4YWY2MWQ3MDhmYjJjMWE4NGU5NmZhMjIxZDQzZDkxOGExN2EzODRhODZlNmRkZWNmNjU0YTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRNaXNzaW5nSnNEb2NJbnNlcnRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0TWlzc2luZ0pzRG9jSW5zZXJ0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0TWlzc2luZ0pzRG9jSW5zZXJ0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWViNjA5NTVmM2U1MzFlNTZlYTljMTA1NjZmOTM5ZTQ3ZDU4NDc4MzU2NDgxNjAyZDY2YjliOTBiOTY5ZWFkYSIsInNlbGVjdGVkIjoiOWViNjA5NTVmM2U1MzFlNTZlYTljMTA1NjZmOTM5ZTQ3ZDU4NDc4MzU2NDgxNjAyZDY2YjliOTBiOTY5ZWFkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldE1pc3NpbmdKc0RvY0luc2VydGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
