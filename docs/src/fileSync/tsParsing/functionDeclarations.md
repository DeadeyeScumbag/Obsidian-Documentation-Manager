---
fileName: "[functionDeclarations.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/functionDeclarations.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[jsDocGenerator](src/commands/jsDocGenerator.md)"
  - "[jsDocDiagnostics](src/editorFeatures/jsDocDiagnostics.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[healthIssueJsDoc](src/fileSync/tsParsing/healthIssueJsDoc.md)"
  - "[jsDocHealth](src/fileSync/tsParsing/jsDocHealth.md)"
---
# getFunctionJsDocs
---
<!-- id:functionDescription -->
Get the JSDoc blocks attached to a function.
<!-- /id:functionDescription -->
<!-- odm:description-hash:3cc7d822581e18849b5b98150a7d59bf1aa9733f039cf1f0b761bb5c687da804 -->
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
<!-- id:propsTable.node -->
<tr>
<!-- id:propsTable.node.name -->
<td style="vertical-align: middle;"><code>node</code></td>
<!-- /id:propsTable.node.name -->
<!-- id:propsTable.node.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.node.type -->
<!-- id:propsTable.node.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.node.req -->
<!-- id:propsTable.node.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.node.default -->
<!-- id:propsTable.node.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSDoc[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The attached JSDoc blocks.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9cca6e3f46ff180a2c65f4186aab6dd149ed5c58e724676f845b2d687d0e1291 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// node: ExtractedFunctionNode (required) - The function to inspect.
const result = getFunctionJsDocs(node);
// result: JSDoc[]
```
<!-- /id:example -->
<!-- odm:example-hash:1de1b168298d0f6fa19d6dda50d4dc76b238d09ab602c51b14d91e16afb6ec08 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Node.isFunctionDeclaration`, `Node.isMethodDeclaration`, `node.getJsDocs`, `node.getParentIfKind`, `property.getJsDocs`, `variable?.getVariableStatement`, `statement.getDeclarations`, `statement.getJsDocs`, `variable.getChildrenOfKind`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b5fb3985673307a8932dbff99372fde91b006ac0a8c1a03efc073d4391a8873d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->


---
<br>
<br>


# getJsDocParameterName
---
<!-- id:functionDescription -->
Get a parameter tag's full name, including bracketed property paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a32cc7bce410bf0e01dd2efaf7e37e85c032782e72f452bce9cf6bac8772942e -->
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
<!-- id:propsTable.tag -->
<tr>
<!-- id:propsTable.tag.name -->
<td style="vertical-align: middle;"><code>tag</code></td>
<!-- /id:propsTable.tag.name -->
<!-- id:propsTable.tag.type -->
<td style="vertical-align: middle; text-align: center;"><code>JSDocParameterTag</code></td>
<!-- /id:propsTable.tag.type -->
<!-- id:propsTable.tag.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.tag.req -->
<!-- id:propsTable.tag.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.tag.default -->
<!-- id:propsTable.tag.desciption -->
<td style="vertical-align: middle;">The JSDoc parameter tag.</td>
<!-- /id:propsTable.tag.desciption -->
</tr>
<!-- /id:propsTable.tag -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The parameter name.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:0d60f778172550923a59d03ac8da5972dc4b93b1cc77ff0d98640d55b321db3d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// tag: JSDocParameterTag (required) - The JSDoc parameter tag.
const result = getJsDocParameterName(tag);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:49fa6498262bc2a0726063db5975b19c08dbd3f87cdf262e73e1e6a18624ffdb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `tag
    .getSourceFile()
    .getFullText()
    .slice`, `tag
    .getSourceFile()
    .getFullText`, `tag
    .getSourceFile`, `tag.getNameNode().getStart`, `tag.getNameNode`, `text.match`, `tag.getName`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8fec94f8dad0095b4808e02e73dd47d6695ee7d011613bad4ef1f2508f6112f3 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->


---
<br>
<br>


# getFunctionParameterNames
---
<!-- id:functionDescription -->
Get the JSDoc parameter names for a function, including destructured paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:eb92348720e1dd95f901bb258ac2d061828ab7b83bd0b10287a8f6903455298f -->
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
<!-- id:propsTable.node -->
<tr>
<!-- id:propsTable.node.name -->
<td style="vertical-align: middle;"><code>node</code></td>
<!-- /id:propsTable.node.name -->
<!-- id:propsTable.node.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.node.type -->
<!-- id:propsTable.node.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.node.req -->
<!-- id:propsTable.node.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.node.default -->
<!-- id:propsTable.node.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.node.desciption -->
</tr>
<!-- /id:propsTable.node -->
<!-- id:propsTable.docs -->
<tr>
<!-- id:propsTable.docs.name -->
<td style="vertical-align: middle;"><code>docs</code></td>
<!-- /id:propsTable.docs.name -->
<!-- id:propsTable.docs.type -->
<td style="vertical-align: middle; text-align: center;"><code>JSDoc[]</code></td>
<!-- /id:propsTable.docs.type -->
<!-- id:propsTable.docs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docs.req -->
<!-- id:propsTable.docs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docs.default -->
<!-- id:propsTable.docs.desciption -->
<td style="vertical-align: middle;">Existing JSDoc blocks used to resolve destructured names.</td>
<!-- /id:propsTable.docs.desciption -->
</tr>
<!-- /id:propsTable.docs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The expected parameter names.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8195e110d0bcf01f1add7cdcf60779c53ef46ae017124efc9fd6c208c5cca76c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// node: ExtractedFunctionNode (required) - The function to inspect.
// docs: JSDoc[] (required) - Existing JSDoc blocks used to resolve destructured names.
const result = getFunctionParameterNames(node, docs);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:93dcf3ab98c12a4ef34c5997b53c28241e127dfa7dba33324187b84bc4e08193 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `docs
    .flatMap((doc) => doc.getDescendantsOfKind(SyntaxKind.JSDocParameterTag))
    .map`, `docs
    .flatMap`, `node
    .getParameters()
    .filter`, `node
    .getParameters`, `parameters
      .filter((parameter) => Node.isIdentifier(parameter.getNameNode()))
      .map`, `parameters
      .filter`, `documented.flatMap`, `parameters.entries`, `parameter.getNameNode`, `parameter.getName`, `Node.isIdentifier`, `roots.find`, `reservedNames.has`, `reservedNames.add`, `visit`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d4537a3ce3c379c73929117a13dbc1e549f0a16f8a5d0cb806333c767ce69b80 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->


---
<br>
<br>


# getExportedFunctions
---
<!-- id:functionDescription -->
Collects function declarations, function-valued variables, and class members.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a30c494b51c080e88e2c7e24a14f087a75d54f46d55bb0050ba6b5cbf4fa1a35 -->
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
<td style="vertical-align: middle;">The source file to inspect.</td>
<!-- /id:propsTable.sourceFile.desciption -->
</tr>
<!-- /id:propsTable.sourceFile -->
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
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.includeNonExported.default -->
<!-- id:propsTable.includeNonExported.desciption -->
<td style="vertical-align: middle;">Whether to include non-exported functions and members.</td>
<!-- /id:propsTable.includeNonExported.desciption -->
</tr>
<!-- /id:propsTable.includeNonExported -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { name: string; node: ExtractedFunctionNode; }[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The names and nodes of the selected functions.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:92ef6a1187e49989f789f1d0bb683bf3f82b2c42490fd39f8d4813052dcae665 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// sourceFile: SourceFile (required) - The source file to inspect.
// includeNonExported: boolean (optional; default: false) - Whether to include non-exported functions and members.
const result = getExportedFunctions(sourceFile, includeNonExported);
// result: { name: string; node: ExtractedFunctionNode; }[]
```
<!-- /id:example -->
<!-- odm:example-hash:792d2b2efb045bd24bcfe0e0ee0f18850674129900a749d72be1b9eefce69673 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `sourceFile
    .getFunctions()
    .filter((fn) => includeNonExported || fn.isExported())
    .map`, `sourceFile
    .getFunctions()
    .filter`, `sourceFile
    .getFunctions`, `sourceFile
    .getVariableDeclarations()
    .filter((decl) => includeNonExported || decl.isExported())
    .flatMap`, `sourceFile
    .getVariableDeclarations()
    .filter`, `sourceFile
    .getVariableDeclarations`, `sourceFile.getClasses().flatMap`, `sourceFile.getClasses`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:09e1a5a0038089db4d4ecd09a1e0067405d40c1836644b4c21b24a1d97bd4c01 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ0Y2NmZWVhNTM1ZjgxNzFiMzQ4NDc0MzVjNmQ4Yzg5M2Q0NmIzYmM5ZDg1YWUwYjVjMmRlMzZiOGMyNmU3MWUiLCJzZWxlY3RlZCI6IjQ0Y2NmZWVhNTM1ZjgxNzFiMzQ4NDc0MzVjNmQ4Yzg5M2Q0NmIzYmM5ZDg1YWUwYjVjMmRlMzZiOGMyNmU3MWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzY2M3ZDgyMjU4MWUxODg0OWI1Yjk4MTUwYTdkNTliZjFhYTk3MzNmMDM5Y2YxZjBiNzYxYmI1YzY4N2RhODA0Iiwic2VsZWN0ZWQiOiIzY2M3ZDgyMjU4MWUxODg0OWI1Yjk4MTUwYTdkNTliZjFhYTk3MzNmMDM5Y2YxZjBiNzYxYmI1YzY4N2RhODA0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Kc0RvY3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Kc0RvY3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxNzhhNTczZmEzZTdkM2Y4NWExMjEzYTJiMTVhMTZkNWQ4NDVmYzAwOTM4ZjAwZjZjMWNkZWUwMGRlZDBkM2Y0Iiwic2VsZWN0ZWQiOiIxNzhhNTczZmEzZTdkM2Y4NWExMjEzYTJiMTVhMTZkNWQ4NDVmYzAwOTM4ZjAwZjZjMWNkZWUwMGRlZDBkM2Y0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Kc0RvY3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4Yzk4ZjA0NjAzMmFjOTgwMTgxOTExNmU2NGRiM2FjNWQ4YTQyMTJmYWQ4NTIyMDllMjY5MmEyNGRhN2EzYzcxIiwic2VsZWN0ZWQiOiI4Yzk4ZjA0NjAzMmFjOTgwMTgxOTExNmU2NGRiM2FjNWQ4YTQyMTJmYWQ4NTIyMDllMjY5MmEyNGRhN2EzYzcxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Kc0RvY3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5Y2NhNmUzZjQ2ZmYxODBhMmM2NWY0MTg2YWFiNmRkMTQ5ZWQ1YzU4ZTcyNDY3NmY4NDViMmQ2ODdkMGUxMjkxIiwic2VsZWN0ZWQiOiI5Y2NhNmUzZjQ2ZmYxODBhMmM2NWY0MTg2YWFiNmRkMTQ5ZWQ1YzU4ZTcyNDY3NmY4NDViMmQ2ODdkMGUxMjkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Kc0RvY3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxZGUxYjE2ODI5OGQwZjZmYTE5ZDZkZGE1MGQ0ZGM3NmIyMzhkMDlhYjYwMmM1MWIxNGQ5MWUxNmFmYjZlYzA4Iiwic2VsZWN0ZWQiOiIxZGUxYjE2ODI5OGQwZjZmYTE5ZDZkZGE1MGQ0ZGM3NmIyMzhkMDlhYjYwMmM1MWIxNGQ5MWUxNmFmYjZlYzA4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Kc0RvY3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjVmYjM5ODU2NzMzMDdhODkzMmRiZmY5OTM3MmZkZTkxYjAwNmFjMGE4YzFhMDNlZmMwNzNkNDM5MWE4ODczZCIsInNlbGVjdGVkIjoiYjVmYjM5ODU2NzMzMDdhODkzMmRiZmY5OTM3MmZkZTkxYjAwNmFjMGE4YzFhMDNlZmMwNzNkNDM5MWE4ODczZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uSnNEb2NzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uSnNEb2NzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uSnNEb2NzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkpzRG9jc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsInNlbGVjdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uSnNEb2NzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1ldGVyTmFtZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjNkNTI3NGJkNjM2N2UyNjE4MzA3ZWQ3NzEzMDQ1MzFlNWQ2N2I3MDkwZDQwMzg3NzA2YTYyZGE0MjBjOTkwYzQiLCJzZWxlY3RlZCI6IjNkNTI3NGJkNjM2N2UyNjE4MzA3ZWQ3NzEzMDQ1MzFlNWQ2N2I3MDkwZDQwMzg3NzA2YTYyZGE0MjBjOTkwYzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtZXRlck5hbWVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYTMyY2M3YmNlNDEwYmYwZTAxZGQyZWZhZjdlMzdlODVjMDMyNzgyZTcyZjQ1MmJjZTljZjZiYWM4NzcyOTQyZSIsInNlbGVjdGVkIjoiYTMyY2M3YmNlNDEwYmYwZTAxZGQyZWZhZjdlMzdlODVjMDMyNzgyZTcyZjQ1MmJjZTljZjZiYWM4NzcyOTQyZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1ldGVyTmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1ldGVyTmFtZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjEyMDMzODNkNDAxYzE3MWFmNGEwMzQ4NjJkOTgwMjljMTk5OTgxMzNhMmViN2UzYTlhZGI1ZmI0M2EyMGJjNTkiLCJzZWxlY3RlZCI6IjEyMDMzODNkNDAxYzE3MWFmNGEwMzQ4NjJkOTgwMjljMTk5OTgxMzNhMmViN2UzYTlhZGI1ZmI0M2EyMGJjNTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtZXRlck5hbWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtZXRlck5hbWVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1ldGVyTmFtZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1ldGVyTmFtZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwZDYwZjc3ODE3MjU1MDkyM2E1OWQwM2FjOGRhNTk3MmRjNGI5M2IxY2M3N2ZmMGQ5ODY0MGQ1NWIzMjFkYjNkIiwic2VsZWN0ZWQiOiIwZDYwZjc3ODE3MjU1MDkyM2E1OWQwM2FjOGRhNTk3MmRjNGI5M2IxY2M3N2ZmMGQ5ODY0MGQ1NWIzMjFkYjNkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ5ZmE2NDk4MjYyYmMyYTA3MjYwNjNkYjU5NzViMTljMDhkYmQzZjg3Y2RmMjYyZTczZTFlNmExODYyNGZmZGIiLCJzZWxlY3RlZCI6IjQ5ZmE2NDk4MjYyYmMyYTA3MjYwNjNkYjU5NzViMTljMDhkYmQzZjg3Y2RmMjYyZTczZTFlNmExODYyNGZmZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtZXRlck5hbWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtZXRlck5hbWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjhmZWM5NGY4ZGFkMDA5NWI0ODA4ZTAyZTczZGQ0N2Q2Njk1ZWU3ZDAxMTYxM2JhZDRlZjFmMjUwOGY2MTEyZjMiLCJzZWxlY3RlZCI6IjhmZWM5NGY4ZGFkMDA5NWI0ODA4ZTAyZTczZGQ0N2Q2Njk1ZWU3ZDAxMTYxM2JhZDRlZjFmMjUwOGY2MTEyZjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1BhcmFtZXRlck5hbWVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jUGFyYW1ldGVyTmFtZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NQYXJhbWV0ZXJOYW1lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uUGFyYW1ldGVyTmFtZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxNWRlMWRmODI4N2ZmODFlNjUxMTEyZmNhOGM2MGIwYzBmYWU5MWY2MWJiMTA4ZjIzYmRjNzJhOWVhMTgyMjk2Iiwic2VsZWN0ZWQiOiIxNWRlMWRmODI4N2ZmODFlNjUxMTEyZmNhOGM2MGIwYzBmYWU5MWY2MWJiMTA4ZjIzYmRjNzJhOWVhMTgyMjk2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlYjkyMzQ4NzIwZTFkZDk1ZjkwMWJiMjU4YWMyZDA2MTgyOGFiN2I4M2JkMGIxMDI4N2E4ZjY5MDM0NTUyOThmIiwic2VsZWN0ZWQiOiJlYjkyMzQ4NzIwZTFkZDk1ZjkwMWJiMjU4YWMyZDA2MTgyOGFiN2I4M2JkMGIxMDI4N2E4ZjY5MDM0NTUyOThmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uUGFyYW1ldGVyTmFtZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uUGFyYW1ldGVyTmFtZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblBhcmFtZXRlck5hbWVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjFhMGMyMjdiYzE2ZTU4YjEyMTBjYmM0YjlmMDI2NmYzYzNkZTY1MjVkNGJkZGFhY2E5MmEwMTZmM2FjOTY0NTciLCJzZWxlY3RlZCI6IjFhMGMyMjdiYzE2ZTU4YjEyMTBjYmM0YjlmMDI2NmYzYzNkZTY1MjVkNGJkZGFhY2E5MmEwMTZmM2FjOTY0NTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblBhcmFtZXRlck5hbWVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwic2VsZWN0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uUGFyYW1ldGVyTmFtZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiODE5NWUxMTBkMGJjZjAxZjFhZGQ3Y2RjZjYwNzc5YzUzZWY0NmFlMDE3MTI0ZWZjOWZkNmMyMDhjNWNjYTc2YyIsInNlbGVjdGVkIjoiODE5NWUxMTBkMGJjZjAxZjFhZGQ3Y2RjZjYwNzc5YzUzZWY0NmFlMDE3MTI0ZWZjOWZkNmMyMDhjNWNjYTc2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uUGFyYW1ldGVyTmFtZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblBhcmFtZXRlck5hbWVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjkzZGNmM2FiOThjMTJhNGVmMzRjNTk5N2I1M2MyODI0MWUxMjdkZmE3ZGJhMzMzMjQxODdiODRiYzRlMDgxOTMiLCJzZWxlY3RlZCI6IjkzZGNmM2FiOThjMTJhNGVmMzRjNTk5N2I1M2MyODI0MWUxMjdkZmE3ZGJhMzMzMjQxODdiODRiYzRlMDgxOTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblBhcmFtZXRlck5hbWVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDQ1MzdhM2NlM2MzNzljNzM5MjkxMTdhMTNkYmMxZTU0OWYwYTE2ZjhhNWQwY2I4MDYzMzNjNzY3Y2U2OWI4MCIsInNlbGVjdGVkIjoiZDQ1MzdhM2NlM2MzNzljNzM5MjkxMTdhMTNkYmMxZTU0OWYwYTE2ZjhhNWQwY2I4MDYzMzNjNzY3Y2U2OWI4MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uUGFyYW1ldGVyTmFtZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblBhcmFtZXRlck5hbWVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvblBhcmFtZXRlck5hbWVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwic2VsZWN0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25QYXJhbWV0ZXJOYW1lc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg4ZTk0NWQxZGFlZmMwNzFmNDVlMjBjNGU4MTUxMDA3MDkyMDg2Mzk1ZGI2ZmJjODZkYmM2MDg5MDA0YThiZGIiLCJzZWxlY3RlZCI6Ijg4ZTk0NWQxZGFlZmMwNzFmNDVlMjBjNGU4MTUxMDA3MDkyMDg2Mzk1ZGI2ZmJjODZkYmM2MDg5MDA0YThiZGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJhMzBjNDk0YjUxYzA4MGU4OGUyYzdlMjRhMTRmMDg3YTc1ZDU0ZjQ2ZDU1YmIwMDUwYmE2YjVjYmY0ZmExYTM1Iiwic2VsZWN0ZWQiOiJhMzBjNDk0YjUxYzA4MGU4OGUyYzdlMjRhMTRmMDg3YTc1ZDU0ZjQ2ZDU1YmIwMDUwYmE2YjVjYmY0ZmExYTM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jdGlvbnNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZjQzYzIyZGQ1ZWYwODA5NzcxZWZkZTYyNmQxMTM2MjBlNmUzYTQ3ZTE5MTBkNGFmOTQ2ZDBmN2JiMGIwOGRkIiwic2VsZWN0ZWQiOiI3ZjQzYzIyZGQ1ZWYwODA5NzcxZWZkZTYyNmQxMTM2MjBlNmUzYTQ3ZTE5MTBkNGFmOTQ2ZDBmN2JiMGIwOGRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jdGlvbnNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MGJiYmE2Y2YwMjRjNTk1N2IyMTg3MTBlZjkyNmVmYmM5MmM5ZTk1OWIwOTg5YjI5NDcxMmYzZGUwZWQxNzlmIiwic2VsZWN0ZWQiOiI4MGJiYmE2Y2YwMjRjNTk1N2IyMTg3MTBlZjkyNmVmYmM5MmM5ZTk1OWIwOTg5YjI5NDcxMmYzZGUwZWQxNzlmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jdGlvbnNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5MmVmNmExMTg3ZTQ5OTg5Zjc4OWYxZDBiYjY4M2JmM2Y4MmIyYzQyNDkwZmQzOWY4ZDQ4MTMwNTJkY2FlNjY1Iiwic2VsZWN0ZWQiOiI5MmVmNmExMTg3ZTQ5OTg5Zjc4OWYxZDBiYjY4M2JmM2Y4MmIyYzQyNDkwZmQzOWY4ZDQ4MTMwNTJkY2FlNjY1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3OTJkMmIyZWZiMDQ1YmQyNGJjZmUwZTBlZTBmMTg4NTA2NzQxMjk5MDBhNzQ5ZDcyYmUxYjllZWZjZTY5NjczIiwic2VsZWN0ZWQiOiI3OTJkMmIyZWZiMDQ1YmQyNGJjZmUwZTBlZTBmMTg4NTA2NzQxMjk5MDBhNzQ5ZDcyYmUxYjllZWZjZTY5NjczIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhwb3J0ZWRGdW5jdGlvbnNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDllMWE1YTAwMzgwODlkYjRkNGVjZDA5YTFlMDA2NzQwNWQ0MGMxODM2NjQ0YjRjMjFiMjRhMWQ5N2JkNGMwMSIsInNlbGVjdGVkIjoiMDllMWE1YTAwMzgwODlkYjRkNGVjZDA5YTFlMDA2NzQwNWQ0MGMxODM2NjQ0YjRjMjFiMjRhMWQ5N2JkNGMwMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3Rpb25zXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeHBvcnRlZEZ1bmN0aW9uc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsInNlbGVjdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4cG9ydGVkRnVuY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
