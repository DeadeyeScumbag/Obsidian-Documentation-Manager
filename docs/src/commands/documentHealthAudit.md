---
fileName: "[documentHealthAudit.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/documentHealthAudit.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[projectHealthController](src/commands/projectHealthController.md)"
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
<!-- id:propsTable.mdPath -->
<tr>
<!-- id:propsTable.mdPath.name -->
<td style="vertical-align: middle;"><code>mdPath</code></td>
<!-- /id:propsTable.mdPath.name -->
<!-- id:propsTable.mdPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.mdPath.type -->
<!-- id:propsTable.mdPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.mdPath.req -->
<!-- id:propsTable.mdPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.mdPath.default -->
<!-- id:propsTable.mdPath.desciption -->
<td style="vertical-align: middle;">The paired Markdown path.</td>
<!-- /id:propsTable.mdPath.desciption -->
</tr>
<!-- /id:propsTable.mdPath -->
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The Markdown content, if the document exists.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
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
const result = getFindings(sourcePath, mdPath, md);
// result: HealthFinding[]
```
<!-- /id:example -->
<!-- odm:example-hash:88e29e42a0c93fbda20dd07d2f26f32d46937b8ea1eeb52e0292001eb22964ad -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getSourceFile`, `getExportedFuncs`, `inspectFuncSections`, `funcs.map`, `findings.push`, `path.basename`, `getFuncDescription(node).trim`, `getFuncDescription`, `Math.max`, `node.getStartLineNumber`, `getParamDescriptionChecks`, `hasReturnDescription`, `sections?.get`, `getContractFindings`, `node.getStart`, `section.description?.trim`, `hasUsageExample`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1151ff9577f3a8a6cc80f80893377092ffb9af374c854cd9d938ad8cfd9aef09 -->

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
<!-- id:propsTable.mdPath -->
<tr>
<!-- id:propsTable.mdPath.name -->
<td style="vertical-align: middle;"><code>mdPath</code></td>
<!-- /id:propsTable.mdPath.name -->
<!-- id:propsTable.mdPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.mdPath.type -->
<!-- id:propsTable.mdPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.mdPath.req -->
<!-- id:propsTable.mdPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.mdPath.default -->
<!-- id:propsTable.mdPath.desciption -->
<td style="vertical-align: middle;">The path to the paired markdown documentation file.</td>
<!-- /id:propsTable.mdPath.desciption -->
</tr>
<!-- /id:propsTable.mdPath -->
<!-- id:propsTable.md -->
<tr>
<!-- id:propsTable.md.name -->
<td style="vertical-align: middle;"><code>md</code></td>
<!-- /id:propsTable.md.name -->
<!-- id:propsTable.md.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.md.type -->
<!-- id:propsTable.md.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.md.req -->
<!-- id:propsTable.md.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.md.default -->
<!-- id:propsTable.md.desciption -->
<td style="vertical-align: middle;">The content of the paired markdown documentation file, if available.</td>
<!-- /id:propsTable.md.desciption -->
</tr>
<!-- /id:propsTable.md -->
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
<td style="vertical-align: middle; text-align: center;"><code>MDFileContent[]</code></td>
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
const result = auditCurrentDoc(sourcePath, mdPath, md, docRoot, docs, availableFiles, vaultRoot, projectLinkAudit, linkCache);
// result: DocumentationHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:277c17bee163af7077b862450758f4e83e4c793dd2ed9ea9b46eea226fa3c89c -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getSourceFile`, `getExportedFuncs`, `inspectFuncSections`, `funcs.map`, `funcs.filter`, `documentedFuncs.filter`, `getFuncDescription(node).trim`, `getFuncDescription`, `findings.push`, `Math.max`, `node.getStartLineNumber`, `node.getStart`, `getParamDescriptionChecks`, `hasReturnDescription`, `sections?.get`, `getContractFindings`, `section?.details.some`, `hasUsageExample`, `findings.unshift`, `path.basename`, `inspectDocLinks`, `docs.filter`, `availableFiles.includes`, `linkAudit.issues.filter`, `linkAudit.checkedByFile.get`, `path.resolve`, `calcDocHealthScore`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:02cdadfa66c6ce7ef670e9810999b259f61f4bc40251c7611f85ff5f627a7caf -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRGaW5kaW5nc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImFlMjU5NGRhMTQyNjU3YWZhMGUzYzM1ZWEwMzdjYjNlMmQ5MWYwNWE5MmFhZTJhMmUxODUzODY5ZTljMzg3NjkiLCJzZWxlY3RlZCI6ImFlMjU5NGRhMTQyNjU3YWZhMGUzYzM1ZWEwMzdjYjNlMmQ5MWYwNWE5MmFhZTJhMmUxODUzODY5ZTljMzg3NjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlZDc5NGYxMTk3MTM0MzMwYTM0OGEyM2E2ZjMwNzliNjMxNDE0MWIxNGFmNDU3NWMxZDYwZmU0M2I3MTgxZDVjIiwic2VsZWN0ZWQiOiJlZDc5NGYxMTk3MTM0MzMwYTM0OGEyM2E2ZjMwNzliNjMxNDE0MWIxNGFmNDU3NWMxZDYwZmU0M2I3MTgxZDVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNmE4YTdmZTFiZTc1ZGE4ZWE3NjM1Nzc4N2E3MzAxYTU4NzNhN2MyYTdiNTA0YTIxZmM1MGIwNTQ1MjhhMzhiIiwic2VsZWN0ZWQiOiJiNmE4YTdmZTFiZTc1ZGE4ZWE3NjM1Nzc4N2E3MzAxYTU4NzNhN2MyYTdiNTA0YTIxZmM1MGIwNTQ1MjhhMzhiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxZmFhNGYxMTg1YTAzY2NiNTYwZmEzMDZkMzQxY2E1NzgyMTAyMDViNWY4OGUzMDE5NDhhMTg0ZGM3MzVkNTA2Iiwic2VsZWN0ZWQiOiIxZmFhNGYxMTg1YTAzY2NiNTYwZmEzMDZkMzQxY2E1NzgyMTAyMDViNWY4OGUzMDE5NDhhMTg0ZGM3MzVkNTA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjM2JmZmJkNjgzMzQ1NjAzMDU3MTE5YjlkMjI5OWQ1NTk5MzI4NDhmMzg5OGY0NDMxMTc1ZjlkMmE2ZmFmNzA5Iiwic2VsZWN0ZWQiOiJjM2JmZmJkNjgzMzQ1NjAzMDU3MTE5YjlkMjI5OWQ1NTk5MzI4NDhmMzg5OGY0NDMxMTc1ZjlkMmE2ZmFmNzA5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OGUyOWU0MmEwYzkzZmJkYTIwZGQwN2QyZjI2ZjMyZDQ2OTM3YjhlYTFlZWI1MmUwMjkyMDAxZWIyMjk2NGFkIiwic2VsZWN0ZWQiOiI4OGUyOWU0MmEwYzkzZmJkYTIwZGQwN2QyZjI2ZjMyZDQ2OTM3YjhlYTFlZWI1MmUwMjkyMDAxZWIyMjk2NGFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RmluZGluZ3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTE1MWZmOTU3N2YzYThhNmNjODBmODA4OTMzNzcwOTJmZmI5YWYzNzRjODU0Y2Q5ZDkzOGFkOGNmZDlhZWYwOSIsInNlbGVjdGVkIjoiMTE1MWZmOTU3N2YzYThhNmNjODBmODA4OTMzNzcwOTJmZmI5YWYzNzRjODU0Y2Q5ZDkzOGFkOGNmZDlhZWYwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRGaW5kaW5nc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzhkZmNjZDVmZTM4NDlhZmY0ODBiY2I5OTA2YmRiOTliNTNhNzQzNDlhYzJmYWU4NGQwODA5ZDNlZmY0ZWZlNyIsInNlbGVjdGVkIjoiYzhkZmNjZDVmZTM4NDlhZmY0ODBiY2I5OTA2YmRiOTliNTNhNzQzNDlhYzJmYWU4NGQwODA5ZDNlZmY0ZWZlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEZpbmRpbmdzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjBlMTNlZTJmYWQ4MjgxOTcxNjA2NGUyZTY5ODRmZmU5ODhkZDNjYzllNWEyYjQ3OGRhOTlhYjY5Mzg0MmUxNDQiLCJzZWxlY3RlZCI6IjBlMTNlZTJmYWQ4MjgxOTcxNjA2NGUyZTY5ODRmZmU5ODhkZDNjYzllNWEyYjQ3OGRhOTlhYjY5Mzg0MmUxNDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOTdiYTg5ZDRkNGYzNDRmNmFhNWIwYWY4YWI3NmI5NjhmNzk0YjAyNTM3ODA0ZTE3ODZhMDAxNzY2NzUyYWI3YiIsInNlbGVjdGVkIjoiOTdiYTg5ZDRkNGYzNDRmNmFhNWIwYWY4YWI3NmI5NjhmNzk0YjAyNTM3ODA0ZTE3ODZhMDAxNzY2NzUyYWI3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjU4NDQzMDYxMTNmZGIyN2I4OWU5MzhjYzYxNWM5ODk1ODUyY2VhMDZjN2UyN2M5ZGExZTg5MDViNjdlNjM1MWEiLCJzZWxlY3RlZCI6IjU4NDQzMDYxMTNmZGIyN2I4OWU5MzhjYzYxNWM5ODk1ODUyY2VhMDZjN2UyN2M5ZGExZTg5MDViNjdlNjM1MWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNmZjNGNmODY2ZGQxNzM0ZjBmNGNjYjJhNzI2ODU5ZmU1ZjQ3N2YyOTU4NjEzNzY4ZGQzN2QwNTRlOTU1ZmMxNSIsInNlbGVjdGVkIjoiNmZjNGNmODY2ZGQxNzM0ZjBmNGNjYjJhNzI2ODU5ZmU1ZjQ3N2YyOTU4NjEzNzY4ZGQzN2QwNTRlOTU1ZmMxNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIiwic2VsZWN0ZWQiOiI4MDFkZDNhYjdmMGM2MzM5MWIxMzcyNzFjMWJjYmM5ZmM5OTU0ZTJmYWVmOGUxMTZiNmRlOTkyNWM4ZTY2NWJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjI3N2MxN2JlZTE2M2FmNzA3N2I4NjI0NTA3NThmNGU4M2U0Yzc5M2RkMmVkOWVhOWI0NmVlYTIyNmZhM2M4OWMiLCJzZWxlY3RlZCI6IjI3N2MxN2JlZTE2M2FmNzA3N2I4NjI0NTA3NThmNGU4M2U0Yzc5M2RkMmVkOWVhOWI0NmVlYTIyNmZhM2M4OWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAyY2RhZGZhNjZjNmNlN2VmNjcwZTk4MTA5OTliMjU5ZjYxZjRiYzQwMjUxYzc2MTFmODVmZjVmNjI3YTdjYWYiLCJzZWxlY3RlZCI6IjAyY2RhZGZhNjZjNmNlN2VmNjcwZTk4MTA5OTliMjU5ZjYxZjRiYzQwMjUxYzc2MTFmODVmZjVmNjI3YTdjYWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdEN1cnJlbnREb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0Q3VycmVudERvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmMDg4NGM4MjI4YTI4YTRlY2M4NTU3NzA3MTU2MTdmMzNkZGRlOGE5YzQ3OGNjYjM5ZDljZGJiNzk4NjgyYTBlIiwic2VsZWN0ZWQiOiJmMDg4NGM4MjI4YTI4YTRlY2M4NTU3NzA3MTU2MTdmMzNkZGRlOGE5YzQ3OGNjYjM5ZDljZGJiNzk4NjgyYTBlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXRDdXJyZW50RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
