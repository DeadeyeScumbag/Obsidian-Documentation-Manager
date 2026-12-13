---
fileName: "[documentHealthAudit.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/documentHealthAudit.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentHealthCache](src/views/documentHealthCache.md)"
---
# getFindings
---
<!-- id:functionDescription -->
Collects JSDoc and generated section findings for a source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ed794f1197134330a348a23a6f3079b6314141b14af4575c1d60fe43b7181d5c -->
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.markdownPath -->
<tr>
<!-- id:propsTable.markdownPath.name -->
<td style="vertical-align: middle;"><code>markdownPath</code></td>
<!-- /id:propsTable.markdownPath.name -->
<!-- id:propsTable.markdownPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdownPath.type -->
<!-- id:propsTable.markdownPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdownPath.req -->
<!-- id:propsTable.markdownPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdownPath.default -->
<!-- id:propsTable.markdownPath.desciption -->
<td style="vertical-align: middle;">The paired Markdown path.</td>
<!-- /id:propsTable.markdownPath.desciption -->
</tr>
<!-- /id:propsTable.markdownPath -->
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The Markdown content, if the document exists.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: HealthFinding[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The findings for the source and paired document.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c3bffbd683345603057119b9d2299d559932848f3898f4431175f9d2a6faf709 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getFindings(sourcePath, markdownPath, markdown);
// result: HealthFinding[]
```
<!-- /id:example -->
<!-- odm:example-hash:0f4b8c14103d0dbf521e5e60ce290d89275681b896235834937f379b0ac4c3e9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getSourceFile`, `getExportedFunctions`, `inspectFunctionSections`, `functions.map`, `findings.push`, `path.basename`, `getFunctionDescription(node).trim`, `getFunctionDescription`, `Math.max`, `node.getStartLineNumber`, `getParamDescriptionChecks`, `hasReturnDescription`, `sections?.get`, `getContractFindings`, `node.getStart`, `section.description?.trim`, `hasUsageExample`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:97270b8f6aa9bccade4cf5a19cfed57f7a4ad44970dfdf1f9de44a9bca25290c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/tsParsing`, `../config`, `../fileSync/markdown/documentationHealth`, `node:path`, `../fileSync/tsParsing/jsDocHealth`, `../fileSync/markdown/usageExample`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c8dfccd5fe3849aff480bcb9906bdb99b53a74349ac2fae84d0809d3eff4efe7 -->



---
<br>
<br>


# auditCurrentDoc
---
<!-- id:functionDescription -->
Audits the current documentation for a source file, checking for missing or incomplete JSDoc comments and paired markdown documentation.
<!-- /id:functionDescription -->
<!-- odm:description-hash:97ba89d4d4f344f6aa5b0af8ab76b968f794b02537804e1786a001766752ab7b -->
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
<!-- id:propsTable.sourcePath -->
<tr>
<!-- id:propsTable.sourcePath.name -->
<td style="vertical-align: middle;"><code>sourcePath</code></td>
<!-- /id:propsTable.sourcePath.name -->
<!-- id:propsTable.sourcePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.sourcePath.type -->
<!-- id:propsTable.sourcePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.sourcePath.req -->
<!-- id:propsTable.sourcePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.sourcePath.default -->
<!-- id:propsTable.sourcePath.desciption -->
<td style="vertical-align: middle;">The path to the source file being audited.</td>
<!-- /id:propsTable.sourcePath.desciption -->
</tr>
<!-- /id:propsTable.sourcePath -->
<!-- id:propsTable.markdownPath -->
<tr>
<!-- id:propsTable.markdownPath.name -->
<td style="vertical-align: middle;"><code>markdownPath</code></td>
<!-- /id:propsTable.markdownPath.name -->
<!-- id:propsTable.markdownPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.markdownPath.type -->
<!-- id:propsTable.markdownPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdownPath.req -->
<!-- id:propsTable.markdownPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdownPath.default -->
<!-- id:propsTable.markdownPath.desciption -->
<td style="vertical-align: middle;">The path to the paired markdown documentation file.</td>
<!-- /id:propsTable.markdownPath.desciption -->
</tr>
<!-- /id:propsTable.markdownPath -->
<!-- id:propsTable.markdown -->
<tr>
<!-- id:propsTable.markdown.name -->
<td style="vertical-align: middle;"><code>markdown</code></td>
<!-- /id:propsTable.markdown.name -->
<!-- id:propsTable.markdown.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.markdown.type -->
<!-- id:propsTable.markdown.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.markdown.req -->
<!-- id:propsTable.markdown.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.markdown.default -->
<!-- id:propsTable.markdown.desciption -->
<td style="vertical-align: middle;">The content of the paired markdown documentation file, if available.</td>
<!-- /id:propsTable.markdown.desciption -->
</tr>
<!-- /id:propsTable.markdown -->
<!-- id:propsTable.docRoot -->
<tr>
<!-- id:propsTable.docRoot.name -->
<td style="vertical-align: middle;"><code>docRoot</code></td>
<!-- /id:propsTable.docRoot.name -->
<!-- id:propsTable.docRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.docRoot.type -->
<!-- id:propsTable.docRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docRoot.req -->
<!-- id:propsTable.docRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docRoot.default -->
<!-- id:propsTable.docRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the documentation.</td>
<!-- /id:propsTable.docRoot.desciption -->
</tr>
<!-- /id:propsTable.docRoot -->
<!-- id:propsTable.docs -->
<tr>
<!-- id:propsTable.docs.name -->
<td style="vertical-align: middle;"><code>docs</code></td>
<!-- /id:propsTable.docs.name -->
<!-- id:propsTable.docs.type -->
<td style="vertical-align: middle; text-align: center;"><code>MarkdownFileContent[]</code></td>
<!-- /id:propsTable.docs.type -->
<!-- id:propsTable.docs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docs.req -->
<!-- id:propsTable.docs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docs.default -->
<!-- id:propsTable.docs.desciption -->
<td style="vertical-align: middle;">The collection of markdown file contents.</td>
<!-- /id:propsTable.docs.desciption -->
</tr>
<!-- /id:propsTable.docs -->
<!-- id:propsTable.availableFiles -->
<tr>
<!-- id:propsTable.availableFiles.name -->
<td style="vertical-align: middle;"><code>availableFiles</code></td>
<!-- /id:propsTable.availableFiles.name -->
<!-- id:propsTable.availableFiles.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.availableFiles.type -->
<!-- id:propsTable.availableFiles.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.availableFiles.req -->
<!-- id:propsTable.availableFiles.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.availableFiles.default -->
<!-- id:propsTable.availableFiles.desciption -->
<td style="vertical-align: middle;">The list of available documentation files.</td>
<!-- /id:propsTable.availableFiles.desciption -->
</tr>
<!-- /id:propsTable.availableFiles -->
<!-- id:propsTable.vaultRoot -->
<tr>
<!-- id:propsTable.vaultRoot.name -->
<td style="vertical-align: middle;"><code>vaultRoot</code></td>
<!-- /id:propsTable.vaultRoot.name -->
<!-- id:propsTable.vaultRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.vaultRoot.type -->
<!-- id:propsTable.vaultRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.vaultRoot.req -->
<!-- id:propsTable.vaultRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>docRoot</code></td>
<!-- /id:propsTable.vaultRoot.default -->
<!-- id:propsTable.vaultRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the vault, defaults to the documentation root.</td>
<!-- /id:propsTable.vaultRoot.desciption -->
</tr>
<!-- /id:propsTable.vaultRoot -->
<!-- id:propsTable.projectLinkAudit -->
<tr>
<!-- id:propsTable.projectLinkAudit.name -->
<td style="vertical-align: middle;"><code>projectLinkAudit</code></td>
<!-- /id:propsTable.projectLinkAudit.name -->
<!-- id:propsTable.projectLinkAudit.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationLinkAudit | undefined</code></td>
<!-- /id:propsTable.projectLinkAudit.type -->
<!-- id:propsTable.projectLinkAudit.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.projectLinkAudit.req -->
<!-- id:propsTable.projectLinkAudit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectLinkAudit.default -->
<!-- id:propsTable.projectLinkAudit.desciption -->
<td style="vertical-align: middle;">Optional project link audit information.</td>
<!-- /id:propsTable.projectLinkAudit.desciption -->
</tr>
<!-- /id:propsTable.projectLinkAudit -->
<!-- id:propsTable.linkCache -->
<tr>
<!-- id:propsTable.linkCache.name -->
<td style="vertical-align: middle;"><code>linkCache</code></td>
<!-- /id:propsTable.linkCache.name -->
<!-- id:propsTable.linkCache.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocLinkCache | undefined</code></td>
<!-- /id:propsTable.linkCache.type -->
<!-- id:propsTable.linkCache.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.linkCache.req -->
<!-- id:propsTable.linkCache.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.linkCache.default -->
<!-- id:propsTable.linkCache.desciption -->
<td style="vertical-align: middle;">Optional cache for documentation links.</td>
<!-- /id:propsTable.linkCache.desciption -->
</tr>
<!-- /id:propsTable.linkCache -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: DocumentationHealthReport
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The health report for the current documentation of the source file.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:801dd3ab7f0c63391b137271c1bcbc9fc9954e2faef8e116b6de9925c8e665be -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = auditCurrentDoc(sourcePath, markdownPath, markdown, docRoot, docs, availableFiles, vaultRoot, projectLinkAudit, linkCache);
// result: DocumentationHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:902f2e43707ba300c8fdee7cbcba6de2d469c574d333d7d20d8967fecd5bbb3e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getSourceFile`, `getExportedFunctions`, `inspectFunctionSections`, `functions.map`, `functions.filter`, `documentedFunctions.filter`, `getFunctionDescription(node).trim`, `getFunctionDescription`, `findings.push`, `Math.max`, `node.getStartLineNumber`, `node.getStart`, `getParamDescriptionChecks`, `hasReturnDescription`, `sections?.get`, `getContractFindings`, `hasUsageExample`, `findings.unshift`, `path.basename`, `inspectDocLinks`, `docs.filter`, `availableFiles.includes`, `linkAudit.issues.filter`, `linkAudit.checkedByFile.get`, `path.resolve`, `calculateDocHealthScore`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a0173bb12832bfbfa42629c8b650d67d81b1bf626aa0f75560b49dc3a8f6de2a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/tsParsing`, `../config`, `../fileSync/markdown/documentationHealth`, `../fileSync/tsParsing/jsDocHealth`, `../fileSync/markdown/functionDetails`, `../fileSync/markdown/usageExample`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f0884c8228a28a4ecc855770715617f33ddde8a9c478ccb39d9cdbb798682a0e -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siYXVkaXRDdXJyZW50RG9jdW1lbnQiLCIjIGF1ZGl0Q3VycmVudERvY3VtZW50XG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbkF1ZGl0cyB0aGUgY3VycmVudCBkb2N1bWVudGF0aW9uIGZvciBhIHNvdXJjZSBmaWxlLCBjaGVja2luZyBmb3IgbWlzc2luZyBvciBpbmNvbXBsZXRlIEpTRG9jIGNvbW1lbnRzIGFuZCBwYWlyZWQgbWFya2Rvd24gZG9jdW1lbnRhdGlvbi5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG48IS0tIG9kbTpkZXNjcmlwdGlvbi1oYXNoOjk3YmE4OWQ0ZDRmMzQ0ZjZhYTViMGFmOGFiNzZiOTY4Zjc5NGIwMjUzNzgwNGUxNzg2YTAwMTc2Njc1MmFiN2IgLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5zb3VyY2VQYXRoLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnNvdXJjZVBhdGg8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGgucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNvdXJjZVBhdGguZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHBhdGggdG8gdGhlIHNvdXJjZSBmaWxlIGJlaW5nIGF1ZGl0ZWQuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuc291cmNlUGF0aCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGggLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPm1hcmtkb3duUGF0aDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGgubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGgudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duUGF0aC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGguZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGguZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHBhdGggdG8gdGhlIHBhaXJlZCBtYXJrZG93biBkb2N1bWVudGF0aW9uIGZpbGUuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd25QYXRoLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93blBhdGggLS0-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24gLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUubWFya2Rvd24ubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-bWFya2Rvd248L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24ubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZyB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLm1hcmtkb3duLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT50cnVlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubWFya2Rvd24uZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5tYXJrZG93bi5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgY29udGVudCBvZiB0aGUgcGFpcmVkIG1hcmtkb3duIGRvY3VtZW50YXRpb24gZmlsZSwgaWYgYXZhaWxhYmxlLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLm1hcmtkb3duLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5tYXJrZG93biAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudGF0aW9uUm9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByb290IGRpcmVjdG9yeSBvZiB0aGUgZG9jdW1lbnRhdGlvbi48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRzIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50cy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudHM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRzLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-TWFya2Rvd25GaWxlQ29udGVudFtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50cy50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50cy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudHMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50cy5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRzLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBjb2xsZWN0aW9uIG9mIG1hcmtkb3duIGZpbGUgY29udGVudHMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-YXZhaWxhYmxlRmlsZXM8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZ1tdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBsaXN0IG9mIGF2YWlsYWJsZSBkb2N1bWVudGF0aW9uIGZpbGVzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPnZhdWx0Um9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290LnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmRvY3VtZW50YXRpb25Sb290PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhlIHZhdWx0LCBkZWZhdWx0cyB0byB0aGUgZG9jdW1lbnRhdGlvbiByb290LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQgLS0-XG48dHI-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5wcm9qZWN0TGlua0F1ZGl0PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQubmFtZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5wcm9qZWN0TGlua0F1ZGl0LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-RG9jdW1lbnRhdGlvbkxpbmtBdWRpdCB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5wcm9qZWN0TGlua0F1ZGl0LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUucHJvamVjdExpbmtBdWRpdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-T3B0aW9uYWwgcHJvamVjdCBsaW5rIGF1ZGl0IGluZm9ybWF0aW9uLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnByb2plY3RMaW5rQXVkaXQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlua0NhY2hlIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmxpbmtDYWNoZS5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5saW5rQ2FjaGU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGlua0NhY2hlLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlua0NhY2hlLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-RG9jdW1lbnRhdGlvbkxpbmtDYWNoZSB8IHVuZGVmaW5lZDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmZhbHNlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmxpbmtDYWNoZS5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUubGlua0NhY2hlLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUuZGVmYXVsdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-T3B0aW9uYWwgY2FjaGUgZm9yIGRvY3VtZW50YXRpb24gbGlua3MuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUubGlua0NhY2hlLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5saW5rQ2FjaGUgLS0-XG48L3RhYmxlPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZSAtLT5cblxuPCEtLSBpZDpyZXR1cm5zIC0tPlxuIyMjIFJldHVybnM6IERvY3VtZW50YXRpb25IZWFsdGhSZXBvcnRcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgaGVhbHRoIHJlcG9ydCBmb3IgdGhlIGN1cnJlbnQgZG9jdW1lbnRhdGlvbiBvZiB0aGUgc291cmNlIGZpbGUuXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczo4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuY29uc3QgcmVzdWx0ID0gYXVkaXRDdXJyZW50RG9jdW1lbnQoc291cmNlUGF0aCwgbWFya2Rvd25QYXRoLCBtYXJrZG93biwgZG9jdW1lbnRhdGlvblJvb3QsIGRvY3VtZW50cywgYXZhaWxhYmxlRmlsZXMsIHZhdWx0Um9vdCwgcHJvamVjdExpbmtBdWRpdCwgbGlua0NhY2hlKTtcbi8vIHJlc3VsdDogRG9jdW1lbnRhdGlvbkhlYWx0aFJlcG9ydFxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjQ4ZjI2MTA1ZTI1ZTE4YTJkOTFhZDFkNDE5ODE3ZjcxNTljZDdhY2QwOTRhNDJiOTcxMzI3ODhjMGRjMjY2MzggLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBnZXRTb3VyY2VGaWxlYCwgYGdldEV4cG9ydGVkRnVuY3Rpb25zYCwgYGluc3BlY3RGdW5jdGlvblNlY3Rpb25zYCwgYGZ1bmN0aW9ucy5tYXBgLCBgZnVuY3Rpb25zLmZpbHRlcmAsIGBkb2N1bWVudGVkRnVuY3Rpb25zLmZpbHRlcmAsIGBnZXRGdW5jdGlvbkRlc2NyaXB0aW9uKG5vZGUpLnRyaW1gLCBgZ2V0RnVuY3Rpb25EZXNjcmlwdGlvbmAsIGBmaW5kaW5ncy5wdXNoYCwgYE1hdGgubWF4YCwgYG5vZGUuZ2V0U3RhcnRMaW5lTnVtYmVyYCwgYG5vZGUuZ2V0U3RhcnRgLCBgZ2V0UGFyYW1ldGVyRGVzY3JpcHRpb25DaGVja3NgLCBgaGFzUmV0dXJuRGVzY3JpcHRpb25gLCBgc2VjdGlvbnM_LmdldGAsIGBnZXRDb250cmFjdEZpbmRpbmdzYCwgYGhhc1VzYWdlRXhhbXBsZWAsIGBmaW5kaW5ncy51bnNoaWZ0YCwgYHBhdGguYmFzZW5hbWVgLCBgaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc2AsIGBkb2N1bWVudHMuZmlsdGVyYCwgYGF2YWlsYWJsZUZpbGVzLmluY2x1ZGVzYCwgYGxpbmtBdWRpdC5pc3N1ZXMuZmlsdGVyYCwgYGxpbmtBdWRpdC5jaGVja2VkQnlGaWxlLmdldGAsIGBwYXRoLnJlc29sdmVgLCBgY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6MmRmNzMwOGRjMGQwYWRhMWRhNzJmNjM1MWRhNjA4MWRlYWVhYmU2OTM3MzMzMWU0N2IzZTE3NWIzMTFiZWJkMSAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9maWxlU3luYy90c1BhcnNpbmdgLCBgLi4vY29uZmlnYCwgYC4uL2ZpbGVTeW5jL21hcmtkb3duL2RvY3VtZW50YXRpb25IZWFsdGhgLCBgLi4vZmlsZVN5bmMvdHNQYXJzaW5nL2pzRG9jSGVhbHRoYCwgYC4uL2ZpbGVTeW5jL21hcmtkb3duL2Z1bmN0aW9uRGV0YWlsc2AsIGAuLi9maWxlU3luYy9tYXJrZG93bi91c2FnZUV4YW1wbGVgLCBgbm9kZTpwYXRoYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6ZjA4ODRjODIyOGEyOGE0ZWNjODU1NzcwNzE1NjE3ZjMzZGRkZThhOWM0NzhjY2IzOWQ5Y2RiYjc5ODY4MmEwZSAtLT5cblxuIyMjIEJ1Z3NcblxuXG4tLS1cbjxicj5cbjxicj5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGaW5kaW5nc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImFlMjU5NGRhMTQyNjU3YWZhMGUzYzM1ZWEwMzdjYjNlMmQ5MWYwNWE5MmFhZTJhMmUxODUzODY5ZTljMzg3NjkiLCJzZWxlY3RlZCI6ImFlMjU5NGRhMTQyNjU3YWZhMGUzYzM1ZWEwMzdjYjNlMmQ5MWYwNWE5MmFhZTJhMmUxODUzODY5ZTljMzg3NjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlZDc5NGYxMTk3MTM0MzMwYTM0OGEyM2E2ZjMwNzliNjMxNDE0MWIxNGFmNDU3NWMxZDYwZmU0M2I3MTgxZDVjIiwic2VsZWN0ZWQiOiJlZDc5NGYxMTk3MTM0MzMwYTM0OGEyM2E2ZjMwNzliNjMxNDE0MWIxNGFmNDU3NWMxZDYwZmU0M2I3MTgxZDVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIyODdlMzc4NTNkMWEyZGEyMzEwNTc1ZGM0MjcwZjc4ZGUwMjg2ZWNhNWZmOTk1ZGE4M2YyNDBlNmM3ZTRmMDdjIiwic2VsZWN0ZWQiOiIyODdlMzc4NTNkMWEyZGEyMzEwNTc1ZGM0MjcwZjc4ZGUwMjg2ZWNhNWZmOTk1ZGE4M2YyNDBlNmM3ZTRmMDdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxZmFhNGYxMTg1YTAzY2NiNTYwZmEzMDZkMzQxY2E1NzgyMTAyMDViNWY4OGUzMDE5NDhhMTg0ZGM3MzVkNTA2Iiwic2VsZWN0ZWQiOiIxZmFhNGYxMTg1YTAzY2NiNTYwZmEzMDZkMzQxY2E1NzgyMTAyMDViNWY4OGUzMDE5NDhhMTg0ZGM3MzVkNTA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjM2JmZmJkNjgzMzQ1NjAzMDU3MTE5YjlkMjI5OWQ1NTk5MzI4NDhmMzg5OGY0NDMxMTc1ZjlkMmE2ZmFmNzA5Iiwic2VsZWN0ZWQiOiJjM2JmZmJkNjgzMzQ1NjAzMDU3MTE5YjlkMjI5OWQ1NTk5MzI4NDhmMzg5OGY0NDMxMTc1ZjlkMmE2ZmFmNzA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwZjRiOGMxNDEwM2QwZGJmNTIxZTVlNjBjZTI5MGQ4OTI3NTY4MWI4OTYyMzU4MzQ5MzdmMzc5YjBhYzRjM2U5Iiwic2VsZWN0ZWQiOiIwZjRiOGMxNDEwM2QwZGJmNTIxZTVlNjBjZTI5MGQ4OTI3NTY4MWI4OTYyMzU4MzQ5MzdmMzc5YjBhYzRjM2U5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTcyNzBiOGY2YWE5YmNjYWRlNGNmNWExOWNmZWQ1N2Y3YTRhZDQ0OTcwZGZkZjFmOWRlNDRhOWJjYTI1MjkwYyIsInNlbGVjdGVkIjoiOTcyNzBiOGY2YWE5YmNjYWRlNGNmNWExOWNmZWQ1N2Y3YTRhZDQ0OTcwZGZkZjFmOWRlNDRhOWJjYTI1MjkwYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzhkZmNjZDVmZTM4NDlhZmY0ODBiY2I5OTA2YmRiOTliNTNhNzQzNDlhYzJmYWU4NGQwODA5ZDNlZmY0ZWZlNyIsInNlbGVjdGVkIjoiYzhkZmNjZDVmZTM4NDlhZmY0ODBiY2I5OTA2YmRiOTliNTNhNzQzNDlhYzJmYWU4NGQwODA5ZDNlZmY0ZWZlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWYwOTllNDQ3YzEwZjk2ODk1MDEzMjllODJkMDQxNWY1ZGQxYmY3MjU5YWM0NWIwMDNjYjY4NTZiZWU1MDI2NSIsInNlbGVjdGVkIjoiNWYwOTllNDQ3YzEwZjk2ODk1MDEzMjllODJkMDQxNWY1ZGQxYmY3MjU5YWM0NWIwMDNjYjY4NTZiZWU1MDI2NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijk3YmE4OWQ0ZDRmMzQ0ZjZhYTViMGFmOGFiNzZiOTY4Zjc5NGIwMjUzNzgwNGUxNzg2YTAwMTc2Njc1MmFiN2IiLCJzZWxlY3RlZCI6Ijk3YmE4OWQ0ZDRmMzQ0ZjZhYTViMGFmOGFiNzZiOTY4Zjc5NGIwMjUzNzgwNGUxNzg2YTAwMTc2Njc1MmFiN2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg0NzcxODBhZDk5NzM5NmNjZWQ3MzU5YzcwY2UxYjgzOWM3MGM2MDJlMjRlNjg0ZGIwOWZmYjQ1M2Y1YThhYWQiLCJzZWxlY3RlZCI6Ijg0NzcxODBhZDk5NzM5NmNjZWQ3MzU5YzcwY2UxYjgzOWM3MGM2MDJlMjRlNjg0ZGIwOWZmYjQ1M2Y1YThhYWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjZmYzRjZjg2NmRkMTczNGYwZjRjY2IyYTcyNjg1OWZlNWY0NzdmMjk1ODYxMzc2OGRkMzdkMDU0ZTk1NWZjMTUiLCJzZWxlY3RlZCI6IjZmYzRjZjg2NmRkMTczNGYwZjRjY2IyYTcyNjg1OWZlNWY0NzdmMjk1ODYxMzc2OGRkMzdkMDU0ZTk1NWZjMTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjgwMWRkM2FiN2YwYzYzMzkxYjEzNzI3MWMxYmNiYzlmYzk5NTRlMmZhZWY4ZTExNmI2ZGU5OTI1YzhlNjY1YmUiLCJzZWxlY3RlZCI6IjgwMWRkM2FiN2YwYzYzMzkxYjEzNzI3MWMxYmNiYzlmYzk5NTRlMmZhZWY4ZTExNmI2ZGU5OTI1YzhlNjY1YmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ4ZjI2MTA1ZTI1ZTE4YTJkOTFhZDFkNDE5ODE3ZjcxNTljZDdhY2QwOTRhNDJiOTcxMzI3ODhjMGRjMjY2MzgiLCJzZWxlY3RlZCI6IjQ4ZjI2MTA1ZTI1ZTE4YTJkOTFhZDFkNDE5ODE3ZjcxNTljZDdhY2QwOTRhNDJiOTcxMzI3ODhjMGRjMjY2MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyZGY3MzA4ZGMwZDBhZGExZGE3MmY2MzUxZGE2MDgxZGVhZWFiZTY5MzczMzMxZTQ3YjNlMTc1YjMxMWJlYmQxIiwic2VsZWN0ZWQiOiIyZGY3MzA4ZGMwZDBhZGExZGE3MmY2MzUxZGE2MDgxZGVhZWFiZTY5MzczMzMxZTQ3YjNlMTc1YjMxMWJlYmQxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmMDg4NGM4MjI4YTI4YTRlY2M4NTU3NzA3MTU2MTdmMzNkZGRlOGE5YzQ3OGNjYjM5ZDljZGJiNzk4NjgyYTBlIiwic2VsZWN0ZWQiOiJmMDg4NGM4MjI4YTI4YTRlY2M4NTU3NzA3MTU2MTdmMzNkZGRlOGE5YzQ3OGNjYjM5ZDljZGJiNzk4NjgyYTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGUxM2VlMmZhZDgyODE5NzE2MDY0ZTJlNjk4NGZmZTk4OGRkM2NjOWU1YTJiNDc4ZGE5OWFiNjkzODQyZTE0NCIsInNlbGVjdGVkIjoiMGUxM2VlMmZhZDgyODE5NzE2MDY0ZTJlNjk4NGZmZTk4OGRkM2NjOWU1YTJiNDc4ZGE5OWFiNjkzODQyZTE0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5N2JhODlkNGQ0ZjM0NGY2YWE1YjBhZjhhYjc2Yjk2OGY3OTRiMDI1Mzc4MDRlMTc4NmEwMDE3NjY3NTJhYjdiIiwic2VsZWN0ZWQiOiI5N2JhODlkNGQ0ZjM0NGY2YWE1YjBhZjhhYjc2Yjk2OGY3OTRiMDI1Mzc4MDRlMTc4NmEwMDE3NjY3NTJhYjdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNmEwZDNlNDZkM2QwNjhmNWY5MjJiMWY0YjljMjFmYTk2ZDRiMmU1ZjgxOGNlMGUwYjhmZTNiOTE4ZmE4MzZmMSIsInNlbGVjdGVkIjoiNmEwZDNlNDZkM2QwNjhmNWY5MjJiMWY0YjljMjFmYTk2ZDRiMmU1ZjgxOGNlMGUwYjhmZTNiOTE4ZmE4MzZmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZmM0Y2Y4NjZkZDE3MzRmMGY0Y2NiMmE3MjY4NTlmZTVmNDc3ZjI5NTg2MTM3NjhkZDM3ZDA1NGU5NTVmYzE1Iiwic2VsZWN0ZWQiOiI2ZmM0Y2Y4NjZkZDE3MzRmMGY0Y2NiMmE3MjY4NTlmZTVmNDc3ZjI5NTg2MTM3NjhkZDM3ZDA1NGU5NTVmYzE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjgwMWRkM2FiN2YwYzYzMzkxYjEzNzI3MWMxYmNiYzlmYzk5NTRlMmZhZWY4ZTExNmI2ZGU5OTI1YzhlNjY1YmUiLCJzZWxlY3RlZCI6IjgwMWRkM2FiN2YwYzYzMzkxYjEzNzI3MWMxYmNiYzlmYzk5NTRlMmZhZWY4ZTExNmI2ZGU5OTI1YzhlNjY1YmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTAyZjJlNDM3MDdiYTMwMGM4ZmRlZTdjYmNiYTZkZTJkNDY5YzU3NGQzMzNkN2QyMGQ4OTY3ZmVjZDViYmIzZSIsInNlbGVjdGVkIjoiOTAyZjJlNDM3MDdiYTMwMGM4ZmRlZTdjYmNiYTZkZTJkNDY5YzU3NGQzMzNkN2QyMGQ4OTY3ZmVjZDViYmIzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTAxNzNiYjEyODMyYmZiZmE0MjYyOWM4YjY1MGQ2N2Q4MWIxYmY2MjZhYTBmNzU1NjBiNDlkYzNhOGY2ZGUyYSIsInNlbGVjdGVkIjoiYTAxNzNiYjEyODMyYmZiZmE0MjYyOWM4YjY1MGQ2N2Q4MWIxYmY2MjZhYTBmNzU1NjBiNDlkYzNhOGY2ZGUyYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImYwODg0YzgyMjhhMjhhNGVjYzg1NTc3MDcxNTYxN2YzM2RkZGU4YTljNDc4Y2NiMzlkOWNkYmI3OTg2ODJhMGUiLCJzZWxlY3RlZCI6ImYwODg0YzgyMjhhMjhhNGVjYzg1NTc3MDcxNTYxN2YzM2RkZGU4YTljNDc4Y2NiMzlkOWNkYmI3OTg2ODJhMGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
