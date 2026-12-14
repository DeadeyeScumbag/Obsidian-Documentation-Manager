---
fileName: "[generatedCollisions.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/fileSync/markdown/generatedCollisions.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[crud](src/fileSync/markdown/crud.md)"
---
# readGeneratedBaseline
---
<!-- id:functionDescription -->
Reads the generated baseline from the header comment.
<!-- /id:functionDescription -->
<!-- odm:description-hash:2799909bceba8b48c91b19373a3e4a8d0ea5d606e1f77b7c3b09cb9bbea660dd -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header containing the generated baseline comment.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: { header: string; baseline: GeneratedBaseline; }
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An object containing the cleaned header and the parsed generated baseline.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:69732eb86a38b6cdae0930d2f5743350cba0627b8d90a23f8e01b316ccd5e2e0 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = readGeneratedBaseline(header);
// result: { header: string; baseline: GeneratedBaseline; }
```
<!-- /id:example -->
<!-- odm:example-hash:f1ab38f69b637b22ea29e8af134010d0d20c99775911be799466276cf7f18da6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `baselinePattern.exec`, `decodeMetadata`, `isRecord`, `Object.entries`, `/^[a-f0-9]{64}$/.test`, `header.slice`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2832180025266812de462087b15cdcba5f23efd59006d7153bf12539abb60018 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Duplicate generated-section baseline.`, `Invalid generated-section baseline.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:66cd0752f44022e3c14767d15e01807087f7e48095a25a6596fd7ef7f4177f7e -->

### Environment

<!-- id:function-environment -->
Needs review. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:8f0d8d70ca49a32778742f8cc5a249408ca5e0fe400754b49068df67a28b3308 -->



---
<br>
<br>


# addGeneratedBaseline
---
<!-- id:functionDescription -->
Adds a generated baseline comment to the Markdown header.
<!-- /id:functionDescription -->
<!-- odm:description-hash:56133bd719892947a5b2637b8a80b30e0c1e12e1a29bff0936dfdb3eddc51475 -->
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
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<td style="vertical-align: middle;"><code>header</code></td>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.header.req -->
<!-- id:propsTable.header.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.desciption -->
<td style="vertical-align: middle;">The Markdown header to which the generated baseline should be added.</td>
<!-- /id:propsTable.header.desciption -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.baseline -->
<tr>
<!-- id:propsTable.baseline.name -->
<td style="vertical-align: middle;"><code>baseline</code></td>
<!-- /id:propsTable.baseline.name -->
<!-- id:propsTable.baseline.type -->
<td style="vertical-align: middle; text-align: center;"><code>GeneratedBaseline | undefined</code></td>
<!-- /id:propsTable.baseline.type -->
<!-- id:propsTable.baseline.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.baseline.req -->
<!-- id:propsTable.baseline.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.baseline.default -->
<!-- id:propsTable.baseline.desciption -->
<td style="vertical-align: middle;">The generated baseline to add.</td>
<!-- /id:propsTable.baseline.desciption -->
</tr>
<!-- /id:propsTable.baseline -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: string
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The Markdown header with the added generated baseline comment.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:6e8a01f4bd92d3118171e7e1dbb206af5be254759b2f127930d94458457f0086 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
const result = addGeneratedBaseline(header, baseline);
// result: string
```
<!-- /id:example -->
<!-- odm:example-hash:9c72acdf7928fd703d5e643e8815b1da9b46a84ddcc40c1eba84198d4e92a997 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Object.fromEntries`, `getFuncSections(header).flatMap`, `getFuncSections`, `encodeMetadata`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:29d8036d438b2fce000c5701fceaaba9e48445c7fea9ca23bff8405ea99cc2a8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./blocks/propTables`. Observed runtime references: `Buffer`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:38f8ba626f2407ff51da47acded1c40e20a35941b5a518323f3d6b86ce76c24f -->



---
<br>
<br>


# mergeGeneratedSections
---
<!-- id:functionDescription -->
Merges generated sections in the Markdown content based on the existing content, the newly generated content, and the baseline.
<!-- /id:functionDescription -->
<!-- odm:description-hash:45334b7a61abf8dd9e887616f07d8e0b88e3decdbd16290de251347d7bd7599c -->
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
<!-- id:propsTable.existing -->
<tr>
<!-- id:propsTable.existing.name -->
<td style="vertical-align: middle;"><code>existing</code></td>
<!-- /id:propsTable.existing.name -->
<!-- id:propsTable.existing.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.existing.type -->
<!-- id:propsTable.existing.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.existing.req -->
<!-- id:propsTable.existing.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.existing.default -->
<!-- id:propsTable.existing.desciption -->
<td style="vertical-align: middle;">The existing Markdown content.</td>
<!-- /id:propsTable.existing.desciption -->
</tr>
<!-- /id:propsTable.existing -->
<!-- id:propsTable.generated -->
<tr>
<!-- id:propsTable.generated.name -->
<td style="vertical-align: middle;"><code>generated</code></td>
<!-- /id:propsTable.generated.name -->
<!-- id:propsTable.generated.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.generated.type -->
<!-- id:propsTable.generated.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.generated.req -->
<!-- id:propsTable.generated.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.generated.default -->
<!-- id:propsTable.generated.desciption -->
<td style="vertical-align: middle;">The newly generated Markdown content.</td>
<!-- /id:propsTable.generated.desciption -->
</tr>
<!-- /id:propsTable.generated -->
<!-- id:propsTable.baseline -->
<tr>
<!-- id:propsTable.baseline.name -->
<td style="vertical-align: middle;"><code>baseline</code></td>
<!-- /id:propsTable.baseline.name -->
<!-- id:propsTable.baseline.type -->
<td style="vertical-align: middle; text-align: center;"><code>GeneratedBaseline</code></td>
<!-- /id:propsTable.baseline.type -->
<!-- id:propsTable.baseline.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.baseline.req -->
<!-- id:propsTable.baseline.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.baseline.default -->
<!-- id:propsTable.baseline.desciption -->
<td style="vertical-align: middle;">The generated baseline to use for conflict detection.</td>
<!-- /id:propsTable.baseline.desciption -->
</tr>
<!-- /id:propsTable.baseline -->
<!-- id:propsTable.prompt -->
<tr>
<!-- id:propsTable.prompt.name -->
<td style="vertical-align: middle;"><code>prompt</code></td>
<!-- /id:propsTable.prompt.name -->
<!-- id:propsTable.prompt.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.prompt.type -->
<!-- id:propsTable.prompt.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.prompt.req -->
<!-- id:propsTable.prompt.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.prompt.default -->
<!-- id:propsTable.prompt.desciption -->
<td style="vertical-align: middle;">Whether to prompt the user for conflict resolution.</td>
<!-- /id:propsTable.prompt.desciption -->
</tr>
<!-- /id:propsTable.prompt -->
<!-- id:propsTable.choose -->
<tr>
<!-- id:propsTable.choose.name -->
<td style="vertical-align: middle;"><code>choose</code></td>
<!-- /id:propsTable.choose.name -->
<!-- id:propsTable.choose.type -->
<td style="vertical-align: middle; text-align: center;"><code>(conflicts: TemplateConflict[]) => Promise<ConflictResolution | undefined></code></td>
<!-- /id:propsTable.choose.type -->
<!-- id:propsTable.choose.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.choose.req -->
<!-- id:propsTable.choose.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.choose.default -->
<!-- id:propsTable.choose.desciption -->
<td style="vertical-align: middle;">A function to choose the resolution for conflicts.</td>
<!-- /id:propsTable.choose.desciption -->
</tr>
<!-- /id:propsTable.choose -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;{ header: string; baseline: GeneratedBaseline; } | undefined&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The merged Markdown header and updated baseline, or undefined if the merge could not be completed.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:94259beaa86da77942d366de72689a4f9af0b5d3580ee700fd20446a82b843b4 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
const result = await mergeGeneratedSections(existing, generated, baseline, prompt, choose);
// result: { header: string; baseline: GeneratedBaseline; } | undefined
```
<!-- /id:example -->
<!-- odm:example-hash:6b0c1cc95d715d3734954f89d950bb4c15db7bdf5e6f61044206a98898c8d710 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getFuncSections`, `oldSections.map`, `newSections.map`, `previous.has`, `key`, `oldSections.some`, `hash`, `conflicts.push`, `missingFuncs.push`, `previous.get`, `blocks`, `old.map`, `next.map`, `oldById.keys`, `nextById.keys`, `oldById.get`, `nextById.get`, `withoutFormatting`, `oldBlock.content.split`, `newBlock.content.split`, `id.startsWith`, `oldBlock?.content.trim`, `newBlock?.content.trim`, `id.slice`, `plans.push`, `choose`, `conflicts.map`, `normalizeConflictResolution`, `selected.edits.keys`, `conflictKeys.has`, `selected.keepExisting.has`, `selected.edits.get`, `edits.push`, `blocks(edited ?? missing.content).map`, `selectedBlocks.has`, `selectedBlocks.get`, `oldBlock.raw.slice`, `newBlock.raw.slice`, `oldPrefix.split`, `newPrefix.split`, `plan.old.indexOf`, `plan.next.find`, `chosen.raw.slice`, `edits.sort`, `header.slice`, `getFuncSections(header).map`, `finalSections.get`, `blocks(section).find`, `blocks(missing.content).map`, `blocks(edited).map`, `generatedIds.some`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:81f330aa7239ef15016c58dcb58f84e9319077982fd555fe04b93a79d94b4ca0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `Cannot resolve generated sections with duplicate function names.`, `A generated function heading changed. Restore it before synchronizing.`, `Invalid generated-section conflict selection.`, `Cannot edit a section that is not present.`, `The edited content changes generated section markers or function headings.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:b540e98c7b795d1abe203eefe4c8479f4f32d3daddd75738efcfe42fdf9c3107 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./blocks/propTables`, `./templateMerge`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:1ffbdc68c85fe3d58e631ead91f1b69382770443cf72878e0c28d1dc41942b91 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJyZWFkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIzMGU3MjQ0Njk1YjZmMmFmYjRjNDdkMmJmOWE1ODdlNDA1OTRkYTk4NzIwNGMwNzZkYjVhZWUzMGFiMzY3MjUxIiwic2VsZWN0ZWQiOiIzMGU3MjQ0Njk1YjZmMmFmYjRjNDdkMmJmOWE1ODdlNDA1OTRkYTk4NzIwNGMwNzZkYjVhZWUzMGFiMzY3MjUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjI3OTk5MDliY2ViYThiNDhjOTFiMTkzNzNhM2U0YThkMGVhNWQ2MDZlMWY3N2I3YzNiMDljYjliYmVhNjYwZGQiLCJzZWxlY3RlZCI6IjI3OTk5MDliY2ViYThiNDhjOTFiMTkzNzNhM2U0YThkMGVhNWQ2MDZlMWY3N2I3YzNiMDljYjliYmVhNjYwZGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkR2VuZXJhdGVkQmFzZWxpbmVcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZTAwYzRhMDIwYjE3ZGFmNjE2N2U2MTYxZTM0YjU2NzcyNzg2NTZhYzU3ZmY1NmYyZGVjMzE5ODc0NGNmYjU0Iiwic2VsZWN0ZWQiOiJkZTAwYzRhMDIwYjE3ZGFmNjE2N2U2MTYxZTM0YjU2NzcyNzg2NTZhYzU3ZmY1NmYyZGVjMzE5ODc0NGNmYjU0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjgwZGE1ODIwMWUzOTFkZDRjNTY3NDI3YWJjNzNmZDA0ZDY5ZDNmYzMxMzk2ZTY1NTcyYjc4YTE0NDgwODhkMGIiLCJzZWxlY3RlZCI6IjgwZGE1ODIwMWUzOTFkZDRjNTY3NDI3YWJjNzNmZDA0ZDY5ZDNmYzMxMzk2ZTY1NTcyYjc4YTE0NDgwODhkMGIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkR2VuZXJhdGVkQmFzZWxpbmVcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNjk3MzJlYjg2YTM4YjZjZGFlMDkzMGQyZjU3NDMzNTBjYmEwNjI3YjhkOTBhMjNmOGUwMWIzMTZjY2Q1ZTJlMCIsInNlbGVjdGVkIjoiNjk3MzJlYjg2YTM4YjZjZGFlMDkzMGQyZjU3NDMzNTBjYmEwNjI3YjhkOTBhMjNmOGUwMWIzMTZjY2Q1ZTJlMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMWFiMzhmNjliNjM3YjIyZWEyOWU4YWYxMzQwMTBkMGQyMGM5OTc3NTkxMWJlNzk5NDY2Mjc2Y2Y3ZjE4ZGE2Iiwic2VsZWN0ZWQiOiJmMWFiMzhmNjliNjM3YjIyZWEyOWU4YWYxMzQwMTBkMGQyMGM5OTc3NTkxMWJlNzk5NDY2Mjc2Y2Y3ZjE4ZGE2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIyODMyMTgwMDI1MjY2ODEyZGU0NjIwODdiMTVjZGNiYTVmMjNlZmQ1OTAwNmQ3MTUzYmYxMjUzOWFiYjYwMDE4Iiwic2VsZWN0ZWQiOiIyODMyMTgwMDI1MjY2ODEyZGU0NjIwODdiMTVjZGNiYTVmMjNlZmQ1OTAwNmQ3MTUzYmYxMjUzOWFiYjYwMDE4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicmVhZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjY2Y2QwNzUyZjQ0MDIyZTNjMTQ3NjdkMTVlMDE4MDcwODdmN2U0ODA5NWEyNWE2NTk2ZmQ3ZWY3ZjQxNzdmN2UiLCJzZWxlY3RlZCI6IjY2Y2QwNzUyZjQ0MDIyZTNjMTQ3NjdkMTVlMDE4MDcwODdmN2U0ODA5NWEyNWE2NTk2ZmQ3ZWY3ZjQxNzdmN2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJyZWFkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOGYwZDhkNzBjYTQ5YTMyNzc4NzQyZjhjYzVhMjQ5NDA4Y2E1ZTBmZTQwMDc1NGI0OTA2OGRmNjdhMjhiMzMwOCIsInNlbGVjdGVkIjoiOGYwZDhkNzBjYTQ5YTMyNzc4NzQyZjhjYzVhMjQ5NDA4Y2E1ZTBmZTQwMDc1NGI0OTA2OGRmNjdhMjhiMzMwOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInJlYWRHZW5lcmF0ZWRCYXNlbGluZVwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjYyMTFjNjkzNzA0NGZlOWU4MWY5OTI2Y2Y5ODQxMzMyY2I1ZGUzODRhZGUxN2Y4MTk5YzllZjkzMWI5MjFlYjciLCJzZWxlY3RlZCI6IjYyMTFjNjkzNzA0NGZlOWU4MWY5OTI2Y2Y5ODQxMzMyY2I1ZGUzODRhZGUxN2Y4MTk5YzllZjkzMWI5MjFlYjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NjEzM2JkNzE5ODkyOTQ3YTViMjYzN2I4YTgwYjMwZTBjMWUxMmUxYTI5YmZmMDkzNmRmZGIzZWRkYzUxNDc1Iiwic2VsZWN0ZWQiOiI1NjEzM2JkNzE5ODkyOTQ3YTViMjYzN2I4YTgwYjMwZTBjMWUxMmUxYTI5YmZmMDkzNmRmZGIzZWRkYzUxNDc1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMDZjOTY1ODNiYWJlZjczZDQyMGM5MTIzYjkwMTI0ZTQzZDkwMjVhMjQwNTNmZjYyMzcwNDg0Y2U3Y2Q0MTRkIiwic2VsZWN0ZWQiOiJhMDZjOTY1ODNiYWJlZjczZDQyMGM5MTIzYjkwMTI0ZTQzZDkwMjVhMjQwNTNmZjYyMzcwNDg0Y2U3Y2Q0MTRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwic2VsZWN0ZWQiOiI1NmY1MzYzZGM4YmU0MmFiOTQxOGNhZTA3MTQ0MmViNjdjMTA0OTk0MWMyNGZjMzNjMzRhZmJiMjM1YzlhZjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZThhMDFmNGJkOTJkMzExODE3MWU3ZTFkYmIyMDZhZjViZTI1NDc1OWIyZjEyNzkzMGQ5NDQ1ODQ1N2YwMDg2Iiwic2VsZWN0ZWQiOiI2ZThhMDFmNGJkOTJkMzExODE3MWU3ZTFkYmIyMDZhZjViZTI1NDc1OWIyZjEyNzkzMGQ5NDQ1ODQ1N2YwMDg2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5YzcyYWNkZjc5MjhmZDcwM2Q1ZTY0M2U4ODE1YjFkYTliNDZhODRkZGNjNDBjMWViYTg0MTk4ZDRlOTJhOTk3Iiwic2VsZWN0ZWQiOiI5YzcyYWNkZjc5MjhmZDcwM2Q1ZTY0M2U4ODE1YjFkYTliNDZhODRkZGNjNDBjMWViYTg0MTk4ZDRlOTJhOTk3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiYWRkR2VuZXJhdGVkQmFzZWxpbmVcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMjlkODAzNmQ0MzhiMmZjZTAwMGM1NzAxZmNlYWFiYTllNDg0NDVjN2ZlYTljYTIzYmZmODQwNWVhOTljYzJhOCIsInNlbGVjdGVkIjoiMjlkODAzNmQ0MzhiMmZjZTAwMGM1NzAxZmNlYWFiYTllNDg0NDVjN2ZlYTljYTIzYmZmODQwNWVhOTljYzJhOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJhZGRHZW5lcmF0ZWRCYXNlbGluZVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzhmOGJhNjI2ZjI0MDdmZjUxZGE0N2FjZGVkMWM0MGUyMGEzNTk0MWI1YTUxODMyM2YzZDZiODZjZTc2YzI0ZiIsInNlbGVjdGVkIjoiMzhmOGJhNjI2ZjI0MDdmZjUxZGE0N2FjZGVkMWM0MGUyMGEzNTk0MWI1YTUxODMyM2YzZDZiODZjZTc2YzI0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImFkZEdlbmVyYXRlZEJhc2VsaW5lXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlR2VuZXJhdGVkU2VjdGlvbnNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0NDlhNGE5NmNmM2NhMzRkY2VkMDc0MjZjOWQ1ZTU3Nzc0MTE0MjIyMTgwNTMzMWY0OTA3NjI0M2IyNzZiYjAyIiwic2VsZWN0ZWQiOiI0NDlhNGE5NmNmM2NhMzRkY2VkMDc0MjZjOWQ1ZTU3Nzc0MTE0MjIyMTgwNTMzMWY0OTA3NjI0M2IyNzZiYjAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0NTMzNGI3YTYxYWJmOGRkOWU4ODc2MTZmMDdkOGUwYjg4ZTNkZWNkYmQxNjI5MGRlMjUxMzQ3ZDdiZDc1OTljIiwic2VsZWN0ZWQiOiI0NTMzNGI3YTYxYWJmOGRkOWU4ODc2MTZmMDdkOGUwYjg4ZTNkZWNkYmQxNjI5MGRlMjUxMzQ3ZDdiZDc1OTljIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlR2VuZXJhdGVkU2VjdGlvbnNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlR2VuZXJhdGVkU2VjdGlvbnNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZUdlbmVyYXRlZFNlY3Rpb25zXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjhiOGM4MTQ0MWM4ODRhMGMxZDRiZTZkNmJmOWViYjMxZGNkZWNiOTZkZjgzNDFmMjBhYjVmYTNkYTVhMDFlYzEiLCJzZWxlY3RlZCI6IjhiOGM4MTQ0MWM4ODRhMGMxZDRiZTZkNmJmOWViYjMxZGNkZWNiOTZkZjgzNDFmMjBhYjVmYTNkYTVhMDFlYzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZUdlbmVyYXRlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2NDBmYWVhM2FjNjE1YjRmZjFjZTA5MGM4NTE3NjIyOWYxNTY2MDY0MDM1YjgxYmUyZGFlYTVjNDVkMGNhZDEwIiwic2VsZWN0ZWQiOiI2NDBmYWVhM2FjNjE1YjRmZjFjZTA5MGM4NTE3NjIyOWYxNTY2MDY0MDM1YjgxYmUyZGFlYTVjNDVkMGNhZDEwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlR2VuZXJhdGVkU2VjdGlvbnNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiOTQyNTliZWFhODZkYTc3OTQyZDM2NmRlNzI2ODlhNGY5YWYwYjVkMzU4MGVlNzAwZmQyMDQ0NmE4MmI4NDNiNCIsInNlbGVjdGVkIjoiOTQyNTliZWFhODZkYTc3OTQyZDM2NmRlNzI2ODlhNGY5YWYwYjVkMzU4MGVlNzAwZmQyMDQ0NmE4MmI4NDNiNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlR2VuZXJhdGVkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZUdlbmVyYXRlZFNlY3Rpb25zXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjZiMGMxY2M5NWQ3MTVkMzczNDk1NGY4OWQ5NTBiYjRjMTVkYjdiZGY1ZTZmNjEwNDQyMDZhOTg4OThjOGQ3MTAiLCJzZWxlY3RlZCI6IjZiMGMxY2M5NWQ3MTVkMzczNDk1NGY4OWQ5NTBiYjRjMTVkYjdiZGY1ZTZmNjEwNDQyMDZhOTg4OThjOGQ3MTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZUdlbmVyYXRlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiODFmMzMwYWE3MjM5ZWYxNTAxNmM1OGRjYjU4Zjg0ZTkzMTkwNzc5ODJmZDU1NWZlMDRiOTNhNzlkOTRiNGNhMCIsInNlbGVjdGVkIjoiODFmMzMwYWE3MjM5ZWYxNTAxNmM1OGRjYjU4Zjg0ZTkzMTkwNzc5ODJmZDU1NWZlMDRiOTNhNzlkOTRiNGNhMCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm1lcmdlR2VuZXJhdGVkU2VjdGlvbnNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImI1NDBlOThjN2I3OTVkMWFiZTIwM2VlZmU0Yzg0NzlmNGYzMmQzZGFkZGQ3NTczOGVmY2ZlNDJmZGY5YzMxMDciLCJzZWxlY3RlZCI6ImI1NDBlOThjN2I3OTVkMWFiZTIwM2VlZmU0Yzg0NzlmNGYzMmQzZGFkZGQ3NTczOGVmY2ZlNDJmZGY5YzMxMDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZUdlbmVyYXRlZFNlY3Rpb25zXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJtZXJnZUdlbmVyYXRlZFNlY3Rpb25zXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIxZmZiZGM2OGM4NWZlM2Q1OGU2MzFlYWQ5MWYxYjY5MzgyNzcwNDQzY2Y3Mjg3OGUwYzI4ZDFkYzQxOTQyYjkxIiwic2VsZWN0ZWQiOiIxZmZiZGM2OGM4NWZlM2Q1OGU2MzFlYWQ5MWYxYjY5MzgyNzcwNDQzY2Y3Mjg3OGUwYzI4ZDFkYzQxOTQyYjkxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wibWVyZ2VHZW5lcmF0ZWRTZWN0aW9uc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJzZWxlY3RlZCI6ImM0OGIyMzVjOWNjNTYzMGZlM2U2N2U1MDIwMzBjYjE4YzIyZjc0YTRlMzk4N2RkMDNjMDRmMjE1OGY3NWQzNTAiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
