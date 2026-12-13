---
fileName: "[functions.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/tsParsing/functions.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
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


# getFunctionDescription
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
const result = getFunctionDescription(fn);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:2e67624486e80459ec9ba0c289e2da2b708a8438912bed1b3c527f1a5f3c57fc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionJsDocs(fn).at(-1)?.getDescription().trim`, `getFunctionJsDocs(fn).at(-1)?.getDescription`, `getFunctionJsDocs(fn).at`, `getFunctionJsDocs`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:cc60b4c1e42ace1aac37665a2d98f6e5de90031152d621022b7db55655e47e11 -->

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


# getFunctionDetails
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
const result = getFunctionDetails(fn);
// result: FunctionDetails
```
<!-- /id:example -->
<!-- odm:example-hash:8c86385de86d810be8edb497e2c5d3f946bd1e02f0b1bdb3b3aa2d02032219c6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFunctionJsDocs(fn).flatMap`, `getFunctionJsDocs`, `fn.getBody()?.forEachDescendant`, `fn.getBody`, `[...calls].map(inlineCode).join`, `[...calls].map`, `[...throws].map(inlineCode).join`, `[...throws].map`, `comments`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ac122f075a532421f53a61572abe62444eeb7b183407e854edb2b8f2aac018dc -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDeclarations`, `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:afc1bf67453d1f72a9dbc4040d16e6bee5f60bd9bcbb0b99783801b8b13534ef -->



---
<br>
<br>


# getFunctionNotes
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
const result = getFunctionNotes(fn);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:cc15332035dda6bd1385defddf98f935e423122031d9e60301ddc515b961c21b -->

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
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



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
Needs review. Observed imports: `ts-morph`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a0234e6c8ebb855b8615d4c9f017cf79b6e5a8d7d97ba8a32b2d9f6f18fa40fc -->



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
Needs review. Observed calls: ```getFunctionJsDocs(fn)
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
    .filter```, `getFunctionJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map((tag) => tag.getCommentText()?.trim())
    .filter((example): example is string => !!example)
    .map`, `getFunctionJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map((tag) => tag.getCommentText()?.trim())
    .filter`, `getFunctionJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName().toLowerCase() === "example")
    .map`, `getFunctionJsDocs(fn)
    .flatMap((doc) => doc.getTags())
    .filter`, `getFunctionJsDocs(fn)
    .flatMap`, `getFunctionJsDocs`, `examples.join`, `fn
    .getParameters()
    .filter`, `fn
    .getParameters`, `Node.isMethodDeclaration`, `fn.getParentIfKind`, `Node.isFunctionDeclaration`, `fn.isDefaultExport`, `path.basename(fn.getSourceFile().getFilePath()).replace(/\.[^.]+$/, "")
        .replace`, `path.basename(fn.getSourceFile().getFilePath()).replace`, `path.basename`, `fn.getSourceFile().getFilePath`, `fn.getSourceFile`, `/^[A-Z][\w$]*$/.test`, `params.some`, `/\.[jt]sx$/i.test`, `getComponentStructure`, `getReturnedJsx`, `fn.getReturnType`, `returnType.getAwaitedType`, `returnType.getProperty`, `fn.isAsync`, `then?.getTypeAtLocation(fn).getCallSignatures`, `then?.getTypeAtLocation`, `valueType.isUnion`, `valueType.getUnionTypes`, `types.every`, `lines.push`, `getComponentProps`, `structure.lines.join`, `lines.join`, `getUsageExample(name, fn).replace`, `getUsageExample`, `member.isStatic`, `params.map`, `names.add`, `name.split`, `names.has`, `formatResolvedType(valueType, fn).replace`, `formatResolvedType`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:976aba19bfa49bba25377d210cfff9b039f19257a05c8ff63d01feffdd911c45 -->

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
    .getProperties`, `param.getTypeNode()?.getText`, `param.getTypeNode`, `formatResolvedType`, `extractExternalIntersection`, `localProperties.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:83feb126a52e56e2c6982abeb83378e0254cb5298db2c345ac58693f30715d3e -->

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

<!-- odm:generated-baseline:eyJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMmI4OTA4M2M2NTJiMzZhNjcxMTYzNDBhMzczNjVhZGU5MjE2NmFiNTA5M2IwYWU5NTYzMjRjZWRlZmU0NGJkIiwic2VsZWN0ZWQiOiJhMmI4OTA4M2M2NTJiMzZhNjcxMTYzNDBhMzczNjVhZGU5MjE2NmFiNTA5M2IwYWU5NTYzMjRjZWRlZmU0NGJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjIyNThhMGE4YjY0MmQwMGYzMTZjMDBiMzA3Nzc0YTM3MTI1OTNiNzRkZjdhZDEwZmQyYTA3NTRkZWQ5ZmEzNjAiLCJzZWxlY3RlZCI6IjIyNThhMGE4YjY0MmQwMGYzMTZjMDBiMzA3Nzc0YTM3MTI1OTNiNzRkZjdhZDEwZmQyYTA3NTRkZWQ5ZmEzNjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwic2VsZWN0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImI1ODg5MzI4YTJiZDQ2MDNiNjZiZjBiODMxOWRiMGFlZjZlMjExMjBiNDM4NTM3NWYxNmZmZjk3MDE0NjAwM2MiLCJzZWxlY3RlZCI6ImI1ODg5MzI4YTJiZDQ2MDNiNjZiZjBiODMxOWRiMGFlZjZlMjExMjBiNDM4NTM3NWYxNmZmZjk3MDE0NjAwM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiY2JiZTEyMjIzMThjODFjYzMzZTFmY2Y5Y2Q1ZmQzNTc2YjM0MmQzYTBkY2QzYzQyN2VkODhkZWQ4ZGFjZTYwOSIsInNlbGVjdGVkIjoiY2JiZTEyMjIzMThjODFjYzMzZTFmY2Y5Y2Q1ZmQzNTc2YjM0MmQzYTBkY2QzYzQyN2VkODhkZWQ4ZGFjZTYwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMTVhZWE2ZDQ1ZmZkMzZjZDEyMmMyM2QyNTE2MjFhNjMxOGY2NGQ0M2Y1MGFiMTA1OTU3ZGRiNmNiODNhNmVmIiwic2VsZWN0ZWQiOiJiMTVhZWE2ZDQ1ZmZkMzZjZDEyMmMyM2QyNTE2MjFhNjMxOGY2NGQ0M2Y1MGFiMTA1OTU3ZGRiNmNiODNhNmVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5NjRjODVjNTM0ZDVkZWQ2Yjg4Y2UxMTVlZDYwNWMzOGQ0ZWFkOGE4NjI0MTAxZWM0OGFmMDgwMDRhNjY2N2YwIiwic2VsZWN0ZWQiOiI5NjRjODVjNTM0ZDVkZWQ2Yjg4Y2UxMTVlZDYwNWMzOGQ0ZWFkOGE4NjI0MTAxZWM0OGFmMDgwMDRhNjY2N2YwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXJndW1lbnRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBcmd1bWVudHNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsInNlbGVjdGVkIjoiYTAyMzRlNmM4ZWJiODU1Yjg2MTVkNGM5ZjAxN2NmNzliNmU1YThkN2Q5N2JhOGEzMmIyZDlmNmYxOGZhNDBmYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEFyZ3VtZW50c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDE2NTg2YmJiNTU3MGFhNjZkMGZjNTQ4YmM2NzEyYTFkYTlkMjg3OTE2ODFhYjI5MzVlMTA1NTM2NTZiN2U0MCIsInNlbGVjdGVkIjoiMDE2NTg2YmJiNTU3MGFhNjZkMGZjNTQ4YmM2NzEyYTFkYTlkMjg3OTE2ODFhYjI5MzVlMTA1NTM2NTZiN2U0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYjk3MzM3MGFjNjgzZjIwZjU4MzMxMzZhNzI3MGM2ZGU0NDAyMTI1ZWRkNTNmNmIzMTFiYTAyNmQ1ZGUwNDdjZSIsInNlbGVjdGVkIjoiYjk3MzM3MGFjNjgzZjIwZjU4MzMxMzZhNzI3MGM2ZGU0NDAyMTI1ZWRkNTNmNmIzMTFiYTAyNmQ1ZGUwNDdjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRlc2NyaXB0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXNjcmlwdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwic2VsZWN0ZWQiOiIxODJhY2I5YmNhNGNhNWRiYWY2YWNkZGEwMjRlY2Y3NTk2MDMyY2ZjNTlhYTYwMmMyYmMxZDkwZWZhZjM3YWVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXNjcmlwdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRlc2NyaXB0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjgxMDg1M2JkMjhjNjU0NDg0YmYzMzZkMGUyMDU3NTNkNjdhODcwMTE0NDBlZDdjZWQzYWZhZTMzMDhmZGE2ZGMiLCJzZWxlY3RlZCI6IjgxMDg1M2JkMjhjNjU0NDg0YmYzMzZkMGUyMDU3NTNkNjdhODcwMTE0NDBlZDdjZWQzYWZhZTMzMDhmZGE2ZGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXNjcmlwdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyZTY3NjI0NDg2ZTgwNDU5ZWM5YmEwYzI4OWUyZGEyYjcwOGE4NDM4OTEyYmVkMWIzYzUyN2YxYTVmM2M1N2ZjIiwic2VsZWN0ZWQiOiIyZTY3NjI0NDg2ZTgwNDU5ZWM5YmEwYzI4OWUyZGEyYjcwOGE4NDM4OTEyYmVkMWIzYzUyN2YxYTVmM2M1N2ZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXNjcmlwdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImNjNjBiNGMxZTQyYWNlMWFhYzM3NjY1YTJkOThmNmU1ZGU5MDAzMTE1MmQ2MjEwMjJiN2RiNTU2NTVlNDdlMTEiLCJzZWxlY3RlZCI6ImNjNjBiNGMxZTQyYWNlMWFhYzM3NjY1YTJkOThmNmU1ZGU5MDAzMTE1MmQ2MjEwMjJiN2RiNTU2NTVlNDdlMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRlc2NyaXB0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXNjcmlwdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXNjcmlwdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMThjNTA3YjFhOTQ4YTg4YzU2NjI2ZmJmNThiMzViMDdmYjM1YjJlY2FkNmU4NWI0MmYwZDYzMGYxZjk0MjVhNiIsInNlbGVjdGVkIjoiMThjNTA3YjFhOTQ4YTg4YzU2NjI2ZmJmNThiMzViMDdmYjM1YjJlY2FkNmU4NWI0MmYwZDYzMGYxZjk0MjVhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGVzY3JpcHRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXRhaWxzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMTQ0MmEzYmQ2MjFmZGE1NWZlODVmMDdmYzc5ZDYwNjlhMGRiNDhjNThiMGMzODI2ZjZhNTg5ZDkyNDliZGNmYiIsInNlbGVjdGVkIjoiMTQ0MmEzYmQ2MjFmZGE1NWZlODVmMDdmYzc5ZDYwNjlhMGRiNDhjNThiMGMzODI2ZjZhNTg5ZDkyNDliZGNmYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGV0YWlsc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4MWYxMGY4MDQ2MTQyYjdjZDRiMDRkN2VmNTFhOWRhYmJjNWQ0Njk1ZGY1MWMyMWYwNjdjYjUzZjc2OGJhZWE5Iiwic2VsZWN0ZWQiOiI4MWYxMGY4MDQ2MTQyYjdjZDRiMDRkN2VmNTFhOWRhYmJjNWQ0Njk1ZGY1MWMyMWYwNjdjYjUzZjc2OGJhZWE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXRhaWxzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXRhaWxzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTgyYWNiOWJjYTRjYTVkYmFmNmFjZGRhMDI0ZWNmNzU5NjAzMmNmYzU5YWE2MDJjMmJjMWQ5MGVmYWYzN2FlZSIsInNlbGVjdGVkIjoiMTgyYWNiOWJjYTRjYTVkYmFmNmFjZGRhMDI0ZWNmNzU5NjAzMmNmYzU5YWE2MDJjMmJjMWQ5MGVmYWYzN2FlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGV0YWlsc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGV0YWlsc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhM2FiNGY2OWIyODlhYzRjMzM2MDQyNzExM2Y0OTdlZTRlYmY5YWU3Y2MzNzg2OWEyYzVkZjU3YWVkZjMwOGQ2Iiwic2VsZWN0ZWQiOiJhM2FiNGY2OWIyODlhYzRjMzM2MDQyNzExM2Y0OTdlZTRlYmY5YWU3Y2MzNzg2OWEyYzVkZjU3YWVkZjMwOGQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXRhaWxzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXRhaWxzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImM1MDcwY2Y4Zjc5MmQ4MzRmYzI0ZTVlZGZkZWQ2NzE1ZGFlODRhYzhkODI4ZDk0NDIxYmMxYjI5M2ZmODg0YmYiLCJzZWxlY3RlZCI6ImM1MDcwY2Y4Zjc5MmQ4MzRmYzI0ZTVlZGZkZWQ2NzE1ZGFlODRhYzhkODI4ZDk0NDIxYmMxYjI5M2ZmODg0YmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOGM4NjM4NWRlODZkODEwYmU4ZWRiNDk3ZTJjNWQzZjk0NmJkMWUwMmYwYjFiZGIzYjNhYTJkMDIwMzIyMTljNiIsInNlbGVjdGVkIjoiOGM4NjM4NWRlODZkODEwYmU4ZWRiNDk3ZTJjNWQzZjk0NmJkMWUwMmYwYjFiZGIzYjNhYTJkMDIwMzIyMTljNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGV0YWlsc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGV0YWlsc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWMxMjJmMDc1YTUzMjQyMWY1M2E2MTU3MmFiZTYyNDQ0ZWViN2IxODM0MDdlODU0ZWRiMmI4ZjJhYWMwMThkYyIsInNlbGVjdGVkIjoiYWMxMjJmMDc1YTUzMjQyMWY1M2E2MTU3MmFiZTYyNDQ0ZWViN2IxODM0MDdlODU0ZWRiMmI4ZjJhYWMwMThkYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uRGV0YWlsc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25EZXRhaWxzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImFmYzFiZjY3NDUzZDFmNzJhOWRiYzQwNDBkMTZlNmJlZTVmNjBiZDliY2JiMGI5OTc4MzgwMWI4YjEzNTM0ZWYiLCJzZWxlY3RlZCI6ImFmYzFiZjY3NDUzZDFmNzJhOWRiYzQwNDBkMTZlNmJlZTVmNjBiZDliY2JiMGI5OTc4MzgwMWI4YjEzNTM0ZWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbkRldGFpbHNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Ob3Rlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjgxY2EwYzdhZTFlNjhjNWExY2E2MDJhYmQ5ODVmODJjNjU4ZWY1NjU4Yzk4YTI4ZDQwMTZmZjgwMDQ4MzBlMTgiLCJzZWxlY3RlZCI6IjgxY2EwYzdhZTFlNjhjNWExY2E2MDJhYmQ5ODVmODJjNjU4ZWY1NjU4Yzk4YTI4ZDQwMTZmZjgwMDQ4MzBlMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjlhZGU4MzEwM2U3ZTRmZjI5MzM5YmY0YmMxMjBmZDAwMDJkZTZhNTZmMzBlMzY0MGM3NGZmYTg3ODY2ZTU2ODUiLCJzZWxlY3RlZCI6IjlhZGU4MzEwM2U3ZTRmZjI5MzM5YmY0YmMxMjBmZDAwMDJkZTZhNTZmMzBlMzY0MGM3NGZmYTg3ODY2ZTU2ODUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Ob3Rlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Ob3Rlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uTm90ZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMTgyYWNiOWJjYTRjYTVkYmFmNmFjZGRhMDI0ZWNmNzU5NjAzMmNmYzU5YWE2MDJjMmJjMWQ5MGVmYWYzN2FlZSIsInNlbGVjdGVkIjoiMTgyYWNiOWJjYTRjYTVkYmFmNmFjZGRhMDI0ZWNmNzU5NjAzMmNmYzU5YWE2MDJjMmJjMWQ5MGVmYWYzN2FlZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uTm90ZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJzZWxlY3RlZCI6ImRkYjRiZTRkMmUyNDhhZmRmMzc5ZTRiYjlhZjRmYjYyYjAyM2NlZTU0YWRhZjE2ODZiNTE2MTVmMDg1ZTk5ODMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Ob3Rlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YWY2NWY1MTlhYzEwYTgyMjYyYzJhOThlM2ZkODc1ZjllMjU5MjFhNGVmMjU3MmViZTJlZDA5YzIzOTg1YTk4Iiwic2VsZWN0ZWQiOiI5YWY2NWY1MTlhYzEwYTgyMjYyYzJhOThlM2ZkODc1ZjllMjU5MjFhNGVmMjU3MmViZTJlZDA5YzIzOTg1YTk4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Ob3Rlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uTm90ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2MxNTMzMjAzNWRkYTZiZDEzODVkZWZkZGY5OGY5MzVlNDIzMTIyMDMxZDllNjAzMDFkZGM1MTViOTYxYzIxYiIsInNlbGVjdGVkIjoiY2MxNTMzMjAzNWRkYTZiZDEzODVkZWZkZGY5OGY5MzVlNDIzMTIyMDMxZDllNjAzMDFkZGM1MTViOTYxYzIxYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uTm90ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxNmE1ODlkNWYwMGEyMjE3Y2ZlZjQwMjQ3YTVkOTA5NDUyYzRlNmNmZWNiZmNhNmIyNjE2NGExMzNjNjIxZDMwIiwic2VsZWN0ZWQiOiIxNmE1ODlkNWYwMGEyMjE3Y2ZlZjQwMjQ3YTVkOTA5NDUyYzRlNmNmZWNiZmNhNmIyNjE2NGExMzNjNjIxZDMwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RnVuY3Rpb25Ob3Rlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uTm90ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZ1bmN0aW9uTm90ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImEwMjM0ZTZjOGViYjg1NWI4NjE1ZDRjOWYwMTdjZjc5YjZlNWE4ZDdkOTdiYThhMzJiMmQ5ZjZmMThmYTQwZmMiLCJzZWxlY3RlZCI6ImEwMjM0ZTZjOGViYjg1NWI4NjE1ZDRjOWYwMTdjZjc5YjZlNWE4ZDdkOTdiYThhMzJiMmQ5ZjZmMThmYTQwZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGdW5jdGlvbk5vdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijg0ZmEzMGU5OTA2ZjU2MTlhZjQxMzM1MTQwMDFkNDZiZWYwYWMyMjJlMjNlZTg5MTUzYzk5YzE1MzQ4ZmI1NTEiLCJzZWxlY3RlZCI6Ijg0ZmEzMGU5OTA2ZjU2MTlhZjQxMzM1MTQwMDFkNDZiZWYwYWMyMjJlMjNlZTg5MTUzYzk5YzE1MzQ4ZmI1NTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWRlMDE4NTljNTUwZDRkZGQzNzZhMjFjNTUxODMxNzhkZTJlMjU1MWMyMDg3MzJjY2EyZGVjOTIwZTJmMGM2ZiIsInNlbGVjdGVkIjoiMWRlMDE4NTljNTUwZDRkZGQzNzZhMjFjNTUxODMxNzhkZTJlMjU1MWMyMDg3MzJjY2EyZGVjOTIwZTJmMGM2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImEwMDE4MmYzZTJmYmE0OTg1Y2ViOTk0YWNkMzIwYzVmN2Y5MTY3ZTVhZWY0ZWIxNDQxMmE0NzcwZWFjZDBlZTkiLCJzZWxlY3RlZCI6ImEwMDE4MmYzZTJmYmE0OTg1Y2ViOTk0YWNkMzIwYzVmN2Y5MTY3ZTVhZWY0ZWIxNDQxMmE0NzcwZWFjZDBlZTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5OTI1MjBiNDdjNDkzNzExOTBkOGJkYjMxYWFkOGUxNmY1MzJmYzA0MmM4MjIzM2QyZTdlZGNmNzFiMDhiOTBjIiwic2VsZWN0ZWQiOiI5OTI1MjBiNDdjNDkzNzExOTBkOGJkYjMxYWFkOGUxNmY1MzJmYzA0MmM4MjIzM2QyZTdlZGNmNzFiMDhiOTBjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImNjN2U2OTY4MWMxNTEyZTJjMzA5NzhmM2RmY2M4MTA1ZGRlOWQ1MWU1NGI0N2UzYWZlOTRlZjE1ZjA0ZWNlYWIiLCJzZWxlY3RlZCI6ImNjN2U2OTY4MWMxNTEyZTJjMzA5NzhmM2RmY2M4MTA1ZGRlOWQ1MWU1NGI0N2UzYWZlOTRlZjE1ZjA0ZWNlYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImVjZDIxNDliN2JhN2JjZWUwZmQ5YWQyZDE4YWM4M2U4N2I3NjkwYmI2OTlkYzc1Mzk3NWFhYmI4Mjc5MjM5NzQiLCJzZWxlY3RlZCI6ImVjZDIxNDliN2JhN2JjZWUwZmQ5YWQyZDE4YWM4M2U4N2I3NjkwYmI2OTlkYzc1Mzk3NWFhYmI4Mjc5MjM5NzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRVc2FnZUV4YW1wbGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwic2VsZWN0ZWQiOiJhMDIzNGU2YzhlYmI4NTViODYxNWQ0YzlmMDE3Y2Y3OWI2ZTVhOGQ3ZDk3YmE4YTMyYjJkOWY2ZjE4ZmE0MGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0VXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWY0ZDlmN2RhMDBmN2IxN2FiMTQxMzBlMWVmMmEwMTMwYTUzZmJhYzUxN2ZmZGMwMDNjMjUzOWY3YjNlYWJkYiIsInNlbGVjdGVkIjoiNWY0ZDlmN2RhMDBmN2IxN2FiMTQxMzBlMWVmMmEwMTMwYTUzZmJhYzUxN2ZmZGMwMDNjMjUzOWY3YjNlYWJkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjhjZmVlZTc5ZDFmYWUxZWVhYzQ1ZGVhYWQwZTk2ZDJkODViMzVkMWEyZTdiYTM2M2VlYTk1YjRlY2Q5N2ZmZmYiLCJzZWxlY3RlZCI6IjhjZmVlZTc5ZDFmYWUxZWVhYzQ1ZGVhYWQwZTk2ZDJkODViMzVkMWEyZTdiYTM2M2VlYTk1YjRlY2Q5N2ZmZmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgxZTliYzZiNzQ2MDA0MWM0NWJkYmYxMzUwNmMzYmNjYTRjYThmZjQxOGFkNGU2OGE4ZDMzMGU5OWI5ZTJhZGMiLCJzZWxlY3RlZCI6IjgxZTliYzZiNzQ2MDA0MWM0NWJkYmYxMzUwNmMzYmNjYTRjYThmZjQxOGFkNGU2OGE4ZDMzMGU5OWI5ZTJhZGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJzZWxlY3RlZCI6IjU2ZjUzNjNkYzhiZTQyYWI5NDE4Y2FlMDcxNDQyZWI2N2MxMDQ5OTQxYzI0ZmMzM2MzNGFmYmIyMzVjOWFmMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjliMjc4MDgwZjRhMmE1MGMyYjE5OGQ0NWQ0YTI3ZjFhNGZjYjRkNjZjN2U4NTE5NDNlOTliMjE1Y2IzMTYzMDUiLCJzZWxlY3RlZCI6IjliMjc4MDgwZjRhMmE1MGMyYjE5OGQ0NWQ0YTI3ZjFhNGZjYjRkNjZjN2U4NTE5NDNlOTliMjE1Y2IzMTYzMDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImNkY2U0MTY1MTdlNjczNWZiMTQ5YjdmMWVjN2VlMmMxMTljZDAzOWU2YTJhNGNhZWQ2Y2RkM2I0ZmM4Nzc1YzYiLCJzZWxlY3RlZCI6ImNkY2U0MTY1MTdlNjczNWZiMTQ5YjdmMWVjN2VlMmMxMTljZDAzOWU2YTJhNGNhZWQ2Y2RkM2I0ZmM4Nzc1YzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXREZXRhaWxlZFVzYWdlRXhhbXBsZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5NzZhYmExOWJmYTQ5YmJhMjUzNzdkMjEwY2ZmZjliMDM5ZjE5MjU3YTA1YzhmZjYzZDAxZmVmZmRkOTExYzQ1Iiwic2VsZWN0ZWQiOiI5NzZhYmExOWJmYTQ5YmJhMjUzNzdkMjEwY2ZmZjliMDM5ZjE5MjU3YTA1YzhmZjYzZDAxZmVmZmRkOTExYzQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldERldGFpbGVkVXNhZ2VFeGFtcGxlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OWMwOTZmM2RiODQ0MDJkMWU5NjFmZTYxZDM2ZjY1NGEwYzA2Mjg0Y2E0YWQ1OTdhYjcyYzYwYjViOWI0OWU3Iiwic2VsZWN0ZWQiOiI2OWMwOTZmM2RiODQ0MDJkMWU5NjFmZTYxZDM2ZjY1NGEwYzA2Mjg0Y2E0YWQ1OTdhYjcyYzYwYjViOWI0OWU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RGV0YWlsZWRVc2FnZUV4YW1wbGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjQ2NGY0MjgyOGQ0MTQ5MGRkMDQ1Yzg3NzIwNDc1NmVkMDAxNDZlZDBlNGQ5YWNkZWZiZDUyYjMyY2M2ZDM0ZCIsInNlbGVjdGVkIjoiZjQ2NGY0MjgyOGQ0MTQ5MGRkMDQ1Yzg3NzIwNDc1NmVkMDAxNDZlZDBlNGQ5YWNkZWZiZDUyYjMyY2M2ZDM0ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0OGU1M2JmYWNlZDZkMjMwNmEyMDI2YTA0NDMwYzg1NzZlOWZhNmYzM2VmZGEyNmUzMGY0NDBlMjJmMTZkODRhIiwic2VsZWN0ZWQiOiI0OGU1M2JmYWNlZDZkMjMwNmEyMDI2YTA0NDMwYzg1NzZlOWZhNmYzM2VmZGEyNmUzMGY0NDBlMjJmMTZkODRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOWUxODkyZGZlZDY0MzhjM2VjMzhmNGFhMWQ0MTY2OGU4MjU3NjdjNjBiZWY3MjlhODQ1OTUwMjQ1ZjViZmIyOCIsInNlbGVjdGVkIjoiOWUxODkyZGZlZDY0MzhjM2VjMzhmNGFhMWQ0MTY2OGU4MjU3NjdjNjBiZWY3MjlhODQ1OTUwMjQ1ZjViZmIyOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjNDdjMjhmMmVhNmNjOTZhODAxM2RmNzUwZjU4YjczMWNjM2MzOGFiODIwMDg5NjkwMDM0YjE3ZjAxOTkzMjQ5Iiwic2VsZWN0ZWQiOiJjNDdjMjhmMmVhNmNjOTZhODAxM2RmNzUwZjU4YjczMWNjM2MzOGFiODIwMDg5NjkwMDM0YjE3ZjAxOTkzMjQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjM1NWQ4NDgxNGMwNjc3NjIyZTE5MmQ3MjcyNTFmZTA5MTY2MGIzY2UwMDc4MTA3ZmE2ZDZhOGIxNjhjYjNkMmMiLCJzZWxlY3RlZCI6IjM1NWQ4NDgxNGMwNjc3NjIyZTE5MmQ3MjcyNTFmZTA5MTY2MGIzY2UwMDc4MTA3ZmE2ZDZhOGIxNjhjYjNkMmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzA2YWVlZmNiNTc3MzJiY2ZjMjE5Njg4MDNiNWQxOGJkYTY4NmM3M2YxYWNhYzhiYzU3MjU0ZTljZWU3ZDAyNSIsInNlbGVjdGVkIjoiYzA2YWVlZmNiNTc3MzJiY2ZjMjE5Njg4MDNiNWQxOGJkYTY4NmM3M2YxYWNhYzhiYzU3MjU0ZTljZWU3ZDAyNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiODNmZWIxMjZhNTJlNTZlMmM2OTgyYWJlYjgzMzc4ZTAyNTRjYjUyOThkYjJjMzQ1YWM1ODY5M2YzMDcxNWQzZSIsInNlbGVjdGVkIjoiODNmZWIxMjZhNTJlNTZlMmM2OTgyYWJlYjgzMzc4ZTAyNTRjYjUyOThkYjJjMzQ1YWM1ODY5M2YzMDcxNWQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3REZXN0cnVjdHVyZWRQYXJhbVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdERlc3RydWN0dXJlZFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODciLCJzZWxlY3RlZCI6IjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODciLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0RGVzdHJ1Y3R1cmVkUGFyYW1cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjkxNGQzZWQ3YzUyODFjOGVlOTFkNDFhZjI1MDA4ODI5NjRhY2NiYzI0NDUwYTg0ODRhMDZmZjUwMWM1ZGEzNDMiLCJzZWxlY3RlZCI6IjkxNGQzZWQ3YzUyODFjOGVlOTFkNDFhZjI1MDA4ODI5NjRhY2NiYzI0NDUwYTg0ODRhMDZmZjUwMWM1ZGEzNDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjQ4YTBhMzJmMWFiZWQ0YjdjOWY4NmEyNTQwZmQ5NzFiNzhlOWZiZTRlYTMxZGQ5N2IzYWNhMWM1MjE0MmE2YWYiLCJzZWxlY3RlZCI6IjQ4YTBhMzJmMWFiZWQ0YjdjOWY4NmEyNTQwZmQ5NzFiNzhlOWZiZTRlYTMxZGQ5N2IzYWNhMWM1MjE0MmE2YWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOWUxODkyZGZlZDY0MzhjM2VjMzhmNGFhMWQ0MTY2OGU4MjU3NjdjNjBiZWY3MjlhODQ1OTUwMjQ1ZjViZmIyOCIsInNlbGVjdGVkIjoiOWUxODkyZGZlZDY0MzhjM2VjMzhmNGFhMWQ0MTY2OGU4MjU3NjdjNjBiZWY3MjlhODQ1OTUwMjQ1ZjViZmIyOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImQ0YTRlYmMxM2MyMTQ2OWNiMTIzMzk0YjUxODViZjRiM2Q0NzA4NzBlMDFkMjg1NDNhMmNiMmY3ODlkZGI2NTgiLCJzZWxlY3RlZCI6ImQ0YTRlYmMxM2MyMTQ2OWNiMTIzMzk0YjUxODViZjRiM2Q0NzA4NzBlMDFkMjg1NDNhMmNiMmY3ODlkZGI2NTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5YTQ5NjEzN2U5OTZiYTRjZTgyMjgzYjM3YzY1ZDhjMDUzYjIwMDI1MTU5MDQ3NDRhMjE0MGU5MGJlNGMzM2Y2Iiwic2VsZWN0ZWQiOiI5YTQ5NjEzN2U5OTZiYTRjZTgyMjgzYjM3YzY1ZDhjMDUzYjIwMDI1MTU5MDQ3NDRhMjE0MGU5MGJlNGMzM2Y2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjM3NmI4ZWUyY2QwMTJlMGRmNzJkZWZkMmMzYjI0YzllMDYyMTY3OTI1ZmM5YThmMzlkNWNkZGYwYzAxMDM3NSIsInNlbGVjdGVkIjoiNjM3NmI4ZWUyY2QwMTJlMGRmNzJkZWZkMmMzYjI0YzllMDYyMTY3OTI1ZmM5YThmMzlkNWNkZGYwYzAxMDM3NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5YzQ1MmFhN2JkYmJlYTQ0MDg3NzU5ODI0OGFiYzFiNDM2YjliZTZmMzJiYTE4MzVkMzQyOGJiOWYxMjAyNWY2Iiwic2VsZWN0ZWQiOiI5YzQ1MmFhN2JkYmJlYTQ0MDg3NzU5ODI0OGFiYzFiNDM2YjliZTZmMzJiYTE4MzVkMzQyOGJiOWYxMjAyNWY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdFBvc2l0aW9uYWxQYXJhbVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RQb3NpdGlvbmFsUGFyYW1cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODciLCJzZWxlY3RlZCI6IjE4NzIyZDM2YTZlNGVlODNhNDI3OWVmMzUyYTdhOWRkOGJjODlhNjdmM2UyY2JmNGQxNGMzYWRjNDgzMmZiODciLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0UG9zaXRpb25hbFBhcmFtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
