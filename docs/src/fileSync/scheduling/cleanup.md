---
fileName: "[cleanup.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/scheduling/cleanup.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# scheduleCleanup
---
<!-- id:functionDescription -->
Schedules debounced documentation cleanup for a deleted source.
<!-- /id:functionDescription -->
<!-- odm:description-hash:051d65cefd2af81857f3919c0c8a36ef22f09cca97e071526db2084b25c08d18 -->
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
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;">The deleted source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>TargetType</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;">The deleted target type.</td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
scheduleCleanup(targetPath, kind);
```
<!-- /id:example -->
<!-- odm:example-hash:e88ef97b3ed5fa7de0fb984c223fb7adf524f3306df20d61fd8e231d96a4b3e8 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deleteTimers.get`, `clearTimeout`, `setTimeout`, `deleteTimers.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8930b827bbe3fc15ecb4082d781bea8b5bc40ec79574215960bbd8835ec5c635 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `.`, `../indexing`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a4b5f6a7a77e744b49e5ecc370b8577336fdbe1003aeb6be0080a1593a953728 -->



---
<br>
<br>


# executeCleanup
---
<!-- id:functionDescription -->
Removes documentation for a source that remains deleted after the debounce.
<!-- /id:functionDescription -->
<!-- odm:description-hash:8daefe9ba8933dd6953e411a82a0745f158500201c9118068c637b236a355a6f -->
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
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;">The deleted source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>TargetType</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;">The deleted target type.</td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
<!-- id:propsTable.timer -->
<tr>
<!-- id:propsTable.timer.name -->
<td style="vertical-align: middle;"><code>timer</code></td>
<!-- /id:propsTable.timer.name -->
<!-- id:propsTable.timer.type -->
<td style="vertical-align: middle; text-align: center;"><code>NodeJS.Timeout</code></td>
<!-- /id:propsTable.timer.type -->
<!-- id:propsTable.timer.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.timer.req -->
<!-- id:propsTable.timer.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.timer.default -->
<!-- id:propsTable.timer.desciption -->
<td style="vertical-align: middle;">The timer identifying the pending cleanup.</td>
<!-- /id:propsTable.timer.desciption -->
</tr>
<!-- /id:propsTable.timer -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await executeCleanup(targetPath, kind, timer);
```
<!-- /id:example -->
<!-- odm:example-hash:73bc13d347889e26658ed48e533bc11c1e91bc3667cfbf3fbe823c87aed11c4a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deleteTimers.get`, `targType`, `[...knownFiles.keys()].filter`, `knownFiles.keys`, `getFuncBugDependents`, `remove`, `getDocRelativePath`, `clearKnownTarget`, `removeFuncBugDependencies`, `refreshSourceAcrossProjects`, `refreshFuncBugCallers`, `console.error`, `deleteTimers.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:1098e9e3cf968cbf1ebbb496fc63a4b8a314100305710c87ded3e82d95271e0d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`, `../fileSystem`, `../../config`, `../paths`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:3c33016f06905d38499dedeef90c87e25d0c1a2d9667bc362439d03e57ad0744 -->



---
<br>
<br>


# clearKnownTarget
---
<!-- id:functionDescription -->
Clears indexes for a removed source and refreshes affected dependencies.
<!-- /id:functionDescription -->
<!-- odm:description-hash:33d41c6a86fd4fcf3f8b68df1ef1af9bcf43e15d47a507c9b242d84b3113867b -->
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
<!-- id:propsTable.targetPath -->
<tr>
<!-- id:propsTable.targetPath.name -->
<td style="vertical-align: middle;"><code>targetPath</code></td>
<!-- /id:propsTable.targetPath.name -->
<!-- id:propsTable.targetPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.targetPath.type -->
<!-- id:propsTable.targetPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.targetPath.req -->
<!-- id:propsTable.targetPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.targetPath.default -->
<!-- id:propsTable.targetPath.desciption -->
<td style="vertical-align: middle;">The removed source path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
<!-- id:propsTable.kind -->
<tr>
<!-- id:propsTable.kind.name -->
<td style="vertical-align: middle;"><code>kind</code></td>
<!-- /id:propsTable.kind.name -->
<!-- id:propsTable.kind.type -->
<td style="vertical-align: middle; text-align: center;"><code>TargetType</code></td>
<!-- /id:propsTable.kind.type -->
<!-- id:propsTable.kind.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.kind.req -->
<!-- id:propsTable.kind.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.kind.default -->
<!-- id:propsTable.kind.desciption -->
<td style="vertical-align: middle;">The removed target type.</td>
<!-- /id:propsTable.kind.desciption -->
</tr>
<!-- /id:propsTable.kind -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await clearKnownTarget(targetPath, kind);
```
<!-- /id:example -->
<!-- odm:example-hash:31677ab1489041eb66d3eaa28c3f9353dcd339dee1aa35b70b6cd9d6b36e9036 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `clearKnownSubtree`, `directImportsByFile.get`, `directImportsByFile.delete`, `refreshWhereUsedField`, `deleteKnownFile`, `deleteKnownHash`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:dbd656ced3f8c76b95bac05daf82c9cbdfe9dcd8f0b63b6c336d65a3a392b0f4 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`, `../../config`, `../fileParsing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8d94980d117c97c9245a364a185ab90e3dd955a08cbd2e18c3f36badb7e355b7 -->



---
<br>
<br>


# clearPendingDelete
---
<!-- id:functionDescription -->
Cancels a pending deletion for a path.
<!-- /id:functionDescription -->
<!-- odm:description-hash:58955f87377041bf1fbec4ecf61dafaa1af2bd9c63441a9c3ca6e007491020f0 -->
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
<td style="vertical-align: middle;">The path whose deletion should be cancelled.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
clearPendingDelete(filePath);
```
<!-- /id:example -->
<!-- odm:example-hash:9fc07378f42cd373152680491e98f6d9e932af2dfb39550775f7ea10fd2804e7 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deleteTimers.get`, `clearTimeout`, `deleteTimers.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9f7cf71ac894784f1e8c9e3812478055382c82e632b8d3232479a6f9b54602e7 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9db0fd6a4abccde2859ba96fbe3bb1c2109f9b629d556d5fad91f5cd0d53607b -->



---
<br>
<br>


# clearPendingTimersForSubtree
---
<!-- id:functionDescription -->
Clears deletion timers for paths within a directory subtree.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f9d8a9388200fa00f89a4cb0302f15fe0f2414f3c4544757e73c89331ba1eb79 -->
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
<!-- id:propsTable.dir -->
<tr>
<!-- id:propsTable.dir.name -->
<td style="vertical-align: middle;"><code>dir</code></td>
<!-- /id:propsTable.dir.name -->
<!-- id:propsTable.dir.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.dir.type -->
<!-- id:propsTable.dir.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.dir.req -->
<!-- id:propsTable.dir.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.dir.default -->
<!-- id:propsTable.dir.desciption -->
<td style="vertical-align: middle;">The subtree root.</td>
<!-- /id:propsTable.dir.desciption -->
</tr>
<!-- /id:propsTable.dir -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
clearPendingTimersForSubtree(dir);
```
<!-- /id:example -->
<!-- odm:example-hash:df5df932da9bcbee02fb22b66e944360dd39b7fa1d3f25f74eafce73202e9e56 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deleteTimers.keys`, `isPathInSubtree`, `clearPendingDelete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d8cda92cfa2060cda23eb76828c98a86b3d6e358dabaedc7c3bf68b94ce64706 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9db0fd6a4abccde2859ba96fbe3bb1c2109f9b629d556d5fad91f5cd0d53607b -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZWQwNzUwNTZjNDcyZWRmMGQxNTBmZmRiNmNmNzdjNzNhZTQ4MjMwOWNhMDk3NGY3MzU2OGFiZTYzN2I4ZDM4Iiwic2VsZWN0ZWQiOiI1ZWQwNzUwNTZjNDcyZWRmMGQxNTBmZmRiNmNmNzdjNzNhZTQ4MjMwOWNhMDk3NGY3MzU2OGFiZTYzN2I4ZDM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA1MWQ2NWNlZmQyYWY4MTg1N2YzOTE5YzBjOGEzNmVmMjJmMDljY2E5N2UwNzE1MjZkYjIwODRiMjVjMDhkMTgiLCJzZWxlY3RlZCI6IjA1MWQ2NWNlZmQyYWY4MTg1N2YzOTE5YzBjOGEzNmVmMjJmMDljY2E5N2UwNzE1MjZkYjIwODRiMjVjMDhkMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxZGNhM2UwY2VmZjYyY2Q0MDIzMTc1NDkwODYyOTU1MzdjYmY5OGMzOGQyYTQyMzE5MTA2NjYwMDI3ZjExZWNjIiwic2VsZWN0ZWQiOiIxZGNhM2UwY2VmZjYyY2Q0MDIzMTc1NDkwODYyOTU1MzdjYmY5OGMzOGQyYTQyMzE5MTA2NjYwMDI3ZjExZWNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZTg4ZWY5N2IzZWQ1ZmE3ZGUwZmI5ODRjMjIzZmI3YWRmNTI0ZjMzMDZkZjIwZDYxZmQ4ZTIzMWQ5NmE0YjNlOCIsInNlbGVjdGVkIjoiZTg4ZWY5N2IzZWQ1ZmE3ZGUwZmI5ODRjMjIzZmI3YWRmNTI0ZjMzMDZkZjIwZDYxZmQ4ZTIzMWQ5NmE0YjNlOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiODkzMGI4MjdiYmUzZmMxNWVjYjQwODJkNzgxYmVhOGI1YmM0MGVjNzk1NzQyMTU5NjBiYmQ4ODM1ZWM1YzYzNSIsInNlbGVjdGVkIjoiODkzMGI4MjdiYmUzZmMxNWVjYjQwODJkNzgxYmVhOGI1YmM0MGVjNzk1NzQyMTU5NjBiYmQ4ODM1ZWM1YzYzNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImE0YjVmNmE3YTc3ZTc0NGI0OWU1ZWNjMzcwYjg1NzczMzZmZGJlMTAwM2FlYjZiZTAwODBhMTU5M2E5NTM3MjgiLCJzZWxlY3RlZCI6ImE0YjVmNmE3YTc3ZTc0NGI0OWU1ZWNjMzcwYjg1NzczMzZmZGJlMTAwM2FlYjZiZTAwODBhMTU5M2E5NTM3MjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIyODUxNDYxYzU4MzdiYjkyMjVjOWY2OGNmZDAwMzI4MWY0YjI2ZDU5ZDA2YzBiYjRhMzNiNGYwNjI1OTAxODYwIiwic2VsZWN0ZWQiOiIyODUxNDYxYzU4MzdiYjkyMjVjOWY2OGNmZDAwMzI4MWY0YjI2ZDU5ZDA2YzBiYjRhMzNiNGYwNjI1OTAxODYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiOGRhZWZlOWJhODkzM2RkNjk1M2U0MTFhODJhMDc0NWYxNTg1MDAyMDFjOTExODA2OGM2MzdiMjM2YTM1NWE2ZiIsInNlbGVjdGVkIjoiOGRhZWZlOWJhODkzM2RkNjk1M2U0MTFhODJhMDc0NWYxNTg1MDAyMDFjOTExODA2OGM2MzdiMjM2YTM1NWE2ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMzM3YmZjM2Y1ODIyODQzYWNmYTMxMzdiOTc0ODc4OWMxNmYxNjQ3NWU0Zjg4M2Y4NzRiZjBmMWU5OGRmM2YwYSIsInNlbGVjdGVkIjoiMzM3YmZjM2Y1ODIyODQzYWNmYTMxMzdiOTc0ODc4OWMxNmYxNjQ3NWU0Zjg4M2Y4NzRiZjBmMWU5OGRmM2YwYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzNiYzEzZDM0Nzg4OWUyNjY1OGVkNDhlNTMzYmMxMWMxZTkxYmMzNjY3Y2ZiZjNmYmU4MjNjODdhZWQxMWM0YSIsInNlbGVjdGVkIjoiNzNiYzEzZDM0Nzg4OWUyNjY1OGVkNDhlNTMzYmMxMWMxZTkxYmMzNjY3Y2ZiZjNmYmU4MjNjODdhZWQxMWM0YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjEwOThlOWUzY2Y5NjhjYmYxZWJiYjQ5NmZjNjNhNGI4YTMxNDEwMDMwNTcxMGM4N2RlZDNlODJkOTUyNzFlMGQiLCJzZWxlY3RlZCI6IjEwOThlOWUzY2Y5NjhjYmYxZWJiYjQ5NmZjNjNhNGI4YTMxNDEwMDMwNTcxMGM4N2RlZDNlODJkOTUyNzFlMGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjNjMzMwMTZmMDY5MDVkMzg0OTlkZWRlZWY5MGM4N2UyNWQwYzFhMmQ5NjY3YmMzNjI0MzlkMDNlNTdhZDA3NDQiLCJzZWxlY3RlZCI6IjNjMzMwMTZmMDY5MDVkMzg0OTlkZWRlZWY5MGM4N2UyNWQwYzFhMmQ5NjY3YmMzNjI0MzlkMDNlNTdhZDA3NDQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjRjNTYzOTMzYzRjMGJhOWFhZDQwMTY2OTVjYjNiMTBlOTNlNzE0ZDBhYzc1Y2MxZjhiNmE0MDUwNTZkMzcyZSIsInNlbGVjdGVkIjoiYjRjNTYzOTMzYzRjMGJhOWFhZDQwMTY2OTVjYjNiMTBlOTNlNzE0ZDBhYzc1Y2MxZjhiNmE0MDUwNTZkMzcyZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzNkNDFjNmE4NmZkNGZjZjNmOGI2OGRmMWVmMWFmOWJjZjQzZTE1ZDQ3YTUwN2M5YjI0MmQ4NGIzMTEzODY3YiIsInNlbGVjdGVkIjoiMzNkNDFjNmE4NmZkNGZjZjNmOGI2OGRmMWVmMWFmOWJjZjQzZTE1ZDQ3YTUwN2M5YjI0MmQ4NGIzMTEzODY3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYWNjYThiNjM0Yjc0OTczMzdjNWIyNzBhOThjYTE2ZTZkMTkwNjQyMjVlNDMxMzQ3NzAzNTk3YmUwMjk2Y2IwIiwic2VsZWN0ZWQiOiJmYWNjYThiNjM0Yjc0OTczMzdjNWIyNzBhOThjYTE2ZTZkMTkwNjQyMjVlNDMxMzQ3NzAzNTk3YmUwMjk2Y2IwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjMxNjc3YWIxNDg5MDQxZWI2NmQzZWFhMjhjM2Y5MzUzZGNkMzM5ZGVlMWFhMzViNzBiNmNkOWQ2YjM2ZTkwMzYiLCJzZWxlY3RlZCI6IjMxNjc3YWIxNDg5MDQxZWI2NmQzZWFhMjhjM2Y5MzUzZGNkMzM5ZGVlMWFhMzViNzBiNmNkOWQ2YjM2ZTkwMzYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGJkNjU2Y2VkM2Y4Yzc2Yjk1YmFjMDVkYWY4MmM5Y2JkZmU5ZGNkOGYwYjYzYjZjMzM2ZDY1YTNhMzkyYjBmNCIsInNlbGVjdGVkIjoiZGJkNjU2Y2VkM2Y4Yzc2Yjk1YmFjMDVkYWY4MmM5Y2JkZmU5ZGNkOGYwYjYzYjZjMzM2ZDY1YTNhMzkyYjBmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZDk0OTgwZDExN2M5N2M5MjQ1YTM2NGExODVhYjkwZTNkZDk1NWEwOGNiZDJlMThjM2YzNmJhZGI3ZTM1NWI3Iiwic2VsZWN0ZWQiOiI4ZDk0OTgwZDExN2M5N2M5MjQ1YTM2NGExODVhYjkwZTNkZDk1NWEwOGNiZDJlMThjM2YzNmJhZGI3ZTM1NWI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5Y2Q2ZWU0Njg3OGI5OGI0NjVlYTExNWY5MDM2YjhhNWUxMDc4Mjg0ZDgxMTgxNjE1MTNjMjMzYmEzYzE2NmFlIiwic2VsZWN0ZWQiOiI5Y2Q2ZWU0Njg3OGI5OGI0NjVlYTExNWY5MDM2YjhhNWUxMDc4Mjg0ZDgxMTgxNjE1MTNjMjMzYmEzYzE2NmFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU4OTU1Zjg3Mzc3MDQxYmYxZmJlYzRlY2Y2MWRhZmFhMWFmMmJkOWM2MzQ0MWE5YzNjYTZlMDA3NDkxMDIwZjAiLCJzZWxlY3RlZCI6IjU4OTU1Zjg3Mzc3MDQxYmYxZmJlYzRlY2Y2MWRhZmFhMWFmMmJkOWM2MzQ0MWE5YzNjYTZlMDA3NDkxMDIwZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZDZhN2M2YmY3NjMxMjM2MTkxY2I2NjcyOTIzNmMzMTgxYWJmYTIwZjU2MDViOWJmNTRmOTA2ZTlmYjlkODYwIiwic2VsZWN0ZWQiOiI3ZDZhN2M2YmY3NjMxMjM2MTkxY2I2NjcyOTIzNmMzMTgxYWJmYTIwZjU2MDViOWJmNTRmOTA2ZTlmYjlkODYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiOWZjMDczNzhmNDJjZDM3MzE1MjY4MDQ5MWU5OGY2ZDllOTMyYWYyZGZiMzk1NTA3NzVmN2VhMTBmZDI4MDRlNyIsInNlbGVjdGVkIjoiOWZjMDczNzhmNDJjZDM3MzE1MjY4MDQ5MWU5OGY2ZDllOTMyYWYyZGZiMzk1NTA3NzVmN2VhMTBmZDI4MDRlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWY3Y2Y3MWFjODk0Nzg0ZjFlOGM5ZTM4MTI0NzgwNTUzODJjODJlNjMyYjhkMzIzMjQ3OWE2ZjliNTQ2MDJlNyIsInNlbGVjdGVkIjoiOWY3Y2Y3MWFjODk0Nzg0ZjFlOGM5ZTM4MTI0NzgwNTUzODJjODJlNjMyYjhkMzIzMjQ3OWE2ZjliNTQ2MDJlNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjlkYjBmZDZhNGFiY2NkZTI4NTliYTk2ZmJlM2JiMWMyMTA5ZjliNjI5ZDU1NmQ1ZmFkOTFmNWNkMGQ1MzYwN2IiLCJzZWxlY3RlZCI6IjlkYjBmZDZhNGFiY2NkZTI4NTliYTk2ZmJlM2JiMWMyMTA5ZjliNjI5ZDU1NmQ1ZmFkOTFmNWNkMGQ1MzYwN2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjllZTNkMDE5MTJjNTczMmRkOGM1MDUyOTViOGU1ZDBkMjk0NjA0NjI0NzYzMWRjN2E4MGM2M2I2MGNkNzlkOTQiLCJzZWxlY3RlZCI6IjllZTNkMDE5MTJjNTczMmRkOGM1MDUyOTViOGU1ZDBkMjk0NjA0NjI0NzYzMWRjN2E4MGM2M2I2MGNkNzlkOTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImY5ZDhhOTM4ODIwMGZhMDBmODlhNGNiMDMwMmYxNWZlMGYyNDE0ZjNjNDU0NDc1N2U3M2M4OTMzMWJhMWViNzkiLCJzZWxlY3RlZCI6ImY5ZDhhOTM4ODIwMGZhMDBmODlhNGNiMDMwMmYxNWZlMGYyNDE0ZjNjNDU0NDc1N2U3M2M4OTMzMWJhMWViNzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTZhYjJjNmExMDkyNWIzZTQxMmQ0OGQwOGU5ZTdiN2IzN2U2YjVmYjk1NmVkNTkwMWZkN2UwYmE4MTQ0YmE2NiIsInNlbGVjdGVkIjoiNTZhYjJjNmExMDkyNWIzZTQxMmQ0OGQwOGU5ZTdiN2IzN2U2YjVmYjk1NmVkNTkwMWZkN2UwYmE4MTQ0YmE2NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZjVkZjkzMmRhOWJjYmVlMDJmYjIyYjY2ZTk0NDM2MGRkMzliN2ZhMWQzZjI1Zjc0ZWFmY2U3MzIwMmU5ZTU2Iiwic2VsZWN0ZWQiOiJkZjVkZjkzMmRhOWJjYmVlMDJmYjIyYjY2ZTk0NDM2MGRkMzliN2ZhMWQzZjI1Zjc0ZWFmY2U3MzIwMmU5ZTU2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImQ4Y2RhOTJjZmEyMDYwY2RhMjNlYjc2ODI4Yzk4YTg2YjNkNmUzNThkYWJhZWRjN2MzYmY2OGI5NGNlNjQ3MDYiLCJzZWxlY3RlZCI6ImQ4Y2RhOTJjZmEyMDYwY2RhMjNlYjc2ODI4Yzk4YTg2YjNkNmUzNThkYWJhZWRjN2MzYmY2OGI5NGNlNjQ3MDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsInNlbGVjdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
