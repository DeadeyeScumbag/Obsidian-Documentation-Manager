---
fileName: "[templateMerge.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/templateMerge.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[crud](src/fileSync/markdown/crud.md)"
  - "[generatedCollisions](src/fileSync/markdown/generatedCollisions.md)"
  - "[templateConflictPrompt](src/fileSync/markdown/templateConflictPrompt.md)"
---
# normalizeConflictResolution
---
<!-- id:functionDescription -->
Normalizes a conflict resolution into a consistent structure.
<!-- /id:functionDescription -->
<!-- odm:description-hash:ce02b2c7420ca64bb434aa857e33df10a958ff7a7935dd7fd2c3250084078b2a -->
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
<!-- id:propsTable.selection -->
<tr>
<!-- id:propsTable.selection.name -->
<td style="vertical-align: middle;"><code>selection</code></td>
<!-- /id:propsTable.selection.name -->
<!-- id:propsTable.selection.type -->
<td style="vertical-align: middle; text-align: center;"><code>ConflictResolution</code></td>
<!-- /id:propsTable.selection.type -->
<!-- id:propsTable.selection.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.selection.req -->
<!-- id:propsTable.selection.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.selection.default -->
<!-- id:propsTable.selection.desciption -->
<td style="vertical-align: middle;">The conflict resolution to normalize.</td>
<!-- /id:propsTable.selection.desciption -->
</tr>
<!-- /id:propsTable.selection -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: ConflictSelection
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The normalized conflict selection.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1d3071e52fb70c581ebc30cac35c995eae5de27c71764cbce524c88a487b5d67 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = normalizeConflictResolution(selection);
// result: ConflictSelection
```
<!-- /id:example -->
<!-- odm:example-hash:f0de1565e9275dab9ba3eb5902e41d81b8a030dd81bd382e12cabe84380c8295 -->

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
Needs review. Observed imports: none.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:4a3177f3196cc8eb875de3ff7cd14d9d8b962644078913026a4755173ded243e -->



---
<br>
<br>


# mergeTemplateBody
---
<!-- id:functionDescription -->
Merges a changed template into an existing body using the previous baseline.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2c4bf5a00b9dc8fe8e5d82034992574bb3fc7b9abdd45a4e0407ccc9c21beec9 -->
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
<!-- id:propsTable.existingBody -->
<tr>
<!-- id:propsTable.existingBody.name -->
<td style="vertical-align: middle;"><code>existingBody</code></td>
<!-- /id:propsTable.existingBody.name -->
<!-- id:propsTable.existingBody.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.existingBody.type -->
<!-- id:propsTable.existingBody.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.existingBody.req -->
<!-- id:propsTable.existingBody.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existingBody.default -->
<!-- id:propsTable.existingBody.desciption -->
<td style="vertical-align: middle;">The current document body.</td>
<!-- /id:propsTable.existingBody.desciption -->
</tr>
<!-- /id:propsTable.existingBody -->
<!-- id:propsTable.template -->
<tr>
<!-- id:propsTable.template.name -->
<td style="vertical-align: middle;"><code>template</code></td>
<!-- /id:propsTable.template.name -->
<!-- id:propsTable.template.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.template.type -->
<!-- id:propsTable.template.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.template.req -->
<!-- id:propsTable.template.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.template.default -->
<!-- id:propsTable.template.desciption -->
<td style="vertical-align: middle;">The new template body.</td>
<!-- /id:propsTable.template.desciption -->
</tr>
<!-- /id:propsTable.template -->
<!-- id:propsTable.componentType -->
<tr>
<!-- id:propsTable.componentType.name -->
<td style="vertical-align: middle;"><code>componentType</code></td>
<!-- /id:propsTable.componentType.name -->
<!-- id:propsTable.componentType.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentType.type -->
<!-- id:propsTable.componentType.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.componentType.req -->
<!-- id:propsTable.componentType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentType.default -->
<!-- id:propsTable.componentType.desciption -->
<td style="vertical-align: middle;">The component kind for the new baseline.</td>
<!-- /id:propsTable.componentType.desciption -->
</tr>
<!-- /id:propsTable.componentType -->
<!-- id:propsTable.baseline -->
<tr>
<!-- id:propsTable.baseline.name -->
<td style="vertical-align: middle;"><code>baseline</code></td>
<!-- /id:propsTable.baseline.name -->
<!-- id:propsTable.baseline.type -->
<td style="vertical-align: middle; text-align: center;"><code>TemplateBaseline | undefined</code></td>
<!-- /id:propsTable.baseline.type -->
<!-- id:propsTable.baseline.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.baseline.req -->
<!-- id:propsTable.baseline.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.baseline.default -->
<!-- id:propsTable.baseline.desciption -->
<td style="vertical-align: middle;">The previously applied template baseline, if available.</td>
<!-- /id:propsTable.baseline.desciption -->
</tr>
<!-- /id:propsTable.baseline -->
<!-- id:propsTable.chooseSectionsToKeep -->
<tr>
<!-- id:propsTable.chooseSectionsToKeep.name -->
<td style="vertical-align: middle;"><code>chooseSectionsToKeep</code></td>
<!-- /id:propsTable.chooseSectionsToKeep.name -->
<!-- id:propsTable.chooseSectionsToKeep.type -->
<td style="vertical-align: middle; text-align: center;"><code>(conflicts: TemplateConflict[], additions: AddedTemplateSection[]) => Promise<ConflictResolution | undefined></code></td>
<!-- /id:propsTable.chooseSectionsToKeep.type -->
<!-- id:propsTable.chooseSectionsToKeep.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.chooseSectionsToKeep.req -->
<!-- id:propsTable.chooseSectionsToKeep.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.chooseSectionsToKeep.default -->
<!-- id:propsTable.chooseSectionsToKeep.desciption -->
<td style="vertical-align: middle;">Resolves conflicting and newly added sections.</td>
<!-- /id:propsTable.chooseSectionsToKeep.desciption -->
</tr>
<!-- /id:propsTable.chooseSectionsToKeep -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;{ body: string; baseline: TemplateBaseline; } | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The merged body and new baseline, or undefined if the update is cancelled.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ebc2280d43995b2ce1d586834c73f7e08284bf097d952cdbc58bc3d248cd1014 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await mergeTemplateBody(existingBody, template, componentType, baseline, chooseSectionsToKeep);
// result: { body: string; baseline: TemplateBaseline; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:424861da7fd64680c3e946c356def3907169107e76dd1f986b53da42acc1f766 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `parseMarkedSections`, `sectionKey`, `previous.has`, `previous.set`, `parseTemplateSections`, `plan`, `sectionTree`, `chooseSectionsToKeep`, `normalizeConflictResolution`, `conflicts.map`, `choices.edits.keys`, `conflictKeys.has`, `append`, `getLineEnding`, `bodyParts.push`, `lineEnding.at`, `part.content.at`, `editedRanges.push`, `bodyParts.join`, `mergeTemplateSections`, `createTemplateBaseline`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:3377cb97bc97d461c3d4ad1d180d4969f2b83208757db9c9420b1dd8d0055c28 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Duplicate section in template baseline.`, `Invalid template conflict selection.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:738604d1ae1f77746066d83eae154b83e773dd2608c08e2e7ecf062b764c1d5c -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./templateSections`, `./templateBody`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:7758f376f04ba10616c31113106fa13145e8c35882136966a3f74febc9176005 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJub3JtYWxpemVDb25mbGljdFJlc29sdXRpb25cIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzODI4MTBjYmM5MzY2ZDJkYWE5Zjg1MmYwNWFkZGEwNDk5YjNkZmY4M2MyZDAzYTIzMjkxMjA5ODFmZjI0MWRiIiwic2VsZWN0ZWQiOiIzODI4MTBjYmM5MzY2ZDJkYWE5Zjg1MmYwNWFkZGEwNDk5YjNkZmY4M2MyZDAzYTIzMjkxMjA5ODFmZjI0MWRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9ybWFsaXplQ29uZmxpY3RSZXNvbHV0aW9uXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImNlMDJiMmM3NDIwY2E2NGJiNDM0YWE4NTdlMzNkZjEwYTk1OGZmN2E3OTM1ZGQ3ZmQyYzMyNTAwODQwNzhiMmEiLCJzZWxlY3RlZCI6ImNlMDJiMmM3NDIwY2E2NGJiNDM0YWE4NTdlMzNkZjEwYTk1OGZmN2E3OTM1ZGQ3ZmQyYzMyNTAwODQwNzhiMmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub3JtYWxpemVDb25mbGljdFJlc29sdXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub3JtYWxpemVDb25mbGljdFJlc29sdXRpb25cIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0ZjkzNTQ4ZDI3NjAxNjI3NTcwYjc5OTk2OWQ1Y2ZiYmM5OTFkYTJlNjk4Mjc2MDIzY2EwMTc3MWUwMGQ4NGRiIiwic2VsZWN0ZWQiOiI0ZjkzNTQ4ZDI3NjAxNjI3NTcwYjc5OTk2OWQ1Y2ZiYmM5OTFkYTJlNjk4Mjc2MDIzY2EwMTc3MWUwMGQ4NGRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9ybWFsaXplQ29uZmxpY3RSZXNvbHV0aW9uXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9ybWFsaXplQ29uZmxpY3RSZXNvbHV0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjU5YmQwNGFlODI5YTE4ODEzMDU3M2U2NGYzMzliYzU3MGZmZWQyNmY5NjdlMmNkZTc4NDUwZWZhYTQzZGQ5MjQiLCJzZWxlY3RlZCI6IjU5YmQwNGFlODI5YTE4ODEzMDU3M2U2NGYzMzliYzU3MGZmZWQyNmY5NjdlMmNkZTc4NDUwZWZhYTQzZGQ5MjQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub3JtYWxpemVDb25mbGljdFJlc29sdXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub3JtYWxpemVDb25mbGljdFJlc29sdXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWQzMDcxZTUyZmI3MGM1ODFlYmMzMGNhYzM1Yzk5NWVhZTVkZTI3YzcxNzY0Y2JjZTUyNGM4OGE0ODdiNWQ2NyIsInNlbGVjdGVkIjoiMWQzMDcxZTUyZmI3MGM1ODFlYmMzMGNhYzM1Yzk5NWVhZTVkZTI3YzcxNzY0Y2JjZTUyNGM4OGE0ODdiNWQ2NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMGRlMTU2NWU5Mjc1ZGFiOWJhM2ViNTkwMmU0MWQ4MWI4YTAzMGRkODFiZDM4MmUxMmNhYmU4NDM4MGM4Mjk1Iiwic2VsZWN0ZWQiOiJmMGRlMTU2NWU5Mjc1ZGFiOWJhM2ViNTkwMmU0MWQ4MWI4YTAzMGRkODFiZDM4MmUxMmNhYmU4NDM4MGM4Mjk1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9ybWFsaXplQ29uZmxpY3RSZXNvbHV0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9ybWFsaXplQ29uZmxpY3RSZXNvbHV0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibm9ybWFsaXplQ29uZmxpY3RSZXNvbHV0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJub3JtYWxpemVDb25mbGljdFJlc29sdXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsInNlbGVjdGVkIjoiNGEzMTc3ZjMxOTZjYzhlYjg3NWRlM2ZmN2NkMTRkOWQ4Yjk2MjY0NDA3ODkxMzAyNmE0NzU1MTczZGVkMjQzZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm5vcm1hbGl6ZUNvbmZsaWN0UmVzb2x1dGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc2NzUyZGVkNWZhYjdlODNmY2ZjMmEwYjFmNjlmM2ViMGUzMjI0ODVjYzJjM2JmMjA4NTU2ZTgyNzE5NTNmYTkiLCJzZWxlY3RlZCI6Ijc2NzUyZGVkNWZhYjdlODNmY2ZjMmEwYjFmNjlmM2ViMGUzMjI0ODVjYzJjM2JmMjA4NTU2ZTgyNzE5NTNmYTkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyYzRiZjVhMDBiOWRjOGZlOGU1ZDgyMDM0OTkyNTc0YmIzZmM3YjlhYmRkNDVhNGUwNDA3Y2NjOWMyMWJlZWM5Iiwic2VsZWN0ZWQiOiIyYzRiZjVhMDBiOWRjOGZlOGU1ZDgyMDM0OTkyNTc0YmIzZmM3YjlhYmRkNDVhNGUwNDA3Y2NjOWMyMWJlZWM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZUJvZHlcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZUJvZHlcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYmY2ZjkyNDJlZDI5NTk0ZThiNTRhNDhiYjMwODRiNmQ1YmEwNTI4YjYwOTY0MmNjZjNhOWEzZTI0ZDJmYmE0Iiwic2VsZWN0ZWQiOiJmYmY2ZjkyNDJlZDI5NTk0ZThiNTRhNDhiYjMwODRiNmQ1YmEwNTI4YjYwOTY0MmNjZjNhOWEzZTI0ZDJmYmE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZUJvZHlcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMjdjNTcxNWJiY2NiNjhlN2M1MDgxYmY5MWJkN2E0OTgwYzFkZDc0OTA2MTlmNDFiY2IyOTJhZWQwOTFjNGYwIiwic2VsZWN0ZWQiOiIwMjdjNTcxNWJiY2NiNjhlN2M1MDgxYmY5MWJkN2E0OTgwYzFkZDc0OTA2MTlmNDFiY2IyOTJhZWQwOTFjNGYwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZUJvZHlcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlYmMyMjgwZDQzOTk1YjJjZTFkNTg2ODM0YzczZjdlMDgyODRiZjA5N2Q5NTJjZGJjNThiYzNkMjQ4Y2QxMDE0Iiwic2VsZWN0ZWQiOiJlYmMyMjgwZDQzOTk1YjJjZTFkNTg2ODM0YzczZjdlMDgyODRiZjA5N2Q5NTJjZGJjNThiYzNkMjQ4Y2QxMDE0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZUJvZHlcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0MjQ4NjFkYTdmZDY0NjgwYzNlOTQ2YzM1NmRlZjM5MDcxNjkxMDdlNzZkZDFmOTg2YjUzZGE0MmFjYzFmNzY2Iiwic2VsZWN0ZWQiOiI0MjQ4NjFkYTdmZDY0NjgwYzNlOTQ2YzM1NmRlZjM5MDcxNjkxMDdlNzZkZDFmOTg2YjUzZGE0MmFjYzFmNzY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VUZW1wbGF0ZUJvZHlcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzM3N2NiOTdiYzk3ZDQ2MWMzZDRhZDFkMTgwZDQ5NjlmMmI4MzIwODc1N2RiOWM5NDIwYjFkZDhkMDA1NWMyOCIsInNlbGVjdGVkIjoiMzM3N2NiOTdiYzk3ZDQ2MWMzZDRhZDFkMTgwZDQ5NjlmMmI4MzIwODc1N2RiOWM5NDIwYjFkZDhkMDA1NWMyOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVCb2R5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVCb2R5XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiNzM4NjA0ZDFhZTFmNzc3NDYwNjZkODNlYWUxNTRiODNlNzczZGQyNjA4YzA4ZTJlN2VjZjA2MmI3NjRjMWQ1YyIsInNlbGVjdGVkIjoiNzM4NjA0ZDFhZTFmNzc3NDYwNjZkODNlYWUxNTRiODNlNzczZGQyNjA4YzA4ZTJlN2VjZjA2MmI3NjRjMWQ1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVCb2R5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZVRlbXBsYXRlQm9keVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzc1OGYzNzZmMDRiYTEwNjE2YzMxMTEzMTA2ZmExMzE0NWU4YzM1ODgyMTM2OTY2YTNmNzRmZWJjOTE3NjAwNSIsInNlbGVjdGVkIjoiNzc1OGYzNzZmMDRiYTEwNjE2YzMxMTEzMTA2ZmExMzE0NWU4YzM1ODgyMTM2OTY2YTNmNzRmZWJjOTE3NjAwNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlVGVtcGxhdGVCb2R5XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
