---
fileName: "[jsDocBugs.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/jsDocBugs.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-12
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[bugDashboard](src/views/bugDashboard.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[functionBugSections](src/fileSync/markdown/functionBugSections.md)"
---
# bugMarkerPositions
---
<!-- id:functionDescription -->
Returns the positions of bug markers within a Markdown header.
<!-- /id:functionDescription -->
<!-- odm:description-hash:96a4bf5a09414689947f517fe07d5cbcfd2b070059fdb8d08f8a46cddaebcf3f -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header to search for bug markers.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.type -->
<tr>
<!-- id:propsTable.type.name -->
<td style="vertical-align: middle;"><code>type</code></td>
<!-- /id:propsTable.type.name -->
<!-- id:propsTable.type.type -->
<td style="vertical-align: middle; text-align: center;"><code>"function" | "jsdoc"</code></td>
<!-- /id:propsTable.type.type -->
<!-- id:propsTable.type.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.type.req -->
<!-- id:propsTable.type.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.type.default -->
<!-- id:propsTable.type.desciption -->
<td style="vertical-align: middle;">The type of bug marker to look for ("jsdoc" or "function").</td>
<!-- /id:propsTable.type.desciption -->
</tr>
<!-- /id:propsTable.type -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { starts: number[]; ends: number[]; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An object containing the start and end positions of the bug markers.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:3addba4c6c1dc531923cda36886ae4db48c7f2130468cb44d678647f552cbc63 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = bugMarkerPositions(header, type);
// result: { starts: number[]; ends: number[]; }
```
<!-- /id:example -->
<!-- odm:example-hash:92ce538bc88dd65ff78f8b68864d418958416619f788df8186a5b4201ef40161 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `header.includes`, `markdownHtmlComments`, `header.slice`, `comment.startsWith`, `starts.push`, `ends.push`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e4f5618c04e0aee0d2511b82421d06684536a3431e5ea97ca1680607a04e17af -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateSections`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:25bed94e9c5986537323e2f3a82ba13352fcdd23a4df436bbc914a8493b08938 -->



---
<br>
<br>


# ensureFileBugSection
---
<!-- id:functionDescription -->
Restores the internal file-bug boundary used during collision resolution.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9508bbdce9269da765656655133887808f2a497817ec9673545e10220aca10ae -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The header with a file-bug boundary.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6e0d9ca7492cb0765621cb14394620e71d27f5ce0c2d4fc847a67e395b955cde -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = ensureFileBugSection(header);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:f7c738a5daa50182a42f9a51a4a9eb207a20b9f1a4edd77e46fa0e8bc6f014b4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `heading.test`, `getLineEnding`, `/\r?\n<!-- component-type:[^\s>]* -->/.exec`, `header.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:5407e7670d72c94912e073399682c0c19f0f0d2b5f6524a33c390f4e5e39807a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateSections`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:25bed94e9c5986537323e2f3a82ba13352fcdd23a4df436bbc914a8493b08938 -->



---
<br>
<br>


# removeEmptyFileBugSection
---
<!-- id:functionDescription -->
Removes the empty generated file-bug section while retaining manual content.
<!-- /id:functionDescription -->
<!-- odm:description-hash:028ae99b80e5be729fd70618d4473f7675193e09eb2ef0913a9a0e0c048b9582 -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The header without an empty file-bug section.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:38bc5f1248f5f6a5b7f67b74570ae7df3d3a28d366006864fe72c4479527d8b3 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = removeEmptyFileBugSection(header);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:f15003b3e54e8711cd92beafaa5d02f82052bb6b516393ed650e11d8ccaa7007 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `heading.exec`, `header.slice`, `boundary.exec`, `content
    .replace(/^[ \t]*<!-- id:bugs -->[ \t]*(?:\r?\n)?/gm, "")
    .replace(/^[ \t]*<!-- \/id:bugs -->[ \t]*(?:\r?\n)?/gm, "")
    .replace`, `content
    .replace(/^[ \t]*<!-- id:bugs -->[ \t]*(?:\r?\n)?/gm, "")
    .replace`, `content
    .replace`, `withoutIdMarkers.trim`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2c1d33b78abc39f18493c0a1cd719fc608183b587ad352de4137ad668ca0c3c7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateSections`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:25bed94e9c5986537323e2f3a82ba13352fcdd23a4df436bbc914a8493b08938 -->



---
<br>
<br>


# extractJsDocBugs
---
<!-- id:functionDescription -->
Extracts bug descriptions from all JSDoc blocks in a source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ddd0372727beb6232b9cba327ed4f3c6399f4c45b9a768310d040d9d14a9ad88 -->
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
<!-- id:propsTable.content -->
<tr>
<!-- id:propsTable.content.name -->
<td style="vertical-align: middle;"><code>content</code></td>
<!-- /id:propsTable.content.name -->
<!-- id:propsTable.content.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.content.type -->
<!-- id:propsTable.content.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.content.req -->
<!-- id:propsTable.content.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.content.default -->
<!-- id:propsTable.content.desciption -->
<td style="vertical-align: middle;">The saved source text.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.fileName -->
<tr>
<!-- id:propsTable.fileName.name -->
<td style="vertical-align: middle;"><code>fileName</code></td>
<!-- /id:propsTable.fileName.name -->
<!-- id:propsTable.fileName.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.fileName.type -->
<!-- id:propsTable.fileName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.fileName.req -->
<!-- id:propsTable.fileName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.fileName.default -->
<!-- id:propsTable.fileName.desciption -->
<td style="vertical-align: middle;">The source filename, including its extension.</td>
<!-- /id:propsTable.fileName.desciption -->
</tr>
<!-- /id:propsTable.fileName -->
<!-- id:propsTable.excludeFunctionComments -->
<tr>
<!-- id:propsTable.excludeFunctionComments.name -->
<td style="vertical-align: middle;"><code>excludeFunctionComments</code></td>
<!-- /id:propsTable.excludeFunctionComments.name -->
<!-- id:propsTable.excludeFunctionComments.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.excludeFunctionComments.type -->
<!-- id:propsTable.excludeFunctionComments.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.excludeFunctionComments.req -->
<!-- id:propsTable.excludeFunctionComments.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.excludeFunctionComments.default -->
<!-- id:propsTable.excludeFunctionComments.desciption -->
<td style="vertical-align: middle;">Whether to exclude bug comments found within function JSDoc blocks.</td>
<!-- /id:propsTable.excludeFunctionComments.desciption -->
</tr>
<!-- /id:propsTable.excludeFunctionComments -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The bug descriptions in source order.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8f47055cc52cfddeb01a5aedbbef785fa9c274cd255eafadcec718c4b39dc711 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = extractJsDocBugs(content, fileName, excludeFunctionComments);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:85eb45e2cd399bad5e2e8f88138333557640d2a5540250af211eba02858ba45c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `content.includes`, `project.createSourceFile`, `extractJsDocBugsFromSource`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2e023eca3bb9f52d40adc1ac94d14b7eef76f25e8a597a7e1d6ac72216e30f77 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`, `../tsParsing/functionDeclarations`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:6e3c0e2eb419af8735b285d8ad5fdd43f2b235894ffca06c8b04dcec3f6b1e1e -->



---
<br>
<br>


# extractJsDocBugsFromSource
---
<!-- id:functionDescription -->
Extracts bug descriptions from an already parsed source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:816afeda694e3a2dea32f3a11d8895232e3e2beead37800dc4362fbf41b74993 -->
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
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>SourceFile</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The parsed source file.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
<!-- id:propsTable.excludeFunctionComments -->
<tr>
<!-- id:propsTable.excludeFunctionComments.name -->
<td style="vertical-align: middle;"><code>excludeFunctionComments</code></td>
<!-- /id:propsTable.excludeFunctionComments.name -->
<!-- id:propsTable.excludeFunctionComments.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.excludeFunctionComments.type -->
<!-- id:propsTable.excludeFunctionComments.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.excludeFunctionComments.req -->
<!-- id:propsTable.excludeFunctionComments.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.excludeFunctionComments.default -->
<!-- id:propsTable.excludeFunctionComments.desciption -->
<td style="vertical-align: middle;">Whether to exclude function JSDoc blocks.</td>
<!-- /id:propsTable.excludeFunctionComments.desciption -->
</tr>
<!-- /id:propsTable.excludeFunctionComments -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The bug descriptions in source order.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8f47055cc52cfddeb01a5aedbbef785fa9c274cd255eafadcec718c4b39dc711 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = extractJsDocBugsFromSource(source, excludeFunctionComments);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:7e8ae996acb942be873b52f4550feabc555ef192f5bb8ce4a7791a50106dbef2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `source.getFullText`, `content.includes`, `[...compilerSource.getChildren(compilerSource)].reverse`, `compilerSource.getChildren`, `pending.pop`, `ts.isToken`, `tokens.push`, `node.getChildren`, `pending.push`, `tokens
    .map((token) => ({ start: token.getStart(compilerSource), end: token.getEnd() }))
    .sort`, `tokens
    .map`, `getExportedFunctions(source, true).flatMap`, `getExportedFunctions`, `token.getFullStart`, `token.getEnd`, `ts.getLeadingCommentRanges`, `ts.getTrailingCommentRanges`, `content.startsWith`, `functionComments.has`, `insideToken`, `content.slice`, `comment.includes`, `comments.set`, `[...comments]
    .sort(([a], [b]) => a - b)
    .flatMap`, `[...comments]
    .sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b13c8344b56bad762bce1c358f387df51988fe15812f98dfb73f39c5e61dd315 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `ts-morph`, `../tsParsing/functionDeclarations`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:6e3c0e2eb419af8735b285d8ad5fdd43f2b235894ffca06c8b04dcec3f6b1e1e -->



---
<br>
<br>


# renderJsDocBug
---
<!-- id:functionDescription -->
Renders a JSDoc bug description as a Markdown string.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fb3ed11e41bce10717967b2209299c6b996733fa27045dd58a1fa5da3ac903ce -->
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
<!-- id:propsTable.description -->
<tr>
<!-- id:propsTable.description.name -->
<td style="vertical-align: middle;"><code>description</code></td>
<!-- /id:propsTable.description.name -->
<!-- id:propsTable.description.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.description.type -->
<!-- id:propsTable.description.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.description.req -->
<!-- id:propsTable.description.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.description.default -->
<!-- id:propsTable.description.desciption -->
<td style="vertical-align: middle;">The bug description to render.</td>
<!-- /id:propsTable.description.desciption -->
</tr>
<!-- /id:propsTable.description -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The rendered Markdown string for the bug.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9b1f0912db31ae6670cac107d9dd6b9adce1832ee3182e222d0734720b5f86a0 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = renderJsDocBug(description);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:e053cb28a2e448b9bf10909dd5162f99ee833caa25839897c860a23ac26e5852 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getGitHubBugIssueUrl`, `description.indexOf`, `escapeText`, `description.slice`, `getGitHubBugIssueState`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fb6b2f7de593157982dbe07d99a9aed2fa40265aff2ed7ec41354dfad87afac1 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2511c1c2b61771329bcd902250b8114170057548801f66e360cd32a4883302b5 -->



---
<br>
<br>


# updateJsDocBugs
---
<!-- id:functionDescription -->
Updates the managed JSDoc bug entries without changing manual bug notes.
<!-- /id:functionDescription -->
<!-- odm:description-hash:32e8a6d6551f1708ac3674bb8dff7c7ced12cfff16053f7a01d223407b0c2aeb -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.bugs -->
<tr>
<!-- id:propsTable.bugs.name -->
<td style="vertical-align: middle;"><code>bugs</code></td>
<!-- /id:propsTable.bugs.name -->
<!-- id:propsTable.bugs.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.bugs.type -->
<!-- id:propsTable.bugs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.bugs.req -->
<!-- id:propsTable.bugs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.bugs.default -->
<!-- id:propsTable.bugs.desciption -->
<td style="vertical-align: middle;">The source bug descriptions.</td>
<!-- /id:propsTable.bugs.desciption -->
</tr>
<!-- /id:propsTable.bugs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The updated header.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:fdd6698afac49525ab4d58d7a44385eb1ca0e7649708a926fcae3833fe541546 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = updateJsDocBugs(header, bugs);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:b74e487b783623bbf5b2459043e53c55a3cec4def8fadb3d1eca14afbc2df3d3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `bugMarkerPositions`, `header.slice`, `/^<!-- odm:jsdoc-bugs:([a-f0-9]{64}) -->\r?\n([\s\S]*?)\r?\n<!-- \/odm:jsdoc-bugs -->$/.exec`, `hash`, `header.slice(0, start).replace`, `heading.exec`, `getLineEnding`, `bugs.map(renderJsDocBug).join`, `bugs.map`, `` `${opening}${hash(entries)} -->\n${entries}\n${closing}`.replace ``.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d9b3b589b3885d5d4c74a0fe19aab81971a429eb822848d8644fead94a7724cf -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Invalid JSDoc bugs markers. Restore or remove both markers before syncing.`, `Generated JSDoc bugs were edited. Move manual notes outside their markers or restore the generated entries before syncing.`, `Cannot add JSDoc bugs: the Bugs heading is missing.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:d699e0991af5de5d1b5a7983d452dabaec259d04d0dc608dcce9b89a6cd50fa6 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGJhMzlkMzk4MWZkYTZkZjdjN2Q3YjZmNjYzYWM4OWExMzZjMDg1ZDI1MGYyOTlmODA5OGEyYTJhMTkxOTk3NiIsInNlbGVjdGVkIjoiOGJhMzlkMzk4MWZkYTZkZjdjN2Q3YjZmNjYzYWM4OWExMzZjMDg1ZDI1MGYyOTlmODA5OGEyYTJhMTkxOTk3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGRkMDM3MjcyN2JlYjYyMzJiOWNiYTMyN2VkNGYzYzYzOTlmNGM0NWI5YTc2ODMxMGQwNDBkOWQxNGE5YWQ4OCIsInNlbGVjdGVkIjoiZGRkMDM3MjcyN2JlYjYyMzJiOWNiYTMyN2VkNGYzYzYzOTlmNGM0NWI5YTc2ODMxMGQwNDBkOWQxNGE5YWQ4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMzJlMTJhMGMyZDVjYTY0YjA2OTEzMTM3ZTY5NzVmMDg0ZGFkZDc0OGJjMWFlMjY5ZTE0NjUzZDZmODQ3YTFkIiwic2VsZWN0ZWQiOiJiMzJlMTJhMGMyZDVjYTY0YjA2OTEzMTM3ZTY5NzVmMDg0ZGFkZDc0OGJjMWFlMjY5ZTE0NjUzZDZmODQ3YTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhmNDcwNTVjYzUyY2ZkZGViMDFhNWFlZGJiZWY3ODVmYTljMjc0Y2QyNTVlYWZhZGNlYzcxOGM0YjM5ZGM3MTEiLCJzZWxlY3RlZCI6IjhmNDcwNTVjYzUyY2ZkZGViMDFhNWFlZGJiZWY3ODVmYTljMjc0Y2QyNTVlYWZhZGNlYzcxOGM0YjM5ZGM3MTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NWViNDVlMmNkMzk5YmFkNWUyZThmODgxMzgzMzM1NTc2NDBkMmE1NTQwMjUwYWYyMTFlYmEwMjg1OGJhNDVjIiwic2VsZWN0ZWQiOiI4NWViNDVlMmNkMzk5YmFkNWUyZThmODgxMzgzMzM1NTc2NDBkMmE1NTQwMjUwYWYyMTFlYmEwMjg1OGJhNDVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJlMDIzZWNhM2JiOWY1MmQ0MGFkYzFhYzk0ZDE0YjdlZWY3NmYyNWU4YTU5N2E3ZTFkNmFjNzIyMTZlMzBmNzciLCJzZWxlY3RlZCI6IjJlMDIzZWNhM2JiOWY1MmQ0MGFkYzFhYzk0ZDE0YjdlZWY3NmYyNWU4YTU5N2E3ZTFkNmFjNzIyMTZlMzBmNzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmUzYzBlMmViNDE5YWY4NzM1YjI4NWQ4YWQ1ZmRkNDNmMmIyMzU4OTRmZmNhMDZjOGIwNGRjZWMzZjZiMWUxZSIsInNlbGVjdGVkIjoiNmUzYzBlMmViNDE5YWY4NzM1YjI4NWQ4YWQ1ZmRkNDNmMmIyMzU4OTRmZmNhMDZjOGIwNGRjZWMzZjZiMWUxZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTI5YmI1Yzg2MTM5ZWVlYTIyOWIyYmY3ZjgxOGJjYjZmMGI3YzQyYmRkNTQ0YzMwZTU4MjQwYjUxNWJlMzY4YyIsInNlbGVjdGVkIjoiYTI5YmI1Yzg2MTM5ZWVlYTIyOWIyYmY3ZjgxOGJjYjZmMGI3YzQyYmRkNTQ0YzMwZTU4MjQwYjUxNWJlMzY4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzMmU4YTZkNjU1MWYxNzA4YWMzNjc0YmI4ZGZmN2M3Y2VkMTJjZmZmMTYwNTNmN2EwMWQyMjM0MDdiMGMyYWViIiwic2VsZWN0ZWQiOiIzMmU4YTZkNjU1MWYxNzA4YWMzNjc0YmI4ZGZmN2M3Y2VkMTJjZmZmMTYwNTNmN2EwMWQyMjM0MDdiMGMyYWViIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmVkZjRmN2FhZDVlYzFkN2NlZjU1MTUwMDc1ZjI1OTQ5NGI2OWY2NGJkNTY3ZjAzYTQ5ZDE1ZDVhZmVmN2YwNyIsInNlbGVjdGVkIjoiMmVkZjRmN2FhZDVlYzFkN2NlZjU1MTUwMDc1ZjI1OTQ5NGI2OWY2NGJkNTY3ZjAzYTQ5ZDE1ZDVhZmVmN2YwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImZkZDY2OThhZmFjNDk1MjVhYjRkNThkN2E0NDM4NWViMWNhMGU3NjQ5NzA4YTkyNmZjYWUzODMzZmU1NDE1NDYiLCJzZWxlY3RlZCI6ImZkZDY2OThhZmFjNDk1MjVhYjRkNThkN2E0NDM4NWViMWNhMGU3NjQ5NzA4YTkyNmZjYWUzODMzZmU1NDE1NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjc0ZTQ4N2I3ODM2MjNiYmY1YjI0NTkwNDNlNTNjNTVhM2NlYzRkZWY4ZmFkYjNkMWVjYTE0YWZiYzJkZjNkMyIsInNlbGVjdGVkIjoiYjc0ZTQ4N2I3ODM2MjNiYmY1YjI0NTkwNDNlNTNjNTVhM2NlYzRkZWY4ZmFkYjNkMWVjYTE0YWZiYzJkZjNkMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDliM2I1ODliMzg4NWQ1ZDRjNzRhMGZlMTlhYWI4MTk3MWE0MjllYjgyMjg0OGQ4NjQ0ZmVhZDk0YTc3MjRjZiIsInNlbGVjdGVkIjoiZDliM2I1ODliMzg4NWQ1ZDRjNzRhMGZlMTlhYWI4MTk3MWE0MjllYjgyMjg0OGQ4NjQ0ZmVhZDk0YTc3MjRjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJkNjk5ZTA5OTFhZjVkZTVkMWI1YTc5ODNkNDUyZGFiYWVjMjU5ZDA0ZDBkYzYwOGRjY2U5Yjg5YTZjZDUwZmE2Iiwic2VsZWN0ZWQiOiJkNjk5ZTA5OTFhZjVkZTVkMWI1YTc5ODNkNDUyZGFiYWVjMjU5ZDA0ZDBkYzYwOGRjY2U5Yjg5YTZjZDUwZmE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGI4NDY4YmYyYzFmNmYxODFkMTgzYzA4NDNmNWM5NTc5Njg0NzdiMzg4YThkZmQ5NDNkMTllOGE4YWUzYWEzOSIsInNlbGVjdGVkIjoiMGI4NDY4YmYyYzFmNmYxODFkMTgzYzA4NDNmNWM5NTc5Njg0NzdiMzg4YThkZmQ5NDNkMTllOGE4YWUzYWEzOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5NmE0YmY1YTA5NDE0Njg5OTQ3ZjUxN2ZlMDdkNWNiY2ZkMmIwNzAwNTlmZGI4ZDA4ZjhhNDZjZGRhZWJjZjNmIiwic2VsZWN0ZWQiOiI5NmE0YmY1YTA5NDE0Njg5OTQ3ZjUxN2ZlMDdkNWNiY2ZkMmIwNzAwNTlmZGI4ZDA4ZjhhNDZjZGRhZWJjZjNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjNhZThkYzA2NmYzMDkzNWYzZjNmNDRiMzI4ZTU0OTZhMmIzY2I3NWNlZGI1NTU5NjZhZDZhMDc5NzQ5ZmY3NiIsInNlbGVjdGVkIjoiZjNhZThkYzA2NmYzMDkzNWYzZjNmNDRiMzI4ZTU0OTZhMmIzY2I3NWNlZGI1NTU5NjZhZDZhMDc5NzQ5ZmY3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjZjAyMTU1OTExMDk1MmIyZWQzZGJkMGQwYjhkNzdiYzM2NDMxNjJlYjM4MmJkZjU4MGE5ZjM2M2QxYmM1NjIwIiwic2VsZWN0ZWQiOiJjZjAyMTU1OTExMDk1MmIyZWQzZGJkMGQwYjhkNzdiYzM2NDMxNjJlYjM4MmJkZjU4MGE5ZjM2M2QxYmM1NjIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNhZGRiYTRjNmMxZGM1MzE5MjNjZGEzNjg4NmFlNGRiNDhjN2YyMTMwNDY4Y2I0NGQ2Nzg2NDdmNTUyY2JjNjMiLCJzZWxlY3RlZCI6IjNhZGRiYTRjNmMxZGM1MzE5MjNjZGEzNjg4NmFlNGRiNDhjN2YyMTMwNDY4Y2I0NGQ2Nzg2NDdmNTUyY2JjNjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTJjZTUzOGJjODhkZDY1ZmY3OGY4YjY4ODY0ZDQxODk1ODQxNjYxOWY3ODhkZjgxODZhNWI0MjAxZWY0MDE2MSIsInNlbGVjdGVkIjoiOTJjZTUzOGJjODhkZDY1ZmY3OGY4YjY4ODY0ZDQxODk1ODQxNjYxOWY3ODhkZjgxODZhNWI0MjAxZWY0MDE2MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTRmNTYxOGMwNGUwYWVlMGQyNTExYjgyNDIxZDA2Njg0NTM2YTM0MzFlNWVhOTdjYTE2ODA2MDdhMDRlMTdhZiIsInNlbGVjdGVkIjoiZTRmNTYxOGMwNGUwYWVlMGQyNTExYjgyNDIxZDA2Njg0NTM2YTM0MzFlNWVhOTdjYTE2ODA2MDdhMDRlMTdhZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJzZWxlY3RlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4YTk2YjdiNjUwODFlYjA3YTY2MmUyMjc3YTVjZWU1MjlhOGM3Yzc1ZGE1MGJhNGUzNDEwMGIyMDY1ODg5OTNhIiwic2VsZWN0ZWQiOiI4YTk2YjdiNjUwODFlYjA3YTY2MmUyMjc3YTVjZWU1MjlhOGM3Yzc1ZGE1MGJhNGUzNDEwMGIyMDY1ODg5OTNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTUwOGJiZGNlOTI2OWRhNzY1NjU2NjU1MTMzODg3ODA4ZjJhNDk3ODE3ZWM5NjczNTQ1ZTEwMjIwYWNhMTBhZSIsInNlbGVjdGVkIjoiOTUwOGJiZGNlOTI2OWRhNzY1NjU2NjU1MTMzODg3ODA4ZjJhNDk3ODE3ZWM5NjczNTQ1ZTEwMjIwYWNhMTBhZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWYyZTgxNGMzOTZkNDA0Y2Y3ZTYwMTJhMGI0ZWE2OWNiOGM2NmIyMmFiZDMyOTA3ODZlYjkxMTM5MjJhNmIzZSIsInNlbGVjdGVkIjoiNWYyZTgxNGMzOTZkNDA0Y2Y3ZTYwMTJhMGI0ZWE2OWNiOGM2NmIyMmFiZDMyOTA3ODZlYjkxMTM5MjJhNmIzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmUwZDljYTc0OTJjYjA3NjU2MjFjYjE0Mzk0NjIwZTcxZDI3ZjVjZTBjMmQ0ZmM4NDdhNjdlMzk1Yjk1NWNkZSIsInNlbGVjdGVkIjoiNmUwZDljYTc0OTJjYjA3NjU2MjFjYjE0Mzk0NjIwZTcxZDI3ZjVjZTBjMmQ0ZmM4NDdhNjdlMzk1Yjk1NWNkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjdjNzM4YTVkYWE1MDE4MmE0MmY5YTUxYTRhOWViMjA3YTIwYjlmMWE0ZWRkNzdlNDZmYTBlOGJjNmYwMTRiNCIsInNlbGVjdGVkIjoiZjdjNzM4YTVkYWE1MDE4MmE0MmY5YTUxYTRhOWViMjA3YTIwYjlmMWE0ZWRkNzdlNDZmYTBlOGJjNmYwMTRiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU0MDdlNzY3MGQ3MmM5NDkxMmUwNzMzOTk2ODJjMGMxOWYwZjBkMmI1ZjY1MjRhMzNjMzkwZjRlNWUzOTgwN2EiLCJzZWxlY3RlZCI6IjU0MDdlNzY3MGQ3MmM5NDkxMmUwNzMzOTk2ODJjMGMxOWYwZjBkMmI1ZjY1MjRhMzNjMzkwZjRlNWUzOTgwN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJzZWxlY3RlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmY4ZjBjZmUwMzA5NGMxYzEwNDBmODM1MTQ4ZDk0NDk1ZTNmNDllYzYyODZmNjFkMjc2Y2U2MjY0YTZkODlmZCIsInNlbGVjdGVkIjoiZmY4ZjBjZmUwMzA5NGMxYzEwNDBmODM1MTQ4ZDk0NDk1ZTNmNDllYzYyODZmNjFkMjc2Y2U2MjY0YTZkODlmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDI4YWU5OWI4MGU1YmU3MjlmZDcwNjE4ZDQ0NzNmNzY3NTE5M2UwOWViMmVmMDkxM2E5YTBlMGMwNDhiOTU4MiIsInNlbGVjdGVkIjoiMDI4YWU5OWI4MGU1YmU3MjlmZDcwNjE4ZDQ0NzNmNzY3NTE5M2UwOWViMmVmMDkxM2E5YTBlMGMwNDhiOTU4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZjJlODE0YzM5NmQ0MDRjZjdlNjAxMmEwYjRlYTY5Y2I4YzY2YjIyYWJkMzI5MDc4NmViOTExMzkyMmE2YjNlIiwic2VsZWN0ZWQiOiI1ZjJlODE0YzM5NmQ0MDRjZjdlNjAxMmEwYjRlYTY5Y2I4YzY2YjIyYWJkMzI5MDc4NmViOTExMzkyMmE2YjNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjM4YmM1ZjEyNDhmNWY2YTViN2Y2N2I3NDU3MGFlN2RmM2QzYTI4ZDM2NjAwNjg2NGZlNzJjNDQ3OTUyN2Q4YjMiLCJzZWxlY3RlZCI6IjM4YmM1ZjEyNDhmNWY2YTViN2Y2N2I3NDU3MGFlN2RmM2QzYTI4ZDM2NjAwNjg2NGZlNzJjNDQ3OTUyN2Q4YjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMTUwMDNiM2U1NGU4NzExY2Q5MmJlYWZhYTVkMDJmODIwNTJiYjZiNTE2MzkzZWQ2NTBlMTFkOGNjYWE3MDA3Iiwic2VsZWN0ZWQiOiJmMTUwMDNiM2U1NGU4NzExY2Q5MmJlYWZhYTVkMDJmODIwNTJiYjZiNTE2MzkzZWQ2NTBlMTFkOGNjYWE3MDA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjJjMWQzM2I3OGFiYzM5ZjE4NDkzYzBhMWNkNzE5ZmM2MDgxODNiNTg3YWQzNTJkZTQxMzdhZDY2OGNhMGMzYzciLCJzZWxlY3RlZCI6IjJjMWQzM2I3OGFiYzM5ZjE4NDkzYzBhMWNkNzE5ZmM2MDgxODNiNTg3YWQzNTJkZTQxMzdhZDY2OGNhMGMzYzciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxMmFhMGEzODllYjc2Yjk2YjYxYzQ0ZDFjMjFmMTRlMGExNWM0NTRjZmU0ODJmZmFmZjM3ZDVmYmJlMmRjZDllIiwic2VsZWN0ZWQiOiIxMmFhMGEzODllYjc2Yjk2YjYxYzQ0ZDFjMjFmMTRlMGExNWM0NTRjZmU0ODJmZmFmZjM3ZDVmYmJlMmRjZDllIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmIzZWQxMWU0MWJjZTEwNzE3OTY3YjIyMDkyOTljNmI5OTY3MzNmYTI3MDQ1ZGQ1OGExZmE1ZGEzYWM5MDNjZSIsInNlbGVjdGVkIjoiZmIzZWQxMWU0MWJjZTEwNzE3OTY3YjIyMDkyOTljNmI5OTY3MzNmYTI3MDQ1ZGQ1OGExZmE1ZGEzYWM5MDNjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDNlYmE0ZmVmYWY2MzEyZmFjYjlhZTNkNWRmNzgwNzI3NDlmZTJlMmU4YTBiOTRiMTFlOGJmM2Q3YmI1MTllMSIsInNlbGVjdGVkIjoiNDNlYmE0ZmVmYWY2MzEyZmFjYjlhZTNkNWRmNzgwNzI3NDlmZTJlMmU4YTBiOTRiMTFlOGJmM2Q3YmI1MTllMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWIxZjA5MTJkYjMxYWU2NjcwY2FjMTA3ZDlkZDZiOWFkY2UxODMyZWUzMTgyZTIyMmQwNzM0NzIwYjVmODZhMCIsInNlbGVjdGVkIjoiOWIxZjA5MTJkYjMxYWU2NjcwY2FjMTA3ZDlkZDZiOWFkY2UxODMyZWUzMTgyZTIyMmQwNzM0NzIwYjVmODZhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTA1M2NiMjhhMmU0NDhiOWJmMTA5MDlkZDUxNjJmOTllZTgzM2NhYTI1ODM5ODk3Yzg2MGEyM2FjMjZlNTg1MiIsInNlbGVjdGVkIjoiZTA1M2NiMjhhMmU0NDhiOWJmMTA5MDlkZDUxNjJmOTllZTgzM2NhYTI1ODM5ODk3Yzg2MGEyM2FjMjZlNTg1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImZiNmIyZjdkZTU5MzE1Nzk4MmRiZTA3ZDk5YTlhZWQyZmE0MDI2NWFmZjJlZDdlYzQxMzU0ZGZhZDg3YWZhYzEiLCJzZWxlY3RlZCI6ImZiNmIyZjdkZTU5MzE1Nzk4MmRiZTA3ZDk5YTlhZWQyZmE0MDI2NWFmZjJlZDdlYzQxMzU0ZGZhZDg3YWZhYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjE2YTEzNjM4YTcyM2JiMjY4ZTc0NDY0MTM5ZTBkNzFiY2ZkZGEwNzI0OTg5YTFkZmQxZDI1Y2E5M2FjZTNkZmIiLCJzZWxlY3RlZCI6IjE2YTEzNjM4YTcyM2JiMjY4ZTc0NDY0MTM5ZTBkNzFiY2ZkZGEwNzI0OTg5YTFkZmQxZDI1Y2E5M2FjZTNkZmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4MTZhZmVkYTY5NGUzYTJkZWEzMmYzYTExZDg4OTUyMzJlM2UyYmVlYWQzNzgwMGRjNDM2MmZiZjQxYjc0OTkzIiwic2VsZWN0ZWQiOiI4MTZhZmVkYTY5NGUzYTJkZWEzMmYzYTExZDg4OTUyMzJlM2UyYmVlYWQzNzgwMGRjNDM2MmZiZjQxYjc0OTkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc0Zyb21Tb3VyY2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc0Zyb21Tb3VyY2VcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2Yjg5MzEyMDUzZWQyZDgxYjBmNTMzNjg4MDM1YmM4MDEzYzcwNDY1YmM3NTk2NDdiOTgwNTg4ZmE2MmUyZGRhIiwic2VsZWN0ZWQiOiI2Yjg5MzEyMDUzZWQyZDgxYjBmNTMzNjg4MDM1YmM4MDEzYzcwNDY1YmM3NTk2NDdiOTgwNTg4ZmE2MmUyZGRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc0Zyb21Tb3VyY2VcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwic2VsZWN0ZWQiOiJkZGI0YmU0ZDJlMjQ4YWZkZjM3OWU0YmI5YWY0ZmI2MmIwMjNjZWU1NGFkYWYxNjg2YjUxNjE1ZjA4NWU5OTgzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc0Zyb21Tb3VyY2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZjQ3MDU1Y2M1MmNmZGRlYjAxYTVhZWRiYmVmNzg1ZmE5YzI3NGNkMjU1ZWFmYWRjZWM3MThjNGIzOWRjNzExIiwic2VsZWN0ZWQiOiI4ZjQ3MDU1Y2M1MmNmZGRlYjAxYTVhZWRiYmVmNzg1ZmE5YzI3NGNkMjU1ZWFmYWRjZWM3MThjNGIzOWRjNzExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc0Zyb21Tb3VyY2VcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZThhZTk5NmFjYjk0MmJlODczYjUyZjQ1NTBmZWFiYzU1NWVmMTkyZjViYjhjZTRhNzc5MWE1MDEwNmRiZWYyIiwic2VsZWN0ZWQiOiI3ZThhZTk5NmFjYjk0MmJlODczYjUyZjQ1NTBmZWFiYzU1NWVmMTkyZjViYjhjZTRhNzc5MWE1MDEwNmRiZWYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc0Zyb21Tb3VyY2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjEzYzgzNDRiNTZiYWQ3NjJiY2UxYzM1OGYzODdkZjUxOTg4ZmUxNTgxMmY5OGRmYjczZjM5YzVlNjFkZDMxNSIsInNlbGVjdGVkIjoiYjEzYzgzNDRiNTZiYWQ3NjJiY2UxYzM1OGYzODdkZjUxOTg4ZmUxNTgxMmY5OGRmYjczZjM5YzVlNjFkZDMxNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NGcm9tU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NGcm9tU291cmNlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NGcm9tU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzRnJvbVNvdXJjZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmUzYzBlMmViNDE5YWY4NzM1YjI4NWQ4YWQ1ZmRkNDNmMmIyMzU4OTRmZmNhMDZjOGIwNGRjZWMzZjZiMWUxZSIsInNlbGVjdGVkIjoiNmUzYzBlMmViNDE5YWY4NzM1YjI4NWQ4YWQ1ZmRkNDNmMmIyMzU4OTRmZmNhMDZjOGIwNGRjZWMzZjZiMWUxZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NGcm9tU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
