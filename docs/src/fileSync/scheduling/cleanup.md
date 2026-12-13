---
fileName: "[cleanup.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/scheduling/cleanup.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The deleted source path.
// kind: TargetType (required) - The deleted target type.
scheduleCleanup(targetPath, kind);
```
<!-- /id:example -->
<!-- odm:example-hash:60519ffd4b5e712009ba1b9f2a69958acf1eada62646467a22b8cca6cc31fb92 -->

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
<!-- id:function-returnDetails -->
A promise that resolves after cleanup completes or is skipped.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d149d990dd9bd659f74ec0bcef25ecf4de667f272d57c7b220eee1471c3061e9 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The deleted source path.
// kind: TargetType (required) - The deleted target type.
// timer: NodeJS.Timeout (required) - The timer identifying the pending cleanup.
await executeCleanup(targetPath, kind, timer);
```
<!-- /id:example -->
<!-- odm:example-hash:fd728fe9823786055ed9c069542d174d2c829ec93879226969a3d26804c61421 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `deleteTimers.get`, `targType`, `[...knownFiles.keys()].filter`, `knownFiles.keys`, `getFunctionBugDependents`, `remove`, `getDocRelativePath`, `clearKnownTarget`, `removeFunctionBugDependencies`, `refreshSourceAcrossProjects`, `refreshFunctionBugCallers`, `console.error`, `deleteTimers.delete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:158d75cf453d5ccbcea5001887ac9ad2904b679d5c0162d0467ccc3f06b18c0e -->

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

### Bugs
<!-- odm:function-bugs:8a75eb7e53675670b94cbe25333027e518f0fe8e22b893c7a57ee7357625f1e1 -->
- [ ] The optional bugs to render. - [[src/fileSync/markdown/blocks/header.md#mdHeader]]
<!-- /odm:function-bugs -->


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
<!-- id:function-returnDetails -->
A promise that resolves after dependent entries are refreshed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:94fd53219f3403651e0a134e372650442898c6d90c2ca21c6da424cf364318f5 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// targetPath: string (required) - The removed source path.
// kind: TargetType (required) - The removed target type.
await clearKnownTarget(targetPath, kind);
```
<!-- /id:example -->
<!-- odm:example-hash:56b16bcca2a5a62d476d8d7400af36891d65d92192cabf2fa81e53de8b0cc63d -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// filePath: string (required) - The path whose deletion should be cancelled.
clearPendingDelete(filePath);
```
<!-- /id:example -->
<!-- odm:example-hash:d8d8e9d2a90b24afa851b7db7116df56128d1faad9be24d28cbc751ae0bcb795 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// dir: string (required) - The subtree root.
clearPendingTimersForSubtree(dir);
```
<!-- /id:example -->
<!-- odm:example-hash:863bf7d5801c24a8ce6129f406df8f43a383200f90ee915595d7b79a0c20de83 -->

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

<!-- odm:excluded-functions:W1siY2xlYXJEZWxldGVUaW1lciIsIiMgY2xlYXJEZWxldGVUaW1lclxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5DbGVhcnMgYSBkZWxldGlvbiB0aW1lciBmb3IgYSBwYXRoLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6ODEyMzQzNGM2ZWNiMzcxMWNjOWY5MjA5NTNiNDJhY2IzZTNmNDBhMmQzM2FlYmI4MGJmYWJjNWIwMDgwOThhZSAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5maWxlUGF0aCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5maWxlUGF0aC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5maWxlUGF0aDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlUGF0aC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVQYXRoLnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVQYXRoLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZmlsZVBhdGgucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZmlsZVBhdGgucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVQYXRoLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlUGF0aC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmZpbGVQYXRoLmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSBwYXRoIHdob3NlIHRpbWVyIHNob3VsZCBiZSBjbGVhcmVkLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmZpbGVQYXRoLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5maWxlUGF0aCAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogdm9pZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG4vLyBmaWxlUGF0aDogc3RyaW5nIChyZXF1aXJlZCkgLSBUaGUgcGF0aCB3aG9zZSB0aW1lciBzaG91bGQgYmUgY2xlYXJlZC5cbmNsZWFyRGVsZXRlVGltZXIoZmlsZVBhdGgpO1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjY0OGQ5YTAwMzVjZGYwZWQ5Y2JhNzYzMzhlOWQ2MDQ1NzAyZjQwMzQzYWU4NDBjYmU1Y2UwOTE4YzkzMjIyZWMgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGBkZWxldGVUaW1lcnMuZ2V0YCwgYGNsZWFyVGltZW91dGAsIGBkZWxldGVUaW1lcnMuZGVsZXRlYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6OWY3Y2Y3MWFjODk0Nzg0ZjFlOGM5ZTM4MTI0NzgwNTUzODJjODJlNjMyYjhkMzIzMjQ3OWE2ZjliNTQ2MDJlNyAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9pbmRleGluZ2AuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OjlkYjBmZDZhNGFiY2NkZTI4NTliYTk2ZmJlM2JiMWMyMTA5ZjliNjI5ZDU1NmQ1ZmFkOTFmNWNkMGQ1MzYwN2IgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZWQwNzUwNTZjNDcyZWRmMGQxNTBmZmRiNmNmNzdjNzNhZTQ4MjMwOWNhMDk3NGY3MzU2OGFiZTYzN2I4ZDM4Iiwic2VsZWN0ZWQiOiI1ZWQwNzUwNTZjNDcyZWRmMGQxNTBmZmRiNmNmNzdjNzNhZTQ4MjMwOWNhMDk3NGY3MzU2OGFiZTYzN2I4ZDM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjA1MWQ2NWNlZmQyYWY4MTg1N2YzOTE5YzBjOGEzNmVmMjJmMDljY2E5N2UwNzE1MjZkYjIwODRiMjVjMDhkMTgiLCJzZWxlY3RlZCI6IjA1MWQ2NWNlZmQyYWY4MTg1N2YzOTE5YzBjOGEzNmVmMjJmMDljY2E5N2UwNzE1MjZkYjIwODRiMjVjMDhkMTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxZGNhM2UwY2VmZjYyY2Q0MDIzMTc1NDkwODYyOTU1MzdjYmY5OGMzOGQyYTQyMzE5MTA2NjYwMDI3ZjExZWNjIiwic2VsZWN0ZWQiOiIxZGNhM2UwY2VmZjYyY2Q0MDIzMTc1NDkwODYyOTU1MzdjYmY5OGMzOGQyYTQyMzE5MTA2NjYwMDI3ZjExZWNjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MDUxOWZmZDRiNWU3MTIwMDliYTFiOWYyYTY5OTU4YWNmMWVhZGE2MjY0NjQ2N2EyMmI4Y2NhNmNjMzFmYjkyIiwic2VsZWN0ZWQiOiI2MDUxOWZmZDRiNWU3MTIwMDliYTFiOWYyYTY5OTU4YWNmMWVhZGE2MjY0NjQ2N2EyMmI4Y2NhNmNjMzFmYjkyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI4OTMwYjgyN2JiZTNmYzE1ZWNiNDA4MmQ3ODFiZWE4YjViYzQwZWM3OTU3NDIxNTk2MGJiZDg4MzVlYzVjNjM1Iiwic2VsZWN0ZWQiOiI4OTMwYjgyN2JiZTNmYzE1ZWNiNDA4MmQ3ODFiZWE4YjViYzQwZWM3OTU3NDIxNTk2MGJiZDg4MzVlYzVjNjM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2NoZWR1bGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzY2hlZHVsZUNsZWFudXBcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTRiNWY2YTdhNzdlNzQ0YjQ5ZTVlY2MzNzBiODU3NzMzNmZkYmUxMDAzYWViNmJlMDA4MGExNTkzYTk1MzcyOCIsInNlbGVjdGVkIjoiYTRiNWY2YTdhNzdlNzQ0YjQ5ZTVlY2MzNzBiODU3NzMzNmZkYmUxMDAzYWViNmJlMDA4MGExNTkzYTk1MzcyOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNjaGVkdWxlQ2xlYW51cFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjI4NTE0NjFjNTgzN2JiOTIyNWM5ZjY4Y2ZkMDAzMjgxZjRiMjZkNTlkMDZjMGJiNGEzM2I0ZjA2MjU5MDE4NjAiLCJzZWxlY3RlZCI6IjI4NTE0NjFjNTgzN2JiOTIyNWM5ZjY4Y2ZkMDAzMjgxZjRiMjZkNTlkMDZjMGJiNGEzM2I0ZjA2MjU5MDE4NjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI4ZGFlZmU5YmE4OTMzZGQ2OTUzZTQxMWE4MmEwNzQ1ZjE1ODUwMDIwMWM5MTE4MDY4YzYzN2IyMzZhMzU1YTZmIiwic2VsZWN0ZWQiOiI4ZGFlZmU5YmE4OTMzZGQ2OTUzZTQxMWE4MmEwNzQ1ZjE1ODUwMDIwMWM5MTE4MDY4YzYzN2IyMzZhMzU1YTZmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMzdiZmMzZjU4MjI4NDNhY2ZhMzEzN2I5NzQ4Nzg5YzE2ZjE2NDc1ZTRmODgzZjg3NGJmMGYxZTk4ZGYzZjBhIiwic2VsZWN0ZWQiOiIzMzdiZmMzZjU4MjI4NDNhY2ZhMzEzN2I5NzQ4Nzg5YzE2ZjE2NDc1ZTRmODgzZjg3NGJmMGYxZTk4ZGYzZjBhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkMTQ5ZDk5MGRkOWJkNjU5Zjc0ZWMwYmNlZjI1ZWNmNGRlNjY3ZjI3MmQ1N2M3YjIyMGVlZTE0NzFjMzA2MWU5Iiwic2VsZWN0ZWQiOiJkMTQ5ZDk5MGRkOWJkNjU5Zjc0ZWMwYmNlZjI1ZWNmNGRlNjY3ZjI3MmQ1N2M3YjIyMGVlZTE0NzFjMzA2MWU5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmZDcyOGZlOTgyMzc4NjA1NWVkOWMwNjk1NDJkMTc0ZDJjODI5ZWM5Mzg3OTIyNjk2OWEzZDI2ODA0YzYxNDIxIiwic2VsZWN0ZWQiOiJmZDcyOGZlOTgyMzc4NjA1NWVkOWMwNjk1NDJkMTc0ZDJjODI5ZWM5Mzg3OTIyNjk2OWEzZDI2ODA0YzYxNDIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZXhlY3V0ZUNsZWFudXBcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTU4ZDc1Y2Y0NTNkNWNjYmNlYTUwMDE4ODdhYzlhZDI5MDRiNjc5ZDVjMDE2MmQwNDY3Y2NjM2YwNmIxOGMwZSIsInNlbGVjdGVkIjoiMTU4ZDc1Y2Y0NTNkNWNjYmNlYTUwMDE4ODdhYzlhZDI5MDRiNjc5ZDVjMDE2MmQwNDY3Y2NjM2YwNmIxOGMwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJleGVjdXRlQ2xlYW51cFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiM2MzMzAxNmYwNjkwNWQzODQ5OWRlZGVlZjkwYzg3ZTI1ZDBjMWEyZDk2NjdiYzM2MjQzOWQwM2U1N2FkMDc0NCIsInNlbGVjdGVkIjoiM2MzMzAxNmYwNjkwNWQzODQ5OWRlZGVlZjkwYzg3ZTI1ZDBjMWEyZDk2NjdiYzM2MjQzOWQwM2U1N2FkMDc0NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImV4ZWN1dGVDbGVhbnVwXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiNGM1NjM5MzNjNGMwYmE5YWFkNDAxNjY5NWNiM2IxMGU5M2U3MTRkMGFjNzVjYzFmOGI2YTQwNTA1NmQzNzJlIiwic2VsZWN0ZWQiOiJiNGM1NjM5MzNjNGMwYmE5YWFkNDAxNjY5NWNiM2IxMGU5M2U3MTRkMGFjNzVjYzFmOGI2YTQwNTA1NmQzNzJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzM2Q0MWM2YTg2ZmQ0ZmNmM2Y4YjY4ZGYxZWYxYWY5YmNmNDNlMTVkNDdhNTA3YzliMjQyZDg0YjMxMTM4NjdiIiwic2VsZWN0ZWQiOiIzM2Q0MWM2YTg2ZmQ0ZmNmM2Y4YjY4ZGYxZWYxYWY5YmNmNDNlMTVkNDdhNTA3YzliMjQyZDg0YjMxMTM4NjdiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImZhY2NhOGI2MzRiNzQ5NzMzN2M1YjI3MGE5OGNhMTZlNmQxOTA2NDIyNWU0MzEzNDc3MDM1OTdiZTAyOTZjYjAiLCJzZWxlY3RlZCI6ImZhY2NhOGI2MzRiNzQ5NzMzN2M1YjI3MGE5OGNhMTZlNmQxOTA2NDIyNWU0MzEzNDc3MDM1OTdiZTAyOTZjYjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTRmZDUzMjE5ZjM0MDM2NTFlMGExMzRlMzcyNjUwNDQyODk4YzZkOTBjMmNhMjFjNmRhNDI0Y2YzNjQzMThmNSIsInNlbGVjdGVkIjoiOTRmZDUzMjE5ZjM0MDM2NTFlMGExMzRlMzcyNjUwNDQyODk4YzZkOTBjMmNhMjFjNmRhNDI0Y2YzNjQzMThmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjU2YjE2YmNjYTJhNWE2MmQ0NzZkOGQ3NDAwYWYzNjg5MWQ2NWQ5MjE5MmNhYmYyZmE4MWU1M2RlOGIwY2M2M2QiLCJzZWxlY3RlZCI6IjU2YjE2YmNjYTJhNWE2MmQ0NzZkOGQ3NDAwYWYzNjg5MWQ2NWQ5MjE5MmNhYmYyZmE4MWU1M2RlOGIwY2M2M2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZGJkNjU2Y2VkM2Y4Yzc2Yjk1YmFjMDVkYWY4MmM5Y2JkZmU5ZGNkOGYwYjYzYjZjMzM2ZDY1YTNhMzkyYjBmNCIsInNlbGVjdGVkIjoiZGJkNjU2Y2VkM2Y4Yzc2Yjk1YmFjMDVkYWY4MmM5Y2JkZmU5ZGNkOGYwYjYzYjZjMzM2ZDY1YTNhMzkyYjBmNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyS25vd25UYXJnZXRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhcktub3duVGFyZ2V0XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI4ZDk0OTgwZDExN2M5N2M5MjQ1YTM2NGExODVhYjkwZTNkZDk1NWEwOGNiZDJlMThjM2YzNmJhZGI3ZTM1NWI3Iiwic2VsZWN0ZWQiOiI4ZDk0OTgwZDExN2M5N2M5MjQ1YTM2NGExODVhYjkwZTNkZDk1NWEwOGNiZDJlMThjM2YzNmJhZGI3ZTM1NWI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJLbm93blRhcmdldFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5Y2Q2ZWU0Njg3OGI5OGI0NjVlYTExNWY5MDM2YjhhNWUxMDc4Mjg0ZDgxMTgxNjE1MTNjMjMzYmEzYzE2NmFlIiwic2VsZWN0ZWQiOiI5Y2Q2ZWU0Njg3OGI5OGI0NjVlYTExNWY5MDM2YjhhNWUxMDc4Mjg0ZDgxMTgxNjE1MTNjMjMzYmEzYzE2NmFlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU4OTU1Zjg3Mzc3MDQxYmYxZmJlYzRlY2Y2MWRhZmFhMWFmMmJkOWM2MzQ0MWE5YzNjYTZlMDA3NDkxMDIwZjAiLCJzZWxlY3RlZCI6IjU4OTU1Zjg3Mzc3MDQxYmYxZmJlYzRlY2Y2MWRhZmFhMWFmMmJkOWM2MzQ0MWE5YzNjYTZlMDA3NDkxMDIwZjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ZDZhN2M2YmY3NjMxMjM2MTkxY2I2NjcyOTIzNmMzMTgxYWJmYTIwZjU2MDViOWJmNTRmOTA2ZTlmYjlkODYwIiwic2VsZWN0ZWQiOiI3ZDZhN2M2YmY3NjMxMjM2MTkxY2I2NjcyOTIzNmMzMTgxYWJmYTIwZjU2MDViOWJmNTRmOTA2ZTlmYjlkODYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkOGQ4ZTlkMmE5MGIyNGFmYTg1MWI3ZGI3MTE2ZGY1NjEyOGQxZmFhZDliZTI0ZDI4Y2JjNzUxYWUwYmNiNzk1Iiwic2VsZWN0ZWQiOiJkOGQ4ZTlkMmE5MGIyNGFmYTg1MWI3ZGI3MTE2ZGY1NjEyOGQxZmFhZDliZTI0ZDI4Y2JjNzUxYWUwYmNiNzk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI5ZjdjZjcxYWM4OTQ3ODRmMWU4YzllMzgxMjQ3ODA1NTM4MmM4MmU2MzJiOGQzMjMyNDc5YTZmOWI1NDYwMmU3Iiwic2VsZWN0ZWQiOiI5ZjdjZjcxYWM4OTQ3ODRmMWU4YzllMzgxMjQ3ODA1NTM4MmM4MmU2MzJiOGQzMjMyNDc5YTZmOWI1NDYwMmU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nRGVsZXRlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdEZWxldGVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsInNlbGVjdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ0RlbGV0ZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhckRlbGV0ZVRpbWVyXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjQ2NzU0NWExZTAxYTljNTZlNzllYWE3NmMzOWQ2MDllZjMyMjU0MWJjMDMzYjNlMjdmZjBlZmJjMmQ1Nzc1MiIsInNlbGVjdGVkIjoiNjQ2NzU0NWExZTAxYTljNTZlNzllYWE3NmMzOWQ2MDllZjMyMjU0MWJjMDMzYjNlMjdmZjBlZmJjMmQ1Nzc1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiODEyMzQzNGM2ZWNiMzcxMWNjOWY5MjA5NTNiNDJhY2IzZTNmNDBhMmQzM2FlYmI4MGJmYWJjNWIwMDgwOThhZSIsInNlbGVjdGVkIjoiODEyMzQzNGM2ZWNiMzcxMWNjOWY5MjA5NTNiNDJhY2IzZTNmNDBhMmQzM2FlYmI4MGJmYWJjNWIwMDgwOThhZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhckRlbGV0ZVRpbWVyXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhckRlbGV0ZVRpbWVyXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJEZWxldGVUaW1lclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjEyZjJkYWY3NTcyMDc3ZGYzYWQ5NDFjOTIwZGQxMTBmNGYyOTg0NjhkMjIzZWFmODE5YmM4NmU2M2UwZDVmIiwic2VsZWN0ZWQiOiI4ZjEyZjJkYWY3NTcyMDc3ZGYzYWQ5NDFjOTIwZGQxMTBmNGYyOTg0NjhkMjIzZWFmODE5YmM4NmU2M2UwZDVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJEZWxldGVUaW1lclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhckRlbGV0ZVRpbWVyXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhckRlbGV0ZVRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJEZWxldGVUaW1lclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2NDhkOWEwMDM1Y2RmMGVkOWNiYTc2MzM4ZTlkNjA0NTcwMmY0MDM0M2FlODQwY2JlNWNlMDkxOGM5MzIyMmVjIiwic2VsZWN0ZWQiOiI2NDhkOWEwMDM1Y2RmMGVkOWNiYTc2MzM4ZTlkNjA0NTcwMmY0MDM0M2FlODQwY2JlNWNlMDkxOGM5MzIyMmVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJEZWxldGVUaW1lclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjlmN2NmNzFhYzg5NDc4NGYxZThjOWUzODEyNDc4MDU1MzgyYzgyZTYzMmI4ZDMyMzI0NzlhNmY5YjU0NjAyZTciLCJzZWxlY3RlZCI6IjlmN2NmNzFhYzg5NDc4NGYxZThjOWUzODEyNDc4MDU1MzgyYzgyZTYzMmI4ZDMyMzI0NzlhNmY5YjU0NjAyZTciLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhckRlbGV0ZVRpbWVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJEZWxldGVUaW1lclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJEZWxldGVUaW1lclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsInNlbGVjdGVkIjoiOWRiMGZkNmE0YWJjY2RlMjg1OWJhOTZmYmUzYmIxYzIxMDlmOWI2MjlkNTU2ZDVmYWQ5MWY1Y2QwZDUzNjA3YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyRGVsZXRlVGltZXJcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjllZTNkMDE5MTJjNTczMmRkOGM1MDUyOTViOGU1ZDBkMjk0NjA0NjI0NzYzMWRjN2E4MGM2M2I2MGNkNzlkOTQiLCJzZWxlY3RlZCI6IjllZTNkMDE5MTJjNTczMmRkOGM1MDUyOTViOGU1ZDBkMjk0NjA0NjI0NzYzMWRjN2E4MGM2M2I2MGNkNzlkOTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImY5ZDhhOTM4ODIwMGZhMDBmODlhNGNiMDMwMmYxNWZlMGYyNDE0ZjNjNDU0NDc1N2U3M2M4OTMzMWJhMWViNzkiLCJzZWxlY3RlZCI6ImY5ZDhhOTM4ODIwMGZhMDBmODlhNGNiMDMwMmYxNWZlMGYyNDE0ZjNjNDU0NDc1N2U3M2M4OTMzMWJhMWViNzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTZhYjJjNmExMDkyNWIzZTQxMmQ0OGQwOGU5ZTdiN2IzN2U2YjVmYjk1NmVkNTkwMWZkN2UwYmE4MTQ0YmE2NiIsInNlbGVjdGVkIjoiNTZhYjJjNmExMDkyNWIzZTQxMmQ0OGQwOGU5ZTdiN2IzN2U2YjVmYjk1NmVkNTkwMWZkN2UwYmE4MTQ0YmE2NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiODYzYmY3ZDU4MDFjMjRhOGNlNjEyOWY0MDZkZjhmNDNhMzgzMjAwZjkwZWU5MTU1OTVkN2I3OWEwYzIwZGU4MyIsInNlbGVjdGVkIjoiODYzYmY3ZDU4MDFjMjRhOGNlNjEyOWY0MDZkZjhmNDNhMzgzMjAwZjkwZWU5MTU1OTVkN2I3OWEwYzIwZGU4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkOGNkYTkyY2ZhMjA2MGNkYTIzZWI3NjgyOGM5OGE4NmIzZDZlMzU4ZGFiYWVkYzdjM2JmNjhiOTRjZTY0NzA2Iiwic2VsZWN0ZWQiOiJkOGNkYTkyY2ZhMjA2MGNkYTIzZWI3NjgyOGM5OGE4NmIzZDZlMzU4ZGFiYWVkYzdjM2JmNjhiOTRjZTY0NzA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY2xlYXJQZW5kaW5nVGltZXJzRm9yU3VidHJlZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNsZWFyUGVuZGluZ1RpbWVyc0ZvclN1YnRyZWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjlkYjBmZDZhNGFiY2NkZTI4NTliYTk2ZmJlM2JiMWMyMTA5ZjliNjI5ZDU1NmQ1ZmFkOTFmNWNkMGQ1MzYwN2IiLCJzZWxlY3RlZCI6IjlkYjBmZDZhNGFiY2NkZTI4NTliYTk2ZmJlM2JiMWMyMTA5ZjliNjI5ZDU1NmQ1ZmFkOTFmNWNkMGQ1MzYwN2IiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjbGVhclBlbmRpbmdUaW1lcnNGb3JTdWJ0cmVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
