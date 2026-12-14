---
fileName: "[functions.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/functions.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[jsDocDiagnostics](src/editorFeatures/jsDocDiagnostics.md)"
---
# getArguments
---
<!-- id:functionDescription -->
Extracts positional arguments and object properties from a function.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2258a0a8b642d00f316c00b307774a3712593b74df7ad10fd2a0754ded9fa360 -->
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
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ExtractedArgs[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The extracted argument definitions.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:cbbe1222318c81cc33e1fcf9cd5fd3576b342d3a0dcd3c427ed88ded8dace609 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getArguments(fn);
// result: ExtractedArgs[]
```
<!-- /id:example -->
<!-- odm:example-hash:b15aea6d45ffd36cd122c23d251621a6318f64d43f50ab105957ddb6cb83a6ef -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fn.getParameters().map`, `fn.getParameters`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:964c85c534d5ded6b88ce115ed605c38d4ead8a8624101ec48af08004a6667f0 -->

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


# getFuncDescription
---
<!-- id:functionDescription -->
Gets the description from the last JSDoc block attached to a function.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b973370ac683f20f5833136a7270c6de4402125edd53f6b311ba026d5de047ce -->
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
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The description, or an empty string if none exists.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:810853bd28c654484bf336d0e205753d67a87011440ed7ced3afae3308fda6dc -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncDescription(fn);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:262014519399e57b1e75ea7256e11921b30e4aebec98c1899b32f686ded4cf28 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFuncJsDocs(fn).at(-1)?.getDescription().trim`, `getFuncJsDocs(fn).at(-1)?.getDescription`, `getFuncJsDocs(fn).at`, `getFuncJsDocs`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:db80eefb6ee743ea7ec26c1f59791cd04a4628c0df5074a78f6637c8fdb896d8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDeclarations`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18c507b1a948a88c56626fbf58b35b07fb35b2ecad6e85b42f0d630f1f9425a6 -->



---
<br>
<br>


# getFuncReturnInfo
---
<!-- id:functionDescription -->
Retrieves information about the function's return type, including whether it is asynchronous and whether it has a meaningful value.
<!-- /id:functionDescription -->
<!-- odm:description-hash:79e5fa846b8d34436d21f476ae0e39ffa1ce9fdc42d04fa3521a8055d38e12e2 -->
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
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { asyncResult: boolean; hasValue: boolean; valueType: Type; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An object containing information about the function's return type, including whether it is asynchronous (`asyncResult`), whether it has a meaningful value (`hasValue`), and the resolved type of the return value (`valueType`).
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9e3bbe1cdcce321023fb94c572c5549569074aebdf1f2000c5e5fa59b4f7914b -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncReturnInfo(fn);
// result: { asyncResult: boolean; hasValue: boolean; valueType: Type; }
```
<!-- /id:example -->
<!-- odm:example-hash:8026e4de8b9bd8550e34883e49493a1cbdb43f83a8bedcf081e74f5b04236361 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fn.getReturnType`, `returnType.getAwaitedType`, `returnType.getProperty`, `fn.isAsync`, `then?.getTypeAtLocation(fn).getCallSignatures`, `then?.getTypeAtLocation`, `valueType.isUnion`, `valueType.getUnionTypes`, `types.every`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a47340d7308bfdd1f2e859b64dee0efffc0b1a3e0be6d187f3b81ae23bd2676c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# getFuncDetails
---
<!-- id:functionDescription -->
Collects documented contract details and observations requiring review.
<!-- /id:functionDescription -->
<!-- odm:description-hash:81f10f8046142b7cd4b04d7ef51a9dabbc5d4695df51c21f067cb53f768baea9 -->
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
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: FunctionDetails
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The function's return, side effect, failure, and environment details.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c5070cf8f792d834fc24e5edfded6715dae84ac8d828d94421bc1b293ff884bf -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncDetails(fn);
// result: FunctionDetails
```
<!-- /id:example -->
<!-- odm:example-hash:0cb0a7e5e8ebc9471672412071e5dd74115029caba13c13f59a33bc45456cf38 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFuncJsDocs(fn).flatMap`, `getFuncJsDocs`, `fn.getBody()?.forEachDescendant`, `fn.getBody`, `[...calls].map(inlineCode).join`, `[...calls].map`, `[...throws].map(inlineCode).join`, `[...throws].map`, `comments`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:76a2468a9425a9db63238f0591e53c9a542fb194e411e7e2c7b96a23a4444b0b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# getFuncNotes
---
<!-- id:functionDescription -->
Collects descriptions from JSDoc blocks inside a function body.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9ade83103e7e4ff29339bf4bc120fd0002de6a56f30e3640c74ffa87866e5685 -->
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
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The normalized, nonempty notes.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9af65f519ac10a82262c2a98e3fd875f9e25921a4ef2572ebe2ed09c23985a98 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFuncNotes(fn);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:183905fef835431f8099bb948c0612040905f363acb1daec4cfa91e3750369bd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fn
      .getBody()
      ?.getDescendantsOfKind(SyntaxKind.JSDoc)
      .map((doc) => doc.getDescription().replace(/\s+/g, " ").trim())
      .filter`, `fn
      .getBody()
      ?.getDescendantsOfKind(SyntaxKind.JSDoc)
      .map`, `fn
      .getBody()
      ?.getDescendantsOfKind`, `fn
      .getBody`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:16a589d5f00a2217cfef40247a5d909452c4e6cfecbfca6b26164a133c621d30 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# getUsageExample
---
<!-- id:functionDescription -->
Constructs a call example from a function's parameters and enclosing class.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1de01859c550d4ddd376a21c55183178de2e2551c208732cca2dec920e2f0c6f -->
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
<td style="vertical-align: middle;">The function name to use for non-method calls.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A call expression with placeholder argument names.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:992520b47c49371190d8bdb31aad8e16f532fc042c82233d2e7edcf71b08b90c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getUsageExample(name, fn);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:cc7e69681c1512e2c30978f3dfcc8105dde9d51e54b47e3afe94ef15f04eceab -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `fn
    .getParameters()
    .filter((param) => param.getName() !== "this")
    .map`, `fn
    .getParameters()
    .filter`, `fn
    .getParameters`, `Node.isMethodDeclaration`, `fn.getParentIfKind`, `member?.getParent`, `Node.isClassDeclaration`, `member.isStatic`, `classNode.getName`, `member.getName`, `memberName.startsWith`, `args.join`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ecd2149b7ba7bcee0fd9ad2d18ac83e87b7690bb699dc753975aabb827923974 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# getDetailedUsageExample
---
<!-- id:functionDescription -->
Renders documented examples or an annotated call scaffold.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8cfeee79d1fae1eeac45deaad0e96d2d85b35d1a2e7ba363eea95b4ecd97ffff -->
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
<td style="vertical-align: middle;">The function name.</td>
<!-- /id:propsTable.name.desciption -->
</tr>
<!-- /id:propsTable.name -->
<!-- id:propsTable.fn -->
<tr>
<!-- id:propsTable.fn.name -->
<td style="vertical-align: middle;"><code>fn</code></td>
<!-- /id:propsTable.fn.name -->
<!-- id:propsTable.fn.type -->
<td style="vertical-align: middle; text-align: center;"><code>ExtractedFunctionNode</code></td>
<!-- /id:propsTable.fn.type -->
<!-- id:propsTable.fn.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fn.req -->
<!-- id:propsTable.fn.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fn.default -->
<!-- id:propsTable.fn.desciption -->
<td style="vertical-align: middle;">The function to inspect.</td>
<!-- /id:propsTable.fn.desciption -->
</tr>
<!-- /id:propsTable.fn -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Markdown containing the usage example.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9b278080f4a2a50c2b198d45d4a27f1a4fcb4d66c7e851943e99b215cb316305 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getDetailedUsageExample(name, fn);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:cdce416517e6735fb149b7f1ec7ee2c119cd039e6a2a4caed6cdd3b4fc8775c6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: ```getFuncJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map((tag) => tag.getCommentText()?.trim())
    .filter((example): example is string => !!example)
    .map((example) => {
      const caption = /^<caption>([\s\S]*?)<\/caption>\s*/i.exec(example);
      const content = caption
        ? example.slice(caption[0].length).trim()
        : example;
      if (!content) return "";
      const code = /^ {0,3}(?:`{3,}|~{3,})/m.test(content)
        ? content
        : `\`\`\`ts\n${content}\n\`\`\``;
      return caption ? `${caption[1].trim()}\n\n${code}` : code;
    })
    .filter```, `getFuncJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map((tag) => tag.getCommentText()?.trim())
    .filter((example): example is string => !!example)
    .map`, `getFuncJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map((tag) => tag.getCommentText()?.trim())
    .filter`, `getFuncJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map`, `getFuncJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter`, `getFuncJsDocs(fn)
    .flatMap`, `getFuncJsDocs`, `examples.join`, `fn
    .getParameters()
    .filter`, `fn
    .getParameters`, `Node.isMethodDeclaration`, `fn.getParentIfKind`, `Node.isFunctionDeclaration`, `fn.isDefaultExport`, `path
          .basename(fn.getSourceFile().getFilePath())
          .replace(/\.[^.]+$/, "")
          .replace`, `path
          .basename(fn.getSourceFile().getFilePath())
          .replace`, `path
          .basename`, `fn.getSourceFile().getFilePath`, `fn.getSourceFile`, `/^[A-Z][\w$]*$/.test`, `params.some`, `/\.[jt]sx$/i.test`, `getComponentStructure`, `getReturnedJsx`, `getFuncReturnInfo`, `lines.push`, `getComponentProps`, `structure.lines.join`, `lines.join`, `getUsageExample(name, fn).replace`, `getUsageExample`, `member.isStatic`, `params.map`, `names.add`, `name.split`, `names.has`, `formatResolvedType(valueType, fn).replace`, `formatResolvedType`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9ce579b27bc05005263f0e87b9a261700c15c29b75dec045efe1e13ac8e8a176 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDeclarations`, `ts-morph`, `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:69c096f3db84402d1e961fe61d36f654a0c06284ca4ad597ab72c60b5b9b49e7 -->



---
<br>
<br>


# extractDestructuredParam
---
<!-- id:functionDescription -->
Extracts local properties and external intersections from an object parameter.
<!-- /id:functionDescription -->
<!-- odm:description-hash:48e53bfaced6d2306a2026a04430c8576e9fa6f33efda26e30f440e22f16d84a -->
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
<!-- id:propsTable.type -->
<tr>
<!-- id:propsTable.type.name -->
<td style="vertical-align: middle;"><code>type</code></td>
<!-- /id:propsTable.type.name -->
<!-- id:propsTable.type.type -->
<td style="vertical-align: middle; text-align: center;"><code>Type<ts.Type></code></td>
<!-- /id:propsTable.type.type -->
<!-- id:propsTable.type.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.type.req -->
<!-- id:propsTable.type.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.type.default -->
<!-- id:propsTable.type.desciption -->
<td style="vertical-align: middle;">The resolved parameter type.</td>
<!-- /id:propsTable.type.desciption -->
</tr>
<!-- /id:propsTable.type -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ExtractedProps
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The extracted parameter properties and type information.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:355d84814c0677622e192d727251fe091660b3ce0078107fa6d6a8b168cb3d2c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = extractDestructuredParam(param, type);
// result: ExtractedProps
```
<!-- /id:example -->
<!-- odm:example-hash:c06aeefcb57732bcfc21968803b5d18bda686c73f1acac8bc57254e9cee7d025 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `param.getSourceFile().getFilePath`, `param.getSourceFile`, `type
    .getProperties()
    .filter`, `type
    .getProperties`, `param.getTypeNode()?.getText`, `param.getTypeNode`, `formatResolvedType`, `extractExternalIntersection`, `localProps.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2b7258a6f9ae3118f94baf9e911b2270eeadfe145085366fb8da4026e25e651a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18722d36a6e4ee83a4279ef352a7a9dd8bc89a67f3e2cbf4d14c3adc4832fb87 -->



---
<br>
<br>


# extractPositionalParam
---
<!-- id:functionDescription -->
Extracts a positional parameter's type, default, and description.
<!-- /id:functionDescription -->
<!-- odm:description-hash:48a0a32f1abed4b7c9f86a2540fd971b78e9fbe4ea31dd97b3aca1c52142a6af -->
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
<!-- id:propsTable.type -->
<tr>
<!-- id:propsTable.type.name -->
<td style="vertical-align: middle;"><code>type</code></td>
<!-- /id:propsTable.type.name -->
<!-- id:propsTable.type.type -->
<td style="vertical-align: middle; text-align: center;"><code>Type<ts.Type></code></td>
<!-- /id:propsTable.type.type -->
<!-- id:propsTable.type.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.type.req -->
<!-- id:propsTable.type.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.type.default -->
<!-- id:propsTable.type.desciption -->
<td style="vertical-align: middle;">The resolved parameter type.</td>
<!-- /id:propsTable.type.desciption -->
</tr>
<!-- /id:propsTable.type -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ArgDefinition
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The argument definition.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9a496137e996ba4ce82283b37c65d8c053b2002515904744a2140e90be4c33f6 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = extractPositionalParam(param, type);
// result: ArgDefinition
```
<!-- /id:example -->
<!-- odm:example-hash:6376b8ee2cd012e0df72defd2c3b24c9e062167925fc9a8f39d5cddf0c010375 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `param.getName`, `formatResolvedType`, `param.isOptional`, `param.isRestParameter`, `param.getInitializer()?.getText`, `param.getInitializer`, `extractParamJsDoc`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9c452aa7bdbbea440877598248abc1b436b9be6f32ba1835d3428bb9f12025f6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:18722d36a6e4ee83a4279ef352a7a9dd8bc89a67f3e2cbf4d14c3adc4832fb87 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMmI4OTA4M2M2NTJiMzZhNjcxMTYzNDBhMzczNjVhZGU5MjE2NmFiNTA5M2IwYWU5NTYzMjRjZWRlZmU0NGJkIiwic2VsZWN0ZWQiOiJhMmI4OTA4M2M2NTJiMzZhNjcxMTYzNDBhMzczNjVhZGU5MjE2NmFiNTA5M2IwYWU5NTYzMjRjZWRlZmU0NGJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIyNThhMGE4YjY0MmQwMGYzMTZjMDBiMzA3Nzc0YTM3MTI1OTNiNzRkZjdhZDEwZmQyYTA3NTRkZWQ5ZmEzNjAiLCJzZWxlY3RlZCI6IjIyNThhMGE4YjY0MmQwMGYzMTZjMDBiMzA3Nzc0YTM3MTI1OTNiNzRkZjdhZDEwZmQyYTA3NTRkZWQ5ZmEzNjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwic2VsZWN0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI1ODg5MzI4YTJiZDQ2MDNiNjZiZjBiODMxOWRiMGFlZjZlMjExMjBiNDM4NTM3NWYxNmZmZjk3MDE0NjAwM2MiLCJzZWxlY3RlZCI6ImI1ODg5MzI4YTJiZDQ2MDNiNjZiZjBiODMxOWRiMGFlZjZlMjExMjBiNDM4NTM3NWYxNmZmZjk3MDE0NjAwM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2JiZTEyMjIzMThjODFjYzMzZTFmY2Y5Y2Q1ZmQzNTc2YjM0MmQzYTBkY2QzYzQyN2VkODhkZWQ4ZGFjZTYwOSIsInNlbGVjdGVkIjoiY2JiZTEyMjIzMThjODFjYzMzZTFmY2Y5Y2Q1ZmQzNTc2YjM0MmQzYTBkY2QzYzQyN2VkODhkZWQ4ZGFjZTYwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMTVhZWE2ZDQ1ZmZkMzZjZDEyMmMyM2QyNTE2MjFhNjMxOGY2NGQ0M2Y1MGFiMTA1OTU3ZGRiNmNiODNhNmVmIiwic2VsZWN0ZWQiOiJiMTVhZWE2ZDQ1ZmZkMzZjZDEyMmMyM2QyNTE2MjFhNjMxOGY2NGQ0M2Y1MGFiMTA1OTU3ZGRiNmNiODNhNmVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5NjRjODVjNTM0ZDVkZWQ2Yjg4Y2UxMTVlZDYwNWMzOGQ0ZWFkOGE4NjI0MTAxZWM0OGFmMDgwMDRhNjY2N2YwIiwic2VsZWN0ZWQiOiI5NjRjODVjNTM0ZDVkZWQ2Yjg4Y2UxMTVlZDYwNWMzOGQ0ZWFkOGE4NjI0MTAxZWM0OGFmMDgwMDRhNjY2N2YwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsInNlbGVjdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGVzY3JpcHRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZGUyZTlkMjAxODdkOTk4ZDZiZDk0MmQ4ZWNlMWYwN2I5Mzg1M2ZmMmY3MTQ0NDNjOWVhMDE3ZDdlOTRiMjQyIiwic2VsZWN0ZWQiOiI5ZGUyZTlkMjAxODdkOTk4ZDZiZDk0MmQ4ZWNlMWYwN2I5Mzg1M2ZmMmY3MTQ0NDNjOWVhMDE3ZDdlOTRiMjQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0Rlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImI5NzMzNzBhYzY4M2YyMGY1ODMzMTM2YTcyNzBjNmRlNDQwMjEyNWVkZDUzZjZiMzExYmEwMjZkNWRlMDQ3Y2UiLCJzZWxlY3RlZCI6ImI5NzMzNzBhYzY4M2YyMGY1ODMzMTM2YTcyNzBjNmRlNDQwMjEyNWVkZDUzZjZiMzExYmEwMjZkNWRlMDQ3Y2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGVzY3JpcHRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwic2VsZWN0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0Rlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0Rlc2NyaXB0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGVzY3JpcHRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGVzY3JpcHRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiODEwODUzYmQyOGM2NTQ0ODRiZjMzNmQwZTIwNTc1M2Q2N2E4NzAxMTQ0MGVkN2NlZDNhZmFlMzMwOGZkYTZkYyIsInNlbGVjdGVkIjoiODEwODUzYmQyOGM2NTQ0ODRiZjMzNmQwZTIwNTc1M2Q2N2E4NzAxMTQ0MGVkN2NlZDNhZmFlMzMwOGZkYTZkYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyNjIwMTQ1MTkzOTllNTdiMWU3NWVhNzI1NmUxMTkyMWIzMGU0YWViZWM5OGMxODk5YjMyZjY4NmRlZDRjZjI4Iiwic2VsZWN0ZWQiOiIyNjIwMTQ1MTkzOTllNTdiMWU3NWVhNzI1NmUxMTkyMWIzMGU0YWViZWM5OGMxODk5YjMyZjY4NmRlZDRjZjI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0Rlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0Rlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkYjgwZWVmYjZlZTc0M2VhN2VjMjZjMWY1OTc5MWNkMDRhNDYyOGMwZGY1MDc0YTc4ZjY2MzdjOGZkYjg5NmQ4Iiwic2VsZWN0ZWQiOiJkYjgwZWVmYjZlZTc0M2VhN2VjMjZjMWY1OTc5MWNkMDRhNDYyOGMwZGY1MDc0YTc4ZjY2MzdjOGZkYjg5NmQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0Rlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMThjNTA3YjFhOTQ4YTg4YzU2NjI2ZmJmNThiMzViMDdmYjM1YjJlY2FkNmU4NWI0MmYwZDYzMGYxZjk0MjVhNiIsInNlbGVjdGVkIjoiMThjNTA3YjFhOTQ4YTg4YzU2NjI2ZmJmNThiMzViMDdmYjM1YjJlY2FkNmU4NWI0MmYwZDYzMGYxZjk0MjVhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXNjcmlwdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjQ4MzYwMmYwMzhiYmE1YWFjZGUzOTk4YWFiNzg2NmM1OGQ0MmQ4MmEyNzk1YzVjNGE1MjIxZTc4MTY4MGE2YTgiLCJzZWxlY3RlZCI6IjQ4MzYwMmYwMzhiYmE1YWFjZGUzOTk4YWFiNzg2NmM1OGQ0MmQ4MmEyNzk1YzVjNGE1MjIxZTc4MTY4MGE2YTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3OWU1ZmE4NDZiOGQzNDQzNmQyMWY0NzZhZTBlMzlmZmExY2U5ZmRjNDJkMDRmYTM1MjFhODA1NWQzOGUxMmUyIiwic2VsZWN0ZWQiOiI3OWU1ZmE4NDZiOGQzNDQzNmQyMWY0NzZhZTBlMzlmZmExY2U5ZmRjNDJkMDRmYTM1MjFhODA1NWQzOGUxMmUyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1JldHVybkluZm9cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1JldHVybkluZm9cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwic2VsZWN0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1JldHVybkluZm9cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZThkM2I5Yjg1YjRiZTljMWEzZmJkZDFkMTQ4ZDNiMjFmYzNkZWU2ZGQ4MTlhZDIxNGY1MzcyOTExYjgzZTRjIiwic2VsZWN0ZWQiOiI4ZThkM2I5Yjg1YjRiZTljMWEzZmJkZDFkMTQ4ZDNiMjFmYzNkZWU2ZGQ4MTlhZDIxNGY1MzcyOTExYjgzZTRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1JldHVybkluZm9cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5ZTNiYmUxY2RjY2UzMjEwMjNmYjk0YzU3MmM1NTQ5NTY5MDc0YWViZGYxZjIwMDBjNWU1ZmE1OWI0Zjc5MTRiIiwic2VsZWN0ZWQiOiI5ZTNiYmUxY2RjY2UzMjEwMjNmYjk0YzU3MmM1NTQ5NTY5MDc0YWViZGYxZjIwMDBjNWU1ZmE1OWI0Zjc5MTRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1JldHVybkluZm9cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4MDI2ZTRkZThiOWJkODU1MGUzNDg4M2U0OTQ5M2ExY2JkYjQzZjgzYThiZWRjZjA4MWU3NGY1YjA0MjM2MzYxIiwic2VsZWN0ZWQiOiI4MDI2ZTRkZThiOWJkODU1MGUzNDg4M2U0OTQ5M2ExY2JkYjQzZjgzYThiZWRjZjA4MWU3NGY1YjA0MjM2MzYxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY1JldHVybkluZm9cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTQ3MzQwZDczMDhiZmRkMWYyZTg1OWI2NGRlZTBlZmZmYzBiMWEzZTBiZTZkMTg3ZjNiODFhZTIzYmQyNjc2YyIsInNlbGVjdGVkIjoiYTQ3MzQwZDczMDhiZmRkMWYyZTg1OWI2NGRlZTBlZmZmYzBiMWEzZTBiZTZkMTg3ZjNiODFhZTIzYmQyNjc2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNSZXR1cm5JbmZvXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNSZXR1cm5JbmZvXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNSZXR1cm5JbmZvXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jUmV0dXJuSW5mb1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNSZXR1cm5JbmZvXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWFiMWI5YjAzOTJiZjc2YjUyNDkzZDFhMTMxOTFhOWQ0MGUwZTcxNjc0NmFjN2JlY2U2MDY4NDAxZmE0Y2VmZCIsInNlbGVjdGVkIjoiNWFiMWI5YjAzOTJiZjc2YjUyNDkzZDFhMTMxOTFhOWQ0MGUwZTcxNjc0NmFjN2JlY2U2MDY4NDAxZmE0Y2VmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjgxZjEwZjgwNDYxNDJiN2NkNGIwNGQ3ZWY1MWE5ZGFiYmM1ZDQ2OTVkZjUxYzIxZjA2N2NiNTNmNzY4YmFlYTkiLCJzZWxlY3RlZCI6IjgxZjEwZjgwNDYxNDJiN2NkNGIwNGQ3ZWY1MWE5ZGFiYmM1ZDQ2OTVkZjUxYzIxZjA2N2NiNTNmNzY4YmFlYTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGV0YWlsc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGV0YWlsc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjE4MmFjYjliY2E0Y2E1ZGJhZjZhY2RkYTAyNGVjZjc1OTYwMzJjZmM1OWFhNjAyYzJiYzFkOTBlZmFmMzdhZWUiLCJzZWxlY3RlZCI6IjE4MmFjYjliY2E0Y2E1ZGJhZjZhY2RkYTAyNGVjZjc1OTYwMzJjZmM1OWFhNjAyYzJiYzFkOTBlZmFmMzdhZWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGV0YWlsc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImEzYWI0ZjY5YjI4OWFjNGMzMzYwNDI3MTEzZjQ5N2VlNGViZjlhZTdjYzM3ODY5YTJjNWRmNTdhZWRmMzA4ZDYiLCJzZWxlY3RlZCI6ImEzYWI0ZjY5YjI4OWFjNGMzMzYwNDI3MTEzZjQ5N2VlNGViZjlhZTdjYzM3ODY5YTJjNWRmNTdhZWRmMzA4ZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGV0YWlsc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImM1MDcwY2Y4Zjc5MmQ4MzRmYzI0ZTVlZGZkZWQ2NzE1ZGFlODRhYzhkODI4ZDk0NDIxYmMxYjI5M2ZmODg0YmYiLCJzZWxlY3RlZCI6ImM1MDcwY2Y4Zjc5MmQ4MzRmYzI0ZTVlZGZkZWQ2NzE1ZGFlODRhYzhkODI4ZDk0NDIxYmMxYjI5M2ZmODg0YmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGV0YWlsc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjBjYjBhN2U1ZThlYmM5NDcxNjcyNDEyMDcxZTVkZDc0MTE1MDI5Y2FiYTEzYzEzZjU5YTMzYmM0NTQ1NmNmMzgiLCJzZWxlY3RlZCI6IjBjYjBhN2U1ZThlYmM5NDcxNjcyNDEyMDcxZTVkZDc0MTE1MDI5Y2FiYTEzYzEzZjU5YTMzYmM0NTQ1NmNmMzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jRGV0YWlsc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3NmEyNDY4YTk0MjVhOWRiNjMyMzhmMDU5MWU1M2M5YTU0MmZiMTk0ZTQxMWU3ZTJjN2I5NmEyM2E0NDQ0YjBiIiwic2VsZWN0ZWQiOiI3NmEyNDY4YTk0MjVhOWRiNjMyMzhmMDU5MWU1M2M5YTU0MmZiMTk0ZTQxMWU3ZTJjN2I5NmEyM2E0NDQ0YjBiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0RldGFpbHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0RldGFpbHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0RldGFpbHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNEZXRhaWxzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2Iiwic2VsZWN0ZWQiOiI1NDVlYTUzODQ2MTAwM2VmZGM4YzgxYzI0NDUzMWIwMDNmNmYyNmNmY2NmNmMwMDczYjMyMzlmZGVkZjQ5NDQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY0RldGFpbHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY05vdGVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZThjMWI4NjNiOWVmYjhiOTc4ZDZmYTUzNTJkYTQ5YmY1YjZjODRmYjBhYjYzM2E4YTVmZTA1ZGYyNzM3MDUzMiIsInNlbGVjdGVkIjoiZThjMWI4NjNiOWVmYjhiOTc4ZDZmYTUzNTJkYTQ5YmY1YjZjODRmYjBhYjYzM2E4YTVmZTA1ZGYyNzM3MDUzMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNOb3Rlc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5YWRlODMxMDNlN2U0ZmYyOTMzOWJmNGJjMTIwZmQwMDAyZGU2YTU2ZjMwZTM2NDBjNzRmZmE4Nzg2NmU1Njg1Iiwic2VsZWN0ZWQiOiI5YWRlODMxMDNlN2U0ZmYyOTMzOWJmNGJjMTIwZmQwMDAyZGU2YTU2ZjMwZTM2NDBjNzRmZmE4Nzg2NmU1Njg1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY05vdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY05vdGVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTgyYWNiOWJjYTRjYTVkYmFmNmFjZGRhMDI0ZWNmNzU5NjAzMmNmYzU5YWE2MDJjMmJjMWQ5MGVmYWYzN2FlZSIsInNlbGVjdGVkIjoiMTgyYWNiOWJjYTRjYTVkYmFmNmFjZGRhMDI0ZWNmNzU5NjAzMmNmYzU5YWE2MDJjMmJjMWQ5MGVmYWYzN2FlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNOb3Rlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNOb3Rlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwic2VsZWN0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY05vdGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY05vdGVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjlhZjY1ZjUxOWFjMTBhODIyNjJjMmE5OGUzZmQ4NzVmOWUyNTkyMWE0ZWYyNTcyZWJlMmVkMDljMjM5ODVhOTgiLCJzZWxlY3RlZCI6IjlhZjY1ZjUxOWFjMTBhODIyNjJjMmE5OGUzZmQ4NzVmOWUyNTkyMWE0ZWYyNTcyZWJlMmVkMDljMjM5ODVhOTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTgzOTA1ZmVmODM1NDMxZjgwOTliYjk0OGMwNjEyMDQwOTA1ZjM2M2FjYjFkYWVjNGNmYTkxZTM3NTAzNjliZCIsInNlbGVjdGVkIjoiMTgzOTA1ZmVmODM1NDMxZjgwOTliYjk0OGMwNjEyMDQwOTA1ZjM2M2FjYjFkYWVjNGNmYTkxZTM3NTAzNjliZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNOb3Rlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNOb3Rlc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTZhNTg5ZDVmMDBhMjIxN2NmZWY0MDI0N2E1ZDkwOTQ1MmM0ZTZjZmVjYmZjYTZiMjYxNjRhMTMzYzYyMWQzMCIsInNlbGVjdGVkIjoiMTZhNTg5ZDVmMDBhMjIxN2NmZWY0MDI0N2E1ZDkwOTQ1MmM0ZTZjZmVjYmZjYTZiMjYxNjRhMTMzYzYyMWQzMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmNOb3Rlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY05vdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jTm90ZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODRmYTMwZTk5MDZmNTYxOWFmNDEzMzUxNDAwMWQ0NmJlZjBhYzIyMmUyM2VlODkxNTNjOTljMTUzNDhmYjU1MSIsInNlbGVjdGVkIjoiODRmYTMwZTk5MDZmNTYxOWFmNDEzMzUxNDAwMWQ0NmJlZjBhYzIyMmUyM2VlODkxNTNjOTljMTUzNDhmYjU1MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxZGUwMTg1OWM1NTBkNGRkZDM3NmEyMWM1NTE4MzE3OGRlMmUyNTUxYzIwODczMmNjYTJkZWM5MjBlMmYwYzZmIiwic2VsZWN0ZWQiOiIxZGUwMTg1OWM1NTBkNGRkZDM3NmEyMWM1NTE4MzE3OGRlMmUyNTUxYzIwODczMmNjYTJkZWM5MjBlMmYwYzZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTAwMTgyZjNlMmZiYTQ5ODVjZWI5OTRhY2QzMjBjNWY3ZjkxNjdlNWFlZjRlYjE0NDEyYTQ3NzBlYWNkMGVlOSIsInNlbGVjdGVkIjoiYTAwMTgyZjNlMmZiYTQ5ODVjZWI5OTRhY2QzMjBjNWY3ZjkxNjdlNWFlZjRlYjE0NDEyYTQ3NzBlYWNkMGVlOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijk5MjUyMGI0N2M0OTM3MTE5MGQ4YmRiMzFhYWQ4ZTE2ZjUzMmZjMDQyYzgyMjMzZDJlN2VkY2Y3MWIwOGI5MGMiLCJzZWxlY3RlZCI6Ijk5MjUyMGI0N2M0OTM3MTE5MGQ4YmRiMzFhYWQ4ZTE2ZjUzMmZjMDQyYzgyMjMzZDJlN2VkY2Y3MWIwOGI5MGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2M3ZTY5NjgxYzE1MTJlMmMzMDk3OGYzZGZjYzgxMDVkZGU5ZDUxZTU0YjQ3ZTNhZmU5NGVmMTVmMDRlY2VhYiIsInNlbGVjdGVkIjoiY2M3ZTY5NjgxYzE1MTJlMmMzMDk3OGYzZGZjYzgxMDVkZGU5ZDUxZTU0YjQ3ZTNhZmU5NGVmMTVmMDRlY2VhYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWNkMjE0OWI3YmE3YmNlZTBmZDlhZDJkMThhYzgzZTg3Yjc2OTBiYjY5OWRjNzUzOTc1YWFiYjgyNzkyMzk3NCIsInNlbGVjdGVkIjoiZWNkMjE0OWI3YmE3YmNlZTBmZDlhZDJkMThhYzgzZTg3Yjc2OTBiYjY5OWRjNzUzOTc1YWFiYjgyNzkyMzk3NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZjRkOWY3ZGEwMGY3YjE3YWIxNDEzMGUxZWYyYTAxMzBhNTNmYmFjNTE3ZmZkYzAwM2MyNTM5ZjdiM2VhYmRiIiwic2VsZWN0ZWQiOiI1ZjRkOWY3ZGEwMGY3YjE3YWIxNDEzMGUxZWYyYTAxMzBhNTNmYmFjNTE3ZmZkYzAwM2MyNTM5ZjdiM2VhYmRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOGNmZWVlNzlkMWZhZTFlZWFjNDVkZWFhZDBlOTZkMmQ4NWIzNWQxYTJlN2JhMzYzZWVhOTViNGVjZDk3ZmZmZiIsInNlbGVjdGVkIjoiOGNmZWVlNzlkMWZhZTFlZWFjNDVkZWFhZDBlOTZkMmQ4NWIzNWQxYTJlN2JhMzYzZWVhOTViNGVjZDk3ZmZmZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiODFlOWJjNmI3NDYwMDQxYzQ1YmRiZjEzNTA2YzNiY2NhNGNhOGZmNDE4YWQ0ZTY4YThkMzMwZTk5YjllMmFkYyIsInNlbGVjdGVkIjoiODFlOWJjNmI3NDYwMDQxYzQ1YmRiZjEzNTA2YzNiY2NhNGNhOGZmNDE4YWQ0ZTY4YThkMzMwZTk5YjllMmFkYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWIyNzgwODBmNGEyYTUwYzJiMTk4ZDQ1ZDRhMjdmMWE0ZmNiNGQ2NmM3ZTg1MTk0M2U5OWIyMTVjYjMxNjMwNSIsInNlbGVjdGVkIjoiOWIyNzgwODBmNGEyYTUwYzJiMTk4ZDQ1ZDRhMjdmMWE0ZmNiNGQ2NmM3ZTg1MTk0M2U5OWIyMTVjYjMxNjMwNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2RjZTQxNjUxN2U2NzM1ZmIxNDliN2YxZWM3ZWUyYzExOWNkMDM5ZTZhMmE0Y2FlZDZjZGQzYjRmYzg3NzVjNiIsInNlbGVjdGVkIjoiY2RjZTQxNjUxN2U2NzM1ZmIxNDliN2YxZWM3ZWUyYzExOWNkMDM5ZTZhMmE0Y2FlZDZjZGQzYjRmYzg3NzVjNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjljZTU3OWIyN2JjMDUwMDUyNjNmMGU4N2I5YTI2MTcwMGMxNWMyOWI3NWRlYzA0NWVmZTFlMTNhYzhlOGExNzYiLCJzZWxlY3RlZCI6IjljZTU3OWIyN2JjMDUwMDUyNjNmMGU4N2I5YTI2MTcwMGMxNWMyOWI3NWRlYzA0NWVmZTFlMTNhYzhlOGExNzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5YzA5NmYzZGI4NDQwMmQxZTk2MWZlNjFkMzZmNjU0YTBjMDYyODRjYTRhZDU5N2FiNzJjNjBiNWI5YjQ5ZTciLCJzZWxlY3RlZCI6IjY5YzA5NmYzZGI4NDQwMmQxZTk2MWZlNjFkMzZmNjU0YTBjMDYyODRjYTRhZDU5N2FiNzJjNjBiNWI5YjQ5ZTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmNDY0ZjQyODI4ZDQxNDkwZGQwNDVjODc3MjA0NzU2ZWQwMDE0NmVkMGU0ZDlhY2RlZmJkNTJiMzJjYzZkMzRkIiwic2VsZWN0ZWQiOiJmNDY0ZjQyODI4ZDQxNDkwZGQwNDVjODc3MjA0NzU2ZWQwMDE0NmVkMGU0ZDlhY2RlZmJkNTJiMzJjYzZkMzRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjQ4ZTUzYmZhY2VkNmQyMzA2YTIwMjZhMDQ0MzBjODU3NmU5ZmE2ZjMzZWZkYTI2ZTMwZjQ0MGUyMmYxNmQ4NGEiLCJzZWxlY3RlZCI6IjQ4ZTUzYmZhY2VkNmQyMzA2YTIwMjZhMDQ0MzBjODU3NmU5ZmE2ZjMzZWZkYTI2ZTMwZjQ0MGUyMmYxNmQ4NGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5ZTE4OTJkZmVkNjQzOGMzZWMzOGY0YWExZDQxNjY4ZTgyNTc2N2M2MGJlZjcyOWE4NDU5NTAyNDVmNWJmYjI4Iiwic2VsZWN0ZWQiOiI5ZTE4OTJkZmVkNjQzOGMzZWMzOGY0YWExZDQxNjY4ZTgyNTc2N2M2MGJlZjcyOWE4NDU5NTAyNDVmNWJmYjI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImM0N2MyOGYyZWE2Y2M5NmE4MDEzZGY3NTBmNThiNzMxY2MzYzM4YWI4MjAwODk2OTAwMzRiMTdmMDE5OTMyNDkiLCJzZWxlY3RlZCI6ImM0N2MyOGYyZWE2Y2M5NmE4MDEzZGY3NTBmNThiNzMxY2MzYzM4YWI4MjAwODk2OTAwMzRiMTdmMDE5OTMyNDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzU1ZDg0ODE0YzA2Nzc2MjJlMTkyZDcyNzI1MWZlMDkxNjYwYjNjZTAwNzgxMDdmYTZkNmE4YjE2OGNiM2QyYyIsInNlbGVjdGVkIjoiMzU1ZDg0ODE0YzA2Nzc2MjJlMTkyZDcyNzI1MWZlMDkxNjYwYjNjZTAwNzgxMDdmYTZkNmE4YjE2OGNiM2QyYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMDZhZWVmY2I1NzczMmJjZmMyMTk2ODgwM2I1ZDE4YmRhNjg2YzczZjFhY2FjOGJjNTcyNTRlOWNlZTdkMDI1Iiwic2VsZWN0ZWQiOiJjMDZhZWVmY2I1NzczMmJjZmMyMTk2ODgwM2I1ZDE4YmRhNjg2YzczZjFhY2FjOGJjNTcyNTRlOWNlZTdkMDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyYjcyNThhNmY5YWUzMTE4Zjk0YmFmOWU5MTFiMjI3MGVlYWRmZTE0NTA4NTM2NmZiOGRhNDAyNmUyNWU2NTFhIiwic2VsZWN0ZWQiOiIyYjcyNThhNmY5YWUzMTE4Zjk0YmFmOWU5MTFiMjI3MGVlYWRmZTE0NTA4NTM2NmZiOGRhNDAyNmUyNWU2NTFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsInNlbGVjdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTE0ZDNlZDdjNTI4MWM4ZWU5MWQ0MWFmMjUwMDg4Mjk2NGFjY2JjMjQ0NTBhODQ4NGEwNmZmNTAxYzVkYTM0MyIsInNlbGVjdGVkIjoiOTE0ZDNlZDdjNTI4MWM4ZWU5MWQ0MWFmMjUwMDg4Mjk2NGFjY2JjMjQ0NTBhODQ4NGEwNmZmNTAxYzVkYTM0MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDhhMGEzMmYxYWJlZDRiN2M5Zjg2YTI1NDBmZDk3MWI3OGU5ZmJlNGVhMzFkZDk3YjNhY2ExYzUyMTQyYTZhZiIsInNlbGVjdGVkIjoiNDhhMGEzMmYxYWJlZDRiN2M5Zjg2YTI1NDBmZDk3MWI3OGU5ZmJlNGVhMzFkZDk3YjNhY2ExYzUyMTQyYTZhZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5ZTE4OTJkZmVkNjQzOGMzZWMzOGY0YWExZDQxNjY4ZTgyNTc2N2M2MGJlZjcyOWE4NDU5NTAyNDVmNWJmYjI4Iiwic2VsZWN0ZWQiOiI5ZTE4OTJkZmVkNjQzOGMzZWMzOGY0YWExZDQxNjY4ZTgyNTc2N2M2MGJlZjcyOWE4NDU5NTAyNDVmNWJmYjI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZDRhNGViYzEzYzIxNDY5Y2IxMjMzOTRiNTE4NWJmNGIzZDQ3MDg3MGUwMWQyODU0M2EyY2IyZjc4OWRkYjY1OCIsInNlbGVjdGVkIjoiZDRhNGViYzEzYzIxNDY5Y2IxMjMzOTRiNTE4NWJmNGIzZDQ3MDg3MGUwMWQyODU0M2EyY2IyZjc4OWRkYjY1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjlhNDk2MTM3ZTk5NmJhNGNlODIyODNiMzdjNjVkOGMwNTNiMjAwMjUxNTkwNDc0NGEyMTQwZTkwYmU0YzMzZjYiLCJzZWxlY3RlZCI6IjlhNDk2MTM3ZTk5NmJhNGNlODIyODNiMzdjNjVkOGMwNTNiMjAwMjUxNTkwNDc0NGEyMTQwZTkwYmU0YzMzZjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2Mzc2YjhlZTJjZDAxMmUwZGY3MmRlZmQyYzNiMjRjOWUwNjIxNjc5MjVmYzlhOGYzOWQ1Y2RkZjBjMDEwMzc1Iiwic2VsZWN0ZWQiOiI2Mzc2YjhlZTJjZDAxMmUwZGY3MmRlZmQyYzNiMjRjOWUwNjIxNjc5MjVmYzlhOGYzOWQ1Y2RkZjBjMDEwMzc1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjljNDUyYWE3YmRiYmVhNDQwODc3NTk4MjQ4YWJjMWI0MzZiOWJlNmYzMmJhMTgzNWQzNDI4YmI5ZjEyMDI1ZjYiLCJzZWxlY3RlZCI6IjljNDUyYWE3YmRiYmVhNDQwODc3NTk4MjQ4YWJjMWI0MzZiOWJlNmYzMmJhMTgzNWQzNDI4YmI5ZjEyMDI1ZjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsInNlbGVjdGVkIjoiMTg3MjJkMzZhNmU0ZWU4M2E0Mjc5ZWYzNTJhN2E5ZGQ4YmM4OWE2N2YzZTJjYmY0ZDE0YzNhZGM0ODMyZmI4NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
