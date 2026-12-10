---
fileName: "[documentationHealth.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/documentationHealth.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# auditCurrentDocument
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
<!-- id:propsTable.documentationRoot -->
<tr>
<!-- id:propsTable.documentationRoot.name -->
<td style="vertical-align: middle;"><code>documentationRoot</code></td>
<!-- /id:propsTable.documentationRoot.name -->
<!-- id:propsTable.documentationRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentationRoot.type -->
<!-- id:propsTable.documentationRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documentationRoot.req -->
<!-- id:propsTable.documentationRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentationRoot.default -->
<!-- id:propsTable.documentationRoot.desciption -->
<td style="vertical-align: middle;">The root directory of the documentation.</td>
<!-- /id:propsTable.documentationRoot.desciption -->
</tr>
<!-- /id:propsTable.documentationRoot -->
<!-- id:propsTable.documents -->
<tr>
<!-- id:propsTable.documents.name -->
<td style="vertical-align: middle;"><code>documents</code></td>
<!-- /id:propsTable.documents.name -->
<!-- id:propsTable.documents.type -->
<td style="vertical-align: middle; text-align: center;"><code>MarkdownFileContent[]</code></td>
<!-- /id:propsTable.documents.type -->
<!-- id:propsTable.documents.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.documents.req -->
<!-- id:propsTable.documents.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documents.default -->
<!-- id:propsTable.documents.desciption -->
<td style="vertical-align: middle;">The collection of markdown file contents.</td>
<!-- /id:propsTable.documents.desciption -->
</tr>
<!-- /id:propsTable.documents -->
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
<td style="vertical-align: middle; text-align: center;"><code>documentationRoot</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>DocumentationLinkCache | undefined</code></td>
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
// sourcePath: string (required) - The path to the source file being audited.
// markdownPath: string (required) - The path to the paired markdown documentation file.
// markdown: string | undefined (required) - The content of the paired markdown documentation file, if available.
// documentationRoot: string (required) - The root directory of the documentation.
// documents: MarkdownFileContent[] (required) - The collection of markdown file contents.
// availableFiles: string[] (required) - The list of available documentation files.
// vaultRoot: string (optional; default: documentationRoot) - The root directory of the vault, defaults to the documentation root.
// projectLinkAudit: DocumentationLinkAudit | undefined (optional) - Optional project link audit information.
// linkCache: DocumentationLinkCache | undefined (optional) - Optional cache for documentation links.
const result = auditCurrentDocument(sourcePath, markdownPath, markdown, documentationRoot, documents, availableFiles, vaultRoot, projectLinkAudit, linkCache);
// result: DocumentationHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:e13362ca6b9900ab02add5424f4a5d88796a1487dbd33c0305dd86f4e6fdd4eb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getSourceFile`, `getExportedFunctions`, `functions.filter`, `documentedFunctions.filter`, `getFunctionDescription(node).trim`, `getFunctionDescription`, `findings.push`, `Math.max`, `node.getStartLineNumber`, `node.getStart`, `getParameterDescriptionChecks`, `hasReturnDescription`, `inspectFunctionSection`, `getContractFindings`, `hasUsageExample`, `findings.unshift`, `path.basename`, `inspectDocumentationLinks`, `documents.filter`, `availableFiles.includes`, `linkAudit.issues.filter`, `linkAudit.checkedByFile.get`, `path.resolve`, `calculateDocumentationHealthScore`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:77cd24b6235f267b5b29d6cc2d650a671203433dd2adf148713aca7df4ea2a5a -->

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


# auditDocumentation
---
<!-- id:functionDescription -->
Audits the documentation for all source files and their paired markdown documentation.
This will check for missing or incomplete JSDoc comments and broken internal links.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5182d0aea957853fb39d84be7b580e2a91115d4a1085fd04882d7a17520c4247 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the audit is complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:abaa3595ac5bf550056aa9959c781e2c9f5af1052ecbd8e23c6c2dd2d2a89b88 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await auditDocumentation();
```
<!-- /id:example -->
<!-- odm:example-hash:653872d19d9fca551413d1269a7524c73fc7a4cca0cbc38df1a317039ea912d8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `vscode.window.showWarningMessage`, `vscode.window.withProgress`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:55698e5c7398ad42d085217993a9a4804c53b00fcad57cb198d9287166764a4b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `vscode`, `node:path`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:b18f0f69a625e2cd60f08f2da09c939da799b54e81a0148ca429e10458b6fa14 -->


---
<br>
<br>


# ProjectHealthCache.clear
---
<!-- id:functionDescription -->
Clears the project health cache, including all stored sources, markdown files, and the index.
<!-- /id:functionDescription -->
<!-- odm:description-hash:268538ceeaed411c7a3dcfb60c4072bb49fb4ffd61dc32f987bfa70d312d494a -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace `instance` with an existing class instance.
instance.clear();
```
<!-- /id:example -->
<!-- odm:example-hash:637d9136a977b7c941af9097726c3eddd9d04a7d1163a39fb59c65ab1b26c859 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.markdown.clear`, `this.sources.clear`, `this.linkCache.clear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1905b1204f6eab60490183e74e1672467156127617f92bd86149db729a49925a -->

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


# ProjectHealthCache.invalidateSource
---
<!-- id:functionDescription -->
Invalidates the cached health information for a specific source file.
This will mark the source as needing to be re-audited.
<!-- /id:functionDescription -->
<!-- odm:description-hash:547c1db82e15f2668eca4a9770143b8086baf25fb2cc404fa8067bb3401b6613 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The path to the source file to invalidate.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// target: string (required) - The path to the source file to invalidate.
// Replace `instance` with an existing class instance.
instance.invalidateSource(target);
```
<!-- /id:example -->
<!-- odm:example-hash:f0fbabab9d956f4ef4587ba8c900008320b700d4b167996e9508db24009c04a7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.sources.keys`, `isInsideRoot`, `this.sources.get`, `this.sources.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:6ef06443dcd17b35e54f6f4ebf6633fd21443c0329a27d1d3b233d04b23e9502 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->


---
<br>
<br>


# ProjectHealthCache.invalidateLinks
---
<!-- id:functionDescription -->
Invalidates the cached documentation links for a specific target.
This will mark the relevant markdown files as needing to be re-checked.
<!-- /id:functionDescription -->
<!-- odm:description-hash:54c26b186c2fb77d1d6e6b9071be571c19f2873ffc7b2b991a02a2fa4e725005 -->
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
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;">The path to the target whose links should be invalidated.</td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// target: string (required) - The path to the target whose links should be invalidated.
// Replace `instance` with an existing class instance.
instance.invalidateLinks(target);
```
<!-- /id:example -->
<!-- odm:example-hash:9143609dc05e398e0c83914f6ccb67a9d8d3d5afe4b233dd7d74ac446b2062fb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.markdown.keys`, `isInsideRoot`, `this.markdown.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:dedf3249eec1a95d80f7fdd2e6ad99fb43d2271cea316931c7a34bbf515b9548 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->


---
<br>
<br>


# ProjectHealthCache.audit
---
<!-- id:functionDescription -->
Performs a full audit of the project's documentation health.
This will check all source files and their paired markdown documentation for completeness and correctness.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e9e445bf6927e41507ae59de6bf68f7ab3af051a07f9a84f43d17a3c55a2c5d6 -->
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
<!-- id:propsTable.signal -->
<tr>
<!-- id:propsTable.signal.name -->
<td style="vertical-align: middle;"><code>signal</code></td>
<!-- /id:propsTable.signal.name -->
<!-- id:propsTable.signal.type -->
<td style="vertical-align: middle; text-align: center;"><code>AbortSignal | undefined</code></td>
<!-- /id:propsTable.signal.type -->
<!-- id:propsTable.signal.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.signal.req -->
<!-- id:propsTable.signal.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.signal.default -->
<!-- id:propsTable.signal.desciption -->
<td style="vertical-align: middle;">Optional abort signal to cancel the audit.</td>
<!-- /id:propsTable.signal.desciption -->
</tr>
<!-- /id:propsTable.signal -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;ProjectHealthReport&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The aggregated health report for the entire project.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c24357973e1ff589c871ac9967cd7dad96d7c4c0ef38cb619e6b1db6be91f395 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// signal: AbortSignal | undefined (optional) - Optional abort signal to cancel the audit.
// Replace `instance` with an existing class instance.
const result = await instance.audit(signal);
// result: ProjectHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:3d46b102ddcdb766d072f56cd2b974a7cb0ab9cc53fc776ff98884e919189fc8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `path.resolve`, `config.srcRoots.map`, `JSON.stringify`, `this.clear`, `this.storage?.get`, `isProjectHealthSnapshot`, `console.warn`, `vscode.workspace.findFiles`, `vscode.Uri.file`, `isSourceEntryRoot`, `path.dirname`, `path.basename`, `signal?.throwIfAborted`, `isIgnoredSource`, `sourceFiles.add`, `findVaultRoot`, `path.join`, `Promise.all`, `vaultFiles
          .filter((uri) => uri.fsPath.toLowerCase().endsWith(".md"))
          .map`, `vaultFiles
          .filter`, `entries.map`, `vaultFiles.map`, `documentationFiles.map`, `hashContent`, `entries
            .map(({ path: filePath, hash }): [string, string] => [
              filePath,
              hash,
            ])
            .sort`, `entries
            .map`, `availableFiles.map((filePath) => path.resolve(filePath)).sort`, `availableFiles.map`, `[...selectedFiles].sort`, `persisted.issues.every`, `persisted.checkedByFile.every`, `inspectDocumentationLinks`, `documents.map`, `issuesByFile.get`, `issues.push`, `issuesByFile.set`, `fs.stat`, `pairedMarkdownPath`, `index.documentsByPath.get`, `index.hashesByPath.get`, `index.linkAudit.checkedByFile.get`, `this.sources.get`, `sameVersion`, `fs.readFile`, `auditCurrentDocument`, `reports.push`, `sources.set`, `[...sources].map`, `this.writeQueue.then`, `write.then`, `summarizeProjectHealth`, `reports.flatMap`, `index.linkAudit.issues.map`, `sourcesByMarkdown.has`, `sourcesByMarkdown.set`, `sourcesByMarkdown.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f17c44620e7f0828effc457541e06c91f576409e7e1e3de0153da3dd8527cb0e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Project health cache changed during the audit.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:a035af859c41292d84c985beb5b82adc4983cbaee994020abff5f230c0859e40 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config`, `node:path`, `vscode`, `../config/sourceEntries`, `../fileSync/markdown/obsidianLinkUpdates`, `node:fs/promises`, `../fileSync/markdown/documentationHealth`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:92341f4b24b4e921432ddfc3bb5d9a8f859485d433d79da0bb41d24ce2303dc9 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- odm:excluded-functions:W1siYXVkaXRQcm9qZWN0SGVhbHRoIiwiIyBhdWRpdFByb2plY3RIZWFsdGhcbi0tLVxuPCEtLSBpZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuQXVkaXRzIHRoZSBvdmVyYWxsIGRvY3VtZW50YXRpb24gaGVhbHRoIG9mIHRoZSBwcm9qZWN0LCBpbmNsdWRpbmcgc291cmNlIGZpbGVzIGFuZCB0aGVpciBwYWlyZWQgbWFya2Rvd24gZG9jdW1lbnRhdGlvbi5cbjwhLS0gL2lkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG4jIyBBcmd1bWVudHNcbi0tLVxuPCEtLSBpZDpleHRlbmRzIC0tPlxuXG48IS0tIC9pZDpleHRlbmRzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlIC0tPlxuPHRhYmxlPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIubmFtZSAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-TmFtZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPlR5cGU8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-UmVxdWlyZWQ8L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIucmVxdWlyZWQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-RGVmYXVsdDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-RGVzY3JpcHRpb248L3RoPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVzY3JpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5oZWFkZXIgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNpZ25hbC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5zaWduYWw8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-QWJvcnRTaWduYWwgfCB1bmRlZmluZWQ8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsLnJlcSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5mYWxzZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5zaWduYWwucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnNpZ25hbC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuc2lnbmFsLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPk9wdGlvbmFsIGFib3J0IHNpZ25hbCB0byBjYW5jZWwgdGhlIGF1ZGl0LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnNpZ25hbC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuc2lnbmFsIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBQcm9taXNlJmx0O1Byb2plY3RIZWFsdGhSZXBvcnQmZ3Q7XG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGFnZ3JlZ2F0ZWQgaGVhbHRoIHJlcG9ydCBmb3IgdGhlIGVudGlyZSBwcm9qZWN0LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6YzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJ1biBpbnNpZGUgYW4gYXN5bmMgZnVuY3Rpb24uXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG4vLyBzaWduYWw6IEFib3J0U2lnbmFsIHwgdW5kZWZpbmVkIChvcHRpb25hbCkgLSBPcHRpb25hbCBhYm9ydCBzaWduYWwgdG8gY2FuY2VsIHRoZSBhdWRpdC5cbmNvbnN0IHJlc3VsdCA9IGF3YWl0IGF1ZGl0UHJvamVjdEhlYWx0aChzaWduYWwpO1xuLy8gcmVzdWx0OiBQcm9qZWN0SGVhbHRoUmVwb3J0XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6NTJjZDNiZDMxMjRmNzEwNzhjMzc2NTAwZDcxZTA4MjEyMDNmZmFlYzM2YWVhYTY0MTZiNmRlZjI1NTM4NWMyMCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYG5ldyBQcm9qZWN0SGVhbHRoQ2FjaGUoKS5hdWRpdGAuXG48IS0tIC9pZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXNpZGVFZmZlY3RzOjQ3MjI2NGNmYmI5YmU4Y2UxNTQ5Nzk0ZjdkODVmNWNhNzlkYzFiMDdjNzk4OTM2OGViNjE3Y2E4MWM0Y2Y1NTcgLS0-XG5cbiMjIyBGYWlsdXJlIGJlaGF2aW9yXG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbiMjIyBFbnZpcm9ubWVudFxuXG48IS0tIGlkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuTmVlZHMgcmV2aWV3LlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG5cbiJdXQ -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjVmMDk5ZTQ0N2MxMGY5Njg5NTAxMzI5ZTgyZDA0MTVmNWRkMWJmNzI1OWFjNDViMDAzY2I2ODU2YmVlNTAyNjUiLCJzZWxlY3RlZCI6IjVmMDk5ZTQ0N2MxMGY5Njg5NTAxMzI5ZTgyZDA0MTVmNWRkMWJmNzI1OWFjNDViMDAzY2I2ODU2YmVlNTAyNjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5N2JhODlkNGQ0ZjM0NGY2YWE1YjBhZjhhYjc2Yjk2OGY3OTRiMDI1Mzc4MDRlMTc4NmEwMDE3NjY3NTJhYjdiIiwic2VsZWN0ZWQiOiI5N2JhODlkNGQ0ZjM0NGY2YWE1YjBhZjhhYjc2Yjk2OGY3OTRiMDI1Mzc4MDRlMTc4NmEwMDE3NjY3NTJhYjdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NDc3MTgwYWQ5OTczOTZjY2VkNzM1OWM3MGNlMWI4MzljNzBjNjAyZTI0ZTY4NGRiMDlmZmI0NTNmNWE4YWFkIiwic2VsZWN0ZWQiOiI4NDc3MTgwYWQ5OTczOTZjY2VkNzM1OWM3MGNlMWI4MzljNzBjNjAyZTI0ZTY4NGRiMDlmZmI0NTNmNWE4YWFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZmM0Y2Y4NjZkZDE3MzRmMGY0Y2NiMmE3MjY4NTlmZTVmNDc3ZjI5NTg2MTM3NjhkZDM3ZDA1NGU5NTVmYzE1Iiwic2VsZWN0ZWQiOiI2ZmM0Y2Y4NjZkZDE3MzRmMGY0Y2NiMmE3MjY4NTlmZTVmNDc3ZjI5NTg2MTM3NjhkZDM3ZDA1NGU5NTVmYzE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIiwic2VsZWN0ZWQiOiI4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlMTMzNjJjYTZiOTkwMGFiMDJhZGQ1NDI0ZjRhNWQ4ODc5NmExNDg3ZGJkMzNjMDMwNWRkODZmNGU2ZmRkNGViIiwic2VsZWN0ZWQiOiJlMTMzNjJjYTZiOTkwMGFiMDJhZGQ1NDI0ZjRhNWQ4ODc5NmExNDg3ZGJkMzNjMDMwNWRkODZmNGU2ZmRkNGViIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jdW1lbnRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzdjZDI0YjYyMzVmMjY3YjViMjlkNmNjMmQ2NTBhNjcxMjAzNDMzZGQyYWRmMTQ4NzEzYWNhN2RmNGVhMmE1YSIsInNlbGVjdGVkIjoiNzdjZDI0YjYyMzVmMjY3YjViMjlkNmNjMmQ2NTBhNjcxMjAzNDMzZGQyYWRmMTQ4NzEzYWNhN2RmNGVhMmE1YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2N1bWVudFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjA4ODRjODIyOGEyOGE0ZWNjODU1NzcwNzE1NjE3ZjMzZGRkZThhOWM0NzhjY2IzOWQ5Y2RiYjc5ODY4MmEwZSIsInNlbGVjdGVkIjoiZjA4ODRjODIyOGEyOGE0ZWNjODU1NzcwNzE1NjE3ZjMzZGRkZThhOWM0NzhjY2IzOWQ5Y2RiYjc5ODY4MmEwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY3VtZW50XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjcxOTgwYzE2Mzc0YWRkYTQ1NWY1YmMyNzQ2OTJmNTMyOTg2MzYxOTg1YjI5MDA2OTJmZjVlODBhYmRjOTllMjkiLCJzZWxlY3RlZCI6IjcxOTgwYzE2Mzc0YWRkYTQ1NWY1YmMyNzQ2OTJmNTMyOTg2MzYxOTg1YjI5MDA2OTJmZjVlODBhYmRjOTllMjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTE4MmQwYWVhOTU3ODUzZmIzOWQ4NGJlN2I1ODBlMmE5MTExNWQ0YTEwODVmZDA0ODgyZDdhMTc1MjBjNDI0NyIsInNlbGVjdGVkIjoiNTE4MmQwYWVhOTU3ODUzZmIzOWQ4NGJlN2I1ODBlMmE5MTExNWQ0YTEwODVmZDA0ODgyZDdhMTc1MjBjNDI0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODgiLCJzZWxlY3RlZCI6ImFiYWEzNTk1YWM1YmY1NTAwNTZhYTk5NTljNzgxZTJjOWY1YWYxMDUyZWNiZDhlMjNjNmMyZGQyZDJhODliODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjUzODcyZDE5ZDlmY2E1NTE0MTNkMTI2OWE3NTI0YzczZmM3YTRjY2EwY2JjMzhkZjFhMzE3MDM5ZWE5MTJkOCIsInNlbGVjdGVkIjoiNjUzODcyZDE5ZDlmY2E1NTE0MTNkMTI2OWE3NTI0YzczZmM3YTRjY2EwY2JjMzhkZjFhMzE3MDM5ZWE5MTJkOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTU2OThlNWM3Mzk4YWQ0MmQwODUyMTc5OTNhOWE0ODA0YzUzYjAwZmNhZDU3Y2IxOThkOTI4NzE2Njc2NGE0YiIsInNlbGVjdGVkIjoiNTU2OThlNWM3Mzk4YWQ0MmQwODUyMTc5OTNhOWE0ODA0YzUzYjAwZmNhZDU3Y2IxOThkOTI4NzE2Njc2NGE0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImIxOGYwZjY5YTYyNWUyY2Q2MGYwOGYyZGEwOWM5MzlkYTc5OWI1NGU4MWEwMTQ4Y2E0MjllMTA0NThiNmZhMTQiLCJzZWxlY3RlZCI6ImIxOGYwZjY5YTYyNWUyY2Q2MGYwOGYyZGEwOWM5MzlkYTc5OWI1NGU4MWEwMTQ4Y2E0MjllMTA0NThiNmZhMTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTVmMTVjZDBkYWRmZTBmZTViY2I5NGJlZmQyMGRjMjdkZDE4YzIxOTllMjA2OTY4MjY5MGEzNjJmNzg1NjczOSIsInNlbGVjdGVkIjoiZTVmMTVjZDBkYWRmZTBmZTViY2I5NGJlZmQyMGRjMjdkZDE4YzIxOTllMjA2OTY4MjY5MGEzNjJmNzg1NjczOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyNjg1MzhjZWVhZWQ0MTFjN2EzZGNmYjYwYzQwNzJiYjQ5ZmI0ZmZkNjFkYzMyZjk4N2JmYTcwZDMxMmQ0OTRhIiwic2VsZWN0ZWQiOiIyNjg1MzhjZWVhZWQ0MTFjN2EzZGNmYjYwYzQwNzJiYjQ5ZmI0ZmZkNjFkYzMyZjk4N2JmYTcwZDMxMmQ0OTRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5Iiwic2VsZWN0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxOTA1YjEyMDRmNmVhYjYwNDkwMTgzZTc0ZTE2NzI0NjcxNTYxMjc2MTdmOTJiZDg2MTQ5ZGI3MjlhNDk5MjVhIiwic2VsZWN0ZWQiOiIxOTA1YjEyMDRmNmVhYjYwNDkwMTgzZTc0ZTE2NzI0NjcxNTYxMjc2MTdmOTJiZDg2MTQ5ZGI3MjlhNDk5MjVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjU4MjJlODBjOGQ3M2Q3NWFmZDVlMTVjODEwMTA2OTRiYjJlMjg3NmJlZDg1M2VmYzI0YmNmMjk4YjQ2ZGViY2YiLCJzZWxlY3RlZCI6IjU4MjJlODBjOGQ3M2Q3NWFmZDVlMTVjODEwMTA2OTRiYjJlMjg3NmJlZDg1M2VmYzI0YmNmMjk4YjQ2ZGViY2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NDdjMWRiODJlMTVmMjY2OGVjYTRhOTc3MDE0M2I4MDg2YmFmMjVmYjJjYzQwNGZhODA2N2JiMzQwMWI2NjEzIiwic2VsZWN0ZWQiOiI1NDdjMWRiODJlMTVmMjY2OGVjYTRhOTc3MDE0M2I4MDg2YmFmMjVmYjJjYzQwNGZhODA2N2JiMzQwMWI2NjEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjZjlkZTY0MDFiZjUyMmQ4OWNjNDliZTFlMDBhOGViMzVlYzQ4ZWQ4Mjk2MzYxMzVmOTQxNjUyZmU0YjJkMTBlIiwic2VsZWN0ZWQiOiJjZjlkZTY0MDFiZjUyMmQ4OWNjNDliZTFlMDBhOGViMzVlYzQ4ZWQ4Mjk2MzYxMzVmOTQxNjUyZmU0YjJkMTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMGZiYWJhYjlkOTU2ZjRlZjQ1ODdiYThjOTAwMDA4MzIwYjcwMGQ0YjE2Nzk5NmU5NTA4ZGIyNDAwOWMwNGE3Iiwic2VsZWN0ZWQiOiJmMGZiYWJhYjlkOTU2ZjRlZjQ1ODdiYThjOTAwMDA4MzIwYjcwMGQ0YjE2Nzk5NmU5NTA4ZGIyNDAwOWMwNGE3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNmVmMDY0NDNkY2QxN2IzNWU1NGY2ZjRlYmY2NjMzZmQyMTQ0M2MwMzI5YTI3ZDFkM2IyMzNkMDRiMjNlOTUwMiIsInNlbGVjdGVkIjoiNmVmMDY0NDNkY2QxN2IzNWU1NGY2ZjRlYmY2NjMzZmQyMTQ0M2MwMzI5YTI3ZDFkM2IyMzNkMDRiMjNlOTUwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsInNlbGVjdGVkIjoiZjkxYjllYTk3MGIyYjE2YzkwYjgwMTg2MTRjOTQzMDNlNzVjZjlkY2E1OTU5MWJhMTgyNjNmOTI5YTljY2Q2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZWM1MWRmZjcwY2FiNDM2MTQ5MTBlODQ5MWUzMzVjY2I0M2ZhMDRiMGQxZjc1NzcwNzNjNzU2Njg4ZTI3YzQ2Iiwic2VsZWN0ZWQiOiI1ZWM1MWRmZjcwY2FiNDM2MTQ5MTBlODQ5MWUzMzVjY2I0M2ZhMDRiMGQxZjc1NzcwNzNjNzU2Njg4ZTI3YzQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NGMyNmIxODZjMmZiNzdkMWQ2ZTZiOTA3MWJlNTcxYzE5ZjI4NzNmZmM3YjJiOTkxYTAyYTJmYTRlNzI1MDA1Iiwic2VsZWN0ZWQiOiI1NGMyNmIxODZjMmZiNzdkMWQ2ZTZiOTA3MWJlNTcxYzE5ZjI4NzNmZmM3YjJiOTkxYTAyYTJmYTRlNzI1MDA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg3NGMzYjVmZTU1MjMzYTYyNzIyZmNlMzg0NjUwNjllZWU3Y2ZiMmM3MmM3OTVhY2RlMWUwY2E0MjEwMDc0ZmQiLCJzZWxlY3RlZCI6Ijg3NGMzYjVmZTU1MjMzYTYyNzIyZmNlMzg0NjUwNjllZWU3Y2ZiMmM3MmM3OTVhY2RlMWUwY2E0MjEwMDc0ZmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjkxNDM2MDlkYzA1ZTM5OGUwYzgzOTE0ZjZjY2I2N2E5ZDhkM2Q1YWZlNGIyMzNkZDdkNzRhYzQ0NmIyMDYyZmIiLCJzZWxlY3RlZCI6IjkxNDM2MDlkYzA1ZTM5OGUwYzgzOTE0ZjZjY2I2N2E5ZDhkM2Q1YWZlNGIyMzNkZDdkNzRhYzQ0NmIyMDYyZmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGVkZjMyNDllZWMxYTk1ZDgwZjdmZGQyZTZhZDk5ZmI0M2QyMjcxY2VhMzE2OTMxYzdhMzRiYmY1MTViOTU0OCIsInNlbGVjdGVkIjoiZGVkZjMyNDllZWMxYTk1ZDgwZjdmZGQyZTZhZDk5ZmI0M2QyMjcxY2VhMzE2OTMxYzdhMzRiYmY1MTViOTU0OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmNWU2YjAwNzRlMmJjMmE1NThmYzE1ZjE1OWMzYTFmNGRlMjU0Y2Q0MGI3ZTA4Y2Y1MDQ1NmJkNWYzMDQyODVmIiwic2VsZWN0ZWQiOiJmNWU2YjAwNzRlMmJjMmE1NThmYzE1ZjE1OWMzYTFmNGRlMjU0Y2Q0MGI3ZTA4Y2Y1MDQ1NmJkNWYzMDQyODVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU5ZTQ0NWJmNjkyN2U0MTUwN2FlNTlkZTZiZjY4ZjdhYjNhZjA1MWEwN2Y5YTg0ZjQzZDE3YTNjNTVhMmM1ZDYiLCJzZWxlY3RlZCI6ImU5ZTQ0NWJmNjkyN2U0MTUwN2FlNTlkZTZiZjY4ZjdhYjNhZjA1MWEwN2Y5YTg0ZjQzZDE3YTNjNTVhMmM1ZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZWNjYjQ4OGY2MjI3MWZiOWMxODYzZmRhMzE5OTU0ZjRjYzYyNGRiNTBkOGVlZTVhMTI2NTMzYTMyZWU2ZmIxIiwic2VsZWN0ZWQiOiI4ZWNjYjQ4OGY2MjI3MWZiOWMxODYzZmRhMzE5OTU0ZjRjYzYyNGRiNTBkOGVlZTVhMTI2NTMzYTMyZWU2ZmIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjdkYmJjZWFiMjRlNWRiNDdkYWM5YTg5YTQ4MjU1NWI4OWI2YWI1NmEyNjEwZTdkNDNhMThhODk5NTU2NDEzMjUiLCJzZWxlY3RlZCI6IjdkYmJjZWFiMjRlNWRiNDdkYWM5YTg5YTQ4MjU1NWI4OWI2YWI1NmEyNjEwZTdkNDNhMThhODk5NTU2NDEzMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSIsInNlbGVjdGVkIjoiYzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzZDQ2YjEwMmRkY2RiNzY2ZDA3MmY1NmNkMmI5NzRhN2NiMGFiOWNjNTNmYzc3NmZmOTg4ODRlOTE5MTg5ZmM4Iiwic2VsZWN0ZWQiOiIzZDQ2YjEwMmRkY2RiNzY2ZDA3MmY1NmNkMmI5NzRhN2NiMGFiOWNjNTNmYzc3NmZmOTg4ODRlOTE5MTg5ZmM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmMTdjNDQ2MjBlN2YwODI4ZWZmYzQ1NzU0MWUwNmM5MWY1NzY0MDllN2UxZTNkZTAxNTNkYTNkZDg1MjdjYjBlIiwic2VsZWN0ZWQiOiJmMTdjNDQ2MjBlN2YwODI4ZWZmYzQ1NzU0MWUwNmM5MWY1NzY0MDllN2UxZTNkZTAxNTNkYTNkZDg1MjdjYjBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImEwMzVhZjg1OWM0MTI5MmQ4NGM5ODViZWI1YjgyYWRjNDk4M2NiYWVlOTk0MDIwYWJmZjVmMjMwYzA4NTllNDAiLCJzZWxlY3RlZCI6ImEwMzVhZjg1OWM0MTI5MmQ4NGM5ODViZWI1YjgyYWRjNDk4M2NiYWVlOTk0MDIwYWJmZjVmMjMwYzA4NTllNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTIzNDFmNGIyNGI0ZTkyMTQzMmRkZmMzYmI1ZDlhOGY4NTk0ODVkNDMzZDc5ZGEwYmI0MWQyNGNlMjMwM2RjOSIsInNlbGVjdGVkIjoiOTIzNDFmNGIyNGI0ZTkyMTQzMmRkZmMzYmI1ZDlhOGY4NTk0ODVkNDMzZDc5ZGEwYmI0MWQyNGNlMjMwM2RjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
