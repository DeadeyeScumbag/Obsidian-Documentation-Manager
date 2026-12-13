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
// header: string (required) - The Markdown header to search for bug markers.
// type: "function" | "jsdoc" (required) - The type of bug marker to look for ("jsdoc" or "function").
const result = bugMarkerPositions(header, type);
// result: { starts: number[]; ends: number[]; }
```
<!-- /id:example -->
<!-- odm:example-hash:cb99cfd2799b576a1178dd2bb0128d7bf786a0dd820d7c529d1605600a3aae56 -->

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
// header: string (required) - The Markdown header.
const result = ensureFileBugSection(header);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:0c6f6f1dc312314013d538c0595e78464c6f7dc3205e83b519da0d2022aa9ebc -->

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
// header: string (required) - The Markdown header.
const result = removeEmptyFileBugSection(header);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:9b6c31bed63bbcf73d230c6fed2aead8c944b43146b53b2bb75a9bae902ea64d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `header.replace`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:37fd873a21991bac48a6b6a03ea250481f559191e37a3928d81df20bbb1d3417 -->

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
// content: string (required) - The saved source text.
// fileName: string (required) - The source filename, including its extension.
// excludeFunctionComments: boolean (optional; default: false) - Whether to exclude bug comments found within function JSDoc blocks.
const result = extractJsDocBugs(content, fileName, excludeFunctionComments);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:072beb8cfd431380f5f0162a7b3c2a640c3852c5ccfbb58be83274dc3428f4f0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `content.includes`, `project.createSourceFile`, `source
    .getDescendants()
    .filter`, `source
    .getDescendants`, `tokens
    .map((token) => ({ start: token.getStart(), end: token.getEnd() }))
    .sort`, `tokens
    .map`, `getExportedFunctions(source, true).flatMap`, `getExportedFunctions`, `token.getPos`, `token.getEnd`, `ts.getLeadingCommentRanges`, `ts.getTrailingCommentRanges`, `content.startsWith`, `insideToken`, `comments.set`, `content.slice`, `[...comments]
    .sort(([a], [b]) => a - b)
    .flatMap`, `[...comments]
    .sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6403ce9a1b1d9e7d89c3ace3354235b41b164594d1e32accd525184ebf0c25ea -->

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
// description: string (required) - The bug description to render.
const result = renderJsDocBug(description);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:c1c347d1f767a3b337d9b9af80519337de3c6a34280b71134a4f3ba01392da17 -->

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
// header: string (required) - The Markdown header.
// bugs: string[] (required) - The source bug descriptions.
const result = updateJsDocBugs(header, bugs);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:303f5039f22c190b86c7a4113aafa2d2b286cec7d3c9f598e3a607834f8300e8 -->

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

<!-- odm:generated-baseline:eyJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGJhMzlkMzk4MWZkYTZkZjdjN2Q3YjZmNjYzYWM4OWExMzZjMDg1ZDI1MGYyOTlmODA5OGEyYTJhMTkxOTk3NiIsInNlbGVjdGVkIjoiOGJhMzlkMzk4MWZkYTZkZjdjN2Q3YjZmNjYzYWM4OWExMzZjMDg1ZDI1MGYyOTlmODA5OGEyYTJhMTkxOTk3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZGRkMDM3MjcyN2JlYjYyMzJiOWNiYTMyN2VkNGYzYzYzOTlmNGM0NWI5YTc2ODMxMGQwNDBkOWQxNGE5YWQ4OCIsInNlbGVjdGVkIjoiZGRkMDM3MjcyN2JlYjYyMzJiOWNiYTMyN2VkNGYzYzYzOTlmNGM0NWI5YTc2ODMxMGQwNDBkOWQxNGE5YWQ4OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMzJlMTJhMGMyZDVjYTY0YjA2OTEzMTM3ZTY5NzVmMDg0ZGFkZDc0OGJjMWFlMjY5ZTE0NjUzZDZmODQ3YTFkIiwic2VsZWN0ZWQiOiJiMzJlMTJhMGMyZDVjYTY0YjA2OTEzMTM3ZTY5NzVmMDg0ZGFkZDc0OGJjMWFlMjY5ZTE0NjUzZDZmODQ3YTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjhmNDcwNTVjYzUyY2ZkZGViMDFhNWFlZGJiZWY3ODVmYTljMjc0Y2QyNTVlYWZhZGNlYzcxOGM0YjM5ZGM3MTEiLCJzZWxlY3RlZCI6IjhmNDcwNTVjYzUyY2ZkZGViMDFhNWFlZGJiZWY3ODVmYTljMjc0Y2QyNTVlYWZhZGNlYzcxOGM0YjM5ZGM3MTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwNzJiZWI4Y2ZkNDMxMzgwZjVmMDE2MmE3YjNjMmE2NDBjMzg1MmM1Y2NmYmI1OGJlODMyNzRkYzM0MjhmNGYwIiwic2VsZWN0ZWQiOiIwNzJiZWI4Y2ZkNDMxMzgwZjVmMDE2MmE3YjNjMmE2NDBjMzg1MmM1Y2NmYmI1OGJlODMyNzRkYzM0MjhmNGYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjY0MDNjZTlhMWIxZDllN2Q4OWMzYWNlMzM1NDIzNWI0MWIxNjQ1OTRkMWUzMmFjY2Q1MjUxODRlYmYwYzI1ZWEiLCJzZWxlY3RlZCI6IjY0MDNjZTlhMWIxZDllN2Q4OWMzYWNlMzM1NDIzNWI0MWIxNjQ1OTRkMWUzMmFjY2Q1MjUxODRlYmYwYzI1ZWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleHRyYWN0SnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXh0cmFjdEpzRG9jQnVnc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNmUzYzBlMmViNDE5YWY4NzM1YjI4NWQ4YWQ1ZmRkNDNmMmIyMzU4OTRmZmNhMDZjOGIwNGRjZWMzZjZiMWUxZSIsInNlbGVjdGVkIjoiNmUzYzBlMmViNDE5YWY4NzM1YjI4NWQ4YWQ1ZmRkNDNmMmIyMzU4OTRmZmNhMDZjOGIwNGRjZWMzZjZiMWUxZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4dHJhY3RKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTI5YmI1Yzg2MTM5ZWVlYTIyOWIyYmY3ZjgxOGJjYjZmMGI3YzQyYmRkNTQ0YzMwZTU4MjQwYjUxNWJlMzY4YyIsInNlbGVjdGVkIjoiYTI5YmI1Yzg2MTM5ZWVlYTIyOWIyYmY3ZjgxOGJjYjZmMGI3YzQyYmRkNTQ0YzMwZTU4MjQwYjUxNWJlMzY4YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzMmU4YTZkNjU1MWYxNzA4YWMzNjc0YmI4ZGZmN2M3Y2VkMTJjZmZmMTYwNTNmN2EwMWQyMjM0MDdiMGMyYWViIiwic2VsZWN0ZWQiOiIzMmU4YTZkNjU1MWYxNzA4YWMzNjc0YmI4ZGZmN2M3Y2VkMTJjZmZmMTYwNTNmN2EwMWQyMjM0MDdiMGMyYWViIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmVkZjRmN2FhZDVlYzFkN2NlZjU1MTUwMDc1ZjI1OTQ5NGI2OWY2NGJkNTY3ZjAzYTQ5ZDE1ZDVhZmVmN2YwNyIsInNlbGVjdGVkIjoiMmVkZjRmN2FhZDVlYzFkN2NlZjU1MTUwMDc1ZjI1OTQ5NGI2OWY2NGJkNTY3ZjAzYTQ5ZDE1ZDVhZmVmN2YwNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImZkZDY2OThhZmFjNDk1MjVhYjRkNThkN2E0NDM4NWViMWNhMGU3NjQ5NzA4YTkyNmZjYWUzODMzZmU1NDE1NDYiLCJzZWxlY3RlZCI6ImZkZDY2OThhZmFjNDk1MjVhYjRkNThkN2E0NDM4NWViMWNhMGU3NjQ5NzA4YTkyNmZjYWUzODMzZmU1NDE1NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzAzZjUwMzlmMjJjMTkwYjg2YzdhNDExM2FhZmEyZDJiMjg2Y2VjN2QzYzlmNTk4ZTNhNjA3ODM0ZjgzMDBlOCIsInNlbGVjdGVkIjoiMzAzZjUwMzlmMjJjMTkwYjg2YzdhNDExM2FhZmEyZDJiMjg2Y2VjN2QzYzlmNTk4ZTNhNjA3ODM0ZjgzMDBlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDliM2I1ODliMzg4NWQ1ZDRjNzRhMGZlMTlhYWI4MTk3MWE0MjllYjgyMjg0OGQ4NjQ0ZmVhZDk0YTc3MjRjZiIsInNlbGVjdGVkIjoiZDliM2I1ODliMzg4NWQ1ZDRjNzRhMGZlMTlhYWI4MTk3MWE0MjllYjgyMjg0OGQ4NjQ0ZmVhZDk0YTc3MjRjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInVwZGF0ZUpzRG9jQnVnc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJkNjk5ZTA5OTFhZjVkZTVkMWI1YTc5ODNkNDUyZGFiYWVjMjU5ZDA0ZDBkYzYwOGRjY2U5Yjg5YTZjZDUwZmE2Iiwic2VsZWN0ZWQiOiJkNjk5ZTA5OTFhZjVkZTVkMWI1YTc5ODNkNDUyZGFiYWVjMjU5ZDA0ZDBkYzYwOGRjY2U5Yjg5YTZjZDUwZmE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1widXBkYXRlSnNEb2NCdWdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJ1cGRhdGVKc0RvY0J1Z3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGI4NDY4YmYyYzFmNmYxODFkMTgzYzA4NDNmNWM5NTc5Njg0NzdiMzg4YThkZmQ5NDNkMTllOGE4YWUzYWEzOSIsInNlbGVjdGVkIjoiMGI4NDY4YmYyYzFmNmYxODFkMTgzYzA4NDNmNWM5NTc5Njg0NzdiMzg4YThkZmQ5NDNkMTllOGE4YWUzYWEzOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5NmE0YmY1YTA5NDE0Njg5OTQ3ZjUxN2ZlMDdkNWNiY2ZkMmIwNzAwNTlmZGI4ZDA4ZjhhNDZjZGRhZWJjZjNmIiwic2VsZWN0ZWQiOiI5NmE0YmY1YTA5NDE0Njg5OTQ3ZjUxN2ZlMDdkNWNiY2ZkMmIwNzAwNTlmZGI4ZDA4ZjhhNDZjZGRhZWJjZjNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjNhZThkYzA2NmYzMDkzNWYzZjNmNDRiMzI4ZTU0OTZhMmIzY2I3NWNlZGI1NTU5NjZhZDZhMDc5NzQ5ZmY3NiIsInNlbGVjdGVkIjoiZjNhZThkYzA2NmYzMDkzNWYzZjNmNDRiMzI4ZTU0OTZhMmIzY2I3NWNlZGI1NTU5NjZhZDZhMDc5NzQ5ZmY3NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJjZjAyMTU1OTExMDk1MmIyZWQzZGJkMGQwYjhkNzdiYzM2NDMxNjJlYjM4MmJkZjU4MGE5ZjM2M2QxYmM1NjIwIiwic2VsZWN0ZWQiOiJjZjAyMTU1OTExMDk1MmIyZWQzZGJkMGQwYjhkNzdiYzM2NDMxNjJlYjM4MmJkZjU4MGE5ZjM2M2QxYmM1NjIwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjNhZGRiYTRjNmMxZGM1MzE5MjNjZGEzNjg4NmFlNGRiNDhjN2YyMTMwNDY4Y2I0NGQ2Nzg2NDdmNTUyY2JjNjMiLCJzZWxlY3RlZCI6IjNhZGRiYTRjNmMxZGM1MzE5MjNjZGEzNjg4NmFlNGRiNDhjN2YyMTMwNDY4Y2I0NGQ2Nzg2NDdmNTUyY2JjNjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2I5OWNmZDI3OTliNTc2YTExNzhkZDJiYjAxMjhkN2JmNzg2YTBkZDgyMGQ3YzUyOWQxNjA1NjAwYTNhYWU1NiIsInNlbGVjdGVkIjoiY2I5OWNmZDI3OTliNTc2YTExNzhkZDJiYjAxMjhkN2JmNzg2YTBkZDgyMGQ3YzUyOWQxNjA1NjAwYTNhYWU1NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTRmNTYxOGMwNGUwYWVlMGQyNTExYjgyNDIxZDA2Njg0NTM2YTM0MzFlNWVhOTdjYTE2ODA2MDdhMDRlMTdhZiIsInNlbGVjdGVkIjoiZTRmNTYxOGMwNGUwYWVlMGQyNTExYjgyNDIxZDA2Njg0NTM2YTM0MzFlNWVhOTdjYTE2ODA2MDdhMDRlMTdhZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImJ1Z01hcmtlclBvc2l0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYnVnTWFya2VyUG9zaXRpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJzZWxlY3RlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJidWdNYXJrZXJQb3NpdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI4YTk2YjdiNjUwODFlYjA3YTY2MmUyMjc3YTVjZWU1MjlhOGM3Yzc1ZGE1MGJhNGUzNDEwMGIyMDY1ODg5OTNhIiwic2VsZWN0ZWQiOiI4YTk2YjdiNjUwODFlYjA3YTY2MmUyMjc3YTVjZWU1MjlhOGM3Yzc1ZGE1MGJhNGUzNDEwMGIyMDY1ODg5OTNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTUwOGJiZGNlOTI2OWRhNzY1NjU2NjU1MTMzODg3ODA4ZjJhNDk3ODE3ZWM5NjczNTQ1ZTEwMjIwYWNhMTBhZSIsInNlbGVjdGVkIjoiOTUwOGJiZGNlOTI2OWRhNzY1NjU2NjU1MTMzODg3ODA4ZjJhNDk3ODE3ZWM5NjczNTQ1ZTEwMjIwYWNhMTBhZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWYyZTgxNGMzOTZkNDA0Y2Y3ZTYwMTJhMGI0ZWE2OWNiOGM2NmIyMmFiZDMyOTA3ODZlYjkxMTM5MjJhNmIzZSIsInNlbGVjdGVkIjoiNWYyZTgxNGMzOTZkNDA0Y2Y3ZTYwMTJhMGI0ZWE2OWNiOGM2NmIyMmFiZDMyOTA3ODZlYjkxMTM5MjJhNmIzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmUwZDljYTc0OTJjYjA3NjU2MjFjYjE0Mzk0NjIwZTcxZDI3ZjVjZTBjMmQ0ZmM4NDdhNjdlMzk1Yjk1NWNkZSIsInNlbGVjdGVkIjoiNmUwZDljYTc0OTJjYjA3NjU2MjFjYjE0Mzk0NjIwZTcxZDI3ZjVjZTBjMmQ0ZmM4NDdhNjdlMzk1Yjk1NWNkZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMGM2ZjZmMWRjMzEyMzE0MDEzZDUzOGMwNTk1ZTc4NDY0YzZmN2RjMzIwNWU4M2I1MTlkYTBkMjAyMmFhOWViYyIsInNlbGVjdGVkIjoiMGM2ZjZmMWRjMzEyMzE0MDEzZDUzOGMwNTk1ZTc4NDY0YzZmN2RjMzIwNWU4M2I1MTlkYTBkMjAyMmFhOWViYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImVuc3VyZUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjU0MDdlNzY3MGQ3MmM5NDkxMmUwNzMzOTk2ODJjMGMxOWYwZjBkMmI1ZjY1MjRhMzNjMzkwZjRlNWUzOTgwN2EiLCJzZWxlY3RlZCI6IjU0MDdlNzY3MGQ3MmM5NDkxMmUwNzMzOTk2ODJjMGMxOWYwZjBkMmI1ZjY1MjRhMzNjMzkwZjRlNWUzOTgwN2EiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZW5zdXJlRmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJzZWxlY3RlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJlbnN1cmVGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmY4ZjBjZmUwMzA5NGMxYzEwNDBmODM1MTQ4ZDk0NDk1ZTNmNDllYzYyODZmNjFkMjc2Y2U2MjY0YTZkODlmZCIsInNlbGVjdGVkIjoiZmY4ZjBjZmUwMzA5NGMxYzEwNDBmODM1MTQ4ZDk0NDk1ZTNmNDllYzYyODZmNjFkMjc2Y2U2MjY0YTZkODlmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDI4YWU5OWI4MGU1YmU3MjlmZDcwNjE4ZDQ0NzNmNzY3NTE5M2UwOWViMmVmMDkxM2E5YTBlMGMwNDhiOTU4MiIsInNlbGVjdGVkIjoiMDI4YWU5OWI4MGU1YmU3MjlmZDcwNjE4ZDQ0NzNmNzY3NTE5M2UwOWViMmVmMDkxM2E5YTBlMGMwNDhiOTU4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ZjJlODE0YzM5NmQ0MDRjZjdlNjAxMmEwYjRlYTY5Y2I4YzY2YjIyYWJkMzI5MDc4NmViOTExMzkyMmE2YjNlIiwic2VsZWN0ZWQiOiI1ZjJlODE0YzM5NmQ0MDRjZjdlNjAxMmEwYjRlYTY5Y2I4YzY2YjIyYWJkMzI5MDc4NmViOTExMzkyMmE2YjNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjM4YmM1ZjEyNDhmNWY2YTViN2Y2N2I3NDU3MGFlN2RmM2QzYTI4ZDM2NjAwNjg2NGZlNzJjNDQ3OTUyN2Q4YjMiLCJzZWxlY3RlZCI6IjM4YmM1ZjEyNDhmNWY2YTViN2Y2N2I3NDU3MGFlN2RmM2QzYTI4ZDM2NjAwNjg2NGZlNzJjNDQ3OTUyN2Q4YjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YjZjMzFiZWQ2M2JiY2Y3M2QyMzBjNmZlZDJhZWFkOGM5NDRiNDMxNDZiNTNiMmJiNzVhOWJhZTkwMmVhNjRkIiwic2VsZWN0ZWQiOiI5YjZjMzFiZWQ2M2JiY2Y3M2QyMzBjNmZlZDJhZWFkOGM5NDRiNDMxNDZiNTNiMmJiNzVhOWJhZTkwMmVhNjRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjM3ZmQ4NzNhMjE5OTFiYWM0OGE2YjZhMDNlYTI1MDQ4MWY1NTkxOTFlMzdhMzkyOGQ4MWRmMjBiYmIxZDM0MTciLCJzZWxlY3RlZCI6IjM3ZmQ4NzNhMjE5OTFiYWM0OGE2YjZhMDNlYTI1MDQ4MWY1NTkxOTFlMzdhMzkyOGQ4MWRmMjBiYmIxZDM0MTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1vdmVFbXB0eUZpbGVCdWdTZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtb3ZlRW1wdHlGaWxlQnVnU2VjdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsInNlbGVjdGVkIjoiMjViZWQ5NGU5YzU5ODY1MzczMjNlMmYzYTgyYmExMzM1MmZjZGQyM2E0ZGY0MzZiYmM5MTRhODQ5M2IwODkzOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbW92ZUVtcHR5RmlsZUJ1Z1NlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxMmFhMGEzODllYjc2Yjk2YjYxYzQ0ZDFjMjFmMTRlMGExNWM0NTRjZmU0ODJmZmFmZjM3ZDVmYmJlMmRjZDllIiwic2VsZWN0ZWQiOiIxMmFhMGEzODllYjc2Yjk2YjYxYzQ0ZDFjMjFmMTRlMGExNWM0NTRjZmU0ODJmZmFmZjM3ZDVmYmJlMmRjZDllIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmIzZWQxMWU0MWJjZTEwNzE3OTY3YjIyMDkyOTljNmI5OTY3MzNmYTI3MDQ1ZGQ1OGExZmE1ZGEzYWM5MDNjZSIsInNlbGVjdGVkIjoiZmIzZWQxMWU0MWJjZTEwNzE3OTY3YjIyMDkyOTljNmI5OTY3MzNmYTI3MDQ1ZGQ1OGExZmE1ZGEzYWM5MDNjZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDNlYmE0ZmVmYWY2MzEyZmFjYjlhZTNkNWRmNzgwNzI3NDlmZTJlMmU4YTBiOTRiMTFlOGJmM2Q3YmI1MTllMSIsInNlbGVjdGVkIjoiNDNlYmE0ZmVmYWY2MzEyZmFjYjlhZTNkNWRmNzgwNzI3NDlmZTJlMmU4YTBiOTRiMTFlOGJmM2Q3YmI1MTllMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsInNlbGVjdGVkIjoiNTZmNTM2M2RjOGJlNDJhYjk0MThjYWUwNzE0NDJlYjY3YzEwNDk5NDFjMjRmYzMzYzM0YWZiYjIzNWM5YWYwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWIxZjA5MTJkYjMxYWU2NjcwY2FjMTA3ZDlkZDZiOWFkY2UxODMyZWUzMTgyZTIyMmQwNzM0NzIwYjVmODZhMCIsInNlbGVjdGVkIjoiOWIxZjA5MTJkYjMxYWU2NjcwY2FjMTA3ZDlkZDZiOWFkY2UxODMyZWUzMTgyZTIyMmQwNzM0NzIwYjVmODZhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzFjMzQ3ZDFmNzY3YTNiMzM3ZDliOWFmODA1MTkzMzdkZTNjNmEzNDI4MGI3MTEzNGE0ZjNiYTAxMzkyZGExNyIsInNlbGVjdGVkIjoiYzFjMzQ3ZDFmNzY3YTNiMzM3ZDliOWFmODA1MTkzMzdkZTNjNmEzNDI4MGI3MTEzNGE0ZjNiYTAxMzkyZGExNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbmRlckpzRG9jQnVnXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImZiNmIyZjdkZTU5MzE1Nzk4MmRiZTA3ZDk5YTlhZWQyZmE0MDI2NWFmZjJlZDdlYzQxMzU0ZGZhZDg3YWZhYzEiLCJzZWxlY3RlZCI6ImZiNmIyZjdkZTU5MzE1Nzk4MmRiZTA3ZDk5YTlhZWQyZmE0MDI2NWFmZjJlZDdlYzQxMzU0ZGZhZDg3YWZhYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVuZGVySnNEb2NCdWdcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJzZWxlY3RlZCI6IjI1MTFjMWMyYjYxNzcxMzI5YmNkOTAyMjUwYjgxMTQxNzAwNTc1NDg4MDFmNjZlMzYwY2QzMmE0ODgzMzAyYjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW5kZXJKc0RvY0J1Z1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
