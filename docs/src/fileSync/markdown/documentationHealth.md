---
fileName: "[documentationHealth.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/documentationHealth.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationHealth](src/commands/documentationHealth.md)"
  - "[documentHealthAudit](src/commands/documentHealthAudit.md)"
  - "[projectHealthController](src/commands/projectHealthController.md)"
  - "[projectHealthReport](src/commands/projectHealthReport.md)"
  - "[projectHealthSnapshot](src/commands/projectHealthSnapshot.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[documentHealthCache](src/views/documentHealthCache.md)"
  - "[documentProperties](src/views/documentProperties.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
  - "[documentationLinkParsing](src/fileSync/markdown/documentationLinkParsing.md)"
  - "[functionSectionHealth](src/fileSync/markdown/functionSectionHealth.md)"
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
const result = summarizeProjectHealth(reports, findings, projectRoot);
// result: ProjectHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:6cc10547a51d55ab8a317484063337e3b782e1322155a5ff3182c2337fbd09e1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `files.get`, `file.findings.push`, `Math.min`, `files.set`, `toPosixPath`, `path.relative`, `Math.round`, `reports.reduce`, `[...files.values()].sort`, `files.values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:18795e098d791c499d84783be2abb8ffb46dc3ba195e654cd8de57e14be04d40 -->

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


# inspectDocLinks
---
<!-- id:functionDescription -->
Audits local links and counts checked links for each selected file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:17f0dccb126b08c6f0477aaa3e0a8e5017ba39bf56dd5c78eda133e6564dd46a -->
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
<!-- id:propsTable.files -->
<tr>
<!-- id:propsTable.files.name -->
<td style="vertical-align: middle;"><code>files</code></td>
<!-- /id:propsTable.files.name -->
<!-- id:propsTable.files.type -->
<td style="vertical-align: middle; text-align: center;"><code>MDFileContent[]</code></td>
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
<!-- id:propsTable.docsRoot -->
<tr>
<!-- id:propsTable.docsRoot.name -->
<td style="vertical-align: middle;"><code>docsRoot</code></td>
<!-- /id:propsTable.docsRoot.name -->
<!-- id:propsTable.docsRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.docsRoot.type -->
<!-- id:propsTable.docsRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docsRoot.req -->
<!-- id:propsTable.docsRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docsRoot.default -->
<!-- id:propsTable.docsRoot.desciption -->
<td style="vertical-align: middle;">The root used to resolve documentation paths.</td>
<!-- /id:propsTable.docsRoot.desciption -->
</tr>
<!-- /id:propsTable.docsRoot -->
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
<td style="vertical-align: middle; text-align: center;"><code>docsRoot</code></td>
<!-- /id:propsTable.vaultRoot.default -->
<!-- id:propsTable.vaultRoot.desciption -->
<td style="vertical-align: middle;">The vault root used to resolve vault-relative links.</td>
<!-- /id:propsTable.vaultRoot.desciption -->
</tr>
<!-- /id:propsTable.vaultRoot -->
<!-- id:propsTable.cache -->
<tr>
<!-- id:propsTable.cache.name -->
<td style="vertical-align: middle;"><code>cache</code></td>
<!-- /id:propsTable.cache.name -->
<!-- id:propsTable.cache.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocLinkCache</code></td>
<!-- /id:propsTable.cache.type -->
<!-- id:propsTable.cache.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.cache.req -->
<!-- id:propsTable.cache.default -->
<td style="vertical-align: middle; text-align: center;"><code>new DocLinkCache()</code></td>
<!-- /id:propsTable.cache.default -->
<!-- id:propsTable.cache.desciption -->
<td style="vertical-align: middle;">The cache for parsed links, aliases, and targets.</td>
<!-- /id:propsTable.cache.desciption -->
</tr>
<!-- /id:propsTable.cache -->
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
const result = inspectDocLinks(files, docsRoot, availableFiles, onlyFiles, vaultRoot, cache);
// result: DocumentationLinkAudit
```
<!-- /id:example -->
<!-- odm:example-hash:9be35744563105cd7b06b155e35857282cfd58ecb5bd6c0dbdfe3e8918c3a5f0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `contents.set`, `path.resolve`, `linkFiles.set`, `cache.get`, `cache.retain`, `linkFiles.keys`, `inspectIndexedLinks`, `audit.next`, `contents.get`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e9295a3f0d4765483b31d033453bac503945562899e9c13ae714788cd00ee042 -->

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


# inspectDocLinksStreamed
---
<!-- id:functionDescription -->
Audits local links and counts checked links for each selected file in a streamed manner.
<!-- /id:functionDescription -->
<!-- odm:description-hash:00d5e8c64e510e5b77dd58b69b096f4dd83974573102f9d66615c84b8eddef0b -->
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
<!-- id:propsTable.files -->
<tr>
<!-- id:propsTable.files.name -->
<td style="vertical-align: middle;"><code>files</code></td>
<!-- /id:propsTable.files.name -->
<!-- id:propsTable.files.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<{ path: string; hash: string; }></code></td>
<!-- /id:propsTable.files.type -->
<!-- id:propsTable.files.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.files.req -->
<!-- id:propsTable.files.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.files.default -->
<!-- id:propsTable.files.desciption -->
<td style="vertical-align: middle;">The Markdown files with their paths and content hashes.</td>
<!-- /id:propsTable.files.desciption -->
</tr>
<!-- /id:propsTable.files -->
<!-- id:propsTable.docsRoot -->
<tr>
<!-- id:propsTable.docsRoot.name -->
<td style="vertical-align: middle;"><code>docsRoot</code></td>
<!-- /id:propsTable.docsRoot.name -->
<!-- id:propsTable.docsRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.docsRoot.type -->
<!-- id:propsTable.docsRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docsRoot.req -->
<!-- id:propsTable.docsRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docsRoot.default -->
<!-- id:propsTable.docsRoot.desciption -->
<td style="vertical-align: middle;">The root used to resolve documentation paths.</td>
<!-- /id:propsTable.docsRoot.desciption -->
</tr>
<!-- /id:propsTable.docsRoot -->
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
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.vaultRoot.req -->
<!-- id:propsTable.vaultRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.vaultRoot.default -->
<!-- id:propsTable.vaultRoot.desciption -->
<td style="vertical-align: middle;">The vault root used to resolve vault-relative links.</td>
<!-- /id:propsTable.vaultRoot.desciption -->
</tr>
<!-- /id:propsTable.vaultRoot -->
<!-- id:propsTable.readContent -->
<tr>
<!-- id:propsTable.readContent.name -->
<td style="vertical-align: middle;"><code>readContent</code></td>
<!-- /id:propsTable.readContent.name -->
<!-- id:propsTable.readContent.type -->
<td style="vertical-align: middle; text-align: center;"><code>(filePath: string, hash: string) => Promise<string></code></td>
<!-- /id:propsTable.readContent.type -->
<!-- id:propsTable.readContent.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.readContent.req -->
<!-- id:propsTable.readContent.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.readContent.default -->
<!-- id:propsTable.readContent.desciption -->
<td style="vertical-align: middle;">A function to read the content of a file given its path and hash.</td>
<!-- /id:propsTable.readContent.desciption -->
</tr>
<!-- /id:propsTable.readContent -->
<!-- id:propsTable.cache -->
<tr>
<!-- id:propsTable.cache.name -->
<td style="vertical-align: middle;"><code>cache</code></td>
<!-- /id:propsTable.cache.name -->
<!-- id:propsTable.cache.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocLinkCache</code></td>
<!-- /id:propsTable.cache.type -->
<!-- id:propsTable.cache.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.cache.req -->
<!-- id:propsTable.cache.default -->
<td style="vertical-align: middle; text-align: center;"><code>new DocLinkCache()</code></td>
<!-- /id:propsTable.cache.default -->
<!-- id:propsTable.cache.desciption -->
<td style="vertical-align: middle;">The cache for parsed links, aliases, and targets.</td>
<!-- /id:propsTable.cache.desciption -->
</tr>
<!-- /id:propsTable.cache -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;DocumentationLinkAudit&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The broken links and per-file check counts.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:22fbfdcd542cb45db683f1288c72211b8c643785953bf629febffe5e3f3a3069 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await inspectDocLinksStreamed(files, docsRoot, availableFiles, onlyFiles, vaultRoot, readContent, cache);
// result: DocumentationLinkAudit
```
<!-- /id:example -->
<!-- odm:example-hash:5b2bd1eac39bcacdc6e09a517cf07ca704f3642141d44b070c30d766085e1ada -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `linkFiles.set`, `cache.getByHash`, `cache.retain`, `linkFiles.keys`, `onlyFiles.map`, `selectedFiles.has`, `needsLinkContent`, `pending.push`, `readPending`, `inspectIndexedLinks`, `audit.next`, `linkFiles.get`, `readContent`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b3c386adfa60c30ec4e479fdc5390ad6b2d2815601c8a75fafb5181428a02eae -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `./vaultReads`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5a91c4450735508d712868a19edd5a551f412d2af90057d21a59618cbab50cfc -->



---
<br>
<br>


# calcDocHealthScore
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
<!-- id:propsTable.pairedDoc -->
<tr>
<!-- id:propsTable.pairedDoc.name -->
<td style="vertical-align: middle;"><code>pairedDoc</code></td>
<!-- /id:propsTable.pairedDoc.name -->
<!-- id:propsTable.pairedDoc.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.pairedDoc.type -->
<!-- id:propsTable.pairedDoc.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.pairedDoc.req -->
<!-- id:propsTable.pairedDoc.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.pairedDoc.default -->
<!-- id:propsTable.pairedDoc.desciption -->
<td style="vertical-align: middle;">Whether the source has a paired document.</td>
<!-- /id:propsTable.pairedDoc.desciption -->
</tr>
<!-- /id:propsTable.pairedDoc -->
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
const result = calcDocHealthScore(pairedDoc, checks);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:b61edb2a66365e2cd0d8b64c42ce50609921011c721db2a95bdaafdb4ddbaaaf -->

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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# DocLinkIndexCache.clear
---
<!-- id:functionDescription -->
Clears the current cached index and vault.
<!-- /id:functionDescription -->
<!-- odm:description-hash:44d209a22d8922099160a9b0f916dea682746147243e6a34266d7239e821d2a5 -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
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
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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


# DocLinkIndexCache.inspect
---
<!-- id:functionDescription -->
Inspects a single Markdown document for broken links and updates the link cache accordingly.
<!-- /id:functionDescription -->
<!-- odm:description-hash:791baf22e05cd8a519319bca1d7af7d40fffaa614e4d08d5b07c31c531c1cfa2 -->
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
<!-- id:propsTable.entries -->
<tr>
<!-- id:propsTable.entries.name -->
<td style="vertical-align: middle;"><code>entries</code></td>
<!-- /id:propsTable.entries.name -->
<!-- id:propsTable.entries.type -->
<td style="vertical-align: middle; text-align: center;"><code>readonly { path: string; hash: string }[]</code></td>
<!-- /id:propsTable.entries.type -->
<!-- id:propsTable.entries.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.entries.req -->
<!-- id:propsTable.entries.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.entries.default -->
<!-- id:propsTable.entries.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.entries.desciption -->
</tr>
<!-- /id:propsTable.entries -->
<!-- id:propsTable.entrySequence -->
<tr>
<!-- id:propsTable.entrySequence.name -->
<td style="vertical-align: middle;"><code>entrySequence</code></td>
<!-- /id:propsTable.entrySequence.name -->
<!-- id:propsTable.entrySequence.type -->
<td style="vertical-align: middle; text-align: center;"><code>Iterable<{ path: string; hash: string }></code></td>
<!-- /id:propsTable.entrySequence.type -->
<!-- id:propsTable.entrySequence.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.entrySequence.req -->
<!-- id:propsTable.entrySequence.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.entrySequence.default -->
<!-- id:propsTable.entrySequence.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.entrySequence.desciption -->
</tr>
<!-- /id:propsTable.entrySequence -->
<!-- id:propsTable.paths -->
<tr>
<!-- id:propsTable.paths.name -->
<td style="vertical-align: middle;"><code>paths</code></td>
<!-- /id:propsTable.paths.name -->
<!-- id:propsTable.paths.type -->
<td style="vertical-align: middle; text-align: center;"><code>readonly string[]</code></td>
<!-- /id:propsTable.paths.type -->
<!-- id:propsTable.paths.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.paths.req -->
<!-- id:propsTable.paths.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.paths.default -->
<!-- id:propsTable.paths.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.paths.desciption -->
</tr>
<!-- /id:propsTable.paths -->
<!-- id:propsTable.docPath -->
<tr>
<!-- id:propsTable.docPath.name -->
<td style="vertical-align: middle;"><code>docPath</code></td>
<!-- /id:propsTable.docPath.name -->
<!-- id:propsTable.docPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.docPath.type -->
<!-- id:propsTable.docPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docPath.req -->
<!-- id:propsTable.docPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docPath.default -->
<!-- id:propsTable.docPath.desciption -->
<td style="vertical-align: middle;">The path of the document to inspect.</td>
<!-- /id:propsTable.docPath.desciption -->
</tr>
<!-- /id:propsTable.docPath -->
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
<td style="vertical-align: middle;">The content of the document.</td>
<!-- /id:propsTable.content.desciption -->
</tr>
<!-- /id:propsTable.content -->
<!-- id:propsTable.contentHash -->
<tr>
<!-- id:propsTable.contentHash.name -->
<td style="vertical-align: middle;"><code>contentHash</code></td>
<!-- /id:propsTable.contentHash.name -->
<!-- id:propsTable.contentHash.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.contentHash.type -->
<!-- id:propsTable.contentHash.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.contentHash.req -->
<!-- id:propsTable.contentHash.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.contentHash.default -->
<!-- id:propsTable.contentHash.desciption -->
<td style="vertical-align: middle;">The hash of the document content.</td>
<!-- /id:propsTable.contentHash.desciption -->
</tr>
<!-- /id:propsTable.contentHash -->
<!-- id:propsTable.docsRoot -->
<tr>
<!-- id:propsTable.docsRoot.name -->
<td style="vertical-align: middle;"><code>docsRoot</code></td>
<!-- /id:propsTable.docsRoot.name -->
<!-- id:propsTable.docsRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.docsRoot.type -->
<!-- id:propsTable.docsRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.docsRoot.req -->
<!-- id:propsTable.docsRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.docsRoot.default -->
<!-- id:propsTable.docsRoot.desciption -->
<td style="vertical-align: middle;">The root used to resolve documentation paths.</td>
<!-- /id:propsTable.docsRoot.desciption -->
</tr>
<!-- /id:propsTable.docsRoot -->
<!-- id:propsTable.vaultRoot -->
<tr>
<!-- id:propsTable.vaultRoot.name -->
<td style="vertical-align: middle;"><code>vaultRoot</code></td>
<!-- /id:propsTable.vaultRoot.name -->
<!-- id:propsTable.vaultRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.vaultRoot.type -->
<!-- id:propsTable.vaultRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.vaultRoot.req -->
<!-- id:propsTable.vaultRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.vaultRoot.default -->
<!-- id:propsTable.vaultRoot.desciption -->
<td style="vertical-align: middle;">The vault root used to resolve vault-relative links.</td>
<!-- /id:propsTable.vaultRoot.desciption -->
</tr>
<!-- /id:propsTable.vaultRoot -->
<!-- id:propsTable.readContent -->
<tr>
<!-- id:propsTable.readContent.name -->
<td style="vertical-align: middle;"><code>readContent</code></td>
<!-- /id:propsTable.readContent.name -->
<!-- id:propsTable.readContent.type -->
<td style="vertical-align: middle; text-align: center;"><code>(filePath: string, hash: string) => Promise<string></code></td>
<!-- /id:propsTable.readContent.type -->
<!-- id:propsTable.readContent.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.readContent.req -->
<!-- id:propsTable.readContent.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.readContent.default -->
<!-- id:propsTable.readContent.desciption -->
<td style="vertical-align: middle;">A function to read the content of a file given its path and hash.</td>
<!-- /id:propsTable.readContent.desciption -->
</tr>
<!-- /id:propsTable.readContent -->
<!-- id:propsTable.cache -->
<tr>
<!-- id:propsTable.cache.name -->
<td style="vertical-align: middle;"><code>cache</code></td>
<!-- /id:propsTable.cache.name -->
<!-- id:propsTable.cache.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocLinkCache</code></td>
<!-- /id:propsTable.cache.type -->
<!-- id:propsTable.cache.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.cache.req -->
<!-- id:propsTable.cache.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.cache.default -->
<!-- id:propsTable.cache.desciption -->
<td style="vertical-align: middle;">The cache for parsed links, aliases, and targets.</td>
<!-- /id:propsTable.cache.desciption -->
</tr>
<!-- /id:propsTable.cache -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;DocumentationLinkAudit&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The audit result for the inspected document.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5070bba82e8542a8366ad4e4a1c6378d2664f2b207758c0d2abe46b8bfb2fff6 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = await instance.inspect(vault, docPath, content, contentHash, docsRoot, vaultRoot, readContent, cache);
// result: DocumentationLinkAudit
```
<!-- /id:example -->
<!-- odm:example-hash:f032b04884dca65228e51946a5047bfeff6ba6045cf807dfab61c42054de28a1 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `path.resolve`, `this.createIndex`, `index.catch`, `cache.getByHash`, `populateSelectedLinks`, `index.files.has`, `cache.forget`, `file.links?.some`, `index.pathsByLocation.get(selected.toLowerCase())?.includes`, `index.pathsByLocation.get`, `selected.toLowerCase`, `inspectResolvedLinks`, `docName`, `audit.next`, `index.files.get`, `readContent`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b15790a1ff4daed6957d3b9061452c0509baeb940ef6cbb23014a29ddf7a4311 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTU5N2MyMzA4NDRhNTQ2NjI5OWQ0NDI3ZmUzOGU5YzBjYTBmYTM0ZjI0NjlkODc2Y2M2ZjQ1MGIxYzc5YWNmMSIsInNlbGVjdGVkIjoiYTU5N2MyMzA4NDRhNTQ2NjI5OWQ0NDI3ZmUzOGU5YzBjYTBmYTM0ZjI0NjlkODc2Y2M2ZjQ1MGIxYzc5YWNmMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYTUyMDBhM2YxZTI0YTRkZmZlYzMwMDY4M2E5OGVjNWZkMTI1YWQxMTk1NzZlZDM3Y2M4NDk0YTIzOTM5Y2E5NiIsInNlbGVjdGVkIjoiYTUyMDBhM2YxZTI0YTRkZmZlYzMwMDY4M2E5OGVjNWZkMTI1YWQxMTk1NzZlZDM3Y2M4NDk0YTIzOTM5Y2E5NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2ZGI3ZGM5NDIyM2Q2MTNlYWQ5M2U3NWJhYTY3YzhlNjZkYjc3N2IzNmNmNjkwNjNiMWE0NDZiNGFiODg1OGNlIiwic2VsZWN0ZWQiOiI2ZGI3ZGM5NDIyM2Q2MTNlYWQ5M2U3NWJhYTY3YzhlNjZkYjc3N2IzNmNmNjkwNjNiMWE0NDZiNGFiODg1OGNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMjkyODRhYzQ0NzFmYzQwNmM5NmJiMGZmMDczYWJmYjRmNzAzNjExNDZhMjkxYmFkZDkzNDIyNThiYzA1YjQ5MSIsInNlbGVjdGVkIjoiMjkyODRhYzQ0NzFmYzQwNmM5NmJiMGZmMDczYWJmYjRmNzAzNjExNDZhMjkxYmFkZDkzNDIyNThiYzA1YjQ5MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijg3MGUyZGEzMmQxY2ZjMTQ1NWU0YjI4NmQwNDE1ZDFmMDc0ODQ5Y2YxYTQ5OWQ3ZWJiMjA0MTFhZTAxMGYwM2MiLCJzZWxlY3RlZCI6Ijg3MGUyZGEzMmQxY2ZjMTQ1NWU0YjI4NmQwNDE1ZDFmMDc0ODQ5Y2YxYTQ5OWQ3ZWJiMjA0MTFhZTAxMGYwM2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2Y2MxMDU0N2E1MWQ1NWFiOGEzMTc0ODQwNjMzMzdlM2I3ODJlMTMyMjE1NWE1ZmYzMTgyYzIzMzdmYmQwOWUxIiwic2VsZWN0ZWQiOiI2Y2MxMDU0N2E1MWQ1NWFiOGEzMTc0ODQwNjMzMzdlM2I3ODJlMTMyMjE1NWE1ZmYzMTgyYzIzMzdmYmQwOWUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE4Nzk1ZTA5OGQ3OTFjNDk5ZDg0NzgzYmUyYWJiOGZmYjQ2ZGMzYmExOTVlNjU0Y2Q4ZGU1N2UxNGJlMDRkNDAiLCJzZWxlY3RlZCI6IjE4Nzk1ZTA5OGQ3OTFjNDk5ZDg0NzgzYmUyYWJiOGZmYjQ2ZGMzYmExOTVlNjU0Y2Q4ZGU1N2UxNGJlMDRkNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzdW1tYXJpemVQcm9qZWN0SGVhbHRoXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3VtbWFyaXplUHJvamVjdEhlYWx0aFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsInNlbGVjdGVkIjoiZmQzYjkyNTRmNmIxOTBkYmI2ZWQ4ZTk5NzlhOWEzZjI5MGRmNzhhZGVkNzRmYWY1ZmM0MDg5NzkyYjU1NTJiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN1bW1hcml6ZVByb2plY3RIZWFsdGhcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTllNjgxNzQxNTZlOTI1YTljOWI0NTg0OTM0OGQwM2QxZWNkZWY4ZTFmYTRiZjA2ZjEzMTkyNThkMWEyZWE1YSIsInNlbGVjdGVkIjoiZTllNjgxNzQxNTZlOTI1YTljOWI0NTg0OTM0OGQwM2QxZWNkZWY4ZTFmYTRiZjA2ZjEzMTkyNThkMWEyZWE1YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIxN2YwZGNjYjEyNmIwOGM2ZjA0NzdhYWEzZTBhOGU1MDE3YmEzOWJmNTZkZDVjNzhlZGExMzNlNjU2NGRkNDZhIiwic2VsZWN0ZWQiOiIxN2YwZGNjYjEyNmIwOGM2ZjA0NzdhYWEzZTBhOGU1MDE3YmEzOWJmNTZkZDVjNzhlZGExMzNlNjU2NGRkNDZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYjliNTA1MTBiODA5ODNkMjU1MjM3M2IxYjFmOWYyYmVhOTFlNTBmZjQ1Yjk5OGRjYzlhYmFlNTYyMWNhMiIsInNlbGVjdGVkIjoiOTdmYjliNTA1MTBiODA5ODNkMjU1MjM3M2IxYjFmOWYyYmVhOTFlNTBmZjQ1Yjk5OGRjYzlhYmFlNTYyMWNhMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNTU4NzBiMzZiM2U3NjNjNWVlMTJlY2I0MDYwZDQ0ZTkzZjljYjM2ZjUwYTVkNzBiZTcyOThhNGFjOWY3ZDVlIiwic2VsZWN0ZWQiOiIwNTU4NzBiMzZiM2U3NjNjNWVlMTJlY2I0MDYwZDQ0ZTkzZjljYjM2ZjUwYTVkNzBiZTcyOThhNGFjOWY3ZDVlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjIyZmJmZGNkNTQyY2I0NWRiNjgzZjEyODhjNzIyMTFiOGM2NDM3ODU5NTNiZjYyOWZlYmZmZTVlM2YzYTMwNjkiLCJzZWxlY3RlZCI6IjIyZmJmZGNkNTQyY2I0NWRiNjgzZjEyODhjNzIyMTFiOGM2NDM3ODU5NTNiZjYyOWZlYmZmZTVlM2YzYTMwNjkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOWJlMzU3NDQ1NjMxMDVjZDdiMDZiMTU1ZTM1ODU3MjgyY2ZkNThlY2I1YmQ2YzBkYmRmZTNlODkxOGMzYTVmMCIsInNlbGVjdGVkIjoiOWJlMzU3NDQ1NjMxMDVjZDdiMDZiMTU1ZTM1ODU3MjgyY2ZkNThlY2I1YmQ2YzBkYmRmZTNlODkxOGMzYTVmMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTkyOTVhM2YwZDQ3NjU0ODNiMzFkMDMzNDUzYmFjNTAzOTQ1NTYyODk5ZTljMTNhZTcxNDc4OGNkMDBlZTA0MiIsInNlbGVjdGVkIjoiZTkyOTVhM2YwZDQ3NjU0ODNiMzFkMDMzNDUzYmFjNTAzOTQ1NTYyODk5ZTljMTNhZTcxNDc4OGNkMDBlZTA0MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImExODM3YWQyNGI3MmQ3MTgyMGIxNjJlNzhlYTc4M2VmOTBlMjQyYjE2ZjI1MTVkNmI3NTg3OTA2OGI1Y2NhMWQiLCJzZWxlY3RlZCI6ImExODM3YWQyNGI3MmQ3MTgyMGIxNjJlNzhlYTc4M2VmOTBlMjQyYjE2ZjI1MTVkNmI3NTg3OTA2OGI1Y2NhMWQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJlNDc0MTliZDc1NGJhYzM5ODJlMTc4YTQyMDExMGVmMDRiY2I2MjE1Yjk1NTdhODgxODE3NDhmMTk1ZDRjNGRiIiwic2VsZWN0ZWQiOiJlNDc0MTliZDc1NGJhYzM5ODJlMTc4YTQyMDExMGVmMDRiY2I2MjE1Yjk1NTdhODgxODE3NDhmMTk1ZDRjNGRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMDBkNWU4YzY0ZTUxMGU1Yjc3ZGQ1OGI2OWIwOTZmNGRkODM5NzQ1NzMxMDJmOWQ2NjYxNWM4NGI4ZWRkZWYwYiIsInNlbGVjdGVkIjoiMDBkNWU4YzY0ZTUxMGU1Yjc3ZGQ1OGI2OWIwOTZmNGRkODM5NzQ1NzMxMDJmOWQ2NjYxNWM4NGI4ZWRkZWYwYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1N0cmVhbWVkXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1N0cmVhbWVkXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiZDZjNGUyZjQ1YmFmMzZmNTc0NDIxNTMyOTFmMTBiYzNiZWExZGYxOTkyMjczNjE2MGE5MTdjNTZkZTcyMDQzNiIsInNlbGVjdGVkIjoiZDZjNGUyZjQ1YmFmMzZmNTc0NDIxNTMyOTFmMTBiYzNiZWExZGYxOTkyMjczNjE2MGE5MTdjNTZkZTcyMDQzNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1N0cmVhbWVkXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZjA2YzIzMGVmNGM4YzkxZTU2OTJkMDc1NDVkMjg2MGJjODFhZmRhNzM5NjBiMjFiMTA5OTcwYzU4MTRkODllMSIsInNlbGVjdGVkIjoiZjA2YzIzMGVmNGM4YzkxZTU2OTJkMDc1NDVkMjg2MGJjODFhZmRhNzM5NjBiMjFiMTA5OTcwYzU4MTRkODllMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1N0cmVhbWVkXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjJmYmZkY2Q1NDJjYjQ1ZGI2ODNmMTI4OGM3MjIxMWI4YzY0Mzc4NTk1M2JmNjI5ZmViZmZlNWUzZjNhMzA2OSIsInNlbGVjdGVkIjoiMjJmYmZkY2Q1NDJjYjQ1ZGI2ODNmMTI4OGM3MjIxMWI4YzY0Mzc4NTk1M2JmNjI5ZmViZmZlNWUzZjNhMzA2OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1N0cmVhbWVkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNWIyYmQxZWFjMzliY2FjZGM2ZTA5YTUxN2NmMDdjYTcwNGYzNjQyMTQxZDQ0YjA3MGMzMGQ3NjYwODVlMWFkYSIsInNlbGVjdGVkIjoiNWIyYmQxZWFjMzliY2FjZGM2ZTA5YTUxN2NmMDdjYTcwNGYzNjQyMTQxZDQ0YjA3MGMzMGQ3NjYwODVlMWFkYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluc3BlY3REb2NMaW5rc1N0cmVhbWVkXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImIzYzM4NmFkZmE2MGMzMGVjNGU0NzlmZGM1MzkwYWQ2YjJkMjgxNTYwMWM4YTc1ZmFmYjUxODE0MjhhMDJlYWUiLCJzZWxlY3RlZCI6ImIzYzM4NmFkZmE2MGMzMGVjNGU0NzlmZGM1MzkwYWQ2YjJkMjgxNTYwMWM4YTc1ZmFmYjUxODE0MjhhMDJlYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NTdHJlYW1lZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NTdHJlYW1lZFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NTdHJlYW1lZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5zcGVjdERvY0xpbmtzU3RyZWFtZWRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjVhOTFjNDQ1MDczNTUwOGQ3MTI4NjhhMTllZGQ1YTU1MWY0MTJkMmFmOTAwNTdkMjFhNTk2MThjYmFiNTBjZmMiLCJzZWxlY3RlZCI6IjVhOTFjNDQ1MDczNTUwOGQ3MTI4NjhhMTllZGQ1YTU1MWY0MTJkMmFmOTAwNTdkMjFhNTk2MThjYmFiNTBjZmMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbnNwZWN0RG9jTGlua3NTdHJlYW1lZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjRG9jSGVhbHRoU2NvcmVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5ZWE5OTBiYTE5Y2Q3ZWVlNTAyZTdiZTA1ZTQ3MDI4ZDQ2NGNmOTg2MjFkMGZmZDdiYTEyMWI4ZmI1NDY3YmEzIiwic2VsZWN0ZWQiOiI5ZWE5OTBiYTE5Y2Q3ZWVlNTAyZTdiZTA1ZTQ3MDI4ZDQ2NGNmOTg2MjFkMGZmZDdiYTEyMWI4ZmI1NDY3YmEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY0RvY0hlYWx0aFNjb3JlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZlMGY0ODA0OTY0M2QwOTdlYzUzMGI4YWJhZjE3YzJkYmY1MWIyZWNjNzRiZjA1ZTJiOWU1YmI3ZTdhYjI0ZGYiLCJzZWxlY3RlZCI6ImZlMGY0ODA0OTY0M2QwOTdlYzUzMGI4YWJhZjE3YzJkYmY1MWIyZWNjNzRiZjA1ZTJiOWU1YmI3ZTdhYjI0ZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjRG9jSGVhbHRoU2NvcmVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjRG9jSGVhbHRoU2NvcmVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4MTNhMjFlZjg4NGM0MDgzYzA1NTM5ZjkzZWRiOTg3YWYwYjQ4ZGFkMjU2MGYyMmVkNjNhZjc3NWZkY2ZjOTI4Iiwic2VsZWN0ZWQiOiI4MTNhMjFlZjg4NGM0MDgzYzA1NTM5ZjkzZWRiOTg3YWYwYjQ4ZGFkMjU2MGYyMmVkNjNhZjc3NWZkY2ZjOTI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY0RvY0hlYWx0aFNjb3JlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY0RvY0hlYWx0aFNjb3JlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjlmM2U5MjJkMTY3NDcyNDkzZjIzODMxMGE4ZmYwZDFhZjhiYmJkODRmMzBiYWU1Nzk4YWYzZjU4Y2NhNzBjYTMiLCJzZWxlY3RlZCI6IjlmM2U5MjJkMTY3NDcyNDkzZjIzODMxMGE4ZmYwZDFhZjhiYmJkODRmMzBiYWU1Nzk4YWYzZjU4Y2NhNzBjYTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjRG9jSGVhbHRoU2NvcmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjRG9jSGVhbHRoU2NvcmVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWU0NmIwOWE3MTBjZmI1MTRlZjBlZjQ1N2I3NGZmMzc5MGU3NjEwZmM4MGNmYWIyODE1MjIwMDUzYTgxMzU4MiIsInNlbGVjdGVkIjoiYWU0NmIwOWE3MTBjZmI1MTRlZjBlZjQ1N2I3NGZmMzc5MGU3NjEwZmM4MGNmYWIyODE1MjIwMDUzYTgxMzU4MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiNjFlZGIyYTY2MzY1ZTJjZDBkOGI2NGM0MmNlNTA2MDk5MjEwMTFjNzIxZGIyYTk1YmRhYWZkYjRkZGJhYWFmIiwic2VsZWN0ZWQiOiJiNjFlZGIyYTY2MzY1ZTJjZDBkOGI2NGM0MmNlNTA2MDk5MjEwMTFjNzIxZGIyYTk1YmRhYWZkYjRkZGJhYWFmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY0RvY0hlYWx0aFNjb3JlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY0RvY0hlYWx0aFNjb3JlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5MjhiZWJmYzE4YzBkOWZhNmI2NmExMDg2MzU5ODZmMDE1NTc1MDg5M2M3YjhlMTFjNGJlMGNhZGYzMGY5NTE2Iiwic2VsZWN0ZWQiOiI5MjhiZWJmYzE4YzBkOWZhNmI2NmExMDg2MzU5ODZmMDE1NTc1MDg5M2M3YjhlMTFjNGJlMGNhZGYzMGY5NTE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2FsY0RvY0hlYWx0aFNjb3JlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjYWxjRG9jSGVhbHRoU2NvcmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNhbGNEb2NIZWFsdGhTY29yZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5jbGVhclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImUxM2Q4OTQxNjUxZWIyOTc0NTk4NGU4ZTlhNzUyYzNjZDIxYTcwYjMwNGEyYzUwYzFjMTQxNDE3ZTNkNDVjOTUiLCJzZWxlY3RlZCI6ImUxM2Q4OTQxNjUxZWIyOTc0NTk4NGU4ZTlhNzUyYzNjZDIxYTcwYjMwNGEyYzUwYzFjMTQxNDE3ZTNkNDVjOTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0NGQyMDlhMjJkODkyMjA5OTE2MGE5YjBmOTE2ZGVhNjgyNzQ2MTQ3MjQzZTZhMzQyNjZkNzIzOWU4MjFkMmE1Iiwic2VsZWN0ZWQiOiI0NGQyMDlhMjJkODkyMjA5OTE2MGE5YjBmOTE2ZGVhNjgyNzQ2MTQ3MjQzZTZhMzQyNjZkNzIzOWU4MjFkMmE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5jbGVhclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuY2xlYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5jbGVhclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5Iiwic2VsZWN0ZWQiOiI2MzdkOTEzNmE5NzdiN2M5NDFhZjkwOTc3MjZjM2VkZGQ5ZDA0YTdkMTE2M2EzOWZiNTljNjVhYjFiMjZjODU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuY2xlYXJcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmNsZWFyXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTE4MzdhZDI0YjcyZDcxODIwYjE2MmU3OGVhNzgzZWY5MGUyNDJiMTZmMjUxNWQ2Yjc1ODc5MDY4YjVjY2ExZCIsInNlbGVjdGVkIjoiYTE4MzdhZDI0YjcyZDcxODIwYjE2MmU3OGVhNzgzZWY5MGUyNDJiMTZmMjUxNWQ2Yjc1ODc5MDY4YjVjY2ExZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmluc3BlY3RcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzODcwOWFlOGQzODMxNTAwYzlmNzJhYTJmMDA0NDhhMjAwYTIxOWZlYjg2NWMzZDRmMWUwMWJiYjk0MTAyYmVhIiwic2VsZWN0ZWQiOiIzODcwOWFlOGQzODMxNTAwYzlmNzJhYTJmMDA0NDhhMjAwYTIxOWZlYjg2NWMzZDRmMWUwMWJiYjk0MTAyYmVhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3OTFiYWYyMmUwNWNkOGE1MTkzMTliY2ExZDdhZjdkNDBmZmZhYTYxNGU0ZDA4ZDViMDdjMzFjNTMxYzFjZmEyIiwic2VsZWN0ZWQiOiI3OTFiYWYyMmUwNWNkOGE1MTkzMTliY2ExZDdhZjdkNDBmZmZhYTYxNGU0ZDA4ZDViMDdjMzFjNTMxYzFjZmEyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmluc3BlY3RcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmluc3BlY3RcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5pbnNwZWN0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImI5ZDc2MTI1MTdjNWYxYjY3NWRhYjQyOTNjMWQ3N2EyNjJjNDAxNjA5M2Q2Nzk5N2YyY2ZiMGI3N2VmYTZkZTMiLCJzZWxlY3RlZCI6ImI5ZDc2MTI1MTdjNWYxYjY3NWRhYjQyOTNjMWQ3N2EyNjJjNDAxNjA5M2Q2Nzk5N2YyY2ZiMGI3N2VmYTZkZTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5pbnNwZWN0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJmMDZjMjMwZWY0YzhjOTFlNTY5MmQwNzU0NWQyODYwYmM4MWFmZGE3Mzk2MGIyMWIxMDk5NzBjNTgxNGQ4OWUxIiwic2VsZWN0ZWQiOiJmMDZjMjMwZWY0YzhjOTFlNTY5MmQwNzU0NWQyODYwYmM4MWFmZGE3Mzk2MGIyMWIxMDk5NzBjNTgxNGQ4OWUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmluc3BlY3RcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTA3MGJiYTgyZTg1NDJhODM2NmFkNGU0YTFjNjM3OGQyNjY0ZjJiMjA3NzU4YzBkMmFiZTQ2YjhiZmIyZmZmNiIsInNlbGVjdGVkIjoiNTA3MGJiYTgyZTg1NDJhODM2NmFkNGU0YTFjNjM3OGQyNjY0ZjJiMjA3NzU4YzBkMmFiZTQ2YjhiZmIyZmZmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmluc3BlY3RcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5pbnNwZWN0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImYwMzJiMDQ4ODRkY2E2NTIyOGU1MTk0NmE1MDQ3YmZlZmY2YmE2MDQ1Y2Y4MDdkZmFiNjFjNDIwNTRkZTI4YTEiLCJzZWxlY3RlZCI6ImYwMzJiMDQ4ODRkY2E2NTIyOGU1MTk0NmE1MDQ3YmZlZmY2YmE2MDQ1Y2Y4MDdkZmFiNjFjNDIwNTRkZTI4YTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5pbnNwZWN0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYjE1NzkwYTFmZjRkYWVkNjk1N2QzYjkwNjE0NTJjMDUwOWJhZWI5NDBlZjZjYmIyMzAxNGEyOWRkZjdhNDMxMSIsInNlbGVjdGVkIjoiYjE1NzkwYTFmZjRkYWVkNjk1N2QzYjkwNjE0NTJjMDUwOWJhZWI5NDBlZjZjYmIyMzAxNGEyOWRkZjdhNDMxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0xpbmtJbmRleENhY2hlLmluc3BlY3RcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5pbnNwZWN0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NMaW5rSW5kZXhDYWNoZS5pbnNwZWN0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJhMTgzN2FkMjRiNzJkNzE4MjBiMTYyZTc4ZWE3ODNlZjkwZTI0MmIxNmYyNTE1ZDZiNzU4NzkwNjhiNWNjYTFkIiwic2VsZWN0ZWQiOiJhMTgzN2FkMjRiNzJkNzE4MjBiMTYyZTc4ZWE3ODNlZjkwZTI0MmIxNmYyNTE1ZDZiNzU4NzkwNjhiNWNjYTFkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jTGlua0luZGV4Q2FjaGUuaW5zcGVjdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
