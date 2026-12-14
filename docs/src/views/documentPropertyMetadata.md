---
fileName: "[documentPropertyMetadata.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentPropertyMetadata.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentProperties](src/views/documentProperties.md)"
---
# readDocPropDefinitions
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
### Returns: Record&lt;string, DocPropDefinition&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The custom definitions keyed by name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c79b9699f0a448153368ef5de7b00b39ae689b679938985417ea8cf2d0a155b2 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = readDocPropDefinitions(body);
// result: Record<string, DocPropDefinition>
```
<!-- /id:example -->
<!-- odm:example-hash:1dd737af3788732bbb29e2399af243f786d8a4a831d81fea5723ac771a1b6cfa -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `findMarker`, `JSON.parse`, `Buffer.from(match[1], "base64").toString`, `Buffer.from`, `isRecord`, `Object.entries`, `name.toLowerCase`, `name.trim`, `isReservedDocPropName`, `Object.hasOwn`, `normalizedNames.has`, `isDefinition`, `normalizedNames.add`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:851ef8ed06dc709d11b5dfb40e6c54a7e7284158d31144fac659b87c992d9649 -->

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


# writeDocPropDefinition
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
<td style="vertical-align: middle; text-align: center;"><code>DocPropDefinition</code></td>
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
const result = writeDocPropDefinition(body, name, definition);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:a0e2a5e50f82b3e4a8c00f54fc4520d81ba360e18b69250e5731d0d589ed9ca5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readDocPropDefinitions`, `name.toLowerCase`, `name.trim`, `isReservedDocPropName`, `Object.hasOwn`, `Object.keys(definitions).some`, `Object.keys`, `isDefinition`, `Buffer.from(JSON.stringify(next)).toString`, `Buffer.from`, `JSON.stringify`, `findMarker`, `body.slice`, `getLineEnding`, `body.endsWith`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:47790d606190377d7caa1263f402a4e9e511c0ace5830816139c616d87ff3cc4 -->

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


# removeDocPropDefinition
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
const result = removeDocPropDefinition(body, name);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:b3f4442890a7619e1513d69a2491227d62b84a3c444c763539b5a0fff98c2de6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readDocPropDefinitions`, `Object.hasOwn`, `findMarker`, `Object.keys`, `Buffer.from(JSON.stringify(definitions)).toString`, `Buffer.from`, `JSON.stringify`, `body.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:dd2715c9e071ead058427eb08cb9ee360628b24ca1cb5af10c04cbf108eed5b2 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWFkRG9jUHJvcERlZmluaXRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGM3Y2I3ZDgxYTAwMzRhNjEwMWUwMDBlMTU2ZGVjMjdiZDEyNmJhMDBkYzAyOGY5YjE4OWY1ZTVjYTM0YTUwNCIsInNlbGVjdGVkIjoiNGM3Y2I3ZDgxYTAwMzRhNjEwMWUwMDBlMTU2ZGVjMjdiZDEyNmJhMDBkYzAyOGY5YjE4OWY1ZTVjYTM0YTUwNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsInNlbGVjdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcERlZmluaXRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcERlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BEZWZpbml0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYmM3OGU3NDFmZDQxN2RhZWZiMTczM2YyYTJkYzNiY2VhNTkxNzA3NmQ0YjgzNzQ1YjgwZjQ5MmRiOTZjMmI0Iiwic2VsZWN0ZWQiOiJiYmM3OGU3NDFmZDQxN2RhZWZiMTczM2YyYTJkYzNiY2VhNTkxNzA3NmQ0YjgzNzQ1YjgwZjQ5MmRiOTZjMmI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BEZWZpbml0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNjVkMmU1ZmJjZDNlYTY3MmM5MzY1MDU5OWJiZmM1MDM0ZjhmMTFlNDY4MzQxZjNkNDI5MzVkYmI5ZmFiYTkwNyIsInNlbGVjdGVkIjoiNjVkMmU1ZmJjZDNlYTY3MmM5MzY1MDU5OWJiZmM1MDM0ZjhmMTFlNDY4MzQxZjNkNDI5MzVkYmI5ZmFiYTkwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcERlZmluaXRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImM3OWI5Njk5ZjBhNDQ4MTUzMzY4ZWY1ZGU3YjAwYjM5YWU2ODliNjc5OTM4OTg1NDE3ZWE4Y2YyZDBhMTU1YjIiLCJzZWxlY3RlZCI6ImM3OWI5Njk5ZjBhNDQ4MTUzMzY4ZWY1ZGU3YjAwYjM5YWU2ODliNjc5OTM4OTg1NDE3ZWE4Y2YyZDBhMTU1YjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcERlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BEZWZpbml0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxZGQ3MzdhZjM3ODg3MzJiYmIyOWUyMzk5YWYyNDNmNzg2ZDhhNGE4MzFkODFmZWE1NzIzYWM3NzFhMWI2Y2ZhIiwic2VsZWN0ZWQiOiIxZGQ3MzdhZjM3ODg3MzJiYmIyOWUyMzk5YWYyNDNmNzg2ZDhhNGE4MzFkODFmZWE1NzIzYWM3NzFhMWI2Y2ZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BEZWZpbml0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6Ijg1MWVmOGVkMDZkYzcwOWQxMWI1ZGZiNDBlNmM1NGE3ZTcyODQxNThkMzExNDRmYWM2NTliODdjOTkyZDk2NDkiLCJzZWxlY3RlZCI6Ijg1MWVmOGVkMDZkYzcwOWQxMWI1ZGZiNDBlNmM1NGE3ZTcyODQxNThkMzExNDRmYWM2NTliODdjOTkyZDk2NDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcERlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJmMmEyNWJmZTU5YWM3Y2MyMjE1ZTE0ZmE3OWNlMjMzMzJmMmY5MmNhZTA2ODM4OWE4MTgwYWUxMzU2NzExMzhmIiwic2VsZWN0ZWQiOiJmMmEyNWJmZTU5YWM3Y2MyMjE1ZTE0ZmE3OWNlMjMzMzJmMmY5MmNhZTA2ODM4OWE4MTgwYWUxMzU2NzExMzhmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BEZWZpbml0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsInNlbGVjdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wRGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjNlNTgyMTRmYjU2ZDc5OTQ0NzYxYThlNDI4NThiMmE1YjFkNzAyNDNkYmFkOWRmMmU5ODViYmY1M2E4NzZhZDYiLCJzZWxlY3RlZCI6IjNlNTgyMTRmYjU2ZDc5OTQ0NzYxYThlNDI4NThiMmE1YjFkNzAyNDNkYmFkOWRmMmU5ODViYmY1M2E4NzZhZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTgiLCJzZWxlY3RlZCI6IjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcERlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDYwZjdlY2VhOTI0YTY1MDhmOWZiZjYzNDc0MmI2ZDVjMzJiZDgzZWIwYWQ4NDg3MjU2YTI0NzJiNmY2NzA3YyIsInNlbGVjdGVkIjoiZDYwZjdlY2VhOTI0YTY1MDhmOWZiZjYzNDc0MmI2ZDVjMzJiZDgzZWIwYWQ4NDg3MjU2YTI0NzJiNmY2NzA3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwic2VsZWN0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcERlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTBlMmE1ZTUwZjgyYjNlNGE4YzAwZjU0ZmM0NTIwZDgxYmEzNjBlMThiNjkyNTBlNTczMWQwZDU4OWVkOWNhNSIsInNlbGVjdGVkIjoiYTBlMmE1ZTUwZjgyYjNlNGE4YzAwZjU0ZmM0NTIwZDgxYmEzNjBlMThiNjkyNTBlNTczMWQwZDU4OWVkOWNhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0Nzc5MGQ2MDYxOTAzNzdkN2NhYTEyNjNmNDAyYTRlOWU1MTFjMGFjZTU4MzA4MTYxMzljNjE2ZDg3ZmYzY2M0Iiwic2VsZWN0ZWQiOiI0Nzc5MGQ2MDYxOTAzNzdkN2NhYTEyNjNmNDAyYTRlOWU1MTFjMGFjZTU4MzA4MTYxMzljNjE2ZDg3ZmYzY2M0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsInNlbGVjdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJzZWxlY3RlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGUwZGYxYThhZjI3ZTkxYzJhMWZlYjBmOTlhM2RmOGE4YTk3NWMwMTc5ZjM1NGM1OTY2YzQ5ZTZlOTliYTE0OCIsInNlbGVjdGVkIjoiMGUwZGYxYThhZjI3ZTkxYzJhMWZlYjBmOTlhM2RmOGE4YTk3NWMwMTc5ZjM1NGM1OTY2YzQ5ZTZlOTliYTE0OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFmOTlhODAxYmI5YTBmZDI2NDAwNTFiYTdjOTFlZWVmN2NhNzBjOTk3MTYxN2Y2ODEzZDgxZjdmMDZmNGU1NmUiLCJzZWxlY3RlZCI6IjFmOTlhODAxYmI5YTBmZDI2NDAwNTFiYTdjOTFlZWVmN2NhNzBjOTk3MTYxN2Y2ODEzZDgxZjdmMDZmNGU1NmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJzZWxlY3RlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImQwYWE0OTUxNjY1MmI0ZjIwOGM5NjYwYzA1ZGZiYWIzZTI4NmI1MjU5NTQxMGZlYjY1YjgwMmFiOTllMGM4NWMiLCJzZWxlY3RlZCI6ImQwYWE0OTUxNjY1MmI0ZjIwOGM5NjYwYzA1ZGZiYWIzZTI4NmI1MjU5NTQxMGZlYjY1YjgwMmFiOTllMGM4NWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImIzZjQ0NDI4OTBhNzYxOWUxNTEzZDY5YTI0OTEyMjdkNjJiODRhM2M0NDRjNzYzNTM5YjVhMGZmZjk4YzJkZTYiLCJzZWxlY3RlZCI6ImIzZjQ0NDI4OTBhNzYxOWUxNTEzZDY5YTI0OTEyMjdkNjJiODRhM2M0NDRjNzYzNTM5YjVhMGZmZjk4YzJkZTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkZDI3MTVjOWUwNzFlYWQwNTg0MjdlYjA4Y2I5ZWUzNjA2MjhiMjRjYTFjYjVhZjEwYzA0Y2JmMTA4ZWVkNWIyIiwic2VsZWN0ZWQiOiJkZDI3MTVjOWUwNzFlYWQwNTg0MjdlYjA4Y2I5ZWUzNjA2MjhiMjRjYTFjYjVhZjEwYzA0Y2JmMTA4ZWVkNWIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI2MzFmNDBiNGQxZDAyZTRkMjY4MDNmYWEwNDUxYTRlZTBjOTAwNDRmM2Y3YzZhMDY5Yjc0NTI0ZDFmZmFiOWQ4Iiwic2VsZWN0ZWQiOiI2MzFmNDBiNGQxZDAyZTRkMjY4MDNmYWEwNDUxYTRlZTBjOTAwNDRmM2Y3YzZhMDY5Yjc0NTI0ZDFmZmFiOWQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4Iiwic2VsZWN0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI0ODRiNDJlMWI1OTNjNjAyY2E1MDI4NDI4Y2MwYTIzZTUwZTI4NjhkNTdlNzEwN2NiYTZhN2Q0Y2IxZmJkNjIwIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmVuZGVyaW5nIGFuZCBpbnRlcmFjdGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6IjllMzQwMjhmYmFiOTZmYjM3MmY0YmMzMGQxMTQxOTVkMTlhMmQzMzNhZjU3MGUzNmUwNzJmNmZkYWU4NjgyZTgiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUmVuZGVyaW5nIHJlbWFpbnMgcHVyZSBhbmQgZWZmZWN0cyBjbGVhbiB1cCB0aGVpciB3b3JrIHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gSG9va3MgZm9sbG93IHRoZSBSdWxlcyBvZiBIb29rcyB3aGVyZSB1c2VkLiIsIi0gWyBdIEJyb3dzZXItb25seSBBUElzIGFyZSBhY2Nlc3NlZCBvbmx5IGluIGEgY29tcGF0aWJsZSBydW50aW1lLiIsIi0gWyBdIEludGVyYWN0aXZlIGNvbnRlbnQgaGFzIGFwcHJvcHJpYXRlIHNlbWFudGljcywgYWNjZXNzaWJsZSBuYW1lcywgYW5kIGtleWJvYXJkIGJlaGF2aW9yLiIsIi0gWyBdIFRlc3RzIGNvdmVyIHVzZXItdmlzaWJsZSBiZWhhdmlvciBhbmQgbGlmZWN5Y2xlIGNoYW5nZXMgd2hlcmUgcmVsZXZhbnQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJldmlldyBhbmQgY29tcGxldGlvbiIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImYzZDgwODFlMWQ0ODliNmRlNWUzODdmNzc5Y2Q1MDExYTMxNDljYzUxY2EyM2MwZmJmYWFmZjYwYTI5MjMyMGQiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gU29sdmVzIGEgY2xlYXJseSBkZWZpbmVkIHVzZXIgb3IgcHJvZHVjdCBuZWVkLiIsIi0gWyBdIEhhcyBhIGZvY3VzZWQgcmVzcG9uc2liaWxpdHk7IHVucmVsYXRlZCBiZWhhdmlvciBsaXZlcyBlbHNld2hlcmUuIiwiLSBbIF0gQVBJIGlzIHVuZGVyc3RhbmRhYmxlIGFuZCBhcHByb3ByaWF0ZWx5IHNtYWxsLiIsIi0gWyBdIE5hbWVzIGRlc2NyaWJlIGludGVudCwgYW5kIHJlcXVpcmVkLCBvcHRpb25hbCwgYW5kIG11dHVhbGx5IGV4Y2x1c2l2ZSBpbnB1dHMgYXJlIGNsZWFyLiIsIi0gWyBdIFRoZSBwdWJsaWMgQVBJIGF2b2lkcyBleHBvc2luZyBpbnRlcm5hbCBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIERlZmF1bHRzIGFyZSBpbnRlbnRpb25hbCBhbmQgZG9jdW1lbnRlZC4iLCItIFsgXSBQdWJsaWMgdHlwZXMgYXJlIGV4cG9ydGVkIHdoZXJlIGNvbnN1bWVycyBuZWVkIHRoZW0uIiwiLSBbIF0gVHlwZXMgcmVqZWN0IGludmFsaWQgY29tYmluYXRpb25zIHdoZXJlIHByYWN0aWNhbC4iLCItIFsgXSBObyB1bm5lY2Vzc2FyeSBgYW55YDsgZXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgdGhlIGJvdW5kYXJ5LiIsIi0gWyBdIEF2b2lkcyB1bm5lY2Vzc2FyeSBkZXBlbmRlbmNpZXMgYW5kIGFic3RyYWN0aW9ucy4iLCItIFsgXSBObyBhdm9pZGFibGUgZHVwbGljYXRpb24gb3Igb3ZlcmVuZ2luZWVyaW5nLiIsIi0gWyBdIERvZXMgbm90IHNpbGVudGx5IHN3YWxsb3cgZXJyb3JzIHRoYXQgbmVlZCB0byBiZSBoYW5kbGVkLiIsIi0gWyBdIEludmFsaWQsIG1pc3NpbmcsIGRlbGF5ZWQsIG9yIHVuYXZhaWxhYmxlIGlucHV0cyBhbmQgcmVjb3ZlcmFibGUgZmFpbHVyZXMgaGF2ZSBkZWZpbmVkIG91dGNvbWVzLCBpbmNsdWRpbmcgdW5hdmFpbGFibGUgcGVybWlzc2lvbnMgb3IgbmV0d29yayBhY2Nlc3Mgd2hlcmUgcmVsZXZhbnQuIiwiLSBbIF0gUmVwZWF0ZWQgYWN0aW9ucyBhbmQgY29uY3VycmVudCB3b3JrIGFyZSBoYW5kbGVkIHNhZmVseSB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIExvZ3MgdXNlZnVsIGRpYWdub3N0aWMgaW5mb3JtYXRpb24gd2l0aG91dCBsZWFraW5nIHNlbnNpdGl2ZSBkYXRhLiIsIi0gWyBdIENsZWFucyB1cCBzdWJzY3JpcHRpb25zLCB0aW1lcnMsIGxpc3RlbmVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gU3RhbGUgYXN5bmNocm9ub3VzIHJlc3VsdHMgY2Fubm90IHVwZGF0ZSBpbnZhbGlkIG9yIHVubW91bnRlZCBzdGF0ZS4iLCItIFsgXSBBbnkgb3B0aW1pemF0aW9uIGlzIGJhc2VkIG9uIGV2aWRlbmNlLCBub3QgYXNzdW1wdGlvbi4iLCItIFsgXSBQZXJmb3JtYW5jZSBpcyBhY2NlcHRhYmxlIGZvciB0aGUgaW50ZW5kZWQgdXNlLiIsIi0gWyBdIFRlc3RzIGNvdmVyIGltcG9ydGFudCBiZWhhdmlvciwgaW5jbHVkaW5nIHJlcGVhdGVkIGFjdGlvbnMgd2hlcmUgcmVsZXZhbnQsIG5vdCBqdXN0IGltcGxlbWVudGF0aW9uLiIsIi0gWyBdIE1vY2tzIGV4dGVybmFsIGRlcGVuZGVuY2llcyBhdCBhIGNsZWFyIGJvdW5kYXJ5LiIsIi0gWyBdIFVzZXMgdXNlci1mYWNpbmcgcXVlcmllcyB3aGVyZSBwb3NzaWJsZS4iLCItIFsgXSBBdm9pZHMgdGVzdGluZyBpbnRlcm5hbCBzdGF0ZSBvciBpbXBsZW1lbnRhdGlvbiBkZXRhaWxzLiIsIi0gWyBdIE5hbWluZyBhbmQgZmlsZSBvcmdhbml6YXRpb24gZm9sbG93IHByb2plY3QgY29udmVudGlvbnMuIiwiLSBbIF0gTm8gZGVhZCBjb2RlLCBkZWJ1ZyBsb2dnaW5nLCBvciB1bnJlbGF0ZWQgY2hhbmdlcy4iLCItIFsgXSBJbXBsZW1lbnRhdGlvbiBpcyBjb21wbGV0ZSBhbmQgcmV2aWV3ZWQuIiwiLSBbIF0gVHlwZSBjaGVja2luZywgbGludGluZywgYW5kIHJlbGV2YW50IHRlc3RzIHBhc3MuIiwiLSBbIF0gRG9jdW1lbnRhdGlvbiBpcyBjdXJyZW50LiIsIi0gWyBdIFJlcXVpcmVtZW50cywgcmVsZXZhbnQgc3RhdGVzLCBjYWxsYmFja3MsIGFuZCBlZGdlIGNhc2VzIGFyZSBkb2N1bWVudGVkIHdpdGggZXhhbXBsZXMgd2hlcmUgdXNlZnVsLiIsIi0gWyBdIERvY3VtZW50cyByZXF1aXJlZCBzZXR1cCwgZGVwZW5kZW5jaWVzLCBhbmQgcGxhdGZvcm0gbGltaXRhdGlvbnMuIiwiLSBbIF0gSW5jbHVkZXMgbWlncmF0aW9uIG5vdGVzIGlmIHRoZSBBUEkgY2hhbmdlcy4iLCItIFsgXSBDaGFuZ2VzIGFyZSBjb21wYXRpYmxlIHdpdGggdGhlIHByb2plY3TigJlzIHJlbGVhc2UgcHJvY2Vzcy4iXX1dfQ -->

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
- [ ] Implementation and documentation are reviewed.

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
