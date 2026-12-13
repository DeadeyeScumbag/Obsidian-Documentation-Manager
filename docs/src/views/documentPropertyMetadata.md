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
  - "[documentProperties](src/views/documentProperties.md)"
---
# readDocPropertyDefinitions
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
const result = readDocPropertyDefinitions(body);
// result: Record<string, DocPropertyDefinition>
```
<!-- /id:example -->
<!-- odm:example-hash:9a040a8564975465435359c1000feabc2e783e710f0a20f57b152d961a67aa50 -->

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


# writeDocPropertyDefinition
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
const result = writeDocPropertyDefinition(body, name, definition);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:3aebd1f2558a6b6ac7c946c3f5f1fa8400893e891fdfb7fb07cc9ec4f692b05b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readDocPropertyDefinitions`, `name.toLowerCase`, `name.trim`, `isReservedDocPropertyName`, `Object.hasOwn`, `Object.keys(definitions).some`, `Object.keys`, `isDefinition`, `Buffer.from(JSON.stringify(next)).toString`, `Buffer.from`, `JSON.stringify`, `findMarker`, `body.slice`, `getLineEnding`, `body.endsWith`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f1a4a7de1034124197beff37171c764a80fbd03fac46f068a642042aced0b591 -->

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


# removeDocPropertyDefinition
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
const result = removeDocPropertyDefinition(body, name);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:c193b28780491d3b3c3a8a976c08eb47a9c9b68c76dce29493052d496db42492 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `readDocPropertyDefinitions`, `Object.hasOwn`, `findMarker`, `Object.keys`, `Buffer.from(JSON.stringify(definitions)).toString`, `Buffer.from`, `JSON.stringify`, `body.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:05729810083b8b5068a72dede494598a8c1264221ec50c487e5886dbe10be6d9 -->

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

<!-- odm:excluded-functions:W1sicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9ucyIsIiMgcmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5SZWFkcyBhbmQgdmFsaWRhdGVzIGN1c3RvbSBwcm9wZXJ0eSBkZWZpbml0aW9ucyBlbWJlZGRlZCBpbiBNYXJrZG93bi5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjcwYjU0ODUzZGJmNDg1M2ZjYTJjZjFmZDJkZTJlZWUxNDY2NTk1YjA4MzE1ZDQxZjNjZjNkZDNkMmQyNGI3Y2UgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ib2R5Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmJvZHk8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIE1hcmtkb3duIGJvZHkgY29udGFpbmluZyBvcHRpb25hbCBtZXRhZGF0YS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5IC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBSZWNvcmQmbHQ7c3RyaW5nLCBEb2NQcm9wZXJ0eURlZmluaXRpb24mZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGN1c3RvbSBkZWZpbml0aW9ucyBrZXllZCBieSBuYW1lLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6Yzc5Yjk2OTlmMGE0NDgxNTMzNjhlZjVkZTdiMDBiMzlhZTY4OWI2Nzk5Mzg5ODU0MTdlYThjZjJkMGExNTViMiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IHJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnMoYm9keSk7XG4vLyByZXN1bHQ6IFJlY29yZDxzdHJpbmcsIERvY1Byb3BlcnR5RGVmaW5pdGlvbj5cbmBgYFxuPCEtLSAvaWQ6ZXhhbXBsZSAtLT5cbjwhLS0gb2RtOmV4YW1wbGUtaGFzaDpiNWZlMTZjZDVhYmVmMmVjYzAyNDcyMmQ2MTgzMDJiMDg3MGJhYThmMmIyODg2Y2ZkYjVhM2VkODA4MTgxNmZiIC0tPlxuXG4jIyMgU2lkZSBlZmZlY3RzXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGNhbGxzOiBgZmluZE1hcmtlcmAsIGBKU09OLnBhcnNlYCwgYEJ1ZmZlci5mcm9tKG1hdGNoWzFdLCBcImJhc2U2NFwiKS50b1N0cmluZ2AsIGBCdWZmZXIuZnJvbWAsIGBpc1JlY29yZGAsIGBPYmplY3QuZW50cmllc2AsIGBuYW1lLnRvTG93ZXJDYXNlYCwgYG5hbWUudHJpbWAsIGBpc1Jlc2VydmVkRG9jUHJvcGVydHlOYW1lYCwgYE9iamVjdC5oYXNPd25gLCBgbm9ybWFsaXplZE5hbWVzLmhhc2AsIGBpc0RlZmluaXRpb25gLCBgbm9ybWFsaXplZE5hbWVzLmFkZGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOmI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCB0aHJvdyBtZXNzYWdlczogYFRoZSBNYXJrZG93biBkb2N1bWVudCBoYXMgaW52YWxpZCBPRE0gY3VzdG9tLXByb3BlcnR5IG1ldGFkYXRhLmAuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6ZjJhMjViZmU1OWFjN2NjMjIxNWUxNGZhNzljZTIzMzMyZjJmOTJjYWUwNjgzODlhODE4MGFlMTM1NjcxMTM4ZiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9jb25maWcvZG9jUHJvcGVydGllc2AuIE9ic2VydmVkIHJ1bnRpbWUgcmVmZXJlbmNlczogYEJ1ZmZlcmAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uIiwiIyB3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkFkZHMgYSBjdXN0b20gcHJvcGVydHkgZGVmaW5pdGlvbiB0byBlbWJlZGRlZCBNYXJrZG93biBtZXRhZGF0YS5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTggLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keSAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ib2R5Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmJvZHk8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keS5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIE1hcmtkb3duIGJvZHkuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuYm9keSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-bmFtZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgbmV3IHByb3BlcnR5IG5hbWUuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubmFtZS5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9uIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRlZmluaXRpb24ubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-ZGVmaW5pdGlvbjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9uLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGVmaW5pdGlvbi50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPkRvY1Byb3BlcnR5RGVmaW5pdGlvbjwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9uLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGVmaW5pdGlvbi5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9uLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9uLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kZWZpbml0aW9uLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZGVmaW5pdGlvbi5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgcHJvcGVydHkgZGVmaW5pdGlvbiB0byBhZGQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGVmaW5pdGlvbi5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZGVmaW5pdGlvbiAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogc3RyaW5nXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGJvZHkgd2l0aCB1cGRhdGVkIG1ldGFkYXRhLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6ZDBhYTQ5NTE2NjUyYjRmMjA4Yzk2NjBjMDVkZmJhYjNlMjg2YjUyNTk1NDEwZmViNjViODAyYWI5OWUwYzg1YyAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbmNvbnN0IHJlc3VsdCA9IHdyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb24oYm9keSwgbmFtZSwgZGVmaW5pdGlvbik7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjUwNzEwMDNjMzNkNGRmYWQ4ODg3NmVmZWIwZTJkZjFjNTEwYTc1ZjUwZjQ0N2Q2MGJlZGY5NjgxNDQxNzk2MmQgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGByZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zYCwgYG5hbWUudG9Mb3dlckNhc2VgLCBgbmFtZS50cmltYCwgYGlzUmVzZXJ2ZWREb2NQcm9wZXJ0eU5hbWVgLCBgT2JqZWN0Lmhhc093bmAsIGBPYmplY3Qua2V5cyhkZWZpbml0aW9ucykuc29tZWAsIGBPYmplY3Qua2V5c2AsIGBpc0RlZmluaXRpb25gLCBgQnVmZmVyLmZyb20oSlNPTi5zdHJpbmdpZnkobmV4dCkpLnRvU3RyaW5nYCwgYEJ1ZmZlci5mcm9tYCwgYEpTT04uc3RyaW5naWZ5YCwgYGZpbmRNYXJrZXJgLCBgYm9keS5zbGljZWAsIGBnZXRMaW5lRW5kaW5nYCwgYGJvZHkuZW5kc1dpdGhgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpiNzFlNmVlMzliYjRlMzg1YjE0ODg2Y2QxODkxYzZkNTQyY2I0NjRlZjA5NjE2YzhhYjgwNDA3ZDllOTc3MWIzIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgdGhyb3cgbWVzc2FnZXM6IGBUaGUgT0RNIGN1c3RvbS1wcm9wZXJ0eSBtZXRhZGF0YSBwb3NpdGlvbiBjb3VsZCBub3QgYmUgZGV0ZXJtaW5lZC5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOjYzMWY0MGI0ZDFkMDJlNGQyNjgwM2ZhYTA0NTFhNGVlMGM5MDA0NGYzZjdjNmEwNjliNzQ1MjRkMWZmYWI5ZDggLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBpbXBvcnRzOiBgLi4vY29uZmlnL2RvY1Byb3BlcnRpZXNgLiBPYnNlcnZlZCBydW50aW1lIHJlZmVyZW5jZXM6IGBCdWZmZXJgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo1YWQ3ZTZjMTA3N2U4YjkwMDUwNDJkMzQ2NTEzNDAyMmZjNmViNjc4NmI0ZmM1MGM5MjUyN2RiZmJhOTM2NDQ0IC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdLFsicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb24iLCIjIHJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblJlbW92ZXMgYSBjdXN0b20gcHJvcGVydHkgZGVmaW5pdGlvbiBmcm9tIGVtYmVkZGVkIE1hcmtkb3duIG1ldGFkYXRhLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6MWY5OWE4MDFiYjlhMGZkMjY0MDA1MWJhN2M5MWVlZWY3Y2E3MGM5OTcxNjE3ZjY4MTNkODFmN2YwNmY0ZTU2ZSAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ib2R5IC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmJvZHkubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-Ym9keTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5Lm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keS50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keS5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5LnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5ib2R5LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5LmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYm9keS5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgTWFya2Rvd24gYm9keS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5ib2R5IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubmFtZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5uYW1lPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm5hbWUuZGVmYXVsdCAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT4tPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm5hbWUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5uYW1lLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBwcm9wZXJ0eSBuYW1lIHRvIHJlbW92ZS48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5uYW1lIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBzdHJpbmdcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgYm9keSB3aXRoIHVwZGF0ZWQgbWV0YWRhdGEuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczpkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gcmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb24oYm9keSwgbmFtZSk7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjc4OWIxNGYwMTE3MTgyMDg5ZWNmYWY5NjQ5ZGRhNzJhYmI0NDBjM2NhYTU5N2UzZWMxOTQ4ZjVhODk2OGZlYmYgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGByZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zYCwgYE9iamVjdC5oYXNPd25gLCBgZmluZE1hcmtlcmAsIGBPYmplY3Qua2V5c2AsIGBCdWZmZXIuZnJvbShKU09OLnN0cmluZ2lmeShkZWZpbml0aW9ucykpLnRvU3RyaW5nYCwgYEJ1ZmZlci5mcm9tYCwgYEpTT04uc3RyaW5naWZ5YCwgYGJvZHkuc2xpY2VgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czpkNDVlMDUxMGJhNDlmYzk3MWRlODViZDk5NTk5MmNlYjk4ZWYxNGMyM2ZkMTJhMjM4NmY0MTY4N2IzZjRiMmI2IC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgdGhyb3cgbWVzc2FnZXM6IGBUaGUgT0RNIGN1c3RvbS1wcm9wZXJ0eSBtZXRhZGF0YSBwb3NpdGlvbiBjb3VsZCBub3QgYmUgZGV0ZXJtaW5lZC5gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOjYzMWY0MGI0ZDFkMDJlNGQyNjgwM2ZhYTA0NTFhNGVlMGM5MDA0NGYzZjdjNmEwNjliNzQ1MjRkMWZmYWI5ZDggLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBydW50aW1lIHJlZmVyZW5jZXM6IGBCdWZmZXJgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IC0tPlxuXG4jIyMgQnVnc1xuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTVhMTNkN2NjZjg0MGJjZTQyOTVkOWQ1NDM4ZmQxNTFmNGQ1ZmE1YzM1OWRmMjhmMWQzMTUzMGNjZTQyMTc3OSIsInNlbGVjdGVkIjoiOTVhMTNkN2NjZjg0MGJjZTQyOTVkOWQ1NDM4ZmQxNTFmNGQ1ZmE1YzM1OWRmMjhmMWQzMTUzMGNjZTQyMTc3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsInNlbGVjdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYmM3OGU3NDFmZDQxN2RhZWZiMTczM2YyYTJkYzNiY2VhNTkxNzA3NmQ0YjgzNzQ1YjgwZjQ5MmRiOTZjMmI0Iiwic2VsZWN0ZWQiOiJiYmM3OGU3NDFmZDQxN2RhZWZiMTczM2YyYTJkYzNiY2VhNTkxNzA3NmQ0YjgzNzQ1YjgwZjQ5MmRiOTZjMmI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGQ3MWI3NzMwNzY1NDQxYTlmYTIyNTRlOTNkMGMyOTU4Njc4Mzg3NDA5ODEwYzU5ODUxNWQxZWYzMGE4MGQzZSIsInNlbGVjdGVkIjoiZGQ3MWI3NzMwNzY1NDQxYTlmYTIyNTRlOTNkMGMyOTU4Njc4Mzg3NDA5ODEwYzU5ODUxNWQxZWYzMGE4MGQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImM3OWI5Njk5ZjBhNDQ4MTUzMzY4ZWY1ZGU3YjAwYjM5YWU2ODliNjc5OTM4OTg1NDE3ZWE4Y2YyZDBhMTU1YjIiLCJzZWxlY3RlZCI6ImM3OWI5Njk5ZjBhNDQ4MTUzMzY4ZWY1ZGU3YjAwYjM5YWU2ODliNjc5OTM4OTg1NDE3ZWE4Y2YyZDBhMTU1YjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNWZlMTZjZDVhYmVmMmVjYzAyNDcyMmQ2MTgzMDJiMDg3MGJhYThmMmIyODg2Y2ZkYjVhM2VkODA4MTgxNmZiIiwic2VsZWN0ZWQiOiJiNWZlMTZjZDVhYmVmMmVjYzAyNDcyMmQ2MTgzMDJiMDg3MGJhYThmMmIyODg2Y2ZkYjVhM2VkODA4MTgxNmZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEiLCJzZWxlY3RlZCI6ImI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJmMmEyNWJmZTU5YWM3Y2MyMjE1ZTE0ZmE3OWNlMjMzMzJmMmY5MmNhZTA2ODM4OWE4MTgwYWUxMzU2NzExMzhmIiwic2VsZWN0ZWQiOiJmMmEyNWJmZTU5YWM3Y2MyMjE1ZTE0ZmE3OWNlMjMzMzJmMmY5MmNhZTA2ODM4OWE4MTgwYWUxMzU2NzExMzhmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsInNlbGVjdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImExN2UyNzEwYWZjNTQ2YTYxYmVjYWQ0ZDMzZTE1ZmY1ZWFjYzBhNDE3MTUxZDBlODYxZjBlNDc5ZGZiZjI0N2UiLCJzZWxlY3RlZCI6ImExN2UyNzEwYWZjNTQ2YTYxYmVjYWQ0ZDMzZTE1ZmY1ZWFjYzBhNDE3MTUxZDBlODYxZjBlNDc5ZGZiZjI0N2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTgiLCJzZWxlY3RlZCI6IjcxMjY1ZmU4NTAxMDYzNGE4MTdkYzA0NzBlOTJlZGE5YmI5OTcwZmFmMmJhY2M3ZTk2Y2RlZGMwZTU5OGYwZTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiN2JiMWU5MzdlMGEzY2ZjMTBmNTlmZGI3MTE0MTJiZjQ1ZmU3M2YxZjlmN2EwMjVjNjdjODYyODg3YTg2ZTQyNCIsInNlbGVjdGVkIjoiN2JiMWU5MzdlMGEzY2ZjMTBmNTlmZGI3MTE0MTJiZjQ1ZmU3M2YxZjlmN2EwMjVjNjdjODYyODg3YTg2ZTQyNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwic2VsZWN0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTA3MTAwM2MzM2Q0ZGZhZDg4ODc2ZWZlYjBlMmRmMWM1MTBhNzVmNTBmNDQ3ZDYwYmVkZjk2ODE0NDE3OTYyZCIsInNlbGVjdGVkIjoiNTA3MTAwM2MzM2Q0ZGZhZDg4ODc2ZWZlYjBlMmRmMWM1MTBhNzVmNTBmNDQ3ZDYwYmVkZjk2ODE0NDE3OTYyZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiNzFlNmVlMzliYjRlMzg1YjE0ODg2Y2QxODkxYzZkNTQyY2I0NjRlZjA5NjE2YzhhYjgwNDA3ZDllOTc3MWIzIiwic2VsZWN0ZWQiOiJiNzFlNmVlMzliYjRlMzg1YjE0ODg2Y2QxODkxYzZkNTQyY2I0NjRlZjA5NjE2YzhhYjgwNDA3ZDllOTc3MWIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsInNlbGVjdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJzZWxlY3RlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDUyYmI5YmYwMzZjOWY0MGMxMmFiZDI5ZjEzZTk4YTRmYzJjYWQxNzA0ZDVmZmZlZWI3NDNjYzAxZWQ1Yjk1NyIsInNlbGVjdGVkIjoiZDUyYmI5YmYwMzZjOWY0MGMxMmFiZDI5ZjEzZTk4YTRmYzJjYWQxNzA0ZDVmZmZlZWI3NDNjYzAxZWQ1Yjk1NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjFmOTlhODAxYmI5YTBmZDI2NDAwNTFiYTdjOTFlZWVmN2NhNzBjOTk3MTYxN2Y2ODEzZDgxZjdmMDZmNGU1NmUiLCJzZWxlY3RlZCI6IjFmOTlhODAxYmI5YTBmZDI2NDAwNTFiYTdjOTFlZWVmN2NhNzBjOTk3MTYxN2Y2ODEzZDgxZjdmMDZmNGU1NmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJzZWxlY3RlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImQwYWE0OTUxNjY1MmI0ZjIwOGM5NjYwYzA1ZGZiYWIzZTI4NmI1MjU5NTQxMGZlYjY1YjgwMmFiOTllMGM4NWMiLCJzZWxlY3RlZCI6ImQwYWE0OTUxNjY1MmI0ZjIwOGM5NjYwYzA1ZGZiYWIzZTI4NmI1MjU5NTQxMGZlYjY1YjgwMmFiOTllMGM4NWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc4OWIxNGYwMTE3MTgyMDg5ZWNmYWY5NjQ5ZGRhNzJhYmI0NDBjM2NhYTU5N2UzZWMxOTQ4ZjVhODk2OGZlYmYiLCJzZWxlY3RlZCI6Ijc4OWIxNGYwMTE3MTgyMDg5ZWNmYWY5NjQ5ZGRhNzJhYmI0NDBjM2NhYTU5N2UzZWMxOTQ4ZjVhODk2OGZlYmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2N1bWVudFByb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkNDVlMDUxMGJhNDlmYzk3MWRlODViZDk5NTk5MmNlYjk4ZWYxNGMyM2ZkMTJhMjM4NmY0MTY4N2IzZjRiMmI2Iiwic2VsZWN0ZWQiOiJkNDVlMDUxMGJhNDlmYzk3MWRlODViZDk5NTk5MmNlYjk4ZWYxNGMyM2ZkMTJhMjM4NmY0MTY4N2IzZjRiMmI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI2MzFmNDBiNGQxZDAyZTRkMjY4MDNmYWEwNDUxYTRlZTBjOTAwNDRmM2Y3YzZhMDY5Yjc0NTI0ZDFmZmFiOWQ4Iiwic2VsZWN0ZWQiOiI2MzFmNDBiNGQxZDAyZTRkMjY4MDNmYWEwNDUxYTRlZTBjOTAwNDRmM2Y3YzZhMDY5Yjc0NTI0ZDFmZmFiOWQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY3VtZW50UHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4Iiwic2VsZWN0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jdW1lbnRQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZWExMzk3ZDEyNDBhYjA2Y2JlMWFmZGIzMjRhMjM1MDliMjVhZTE1N2QyODA4OTlmNDU0NDVhZTE5YjUxYzhhIiwic2VsZWN0ZWQiOiI1ZWExMzk3ZDEyNDBhYjA2Y2JlMWFmZGIzMjRhMjM1MDliMjVhZTE1N2QyODA4OTlmNDU0NDVhZTE5YjUxYzhhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsInNlbGVjdGVkIjoiNzBiNTQ4NTNkYmY0ODUzZmNhMmNmMWZkMmRlMmVlZTE0NjY1OTViMDgzMTVkNDFmM2NmM2RkM2QyZDI0YjdjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYmJjNzhlNzQxZmQ0MTdkYWVmYjE3MzNmMmEyZGMzYmNlYTU5MTcwNzZkNGI4Mzc0NWI4MGY0OTJkYjk2YzJiNCIsInNlbGVjdGVkIjoiYmJjNzhlNzQxZmQ0MTdkYWVmYjE3MzNmMmEyZGMzYmNlYTU5MTcwNzZkNGI4Mzc0NWI4MGY0OTJkYjk2YzJiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGQ3MWI3NzMwNzY1NDQxYTlmYTIyNTRlOTNkMGMyOTU4Njc4Mzg3NDA5ODEwYzU5ODUxNWQxZWYzMGE4MGQzZSIsInNlbGVjdGVkIjoiZGQ3MWI3NzMwNzY1NDQxYTlmYTIyNTRlOTNkMGMyOTU4Njc4Mzg3NDA5ODEwYzU5ODUxNWQxZWYzMGE4MGQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzc5Yjk2OTlmMGE0NDgxNTMzNjhlZjVkZTdiMDBiMzlhZTY4OWI2Nzk5Mzg5ODU0MTdlYThjZjJkMGExNTViMiIsInNlbGVjdGVkIjoiYzc5Yjk2OTlmMGE0NDgxNTMzNjhlZjVkZTdiMDBiMzlhZTY4OWI2Nzk5Mzg5ODU0MTdlYThjZjJkMGExNTViMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOWEwNDBhODU2NDk3NTQ2NTQzNTM1OWMxMDAwZmVhYmMyZTc4M2U3MTBmMGEyMGY1N2IxNTJkOTYxYTY3YWE1MCIsInNlbGVjdGVkIjoiOWEwNDBhODU2NDk3NTQ2NTQzNTM1OWMxMDAwZmVhYmMyZTc4M2U3MTBmMGEyMGY1N2IxNTJkOTYxYTY3YWE1MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWREb2NQcm9wZXJ0eURlZmluaXRpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEiLCJzZWxlY3RlZCI6ImI0ZGIwN2VkNWNlNmFkMTRkNDVlY2YwZWU3ODk2MTg2ZTEzNDJkZDBjOWE1YTk0MGRiMmFkNDNjZDhhNGY1YWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcGVydHlEZWZpbml0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImYyYTI1YmZlNTlhYzdjYzIyMTVlMTRmYTc5Y2UyMzMzMmYyZjkyY2FlMDY4Mzg5YTgxODBhZTEzNTY3MTEzOGYiLCJzZWxlY3RlZCI6ImYyYTI1YmZlNTlhYzdjYzIyMTVlMTRmYTc5Y2UyMzMzMmYyZjkyY2FlMDY4Mzg5YTgxODBhZTEzNTY3MTEzOGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZERvY1Byb3BlcnR5RGVmaW5pdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJzZWxlY3RlZCI6IjVhZDdlNmMxMDc3ZThiOTAwNTA0MmQzNDY1MTM0MDIyZmM2ZWI2Nzg2YjRmYzUwYzkyNTI3ZGJmYmE5MzY0NDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkRG9jUHJvcGVydHlEZWZpbml0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVjZGRmMGE4MjdjZTU2NTk1ZjY1NmQyZDQxMGM4OWRmZmI1ZWE3YjJlZWE5OGRkNjJlZTVkMzk3YWVmZjBjNDUiLCJzZWxlY3RlZCI6IjVjZGRmMGE4MjdjZTU2NTk1ZjY1NmQyZDQxMGM4OWRmZmI1ZWE3YjJlZWE5OGRkNjJlZTVkMzk3YWVmZjBjNDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3MTI2NWZlODUwMTA2MzRhODE3ZGMwNDcwZTkyZWRhOWJiOTk3MGZhZjJiYWNjN2U5NmNkZWRjMGU1OThmMGU4Iiwic2VsZWN0ZWQiOiI3MTI2NWZlODUwMTA2MzRhODE3ZGMwNDcwZTkyZWRhOWJiOTk3MGZhZjJiYWNjN2U5NmNkZWRjMGU1OThmMGU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3YmIxZTkzN2UwYTNjZmMxMGY1OWZkYjcxMTQxMmJmNDVmZTczZjFmOWY3YTAyNWM2N2M4NjI4ODdhODZlNDI0Iiwic2VsZWN0ZWQiOiI3YmIxZTkzN2UwYTNjZmMxMGY1OWZkYjcxMTQxMmJmNDVmZTczZjFmOWY3YTAyNWM2N2M4NjI4ODdhODZlNDI0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwic2VsZWN0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzYWViZDFmMjU1OGE2YjZhYzdjOTQ2YzNmNWYxZmE4NDAwODkzZTg5MWZkZmI3ZmIwN2NjOWVjNGY2OTJiMDViIiwic2VsZWN0ZWQiOiIzYWViZDFmMjU1OGE2YjZhYzdjOTQ2YzNmNWYxZmE4NDAwODkzZTg5MWZkZmI3ZmIwN2NjOWVjNGY2OTJiMDViIiwiY29uZmlybWVkIjp0cnVlfSwiW1wid3JpdGVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZjFhNGE3ZGUxMDM0MTI0MTk3YmVmZjM3MTcxYzc2NGE4MGZiZDAzZmFjNDZmMDY4YTY0MjA0MmFjZWQwYjU5MSIsInNlbGVjdGVkIjoiZjFhNGE3ZGUxMDM0MTI0MTk3YmVmZjM3MTcxYzc2NGE4MGZiZDAzZmFjNDZmMDY4YTY0MjA0MmFjZWQwYjU5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsInNlbGVjdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ3cml0ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsInNlbGVjdGVkIjoiNWFkN2U2YzEwNzdlOGI5MDA1MDQyZDM0NjUxMzQwMjJmYzZlYjY3ODZiNGZjNTBjOTI1MjdkYmZiYTkzNjQ0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIndyaXRlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImFmZjdiYjBjYTc5YmQxNzg1YmQ4NmU1NWM4ZjM0NjE3YTkwOWUzY2VkNDRlZWVjMDA4NGFiYTE0MTY0YTU1YWQiLCJzZWxlY3RlZCI6ImFmZjdiYjBjYTc5YmQxNzg1YmQ4NmU1NWM4ZjM0NjE3YTkwOWUzY2VkNDRlZWVjMDA4NGFiYTE0MTY0YTU1YWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWY5OWE4MDFiYjlhMGZkMjY0MDA1MWJhN2M5MWVlZWY3Y2E3MGM5OTcxNjE3ZjY4MTNkODFmN2YwNmY0ZTU2ZSIsInNlbGVjdGVkIjoiMWY5OWE4MDFiYjlhMGZkMjY0MDA1MWJhN2M5MWVlZWY3Y2E3MGM5OTcxNjE3ZjY4MTNkODFmN2YwNmY0ZTU2ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJzZWxlY3RlZCI6IjdkOWU0YzI5NjAzOTI1ZDk2MjUwMjgxMmQwNjc1MTM0Y2Q2NzQ4ZjIxZGZlN2U3MjI3NzAwYzc5MjNhYmQ1ODQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwic2VsZWN0ZWQiOiJkMGFhNDk1MTY2NTJiNGYyMDhjOTY2MGMwNWRmYmFiM2UyODZiNTI1OTU0MTBmZWI2NWI4MDJhYjk5ZTBjODVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImMxOTNiMjg3ODA0OTFkM2IzYzNhOGE5NzZjMDhlYjQ3YTljOWI2OGM3NmRjZTI5NDkzMDUyZDQ5NmRiNDI0OTIiLCJzZWxlY3RlZCI6ImMxOTNiMjg3ODA0OTFkM2IzYzNhOGE5NzZjMDhlYjQ3YTljOWI2OGM3NmRjZTI5NDkzMDUyZDQ5NmRiNDI0OTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjA1NzI5ODEwMDgzYjhiNTA2OGE3MmRlZGU0OTQ1OThhOGMxMjY0MjIxZWM1MGM0ODdlNTg4NmRiZTEwYmU2ZDkiLCJzZWxlY3RlZCI6IjA1NzI5ODEwMDgzYjhiNTA2OGE3MmRlZGU0OTQ1OThhOGMxMjY0MjIxZWM1MGM0ODdlNTg4NmRiZTEwYmU2ZDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVEb2NQcm9wZXJ0eURlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsInNlbGVjdGVkIjoiNjMxZjQwYjRkMWQwMmU0ZDI2ODAzZmFhMDQ1MWE0ZWUwYzkwMDQ0ZjNmN2M2YTA2OWI3NDUyNGQxZmZhYjlkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZURvY1Byb3BlcnR5RGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4Iiwic2VsZWN0ZWQiOiI4ZjBkOGQ3MGNhNDlhMzI3Nzg3NDJmOGNjNWEyNDk0MDhjYTVlMGZlNDAwNzU0YjQ5MDY4ZGY2N2EyOGIzMzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRG9jUHJvcGVydHlEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoiZ2VuZXJpYyIsInNlY3Rpb25zIjpbeyJwYXRoIjpbXSwiaGFzaCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOTUwMDRlN2Q2ZDQwNzQ5MzAzYzNiNTFiZWRmYWQ0M2RiMzczNjVjODU2YmVkMDE2ZTIyYjZkOWE1YWY4NGExNyIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjEuIFNjb3BlIGFuZCBBUEkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJhMTFjYTMwMTZkZGYyNDFiZDVlZDJiMWFlZjY2OGE2NTFhZmRhN2EwYjQ3MGZiYTFhMTE2YTYwYzgxYTRlMmYxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlc3BvbnNpYmlsaXR5LCBzdXBwb3J0ZWQgcnVudGltZSwgaW5wdXRzLCBhbmQgb3V0cHV0cyBhcmUgZG9jdW1lbnRlZC4iLCItIFsgXSBSZXF1aXJlZCBhbmQgb3B0aW9uYWwgaW5wdXRzLCBkZWZhdWx0cywgYW5kIGludmFsaWQgY29tYmluYXRpb25zIGFyZSBjbGVhci4iLCItIFsgXSBQdWJsaWMgdHlwZXMgZGVzY3JpYmUgdGhlIGNvbnRyYWN0IHdpdGhvdXQgdW5uZWNlc3NhcnkgYGFueWAuIiwiLSBbIF0gRXh0ZXJuYWwgZGF0YSBpcyB2YWxpZGF0ZWQgYXQgaXRzIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBCZWhhdmlvciBhbmQgcmVsaWFiaWxpdHkiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJlN2M0YjU1MDkzNWVkMzQ1NGViZDlkYzY5YzA4MmVlZjAyMDRiOTI4NTc4MTViNzgxZGQwMWM2YmI1YzU1NDkxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIE5vcm1hbCwgZW1wdHksIG1pc3NpbmcsIGFuZCBpbnZhbGlkIGlucHV0cyBoYXZlIGRlZmluZWQgb3V0Y29tZXMuIiwiLSBbIF0gU2lkZSBlZmZlY3RzIGFuZCBzdGF0ZSBvd25lcnNoaXAgYXJlIGV4cGxpY2l0OyBpbnB1dHMgYXJlIG5vdCB1bmV4cGVjdGVkbHkgbXV0YXRlZC4iLCItIFsgXSBBc3luYyB3b3JrLCBjYW5jZWxsYXRpb24sIGNvbmN1cnJlbmN5LCBhbmQgY2xlYW51cCBhcmUgY292ZXJlZCBpZiB1c2VkLiIsIi0gWyBdIEVycm9ycyByZWFjaCB0aGUgcmVzcG9uc2libGUgY2FsbGVyIG9yIHVzZXIgd2l0aG91dCBzaWxlbnQgZmFpbHVyZXMuIiwiLSBbIF0gRGlhZ25vc3RpY3MgZG8gbm90IGV4cG9zZSBzZW5zaXRpdmUgdmFsdWVzLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBJbnRlZ3JhdGlvbiBhbmQgcGVyZm9ybWFuY2UiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkNTNhOTlhNzBlYTUxNzAxNDViODEyNDRiZGY1MTU3OTM0MTBkYTAyMGI1MjQyZTBmMzE2NmJjNjVlMzFiOTE3IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIERlcGVuZGVuY2llcyBhbmQgZW52aXJvbm1lbnQgYXNzdW1wdGlvbnMgYXJlIGRvY3VtZW50ZWQgYW5kIGp1c3RpZmllZC4iLCItIFsgXSBFeHBlbnNpdmUgd29yayBpcyBtZWFzdXJlZCB3aXRoIHJlcHJlc2VudGF0aXZlIGlucHV0IHNpemVzLiIsIi0gWyBdIFVJIHNlbWFudGljcywgZm9jdXMsIHRoZW1lcywgYW5kIGFjY2Vzc2liaWxpdHkgYXJlIGNoZWNrZWQgb25seSBpZiB0aGlzIHJlbmRlcnMgVUkuIiwiLSBbIF0gUGxhdGZvcm0tc3BlY2lmaWMgYmVoYXZpb3IgaXMgY2hlY2tlZCBvbmx5IG9uIHN1cHBvcnRlZCBwbGF0Zm9ybXMuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IjQuIFRlc3RpbmcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI1ZjA0ZTZjNDdkNTUwMWIwNzBlMmZiN2M4Y2FmZjA5YmI3ZWIyODZhM2E0NTc0MDMzOGQwNWJjOWQzODQ0MmRjIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIElzb2xhdGVkIHRlc3RzIGNvdmVyIG1lYW5pbmdmdWwgcmVzdWx0cywgaW52YWxpZCBpbnB1dHMsIGFuZCBmYWlsdXJlIGJlaGF2aW9yLiIsIi0gWyBdIEV4dGVybmFsIGRlcGVuZGVuY2llcyBhcmUgbW9ja2VkIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gRXhhbXBsZXMgbWF0Y2ggdGhlIHB1YmxpYyBBUEkgYW5kIHJlbGV2YW50IGNoZWNrcyBwYXNzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGFuZCBkb2N1bWVudGF0aW9uIGFyZSByZXZpZXdlZCBhbmQgYXBwcm92ZWQuIl19LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlbmRlcmluZyByZW1haW5zIHB1cmUgYW5kIGVmZmVjdHMgY2xlYW4gdXAgdGhlaXIgd29yayB3aGVyZSBhcHBsaWNhYmxlLiIsIi0gWyBdIEhvb2tzIGZvbGxvdyB0aGUgUnVsZXMgb2YgSG9va3Mgd2hlcmUgdXNlZC4iLCItIFsgXSBCcm93c2VyLW9ubHkgQVBJcyBhcmUgYWNjZXNzZWQgb25seSBpbiBhIGNvbXBhdGlibGUgcnVudGltZS4iLCItIFsgXSBJbnRlcmFjdGl2ZSBjb250ZW50IGhhcyBhcHByb3ByaWF0ZSBzZW1hbnRpY3MsIGFjY2Vzc2libGUgbmFtZXMsIGFuZCBrZXlib2FyZCBiZWhhdmlvci4iLCItIFsgXSBUZXN0cyBjb3ZlciB1c2VyLXZpc2libGUgYmVoYXZpb3IgYW5kIGxpZmVjeWNsZSBjaGFuZ2VzIHdoZXJlIHJlbGV2YW50LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZXZpZXcgYW5kIGNvbXBsZXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJmM2Q4MDgxZTFkNDg5YjZkZTVlMzg3Zjc3OWNkNTAxMWEzMTQ5Y2M1MWNhMjNjMGZiZmFhZmY2MGEyOTIzMjBkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFNvbHZlcyBhIGNsZWFybHkgZGVmaW5lZCB1c2VyIG9yIHByb2R1Y3QgbmVlZC4iLCItIFsgXSBIYXMgYSBmb2N1c2VkIHJlc3BvbnNpYmlsaXR5OyB1bnJlbGF0ZWQgYmVoYXZpb3IgbGl2ZXMgZWxzZXdoZXJlLiIsIi0gWyBdIEFQSSBpcyB1bmRlcnN0YW5kYWJsZSBhbmQgYXBwcm9wcmlhdGVseSBzbWFsbC4iLCItIFsgXSBOYW1lcyBkZXNjcmliZSBpbnRlbnQsIGFuZCByZXF1aXJlZCwgb3B0aW9uYWwsIGFuZCBtdXR1YWxseSBleGNsdXNpdmUgaW5wdXRzIGFyZSBjbGVhci4iLCItIFsgXSBUaGUgcHVibGljIEFQSSBhdm9pZHMgZXhwb3NpbmcgaW50ZXJuYWwgaW1wbGVtZW50YXRpb24gZGV0YWlscy4iLCItIFsgXSBEZWZhdWx0cyBhcmUgaW50ZW50aW9uYWwgYW5kIGRvY3VtZW50ZWQuIiwiLSBbIF0gUHVibGljIHR5cGVzIGFyZSBleHBvcnRlZCB3aGVyZSBjb25zdW1lcnMgbmVlZCB0aGVtLiIsIi0gWyBdIFR5cGVzIHJlamVjdCBpbnZhbGlkIGNvbWJpbmF0aW9ucyB3aGVyZSBwcmFjdGljYWwuIiwiLSBbIF0gTm8gdW5uZWNlc3NhcnkgYGFueWA7IGV4dGVybmFsIGRhdGEgaXMgdmFsaWRhdGVkIGF0IHRoZSBib3VuZGFyeS4iLCItIFsgXSBBdm9pZHMgdW5uZWNlc3NhcnkgZGVwZW5kZW5jaWVzIGFuZCBhYnN0cmFjdGlvbnMuIiwiLSBbIF0gTm8gYXZvaWRhYmxlIGR1cGxpY2F0aW9uIG9yIG92ZXJlbmdpbmVlcmluZy4iLCItIFsgXSBEb2VzIG5vdCBzaWxlbnRseSBzd2FsbG93IGVycm9ycyB0aGF0IG5lZWQgdG8gYmUgaGFuZGxlZC4iLCItIFsgXSBJbnZhbGlkLCBtaXNzaW5nLCBkZWxheWVkLCBvciB1bmF2YWlsYWJsZSBpbnB1dHMgYW5kIHJlY292ZXJhYmxlIGZhaWx1cmVzIGhhdmUgZGVmaW5lZCBvdXRjb21lcywgaW5jbHVkaW5nIHVuYXZhaWxhYmxlIHBlcm1pc3Npb25zIG9yIG5ldHdvcmsgYWNjZXNzIHdoZXJlIHJlbGV2YW50LiIsIi0gWyBdIFJlcGVhdGVkIGFjdGlvbnMgYW5kIGNvbmN1cnJlbnQgd29yayBhcmUgaGFuZGxlZCBzYWZlbHkgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBMb2dzIHVzZWZ1bCBkaWFnbm9zdGljIGluZm9ybWF0aW9uIHdpdGhvdXQgbGVha2luZyBzZW5zaXRpdmUgZGF0YS4iLCItIFsgXSBDbGVhbnMgdXAgc3Vic2NyaXB0aW9ucywgdGltZXJzLCBsaXN0ZW5lcnMsIGFuZCBhc3luYyB3b3JrLiIsIi0gWyBdIFN0YWxlIGFzeW5jaHJvbm91cyByZXN1bHRzIGNhbm5vdCB1cGRhdGUgaW52YWxpZCBvciB1bm1vdW50ZWQgc3RhdGUuIiwiLSBbIF0gQW55IG9wdGltaXphdGlvbiBpcyBiYXNlZCBvbiBldmlkZW5jZSwgbm90IGFzc3VtcHRpb24uIiwiLSBbIF0gUGVyZm9ybWFuY2UgaXMgYWNjZXB0YWJsZSBmb3IgdGhlIGludGVuZGVkIHVzZS4iLCItIFsgXSBUZXN0cyBjb3ZlciBpbXBvcnRhbnQgYmVoYXZpb3IsIGluY2x1ZGluZyByZXBlYXRlZCBhY3Rpb25zIHdoZXJlIHJlbGV2YW50LCBub3QganVzdCBpbXBsZW1lbnRhdGlvbi4iLCItIFsgXSBNb2NrcyBleHRlcm5hbCBkZXBlbmRlbmNpZXMgYXQgYSBjbGVhciBib3VuZGFyeS4iLCItIFsgXSBVc2VzIHVzZXItZmFjaW5nIHF1ZXJpZXMgd2hlcmUgcG9zc2libGUuIiwiLSBbIF0gQXZvaWRzIHRlc3RpbmcgaW50ZXJuYWwgc3RhdGUgb3IgaW1wbGVtZW50YXRpb24gZGV0YWlscy4iLCItIFsgXSBOYW1pbmcgYW5kIGZpbGUgb3JnYW5pemF0aW9uIGZvbGxvdyBwcm9qZWN0IGNvbnZlbnRpb25zLiIsIi0gWyBdIE5vIGRlYWQgY29kZSwgZGVidWcgbG9nZ2luZywgb3IgdW5yZWxhdGVkIGNoYW5nZXMuIiwiLSBbIF0gSW1wbGVtZW50YXRpb24gaXMgY29tcGxldGUgYW5kIHJldmlld2VkLiIsIi0gWyBdIFR5cGUgY2hlY2tpbmcsIGxpbnRpbmcsIGFuZCByZWxldmFudCB0ZXN0cyBwYXNzLiIsIi0gWyBdIERvY3VtZW50YXRpb24gaXMgY3VycmVudC4iLCItIFsgXSBSZXF1aXJlbWVudHMsIHJlbGV2YW50IHN0YXRlcywgY2FsbGJhY2tzLCBhbmQgZWRnZSBjYXNlcyBhcmUgZG9jdW1lbnRlZCB3aXRoIGV4YW1wbGVzIHdoZXJlIHVzZWZ1bC4iLCItIFsgXSBEb2N1bWVudHMgcmVxdWlyZWQgc2V0dXAsIGRlcGVuZGVuY2llcywgYW5kIHBsYXRmb3JtIGxpbWl0YXRpb25zLiIsIi0gWyBdIEluY2x1ZGVzIG1pZ3JhdGlvbiBub3RlcyBpZiB0aGUgQVBJIGNoYW5nZXMuIiwiLSBbIF0gQ2hhbmdlcyBhcmUgY29tcGF0aWJsZSB3aXRoIHRoZSBwcm9qZWN04oCZcyByZWxlYXNlIHByb2Nlc3MuIl19XX0 -->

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
