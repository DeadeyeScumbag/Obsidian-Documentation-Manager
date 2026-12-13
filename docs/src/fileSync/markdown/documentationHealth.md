---
fileName: "[documentationHealth.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/documentationHealth.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[healthIssueRanges](src/fileSync/markdown/healthIssueRanges.md)"
  - "[healthIssueJsDoc](src/fileSync/tsParsing/healthIssueJsDoc.md)"
  - "[HealthSummary](src/views/components/display/HealthSummary.md)"
---
# summarizeProjectHealth
---
<!-- id:functionDescription -->
Aggregates source health scores and groups findings by affected file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a5200a3f1e24a4dffec300683a98ec5fd125ad119576ed37cc8494a23939ca96 -->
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
<!-- id:propsTable.reports -->
<tr>
<!-- id:propsTable.reports.name -->
<td style="vertical-align: middle;"><code>reports</code></td>
<!-- /id:propsTable.reports.name -->
<!-- id:propsTable.reports.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthReport[]</code></td>
<!-- /id:propsTable.reports.type -->
<!-- id:propsTable.reports.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.reports.req -->
<!-- id:propsTable.reports.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.reports.default -->
<!-- id:propsTable.reports.desciption -->
<td style="vertical-align: middle;">The source health reports to average.</td>
<!-- /id:propsTable.reports.desciption -->
</tr>
<!-- /id:propsTable.reports -->
<!-- id:propsTable.findings -->
<tr>
<!-- id:propsTable.findings.name -->
<td style="vertical-align: middle;"><code>findings</code></td>
<!-- /id:propsTable.findings.name -->
<!-- id:propsTable.findings.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthFinding[]</code></td>
<!-- /id:propsTable.findings.type -->
<!-- id:propsTable.findings.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.findings.req -->
<!-- id:propsTable.findings.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.findings.default -->
<!-- id:propsTable.findings.desciption -->
<td style="vertical-align: middle;">The findings to group.</td>
<!-- /id:propsTable.findings.desciption -->
</tr>
<!-- /id:propsTable.findings -->
<!-- id:propsTable.projectRoot -->
<tr>
<!-- id:propsTable.projectRoot.name -->
<td style="vertical-align: middle;"><code>projectRoot</code></td>
<!-- /id:propsTable.projectRoot.name -->
<!-- id:propsTable.projectRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.projectRoot.type -->
<!-- id:propsTable.projectRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.projectRoot.req -->
<!-- id:propsTable.projectRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.projectRoot.default -->
<!-- id:propsTable.projectRoot.desciption -->
<td style="vertical-align: middle;">The root used for relative file labels.</td>
<!-- /id:propsTable.projectRoot.desciption -->
</tr>
<!-- /id:propsTable.projectRoot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ProjectHealthReport
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The project health summary.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:870e2da32d1cfc1455e4b286d0415d1f074849cf1a499d7ebb20411ae010f03c -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// reports: DocumentationHealthReport[] (required) - The source health reports to average.
// findings: DocumentationHealthFinding[] (required) - The findings to group.
// projectRoot: string (required) - The root used for relative file labels.
const result = summarizeProjectHealth(reports, findings, projectRoot);
// result: ProjectHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:4861f35d48b57a96c3e73fa1cc9318cc99fa65d737e31428556bd5700a9f3bfc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `files.get`, `file.findings.push`, `Math.min`, `files.set`, `path.relative(projectRoot, filePath).split(path.sep).join`, `path.relative(projectRoot, filePath).split`, `path.relative`, `Math.round`, `reports.reduce`, `[...files.values()].sort`, `files.values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:de961a88b258919b5cfbfe31d229e661b9c72e92c7ae8f1f1b54c880e7340864 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:fd3b9254f6b190dbb6ed8e9979a9a3f290df78aded74faf5fc4089792b5552b8 -->



---
<br>
<br>


# resolveDocumentationLinkRange
---
<!-- id:functionDescription -->
Resolves a link finding to its exact source range in the audited Markdown.
Throws when the Markdown parsers cannot unambiguously agree on the link.
<!-- /id:functionDescription -->
<!-- odm:description-hash:733eb47d1346526fd6e99e39e835e44c626305ba2abd580b016379480aa28327 -->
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
<td style="vertical-align: middle;">The full Markdown document content.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>"link"</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
<!-- id:propsTable.format -->
<tr>
<!-- id:propsTable.format.name -->
<td style="vertical-align: middle;"><code>format</code></td>
<!-- /id:propsTable.format.name -->
<!-- id:propsTable.format.type -->
<td style="vertical-align: middle; text-align: center;"><code>"markdown" | "wiki"</code></td>
<!-- /id:propsTable.format.type -->
<!-- id:propsTable.format.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.format.req -->
<!-- id:propsTable.format.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.format.default -->
<!-- id:propsTable.format.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.format.desciption -->
</tr>
<!-- /id:propsTable.format -->
<!-- id:propsTable.occurrence -->
<tr>
<!-- id:propsTable.occurrence.name -->
<td style="vertical-align: middle;"><code>occurrence</code></td>
<!-- /id:propsTable.occurrence.name -->
<!-- id:propsTable.occurrence.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.occurrence.type -->
<!-- id:propsTable.occurrence.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.occurrence.req -->
<!-- id:propsTable.occurrence.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.occurrence.default -->
<!-- id:propsTable.occurrence.desciption -->
<td style="vertical-align: middle;">Zero-based occurrence among auditable links of this format in this file.</td>
<!-- /id:propsTable.occurrence.desciption -->
</tr>
<!-- /id:propsTable.occurrence -->
<!-- id:propsTable.destination -->
<tr>
<!-- id:propsTable.destination.name -->
<td style="vertical-align: middle;"><code>destination</code></td>
<!-- /id:propsTable.destination.name -->
<!-- id:propsTable.destination.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.destination.type -->
<!-- id:propsTable.destination.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.destination.req -->
<!-- id:propsTable.destination.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.destination.default -->
<!-- id:propsTable.destination.desciption -->
<td style="vertical-align: middle;">The expected destination of the link.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { start: number; end: number; requiresContext?: boolean; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The resolved source range of the link in the Markdown content.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:93496ff5bbbb755d6eb7ae78dbd36875829381d2f14018043ae59cab1c83f1c3 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// content: string (required) - The full Markdown document content.
// target: LinkFindingTarget (required) - The specific link finding target to resolve.
// destination: string (required) - The expected destination of the link.
const result = resolveDocumentationLinkRange(content, target, destination);
// result: { start: number; end: number; requiresContext?: boolean; }
```
<!-- /id:example -->
<!-- odm:example-hash:f95f837ac475ccbe0b824ecd8bfacc8940f99837c4c929326c3c1a6a315522c2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `parseDocumentationLinks(content).filter`, `parseDocumentationLinks`, `markdownEvents`, `markdown.parse`, `events
    .filter(([event, token]) => event === "enter" && token.type === "link")
    .flatMap`, `events
    .filter`, `candidates.some`, `parseMarkdownLinks`, `content.slice`, `standalone.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:671f4a17278d987dd0eb81d402c1ab2f4e0973e96729bc4724f0da6275f0cd9b -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The link changed. Refresh the health report.`, `The link location is ambiguous. Open the file to edit it.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:03f2d5289d0f1a6582ca4bebb0d861b4cbcf8cfa2b1c106072ba19b626079ad5 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateSections`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:25bed94e9c5986537323e2f3a82ba13352fcdd23a4df436bbc914a8493b08938 -->



---
<br>
<br>


# inspectFunctionSection
---
<!-- id:functionDescription -->
Finds a function section and its description, example, and contract blocks.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5eafadc35654d4b5cdf77bcc92dbb4ae23e4656d29256cf88b6e621ef38ca38d -->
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
<td style="vertical-align: middle;">The Markdown document content.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.functionName -->
<tr>
<!-- id:propsTable.functionName.name -->
<td style="vertical-align: middle;"><code>functionName</code></td>
<!-- /id:propsTable.functionName.name -->
<!-- id:propsTable.functionName.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.functionName.type -->
<!-- id:propsTable.functionName.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.functionName.req -->
<!-- id:propsTable.functionName.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.functionName.default -->
<!-- id:propsTable.functionName.desciption -->
<td style="vertical-align: middle;">The heading identifying the function.</td>
<!-- /id:propsTable.functionName.desciption -->
</tr>
<!-- /id:propsTable.functionName -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: FunctionSectionHealth | undefined
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The section details, or undefined if the heading is absent.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:4ba4a4b070bcf6895ec3297980064016f175b1235787efb37bfff8736ace1b7d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// content: string (required) - The Markdown document content.
// functionName: string (required) - The heading identifying the function.
const result = inspectFunctionSection(content, functionName);
// result: FunctionSectionHealth | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:c449f40c898ead2d43c06e7ddb73bf5b7f930a287c04185f991d70e607a87457 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `content.split`, `lines[line].trim`, `getFenceMarker`, `updateFence`, `FUNCTION_DETAIL_KEYS.map(functionDetailId).find`, `FUNCTION_DETAIL_KEYS.map`, `lines
          .slice(line + 1)
          .some`, `lines
          .slice`, `/^# ([^\r\n]+?)\s*#*\s*$/.exec`, `heading[1].trim`, `lines.slice(start, end).join`, `lines.slice`, `extractIdBlock`, `lines
    .slice(start, end)
    .findIndex`, `lines
    .slice`, `FUNCTION_DETAIL_KEYS.find`, `sectionLines
      .slice(index + 1)
      .findIndex`, `sectionLines
      .slice`, `foundDetails.has`, `foundDetails.set`, `sectionLines.slice(index + 1, index + close + 1).join`, `sectionLines.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:53730af95067b13f09aeb35ba8d15751deb0e57ac5f72bd7373ed90754805343 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./functionDetails`, `./blocks/idBlocks`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5ee6731630b72ca2464e16d1f27d01f1224f2cc9c7e95be872a5bb85ec76def8 -->



---
<br>
<br>


# inspectDocumentationLinks
---
<!-- id:functionDescription -->
Audits local links and counts checked links for each selected file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:17f0dccb126b08c6f0477aaa3e0a8e5017ba39bf56dd5c78eda133e6564dd46a -->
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
<!-- id:propsTable.files -->
<tr>
<!-- id:propsTable.files.name -->
<td style="vertical-align: middle;"><code>files</code></td>
<!-- /id:propsTable.files.name -->
<!-- id:propsTable.files.type -->
<td style="vertical-align: middle; text-align: center;"><code>MarkdownFileContent[]</code></td>
<!-- /id:propsTable.files.type -->
<!-- id:propsTable.files.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.files.req -->
<!-- id:propsTable.files.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.files.default -->
<!-- id:propsTable.files.desciption -->
<td style="vertical-align: middle;">The Markdown files and content used for link resolution.</td>
<!-- /id:propsTable.files.desciption -->
</tr>
<!-- /id:propsTable.files -->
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
<td style="vertical-align: middle;">The root used to resolve documentation paths.</td>
<!-- /id:propsTable.documentationRoot.desciption -->
</tr>
<!-- /id:propsTable.documentationRoot -->
<!-- id:propsTable.availableFiles -->
<tr>
<!-- id:propsTable.availableFiles.name -->
<td style="vertical-align: middle;"><code>availableFiles</code></td>
<!-- /id:propsTable.availableFiles.name -->
<!-- id:propsTable.availableFiles.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.availableFiles.type -->
<!-- id:propsTable.availableFiles.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.availableFiles.req -->
<!-- id:propsTable.availableFiles.default -->
<td style="vertical-align: middle; text-align: center;"><code>files.map(({ path: filePath }) => filePath)</code></td>
<!-- /id:propsTable.availableFiles.default -->
<!-- id:propsTable.availableFiles.desciption -->
<td style="vertical-align: middle;">The paths available as link destinations.</td>
<!-- /id:propsTable.availableFiles.desciption -->
</tr>
<!-- /id:propsTable.availableFiles -->
<!-- id:propsTable.onlyFiles -->
<tr>
<!-- id:propsTable.onlyFiles.name -->
<td style="vertical-align: middle;"><code>onlyFiles</code></td>
<!-- /id:propsTable.onlyFiles.name -->
<!-- id:propsTable.onlyFiles.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[] | undefined</code></td>
<!-- /id:propsTable.onlyFiles.type -->
<!-- id:propsTable.onlyFiles.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onlyFiles.req -->
<!-- id:propsTable.onlyFiles.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onlyFiles.default -->
<!-- id:propsTable.onlyFiles.desciption -->
<td style="vertical-align: middle;">The optional subset of files to audit.</td>
<!-- /id:propsTable.onlyFiles.desciption -->
</tr>
<!-- /id:propsTable.onlyFiles -->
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
<td style="vertical-align: middle;">The vault root used to resolve vault-relative links.</td>
<!-- /id:propsTable.vaultRoot.desciption -->
</tr>
<!-- /id:propsTable.vaultRoot -->
<!-- id:propsTable.files -->
<tr>
<!-- id:propsTable.files.name -->
<td style="vertical-align: middle;"><code>files</code></td>
<!-- /id:propsTable.files.name -->
<!-- id:propsTable.files.type -->
<td style="vertical-align: middle; text-align: center;"><code>Map<string, CachedLinkFile></code></td>
<!-- /id:propsTable.files.type -->
<!-- id:propsTable.files.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.files.req -->
<!-- id:propsTable.files.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.files.default -->
<!-- id:propsTable.files.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.files.desciption -->
</tr>
<!-- /id:propsTable.files -->
<!-- id:propsTable.clear -->
<tr>
<!-- id:propsTable.clear.name -->
<td style="vertical-align: middle;"><code>clear</code></td>
<!-- /id:propsTable.clear.name -->
<!-- id:propsTable.clear.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.clear.type -->
<!-- id:propsTable.clear.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.clear.req -->
<!-- id:propsTable.clear.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.clear.default -->
<!-- id:propsTable.clear.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.clear.desciption -->
</tr>
<!-- /id:propsTable.clear -->
<!-- id:propsTable.retain -->
<tr>
<!-- id:propsTable.retain.name -->
<td style="vertical-align: middle;"><code>retain</code></td>
<!-- /id:propsTable.retain.name -->
<!-- id:propsTable.retain.type -->
<td style="vertical-align: middle; text-align: center;"><code>(paths: Iterable<string>) => void</code></td>
<!-- /id:propsTable.retain.type -->
<!-- id:propsTable.retain.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.retain.req -->
<!-- id:propsTable.retain.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.retain.default -->
<!-- id:propsTable.retain.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.retain.desciption -->
</tr>
<!-- /id:propsTable.retain -->
<!-- id:propsTable.get -->
<tr>
<!-- id:propsTable.get.name -->
<td style="vertical-align: middle;"><code>get</code></td>
<!-- /id:propsTable.get.name -->
<!-- id:propsTable.get.type -->
<td style="vertical-align: middle; text-align: center;"><code>(filePath: string, content: string) => CachedLinkFile</code></td>
<!-- /id:propsTable.get.type -->
<!-- id:propsTable.get.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.get.req -->
<!-- id:propsTable.get.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.get.default -->
<!-- id:propsTable.get.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.get.desciption -->
</tr>
<!-- /id:propsTable.get -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: DocumentationLinkAudit
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The broken links and per-file check counts.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:22fbfdcd542cb45db683f1288c72211b8c643785953bf629febffe5e3f3a3069 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// files: MarkdownFileContent[] (required) - The Markdown files and content used for link resolution.
// documentationRoot: string (required) - The root used to resolve documentation paths.
// availableFiles: string[] (optional; default: files.map(({ path: filePath }) => filePath)) - The paths available as link destinations.
// onlyFiles: string[] | undefined (optional) - The optional subset of files to audit.
// vaultRoot: string (optional; default: documentationRoot) - The vault root used to resolve vault-relative links.
// cache: DocumentationLinkCache (optional; default: new DocumentationLinkCache()) - The cache for parsed links, aliases, and targets.
const result = inspectDocumentationLinks(files, documentationRoot, availableFiles, onlyFiles, vaultRoot, cache);
// result: DocumentationLinkAudit
```
<!-- /id:example -->
<!-- odm:example-hash:c0e2a6be273de3a46877fe1cfc7e410f6be4bf3ac5ffe2a8dc9ed8d3700d0533 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `files.map`, `contents.keys`, `cache.retain`, `paths.map`, `availableFiles.map`, `onlyFiles.map`, `selectedFiles.has`, `parseDocumentationLinks`, `addCheck`, `resolveWikiTarget`, `resolveMarkdownTarget`, `hasTarget`, `issues.push`, `findDestinationLine`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:f1e4e2599701f1b97969e34a683b58df124d3a51f4ca3c86d69d9f93b50eee31 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `./obsidianLinks`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a1837ad24b72d71820b162e78ea783ef90e242b16f2515d6b75879068b5cca1d -->



---
<br>
<br>


# calculateDocumentationHealthScore
---
<!-- id:functionDescription -->
Calculates a weighted documentation health percentage.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fe0f48049643d097ec530b8abaf17c2dbf51b2ecc74bf05e2b9e5bb7e7ab24df -->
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
<!-- id:propsTable.pairedDocument -->
<tr>
<!-- id:propsTable.pairedDocument.name -->
<td style="vertical-align: middle;"><code>pairedDocument</code></td>
<!-- /id:propsTable.pairedDocument.name -->
<!-- id:propsTable.pairedDocument.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.pairedDocument.type -->
<!-- id:propsTable.pairedDocument.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.pairedDocument.req -->
<!-- id:propsTable.pairedDocument.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.pairedDocument.default -->
<!-- id:propsTable.pairedDocument.desciption -->
<td style="vertical-align: middle;">Whether the source has a paired document.</td>
<!-- /id:propsTable.pairedDocument.desciption -->
</tr>
<!-- /id:propsTable.pairedDocument -->
<!-- id:propsTable.checks -->
<tr>
<!-- id:propsTable.checks.name -->
<td style="vertical-align: middle;"><code>checks</code></td>
<!-- /id:propsTable.checks.name -->
<!-- id:propsTable.checks.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentationHealthCheck[]</code></td>
<!-- /id:propsTable.checks.type -->
<!-- id:propsTable.checks.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.checks.req -->
<!-- id:propsTable.checks.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.checks.default -->
<!-- id:propsTable.checks.desciption -->
<td style="vertical-align: middle;">The weighted health checks.</td>
<!-- /id:propsTable.checks.desciption -->
</tr>
<!-- /id:propsTable.checks -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: number
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The rounded score from zero to one hundred.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ae46b09a710cfb514ef0ef457b74ff3790e7610fc80cfab2815220053a813582 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// pairedDocument: boolean (required) - Whether the source has a paired document.
// checks: DocumentationHealthCheck[] (required) - The weighted health checks.
const result = calculateDocumentationHealthScore(pairedDocument, checks);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:f281b6a6867e4e7dc530653c3a48ab805ac2e6565339cfa9b73f5e58db4bb588 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `checks.reduce`, `Math.round`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:928bebfc18c0d9fa6b66a108635986f0155750893c7b8e11c4be0cadf30f9516 -->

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


# DocumentationLinkCache.clear
---
<!-- id:functionDescription -->
Clears all cached link information.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f478943f1af362313c526aba47b52ba92507c9c8f742108012dce45c5f3bf784 -->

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
Needs review. Observed calls: `this.files.clear`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:16aa249ea1dd6361adf6c265b1b7e39916ee0ac9e98d80d90b218644028d2ec0 -->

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


# DocumentationLinkCache.retain
---
<!-- id:functionDescription -->
Removes cached entries not present in the supplied paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:aef21a60704bfce349dc77cd67d0d3a9c6875f9974411ef7b127c15a7a006285 -->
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
<!-- id:propsTable.paths -->
<tr>
<!-- id:propsTable.paths.name -->
<td style="vertical-align: middle;"><code>paths</code></td>
<!-- /id:propsTable.paths.name -->
<!-- id:propsTable.paths.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<string></code></td>
<!-- /id:propsTable.paths.type -->
<!-- id:propsTable.paths.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.paths.req -->
<!-- id:propsTable.paths.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.paths.default -->
<!-- id:propsTable.paths.desciption -->
<td style="vertical-align: middle;">The file paths to retain.</td>
<!-- /id:propsTable.paths.desciption -->
</tr>
<!-- /id:propsTable.paths -->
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
// paths: Iterable<string> (required) - The file paths to retain.
// Replace `instance` with an existing class instance.
instance.retain(paths);
```
<!-- /id:example -->
<!-- odm:example-hash:6c23076a26d62c8f04a4243c703b41498f9c8defac809fd07d0db0b1f3de3a3b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.files.keys`, `current.has`, `this.files.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:ecc42e4e5fe0c6d1963a968020aaa84bb64cffc413d909715ac3506f4d7de246 -->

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


# DocumentationLinkCache.get
---
<!-- id:functionDescription -->
Gets or replaces the cached entry for a file and its current content.
<!-- /id:functionDescription -->
<!-- odm:description-hash:60fdcc92e5d3934107001c4fe752235d878afee65b532322be1e26d59092207c -->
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The file path used as the cache key.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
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
<td style="vertical-align: middle;">The current Markdown content.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: CachedLinkFile
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The cached or newly created entry.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2d839acd48ea0534e3b43f38864ead8051ba98f37db69b6080d5bf2d6492dfc -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// filePath: string (required) - The file path used as the cache key.
// content: string (required) - The current Markdown content.
// Replace `instance` with an existing class instance.
const result = instance.get(filePath, content);
// result: CachedLinkFile
```
<!-- /id:example -->
<!-- odm:example-hash:d40ba37f96563c0343689e5bab565ad92655927afdb499f928dab643156d2c04 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.files.get`, `this.files.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:edb76a4a9f9ddce574b9ee58d85df5a22bda501aa897f15866d3678d6c9f1bf5 -->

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

<!-- odm:excluded-functions:W1siZmluZEJyb2tlbkRvY3VtZW50YXRpb25MaW5rcyIsIiMgZmluZEJyb2tlbkRvY3VtZW50YXRpb25MaW5rc1xuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5GaW5kcyBicm9rZW4gbG9jYWwgTWFya2Rvd24gYW5kIE9ic2lkaWFuIGxpbmtzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5maWxlcyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5maWxlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5maWxlczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlcy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-TWFya2Rvd25GaWxlQ29udGVudFtdPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVzLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZmlsZXMucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZmlsZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVzLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlcy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBNYXJrZG93biBmaWxlcyB0byBpbnNwZWN0LjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVzLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlcyAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudGF0aW9uUm9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByb290IHVzZWQgdG8gcmVzb2x2ZSBkb2N1bWVudGF0aW9uIHBhdGhzLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcyAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5hdmFpbGFibGVGaWxlczwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nW108L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmFsc2U8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZmlsZXMubWFwKCh7IHBhdGg6IGZpbGVQYXRoIH0pID0-IGZpbGVQYXRoKTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5hdmFpbGFibGVGaWxlcy5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBwYXRocyBhdmFpbGFibGUgYXMgbGluayBkZXN0aW5hdGlvbnMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuYXZhaWxhYmxlRmlsZXMuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmF2YWlsYWJsZUZpbGVzIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhdWx0Um9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dmF1bHRSb290PC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QudHlwZSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPmZhbHNlPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-ZG9jdW1lbnRhdGlvblJvb3Q8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUudmF1bHRSb290LmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudmF1bHRSb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSB2YXVsdCByb290IHVzZWQgdG8gcmVzb2x2ZSB2YXVsdC1yZWxhdGl2ZSBsaW5rcy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS52YXVsdFJvb3QuZGVzY2lwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLnZhdWx0Um9vdCAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogRG9jdW1lbnRhdGlvbkxpbmtJc3N1ZVtdXG48IS0tIC9pZDpyZXR1cm5zIC0tPlxuPCEtLSBpZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuVGhlIGJyb2tlbiBsaW5rIGZpbmRpbmdzLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLXJldHVybkRldGFpbHM6Mjk0OGQwZThhYzRhZjQzM2YzMjA3ZGNjYTFkNDI5YzQ5MGMxYWNkNGY1M2Y3ZGJjZGNjNDFjMzkwOGZlODU3ZiAtLT5cblxuPCEtLSBpZDpleGFtcGxlIC0tPlxuIyMjIFVzYWdlIGV4YW1wbGVcblxuYGBgdHNcbi8vIFJlcGxhY2UgYXJndW1lbnQgcGxhY2Vob2xkZXJzIHdpdGggdmFsdWVzIGZyb20geW91ciBhcHBsaWNhdGlvbi5cbi8vIGZpbGVzOiBNYXJrZG93bkZpbGVDb250ZW50W10gKHJlcXVpcmVkKSAtIFRoZSBNYXJrZG93biBmaWxlcyB0byBpbnNwZWN0LlxuLy8gZG9jdW1lbnRhdGlvblJvb3Q6IHN0cmluZyAocmVxdWlyZWQpIC0gVGhlIHJvb3QgdXNlZCB0byByZXNvbHZlIGRvY3VtZW50YXRpb24gcGF0aHMuXG4vLyBhdmFpbGFibGVGaWxlczogc3RyaW5nW10gKG9wdGlvbmFsOyBkZWZhdWx0OiBmaWxlcy5tYXAoKHsgcGF0aDogZmlsZVBhdGggfSkgPT4gZmlsZVBhdGgpKSAtIFRoZSBwYXRocyBhdmFpbGFibGUgYXMgbGluayBkZXN0aW5hdGlvbnMuXG4vLyB2YXVsdFJvb3Q6IHN0cmluZyAob3B0aW9uYWw7IGRlZmF1bHQ6IGRvY3VtZW50YXRpb25Sb290KSAtIFRoZSB2YXVsdCByb290IHVzZWQgdG8gcmVzb2x2ZSB2YXVsdC1yZWxhdGl2ZSBsaW5rcy5cbmNvbnN0IHJlc3VsdCA9IGZpbmRCcm9rZW5Eb2N1bWVudGF0aW9uTGlua3MoZmlsZXMsIGRvY3VtZW50YXRpb25Sb290LCBhdmFpbGFibGVGaWxlcywgdmF1bHRSb290KTtcbi8vIHJlc3VsdDogRG9jdW1lbnRhdGlvbkxpbmtJc3N1ZVtdXG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6MTFjYmMxZDA4ZDc2NWZjNTc0NzRiNTg5MWE0ODQ0MzZkNzAxMmNmZTA5YmFlNDU2ZjFmMzE2YzcyZDU3NmZhYiAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYGluc3BlY3REb2N1bWVudGF0aW9uTGlua3NgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czo2MjU5MjIzYmQ4ZDA0MDhjNTg0ZGVjMmRlNGYzOTExYTMyNzM1MGUyNDZlYTEyNjI2OTk5Yzc0OGJlYWUyMTQyIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWVudmlyb25tZW50IC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tZW52aXJvbm1lbnQ6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuXG4tLS1cbjxicj5cbjxicj5cblxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTU5N2MyMzA4NDRhNTQ2NjI5OWQ0NDI3ZmUzOGU5YzBjYTBmYTM0ZjI0NjlkODc2Y2M2ZjQ1MGIxYzc5YWNmMSIsInNlbGVjdGVkIjoiYTU5N2MyMzA4NDRhNTQ2NjI5OWQ0NDI3ZmUzOGU5YzBjYTBmYTM0ZjI0NjlkODc2Y2M2ZjQ1MGIxYzc5YWNmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYTUyMDBhM2YxZTI0YTRkZmZlYzMwMDY4M2E5OGVjNWZkMTI1YWQxMTk1NzZlZDM3Y2M4NDk0YTIzOTM5Y2E5NiIsInNlbGVjdGVkIjoiYTUyMDBhM2YxZTI0YTRkZmZlYzMwMDY4M2E5OGVjNWZkMTI1YWQxMTk1NzZlZDM3Y2M4NDk0YTIzOTM5Y2E5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZGI3ZGM5NDIyM2Q2MTNlYWQ5M2U3NWJhYTY3YzhlNjZkYjc3N2IzNmNmNjkwNjNiMWE0NDZiNGFiODg1OGNlIiwic2VsZWN0ZWQiOiI2ZGI3ZGM5NDIyM2Q2MTNlYWQ5M2U3NWJhYTY3YzhlNjZkYjc3N2IzNmNmNjkwNjNiMWE0NDZiNGFiODg1OGNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjkyODRhYzQ0NzFmYzQwNmM5NmJiMGZmMDczYWJmYjRmNzAzNjExNDZhMjkxYmFkZDkzNDIyNThiYzA1YjQ5MSIsInNlbGVjdGVkIjoiMjkyODRhYzQ0NzFmYzQwNmM5NmJiMGZmMDczYWJmYjRmNzAzNjExNDZhMjkxYmFkZDkzNDIyNThiYzA1YjQ5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijg3MGUyZGEzMmQxY2ZjMTQ1NWU0YjI4NmQwNDE1ZDFmMDc0ODQ5Y2YxYTQ5OWQ3ZWJiMjA0MTFhZTAxMGYwM2MiLCJzZWxlY3RlZCI6Ijg3MGUyZGEzMmQxY2ZjMTQ1NWU0YjI4NmQwNDE1ZDFmMDc0ODQ5Y2YxYTQ5OWQ3ZWJiMjA0MTFhZTAxMGYwM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ODYxZjM1ZDQ4YjU3YTk2YzNlNzNmYTFjYzkzMThjYzk5ZmE2NWQ3MzdlMzE0Mjg1NTZiZDU3MDBhOWYzYmZjIiwic2VsZWN0ZWQiOiI0ODYxZjM1ZDQ4YjU3YTk2YzNlNzNmYTFjYzkzMThjYzk5ZmE2NWQ3MzdlMzE0Mjg1NTZiZDU3MDBhOWYzYmZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImRlOTYxYTg4YjI1ODkxOWI1Y2ZiZmUzMWQyMjllNjYxYjljNzJlOTJjN2FlOGYxZjFiNTRjODgwZTczNDA4NjQiLCJzZWxlY3RlZCI6ImRlOTYxYTg4YjI1ODkxOWI1Y2ZiZmUzMWQyMjllNjYxYjljNzJlOTJjN2FlOGYxZjFiNTRjODgwZTczNDA4NjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsInNlbGVjdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhYWEwOWJkMjJiNmU3ODBmYjZlZWQ2MTVkYTg0OWM4ZjkzOGY4NDlkZGMwNDA1NDRhMTEyOTRmODIzOWEyY2RjIiwic2VsZWN0ZWQiOiJhYWEwOWJkMjJiNmU3ODBmYjZlZWQ2MTVkYTg0OWM4ZjkzOGY4NDlkZGMwNDA1NDRhMTEyOTRmODIzOWEyY2RjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzMzZWI0N2QxMzQ2NTI2ZmQ2ZTk5ZTM5ZTgzNWU0NGM2MjYzMDViYTJhYmQ1ODBiMDE2Mzc5NDgwYWEyODMyNyIsInNlbGVjdGVkIjoiNzMzZWI0N2QxMzQ2NTI2ZmQ2ZTk5ZTM5ZTgzNWU0NGM2MjYzMDViYTJhYmQ1ODBiMDE2Mzc5NDgwYWEyODMyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudGF0aW9uTGlua1JhbmdlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudGF0aW9uTGlua1JhbmdlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNDU2YTI1ODlkMzkyMmJlMDhlMTc1NzZlZjgxYmI3ZGQyYWQ4M2Y3ODY5OWJkY2E1YWJmMjhiYWFlMGE4ZGMzOSIsInNlbGVjdGVkIjoiNDU2YTI1ODlkMzkyMmJlMDhlMTc1NzZlZjgxYmI3ZGQyYWQ4M2Y3ODY5OWJkY2E1YWJmMjhiYWFlMGE4ZGMzOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudGF0aW9uTGlua1JhbmdlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNzY0NmMwNzg2YjE3ZjkyOGFiNjUwZDYzZmRjOTFhOTliN2YxNGZhMGJjZjY3ZDQ0MzI5OWUxMzc3YjA4OGFhYyIsInNlbGVjdGVkIjoiNzY0NmMwNzg2YjE3ZjkyOGFiNjUwZDYzZmRjOTFhOTliN2YxNGZhMGJjZjY3ZDQ0MzI5OWUxMzc3YjA4OGFhYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudGF0aW9uTGlua1JhbmdlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTM0OTZmZjViYmJiNzU1ZDZlYjdhZTc4ZGJkMzY4NzU4MjkzODFkMmYxNDAxODA0M2FlNTljYWIxYzgzZjFjMyIsInNlbGVjdGVkIjoiOTM0OTZmZjViYmJiNzU1ZDZlYjdhZTc4ZGJkMzY4NzU4MjkzODFkMmYxNDAxODA0M2FlNTljYWIxYzgzZjFjMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudGF0aW9uTGlua1JhbmdlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZjk1ZjgzN2FjNDc1Y2NiZTBiODI0ZWNkOGJmYWNjODk0MGY5OTgzN2M0YzkyOTMyNmMzYzFhNmEzMTU1MjJjMiIsInNlbGVjdGVkIjoiZjk1ZjgzN2FjNDc1Y2NiZTBiODI0ZWNkOGJmYWNjODk0MGY5OTgzN2M0YzkyOTMyNmMzYzFhNmEzMTU1MjJjMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlc29sdmVEb2N1bWVudGF0aW9uTGlua1JhbmdlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjY3MWY0YTE3Mjc4ZDk4N2RkMGViODFkNDAyYzFhYjJmNGUwOTczZTk2NzI5YmM0NzI0ZjBkYTYyNzVmMGNkOWIiLCJzZWxlY3RlZCI6IjY3MWY0YTE3Mjc4ZDk4N2RkMGViODFkNDAyYzFhYjJmNGUwOTczZTk2NzI5YmM0NzI0ZjBkYTYyNzVmMGNkOWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRhdGlvbkxpbmtSYW5nZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRhdGlvbkxpbmtSYW5nZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAzZjJkNTI4OWQwZjFhNjU4MmNhNGJlYmIwZDg2MWI0Y2JjZjhjZmEyYjFjMTA2MDcyYmExOWI2MjYwNzlhZDUiLCJzZWxlY3RlZCI6IjAzZjJkNTI4OWQwZjFhNjU4MmNhNGJlYmIwZDg2MWI0Y2JjZjhjZmEyYjFjMTA2MDcyYmExOWI2MjYwNzlhZDUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRhdGlvbkxpbmtSYW5nZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVzb2x2ZURvY3VtZW50YXRpb25MaW5rUmFuZ2VcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJzZWxlY3RlZCI6IjI1YmVkOTRlOWM1OTg2NTM3MzIzZTJmM2E4MmJhMTMzNTJmY2RkMjNhNGRmNDM2YmJjOTE0YTg0OTNiMDg5MzgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZXNvbHZlRG9jdW1lbnRhdGlvbkxpbmtSYW5nZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RnVuY3Rpb25TZWN0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDFiYTNiOTM4MzAwZGU0Y2IyYTcyMGFhYzExMGU3OTA1YzU0NjVmNzM4Yjk1Mjk5NzZlN2YzNjY2NzQ4MjFjYyIsInNlbGVjdGVkIjoiZDFiYTNiOTM4MzAwZGU0Y2IyYTcyMGFhYzExMGU3OTA1YzU0NjVmNzM4Yjk1Mjk5NzZlN2YzNjY2NzQ4MjFjYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNWVhZmFkYzM1NjU0ZDRiNWNkZjc3YmNjOTJkYmI0YWUyM2U0NjU2ZDI5MjU2Y2Y4OGI2ZTYyMWVmMzhjYTM4ZCIsInNlbGVjdGVkIjoiNWVhZmFkYzM1NjU0ZDRiNWNkZjc3YmNjOTJkYmI0YWUyM2U0NjU2ZDI5MjU2Y2Y4OGI2ZTYyMWVmMzhjYTM4ZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RnVuY3Rpb25TZWN0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RnVuY3Rpb25TZWN0aW9uXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdEZ1bmN0aW9uU2VjdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0MWZmYWE5MWQ2M2FlMGQwMDE1ZWUxNDJhN2FmYWRlNjJmMDVmYTRiMzA3NTA1NDlmN2M0ZjNmMGVmY2E4NDUzIiwic2VsZWN0ZWQiOiI0MWZmYWE5MWQ2M2FlMGQwMDE1ZWUxNDJhN2FmYWRlNjJmMDVmYTRiMzA3NTA1NDlmN2M0ZjNmMGVmY2E4NDUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdEZ1bmN0aW9uU2VjdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNGJkMzg5ZGMwYmE1OGUzYTFkM2MzOGEyMDRhMzIyZjc4Y2IxZDVmM2Y5MWZkMzU3ZTg3MjYwZmEwZDBlZjIwZCIsInNlbGVjdGVkIjoiNGJkMzg5ZGMwYmE1OGUzYTFkM2MzOGEyMDRhMzIyZjc4Y2IxZDVmM2Y5MWZkMzU3ZTg3MjYwZmEwZDBlZjIwZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RnVuY3Rpb25TZWN0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjRiYTRhNGIwNzBiY2Y2ODk1ZWMzMjk3OTgwMDY0MDE2ZjE3NWIxMjM1Nzg3ZWZiMzdiZmZmODczNmFjZTFiN2QiLCJzZWxlY3RlZCI6IjRiYTRhNGIwNzBiY2Y2ODk1ZWMzMjk3OTgwMDY0MDE2ZjE3NWIxMjM1Nzg3ZWZiMzdiZmZmODczNmFjZTFiN2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RnVuY3Rpb25TZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdEZ1bmN0aW9uU2VjdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjNDQ5ZjQwYzg5OGVhZDJkNDNjMDZlN2RkYjczYmY1YjdmOTMwYTI4N2MwNDE4NWY5OTFkNzBlNjA3YTg3NDU3Iiwic2VsZWN0ZWQiOiJjNDQ5ZjQwYzg5OGVhZDJkNDNjMDZlN2RkYjczYmY1YjdmOTMwYTI4N2MwNDE4NWY5OTFkNzBlNjA3YTg3NDU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdEZ1bmN0aW9uU2VjdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUzNzMwYWY5NTA2N2IxM2YwOWFlYjM1YmE4ZDE1NzUxZGViMGU1N2FjNWY3MmJkNzM3M2VkOTA3NTQ4MDUzNDMiLCJzZWxlY3RlZCI6IjUzNzMwYWY5NTA2N2IxM2YwOWFlYjM1YmE4ZDE1NzUxZGViMGU1N2FjNWY3MmJkNzM3M2VkOTA3NTQ4MDUzNDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RnVuY3Rpb25TZWN0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdEZ1bmN0aW9uU2VjdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdEZ1bmN0aW9uU2VjdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWVlNjczMTYzMGI3MmNhMjQ2NGUxNmQxZjI3ZDAxZjEyMjRmMmNjOWM3ZTk1YmU4NzJhNWJiODVlYzc2ZGVmOCIsInNlbGVjdGVkIjoiNWVlNjczMTYzMGI3MmNhMjQ2NGUxNmQxZjI3ZDAxZjEyMjRmMmNjOWM3ZTk1YmU4NzJhNWJiODVlYzc2ZGVmOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3RGdW5jdGlvblNlY3Rpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImQ0N2MzODc5NjllNWJlNGQ1YzBjY2ZhY2U4YTA3MjVhZjNhYjQ0ZGM4YjFlZjY3ZTVhYTIxOWM5NWE4YWI1NTUiLCJzZWxlY3RlZCI6ImQ0N2MzODc5NjllNWJlNGQ1YzBjY2ZhY2U4YTA3MjVhZjNhYjQ0ZGM4YjFlZjY3ZTVhYTIxOWM5NWE4YWI1NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE3ZjBkY2NiMTI2YjA4YzZmMDQ3N2FhYTNlMGE4ZTUwMTdiYTM5YmY1NmRkNWM3OGVkYTEzM2U2NTY0ZGQ0NmEiLCJzZWxlY3RlZCI6IjE3ZjBkY2NiMTI2YjA4YzZmMDQ3N2FhYTNlMGE4ZTUwMTdiYTM5YmY1NmRkNWM3OGVkYTEzM2U2NTY0ZGQ0NmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2N1bWVudGF0aW9uTGlua3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiODNkYTFkZTJjOGViY2I3ZjQ2Njg5NTIxMGM5MzM1YjQzYTQyNzI2NWNiZTViNTgwOTVmMTIyMzc5MWFjNzg4MiIsInNlbGVjdGVkIjoiODNkYTFkZTJjOGViY2I3ZjQ2Njg5NTIxMGM5MzM1YjQzYTQyNzI2NWNiZTViNTgwOTVmMTIyMzc5MWFjNzg4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2N1bWVudGF0aW9uTGlua3NcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjA1NTg3MGIzNmIzZTc2M2M1ZWUxMmVjYjQwNjBkNDRlOTNmOWNiMzZmNTBhNWQ3MGJlNzI5OGE0YWM5ZjdkNWUiLCJzZWxlY3RlZCI6IjA1NTg3MGIzNmIzZTc2M2M1ZWUxMmVjYjQwNjBkNDRlOTNmOWNiMzZmNTBhNWQ3MGJlNzI5OGE0YWM5ZjdkNWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIyMmZiZmRjZDU0MmNiNDVkYjY4M2YxMjg4YzcyMjExYjhjNjQzNzg1OTUzYmY2MjlmZWJmZmU1ZTNmM2EzMDY5Iiwic2VsZWN0ZWQiOiIyMmZiZmRjZDU0MmNiNDVkYjY4M2YxMjg4YzcyMjExYjhjNjQzNzg1OTUzYmY2MjlmZWJmZmU1ZTNmM2EzMDY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2N1bWVudGF0aW9uTGlua3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzBlMmE2YmUyNzNkZTNhNDY4NzdmZTFjZmM3ZTQxMGY2YmU0YmYzYWM1ZmZlMmE4ZGM5ZWQ4ZDM3MDBkMDUzMyIsInNlbGVjdGVkIjoiYzBlMmE2YmUyNzNkZTNhNDY4NzdmZTFjZmM3ZTQxMGY2YmU0YmYzYWM1ZmZlMmE4ZGM5ZWQ4ZDM3MDBkMDUzMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2N1bWVudGF0aW9uTGlua3NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJmMWU0ZTI1OTk3MDFmMWI5Nzk2OWUzNGE2ODNiNThkZjEyNGQzYTUxZjRjYTNjODZkNjlkOWY5M2I1MGVlZTMxIiwic2VsZWN0ZWQiOiJmMWU0ZTI1OTk3MDFmMWI5Nzk2OWUzNGE2ODNiNThkZjEyNGQzYTUxZjRjYTNjODZkNjlkOWY5M2I1MGVlZTMxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY3VtZW50YXRpb25MaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2N1bWVudGF0aW9uTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2N1bWVudGF0aW9uTGlua3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImExODM3YWQyNGI3MmQ3MTgyMGIxNjJlNzhlYTc4M2VmOTBlMjQyYjE2ZjI1MTVkNmI3NTg3OTA2OGI1Y2NhMWQiLCJzZWxlY3RlZCI6ImExODM3YWQyNGI3MmQ3MTgyMGIxNjJlNzhlYTc4M2VmOTBlMjQyYjE2ZjI1MTVkNmI3NTg3OTA2OGI1Y2NhMWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jdW1lbnRhdGlvbkxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGN1bGF0ZURvY3VtZW50YXRpb25IZWFsdGhTY29yZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImMwMzc1YjQ4OGE4MGZiMGM5ZDQ0NThjMTIyZmY5MThiNDg4MDY1YTI1NmE4NWU5NzUxOTYwZWEyMzIzMmFkYjMiLCJzZWxlY3RlZCI6ImMwMzc1YjQ4OGE4MGZiMGM5ZDQ0NThjMTIyZmY5MThiNDg4MDY1YTI1NmE4NWU5NzUxOTYwZWEyMzIzMmFkYjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjdWxhdGVEb2N1bWVudGF0aW9uSGVhbHRoU2NvcmVcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmUwZjQ4MDQ5NjQzZDA5N2VjNTMwYjhhYmFmMTdjMmRiZjUxYjJlY2M3NGJmMDVlMmI5ZTViYjdlN2FiMjRkZiIsInNlbGVjdGVkIjoiZmUwZjQ4MDQ5NjQzZDA5N2VjNTMwYjhhYmFmMTdjMmRiZjUxYjJlY2M3NGJmMDVlMmI5ZTViYjdlN2FiMjRkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGN1bGF0ZURvY3VtZW50YXRpb25IZWFsdGhTY29yZVwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGN1bGF0ZURvY3VtZW50YXRpb25IZWFsdGhTY29yZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjUxOWQ3NmQwODEzMGRjZDdhOWYwZDVjYjc3ZWZmZGVkZjZkZmMwMDk1OGNhYTA1OTMzZGM4YzQ3NTZlM2M0OGMiLCJzZWxlY3RlZCI6IjUxOWQ3NmQwODEzMGRjZDdhOWYwZDVjYjc3ZWZmZGVkZjZkZmMwMDk1OGNhYTA1OTMzZGM4YzQ3NTZlM2M0OGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjdWxhdGVEb2N1bWVudGF0aW9uSGVhbHRoU2NvcmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjdWxhdGVEb2N1bWVudGF0aW9uSGVhbHRoU2NvcmVcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsInNlbGVjdGVkIjoiOWYzZTkyMmQxNjc0NzI0OTNmMjM4MzEwYThmZjBkMWFmOGJiYmQ4NGYzMGJhZTU3OThhZjNmNThjY2E3MGNhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGN1bGF0ZURvY3VtZW50YXRpb25IZWFsdGhTY29yZVwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGN1bGF0ZURvY3VtZW50YXRpb25IZWFsdGhTY29yZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJhZTQ2YjA5YTcxMGNmYjUxNGVmMGVmNDU3Yjc0ZmYzNzkwZTc2MTBmYzgwY2ZhYjI4MTUyMjAwNTNhODEzNTgyIiwic2VsZWN0ZWQiOiJhZTQ2YjA5YTcxMGNmYjUxNGVmMGVmNDU3Yjc0ZmYzNzkwZTc2MTBmYzgwY2ZhYjI4MTUyMjAwNTNhODEzNTgyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImYyODFiNmE2ODY3ZTRlN2RjNTMwNjUzYzNhNDhhYjgwNWFjMmU2NTY1MzM5Y2ZhOWI3M2Y1ZTU4ZGI0YmI1ODgiLCJzZWxlY3RlZCI6ImYyODFiNmE2ODY3ZTRlN2RjNTMwNjUzYzNhNDhhYjgwNWFjMmU2NTY1MzM5Y2ZhOWI3M2Y1ZTU4ZGI0YmI1ODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjdWxhdGVEb2N1bWVudGF0aW9uSGVhbHRoU2NvcmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjdWxhdGVEb2N1bWVudGF0aW9uSGVhbHRoU2NvcmVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjkyOGJlYmZjMThjMGQ5ZmE2YjY2YTEwODYzNTk4NmYwMTU1NzUwODkzYzdiOGUxMWM0YmUwY2FkZjMwZjk1MTYiLCJzZWxlY3RlZCI6IjkyOGJlYmZjMThjMGQ5ZmE2YjY2YTEwODYzNTk4NmYwMTU1NzUwODkzYzdiOGUxMWM0YmUwY2FkZjMwZjk1MTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjdWxhdGVEb2N1bWVudGF0aW9uSGVhbHRoU2NvcmVcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGN1bGF0ZURvY3VtZW50YXRpb25IZWFsdGhTY29yZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY3VsYXRlRG9jdW1lbnRhdGlvbkhlYWx0aFNjb3JlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuY2xlYXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI3MGViODA5MGNiZjZjZGY3OWEzNWQzMmQyZmUzOTQyYWU0MjI3OTM4MTVmOTdkMDNmYTIyNTA3YjhmY2ViMWY3Iiwic2VsZWN0ZWQiOiI3MGViODA5MGNiZjZjZGY3OWEzNWQzMmQyZmUzOTQyYWU0MjI3OTM4MTVmOTdkMDNmYTIyNTA3YjhmY2ViMWY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmNDc4OTQzZjFhZjM2MjMxM2M1MjZhYmE0N2I1MmJhOTI1MDdjOWM4Zjc0MjEwODAxMmRjZTQ1YzVmM2JmNzg0Iiwic2VsZWN0ZWQiOiJmNDc4OTQzZjFhZjM2MjMxM2M1MjZhYmE0N2I1MmJhOTI1MDdjOWM4Zjc0MjEwODAxMmRjZTQ1YzVmM2JmNzg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuY2xlYXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuY2xlYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmNsZWFyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5jbGVhclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5Iiwic2VsZWN0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5jbGVhclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE2YWEyNDllYTFkZDYzNjFhZGY2YzI2NWIxYjdlMzk5MTZlZTBhYzllOThkODBkOTBiMjE4NjQ0MDI4ZDJlYzAiLCJzZWxlY3RlZCI6IjE2YWEyNDllYTFkZDYzNjFhZGY2YzI2NWIxYjdlMzk5MTZlZTBhYzllOThkODBkOTBiMjE4NjQ0MDI4ZDJlYzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxMjUwN2QxNGQ5Y2I3MWU0YzgxNTI3YmE4MjBiODZhNzYzOGJhZjM1MDgxYzliMWY0ZTY1ZGJmMmU3OTgxNDFlIiwic2VsZWN0ZWQiOiIxMjUwN2QxNGQ5Y2I3MWU0YzgxNTI3YmE4MjBiODZhNzYzOGJhZjM1MDgxYzliMWY0ZTY1ZGJmMmU3OTgxNDFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYWVmMjFhNjA3MDRiZmNlMzQ5ZGM3N2NkNjdkMGQzYTljNjg3NWY5OTc0NDExZWY3YjEyN2MxNWE3YTAwNjI4NSIsInNlbGVjdGVkIjoiYWVmMjFhNjA3MDRiZmNlMzQ5ZGM3N2NkNjdkMGQzYTljNjg3NWY5OTc0NDExZWY3YjEyN2MxNWE3YTAwNjI4NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTBjYjYwOGE5N2QwZjZhOTQ0ZDViOThmNTVlZDg1YWJjZDllZDg0MzkyMGVlN2YwM2ViNTc2YTNkZjlmNWQ1MSIsInNlbGVjdGVkIjoiZTBjYjYwOGE5N2QwZjZhOTQ0ZDViOThmNTVlZDg1YWJjZDllZDg0MzkyMGVlN2YwM2ViNTc2YTNkZjlmNWQ1MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNmMyMzA3NmEyNmQ2MmM4ZjA0YTQyNDNjNzAzYjQxNDk4ZjljOGRlZmFjODA5ZmQwN2QwZGIwYjFmM2RlM2EzYiIsInNlbGVjdGVkIjoiNmMyMzA3NmEyNmQ2MmM4ZjA0YTQyNDNjNzAzYjQxNDk4ZjljOGRlZmFjODA5ZmQwN2QwZGIwYjFmM2RlM2EzYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUucmV0YWluXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImVjYzQyZTRlNWZlMGM2ZDE5NjNhOTY4MDIwYWFhODRiYjY0Y2ZmYzQxM2Q5MDk3MTVhYzM1MDZmNGQ3ZGUyNDYiLCJzZWxlY3RlZCI6ImVjYzQyZTRlNWZlMGM2ZDE5NjNhOTY4MDIwYWFhODRiYjY0Y2ZmYzQxM2Q5MDk3MTVhYzM1MDZmNGQ3ZGUyNDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLnJldGFpblwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLnJldGFpblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLnJldGFpblwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5yZXRhaW5cIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLnJldGFpblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjE1YmExYTc0NDdjNWFmYmRlMjlkODNlOWFkZjJjYWQ3ZDUxZjRiNTg4OWIzOGU2YzczMzBkZTA5YTZhM2IwOWQiLCJzZWxlY3RlZCI6IjE1YmExYTc0NDdjNWFmYmRlMjlkODNlOWFkZjJjYWQ3ZDUxZjRiNTg4OWIzOGU2YzczMzBkZTA5YTZhM2IwOWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2MGZkY2M5MmU1ZDM5MzQxMDcwMDFjNGZlNzUyMjM1ZDg3OGFmZWU2NWI1MzIzMjJiZTFlMjZkNTkwOTIyMDdjIiwic2VsZWN0ZWQiOiI2MGZkY2M5MmU1ZDM5MzQxMDcwMDFjNGZlNzUyMjM1ZDg3OGFmZWU2NWI1MzIzMjJiZTFlMjZkNTkwOTIyMDdjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5nZXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5nZXRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjM2E0OTc3ZGIxNTg5NjA4YmQxNDllNDAwYzA3OWYxOTYyYzVkZDM5YTg1MjAxZTQzNGZjNWFkNjhlNTI3ZDM1Iiwic2VsZWN0ZWQiOiJjM2E0OTc3ZGIxNTg5NjA4YmQxNDllNDAwYzA3OWYxOTYyYzVkZDM5YTg1MjAxZTQzNGZjNWFkNjhlNTI3ZDM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5nZXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJmMjU4YjcwY2JmNDIwMjdkOWQ4NjczMDc1NWFkNDBlZGI1MGYzNzg5NWM4YTc3MTJjZDMwYmVkNGQyYjAyMWRiIiwic2VsZWN0ZWQiOiJmMjU4YjcwY2JmNDIwMjdkOWQ4NjczMDc1NWFkNDBlZGI1MGYzNzg5NWM4YTc3MTJjZDMwYmVkNGQyYjAyMWRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5nZXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmQ4MzlhY2Q0OGVhMDUzNGUzYjQzZjM4ODY0ZWFkODA1MWJhOThmMzdkYjY5YjYwODBkNWJmMmQ2NDkyZGZjIiwic2VsZWN0ZWQiOiJjMmQ4MzlhY2Q0OGVhMDUzNGUzYjQzZjM4ODY0ZWFkODA1MWJhOThmMzdkYjY5YjYwODBkNWJmMmQ2NDkyZGZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5nZXRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNDBiYTM3Zjk2NTYzYzAzNDM2ODllNWJhYjU2NWFkOTI2NTU5MjdhZmRiNDk5ZjkyOGRhYjY0MzE1NmQyYzA0Iiwic2VsZWN0ZWQiOiJkNDBiYTM3Zjk2NTYzYzAzNDM2ODllNWJhYjU2NWFkOTI2NTU5MjdhZmRiNDk5ZjkyOGRhYjY0MzE1NmQyYzA0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvbkxpbmtDYWNoZS5nZXRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZWRiNzZhNGE5ZjlkZGNlNTc0YjllZTU4ZDg1ZGY1YTIyYmRhNTAxYWE4OTdmMTU4NjZkMzY3OGQ2YzlmMWJmNSIsInNlbGVjdGVkIjoiZWRiNzZhNGE5ZjlkZGNlNTc0YjllZTU4ZDg1ZGY1YTIyYmRhNTAxYWE4OTdmMTU4NjZkMzY3OGQ2YzlmMWJmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuZ2V0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uTGlua0NhY2hlLmdldFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25MaW5rQ2FjaGUuZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
