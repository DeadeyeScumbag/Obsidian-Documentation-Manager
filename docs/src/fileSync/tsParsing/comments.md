---
fileName: "[comments.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/comments.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# extractJsDocDescription
---
<!-- id:functionDescription -->
Extracts and normalizes JSDoc descriptions from a property signature.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b8bc1ea9ce8198678265c20292b7227527b53500a4f4e03e36fb7190ed55f048 -->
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
<!-- id:propsTable.signature -->
<tr>
<!-- id:propsTable.signature.name -->
<td style="vertical-align: middle;"><code>signature</code></td>
<!-- /id:propsTable.signature.name -->
<!-- id:propsTable.signature.type -->
<td style="vertical-align: middle; text-align: center;"><code>PropertySignature | undefined</code></td>
<!-- /id:propsTable.signature.type -->
<!-- id:propsTable.signature.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.signature.req -->
<!-- id:propsTable.signature.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.signature.default -->
<!-- id:propsTable.signature.desciption -->
<td style="vertical-align: middle;">The property signature, if available.</td>
<!-- /id:propsTable.signature.desciption -->
</tr>
<!-- /id:propsTable.signature -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The combined description, or an empty string.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:fb09f17747a06775e4a14ebf9e75b9cb8d2cf2fef961f0edd24a1ed26790ee27 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// signature: PropertySignature | undefined (optional) - The property signature, if available.
const result = extractJsDocDescription(signature);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:54d97f0d40645c53d00b8fc14a310fabe4e933a993559587d79543354a35f59a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `signature
      ?.getJsDocs()
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join`, `signature
      ?.getJsDocs()
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter`, `signature
      ?.getJsDocs()
      .map`, `signature
      ?.getJsDocs`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:51f09bc3cf220743f2061f181d9f7209dc65d02cea03b00dde87d9d872e20adc -->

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


# extractParamJsDoc
---
<!-- id:functionDescription -->
Extracts the documentation associated with a parameter symbol.
<!-- /id:functionDescription -->
<!-- odm:description-hash:50c85fd7351d82438c0a9d33a51c720f074431287cf5da3d5bd5f2d475fc87ff -->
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
<!-- id:propsTable.param -->
<tr>
<!-- id:propsTable.param.name -->
<td style="vertical-align: middle;"><code>param</code></td>
<!-- /id:propsTable.param.name -->
<!-- id:propsTable.param.type -->
<td style="vertical-align: middle; text-align: center;"><code>ParameterDeclaration</code></td>
<!-- /id:propsTable.param.type -->
<!-- id:propsTable.param.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.param.req -->
<!-- id:propsTable.param.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.param.default -->
<!-- id:propsTable.param.desciption -->
<td style="vertical-align: middle;">The parameter declaration.</td>
<!-- /id:propsTable.param.desciption -->
</tr>
<!-- /id:propsTable.param -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The normalized description, or an empty string.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:772e5fd13461d52f49f1d6f1c6ab8b43928d38410b8d8d22c961109c6374b308 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// param: ParameterDeclaration (required) - The parameter declaration.
const result = extractParamJsDoc(param);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:9638a8a91e6869200818b050b15c15cb8836ed171c95e52275774752b1585ed0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `param.getSymbol`, `ts
    .displayPartsToString(
      symbol.compilerSymbol.getDocumentationComment(
        param.getProject().getTypeChecker().compilerObject,
      ),
    )
    .replace(/\s+/g, " ")
    .trim`, `ts
    .displayPartsToString(
      symbol.compilerSymbol.getDocumentationComment(
        param.getProject().getTypeChecker().compilerObject,
      ),
    )
    .replace`, `ts
    .displayPartsToString`, `symbol.compilerSymbol.getDocumentationComment`, `param.getProject().getTypeChecker`, `param.getProject`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:13e0a5ce692ecc2410c89186a5557c82cce3c86007c29950083eb0fde0f4e229 -->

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


# extractPropDefinition
---
<!-- id:functionDescription -->
Builds a property definition from a TypeScript symbol.
<!-- /id:functionDescription -->
<!-- odm:description-hash:41a85c904c2904c753c3ec398ec5165d8c1a6370e7033e9dd1cae8cba050ceb1 -->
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
<!-- id:propsTable.property -->
<tr>
<!-- id:propsTable.property.name -->
<td style="vertical-align: middle;"><code>property</code></td>
<!-- /id:propsTable.property.name -->
<!-- id:propsTable.property.type -->
<td style="vertical-align: middle; text-align: center;"><code>TsSymbol</code></td>
<!-- /id:propsTable.property.type -->
<!-- id:propsTable.property.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.property.req -->
<!-- id:propsTable.property.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.property.default -->
<!-- id:propsTable.property.desciption -->
<td style="vertical-align: middle;">The property symbol to inspect.</td>
<!-- /id:propsTable.property.desciption -->
</tr>
<!-- /id:propsTable.property -->
<!-- id:propsTable.fallbackNode -->
<tr>
<!-- id:propsTable.fallbackNode.name -->
<td style="vertical-align: middle;"><code>fallbackNode</code></td>
<!-- /id:propsTable.fallbackNode.name -->
<!-- id:propsTable.fallbackNode.type -->
<td style="vertical-align: middle; text-align: center;"><code>Node<ts.Node></code></td>
<!-- /id:propsTable.fallbackNode.type -->
<!-- id:propsTable.fallbackNode.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fallbackNode.req -->
<!-- id:propsTable.fallbackNode.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fallbackNode.default -->
<!-- id:propsTable.fallbackNode.desciption -->
<td style="vertical-align: middle;">The context to use when the symbol has no value declaration.</td>
<!-- /id:propsTable.fallbackNode.desciption -->
</tr>
<!-- /id:propsTable.fallbackNode -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: PropDefinition
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The property definition with its type, requiredness, and description.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8b117155976dd130ba0efbca632a0205d072fc9b9c573e930c0f5531a638bc0d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// property: TsSymbol (required) - The property symbol to inspect.
// fallbackNode: Node<ts.Node> (required) - The context to use when the symbol has no value declaration.
const result = extractPropDefinition(property, fallbackNode);
// result: PropDefinition
```
<!-- /id:example -->
<!-- odm:example-hash:ddd7d0f70bf2dd40121545cbe575e6e79665251a39f5f83af70944424c4c27d2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `property.getValueDeclaration`, `property.getTypeAtLocation`, `declaration?.asKind`, `normalizeTypeText`, `signature?.getTypeNode()?.getText`, `signature?.getTypeNode`, `property.getName`, `formatResolvedType`, `property.isOptional`, `extractJsDocDescription`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a5c424206c30dd669db30e12e7cc79768b67b406a64678b69ce382b4c9ab537c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`, `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:461d822df662076cfd44cb2abff3e2f6a22e62dd5b5bce3356959b2c932ae31f -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjdjYWI0OTk5NDE4MzVmODc1MjNlYWFjYWMzOWRiMmEyZTk3N2EzNmIxOTQ3YmRhYTk2ZWUxNTEyMzdhMDZlYzciLCJzZWxlY3RlZCI6IjdjYWI0OTk5NDE4MzVmODc1MjNlYWFjYWMzOWRiMmEyZTk3N2EzNmIxOTQ3YmRhYTk2ZWUxNTEyMzdhMDZlYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiOGJjMWVhOWNlODE5ODY3ODI2NWMyMDI5MmI3MjI3NTI3YjUzNTAwYTRmNGUwM2UzNmZiNzE5MGVkNTVmMDQ4Iiwic2VsZWN0ZWQiOiJiOGJjMWVhOWNlODE5ODY3ODI2NWMyMDI5MmI3MjI3NTI3YjUzNTAwYTRmNGUwM2UzNmZiNzE5MGVkNTVmMDQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jRGVzY3JpcHRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiYjBlMTBmYzUyZDIwY2MyYzNiZDI0ZmRmMTRhNGM3NjZhMmY2YjA3ZjczMzU3NDMzNTU4YzI3ZWJmZWNlYWJlIiwic2VsZWN0ZWQiOiJiYjBlMTBmYzUyZDIwY2MyYzNiZDI0ZmRmMTRhNGM3NjZhMmY2YjA3ZjczMzU3NDMzNTU4YzI3ZWJmZWNlYWJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jRGVzY3JpcHRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jRGVzY3JpcHRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmYjA5ZjE3NzQ3YTA2Nzc1ZTRhMTRlYmY5ZTc1YjljYjhkMmNmMmZlZjk2MWYwZWRkMjRhMWVkMjY3OTBlZTI3Iiwic2VsZWN0ZWQiOiJmYjA5ZjE3NzQ3YTA2Nzc1ZTRhMTRlYmY5ZTc1YjljYjhkMmNmMmZlZjk2MWYwZWRkMjRhMWVkMjY3OTBlZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1NGQ5N2YwZDQwNjQ1YzUzZDAwYjhmYzE0YTMxMGZhYmU0ZTkzM2E5OTM1NTk1ODdkNzk1NDMzNTRhMzVmNTlhIiwic2VsZWN0ZWQiOiI1NGQ5N2YwZDQwNjQ1YzUzZDAwYjhmYzE0YTMxMGZhYmU0ZTkzM2E5OTM1NTk1ODdkNzk1NDMzNTRhMzVmNTlhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jRGVzY3JpcHRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTFmMDliYzNjZjIyMDc0M2YyMDYxZjE4MWQ5ZjcyMDlkYzY1ZDAyY2VhMDNiMDBkZGU4N2Q5ZDg3MmUyMGFkYyIsInNlbGVjdGVkIjoiNTFmMDliYzNjZjIyMDc0M2YyMDYxZjE4MWQ5ZjcyMDlkYzY1ZDAyY2VhMDNiMDBkZGU4N2Q5ZDg3MmUyMGFkYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0Rlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0Rlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0Rlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NEZXNjcmlwdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0Rlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmRiNGM1M2RhZjUwY2FmNmFjNmE2ZTEwNjFkNzM1ZDE5YjQwMGM3N2I2ZDg5YmU3ZjJlMTE4Y2UzNzE4NWI0OSIsInNlbGVjdGVkIjoiNmRiNGM1M2RhZjUwY2FmNmFjNmE2ZTEwNjFkNzM1ZDE5YjQwMGM3N2I2ZDg5YmU3ZjJlMTE4Y2UzNzE4NWI0OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjUwYzg1ZmQ3MzUxZDgyNDM4YzBhOWQzM2E1MWM3MjBmMDc0NDMxMjg3Y2Y1ZGEzZDViZDVmMmQ0NzVmYzg3ZmYiLCJzZWxlY3RlZCI6IjUwYzg1ZmQ3MzUxZDgyNDM4YzBhOWQzM2E1MWM3MjBmMDc0NDMxMjg3Y2Y1ZGEzZDViZDVmMmQ0NzVmYzg3ZmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UGFyYW1Kc0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UGFyYW1Kc0RvY1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjVjMDE1OWUzYzAzNDE0N2JkZjY2ZGZiY2RhZDY2N2M4MmFjMzZkMGFhY2VlMDA0MmVlNmZlODk3M2RkMDZiMmUiLCJzZWxlY3RlZCI6IjVjMDE1OWUzYzAzNDE0N2JkZjY2ZGZiY2RhZDY2N2M4MmFjMzZkMGFhY2VlMDA0MmVlNmZlODk3M2RkMDZiMmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UGFyYW1Kc0RvY1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UGFyYW1Kc0RvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc3MmU1ZmQxMzQ2MWQ1MmY0OWYxZDZmMWM2YWI4YjQzOTI4ZDM4NDEwYjhkOGQyMmM5NjExMDljNjM3NGIzMDgiLCJzZWxlY3RlZCI6Ijc3MmU1ZmQxMzQ2MWQ1MmY0OWYxZDZmMWM2YWI4YjQzOTI4ZDM4NDEwYjhkOGQyMmM5NjExMDljNjM3NGIzMDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UGFyYW1Kc0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijk2MzhhOGE5MWU2ODY5MjAwODE4YjA1MGIxNWMxNWNiODgzNmVkMTcxYzk1ZTUyMjc1Nzc0NzUyYjE1ODVlZDAiLCJzZWxlY3RlZCI6Ijk2MzhhOGE5MWU2ODY5MjAwODE4YjA1MGIxNWMxNWNiODgzNmVkMTcxYzk1ZTUyMjc1Nzc0NzUyYjE1ODVlZDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UGFyYW1Kc0RvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxM2UwYTVjZTY5MmVjYzI0MTBjODkxODZhNTU1N2M4MmNjZTNjODYwMDdjMjk5NTAwODNlYjBmZGUwZjRlMjI5Iiwic2VsZWN0ZWQiOiIxM2UwYTVjZTY5MmVjYzI0MTBjODkxODZhNTU1N2M4MmNjZTNjODYwMDdjMjk5NTAwODNlYjBmZGUwZjRlMjI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBhcmFtSnNEb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBhcmFtSnNEb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBhcmFtSnNEb2NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQYXJhbUpzRG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwic2VsZWN0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBhcmFtSnNEb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFByb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdiMmExODk1NjQxMDhlYjg5ODU3MTVkZTkwNTY3MzQzMWJjYmM4YWIyOWJhZDM0Y2VjMzEwN2MzZThmODUxNiIsInNlbGVjdGVkIjoiOTdiMmExODk1NjQxMDhlYjg5ODU3MTVkZTkwNTY3MzQzMWJjYmM4YWIyOWJhZDM0Y2VjMzEwN2MzZThmODUxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQcm9wRGVmaW5pdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0MWE4NWM5MDRjMjkwNGM3NTNjM2VjMzk4ZWM1MTY1ZDhjMWE2MzcwZTcwMzNlOWRkMWNhZThjYmEwNTBjZWIxIiwic2VsZWN0ZWQiOiI0MWE4NWM5MDRjMjkwNGM3NTNjM2VjMzk4ZWM1MTY1ZDhjMWE2MzcwZTcwMzNlOWRkMWNhZThjYmEwNTBjZWIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFByb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFByb3BEZWZpbml0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjIxNjlhMGI2NjNmODVhZTI5ZmFkYzI0OWU3YTIxNTYzNzdlZGZlYzRkMjEwMzFhZjk0OGQ2NWZmMWUwMmJjMCIsInNlbGVjdGVkIjoiNjIxNjlhMGI2NjNmODVhZTI5ZmFkYzI0OWU3YTIxNTYzNzdlZGZlYzRkMjEwMzFhZjk0OGQ2NWZmMWUwMmJjMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQcm9wRGVmaW5pdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2MTc4NDRlOWYxZGI5NmJmMDdhOWMwNzhmMzc3MDIzMDcyNDY2Y2FiNTU4ZDI2YzliMGVlZDc0ZDEzMzg5YWFmIiwic2VsZWN0ZWQiOiI2MTc4NDRlOWYxZGI5NmJmMDdhOWMwNzhmMzc3MDIzMDcyNDY2Y2FiNTU4ZDI2YzliMGVlZDc0ZDEzMzg5YWFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFByb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFByb3BEZWZpbml0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhiMTE3MTU1OTc2ZGQxMzBiYTBlZmJjYTYzMmEwMjA1ZDA3MmZjOWI5YzU3M2U5MzBjMGY1NTMxYTYzOGJjMGQiLCJzZWxlY3RlZCI6IjhiMTE3MTU1OTc2ZGQxMzBiYTBlZmJjYTYzMmEwMjA1ZDA3MmZjOWI5YzU3M2U5MzBjMGY1NTMxYTYzOGJjMGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZGRkN2QwZjcwYmYyZGQ0MDEyMTU0NWNiZTU3NWU2ZTc5NjY1MjUxYTM5ZjVmODNhZjcwOTQ0NDI0YzRjMjdkMiIsInNlbGVjdGVkIjoiZGRkN2QwZjcwYmYyZGQ0MDEyMTU0NWNiZTU3NWU2ZTc5NjY1MjUxYTM5ZjVmODNhZjcwOTQ0NDI0YzRjMjdkMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQcm9wRGVmaW5pdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTVjNDI0MjA2YzMwZGQ2NjlkYjMwZTEyZTdjYzc5NzY4YjY3YjQwNmE2NDY3OGI2OWNlMzgyYjRjOWFiNTM3YyIsInNlbGVjdGVkIjoiYTVjNDI0MjA2YzMwZGQ2NjlkYjMwZTEyZTdjYzc5NzY4YjY3YjQwNmE2NDY3OGI2OWNlMzgyYjRjOWFiNTM3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQcm9wRGVmaW5pdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFByb3BEZWZpbml0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjQ2MWQ4MjJkZjY2MjA3NmNmZDQ0Y2IyYWJmZjNlMmY2YTIyZTYyZGQ1YjViY2UzMzU2OTU5YjJjOTMyYWUzMWYiLCJzZWxlY3RlZCI6IjQ2MWQ4MjJkZjY2MjA3NmNmZDQ0Y2IyYWJmZjNlMmY2YTIyZTYyZGQ1YjViY2UzMzU2OTU5YjJjOTMyYWUzMWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UHJvcERlZmluaXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
