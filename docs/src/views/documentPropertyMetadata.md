---
fileName: "[documentPropertyMetadata.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentPropertyMetadata.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# readDocumentPropertyDefinitions
---
<!-- id:functionDescription -->
Reads and validates custom property definitions embedded in Markdown.
<!-- /id:functionDescription -->
<!-- odm:description-hash:70b54853dbf4853fca2cf1fd2de2eee1466595b08315d41f3cf3dd3d2d24b7ce -->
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
<!-- id:propsTable.body -->
<tr>
<!-- id:propsTable.body.name -->
<td style="vertical-align: middle;"><code>body</code></td>
<!-- /id:propsTable.body.name -->
<!-- id:propsTable.body.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.body.type -->
<!-- id:propsTable.body.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.body.req -->
<!-- id:propsTable.body.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.body.default -->
<!-- id:propsTable.body.desciption -->
<td style="vertical-align: middle;">The Markdown body containing optional metadata.</td>
<!-- /id:propsTable.body.desciption -->
</tr>
<!-- /id:propsTable.body -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Record&lt;string, DocPropertyDefinition&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The custom definitions keyed by name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c79b9699f0a448153368ef5de7b00b39ae689b679938985417ea8cf2d0a155b2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// body: string (required) - The Markdown body containing optional metadata.
const result = readDocumentPropertyDefinitions(body);
// result: Record<string, DocPropertyDefinition>
```
<!-- /id:example -->
<!-- odm:example-hash:203996c387bd1130fa464f486801a4c73a3b0458ab408fd99bfcda41d5f81ac7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `findMarker`, `JSON.parse`, `Buffer.from(match[1], "base64").toString`, `Buffer.from`, `isRecord`, `Object.entries`, `name.toLowerCase`, `name.trim`, `isReservedDocPropertyName`, `Object.hasOwn`, `normalizedNames.has`, `isDefinition`, `normalizedNames.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b4db07ed5ce6ad14d45ecf0ee7896186e1342dd0c9a5a940db2ad43cd8a4f5aa -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The Markdown document has invalid ODM custom-property metadata.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:f2a25bfe59ac7cc2215e14fa79ce23332f2f92cae068389a8180ae135671138f -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config/docProperties`. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5ad7e6c1077e8b9005042d3465134022fc6eb6786b4fc50c92527dbfba936444 -->


---
<br>
<br>


# writeDocumentPropertyDefinition
---
<!-- id:functionDescription -->
Adds a custom property definition to embedded Markdown metadata.
<!-- /id:functionDescription -->
<!-- odm:description-hash:71265fe85010634a817dc0470e92eda9bb9970faf2bacc7e96cdedc0e598f0e8 -->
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
<!-- id:propsTable.body -->
<tr>
<!-- id:propsTable.body.name -->
<td style="vertical-align: middle;"><code>body</code></td>
<!-- /id:propsTable.body.name -->
<!-- id:propsTable.body.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.body.type -->
<!-- id:propsTable.body.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.body.req -->
<!-- id:propsTable.body.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.body.default -->
<!-- id:propsTable.body.desciption -->
<td style="vertical-align: middle;">The Markdown body.</td>
<!-- /id:propsTable.body.desciption -->
</tr>
<!-- /id:propsTable.body -->
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;">The new property name.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
<!-- id:propsTable.definition -->
<tr>
<!-- id:propsTable.definition.name -->
<td style="vertical-align: middle;"><code>definition</code></td>
<!-- /id:propsTable.definition.name -->
<!-- id:propsTable.definition.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocPropertyDefinition</code></td>
<!-- /id:propsTable.definition.type -->
<!-- id:propsTable.definition.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.definition.req -->
<!-- id:propsTable.definition.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.definition.default -->
<!-- id:propsTable.definition.desciption -->
<td style="vertical-align: middle;">The property definition to add.</td>
<!-- /id:propsTable.definition.desciption -->
</tr>
<!-- /id:propsTable.definition -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The body with updated metadata.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d0aa49516652b4f208c9660c05dfbab3e286b52595410feb65b802ab99e0c85c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// body: string (required) - The Markdown body.
// name: string (required) - The new property name.
// definition: DocPropertyDefinition (required) - The property definition to add.
const result = writeDocumentPropertyDefinition(body, name, definition);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:4f33ac5833f4c20e1d43ce953a4d9fd816dc523f252d93e84150160525cb98fb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readDocumentPropertyDefinitions`, `name.toLowerCase`, `name.trim`, `isReservedDocPropertyName`, `Object.hasOwn`, `Object.keys(definitions).some`, `Object.keys`, `isDefinition`, `Buffer.from(JSON.stringify(next)).toString`, `Buffer.from`, `JSON.stringify`, `findMarker`, `body.slice`, `body.includes`, `body.endsWith`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ae36e590e6eb827e609dbc123814efc51f50e2824570dce489202989275e243b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The ODM custom-property metadata position could not be determined.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:631f40b4d1d02e4d26803faa0451a4ee0c90044f3f7c6a069b74524d1ffab9d8 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config/docProperties`. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5ad7e6c1077e8b9005042d3465134022fc6eb6786b4fc50c92527dbfba936444 -->


---
<br>
<br>


# removeDocumentPropertyDefinition
---
<!-- id:functionDescription -->
Removes a custom property definition from embedded Markdown metadata.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1f99a801bb9a0fd2640051ba7c91eeef7ca70c9971617f6813d81f7f06f4e56e -->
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
<!-- id:propsTable.body -->
<tr>
<!-- id:propsTable.body.name -->
<td style="vertical-align: middle;"><code>body</code></td>
<!-- /id:propsTable.body.name -->
<!-- id:propsTable.body.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.body.type -->
<!-- id:propsTable.body.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.body.req -->
<!-- id:propsTable.body.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.body.default -->
<!-- id:propsTable.body.desciption -->
<td style="vertical-align: middle;">The Markdown body.</td>
<!-- /id:propsTable.body.desciption -->
</tr>
<!-- /id:propsTable.body -->
<!-- id:propsTable.name -->
<tr>
<!-- id:propsTable.name.name -->
<td style="vertical-align: middle;"><code>name</code></td>
<!-- /id:propsTable.name.name -->
<!-- id:propsTable.name.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.name.type -->
<!-- id:propsTable.name.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.name.req -->
<!-- id:propsTable.name.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.name.default -->
<!-- id:propsTable.name.desciption -->
<td style="vertical-align: middle;">The property name to remove.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The body with updated metadata.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d0aa49516652b4f208c9660c05dfbab3e286b52595410feb65b802ab99e0c85c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// body: string (required) - The Markdown body.
// name: string (required) - The property name to remove.
const result = removeDocumentPropertyDefinition(body, name);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:bf3f7fe8bd17ef388dba78ec32948e41cd38aac136c508db0e5d9e97197774a8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readDocumentPropertyDefinitions`, `Object.hasOwn`, `findMarker`, `Object.keys`, `Buffer.from(JSON.stringify(definitions)).toString`, `Buffer.from`, `JSON.stringify`, `body.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d45e0510ba49fc971de85bd995992ceb98ef14c23fd12a2386f41687b3f4b2b6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The ODM custom-property metadata position could not be determined.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:631f40b4d1d02e4d26803faa0451a4ee0c90044f3f7c6a069b74524d1ffab9d8 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8f0d8d70ca49a32778742f8cc5a249408ca5e0fe400754b49068df67a28b3308 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTVhMTNkN2NjZjg0MGJjZTQyOTVkOWQ1NDM4ZmQxNTFmNGQ1ZmE1YzM1OWRmMjhmMWQzMTUzMGNjZTQyMTc3OSIsInNlbGVjdGVkIjoiOTVhMTNkN2NjZjg0MGJjZTQyOTVkOWQ1NDM4ZmQxNTFmNGQ1ZmE1YzM1OWRmMjhmMWQzMTUzMGNjZTQyMTc3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsInNlbGVjdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYmM3OGU3NDFmZDQxN2RhZWZiMTczM2YyYTJkYzNiY2VhNTkxNzA3NmQ0YjgzNzQ1YjgwZjQ5MmRiOTZjMmI0Iiwic2VsZWN0ZWQiOiJiYmM3OGU3NDFmZDQxN2RhZWZiMTczM2YyYTJkYzNiY2VhNTkxNzA3NmQ0YjgzNzQ1YjgwZjQ5MmRiOTZjMmI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGQ3MWI3NzMwNzY1NDQxYTlmYTIyNTRlOTNkMGMyOTU4Njc4Mzg3NDA5ODEwYzU5ODUxNWQxZWYzMGE4MGQzZSIsInNlbGVjdGVkIjoiZGQ3MWI3NzMwNzY1NDQxYTlmYTIyNTRlOTNkMGMyOTU4Njc4Mzg3NDA5ODEwYzU5ODUxNWQxZWYzMGE4MGQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImM3OWI5Njk5ZjBhNDQ4MTUzMzY4ZWY1ZGU3YjAwYjM5YWU2ODliNjc5OTM4OTg1NDE3ZWE4Y2YyZDBhMTU1YjIiLCJzZWxlY3RlZCI6ImM3OWI5Njk5ZjBhNDQ4MTUzMzY4ZWY1ZGU3YjAwYjM5YWU2ODliNjc5OTM4OTg1NDE3ZWE4Y2YyZDBhMTU1YjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyMDM5OTZjMzg3YmQxMTMwZmE0NjRmNDg2ODAxYTRjNzNhM2IwNDU4YWI0MDhmZDk5YmZjZGE0MWQ1ZjgxYWM3Iiwic2VsZWN0ZWQiOiIyMDM5OTZjMzg3YmQxMTMwZmE0NjRmNDg2ODAxYTRjNzNhM2IwNDU4YWI0MDhmZDk5YmZjZGE0MWQ1ZjgxYWM3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEiLCJzZWxlY3RlZCI6ImI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJmMmEyNWJmZTU5YWM3Y2MyMjE1ZTE0ZmE3OWNlMjMzMzJmMmY5MmNhZTA2ODM4OWE4MTgwYWUxMzU2NzExMzhmIiwic2VsZWN0ZWQiOiJmMmEyNWJmZTU5YWM3Y2MyMjE1ZTE0ZmE3OWNlMjMzMzJmMmY5MmNhZTA2ODM4OWE4MTgwYWUxMzU2NzExMzhmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsInNlbGVjdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImExN2UyNzEwYWZjNTQ2YTYxYmVjYWQ0ZDMzZTE1ZmY1ZWFjYzBhNDE3MTUxZDBlODYxZjBlNDc5ZGZiZjI0N2UiLCJzZWxlY3RlZCI6ImExN2UyNzEwYWZjNTQ2YTYxYmVjYWQ0ZDMzZTE1ZmY1ZWFjYzBhNDE3MTUxZDBlODYxZjBlNDc5ZGZiZjI0N2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTgiLCJzZWxlY3RlZCI6IjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiN2JiMWU5MzdlMGEzY2ZjMTBmNTlmZGI3MTE0MTJiZjQ1ZmU3M2YxZjlmN2EwMjVjNjdjODYyODg3YTg2ZTQyNCIsInNlbGVjdGVkIjoiN2JiMWU5MzdlMGEzY2ZjMTBmNTlmZGI3MTE0MTJiZjQ1ZmU3M2YxZjlmN2EwMjVjNjdjODYyODg3YTg2ZTQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwic2VsZWN0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGYzM2FjNTgzM2Y0YzIwZTFkNDNjZTk1M2E0ZDlmZDgxNmRjNTIzZjI1MmQ5M2U4NDE1MDE2MDUyNWNiOThmYiIsInNlbGVjdGVkIjoiNGYzM2FjNTgzM2Y0YzIwZTFkNDNjZTk1M2E0ZDlmZDgxNmRjNTIzZjI1MmQ5M2U4NDE1MDE2MDUyNWNiOThmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhZTM2ZTU5MGU2ZWI4MjdlNjA5ZGJjMTIzODE0ZWZjNTFmNTBlMjgyNDU3MGRjZTQ4OTIwMjk4OTI3NWUyNDNiIiwic2VsZWN0ZWQiOiJhZTM2ZTU5MGU2ZWI4MjdlNjA5ZGJjMTIzODE0ZWZjNTFmNTBlMjgyNDU3MGRjZTQ4OTIwMjk4OTI3NWUyNDNiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsInNlbGVjdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJzZWxlY3RlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDUyYmI5YmYwMzZjOWY0MGMxMmFiZDI5ZjEzZTk4YTRmYzJjYWQxNzA0ZDVmZmZlZWI3NDNjYzAxZWQ1Yjk1NyIsInNlbGVjdGVkIjoiZDUyYmI5YmYwMzZjOWY0MGMxMmFiZDI5ZjEzZTk4YTRmYzJjYWQxNzA0ZDVmZmZlZWI3NDNjYzAxZWQ1Yjk1NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFmOTlhODAxYmI5YTBmZDI2NDAwNTFiYTdjOTFlZWVmN2NhNzBjOTk3MTYxN2Y2ODEzZDgxZjdmMDZmNGU1NmUiLCJzZWxlY3RlZCI6IjFmOTlhODAxYmI5YTBmZDI2NDAwNTFiYTdjOTFlZWVmN2NhNzBjOTk3MTYxN2Y2ODEzZDgxZjdmMDZmNGU1NmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJzZWxlY3RlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImQwYWE0OTUxNjY1MmI0ZjIwOGM5NjYwYzA1ZGZiYWIzZTI4NmI1MjU5NTQxMGZlYjY1YjgwMmFiOTllMGM4NWMiLCJzZWxlY3RlZCI6ImQwYWE0OTUxNjY1MmI0ZjIwOGM5NjYwYzA1ZGZiYWIzZTI4NmI1MjU5NTQxMGZlYjY1YjgwMmFiOTllMGM4NWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImJmM2Y3ZmU4YmQxN2VmMzg4ZGJhNzhlYzMyOTQ4ZTQxY2QzOGFhYzEzNmM1MDhkYjBlNWQ5ZTk3MTk3Nzc0YTgiLCJzZWxlY3RlZCI6ImJmM2Y3ZmU4YmQxN2VmMzg4ZGJhNzhlYzMyOTQ4ZTQxY2QzOGFhYzEzNmM1MDhkYjBlNWQ5ZTk3MTk3Nzc0YTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkNDVlMDUxMGJhNDlmYzk3MWRlODViZDk5NTk5MmNlYjk4ZWYxNGMyM2ZkMTJhMjM4NmY0MTY4N2IzZjRiMmI2Iiwic2VsZWN0ZWQiOiJkNDVlMDUxMGJhNDlmYzk3MWRlODViZDk5NTk5MmNlYjk4ZWYxNGMyM2ZkMTJhMjM4NmY0MTY4N2IzZjRiMmI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI2MzFmNDBiNGQxZDAyZTRkMjY4MDNmYWEwNDUxYTRlZTBjOTAwNDRmM2Y3YzZhMDY5Yjc0NTI0ZDFmZmFiOWQ4Iiwic2VsZWN0ZWQiOiI2MzFmNDBiNGQxZDAyZTRkMjY4MDNmYWEwNDUxYTRlZTBjOTAwNDRmM2Y3YzZhMDY5Yjc0NTI0ZDFmZmFiOWQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4Iiwic2VsZWN0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
