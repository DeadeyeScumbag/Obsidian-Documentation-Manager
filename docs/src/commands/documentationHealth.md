---
fileName: "[documentationHealth.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/documentationHealth.ts)"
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
# auditDoc
---
<!-- id:functionDescription -->
Audits the documentation for all source files and their paired markdown documentation.
This will check for missing or incomplete JSDoc comments and broken internal links.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5182d0aea957853fb39d84be7b580e2a91115d4a1085fd04882d7a17520c4247 -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
await auditDoc();
```
<!-- /id:example -->
<!-- odm:example-hash:a11aba164a56444a26d73ed6c92b2d59188185ae41d0579b1ddfe568653af828 -->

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


# ProjectHealthCache.needsReconciliation
---
<!-- id:functionDescription -->
Determines whether the project health cache needs to be reconciled based on the given time and interval.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ca4bf8f79ff8c9992a85cbf9ba85371ee604ede72e4a0ac94bef002099a52c88 -->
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
<!-- id:propsTable.now -->
<tr>
<!-- id:propsTable.now.name -->
<td style="vertical-align: middle;"><code>now</code></td>
<!-- /id:propsTable.now.name -->
<!-- id:propsTable.now.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.now.type -->
<!-- id:propsTable.now.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.now.req -->
<!-- id:propsTable.now.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.now.default -->
<!-- id:propsTable.now.desciption -->
<td style="vertical-align: middle;">The current timestamp in milliseconds.</td>
<!-- /id:propsTable.now.desciption -->
</tr>
<!-- /id:propsTable.now -->
<!-- id:propsTable.intervalMs -->
<tr>
<!-- id:propsTable.intervalMs.name -->
<td style="vertical-align: middle;"><code>intervalMs</code></td>
<!-- /id:propsTable.intervalMs.name -->
<!-- id:propsTable.intervalMs.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.intervalMs.type -->
<!-- id:propsTable.intervalMs.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.intervalMs.req -->
<!-- id:propsTable.intervalMs.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.intervalMs.default -->
<!-- id:propsTable.intervalMs.desciption -->
<td style="vertical-align: middle;">The interval in milliseconds to determine if reconciliation is needed.</td>
<!-- /id:propsTable.intervalMs.desciption -->
</tr>
<!-- /id:propsTable.intervalMs -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
`true` if the cache needs to be reconciled, `false` otherwise.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:5a31afd81f225c7260734971e76c78d281d310a3d5bf4c68cf2f12b1d9c6bc2e -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.needsReconciliation(now, intervalMs);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:e21e7a71fe5ddae7a8f783c51b5da7f9c7d6ebf984962be200279e4cba2212e4 -->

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
Needs review. Observed imports: `../fileSync/paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:f91b9ea970b2b16c90b8018614c94303e75cf9dca59591ba18263f929a9ccd6f -->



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
Needs review. Observed calls: `this.vault.invalidate`, `this.reset`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bb324ef0d19f610833d66d1fd6b372688026ea771450b89c139898f68bad3bdf -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
vscode
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c600edf6ce0739a94a591d68b4a42d84b76a117e0395a1bb88c36aa5ae9024d7 -->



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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.invalidateSource(target);
```
<!-- /id:example -->
<!-- odm:example-hash:abf21dd3e6a465a08fcea78aa861462bed95bc7a8f524998a0cec7a23e00e9a3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.sourceInventory.invalidate`, `this.sources.get`, `this.sources.set`, `this.sources.keys`, `isInsideRoot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9fe16cdfce88bacf0b448d6e159db9fc0c6ee298dea1021c58d06de26684451f -->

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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.invalidateLinks(target);
```
<!-- /id:example -->
<!-- odm:example-hash:e6cfd343cf8508da6b8859a7e850da3df9e5f14343162ae755d37303e2343acd -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.vault.invalidate`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a954bd2cd4fd71c8fff2c0d4d5fb0aaf773288704a3cb1cf2e31f09d4c2e0643 -->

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
// Replace `instance` with an existing class instance.
const result = await instance.audit(signal);
// result: ProjectHealthReport
```
<!-- /id:example -->
<!-- odm:example-hash:8c753f7de28c192af8e8bc37e64ebbb427e2ffc5d3aa0e5d83cf20cd7c79025d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `path.resolve`, `config.srcRoots.map`, `JSON.stringify`, `this.vault.invalidate`, `this.reset`, `this.storage?.get`, `fileStorage.load`, `isRecord`, `isProjectHealthIndex`, `console.warn`, `isProjectHealthSources`, `value.sources.some`, `this.sources.has`, `this.sources.set`, `isProjectHealthSnapshot`, `this.sources.keys`, `projectHealthBucket`, `this.bucketMembers.get`, `members.add`, `this.bucketMembers.set`, `Date.now`, `this.needsReconciliation`, `this.getCacheRefreshMs`, `this.vault.recheck`, `this.sourceInventory.load`, `this.loadIndex`, `issuesByFile.get`, `issues.push`, `issuesByFile.set`, `sourceFiles.filter`, `mapVaultFiles`, `filesToCheck.entries`, `versions.set`, `sourceFiles.entries`, `signal?.throwIfAborted`, `previousSources.next`, `this.sources.get`, `versions.has`, `reports.push`, `sources.set`, `versions.get`, `pairedMDPath`, `index.hashesByPath.get`, `linksJsonByFile.get`, `index.linkAudit.checkedByFile.get`, `linksJsonByFile.set`, `sameVersion`, `hashContent`, `fs.readFile`, `this.vault.readContent`, `auditCurrentDoc`, `changedSources.push`, `changedPaths.add`, `sourceSet.has`, `prepareProjectHealthBuckets`, `Array.from`, `this.writeQueue.then`, `write.then`, `sources.has`, `members.delete`, `this.bucketMembers.delete`, `updateProjectHealthReport`, `createProjectHealthReport`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:b381bcf4756cede834b294f3d1da86db7079f416a09961eca331ca9e1ab0383c -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJhdWRpdERvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjI1MGJiOWQxZjkzMDMzNjNiYmFkODM2YjMyOGRhNjI2YTQwZTcxMWI4MzgwNjI3YzAyNDU2NGIzY2Y1ZjhhN2UiLCJzZWxlY3RlZCI6IjI1MGJiOWQxZjkzMDMzNjNiYmFkODM2YjMyOGRhNjI2YTQwZTcxMWI4MzgwNjI3YzAyNDU2NGIzY2Y1ZjhhN2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1MTgyZDBhZWE5NTc4NTNmYjM5ZDg0YmU3YjU4MGUyYTkxMTE1ZDRhMTA4NWZkMDQ4ODJkN2ExNzUyMGM0MjQ3Iiwic2VsZWN0ZWQiOiI1MTgyZDBhZWE5NTc4NTNmYjM5ZDg0YmU3YjU4MGUyYTkxMTE1ZDRhMTA4NWZkMDQ4ODJkN2ExNzUyMGM0MjQ3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMTFhYmExNjRhNTY0NDRhMjZkNzNlZDZjOTJiMmQ1OTE4ODE4NWFlNDFkMDU3OWIxZGRmZTU2ODY1M2FmODI4Iiwic2VsZWN0ZWQiOiJhMTFhYmExNjRhNTY0NDRhMjZkNzNlZDZjOTJiMmQ1OTE4ODE4NWFlNDFkMDU3OWIxZGRmZTU2ODY1M2FmODI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYXVkaXREb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNTU2OThlNWM3Mzk4YWQ0MmQwODUyMTc5OTNhOWE0ODA0YzUzYjAwZmNhZDU3Y2IxOThkOTI4NzE2Njc2NGE0YiIsInNlbGVjdGVkIjoiNTU2OThlNWM3Mzk4YWQ0MmQwODUyMTc5OTNhOWE0ODA0YzUzYjAwZmNhZDU3Y2IxOThkOTI4NzE2Njc2NGE0YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhdWRpdERvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjE4ZjBmNjlhNjI1ZTJjZDYwZjA4ZjJkYTA5YzkzOWRhNzk5YjU0ZTgxYTAxNDhjYTQyOWUxMDQ1OGI2ZmExNCIsInNlbGVjdGVkIjoiYjE4ZjBmNjlhNjI1ZTJjZDYwZjA4ZjJkYTA5YzkzOWRhNzk5YjU0ZTgxYTAxNDhjYTQyOWUxMDQ1OGI2ZmExNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImF1ZGl0RG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmM2ZjgxNDRkNDYwYWNjMjIwMmJmZjI1MTViNjFmZDIwYzA1N2U5YjBjMDA1ZDEyNmE3YjA5ZjNkMjE2ZDZhNiIsInNlbGVjdGVkIjoiYmM2ZjgxNDRkNDYwYWNjMjIwMmJmZjI1MTViNjFmZDIwYzA1N2U5YjBjMDA1ZDEyNmE3YjA5ZjNkMjE2ZDZhNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImNhNGJmOGY3OWZmOGM5OTkyYTg1Y2JmOWJhODUzNzFlZTYwNGVkZTcyZTRhMGFjOTRiZWYwMDIwOTlhNTJjODgiLCJzZWxlY3RlZCI6ImNhNGJmOGY3OWZmOGM5OTkyYTg1Y2JmOWJhODUzNzFlZTYwNGVkZTcyZTRhMGFjOTRiZWYwMDIwOTlhNTJjODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjU4YzgyNGQzNGQwNzg5MDU2ZDQ4YmNkNjFlYzFhNjNhZGY1MjNkYzg4M2Y1NGY0MWQzYmRiNWVkYjYwNjYyZDgiLCJzZWxlY3RlZCI6IjU4YzgyNGQzNGQwNzg5MDU2ZDQ4YmNkNjFlYzFhNjNhZGY1MjNkYzg4M2Y1NGY0MWQzYmRiNWVkYjYwNjYyZDgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJzZWxlY3RlZCI6IjgxYWIxZWExNzNjMGZiM2ZhODYxYjViYTIxN2M3OTZjMjI3MzM0MzYwMGJkNGFhY2EyYjg4MjUzM2RiN2EzNjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjVhMzFhZmQ4MWYyMjVjNzI2MDczNDk3MWU3NmM3OGQyODFkMzEwYTNkNWJmNGM2OGNmMmYxMmIxZDljNmJjMmUiLCJzZWxlY3RlZCI6IjVhMzFhZmQ4MWYyMjVjNzI2MDczNDk3MWU3NmM3OGQyODFkMzEwYTNkNWJmNGM2OGNmMmYxMmIxZDljNmJjMmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImUyMWU3YTcxZmU1ZGRhZTdhOGY3ODNjNTFiNWRhN2Y5YzdkNmViZjk4NDk2MmJlMjAwMjc5ZTRjYmEyMjEyZTQiLCJzZWxlY3RlZCI6ImUyMWU3YTcxZmU1ZGRhZTdhOGY3ODNjNTFiNWRhN2Y5YzdkNmViZjk4NDk2MmJlMjAwMjc5ZTRjYmEyMjEyZTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUubmVlZHNSZWNvbmNpbGlhdGlvblwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5uZWVkc1JlY29uY2lsaWF0aW9uXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLm5lZWRzUmVjb25jaWxpYXRpb25cIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZTVmMTVjZDBkYWRmZTBmZTViY2I5NGJlZmQyMGRjMjdkZDE4YzIxOTllMjA2OTY4MjY5MGEzNjJmNzg1NjczOSIsInNlbGVjdGVkIjoiZTVmMTVjZDBkYWRmZTBmZTViY2I5NGJlZmQyMGRjMjdkZDE4YzIxOTllMjA2OTY4MjY5MGEzNjJmNzg1NjczOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyNjg1MzhjZWVhZWQ0MTFjN2EzZGNmYjYwYzQwNzJiYjQ5ZmI0ZmZkNjFkYzMyZjk4N2JmYTcwZDMxMmQ0OTRhIiwic2VsZWN0ZWQiOiIyNjg1MzhjZWVhZWQ0MTFjN2EzZGNmYjYwYzQwNzJiYjQ5ZmI0ZmZkNjFkYzMyZjk4N2JmYTcwZDMxMmQ0OTRhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNjM3ZDkxMzZhOTc3YjdjOTQxYWY5MDk3NzI2YzNlZGRkOWQwNGE3ZDExNjNhMzlmYjU5YzY1YWIxYjI2Yzg1OSIsInNlbGVjdGVkIjoiNjM3ZDkxMzZhOTc3YjdjOTQxYWY5MDk3NzI2YzNlZGRkOWQwNGE3ZDExNjNhMzlmYjU5YzY1YWIxYjI2Yzg1OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYmIzMjRlZjBkMTlmNjEwODMzZDY2ZDFmZDZiMzcyNjg4MDI2ZWE3NzE0NTBiODljMTM5ODk4ZjY4YmFkM2JkZiIsInNlbGVjdGVkIjoiYmIzMjRlZjBkMTlmNjEwODMzZDY2ZDFmZDZiMzcyNjg4MDI2ZWE3NzE0NTBiODljMTM5ODk4ZjY4YmFkM2JkZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5jbGVhclwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmNsZWFyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJzZWxlY3RlZCI6ImM2MDBlZGY2Y2UwNzM5YTk0YTU5MWQ2OGI0YTQyZDg0Yjc2YTExN2UwMzk1YTFiYjg4YzM2YWE1YWU5MDI0ZDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuY2xlYXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ODIyZTgwYzhkNzNkNzVhZmQ1ZTE1YzgxMDEwNjk0YmIyZTI4NzZiZWQ4NTNlZmMyNGJjZjI5OGI0NmRlYmNmIiwic2VsZWN0ZWQiOiI1ODIyZTgwYzhkNzNkNzVhZmQ1ZTE1YzgxMDEwNjk0YmIyZTI4NzZiZWQ4NTNlZmMyNGJjZjI5OGI0NmRlYmNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTQ3YzFkYjgyZTE1ZjI2NjhlY2E0YTk3NzAxNDNiODA4NmJhZjI1ZmIyY2M0MDRmYTgwNjdiYjM0MDFiNjYxMyIsInNlbGVjdGVkIjoiNTQ3YzFkYjgyZTE1ZjI2NjhlY2E0YTk3NzAxNDNiODA4NmJhZjI1ZmIyY2M0MDRmYTgwNjdiYjM0MDFiNjYxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2Y5ZGU2NDAxYmY1MjJkODljYzQ5YmUxZTAwYThlYjM1ZWM0OGVkODI5NjM2MTM1Zjk0MTY1MmZlNGIyZDEwZSIsInNlbGVjdGVkIjoiY2Y5ZGU2NDAxYmY1MjJkODljYzQ5YmUxZTAwYThlYjM1ZWM0OGVkODI5NjM2MTM1Zjk0MTY1MmZlNGIyZDEwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYWJmMjFkZDNlNmE0NjVhMDhmY2VhNzhhYTg2MTQ2MmJlZDk1YmM3YThmNTI0OTk4YTBjZWM3YTIzZTAwZTlhMyIsInNlbGVjdGVkIjoiYWJmMjFkZDNlNmE0NjVhMDhmY2VhNzhhYTg2MTQ2MmJlZDk1YmM3YThmNTI0OTk4YTBjZWM3YTIzZTAwZTlhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlU291cmNlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjlmZTE2Y2RmY2U4OGJhY2YwYjQ0OGQ2ZTE1OWRiOWZjMGM2ZWUyOThkZWExMDIxYzU4ZDA2ZGUyNjY4NDQ1MWYiLCJzZWxlY3RlZCI6IjlmZTE2Y2RmY2U4OGJhY2YwYjQ0OGQ2ZTE1OWRiOWZjMGM2ZWUyOThkZWExMDIxYzU4ZDA2ZGUyNjY4NDQ1MWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVTb3VyY2VcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJzZWxlY3RlZCI6ImY5MWI5ZWE5NzBiMmIxNmM5MGI4MDE4NjE0Yzk0MzAzZTc1Y2Y5ZGNhNTk1OTFiYTE4MjYzZjkyOWE5Y2NkNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZVNvdXJjZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWVjNTFkZmY3MGNhYjQzNjE0OTEwZTg0OTFlMzM1Y2NiNDNmYTA0YjBkMWY3NTc3MDczYzc1NjY4OGUyN2M0NiIsInNlbGVjdGVkIjoiNWVjNTFkZmY3MGNhYjQzNjE0OTEwZTg0OTFlMzM1Y2NiNDNmYTA0YjBkMWY3NTc3MDczYzc1NjY4OGUyN2M0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTRjMjZiMTg2YzJmYjc3ZDFkNmU2YjkwNzFiZTU3MWMxOWYyODczZmZjN2IyYjk5MWEwMmEyZmE0ZTcyNTAwNSIsInNlbGVjdGVkIjoiNTRjMjZiMTg2YzJmYjc3ZDFkNmU2YjkwNzFiZTU3MWMxOWYyODczZmZjN2IyYjk5MWEwMmEyZmE0ZTcyNTAwNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4NzRjM2I1ZmU1NTIzM2E2MjcyMmZjZTM4NDY1MDY5ZWVlN2NmYjJjNzJjNzk1YWNkZTFlMGNhNDIxMDA3NGZkIiwic2VsZWN0ZWQiOiI4NzRjM2I1ZmU1NTIzM2E2MjcyMmZjZTM4NDY1MDY5ZWVlN2NmYjJjNzJjNzk1YWNkZTFlMGNhNDIxMDA3NGZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImU2Y2ZkMzQzY2Y4NTA4ZGE2Yjg4NTlhN2U4NTBkYTNkZjllNWYxNDM0MzE2MmFlNzU1ZDM3MzAzZTIzNDNhY2QiLCJzZWxlY3RlZCI6ImU2Y2ZkMzQzY2Y4NTA4ZGE2Yjg4NTlhN2U4NTBkYTNkZjllNWYxNDM0MzE2MmFlNzU1ZDM3MzAzZTIzNDNhY2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTk1NGJkMmNkNGZkNzFjOGZmZjJjMGQ0ZDVmYjBhYWY3NzMyODg3MDRhM2NiMWNmMmUzMWYwOWQ0YzJlMDY0MyIsInNlbGVjdGVkIjoiYTk1NGJkMmNkNGZkNzFjOGZmZjJjMGQ0ZDVmYjBhYWY3NzMyODg3MDRhM2NiMWNmMmUzMWYwOWQ0YzJlMDY0MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5pbnZhbGlkYXRlTGlua3NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuaW52YWxpZGF0ZUxpbmtzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwic2VsZWN0ZWQiOiJmOTFiOWVhOTcwYjJiMTZjOTBiODAxODYxNGM5NDMwM2U3NWNmOWRjYTU5NTkxYmExODI2M2Y5MjlhOWNjZDZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmludmFsaWRhdGVMaW5rc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJmNWU2YjAwNzRlMmJjMmE1NThmYzE1ZjE1OWMzYTFmNGRlMjU0Y2Q0MGI3ZTA4Y2Y1MDQ1NmJkNWYzMDQyODVmIiwic2VsZWN0ZWQiOiJmNWU2YjAwNzRlMmJjMmE1NThmYzE1ZjE1OWMzYTFmNGRlMjU0Y2Q0MGI3ZTA4Y2Y1MDQ1NmJkNWYzMDQyODVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU5ZTQ0NWJmNjkyN2U0MTUwN2FlNTlkZTZiZjY4ZjdhYjNhZjA1MWEwN2Y5YTg0ZjQzZDE3YTNjNTVhMmM1ZDYiLCJzZWxlY3RlZCI6ImU5ZTQ0NWJmNjkyN2U0MTUwN2FlNTlkZTZiZjY4ZjdhYjNhZjA1MWEwN2Y5YTg0ZjQzZDE3YTNjNTVhMmM1ZDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZWNjYjQ4OGY2MjI3MWZiOWMxODYzZmRhMzE5OTU0ZjRjYzYyNGRiNTBkOGVlZTVhMTI2NTMzYTMyZWU2ZmIxIiwic2VsZWN0ZWQiOiI4ZWNjYjQ4OGY2MjI3MWZiOWMxODYzZmRhMzE5OTU0ZjRjYzYyNGRiNTBkOGVlZTVhMTI2NTMzYTMyZWU2ZmIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjdkYmJjZWFiMjRlNWRiNDdkYWM5YTg5YTQ4MjU1NWI4OWI2YWI1NmEyNjEwZTdkNDNhMThhODk5NTU2NDEzMjUiLCJzZWxlY3RlZCI6IjdkYmJjZWFiMjRlNWRiNDdkYWM5YTg5YTQ4MjU1NWI4OWI2YWI1NmEyNjEwZTdkNDNhMThhODk5NTU2NDEzMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSIsInNlbGVjdGVkIjoiYzI0MzU3OTczZTFmZjU4OWM4NzFhYzk5NjdjZDdkYWQ5NmQ3YzRjMGVmMzhjYjYxOWU2YjFkYjZiZTkxZjM5NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4Yzc1M2Y3ZGUyOGMxOTJhZjhlOGJjMzdlNjRlYmJiNDI3ZTJmZmM1ZDNhYTBlNWQ4M2NmMjBjZDdjNzkwMjVkIiwic2VsZWN0ZWQiOiI4Yzc1M2Y3ZGUyOGMxOTJhZjhlOGJjMzdlNjRlYmJiNDI3ZTJmZmM1ZDNhYTBlNWQ4M2NmMjBjZDdjNzkwMjVkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiMzgxYmNmNDc1NmNlZGU4MzRiMjk0ZjNkMWRhODZkYjcwNzlmNDE2YTA5OTYxZWNhMzMxY2E5ZTFhYjAzODNjIiwic2VsZWN0ZWQiOiJiMzgxYmNmNDc1NmNlZGU4MzRiMjk0ZjNkMWRhODZkYjcwNzlmNDE2YTA5OTYxZWNhMzMxY2E5ZTFhYjAzODNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvamVjdEhlYWx0aENhY2hlLmF1ZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImEwMzVhZjg1OWM0MTI5MmQ4NGM5ODViZWI1YjgyYWRjNDk4M2NiYWVlOTk0MDIwYWJmZjVmMjMwYzA4NTllNDAiLCJzZWxlY3RlZCI6ImEwMzVhZjg1OWM0MTI5MmQ4NGM5ODViZWI1YjgyYWRjNDk4M2NiYWVlOTk0MDIwYWJmZjVmMjMwYzA4NTllNDAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9qZWN0SGVhbHRoQ2FjaGUuYXVkaXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTIzNDFmNGIyNGI0ZTkyMTQzMmRkZmMzYmI1ZDlhOGY4NTk0ODVkNDMzZDc5ZGEwYmI0MWQyNGNlMjMwM2RjOSIsInNlbGVjdGVkIjoiOTIzNDFmNGIyNGI0ZTkyMTQzMmRkZmMzYmI1ZDlhOGY4NTk0ODVkNDMzZDc5ZGEwYmI0MWQyNGNlMjMwM2RjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb2plY3RIZWFsdGhDYWNoZS5hdWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
