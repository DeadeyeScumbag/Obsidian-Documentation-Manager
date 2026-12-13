---
fileName: "[tags.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/fileParsing/tags.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# refreshWhereUsedField
---
<!-- id:functionDescription -->
Refreshes the where-used property of an existing source document when enabled.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e4f6322bf643c426abb74a3e393fc41df4d26d193f259de6856670acb582fe2e -->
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
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after any necessary update.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9cc28c264014dbafdc6ce98b66ca717a6b91ca4cc91f4ce53593a19600b5fffd -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await refreshWhereUsedField(targetPath);
```
<!-- /id:example -->
<!-- odm:example-hash:6c2712b6781368721376d1fd85444d26894c6d0ae05b7901bfe8fb87653898d5 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDocRelativePath`, `resInRoot`, `repExt`, `readFile`, `FRONT_MATTER_REGEX.exec`, `YAML.parse`, `getWhereUsed`, `JSON.stringify`, `YAML.stringify`, `existingContent.slice`, `markInternalWrite`, `updateFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a0364b3c3d4eb0a4a4497fdf681abf0712c93732684a594e3c48621f5fe228c8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `../paths`, `../fileSystem`, `yaml`, `../markdown/blocks/yamlHeader`, `../scheduling`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:cbee43bbbee7076e7d15580bb2a90c8dd6f592752a518815a1518a18851b413e -->



---
<br>
<br>


# syncDependentWhereUsed
---
<!-- id:functionDescription -->
Updates dependency tracking and refreshes where-used entries for changed dependencies.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c6558e578ee3c6f63d17f37a752f064594abf64f53b4df215554269e88d2a5a8 -->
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
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after dependent documents are refreshed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:9c0618d42cdc521ce07aeb4be586f890f1e360be7ffc7ea4e7deed54022e8988 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await syncDependentWhereUsed(targetPath);
```
<!-- /id:example -->
<!-- odm:example-hash:69a0518f0b96aadf03cd9e4a56dab1af4a2b1cda8748c0a5eab4ae592290706a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `directImportsByFile.get`, `getDirectDependencies`, `directImportsByFile.set`, `currentDeps.has`, `changedDeps.add`, `previousDeps.has`, `refreshWhereUsedField`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:17cab073fb89ed8ba76c10139c23ed5cd6812c310f556284d4c5273015306f8e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config`, `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9694d506611acd917b0824afc724c1e239ebb7efbdade2774ce54063ad94e4e3 -->



---
<br>
<br>


# remapDirectImportsSubtree
---
<!-- id:functionDescription -->
Remaps tracked imports after a source path or subtree is renamed.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b11561f3f796cfa9232019444c01726215f5d17f2f16a81d39879b82862f2dcd -->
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
<!-- id:propsTable.oldPath -->
<tr>
<!-- id:propsTable.oldPath.name -->
<td style="vertical-align: middle;"><code>oldPath</code></td>
<!-- /id:propsTable.oldPath.name -->
<!-- id:propsTable.oldPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.oldPath.type -->
<!-- id:propsTable.oldPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.oldPath.req -->
<!-- id:propsTable.oldPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.oldPath.default -->
<!-- id:propsTable.oldPath.desciption -->
<td style="vertical-align: middle;">The previous source path.</td>
<!-- /id:propsTable.oldPath.desciption -->
</tr>
<!-- /id:propsTable.oldPath -->
<!-- id:propsTable.newPath -->
<tr>
<!-- id:propsTable.newPath.name -->
<td style="vertical-align: middle;"><code>newPath</code></td>
<!-- /id:propsTable.newPath.name -->
<!-- id:propsTable.newPath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.newPath.type -->
<!-- id:propsTable.newPath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.newPath.req -->
<!-- id:propsTable.newPath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.newPath.default -->
<!-- id:propsTable.newPath.desciption -->
<td style="vertical-align: middle;">The new source path.</td>
<!-- /id:propsTable.newPath.desciption -->
</tr>
<!-- /id:propsTable.newPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Set&lt;string&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The dependency paths whose where-used entries may have changed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:34b48aed706f9773ff1bb2697f93c5124b77d17ecf617d7b321deea129964934 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = remapDirectImportsSubtree(oldPath, newPath);
// result: Set<string>
```
<!-- /id:example -->
<!-- odm:example-hash:2d61567648f852d8a1feea860a27e53023a9a831d28dae4fcc30fad0ad731364 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `remapPath`, `remappedEntries.get`, `remappedDependencies.add`, `remappedEntries.set`, `collectAffectedDependencies`, `directImportsByFile.clear`, `directImportsByFile.set`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:d4ca9a88f86909cf59f77b0cb49f9f611313c691a7c34242f595c378f19ee102 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../indexing`, `../../config`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:2262659e325ccc4c6c77497e08fb867bb6fa754730622356c96f717de1e696c9 -->



---
<br>
<br>


# getWhereUsed
---
<!-- id:functionDescription -->
Finds documentation links for consumers of a source file and its re-export chain.
<!-- /id:functionDescription -->
<!-- odm:description-hash:1923637f849de847774dd53c7852e98dcd53dc86186df6a8018f630279f758ed -->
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
<td style="vertical-align: middle;">The source file path.</td>
<!-- /id:propsTable.targetPath.desciption -->
</tr>
<!-- /id:propsTable.targetPath -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
Links to included consumer documents, excluding test files.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:10e59ab50865d2445335e33436cde4967831f7b9d3788ba7bffa4b5fbf31c086 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = getWhereUsed(targetPath);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:ddb673adb71539cd78ce28d0583e9f4c59cdfa88110ca8900204914ba99d9dae -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getAbsPath`, `getWatcherConfig`, `getSourceProjects`, `projects.map`, `JSON.stringify`, `programs.some`, `buildWhereUsedIndex`, `reExports.get`, `reExportChain.has`, `reExportChain.add`, `pending.push`, `imports.get`, `consumers.add`, `orderedConsumers.sort`, `getRelPath`, `toPosixPath`, `repExt`, `getDocRelativePath`, `linksByPath.set`, `mdLink`, `getDocName`, `linksByPath.values`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e0edfb2ed949015813ca3c3fddff7aaeaa086ff4d1dbac129d73bfba3607a94d -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../paths`, `../../config`, `../markdown`, `.`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5d3787e62ac660308f20b0197fa7ff8f5611d6a67e7fe7f87bbca2def9f38305 -->



---
<br>
<br>

<!-- odm:excluded-functions:W1siZ2V0RGVmYXVsdFBsYXRmb3JtRm9yUGF0aCIsIiMgZ2V0RGVmYXVsdFBsYXRmb3JtRm9yUGF0aFxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5GaW5kcyB0aGUgbW9zdCBzcGVjaWZpYyBjb25maWd1cmVkIHBsYXRmb3JtIGZvciBhIHNvdXJjZSBwYXRoLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLnRhcmdldFBhdGgubmFtZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-PGNvZGU-dGFyZ2V0UGF0aDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC50eXBlIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnN0cmluZzwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5yZXEgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-dHJ1ZTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLnJlcSAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUudGFyZ2V0UGF0aC5kZXNjaXB0aW9uIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5UaGUgcHJvamVjdC1yZWxhdGl2ZSBzb3VyY2UgcGF0aC48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoLmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS50YXJnZXRQYXRoIC0tPlxuPC90YWJsZT5cbjwhLS0gL2lkOnByb3BzVGFibGUgLS0-XG5cbjwhLS0gaWQ6cmV0dXJucyAtLT5cbiMjIyBSZXR1cm5zOiBzdHJpbmdcbjwhLS0gL2lkOnJldHVybnMgLS0-XG48IS0tIGlkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG5UaGUgbWF0Y2hpbmcgcGxhdGZvcm0gb3IgdGhlIGRlZmF1bHQgcGxhdGZvcm0uXG48IS0tIC9pZDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsczpmOTI5MjE4ZTVmZWY3OTY0MDQzMzJlNWQzZDhlNDExYjdkNDA0MTRhMTI2ZDY3ZDYzMDFlNzgzMDE1YmNmZmNkIC0tPlxuXG48IS0tIGlkOmV4YW1wbGUgLS0-XG4jIyMgVXNhZ2UgZXhhbXBsZVxuXG5gYGB0c1xuLy8gUmVwbGFjZSBhcmd1bWVudCBwbGFjZWhvbGRlcnMgd2l0aCB2YWx1ZXMgZnJvbSB5b3VyIGFwcGxpY2F0aW9uLlxuLy8gdGFyZ2V0UGF0aDogc3RyaW5nIChyZXF1aXJlZCkgLSBUaGUgcHJvamVjdC1yZWxhdGl2ZSBzb3VyY2UgcGF0aC5cbmNvbnN0IHJlc3VsdCA9IGdldERlZmF1bHRQbGF0Zm9ybUZvclBhdGgodGFyZ2V0UGF0aCk7XG4vLyByZXN1bHQ6IHN0cmluZ1xuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjkyM2U5YWRhNzhhNjlmZWYwMTlmYTlmNzUwMzhhOGJlZTYxZTQwYzFjNDFhNDJjNDc3ODJmYmUxZmI1NDQ1ZWIgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGB0b1Bvc2l4UGF0aCh0YXJnZXRQYXRoKS5yZXBsYWNlYCwgYHRvUG9zaXhQYXRoYCwgYFsuLi5ST09UX1BMQVRGT1JNUy5lbnRyaWVzKCldLnNvcnRgLCBgUk9PVF9QTEFURk9STVMuZW50cmllc2AsIGBub3JtYWxpemVkUGF0aC5zdGFydHNXaXRoYCwgYG5vcm1hbGl6ZVBsYXRmb3JtYC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuPCEtLSBvZG06ZnVuY3Rpb24tZGV0YWlsLWhhc2g6ZnVuY3Rpb24tc2lkZUVmZmVjdHM6MGNmNmVkNTRkZjUxZmMwMWU1NGExYzAwZDAzN2VlMjY5ZTc4YzZjOWU0YmI5ODg2MjE4MzA4MDJkNmU4Y2U4YyAtLT5cblxuIyMjIEZhaWx1cmUgYmVoYXZpb3JcblxuPCEtLSBpZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG5OZWVkcyByZXZpZXcuXG48IS0tIC9pZDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3IgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3I6YzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiAtLT5cblxuIyMjIEVudmlyb25tZW50XG5cbjwhLS0gaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG5OZWVkcyByZXZpZXcuIE9ic2VydmVkIGltcG9ydHM6IGAuLi9wYXRoc2AsIGAuLi8uLi9jb25maWdgLCBgLi4vbWFya2Rvd25gLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tZW52aXJvbm1lbnQgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1lbnZpcm9ubWVudDo3OGYyMTAyYTA5ZTlkYjUzNmE1ZWM0YzI1ZmE5MGE5MzRhOGEyYTdlZDc0MzFkYzgyYTEwY2RjODljNmIzNTdkIC0tPlxuXG5cbi0tLVxuPGJyPlxuPGJyPlxuXG4iXV0 -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWZyZXNoV2hlcmVVc2VkRmllbGRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0M2U4ODM3NWM2YjhkYTRhNDFkZWYxMjE2NGJjMjdiOWNjYmZiMzUxNzExMzc1MWVkMWY5YmQ3NGIwY2YwNjc2Iiwic2VsZWN0ZWQiOiI0M2U4ODM3NWM2YjhkYTRhNDFkZWYxMjE2NGJjMjdiOWNjYmZiMzUxNzExMzc1MWVkMWY5YmQ3NGIwY2YwNjc2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFdoZXJlVXNlZEZpZWxkXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImU0ZjYzMjJiZjY0M2M0MjZhYmI3NGEzZTM5M2ZjNDFkZjRkMjZkMTkzZjI1OWRlNjg1NjY3MGFjYjU4MmZlMmUiLCJzZWxlY3RlZCI6ImU0ZjYzMjJiZjY0M2M0MjZhYmI3NGEzZTM5M2ZjNDFkZjRkMjZkMTkzZjI1OWRlNjg1NjY3MGFjYjU4MmZlMmUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoV2hlcmVVc2VkRmllbGRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoV2hlcmVVc2VkRmllbGRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3Iiwic2VsZWN0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFdoZXJlVXNlZEZpZWxkXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFdoZXJlVXNlZEZpZWxkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoV2hlcmVVc2VkRmllbGRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoV2hlcmVVc2VkRmllbGRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWNjMjhjMjY0MDE0ZGJhZmRjNmNlOThiNjZjYTcxN2E2YjkxY2E0Y2M5MWY0Y2U1MzU5M2ExOTYwMGI1ZmZmZCIsInNlbGVjdGVkIjoiOWNjMjhjMjY0MDE0ZGJhZmRjNmNlOThiNjZjYTcxN2E2YjkxY2E0Y2M5MWY0Y2U1MzU5M2ExOTYwMGI1ZmZmZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YzI3MTJiNjc4MTM2ODcyMTM3NmQxZmQ4NTQ0NGQyNjg5NGM2ZDBhZTA1Yjc5MDFiZmU4ZmI4NzY1Mzg5OGQ1Iiwic2VsZWN0ZWQiOiI2YzI3MTJiNjc4MTM2ODcyMTM3NmQxZmQ4NTQ0NGQyNjg5NGM2ZDBhZTA1Yjc5MDFiZmU4ZmI4NzY1Mzg5OGQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFdoZXJlVXNlZEZpZWxkXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFdoZXJlVXNlZEZpZWxkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhMDM2NGIzYzNkNGViMGE0YTQ0OTdmZGY2ODFhYmYwNzEyYzkzNzMyNjg0YTU5NGUzYzQ4NjIxZjVmZTIyOGM4Iiwic2VsZWN0ZWQiOiJhMDM2NGIzYzNkNGViMGE0YTQ0OTdmZGY2ODFhYmYwNzEyYzkzNzMyNjg0YTU5NGUzYzQ4NjIxZjVmZTIyOGM4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVmcmVzaFdoZXJlVXNlZEZpZWxkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWZyZXNoV2hlcmVVc2VkRmllbGRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2JlZTQzYmJiZWU3MDc2ZTdkMTU1ODBiYjJhOTBjOGRkNmY1OTI3NTJhNTE4ODE1YTE1MThhMTg4NTFiNDEzZSIsInNlbGVjdGVkIjoiY2JlZTQzYmJiZWU3MDc2ZTdkMTU1ODBiYjJhOTBjOGRkNmY1OTI3NTJhNTE4ODE1YTE1MThhMTg4NTFiNDEzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlZnJlc2hXaGVyZVVzZWRGaWVsZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRGVwZW5kZW50V2hlcmVVc2VkXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWRmZTliZjJkNGI0YzVkZTViOTNiMDJmOWViNWFjM2E5YzAzZjFiOGI1NzNlYjc2YTUyY2M3OTM3YzA0NjlmNiIsInNlbGVjdGVkIjoiYWRmZTliZjJkNGI0YzVkZTViOTNiMDJmOWViNWFjM2E5YzAzZjFiOGI1NzNlYjc2YTUyY2M3OTM3YzA0NjlmNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzY1NThlNTc4ZWUzYzZmNjNkMTdmMzdhNzUyZjA2NDU5NGFiZjY0ZjUzYjRkZjIxNTU1NDI2OWU4OGQyYTVhOCIsInNlbGVjdGVkIjoiYzY1NThlNTc4ZWUzYzZmNjNkMTdmMzdhNzUyZjA2NDU5NGFiZjY0ZjUzYjRkZjIxNTU1NDI2OWU4OGQyYTVhOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRGVwZW5kZW50V2hlcmVVc2VkXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRGVwZW5kZW50V2hlcmVVc2VkXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RlcGVuZGVudFdoZXJlVXNlZFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3Iiwic2VsZWN0ZWQiOiJiMWFjYWJhMmNmZjA2OTEwOWM1NzRlYThhOTUxYjkxM2Y5Y2NmNDMyNWY5OTk1MjU3MzVhNjY4MWI5N2ZlYTA3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RlcGVuZGVudFdoZXJlVXNlZFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRGVwZW5kZW50V2hlcmVVc2VkXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjljMDYxOGQ0MmNkYzUyMWNlMDdhZWI0YmU1ODZmODkwZjFlMzYwYmU3ZmZjN2VhNGU3ZGVlZDU0MDIyZTg5ODgiLCJzZWxlY3RlZCI6IjljMDYxOGQ0MmNkYzUyMWNlMDdhZWI0YmU1ODZmODkwZjFlMzYwYmU3ZmZjN2VhNGU3ZGVlZDU0MDIyZTg5ODgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRGVwZW5kZW50V2hlcmVVc2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RlcGVuZGVudFdoZXJlVXNlZFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2OWEwNTE4ZjBiOTZhYWRmMDNjZDllNGE1NmRhYjFhZjRhMmIxY2RhODc0OGMwYTVlYWI0YWU1OTIyOTA3MDZhIiwic2VsZWN0ZWQiOiI2OWEwNTE4ZjBiOTZhYWRmMDNjZDllNGE1NmRhYjFhZjRhMmIxY2RhODc0OGMwYTVlYWI0YWU1OTIyOTA3MDZhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RlcGVuZGVudFdoZXJlVXNlZFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE3Y2FiMDczZmI4OWVkOGJhNzZjMTAxMzljMjNlZDVjZDY4MTJjMzEwZjU1NjI4NGQ0YzUyNzMwMTUzMDZmOGUiLCJzZWxlY3RlZCI6IjE3Y2FiMDczZmI4OWVkOGJhNzZjMTAxMzljMjNlZDVjZDY4MTJjMzEwZjU1NjI4NGQ0YzUyNzMwMTUzMDZmOGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzeW5jRGVwZW5kZW50V2hlcmVVc2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RlcGVuZGVudFdoZXJlVXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic3luY0RlcGVuZGVudFdoZXJlVXNlZFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTY5NGQ1MDY2MTFhY2Q5MTdiMDgyNGFmYzcyNGMxZTIzOWViYjdlZmJkYWRlMjc3NGNlNTQwNjNhZDk0ZTRlMyIsInNlbGVjdGVkIjoiOTY5NGQ1MDY2MTFhY2Q5MTdiMDgyNGFmYzcyNGMxZTIzOWViYjdlZmJkYWRlMjc3NGNlNTQwNjNhZDk0ZTRlMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInN5bmNEZXBlbmRlbnRXaGVyZVVzZWRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBEaXJlY3RJbXBvcnRzU3VidHJlZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjlkNmVhOTE2OTY2N2Y5MWIzZWM1ZTU3OWZiZjZjZGY1MGUyYmZhMzMzNTMzYWJhMTFkNzZkMjgxYmY1YWVlNTIiLCJzZWxlY3RlZCI6IjlkNmVhOTE2OTY2N2Y5MWIzZWM1ZTU3OWZiZjZjZGY1MGUyYmZhMzMzNTMzYWJhMTFkNzZkMjgxYmY1YWVlNTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImIxMTU2MWYzZjc5NmNmYTkyMzIwMTk0NDRjMDE3MjYyMTVmNWQxN2YyZjE2YTgxZDM5ODc5YjgyODYyZjJkY2QiLCJzZWxlY3RlZCI6ImIxMTU2MWYzZjc5NmNmYTkyMzIwMTk0NDRjMDE3MjYyMTVmNWQxN2YyZjE2YTgxZDM5ODc5YjgyODYyZjJkY2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBEaXJlY3RJbXBvcnRzU3VidHJlZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBEaXJlY3RJbXBvcnRzU3VidHJlZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwRGlyZWN0SW1wb3J0c1N1YnRyZWVcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjFhM2E2ZmRjMzgxMTViMzkwZTJkOTc1ZTg4NzZmYzQxNDZhNTk1MWU2NjM5MjFiYmZiNjU5YmU5NWI1ZDY3YyIsInNlbGVjdGVkIjoiYjFhM2E2ZmRjMzgxMTViMzkwZTJkOTc1ZTg4NzZmYzQxNDZhNTk1MWU2NjM5MjFiYmZiNjU5YmU5NWI1ZDY3YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwRGlyZWN0SW1wb3J0c1N1YnRyZWVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjI5NDE5NTYyOGUwN2JiMWRhMzkyNTM3OTdiYzFkYzYzM2QyN2ZjMWM0ZDcwZmQ5MDlhMjFiNmVlZjkxMGI3MzQiLCJzZWxlY3RlZCI6IjI5NDE5NTYyOGUwN2JiMWRhMzkyNTM3OTdiYzFkYzYzM2QyN2ZjMWM0ZDcwZmQ5MDlhMjFiNmVlZjkxMGI3MzQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBEaXJlY3RJbXBvcnRzU3VidHJlZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNGI0OGFlZDcwNmY5NzczZmYxYmIyNjk3ZjkzYzUxMjRiNzdkMTdlY2Y2MTdkN2IzMjFkZWVhMTI5OTY0OTM0Iiwic2VsZWN0ZWQiOiIzNGI0OGFlZDcwNmY5NzczZmYxYmIyNjk3ZjkzYzUxMjRiNzdkMTdlY2Y2MTdkN2IzMjFkZWVhMTI5OTY0OTM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBEaXJlY3RJbXBvcnRzU3VidHJlZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwRGlyZWN0SW1wb3J0c1N1YnRyZWVcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMmQ2MTU2NzY0OGY4NTJkOGExZmVlYTg2MGEyN2U1MzAyM2E5YTgzMWQyOGRhZTRmY2MzMGZhZDBhZDczMTM2NCIsInNlbGVjdGVkIjoiMmQ2MTU2NzY0OGY4NTJkOGExZmVlYTg2MGEyN2U1MzAyM2E5YTgzMWQyOGRhZTRmY2MzMGZhZDBhZDczMTM2NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwRGlyZWN0SW1wb3J0c1N1YnRyZWVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJkNGNhOWE4OGY4NjkwOWNmNTlmNzdiMGNiNDlmOWY2MTEzMTNjNjkxYTdjMzQyNDJmNTk1YzM3OGYxOWVlMTAyIiwic2VsZWN0ZWQiOiJkNGNhOWE4OGY4NjkwOWNmNTlmNzdiMGNiNDlmOWY2MTEzMTNjNjkxYTdjMzQyNDJmNTk1YzM3OGYxOWVlMTAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVtYXBEaXJlY3RJbXBvcnRzU3VidHJlZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwRGlyZWN0SW1wb3J0c1N1YnRyZWVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlbWFwRGlyZWN0SW1wb3J0c1N1YnRyZWVcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjIyNjI2NTllMzI1Y2NjNGM2Yzc3NDk3ZTA4ZmI4NjdiYjZmYTc1NDczMDYyMjM1NmM5NmY3MTdkZTFlNjk2YzkiLCJzZWxlY3RlZCI6IjIyNjI2NTllMzI1Y2NjNGM2Yzc3NDk3ZTA4ZmI4NjdiYjZmYTc1NDczMDYyMjM1NmM5NmY3MTdkZTFlNjk2YzkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZW1hcERpcmVjdEltcG9ydHNTdWJ0cmVlXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdoZXJlVXNlZFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhkN2RiN2QwMTcyOTE4ZGYyYTIyZTk3ZjczZGNhMDViNjA5YmUyMDU2MjhiNjYyNzliMjE5NDNkMWRkMGQ3Y2MiLCJzZWxlY3RlZCI6IjhkN2RiN2QwMTcyOTE4ZGYyYTIyZTk3ZjczZGNhMDViNjA5YmUyMDU2MjhiNjYyNzliMjE5NDNkMWRkMGQ3Y2MiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXaGVyZVVzZWRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTkyMzYzN2Y4NDlkZTg0Nzc3NGRkNTNjNzg1MmU5OGRjZDUzZGM4NjE4NmRmNmE4MDE4ZjYzMDI3OWY3NThlZCIsInNlbGVjdGVkIjoiMTkyMzYzN2Y4NDlkZTg0Nzc3NGRkNTNjNzg1MmU5OGRjZDUzZGM4NjE4NmRmNmE4MDE4ZjYzMDI3OWY3NThlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdoZXJlVXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdoZXJlVXNlZFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImIxYWNhYmEyY2ZmMDY5MTA5YzU3NGVhOGE5NTFiOTEzZjljY2Y0MzI1Zjk5OTUyNTczNWE2NjgxYjk3ZmVhMDciLCJzZWxlY3RlZCI6ImIxYWNhYmEyY2ZmMDY5MTA5YzU3NGVhOGE5NTFiOTEzZjljY2Y0MzI1Zjk5OTUyNTczNWE2NjgxYjk3ZmVhMDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXaGVyZVVzZWRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXaGVyZVVzZWRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsInNlbGVjdGVkIjoiZGRiNGJlNGQyZTI0OGFmZGYzNzllNGJiOWFmNGZiNjJiMDIzY2VlNTRhZGFmMTY4NmI1MTYxNWYwODVlOTk4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdoZXJlVXNlZFwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdoZXJlVXNlZFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIxMGU1OWFiNTA4NjVkMjQ0NTMzNWUzMzQzNmNkZTQ5Njc4MzFmN2I5ZDM3ODhiYTdiZmZhNGI1ZmJmMzFjMDg2Iiwic2VsZWN0ZWQiOiIxMGU1OWFiNTA4NjVkMjQ0NTMzNWUzMzQzNmNkZTQ5Njc4MzFmN2I5ZDM3ODhiYTdiZmZhNGI1ZmJmMzFjMDg2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImRkYjY3M2FkYjcxNTM5Y2Q3OGNlMjhkMDU4M2U5ZjRjNTljZGZhODgxMTBjYTg5MDAyMDQ5MTRiYTk5ZDlkYWUiLCJzZWxlY3RlZCI6ImRkYjY3M2FkYjcxNTM5Y2Q3OGNlMjhkMDU4M2U5ZjRjNTljZGZhODgxMTBjYTg5MDAyMDQ5MTRiYTk5ZDlkYWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXaGVyZVVzZWRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXaGVyZVVzZWRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImUwZWRmYjJlZDk0OTAxNTgxM2NhM2MzZmRkZmY3YWFlYWEwODZmZjRkMWRiYWMxMjlkNzNiZmJhMzYwN2E5NGQiLCJzZWxlY3RlZCI6ImUwZWRmYjJlZDk0OTAxNTgxM2NhM2MzZmRkZmY3YWFlYWEwODZmZjRkMWRiYWMxMjlkNzNiZmJhMzYwN2E5NGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRXaGVyZVVzZWRcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldFdoZXJlVXNlZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZDM3ODdlNjJhYzY2MDMwOGYyMGIwMTk3ZmE3ZmY4ZjU2MTFkNmE2N2U3ZmU3Zjg3YmJjYTJkZWY5ZjM4MzA1Iiwic2VsZWN0ZWQiOiI1ZDM3ODdlNjJhYzY2MDMwOGYyMGIwMTk3ZmE3ZmY4ZjU2MTFkNmE2N2U3ZmU3Zjg3YmJjYTJkZWY5ZjM4MzA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0V2hlcmVVc2VkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
