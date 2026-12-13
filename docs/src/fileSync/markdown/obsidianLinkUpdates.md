---
fileName: "[obsidianLinkUpdates.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/obsidianLinkUpdates.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
  - "[obsidianLinkRepair](src/commands/obsidianLinkRepair.md)"
  - "[propsEditor](src/commands/propsEditor.md)"
  - "[documentHealthCache](src/views/documentHealthCache.md)"
  - "[documentProperties](src/views/documentProperties.md)"
  - "[crud](src/fileSync/markdown/crud.md)"
---
# findVaultRoot
---
<!-- id:functionDescription -->
Searches upward from a document for an Obsidian vault.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1ca1ceac8416035b26e0914bf559f74e13064373d3e01cdb1d32c34943aefc11 -->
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
<!-- id:propsTable.documentPath -->
<tr>
<!-- id:propsTable.documentPath.name -->
<td style="vertical-align: middle;"><code>documentPath</code></td>
<!-- /id:propsTable.documentPath.name -->
<!-- id:propsTable.documentPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentPath.type -->
<!-- id:propsTable.documentPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documentPath.req -->
<!-- id:propsTable.documentPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentPath.default -->
<!-- id:propsTable.documentPath.desciption -->
<td style="vertical-align: middle;">The document path.</td>
<!-- /id:propsTable.documentPath.desciption -->
</tr>
<!-- /id:propsTable.documentPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The vault root, or undefined if none is found.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:4cd67e441d65b7e37e36acdf5b831c1b198ab581d34b8b02fe16e46bd4db0df9 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await findVaultRoot(documentPath);
// result: string | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:a34fc0639e9b7e079163838d80ef5b4a5edb3c5a04746c5d5ef182f7243e9814 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.dirname`, `(await fs.stat(path.join(directory, ".obsidian"))).isDirectory`, `fs.stat`, `path.join`, `isMissingPathError`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:81d93ff753fc88a5d908582b9a41629b39c4a81f4927d0755f27a437d666a3da -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `node:fs/promises`, `../errorHandling/checks`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b409f8897100e529e1ec9e8a38b64f18f3dfc44e2a63036fb54e7d266c2a9e8d -->



---
<br>
<br>


# mdFiles
---
<!-- id:functionDescription -->
Collects Markdown files under a documentation root.
<!-- /id:functionDescription -->
<!-- odm:description-hash:00cf14bf920ae024fb07ed4a6babc9ad8138c0e129bea522d15bbcb9d5ed688c -->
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
<!-- id:propsTable.root -->
<tr>
<!-- id:propsTable.root.name -->
<td style="vertical-align: middle;"><code>root</code></td>
<!-- /id:propsTable.root.name -->
<!-- id:propsTable.root.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.root.type -->
<!-- id:propsTable.root.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.root.req -->
<!-- id:propsTable.root.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.root.default -->
<!-- id:propsTable.root.desciption -->
<td style="vertical-align: middle;">The documentation root to scan.</td>
<!-- /id:propsTable.root.desciption -->
</tr>
<!-- /id:propsTable.root -->
<!-- id:propsTable.templates -->
<tr>
<!-- id:propsTable.templates.name -->
<td style="vertical-align: middle;"><code>templates</code></td>
<!-- /id:propsTable.templates.name -->
<!-- id:propsTable.templates.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.templates.type -->
<!-- id:propsTable.templates.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.templates.req -->
<!-- id:propsTable.templates.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.templates.default -->
<!-- id:propsTable.templates.desciption -->
<td style="vertical-align: middle;">The template directory to exclude from the scan.</td>
<!-- /id:propsTable.templates.desciption -->
</tr>
<!-- /id:propsTable.templates -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The sorted Markdown file paths.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f9edc2918a87162f5adc4988215d271392b1bec09260d3c5f7e051ed096560ee -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await mdFiles(root, templates);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:54ba568cb6854090d1d0ee241ea2097babf5ab8ddb58f758abd4138a0cd665ef -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `visit`, `files.sort`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:4c3028c49f3c455ad5e6de383cfeef7af49c0855534ac0f261d6cf2c9b50287e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9fde1f793c80ee5cf8b991b3da54f1bc2d0cfca3bcb79f84149ad5f765f3f2ae -->



---
<br>
<br>


# prepareObsidianLinkUpdates
---
<!-- id:functionDescription -->
Prepares link updates for targets removed from a changed document.
<!-- /id:functionDescription -->
<!-- odm:description-hash:84d4cc925b238ccdd9decb4bca3da0700a1dc2eb124cd3dc2139dfa643e744e4 -->
## Properties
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
<!-- id:propsTable.documentPath -->
<tr>
<!-- id:propsTable.documentPath.name -->
<td style="vertical-align: middle;"><code>documentPath</code></td>
<!-- /id:propsTable.documentPath.name -->
<!-- id:propsTable.documentPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentPath.type -->
<!-- id:propsTable.documentPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documentPath.req -->
<!-- id:propsTable.documentPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentPath.default -->
<!-- id:propsTable.documentPath.desciption -->
<td style="vertical-align: middle;">The changed document path.</td>
<!-- /id:propsTable.documentPath.desciption -->
</tr>
<!-- /id:propsTable.documentPath -->
<!-- id:propsTable.original -->
<tr>
<!-- id:propsTable.original.name -->
<td style="vertical-align: middle;"><code>original</code></td>
<!-- /id:propsTable.original.name -->
<!-- id:propsTable.original.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.original.type -->
<!-- id:propsTable.original.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.original.req -->
<!-- id:propsTable.original.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.original.default -->
<!-- id:propsTable.original.desciption -->
<td style="vertical-align: middle;">The original document content.</td>
<!-- /id:propsTable.original.desciption -->
</tr>
<!-- /id:propsTable.original -->
<!-- id:propsTable.updated -->
<tr>
<!-- id:propsTable.updated.name -->
<td style="vertical-align: middle;"><code>updated</code></td>
<!-- /id:propsTable.updated.name -->
<!-- id:propsTable.updated.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.updated.type -->
<!-- id:propsTable.updated.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.updated.req -->
<!-- id:propsTable.updated.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.updated.default -->
<!-- id:propsTable.updated.desciption -->
<td style="vertical-align: middle;">The proposed document content.</td>
<!-- /id:propsTable.updated.desciption -->
</tr>
<!-- /id:propsTable.updated -->
<!-- id:propsTable.promptForReplacements -->
<tr>
<!-- id:propsTable.promptForReplacements.name -->
<td style="vertical-align: middle;"><code>promptForReplacements</code></td>
<!-- /id:propsTable.promptForReplacements.name -->
<!-- id:propsTable.promptForReplacements.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.promptForReplacements.type -->
<!-- id:propsTable.promptForReplacements.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.promptForReplacements.req -->
<!-- id:propsTable.promptForReplacements.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.promptForReplacements.default -->
<!-- id:propsTable.promptForReplacements.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.promptForReplacements.desciption -->
</tr>
<!-- /id:propsTable.promptForReplacements -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;ObsidianLinkUpdate | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The updated document and guarded link-write callbacks, or undefined if cancelled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d8ef1a8ceff32215ca766e61b56e07a35035a21da826565146c5313722d02409 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await prepareObsidianLinkUpdates(documentPath, original, updated, options);
// result: ObsidianLinkUpdate | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:fc10f9ab1f977d41081fcc00f5533d7fe04358b70b6b9da82e088c1dd87de653 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `obsidianTargets`, `oldTargets.some`, `obsidianAliases`, `findVaultRoot`, `mdFiles`, `files.includes`, `files.push`, `parsedLinks.clear`, `parsedLinks.keys`, `currentFiles.has`, `parsedLinks.delete`, `fs.readFile`, `vscode.workspace.textDocuments.find`, `open.getText`, `inputs.entries`, `parsedLinks.get`, `mayReferenceDoc`, `obsidianLinks`, `parsedLinks.set`, `input.matchAll`, `linkTargetsDoc`, `matchingTargets`, `ambiguous.add`, `oldMatches[0].parts.join`, `affected.get`, `group.push`, `affected.set`, `originals.set`, `affected.values`, `newTargets.filter`, `vscode.window.showQuickPick`, `candidates.map`, `unresolved.add`, `replacements.get`, `replacements.set`, `originals.get`, `replaceObsidianLinks`, `writes.push`, `guardDoc`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:93654e2c2dff615dddf29aaed4e8b74dcb2376c141a1ba1c02a3edefd20dc731 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `./obsidianLinks`, `node:fs/promises`, `vscode`, `./documentGuard`, `../scheduling`, `../fileSystem`, `node:path`, `../../errorMessage`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f0d237714a43be8b3f4e5221c37d44739f24477bb326d45767b57815972c9ec4 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1sibWFya2Rvd25GaWxlcyIsIiMgbWFya2Rvd25GaWxlc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5Db2xsZWN0cyBNYXJrZG93biBmaWxlcyB1bmRlciBhIGRvY3VtZW50YXRpb24gcm9vdC5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjAwY2YxNGJmOTIwYWUwMjRmYjA3ZWQ0YTZiYWJjOWFkODEzOGMwZTEyOWJlYTUyMmQxNWJiY2I5ZDVlZDY4OGMgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5yb290Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnJvb3Q8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucm9vdC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucm9vdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucm9vdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnJvb3QuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIGRvY3VtZW50YXRpb24gcm9vdCB0byBzY2FuLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnJvb3QgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGVtcGxhdGVzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRlbXBsYXRlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT50ZW1wbGF0ZXM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGVtcGxhdGVzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGVtcGxhdGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRlbXBsYXRlcy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRlbXBsYXRlcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50ZW1wbGF0ZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRlbXBsYXRlcy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudGVtcGxhdGVzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGVtcGxhdGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSB0ZW1wbGF0ZSBkaXJlY3RvcnkgdG8gZXhjbHVkZSBmcm9tIHRoZSBzY2FuLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnRlbXBsYXRlcy5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudGVtcGxhdGVzIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O3N0cmluZ1tdJmd0O1xuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cblRoZSBzb3J0ZWQgTWFya2Rvd24gZmlsZSBwYXRocy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmY5ZWRjMjkxOGE4NzE2MmY1YWRjNDk4ODIxNWQyNzEzOTJiMWJlYzA5MjYwZDNjNWY3ZTA1MWVkMDk2NTYwZWUgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSdW4gaW5zaWRlIGFuIGFzeW5jIGZ1bmN0aW9uLlxuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gYXdhaXQgbWFya2Rvd25GaWxlcyhyb290LCB0ZW1wbGF0ZXMpO1xuLy8gcmVzdWx0OiBzdHJpbmdbXVxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOmU4ZDM1Yzc3MmJkYjVmNzk2MjdmZmZhNDgyNmU4ZjVlMTU1NGY4OGZlOTQxZGI0ODIwMzQ0YTBiY2JmYTQzYjkgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGB2aXNpdGAsIGBmaWxlcy5zb3J0YC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6NGMzMDI4YzQ5ZjNjNDU1YWQ1ZTZkZTM4M2NmZWVmN2FmNDljMDg1NTUzNGFjMGYyNjFkNmNmMmM5YjUwMjg3ZSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGBub2RlOmZzL3Byb21pc2VzYCwgYG5vZGU6cGF0aGAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjlmZGUxZjc5M2M4MGVlNWNmOGI5OTFiM2RhNTRmMWJjMmQwY2ZjYTNiY2I3OWY4NDE0OWFkNWY3NjVmM2YyYWUgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJmaW5kVmF1bHRSb290XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGYwY2ExOGEyMDEyOTg2YTc1NTUyYTcxOWZlNDVkM2I5ZDg0MjlmYzJlNWQ4NmZmN2E2YTY0MThiODAyOTY4OSIsInNlbGVjdGVkIjoiNGYwY2ExOGEyMDEyOTg2YTc1NTUyYTcxOWZlNDVkM2I5ZDg0MjlmYzJlNWQ4NmZmN2E2YTY0MThiODAyOTY4OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMWNhMWNlYWM4NDE2MDM1YjI2ZTA5MTRiZjU1OWY3NGUxMzA2NDM3M2QzZTAxY2RiMWQzMmMzNDk0M2FlZmMxMSIsInNlbGVjdGVkIjoiMWNhMWNlYWM4NDE2MDM1YjI2ZTA5MTRiZjU1OWY3NGUxMzA2NDM3M2QzZTAxY2RiMWQzMmMzNDk0M2FlZmMxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kVmF1bHRSb290XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kVmF1bHRSb290XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFZhdWx0Um9vdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0OTU5NWM5ZTA1M2Q1ZjMxNWEyMGUwODE4NmI5YmY4MjFjYTRlOTM3MDM5MzRlMzJmNGFiNzNhNzM1NWQyNGMxIiwic2VsZWN0ZWQiOiI0OTU5NWM5ZTA1M2Q1ZjMxNWEyMGUwODE4NmI5YmY4MjFjYTRlOTM3MDM5MzRlMzJmNGFiNzNhNzM1NWQyNGMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFZhdWx0Um9vdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsInNlbGVjdGVkIjoiMjNiMjIzZjVlYjgzMzQwYzY1Zjk2NjQ5MzdmM2EyNTdjNDZlYzdiZjQwNDRhOGIxOGVlYWFiODEzMWFiNDNkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kVmF1bHRSb290XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjRjZDY3ZTQ0MWQ2NWI3ZTM3ZTM2YWNkZjViODMxYzFiMTk4YWI1ODFkMzRiOGIwMmZlMTZlNDZiZDRkYjBkZjkiLCJzZWxlY3RlZCI6IjRjZDY3ZTQ0MWQ2NWI3ZTM3ZTM2YWNkZjViODMxYzFiMTk4YWI1ODFkMzRiOGIwMmZlMTZlNDZiZDRkYjBkZjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kVmF1bHRSb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFZhdWx0Um9vdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMzRmYzA2MzllOWI3ZTA3OTE2MzgzOGQ4MGVmNWI0YTVlZGIzYzVhMDQ3NDZjNWQ1ZWYxODJmNzI0M2U5ODE0Iiwic2VsZWN0ZWQiOiJhMzRmYzA2MzllOWI3ZTA3OTE2MzgzOGQ4MGVmNWI0YTVlZGIzYzVhMDQ3NDZjNWQ1ZWYxODJmNzI0M2U5ODE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFZhdWx0Um9vdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjgxZDkzZmY3NTNmYzg4YTVkOTA4NTgyYjlhNDE2MjliMzljNGE4MWY0OTI3ZDA3NTVmMjdhNDM3ZDY2NmEzZGEiLCJzZWxlY3RlZCI6IjgxZDkzZmY3NTNmYzg4YTVkOTA4NTgyYjlhNDE2MjliMzljNGE4MWY0OTI3ZDA3NTVmMjdhNDM3ZDY2NmEzZGEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJmaW5kVmF1bHRSb290XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFZhdWx0Um9vdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZmluZFZhdWx0Um9vdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjQwOWY4ODk3MTAwZTUyOWUxZWM5ZThhMzhiNjRmMThmM2RmYzQ0ZTJhNjMwMzZmYjU0ZTdkMjY2YzJhOWU4ZCIsInNlbGVjdGVkIjoiYjQwOWY4ODk3MTAwZTUyOWUxZWM5ZThhMzhiNjRmMThmM2RmYzQ0ZTJhNjMwMzZmYjU0ZTdkMjY2YzJhOWU4ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImZpbmRWYXVsdFJvb3RcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25GaWxlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVkNjk5ZTVhOWU5ZWY0MWZlMDRiZjM1ZDhmODNhYWVjYTg1ZGM4Y2YyOTU4Zjk3OGI0ZDMwMTc1ZDFlNWI5MTYiLCJzZWxlY3RlZCI6IjVkNjk5ZTVhOWU5ZWY0MWZlMDRiZjM1ZDhmODNhYWVjYTg1ZGM4Y2YyOTU4Zjk3OGI0ZDMwMTc1ZDFlNWI5MTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjAwY2YxNGJmOTIwYWUwMjRmYjA3ZWQ0YTZiYWJjOWFkODEzOGMwZTEyOWJlYTUyMmQxNWJiY2I5ZDVlZDY4OGMiLCJzZWxlY3RlZCI6IjAwY2YxNGJmOTIwYWUwMjRmYjA3ZWQ0YTZiYWJjOWFkODEzOGMwZTEyOWJlYTUyMmQxNWJiY2I5ZDVlZDY4OGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25GaWxlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25GaWxlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRmlsZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGM5ZjAzNzJkMDcwYzJmNjY0YzU1NTQ0NThlOWY0ODQ5ZjlhZTU0NDJhMWRkZTJlZDdiNzk5MDBkNzU0OTE0MCIsInNlbGVjdGVkIjoiNGM5ZjAzNzJkMDcwYzJmNjY0YzU1NTQ0NThlOWY0ODQ5ZjlhZTU0NDJhMWRkZTJlZDdiNzk5MDBkNzU0OTE0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRmlsZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25GaWxlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmOWVkYzI5MThhODcxNjJmNWFkYzQ5ODgyMTVkMjcxMzkyYjFiZWMwOTI2MGQzYzVmN2UwNTFlZDA5NjU2MGVlIiwic2VsZWN0ZWQiOiJmOWVkYzI5MThhODcxNjJmNWFkYzQ5ODgyMTVkMjcxMzkyYjFiZWMwOTI2MGQzYzVmN2UwNTFlZDA5NjU2MGVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25GaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRmlsZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZThkMzVjNzcyYmRiNWY3OTYyN2ZmZmE0ODI2ZThmNWUxNTU0Zjg4ZmU5NDFkYjQ4MjAzNDRhMGJjYmZhNDNiOSIsInNlbGVjdGVkIjoiZThkMzVjNzcyYmRiNWY3OTYyN2ZmZmE0ODI2ZThmNWUxNTU0Zjg4ZmU5NDFkYjQ4MjAzNDRhMGJjYmZhNDNiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRmlsZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0YzMwMjhjNDlmM2M0NTVhZDVlNmRlMzgzY2ZlZWY3YWY0OWMwODU1NTM0YWMwZjI2MWQ2Y2YyYzliNTAyODdlIiwic2VsZWN0ZWQiOiI0YzMwMjhjNDlmM2M0NTVhZDVlNmRlMzgzY2ZlZWY3YWY0OWMwODU1NTM0YWMwZjI2MWQ2Y2YyYzliNTAyODdlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWFya2Rvd25GaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRmlsZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1hcmtkb3duRmlsZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjlmZGUxZjc5M2M4MGVlNWNmOGI5OTFiM2RhNTRmMWJjMmQwY2ZjYTNiY2I3OWY4NDE0OWFkNWY3NjVmM2YyYWUiLCJzZWxlY3RlZCI6IjlmZGUxZjc5M2M4MGVlNWNmOGI5OTFiM2RhNTRmMWJjMmQwY2ZjYTNiY2I3OWY4NDE0OWFkNWY3NjVmM2YyYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtYXJrZG93bkZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmU0MDc1ZWZkYjg0YjdjNGU2NGVmNzBmMmVkNTgxOTc5MzY2OTIwYjg1NTljZmU0ZTVlNTAxYjQwZDRjNjBhOSIsInNlbGVjdGVkIjoiZmU0MDc1ZWZkYjg0YjdjNGU2NGVmNzBmMmVkNTgxOTc5MzY2OTIwYjg1NTljZmU0ZTVlNTAxYjQwZDRjNjBhOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijg0ZDRjYzkyNWIyMzhjY2RkOWRlY2I0YmNhM2RhMDcwMGExZGMyZWIxMjRjZDNkYzIxMzlkZmE2NDNlNzQ0ZTQiLCJzZWxlY3RlZCI6Ijg0ZDRjYzkyNWIyMzhjY2RkOWRlY2I0YmNhM2RhMDcwMGExZGMyZWIxMjRjZDNkYzIxMzlkZmE2NDNlNzQ0ZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlT2JzaWRpYW5MaW5rVXBkYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlT2JzaWRpYW5MaW5rVXBkYXRlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImU1M2M0ZjRmNWIyZmQ1MWRkM2ZlMDFmNzk3YTgxNzdkNWI1Y2ZkY2Q3YWQ0ZWFmZmRiZTgzZGUyZTg5YWZlYTMiLCJzZWxlY3RlZCI6ImU1M2M0ZjRmNWIyZmQ1MWRkM2ZlMDFmNzk3YTgxNzdkNWI1Y2ZkY2Q3YWQ0ZWFmZmRiZTgzZGUyZTg5YWZlYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlT2JzaWRpYW5MaW5rVXBkYXRlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImU0OGVlOTk1NzRkNThkNjcyOTZmOGQ3NjUwYTBkYmNjNDI3MjQxZTJjZGZkZTEwZDBlZmEyMzA3MDY0OGU5ZTYiLCJzZWxlY3RlZCI6ImU0OGVlOTk1NzRkNThkNjcyOTZmOGQ3NjUwYTBkYmNjNDI3MjQxZTJjZGZkZTEwZDBlZmEyMzA3MDY0OGU5ZTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlT2JzaWRpYW5MaW5rVXBkYXRlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImQ4ZWYxYThjZWZmMzIyMTVjYTc2NmU2MWI1NmUwN2EzNTAzNWEyMWRhODI2NTY1MTQ2YzUzMTM3MjJkMDI0MDkiLCJzZWxlY3RlZCI6ImQ4ZWYxYThjZWZmMzIyMTVjYTc2NmU2MWI1NmUwN2EzNTAzNWEyMWRhODI2NTY1MTQ2YzUzMTM3MjJkMDI0MDkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlT2JzaWRpYW5MaW5rVXBkYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZjMTBmOWFiMWY5NzdkNDEwODFmY2MwMGY1NTMzZDdmZTA0MzU4YjcwYjZiOWRhODJlMDg4YzFkZDg3ZGU2NTMiLCJzZWxlY3RlZCI6ImZjMTBmOWFiMWY5NzdkNDEwODFmY2MwMGY1NTMzZDdmZTA0MzU4YjcwYjZiOWRhODJlMDg4YzFkZDg3ZGU2NTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlT2JzaWRpYW5MaW5rVXBkYXRlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5MzY1NGUyYzJkZmY2MTVkZGRmMjlhYWVkNGU4Yjc0ZGNiMjM3NmMxNDFhMWJhMWMwMmEzZWRlZmQyMGRjNzMxIiwic2VsZWN0ZWQiOiI5MzY1NGUyYzJkZmY2MTVkZGRmMjlhYWVkNGU4Yjc0ZGNiMjM3NmMxNDFhMWJhMWMwMmEzZWRlZmQyMGRjNzMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZU9ic2lkaWFuTGlua1VwZGF0ZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZU9ic2lkaWFuTGlua1VwZGF0ZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZU9ic2lkaWFuTGlua1VwZGF0ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVPYnNpZGlhbkxpbmtVcGRhdGVzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmMGQyMzc3MTRhNDNiZThiM2Y0ZTUyMjFjMzdkNDQ3MzlmMjQ0NzdiYjMyNmQ0NTc2N2I1NzgxNTk3MmM5ZWM0Iiwic2VsZWN0ZWQiOiJmMGQyMzc3MTRhNDNiZThiM2Y0ZTUyMjFjMzdkNDQ3MzlmMjQ0NzdiYjMyNmQ0NTc2N2I1NzgxNTk3MmM5ZWM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZU9ic2lkaWFuTGlua1VwZGF0ZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRGaWxlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjEzZTNhYjAzYTVlMjY4NDVlN2JjYmZlNjIxNmI2ODg1YWUwYTZlMDM1NjU0MjlmYWFhMDczZjg1OWY5Y2QyNmIiLCJzZWxlY3RlZCI6IjEzZTNhYjAzYTVlMjY4NDVlN2JjYmZlNjIxNmI2ODg1YWUwYTZlMDM1NjU0MjlmYWFhMDczZjg1OWY5Y2QyNmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjAwY2YxNGJmOTIwYWUwMjRmYjA3ZWQ0YTZiYWJjOWFkODEzOGMwZTEyOWJlYTUyMmQxNWJiY2I5ZDVlZDY4OGMiLCJzZWxlY3RlZCI6IjAwY2YxNGJmOTIwYWUwMjRmYjA3ZWQ0YTZiYWJjOWFkODEzOGMwZTEyOWJlYTUyMmQxNWJiY2I5ZDVlZDY4OGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRGaWxlc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRGaWxlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRmlsZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGM5ZjAzNzJkMDcwYzJmNjY0YzU1NTQ0NThlOWY0ODQ5ZjlhZTU0NDJhMWRkZTJlZDdiNzk5MDBkNzU0OTE0MCIsInNlbGVjdGVkIjoiNGM5ZjAzNzJkMDcwYzJmNjY0YzU1NTQ0NThlOWY0ODQ5ZjlhZTU0NDJhMWRkZTJlZDdiNzk5MDBkNzU0OTE0MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRmlsZXNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRGaWxlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmOWVkYzI5MThhODcxNjJmNWFkYzQ5ODgyMTVkMjcxMzkyYjFiZWMwOTI2MGQzYzVmN2UwNTFlZDA5NjU2MGVlIiwic2VsZWN0ZWQiOiJmOWVkYzI5MThhODcxNjJmNWFkYzQ5ODgyMTVkMjcxMzkyYjFiZWMwOTI2MGQzYzVmN2UwNTFlZDA5NjU2MGVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRGaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRmlsZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTRiYTU2OGNiNjg1NDA5MGQxZDBlZTI0MWVhMjA5N2JhYmY1YWI4ZGRiNThmNzU4YWJkNDEzOGEwY2Q2NjVlZiIsInNlbGVjdGVkIjoiNTRiYTU2OGNiNjg1NDA5MGQxZDBlZTI0MWVhMjA5N2JhYmY1YWI4ZGRiNThmNzU4YWJkNDEzOGEwY2Q2NjVlZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRmlsZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI0YzMwMjhjNDlmM2M0NTVhZDVlNmRlMzgzY2ZlZWY3YWY0OWMwODU1NTM0YWMwZjI2MWQ2Y2YyYzliNTAyODdlIiwic2VsZWN0ZWQiOiI0YzMwMjhjNDlmM2M0NTVhZDVlNmRlMzgzY2ZlZWY3YWY0OWMwODU1NTM0YWMwZjI2MWQ2Y2YyYzliNTAyODdlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWRGaWxlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRmlsZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1kRmlsZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjlmZGUxZjc5M2M4MGVlNWNmOGI5OTFiM2RhNTRmMWJjMmQwY2ZjYTNiY2I3OWY4NDE0OWFkNWY3NjVmM2YyYWUiLCJzZWxlY3RlZCI6IjlmZGUxZjc5M2M4MGVlNWNmOGI5OTFiM2RhNTRmMWJjMmQwY2ZjYTNiY2I3OWY4NDE0OWFkNWY3NjVmM2YyYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZEZpbGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
